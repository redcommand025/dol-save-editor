import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import http from "node:http";
import { dirname, join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { decodeSave, encodeSave, getActiveVariables, setPath } from "../js/codec.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const gameDir = "/workspace/dol-plus-localStorage-danny-src";
const gameHtml = "Degrees of Lewdity f5f0345f2.html";
const gamePath = join(gameDir, gameHtml);

function loadPuppeteer() {
	const require = createRequire(import.meta.url);
	const places = [
		"puppeteer-core",
		"/tmp/pptr-live/node_modules/puppeteer-core",
		"/tmp/pptr/node_modules/puppeteer-core",
	];
	for (const p of places) {
		try {
			return require(p);
		} catch {
			/* try next */
		}
	}
	return null;
}

function startStaticServer(dir) {
	const fs = requireFs();
	const server = http.createServer((req, res) => {
		const url = decodeURIComponent((req.url || "/").split("?")[0]);
		let rel = url === "/" ? "/" + gameHtml : url;
		const file = join(dir, rel);
		if (!file.startsWith(dir)) {
			res.statusCode = 403;
			res.end();
			return;
		}
		fs.readFile(file, (err, data) => {
			if (err) {
				res.statusCode = 404;
				res.end("not found");
				return;
			}
			res.setHeader("Content-Type", guessType(file));
			res.end(data);
		});
	});
	return new Promise(resolve => {
		server.listen(0, "127.0.0.1", () => {
			const { port } = server.address();
			resolve({ server, url: `http://127.0.0.1:${port}/${encodeURIComponent(gameHtml)}` });
		});
	});
}

function requireFs() {
	return createRequire(import.meta.url)("node:fs");
}

function guessType(file) {
	if (file.endsWith(".html")) return "text/html; charset=utf-8";
	if (file.endsWith(".js")) return "text/javascript";
	if (file.endsWith(".css")) return "text/css";
	if (file.endsWith(".png")) return "image/png";
	if (file.endsWith(".mp3")) return "audio/mpeg";
	return "application/octet-stream";
}

const canRun = existsSync(gamePath) && loadPuppeteer();

describe("headless game round-trip", { skip: !canRun && "needs the local DoL Plus HTML and puppeteer-core" }, () => {
	let server, origin, browser;

	after(async () => {
		if (browser) await browser.close().catch(() => {});
		if (server) await new Promise(r => server.close(r));
	});

	it("loads an edited save in the game and sees the new values", async () => {
		const puppeteer = loadPuppeteer();
		const started = await startStaticServer(gameDir);
		server = started.server;
		origin = started.url;
		browser = await puppeteer.launch({
			executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
			headless: "new",
			args: ["--no-sandbox", "--disable-gpu"],
		});
		const page = await browser.newPage();
		page.setDefaultTimeout(180000);
		const pageErrors = [];
		page.on("pageerror", err => {
			pageErrors.push(String(err && err.message ? err.message : err).slice(0, 300));
		});
		await page.goto(origin + "?r=" + Date.now(), { waitUntil: "domcontentloaded", timeout: 180000 });
		await page.waitForFunction(() => window.SugarCube && window.SugarCube.State && window.SugarCube.Save, { timeout: 120000 });
		await new Promise(r => setTimeout(r, 1500));

		const startup = await page.evaluate(() => {
			const el = document.getElementById("dol-password-gate");
			return {
				sugarcube: !!(window.SugarCube && window.SugarCube.Save),
				gate: !!el,
			};
		});
		assert.equal(startup.sugarcube, true);

		const serial = await page.evaluate(() => {
			document.getElementById("dol-password-gate")?.remove();
			const box = document.createElement("div");
			try {
				new Wikifier(box, "<<gameStartOnly>><<variablesStart2>>");
			} catch (e) {
				return { ok: false, err: String(e && e.message ? e.message : e) };
			}
			let V = SugarCube.State.variables;
			if (typeof plusNeedsInit === "function") plusNeedsInit();
			V = SugarCube.State.variables;
			V.intro = 0;
			V.combat = 0;
			V.tutorial = 1;
			V.player = V.player || {};
			V.player.name = "EditorTest";
			if (!Number.isFinite(V.plusHunger)) V.plusHunger = 2000;
			if (!Number.isFinite(V.money)) V.money = 500;
			if (typeof Config !== "undefined" && Config.saves) Config.saves.isAllowed = () => true;
			try {
				SugarCube.Engine.play("Bedroom");
			} catch (e) {
				/* still serialize */
			}
			V = SugarCube.State.variables;
			const text = SugarCube.Save.serialize();
			return {
				ok: typeof text === "string" && text.length > 20,
				text,
				money: V.money,
				hunger: V.plusHunger,
				name: V.player && V.player.name,
				passage: SugarCube.State.passage,
				errViews: Array.from(document.querySelectorAll(".error-view"))
					.map(el => (el.textContent || "").replace(/\s+/g, " ").trim())
					.filter(Boolean)
					.slice(0, 5),
			};
		});

		assert.equal(serial.ok, true, serial.err || "serialize failed");
		assert.equal(serial.name, "EditorTest");

		const doc = await decodeSave(serial.text);
		assert.equal(getActiveVariables(doc).player.name, "EditorTest");
		const originalMoney = getActiveVariables(doc).money;
		setPath(getActiveVariables(doc), "money", 42400);
		setPath(getActiveVariables(doc), "plusHunger", 1333);
		setPath(getActiveVariables(doc), "beauty", 800);
		const edited = encodeSave(doc);

		const loaded = await page.evaluate(editedText => {
			document.getElementById("dol-password-gate")?.remove();
			if (typeof Config !== "undefined" && Config.saves) Config.saves.isAllowed = () => true;
			const result = SugarCube.Save.deserialize(editedText);
			const V = SugarCube.State.variables;
			return {
				deserializeOk: result !== null && result !== false,
				money: V.money,
				hunger: V.plusHunger,
				beauty: V.beauty,
				name: V.player && V.player.name,
				passage: SugarCube.State.passage,
				errViews: Array.from(document.querySelectorAll(".error-view"))
					.map(el => (el.textContent || "").replace(/\s+/g, " ").trim())
					.filter(t => t && !/denied permission/i.test(t))
					.slice(0, 8),
			};
		}, edited);

		assert.equal(loaded.name, "EditorTest");
		assert.equal(loaded.money, 42400, "edited money should be visible in the game");
		assert.equal(loaded.hunger, 1333, "edited plusHunger should be visible in the game");
		assert.equal(loaded.beauty, 800);
		assert.notEqual(loaded.money, originalMoney);
		const serious = (loaded.errViews || []).filter(t => /TypeError|Cannot read|bad conditional/i.test(t));
		assert.equal(serious.length, 0, "game errors after load: " + serious.join(" | "));
	});
});
