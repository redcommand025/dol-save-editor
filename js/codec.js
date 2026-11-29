/**
 * Decode and encode Degrees of Lewdity / DoL Plus SugarCube 2 save strings.
 * Everything runs locally. This module never sends data anywhere.
 *
 * Supported wrappers:
 *  - SugarCube 2.36-style export used by DoL Plus: LZString(JSON) + LZString({ [Story.domId]: dataLength })
 *  - Older SugarCube / vanilla DoL 0.4–0.5: a single LZString(JSON) blob
 *  - Raw JSON (already decoded)
 *
 * History may be stored as `state.history` or delta-encoded `state.delta`.
 * Dictionary-compressed moments (metadata.jsoncompressed === 1) are expanded when possible.
 * Edits apply to the latest (active) moment's variables; earlier moments stay intact.
 */

import LZString from "../vendor/lz-string.js";
import { clone, Diff } from "../vendor/diff.js";

const KNOWN_DOM_IDS = ["Degrees-of-Lewdity-Plus", "Degrees-of-Lewdity", "Degrees-of-Lewdity-Plus-test"];

function decompressBase64(s) {
	if (!s || typeof s !== "string") return null;
	try {
		const out = LZString.decompressFromBase64(s);
		return out == null || out === "" ? null : out;
	} catch {
		return null;
	}
}

function looksLikeJson(s) {
	if (typeof s !== "string") return false;
	const t = s.trim();
	return t.startsWith("{") || t.startsWith("[");
}

function isSaveObject(obj) {
	return obj && typeof obj === "object" && obj.state && (obj.state.history || obj.state.delta) && (obj.id != null || obj.state);
}

function deltaEncode(history) {
	if (!Array.isArray(history) || history.length === 0) return [];
	const delta = [clone(history[0])];
	for (let i = 1; i < history.length; i++) {
		delta.push(Diff.diff(history[i - 1], history[i]));
	}
	return delta;
}

function deltaDecode(delta) {
	if (!Array.isArray(delta) || delta.length === 0) return [];
	const history = [clone(delta[0])];
	for (let i = 1; i < delta.length; i++) {
		history.push(Diff.patch(history[i - 1], delta[i]));
	}
	return history;
}

function looksCompressedMoment(state) {
	return !!(state && state.compressed === 1 && Array.isArray(state.values) && typeof state.dictionary === "string");
}

async function loadCompressor() {
	if (globalThis.JsonDecompressor && globalThis.DoLCompressorDictionaries) {
		return { JsonDecompressor: globalThis.JsonDecompressor, dicts: globalThis.DoLCompressorDictionaries };
	}
	await import("../vendor/dol-compressor/dictionaries.js");
	await import("../vendor/dol-compressor/algorithm.js");
	return { JsonDecompressor: globalThis.JsonDecompressor, dicts: globalThis.DoLCompressorDictionaries };
}

async function decompressMoment(moment) {
	if (!looksCompressedMoment(moment)) return moment;
	const { JsonDecompressor, dicts } = await loadCompressor();
	if (!JsonDecompressor) {
		throw new Error("This save uses dictionary compression, but the decompressor could not be loaded.");
	}
	const tryOne = id => {
		if (!dicts || !dicts[id]) return null;
		try {
			const dec = new JsonDecompressor(dicts[id]).decompress({ ...moment, dictionary: id });
			if (dec && dec.variables) return dec;
		} catch {
			return null;
		}
		return null;
	};
	const first = moment.dictionary;
	const ids = [first, ...Object.keys(dicts || {}).filter(k => k !== first)];
	for (const id of ids) {
		const ok = tryOne(id);
		if (ok) return ok;
	}
	throw new Error(
		"Unable to decompress a dictionary-compressed save (labelled " +
			JSON.stringify(first) +
			"). Export it from the game with “Get Save Data” or “Save to file” and try again."
	);
}

