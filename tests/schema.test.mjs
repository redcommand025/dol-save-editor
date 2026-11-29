import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	PROTECTED_NPCS,
	STATIC_FIELDS,
	relationshipFields,
	validateValue,
	parseInput,
	searchFields,
	CONTINENCE_NAMES,
	NPC_NAME_LIST,
} from "../js/schema.js";

describe("schema rules", () => {
	it("keeps school students and Danny out of relationship editing", () => {
		for (const name of ["Robin", "Whitney", "Kylar", "Sydney", "Alex", "Gwylan", "Danny"]) {
			assert.equal(PROTECTED_NPCS.has(name), true, name);
		}
		const variables = {
			NPCName: NPC_NAME_LIST.map(nam => ({
				nam,
				love: 10,
				lust: 5,
				dom: 1,
				trust: 2,
				teen: PROTECTED_NPCS.has(nam) ? 1 : 0,
			})),
		};
		const fields = relationshipFields(variables);
		const labels = fields.map(f => f.label).join("\n");
		for (const name of ["Robin", "Whitney", "Kylar", "Sydney", "Alex", "Gwylan", "Danny"]) {
			assert.equal(fields.some(f => f.path.includes(name) || f.label.startsWith(name + " ")), false, name);
			assert.doesNotMatch(labels, new RegExp("^" + name + " ", "m"));
		}
		assert.equal(fields.some(f => f.label.startsWith("Eden ")), true);
		assert.equal(fields.some(f => f.label.startsWith("Bailey ")), true);
		assert.equal(fields.some(f => f.label.startsWith("Avery ")), true);
	});

	it("uses defaults and ranges taken from the game init", () => {
		const byId = Object.fromEntries(STATIC_FIELDS.map(f => [f.id, f]));
		assert.equal(byId.money.default, 500);
		assert.equal(byId.money.help.includes("pence"), true);
		assert.equal(byId.purity.default, 1000);
		assert.equal(byId.purity.max, 1000);
		assert.equal(byId.beauty.default, 100);
		assert.equal(byId.beauty.max, 10000);
		assert.equal(byId.willpower.default, 200);
		assert.equal(byId.willpower.max, 1000);
		assert.equal(byId.stress.max, 10000);
		assert.equal(byId.trauma.max, 5000);
		assert.equal(byId.control.default, 1000);
		assert.equal(byId.science.default, 100);
		assert.equal(byId.hairlength.default, 200);
		assert.equal(byId.plusHunger.default, 2000);
		assert.equal(byId.plusHunger.max, 2000);
		assert.equal(byId.plusHunger.plusOnly, true);
		assert.equal(byId.plusContinence.default, 3);
		assert.equal(CONTINENCE_NAMES[3], "Normal");
		assert.equal(CONTINENCE_NAMES.length, 7);
		assert.equal(byId.plusContRep.max, 1000);
		assert.equal(byId.transformPreferred.default, "automatic");
		assert.equal(byId.wolfbuild.plusOnly, false);
		assert.equal(byId.bunny.plusOnly, true);
	});

	it("validates numbers and marks Plus fields", () => {
		const money = STATIC_FIELDS.find(f => f.id === "money");
		assert.deepEqual(validateValue(money, -1, {}), ["Minimum is 0."]);
		assert.equal(validateValue(money, 750, {}).length, 0);
		assert.equal(parseInput(money, "750"), 750);
		const plus = STATIC_FIELDS.filter(f => f.plusOnly);
		assert.ok(plus.length >= 10);
		assert.ok(searchFields(STATIC_FIELDS, "rumour").some(f => f.id === "plusContRep"));
	});
});
