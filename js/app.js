import {
	decodeSave,
	encodeSave,
	getActiveVariables,
	getPath,
	setPath,
	collectDiff,
	describeSave,
	clone,
} from "./codec.js";
import {
	CATEGORIES,
	STATIC_FIELDS,
	relationshipFields,
	validateValue,
	effectiveMax,
	formatDisplay,
	parseInput,
	searchFields,
} from "./schema.js";

const $ = id => document.getElementById(id);

const state = {
	doc: null,
	originalVars: null,
	originalText: "",
	category: "character",
	query: "",
	fieldErrors: {},
};

function setStatus(id, msg, bad = false) {
	const el = $(id);
	el.textContent = msg || "";
	el.classList.toggle("bad", !!bad);
}

function downloadText(name, text) {
	const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function currentFields() {
	if (!state.doc) return STATIC_FIELDS.slice();
	return STATIC_FIELDS.concat(relationshipFields(getActiveVariables(state.doc)));
}

function rememberBackup(text) {
	try {
		localStorage.setItem("dolSaveEditor.originalBackup", text);
		localStorage.setItem("dolSaveEditor.originalBackupAt", new Date().toISOString());
	} catch {
		/* storage may be blocked; memory copy is enough */
	}
}

async function loadFromText(text) {
	setStatus("load-status", "Reading save…");
	const doc = await decodeSave(text);
	state.doc = doc;
	state.originalText = doc.originalText;
	state.originalVars = clone(getActiveVariables(doc));
	state.fieldErrors = {};
	rememberBackup(doc.originalText);
	$("workspace").classList.remove("hidden");
	renderSummary();
	renderNav();
	renderFields();
	renderDiff();
	const info = describeSave(doc);
	setStatus(
		"load-status",
		"Loaded " +
			(info.plus ? "a DoL Plus save" : "a Degrees of Lewdity save") +
			" with " +
			info.moments +
			" history moment" +
			(info.moments === 1 ? "" : "s") +
			". The original is kept in this browser until you load another."
	);
}

function renderSummary() {
	const info = describeSave(state.doc);
	const money =
		info.moneyPence == null ? "—" : "£" + (info.moneyPence / 100).toFixed(2);
	const rows = [
		["Character", info.playerName || "—"],
		["Passage", info.passage || "—"],
		["Location", info.location || "—"],
		["Money", money],
		["Version", info.version || "—"],
		["History", info.moments + " moment(s), editing #" + info.index],
		["Save id", info.id || "—"],
		["Format", info.format + (info.plus ? " · Plus fields present" : "")],
	];
	$("summary").innerHTML = rows
		.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(String(v))}</dd></div>`)
		.join("");
}

const mobileNavQuery = window.matchMedia("(max-width: 800px)");

function isMobileNav() {
	return mobileNavQuery.matches;
}

function menuIsOpen() {
	return $("cats-toggle")?.getAttribute("aria-expanded") === "true";
}

function setCatMenuOpen(open, { restoreFocus = false } = {}) {
	const nav = $("cats-nav");
	const toggle = $("cats-toggle");
	const menu = $("cats-menu");
	const backdrop = $("cats-backdrop");
	if (!nav || !toggle || !menu) return;

	if (!isMobileNav()) {
		nav.classList.remove("is-open");
		toggle.setAttribute("aria-expanded", "false");
		toggle.setAttribute("aria-hidden", "true");
		toggle.tabIndex = -1;
		menu.removeAttribute("hidden");
		menu.removeAttribute("inert");
		if (backdrop) backdrop.setAttribute("hidden", "");
		return;
	}

	const wasOpen = menuIsOpen();
	toggle.removeAttribute("aria-hidden");
	toggle.tabIndex = 0;
	nav.classList.toggle("is-open", open);
	toggle.setAttribute("aria-expanded", open ? "true" : "false");
	if (open) {
		menu.removeAttribute("hidden");
		menu.removeAttribute("inert");
		if (backdrop) backdrop.removeAttribute("hidden");
	} else {
		menu.setAttribute("hidden", "");
		menu.setAttribute("inert", "");
		if (backdrop) backdrop.setAttribute("hidden", "");
		if (restoreFocus && wasOpen) toggle.focus();
	}
}

function openCatMenu() {
	setCatMenuOpen(true);
	if (!isMobileNav()) return;
	const search = $("search");
	const menu = $("cats-menu");
	if (!search || !menu) return;
	void menu.offsetHeight;
	const focusSearch = () => {
		if (isMobileNav() && menuIsOpen()) search.focus();
	};
	focusSearch();
	if (document.activeElement !== search) {
		requestAnimationFrame(() => {
			focusSearch();
			if (document.activeElement !== search) setTimeout(focusSearch, 0);
		});
	}
}

function closeCatMenu(opts = {}) {
	setCatMenuOpen(false, opts);
}

function currentCategoryLabel() {
	const title = CATEGORIES.find(c => c.id === state.category);
	return title ? title.label : state.category;
}

function renderNav() {
	const wasOpen = menuIsOpen();
	$("cat-list").innerHTML = CATEGORIES.map(
		c =>
			`<li><button type="button" data-cat="${c.id}" ${
				state.category === c.id ? 'aria-current="true"' : ""
			}>${escapeHtml(c.label)}</button></li>`
	).join("");
	const name = $("cats-current-name");
	if (name) name.textContent = currentCategoryLabel();
	setCatMenuOpen(isMobileNav() ? wasOpen : false, { restoreFocus: false });
}

function escapeHtml(s) {
	return String(s)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

function valueOf(field) {
	return getPath(getActiveVariables(state.doc), field.path);
}

function isChanged(field) {
	try {
		return JSON.stringify(valueOf(field)) !== JSON.stringify(getPath(state.originalVars, field.path));
	} catch {
		return true;
	}
}

function applyField(field, raw) {
	const parsed = parseInput(field, raw);
	const vars = getActiveVariables(state.doc);
	const errs = validateValue(field, parsed, vars);
	state.fieldErrors[field.id] = errs;
	if (errs.length) {
		renderFields();
		renderDiff();
		return;
	}
	setPath(vars, field.path, parsed);
	renderFields();
	renderDiff();
	renderSummary();
}

function resetField(field) {
	const orig = getPath(state.originalVars, field.path);
	const vars = getActiveVariables(state.doc);
	if (orig === undefined) {
		/* leave absent */
	} else {
		setPath(vars, field.path, clone(orig));
	}
	delete state.fieldErrors[field.id];
	renderFields();
	renderDiff();
	renderSummary();
}

function renderFields() {
	const cat = state.category;
	const title = CATEGORIES.find(c => c.id === cat);
	$("cat-title").textContent = title ? title.label : cat;
	const currentName = $("cats-current-name");
	if (currentName) currentName.textContent = title ? title.label : cat;
	const isAdvanced = cat === "advanced";
	$("fields").classList.toggle("hidden", isAdvanced);
	$("advanced").classList.toggle("hidden", !isAdvanced);
	if (isAdvanced) {
		renderTree();
		return;
	}
	if (cat === "relationships") {
		/* no-op besides fields */
	}
	let fields = currentFields().filter(f => f.category === cat);
	fields = searchFields(fields, state.query);
	if (state.query) {
		fields = searchFields(currentFields(), state.query);
	}

	const vars = getActiveVariables(state.doc);
	let html = "";
	if (cat === "relationships") {
		html += `<p class="help">Only adult named characters can be edited here. School students and Danny are left out on purpose — their relationship values stay unchanged. Dominance, trust and the game’s own label (love, respect, affection or interest) are shown; this is not a scene editor.</p>`;
	}
	if (cat === "money") {
		html += wornOverview(vars);
	}
	if (cat === "continence") {
		html += `<p class="help">These needs exist in DoL Plus. If your save is vanilla Degrees of Lewdity, the fields may be missing until the Plus game creates them.</p>`;
	}

	if (!fields.length) {
		html += `<p class="muted">No fields match this view.</p>`;
	}
	for (const field of fields) {
		if (field.plusOnly && vars[field.path.split(".")[0]] == null && getPath(vars, field.path) == null && cat !== "continence" && cat !== "transformations" && cat !== "reputation") {
			/* still show so people can add Plus values if they want */
		}
		html += renderField(field, vars);
	}
	$("fields").innerHTML = html;
}

function wornOverview(vars) {
	const worn = vars.worn;
	if (!worn || typeof worn !== "object") return "";
	const items = [];
	for (const [slot, item] of Object.entries(worn)) {
		if (!item || typeof item !== "object") continue;
		const name = item.name || item.id || "";
		if (!name || name === "naked") continue;
		items.push(`<li><span class="mono">${escapeHtml(slot)}</span> — ${escapeHtml(String(name))}</li>`);
	}
	if (!items.length) return `<div class="worn"><p class="muted">No worn clothing names were found. Full clothing data is in Advanced.</p></div>`;
	return `<div class="worn"><p class="help">Currently worn items (name only). Use Advanced if you need to change a clothing object.</p><ul>${items.join("")}</ul></div>`;
}

function renderField(field, vars) {
	const value = getPath(vars, field.path);
	const changed = isChanged(field);
	const max = effectiveMax(field, vars);
	const errs = state.fieldErrors[field.id] || [];
	const original = getPath(state.originalVars, field.path);
	const rangeBits = [];
	if (field.type === "number" || field.type === "money-pence") {
		if (field.min != null) rangeBits.push("min " + field.min);
		if (max != null) rangeBits.push("max " + max);
	}
	rangeBits.push("default " + formatDisplay(field, field.default));
	if (changed) rangeBits.push("was " + formatDisplay(field, original));

	let control = "";
	if (field.type === "select") {
		const opts = (field.options || [])
			.map(o => {
				const sel = String(o.value) === String(value) ? " selected" : "";
				return `<option value="${escapeHtml(String(o.value))}"${sel}>${escapeHtml(o.label)}</option>`;
			})
			.join("");
		control = `<select data-field="${escapeHtml(field.id)}">${opts}</select>`;
	} else if (field.type === "boolean") {
		const on = value === true || value === 1 || value === "1";
		control = `<select data-field="${escapeHtml(field.id)}">
			<option value="1"${on ? " selected" : ""}>On</option>
			<option value="0"${!on ? " selected" : ""}>Off</option>
		</select>`;
	} else if (field.type === "string") {
		control = `<input type="text" data-field="${escapeHtml(field.id)}" value="${escapeHtml(value == null ? "" : value)}" />`;
	} else {
		control = `<input type="number" data-field="${escapeHtml(field.id)}" value="${escapeHtml(value == null ? "" : value)}" ${
			field.min != null ? `min="${field.min}"` : ""
		} ${max != null ? `max="${max}"` : ""} step="${field.step || 1}" />`;
	}

	return `<article class="field${changed ? " changed" : ""}" data-id="${escapeHtml(field.id)}">
		<div class="field-head">
			<label for="unused">${escapeHtml(field.label)}</label>
			${field.plusOnly ? '<span class="badge" title="DoL Plus only">Plus</span>' : ""}
		</div>
		<p class="help">${escapeHtml(field.help)}</p>
		<p class="meta">${escapeHtml("$" + field.path)} · ${escapeHtml(rangeBits.join(" · "))}</p>
		${field.warn ? `<p class="warn">${escapeHtml(field.warn)}</p>` : ""}
		<div class="field-controls">
			<div class="input">${control}</div>
			<button type="button" data-reset="${escapeHtml(field.id)}">Reset</button>
		</div>
		${errs.length ? `<p class="err">${errs.map(escapeHtml).join(" ")}</p>` : ""}
	</article>`;
}

function renderDiff() {
	if (!state.doc) return;
	const changes = collectDiff(state.originalVars, getActiveVariables(state.doc));
	if (!changes.length) {
		$("diff").innerHTML = `<p class="muted">No changes yet.</p>`;
		return;
	}
	$("diff").innerHTML =
		`<p>${changes.length} change${changes.length === 1 ? "" : "s"}:</p>` +
		"<ul>" +
		changes
			.slice(0, 400)
			.map(c => {
				const from = formatShort(c.from);
				const to = formatShort(c.to);
				return `<li><code>${escapeHtml(c.path)}</code> <span class="from">${escapeHtml(from)}</span> → <span class="to">${escapeHtml(to)}</span></li>`;
			})
			.join("") +
		(changes.length > 400 ? `<li>…and ${changes.length - 400} more</li>` : "") +
		"</ul>";
}

function formatShort(v) {
	if (v === undefined) return "(missing)";
	if (typeof v === "object") {
		try {
			const s = JSON.stringify(v);
			return s.length > 120 ? s.slice(0, 117) + "…" : s;
		} catch {
			return String(v);
		}
	}
	return String(v);
}

function renderTree() {
	const vars = getActiveVariables(state.doc);
	$("tree").innerHTML = renderTreeNode(vars, "");
}

function renderTreeNode(value, path) {
	if (value !== null && typeof value === "object") {
		const keys = Array.isArray(value) ? value.map((_, i) => String(i)) : Object.keys(value);
		if (!keys.length) {
			return `<div class="muted">${escapeHtml(path || "(empty)")} ${Array.isArray(value) ? "[]" : "{}"}</div>`;
		}
		return keys
			.map(k => {
				const childPath = path ? path + "." + k : k;
				const child = value[k];
				if (child !== null && typeof child === "object") {
					return `<details><summary><code>${escapeHtml(k)}</code> <span class="muted">${Array.isArray(child) ? "array[" + child.length + "]" : "object"}</span></summary>${renderTreeNode(child, childPath)}</details>`;
				}
				return renderTreeLeaf(childPath, k, child);
			})
			.join("");
	}
	return renderTreeLeaf(path, path, value);
}

function renderTreeLeaf(path, key, value) {
	const type = value === null ? "null" : typeof value;
	let input = "";
	if (type === "boolean") {
		input = `<select data-tree="${escapeHtml(path)}" data-kind="boolean">
			<option value="true"${value ? " selected" : ""}>true</option>
			<option value="false"${!value ? " selected" : ""}>false</option>
		</select>`;
	} else if (type === "number") {
		input = `<input type="number" step="any" data-tree="${escapeHtml(path)}" data-kind="number" value="${escapeHtml(value)}" />`;
	} else if (type === "string") {
		input = `<input type="text" data-tree="${escapeHtml(path)}" data-kind="string" value="${escapeHtml(value)}" />`;
	} else {
		input = `<span class="muted">${escapeHtml(String(value))}</span>`;
	}
	const warn = dangerousPath(path) ? `<span class="warn">Sensitive</span>` : "";
	return `<div class="kv"><code>${escapeHtml(key)}</code>${input}${warn}</div>`;
}

function dangerousPath(path) {
	return /ironman|prng|saveVersions|signature|idx$/.test(path);
}

function applyTree(path, kind, raw) {
	let value = raw;
	if (kind === "number") {
		const n = Number(raw);
		if (!Number.isFinite(n)) return;
		value = n;
	} else if (kind === "boolean") {
		value = raw === "true";
	}
	setPath(getActiveVariables(state.doc), path, value);
	renderDiff();
	renderSummary();
}

function exportSave() {
	if (!state.doc) return;
	const changes = collectDiff(state.originalVars, getActiveVariables(state.doc));
	if (!changes.length) {
		setStatus("export-status", "There are no changes to export.", true);
		return;
	}
	const errs = Object.values(state.fieldErrors).some(a => a && a.length);
	if (errs) {
		setStatus("export-status", "Fix the highlighted field errors before exporting.", true);
		return;
	}
	const text = encodeSave(state.doc);
	const info = describeSave(state.doc);
	const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
	const name = "degrees-of-lewdity" + (info.playerName ? "-" + info.playerName.replace(/[^\w-]+/g, "") : "") + "-edited-" + stamp + ".save";
	downloadText(name, text);
	setStatus("export-status", "Downloaded " + name + ".");
}

async function copySave() {
	if (!state.doc) return;
	const text = encodeSave(state.doc);
	try {
		await navigator.clipboard.writeText(text);
		setStatus("export-status", "Save string copied to the clipboard.");
	} catch {
		$("paste").value = text;
		$("paste").select();
		setStatus("export-status", "Clipboard was blocked. The string is in the paste box so you can copy it yourself.", true);
	}
}

function revertAll() {
	if (!state.doc || !state.originalVars) return;
	const vars = getActiveVariables(state.doc);
	// replace keys of the active variables object in place
	for (const k of Object.keys(vars)) delete vars[k];
	Object.assign(vars, clone(state.originalVars));
	state.fieldErrors = {};
	renderSummary();
	renderFields();
	renderDiff();
	setStatus("export-status", "All fields were restored to the original backup.");
}

$("btn-load").addEventListener("click", async () => {
	try {
		const pasted = $("paste").value.trim();
		const file = $("file").files && $("file").files[0];
		if (file && !pasted) {
			const text = await file.text();
			await loadFromText(text);
		} else if (pasted) {
			await loadFromText(pasted);
		} else if (file) {
			const text = await file.text();
			await loadFromText(text);
		} else {
			setStatus("load-status", "Choose a file or paste a save string first.", true);
		}
	} catch (err) {
		console.error(err);
		setStatus("load-status", err && err.message ? err.message : String(err), true);
	}
});

$("file").addEventListener("change", async ev => {
	const file = ev.target.files && ev.target.files[0];
	if (!file) return;
	try {
		await loadFromText(await file.text());
	} catch (err) {
		setStatus("load-status", err && err.message ? err.message : String(err), true);
	}
});

$("btn-clear").addEventListener("click", () => {
	$("paste").value = "";
	$("file").value = "";
	setStatus("load-status", "");
});

$("btn-backup").addEventListener("click", () => {
	if (!state.originalText) return;
	downloadText("degrees-of-lewdity-original-backup.save", state.originalText);
});

$("btn-revert").addEventListener("click", revertAll);
$("btn-download").addEventListener("click", exportSave);
$("btn-copy").addEventListener("click", copySave);

$("cat-list").addEventListener("click", ev => {
	const btn = ev.target.closest("button[data-cat]");
	if (!btn) return;
	state.category = btn.getAttribute("data-cat");
	renderNav();
	renderFields();
	if (isMobileNav()) closeCatMenu({ restoreFocus: false });
	const heading = $("cat-title");
	if (heading) {
		heading.focus({ preventScroll: true });
		heading.scrollIntoView({ block: "start", behavior: "smooth" });
	}
});

$("cats-toggle").addEventListener("click", ev => {
	ev.stopPropagation();
	if (!isMobileNav()) return;
	if (menuIsOpen()) closeCatMenu({ restoreFocus: true });
	else openCatMenu();
});

$("cats-backdrop").addEventListener("click", () => {
	if (isMobileNav() && menuIsOpen()) closeCatMenu({ restoreFocus: true });
});

document.addEventListener("pointerdown", ev => {
	if (!isMobileNav() || !menuIsOpen()) return;
	if (ev.target.closest("#cats-nav") || ev.target.closest("#cats-backdrop")) return;
	closeCatMenu({ restoreFocus: false });
});

document.addEventListener("keydown", ev => {
	if (ev.key !== "Escape") return;
	if (!isMobileNav() || !menuIsOpen()) return;
	ev.preventDefault();
	closeCatMenu({ restoreFocus: true });
});

document.addEventListener("focusin", ev => {
	if (!isMobileNav() || !menuIsOpen()) return;
	if (!ev.target.closest("#cats-nav")) closeCatMenu({ restoreFocus: false });
});

mobileNavQuery.addEventListener("change", () => {
	setCatMenuOpen(false, { restoreFocus: false });
});

$("search").addEventListener("input", ev => {
	state.query = ev.target.value;
	if (state.query) state.category = state.category; // keep
	renderFields();
});

$("fields").addEventListener("change", ev => {
	const el = ev.target.closest("[data-field]");
	if (!el) return;
	const field = currentFields().find(f => f.id === el.getAttribute("data-field"));
	if (!field) return;
	applyField(field, el.value);
});

$("fields").addEventListener("click", ev => {
	const btn = ev.target.closest("[data-reset]");
	if (!btn) return;
	const field = currentFields().find(f => f.id === btn.getAttribute("data-reset"));
	if (field) resetField(field);
});

$("tree").addEventListener("change", ev => {
	const el = ev.target.closest("[data-tree]");
	if (!el) return;
	applyTree(el.getAttribute("data-tree"), el.getAttribute("data-kind"), el.value);
});

// If a previous original backup exists in this browser, mention it.
try {
	if (localStorage.getItem("dolSaveEditor.originalBackup")) {
		setStatus("load-status", "A previous original backup is still stored in this browser. Loading a new save will replace it.");
	}
} catch {
	/* ignore */
}

setCatMenuOpen(false, { restoreFocus: false });

export { loadFromText, state };