function splitNewFormat(text) {
	// Try: first stream decompresses even if a trailer is appended.
	const json = decompressBase64(text);
	if (json && looksLikeJson(json)) {
		let trailer = null;
		let format = "lz-json";
		try {
			const offset = LZString.compressToBase64(json).length;
			if (offset > 0 && offset < text.length) {
				const rest = text.slice(offset);
				const metaRaw = decompressBase64(rest);
				if (metaRaw && looksLikeJson(metaRaw)) {
					trailer = JSON.parse(metaRaw);
					format = "lz-json+trailer";
				}
			}
		} catch {
			/* older single-blob save */
		}
		return { json, trailer, format };
	}

	// Trailer may prevent a single-pass decompress. Find a split by probing offsets.
	// New-format trailers are short. Search from the end with modest steps.
	for (let offset = Math.max(0, text.length - 200); offset < text.length - 8; offset++) {
		const rest = text.slice(offset);
		const metaRaw = decompressBase64(rest);
		if (!metaRaw || !looksLikeJson(metaRaw)) continue;
		let meta;
		try {
			meta = JSON.parse(metaRaw);
		} catch {
			continue;
		}
		if (!meta || typeof meta !== "object") continue;
		const head = text.slice(0, offset);
		const headJson = decompressBase64(head);
		if (headJson && looksLikeJson(headJson)) {
			return { json: headJson, trailer: meta, format: "lz-json+trailer" };
		}
	}
	return null;
}

function normalizeInput(text) {
	if (text == null) return "";
	let s = String(text).replace(/^\uFEFF/, "").trim();
	// Some people wrap the string in quotes when pasting.
	if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
		try {
			s = JSON.parse(s);
		} catch {
			s = s.slice(1, -1);
		}
	}
	return s.replace(/\s+/g, "");
}

/**
 * @param {string} text A .save file body or a pasted save string
 * @returns {Promise<object>} decoded editor document
 */
export async function decodeSave(text) {
	const cleaned = normalizeInput(text);
	if (!cleaned) throw new Error("The save is empty.");

	let json = null;
	let trailer = null;
	let format = null;

	if (looksLikeJson(cleaned) && cleaned.length < 2e7) {
		json = cleaned;
		format = "json";
	} else {
		const split = splitNewFormat(cleaned);
		if (!split) {
			// Last resorts used by some older tools
			const utf16 = (() => {
				try {
					return LZString.decompressFromUTF16(text);
				} catch {
					return null;
				}
			})();
			const uri = (() => {
				try {
					return LZString.decompressFromEncodedURIComponent(cleaned);
				} catch {
					return null;
				}
			})();
			const alt = utf16 && looksLikeJson(utf16) ? utf16 : uri && looksLikeJson(uri) ? uri : null;
			if (!alt) {
				throw new Error("This does not look like a Degrees of Lewdity save. Check you pasted the whole string, including the start and end.");
			}
			json = alt;
			format = "lz-alt";
		} else {
			json = split.json;
			trailer = split.trailer;
			format = split.format;
		}
	}

	let saveObj;
	try {
		saveObj = JSON.parse(json);
	} catch {
		throw new Error("The save decompressed, but the contents were not valid JSON.");
	}
	if (!isSaveObject(saveObj)) {
		throw new Error("The file opened, but it is missing the SugarCube save state (id / history). It may not be a game save.");
	}

	const state = saveObj.state;
	let history;
	if (Array.isArray(state.history) && state.history.length) {
		history = state.history.map(h => h);
	} else if (Array.isArray(state.delta) && state.delta.length) {
		history = deltaDecode(state.delta);
	} else {
		throw new Error("The save has no history moments to edit.");
	}

	const compressed = history.some(looksCompressedMoment) || saveObj.metadata?.jsoncompressed === 1;
	if (compressed) {
		history = await Promise.all(history.map(decompressMoment));
	}

	const index = Number.isInteger(state.index) ? Math.max(0, Math.min(state.index, history.length - 1)) : history.length - 1;
	const moment = history[index];
	if (!moment || typeof moment.variables !== "object") {
		throw new Error("The active history moment has no variables.");
	}

	const trailerDomId =
		trailer && typeof trailer === "object"
			? Object.keys(trailer).find(k => k !== "metadata") || Object.keys(trailer)[0]
			: null;

	return {
		format,
		trailer,
		trailerDomId,
		saveObj,
		history,
		index,
		variables: moment.variables,
		title: moment.title || saveObj.title || "",
		id: saveObj.id,
		date: saveObj.date,
		metadata: saveObj.metadata || {},
		loadedVersion: state.loadedVersion,
		compressed,
		originalText: String(text),
	};
}

export function getActiveVariables(doc) {
	return doc.history[doc.index].variables;
}

