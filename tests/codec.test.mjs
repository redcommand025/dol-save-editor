import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	decodeSave,
	encodeSave,
	encodeLegacy,
	getActiveVariables,
	setPath,
	collectDiff,
	describeSave,
} from "../js/codec.js";

function sampleDoc() {
	const early = {
		money: 500,
		location: "home",
		player: { name: "Ash", gender: "f", breastsize: 0 },
		beauty: 100,
		plusHunger: 2000,
		plusContinence: 3,
		transformPreferred: "automatic",
		NPCName: [
			{ nam: "Eden", love: 0, lust: 0, dom: 0, trust: 0, teen: 0 },
			{ nam: "Robin", love: 12, lust: 0, dom: 0, trust: 5, teen: 1 },
		],
		saveVersions: ["0.5.12.11 DoLP version"],
	};
	const later = structuredClone(early);
	later.location = "town";
	later.money = 750;
	return {
		saveObj: {
			id: "degrees-of-lewdity",
			date: 1_700_000_000_000,
			metadata: {},
			state: { index: 1 },
			title: "Oxford Street",
		},
		history: [
			{ title: "Bedroom", variables: early },
			{ title: "Oxford Street", variables: later },
		],
		index: 1,
		trailerDomId: "Degrees-of-Lewdity-Plus",
		title: "Oxford Street",
		id: "degrees-of-lewdity",
		metadata: {},
	};
}

describe("save codec", () => {
	it("round-trips a Plus-style trailing metadata save and keeps earlier moments intact", async () => {
		const doc = sampleDoc();
		const text = encodeSave(doc);
		assert.equal(typeof text, "string");
		assert.ok(text.length > 20);
		const loaded = await decodeSave(text);
		assert.equal(loaded.format, "lz-json+trailer");
		assert.equal(loaded.trailerDomId, "Degrees-of-Lewdity-Plus");
		assert.equal(loaded.id, "degrees-of-lewdity");
		assert.equal(loaded.index, 1);
		assert.equal(loaded.history.length, 2);
		assert.equal(loaded.history[0].title, "Bedroom");
		assert.equal(loaded.history[0].variables.money, 500);
		assert.equal(loaded.history[0].variables.location, "home");
		assert.equal(getActiveVariables(loaded).money, 750);
		assert.equal(getActiveVariables(loaded).location, "town");
		assert.equal(getActiveVariables(loaded).player.name, "Ash");

		setPath(getActiveVariables(loaded), "money", 12345);
		setPath(getActiveVariables(loaded), "plusHunger", 1500);
		const edited = encodeSave(loaded);
		const again = await decodeSave(edited);
		assert.equal(getActiveVariables(again).money, 12345);
		assert.equal(getActiveVariables(again).plusHunger, 1500);
		assert.equal(again.history[0].variables.money, 500, "earlier moment must stay untouched");
		assert.equal(again.history[0].variables.plusHunger, 2000);
		assert.equal(again.history[1].title, "Oxford Street");
		const info = describeSave(again);
		assert.equal(info.playerName, "Ash");
		assert.equal(info.plus, true);
		const changes = collectDiff(loaded.history[0].variables, getActiveVariables(again));
		assert.ok(changes.some(c => c.path === "money" && c.to === 12345));
	});

	it("also reads a legacy single-blob save without a trailer", async () => {
		const text = encodeLegacy(sampleDoc());
		const loaded = await decodeSave(text);
		assert.equal(getActiveVariables(loaded).player.name, "Ash");
		assert.equal(loaded.history[0].variables.money, 500);
		assert.equal(getActiveVariables(loaded).money, 750);
	});

	it("rejects empty or nonsense input", async () => {
		await assert.rejects(() => decodeSave(""), /empty/);
		await assert.rejects(() => decodeSave("%%%not-a-save%%%"), /does not look like/);
	});
});