export function setActiveVariables(doc, variables) {
	doc.history[doc.index] = { ...doc.history[doc.index], variables };
	doc.variables = variables;
}

/**
 * Re-encode a document after edits. Uses the same trailer format the game expects.
 * History is delta-encoded again. Dictionary compression is not re-applied
 * (the official “Get Save Data” path also writes uncompressed moments).
 */
export function encodeSave(doc, options = {}) {
	const history = doc.history.map(h => clone(h));
	const saveObj = clone(doc.saveObj);
	saveObj.state = saveObj.state || {};
	saveObj.state.index = doc.index;
	saveObj.state.history = history;
	saveObj.state.delta = deltaEncode(history);
	delete saveObj.state.history;
	if (!saveObj.metadata) saveObj.metadata = {};
	saveObj.metadata.jsoncompressed = 0;
	if (options.metadata && typeof options.metadata === "object") {
		Object.assign(saveObj.metadata, options.metadata);
	}

	const json = JSON.stringify(saveObj);
	const data = LZString.compressToBase64(json);
	const domId = options.domId || doc.trailerDomId || KNOWN_DOM_IDS[0];
	const trailer = LZString.compressToBase64(JSON.stringify({ [domId]: data.length }));
	return data + trailer;
}

export function encodeLegacy(doc) {
	const history = doc.history.map(h => clone(h));
	const saveObj = clone(doc.saveObj);
	saveObj.state = saveObj.state || {};
	saveObj.state.index = doc.index;
	saveObj.state.delta = deltaEncode(history);
	delete saveObj.state.history;
	return LZString.compressToBase64(JSON.stringify(saveObj));
}

export function getPath(obj, path) {
	if (!path) return obj;
	const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
	let cur = obj;
	for (const p of parts) {
		if (cur == null) return undefined;
		cur = cur[p];
	}
	return cur;
}

export function setPath(obj, path, value) {
	const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
	if (!parts.length) return obj;
	let cur = obj;
	for (let i = 0; i < parts.length - 1; i++) {
		const p = parts[i];
		if (cur[p] == null || typeof cur[p] !== "object") {
			const next = parts[i + 1];
			cur[p] = /^\d+$/.test(next) ? [] : {};
		}
		cur = cur[p];
	}
	cur[parts[parts.length - 1]] = value;
	return obj;
}

export function deletePath(obj, path) {
	const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
	if (!parts.length) return;
	let cur = obj;
	for (let i = 0; i < parts.length - 1; i++) {
		if (cur == null) return;
		cur = cur[parts[i]];
	}
	if (cur && Object.prototype.hasOwnProperty.call(cur, parts[parts.length - 1])) {
		delete cur[parts[parts.length - 1]];
	}
}

export function collectDiff(original, current, prefix = "") {
	const changes = [];
	const keys = new Set([...Object.keys(original || {}), ...Object.keys(current || {})]);
	for (const key of keys) {
		const path = prefix ? prefix + "." + key : key;
		const a = original ? original[key] : undefined;
		const b = current ? current[key] : undefined;
		if (a === b) continue;
		const aObj = a !== null && typeof a === "object";
		const bObj = b !== null && typeof b === "object";
		if (aObj && bObj && !Array.isArray(a) && !Array.isArray(b)) {
			changes.push(...collectDiff(a, b, path));
		} else if (JSON.stringify(a) !== JSON.stringify(b)) {
			changes.push({ path, from: a, to: b });
		}
	}
	return changes;
}

export function describeSave(doc) {
	const V = getActiveVariables(doc);
	const money = Number(V.money);
	return {
		id: doc.id,
		title: doc.title,
		passage: doc.history[doc.index]?.title,
		version: Array.isArray(V.saveVersions) ? V.saveVersions[V.saveVersions.length - 1] : doc.loadedVersion || "",
		playerName: (V.player && V.player.name) || V.saved || "",
		location: V.location || "",
		moneyPence: Number.isFinite(money) ? money : null,
		moments: doc.history.length,
		index: doc.index,
		format: doc.format,
		plus: Number.isFinite(V.plusHunger) || Number.isFinite(V.plusContRep) || V.transformPreferred != null,
	};
}

export { clone, deltaEncode, deltaDecode, looksCompressedMoment, KNOWN_DOM_IDS };
