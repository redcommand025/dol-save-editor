/**
 * Field catalog for the DoL / DoL Plus save editor.
 * Names, defaults and ranges come from the DoL Plus source
 * (game/04-Variables/variables-start.twee, variables-start2.twee,
 *  game/ModLI/plus-needs/needs.js, game/03-JavaScript/plus-transform-choice.js,
 *  game/04-Variables/variables-static.twee).
 *
 * Plus-only fields are marked plusOnly: true.
 *
 * School students and Danny are not given relationship (love / lust / dominance)
 * editors. Teen flags in npcNamed.twee: Gwylan, Kylar, Robin, Whitney, Alex, Sydney.
 */

export const CATEGORIES = [
	{ id: "character", label: "Character" },
	{ id: "stats", label: "Stats & skills" },
	{ id: "mental", label: "Traits & mental state" },
	{ id: "money", label: "Money & inventory" },
	{ id: "time", label: "Time & calendar" },
	{ id: "location", label: "Location" },
	{ id: "reputation", label: "Reputation & fame" },
	{ id: "relationships", label: "Relationships" },
	{ id: "transformations", label: "Transformations" },
	{ id: "continence", label: "Continence" },
	{ id: "settings", label: "Settings & flags" },
	{ id: "advanced", label: "Advanced" },
];

/** Named NPCs flagged teen in variables-static / npcNamed init. No romantic or sexual editing. */
export const PROTECTED_NPCS = new Set([
	"Robin",
	"Whitney",
	"Kylar",
	"Sydney",
	"Alex",
	"Gwylan",
	"Danny",
]);

export const NPC_NAME_LIST = [
	"Avery",
	"Bailey",
	"Briar",
	"Charlie",
	"Darryl",
	"Doren",
	"Eden",
	"Gwylan",
	"Harper",
	"Jordan",
	"Kylar",
	"Landry",
	"Leighton",
	"Mason",
	"Morgan",
	"River",
	"Robin",
	"Sam",
	"Sirris",
	"Whitney",
	"Winter",
	"Black Wolf",
	"Niki",
	"Quinn",
	"Remy",
	"Alex",
	"Great Hawk",
	"Wren",
	"Sydney",
	"Ivory Wraith",
	"Zephyr",
	"Night Monster",
	"Riley",
	"Poppy",
];

/** From setup.loveAlias in variables-static.twee (plain relationship labels). */
export const NPC_RELATION_LABEL = {
	Avery: "Love",
	Bailey: "Respect",
	Briar: "Respect",
	Charlie: "Respect",
	Darryl: "Affection",
	Doren: "Affection",
	Eden: "Love",
	Harper: "Interest",
	Jordan: "Respect",
	Landry: "Interest",
	Leighton: "Interest",
	Mason: "Affection",
	Morgan: "Affection",
	Riley: "Respect",
	River: "Respect",
	Sam: "Respect",
	Sirris: "Affection",
	Winter: "Affection",
	"Black Wolf": "Love",
	Niki: "Respect",
	Poppy: "Love",
	Quinn: "Interest",
	Remy: "Interest",
	"Great Hawk": "Love",
	Wren: "Affection",
	"Ivory Wraith": "Love",
	Zephyr: "Interest",
	"Night Monster": "Love",
};

export const EYE_COLOURS = [
	"purple",
	"dark blue",
	"light blue",
	"amber",
	"hazel",
	"brown",
	"green",
	"red",
	"pink",
	"black",
	"grey",
	"light grey",
	"lime green",
];

export const SKIN_COLOURS = ["light", "medium", "dark", "gyaru", "rlight", "rmedium", "rdark"];

export const FAME_KEYS = {
	exhibitionism: "How widely people talk about you showing off in public.",
	prostitution: "Reputation for selling sexual services.",
	bestiality: "Rumours involving animals. Kept here only because the game stores it; edit with care.",
	sex: "General sexual reputation around town.",
	rape: "Reputation involving assault rumours.",
	good: "Kindness / helpful reputation. High values (400+) also soften some rumour comments in DoL Plus.",
	business: "Business or commercial reputation.",
	scrap: "Fighting / scrap reputation.",
	pimp: "Reputation for managing others' work.",
	social: "General social standing.",
	model: "Modelling reputation.",
	pregnancy: "Pregnancy-related reputation.",
	impreg: "Impregnation-related reputation.",
};

export const CRIME_KEYS = {
	assault: "assault",
	coercion: "coercion",
	destruction: "destruction of property",
	exposure: "indecent exposure",
	obstruction: "obstruction of justice",
	prostitution: "prostitution",
	resisting: "resisting arrest",
	thievery: "thievery",
	petty: "petty thievery",
	trespassing: "trespassing",
};

export const CONTINENCE_NAMES = ["Leaky", "Weak", "Unreliable", "Normal", "Strong", "Iron", "Steel"];

export const TRANSFORM_FORMS = [
	{ key: "wolf", label: "Wolf", stage: "wolfgirl", build: "wolfbuild", complete: 6, plusOnly: false },
	{ key: "cat", label: "Cat", stage: "cat", build: "catbuild", complete: 6, plusOnly: false },
	{ key: "cow", label: "Cow", stage: "cow", build: "cowbuild", complete: 6, plusOnly: false },
	{ key: "bird", label: "Bird", stage: "harpy", build: "birdbuild", complete: 6, plusOnly: false },
	{ key: "fox", label: "Fox", stage: "fox", build: "foxbuild", complete: 6, plusOnly: false },
	{ key: "angel", label: "Angel", stage: "angel", build: "angelbuild", complete: 6, plusOnly: false },
	{ key: "demon", label: "Demon", stage: "demon", build: "demonbuild", complete: 6, plusOnly: false },
	{ key: "bunny", label: "Bunny", stage: "bunny", build: "bunnybuild", complete: 6, plusOnly: true },
	{ key: "bee", label: "Bee", stage: "bee", build: "beebuild", complete: 6, plusOnly: true },
	{ key: "sheep", label: "Sheep", stage: "sheep", build: "sheepbuild", complete: 6, plusOnly: true },
	{ key: "deer", label: "Deer", stage: "deer", build: "deerbuild", complete: 6, plusOnly: true },
	{ key: "bear", label: "Bear", stage: "bear", build: "bearbuild", complete: 6, plusOnly: true },
	{ key: "waterdragon", label: "Water dragon", stage: "waterdragon", build: "waterdragonbuild", complete: 7, plusOnly: true },
	{ key: "dragon", label: "Dragon", stage: "dragon", build: "dragonbuild", complete: 6, plusOnly: true },
	{ key: "lizard", label: "Lizard", stage: "lizard", build: "lizardbuild", complete: 6, plusOnly: true },
	{ key: "dolphin", label: "Dolphin", stage: "dolphin", build: "dolphinbuild", complete: 6, plusOnly: true },
	{ key: "dog", label: "Dog", stage: "dog", build: "dogbuild", complete: 6, plusOnly: true },
	{ key: "fish", label: "Fish", stage: "fish", build: "fishbuild", complete: 6, plusOnly: true },
	{ key: "raccoon", label: "Raccoon", stage: "raccoon", build: "raccoonbuild", complete: 6, plusOnly: true },
	{ key: "horse", label: "Horse", stage: "horse", build: "horsebuild", complete: 6, plusOnly: true },
	{ key: "spider", label: "Spider", stage: "spider", build: "spiderbuild", complete: 6, plusOnly: true },
	{ key: "frog", label: "Frog", stage: "frog", build: "frogbuild", complete: 6, plusOnly: true },
	{ key: "pig", label: "Pig", stage: "pig", build: "pigbuild", complete: 6, plusOnly: true },
];

export const TRANSFORM_PREFERRED_OPTIONS = ["automatic", "okami", "wolf", "cat", "cow", "seraphim", "bird", "kitsune", "fox", ...TRANSFORM_FORMS.filter(f => !["wolf","cat","cow","bird","fox","angel","demon"].includes(f.key)).map(f => f.key)];

const GENDER_OPTIONS = [
	{ value: "m", label: "Male" },
	{ value: "f", label: "Female" },
	{ value: "n", label: "Neutral / other" },
	{ value: "h", label: "Hermaphrodite" },
	{ value: 0, label: "Unset (0, before character creation)" },
	{ value: 1, label: "Legacy 1" },
];

function f(partial) {
	return {
		type: "number",
		step: 1,
		plusOnly: false,
		...partial,
	};
}

function buildStaticFields() {
	const fields = [];

	// ---- Character ----
	fields.push(
		f({
			id: "player.name",
			path: "player.name",
			category: "character",
			label: "Name",
			type: "string",
			default: "",
			help: "The name the game uses for you. Set during character creation ($player.name).",
		}),
		f({
			id: "saveName",
			path: "saveName",
			category: "character",
			label: "Save name",
			type: "string",
			default: "",
			help: "Optional label stored on the save ($saveName). This is not your character's name.",
		}),
		f({
			id: "player.gender",
			path: "player.gender",
			category: "character",
			label: "Gender identity",
			type: "select",
			options: GENDER_OPTIONS,
			default: 0,
			help: "How the character identifies ($player.gender). Starts as 0 until character creation, then usually 'm', 'f' or another letter.",
		}),
		f({
			id: "player.sex",
			path: "player.sex",
			category: "character",
			label: "Biological sex",
			type: "select",
			options: GENDER_OPTIONS,
			default: 0,
			help: "Body sex used by the game ($player.sex). Starts as 0 until character creation.",
		}),
		f({
			id: "player.gender_body",
			path: "player.gender_body",
			category: "character",
			label: "Body presentation",
			type: "select",
			options: GENDER_OPTIONS,
			default: 0,
			help: "Body presentation ($player.gender_body).",
		}),
		f({
			id: "player.pronoun",
			path: "player.pronoun",
			category: "character",
			label: "Pronoun set",
			type: "select",
			options: GENDER_OPTIONS,
			default: 0,
			help: "Pronoun selector ($player.pronoun).",
		}),
		f({
			id: "eyeselect",
			path: "eyeselect",
			category: "character",
			label: "Eye colour",
			type: "select",
			options: EYE_COLOURS.map(c => ({ value: c, label: c })),
			default: "brown",
			help: "Chosen or random eye colour from character setup ($eyeselect).",
		}),
		f({
			id: "haircolour",
			path: "haircolour",
			category: "character",
			label: "Hair colour",
			type: "string",
			default: "",
			help: "Current hair colour ($haircolour). Often starts equal to $naturalhaircolour.",
		}),
		f({
			id: "naturalhaircolour",
			path: "naturalhaircolour",
			category: "character",
			label: "Natural hair colour",
			type: "string",
			default: "",
			help: "Underlying natural hair colour ($naturalhaircolour).",
		}),
		f({
			id: "hairlength",
			path: "hairlength",
			category: "character",
			label: "Hair length",
			type: "number",
			min: 0,
			max: 1000,
			default: 200,
			help: "Hair length in the game's units ($hairlength). Default at new game is 200. Stages in setup go from short through shoulder, chest, navel, thighs, to feet.",
		}),
		f({
			id: "fringelength",
			path: "fringelength",
			category: "character",
			label: "Fringe length",
			type: "number",
			min: 0,
			max: 1000,
			default: 200,
			help: "Fringe length ($fringelength). Default 200.",
		}),
		f({
			id: "player.skin.color",
			path: "player.skin.color",
			category: "character",
			label: "Skin colour",
			type: "select",
			options: SKIN_COLOURS.map(c => ({ value: c, label: c })),
			default: "light",
			help: "Skin colour key on $player.skin.color. Default is light.",
		}),
		f({
			id: "player.breastsize",
			path: "player.breastsize",
			category: "character",
			label: "Chest size",
			type: "number",
			min: 0,
			max: 12,
			default: 0,
			help: "Chest size ($player.breastsize). New games also set $breastsizemin to 0 and $breastsizemax to 12. Some later content can raise the maximum; if your save has a higher max, the editor will allow it.",
		}),
		f({
			id: "player.bottomsize",
			path: "player.bottomsize",
			category: "character",
			label: "Hip / seat size",
			type: "number",
			min: 0,
			max: 12,
			default: 0,
			help: "Lower-body size ($player.bottomsize). Starts at 0.",
		}),
		f({
			id: "player.penissize",
			path: "player.penissize",
			category: "character",
			label: "Penis size",
			type: "number",
			min: 0,
			max: 8,
			default: 0,
			help: "Penis size ($player.penissize). Starts at 0. Only meaningful if the body has one.",
		}),
		f({
			id: "player.ballssize",
			path: "player.ballssize",
			category: "character",
			label: "Balls size",
			type: "number",
			min: 0,
			max: 8,
			default: 0,
			help: "Balls size ($player.ballssize). Starts at 0.",
		}),
		f({
			id: "birthmonth",
			path: "birthmonth",
			category: "character",
			label: "Birth month",
			type: "string",
			default: "september",
			help: "Birthday month ($birthmonth). Default is september.",
		}),
		f({
			id: "birthday",
			path: "birthday",
			category: "character",
			label: "Birth day",
			type: "number",
			min: 1,
			max: 31,
			default: 3,
			help: "Birthday day of month ($birthday). Default is 3.",
		})
	);

	// ---- Stats & skills ----
	fields.push(
		f({
			id: "beauty",
			path: "beauty",
			category: "stats",
			label: "Beauty",
			min: 0,
			maxPath: "beautymax",
			max: 10000,
			default: 100,
			help: "Appearance stat ($beauty). New game default 100. Capped by $beautymax (default 10000).",
		}),
		f({
			id: "physique",
			path: "physique",
			category: "stats",
			label: "Physique",
			min: 0,
			maxPath: "physiquemax",
			max: 20000,
			default: 3500,
			help: "Physical strength ($physique). New game default 3500. Capped by $physiquemax (default 20000). Starting body type later rescales this from $physiquesize.",
		}),
		f({
			id: "willpower",
			path: "willpower",
			category: "stats",
			label: "Willpower",
			min: 0,
			maxPath: "willpowermax",
			max: 1000,
			default: 200,
			help: "Willpower ($willpower). Default 200. Capped by $willpowermax (default 1000).",
		}),
		f({
			id: "science",
			path: "science",
			category: "stats",
			label: "Science",
			min: 0,
			max: 1000,
			default: 100,
			help: "Science skill ($science). Default 100. School total $school is the sum of the four subjects.",
		}),
		f({
			id: "maths",
			path: "maths",
			category: "stats",
			label: "Maths",
			min: 0,
			max: 1000,
			default: 100,
			help: "Maths skill ($maths). Default 100.",
		}),
		f({
			id: "english",
			path: "english",
			category: "stats",
			label: "English",
			min: 0,
			max: 1000,
			default: 100,
			help: "English skill ($english). Default 100.",
		}),
		f({
			id: "history",
			path: "history",
			category: "stats",
			label: "History",
			min: 0,
			max: 1000,
			default: 100,
			help: "History skill ($history). Default 100.",
		}),
		f({
			id: "swimmingskill",
			path: "swimmingskill",
			category: "stats",
			label: "Swimming",
			min: 0,
			max: 1000,
			default: 0,
			help: "Swimming skill ($swimmingskill). Default 0.",
		}),
		f({
			id: "athletics",
			path: "athletics",
			category: "stats",
			label: "Athletics",
			min: 0,
			max: 1000,
			default: 0,
			help: "Athletics ($athletics). Default 0.",
		}),
		f({
			id: "skulduggery",
			path: "skulduggery",
			category: "stats",
			label: "Skulduggery",
			min: 0,
			max: 1000,
			default: 0,
			help: "Stealth and theft skill ($skulduggery). Default 0.",
		}),
		f({
			id: "dancing",
			path: "dancing",
			category: "stats",
			label: "Dancing",
			min: 0,
			max: 1000,
			default: 0,
			help: "Dancing skill ($dancing). Default 0.",
		}),
		f({
			id: "tending",
			path: "tending",
			category: "stats",
			label: "Tending",
			min: 0,
			max: 1000,
			default: 0,
			help: "Farm / plant tending skill ($tending). Default 0.",
		}),
		f({
			id: "housekeeping",
			path: "housekeeping",
			category: "stats",
			label: "Housekeeping",
			min: 0,
			max: 1000,
			default: 0,
			help: "Housekeeping skill ($housekeeping). Default 0.",
		}),
		f({
			id: "school",
			path: "school",
			category: "stats",
			label: "School total",
			min: 0,
			max: 4000,
			default: 400,
			help: "Sum of the four school subjects ($school). Default 400 (100 each). The game often recalculates this; if it looks wrong after play, it will be refreshed.",
		}),
		f({
			id: "cool",
			path: "cool",
			category: "stats",
			label: "Cool",
			min: 0,
			max: 2000,
			default: 120,
			help: "School 'cool' score ($cool). Default 120.",
		}),
		f({
			id: "delinquency",
			path: "delinquency",
			category: "stats",
			label: "Delinquency",
			min: 0,
			max: 1000,
			default: 0,
			help: "School delinquency ($delinquency). Starts at 0. Higher values make some teachers less willing to let you leave class.",
		})
	);

	// ---- Mental / traits ----
	fields.push(
		f({
			id: "stress",
			path: "stress",
			category: "mental",
			label: "Stress",
			min: 0,
			maxPath: "stressmax",
			max: 10000,
			default: 0,
			help: "Current stress ($stress). Default 0. Capped by $stressmax (default 10000). High stress can cause breakdowns.",
		}),
		f({
			id: "trauma",
			path: "trauma",
			category: "mental",
			label: "Trauma",
			min: 0,
			maxPath: "traumamax",
			max: 5000,
			default: 0,
			help: "Trauma ($trauma). Default 0. Capped by $traumamax (default 5000).",
		}),
		f({
			id: "arousal",
			path: "arousal",
			category: "mental",
			label: "Arousal",
			min: 0,
			maxPath: "arousalmax",
			max: 10000,
			default: 0,
			help: "Arousal ($arousal). Default 0. Capped by $arousalmax (default 10000).",
		}),
		f({
			id: "control",
			path: "control",
			category: "mental",
			label: "Control",
			min: 0,
			maxPath: "controlmax",
			max: 1000,
			default: 1000,
			help: "Self-control ($control). Default 1000 (full). Capped by $controlmax (default 1000).",
		}),
		f({
			id: "pain",
			path: "pain",
			category: "mental",
			label: "Pain",
			min: 0,
			max: 200,
			default: 0,
			help: "Pain ($pain). Default 0. The game clamps this in play (commonly 0–200).",
		}),
		f({
			id: "tiredness",
			path: "tiredness",
			category: "mental",
			label: "Tiredness",
			min: 0,
			max: 2000,
			default: 0,
			help: "Tiredness / fatigue ($tiredness). Default 0. The fatigue cap is commonly 2000.",
		}),
		f({
			id: "awareness",
			path: "awareness",
			category: "mental",
			label: "Awareness",
			min: 0,
			max: 10000,
			default: 0,
			help: "Sexual awareness ($awareness). Default 0. Related $awarelevel is a derived stage and may be refreshed by the game.",
		}),
		f({
			id: "purity",
			path: "purity",
			category: "mental",
			label: "Purity",
			min: 0,
			max: 1000,
			default: 1000,
			help: "Purity ($purity). Default 1000 (the starting maximum). Lower values mean a more experienced or corrupted reputation in the game's terms.",
		}),
		f({
			id: "promiscuity",
			path: "promiscuity",
			category: "mental",
			label: "Promiscuity",
			min: 0,
			max: 100,
			default: 0,
			help: "Promiscuity trait ($promiscuity). Default 0. Trait stages are commonly around 15, 35, 55, 75 and 95.",
		}),
		f({
			id: "exhibitionism",
			path: "exhibitionism",
			category: "mental",
			label: "Exhibitionism",
			min: 0,
			max: 100,
			default: 0,
			help: "Exhibitionism trait ($exhibitionism). Default 0. Same stage breakpoints as promiscuity.",
		}),
		f({
			id: "deviancy",
			path: "deviancy",
			category: "mental",
			label: "Deviancy",
			min: 0,
			max: 100,
			default: 0,
			help: "Deviancy trait ($deviancy). Default 0. Same stage breakpoints as promiscuity.",
		}),
		f({
			id: "drunk",
			path: "drunk",
			category: "mental",
			label: "Drunkenness",
			min: 0,
			maxPath: "drunkmax",
			max: 1000,
			default: 0,
			help: "Drunkenness, if present ($drunk). Capped by $drunkmax (default 1000).",
		})
	);

	// ---- Money ----
	fields.push(
		f({
			id: "money",
			path: "money",
			category: "money",
			label: "Money",
			type: "money-pence",
			min: 0,
			max: 999999999,
			default: 500,
			help: "Cash on hand ($money). Stored in pence: 100 = £1.00. New game default is 500 (£5.00).",
		}),
		f({
			id: "blackmoney",
			path: "blackmoney",
			category: "money",
			label: "Black money",
			type: "money-pence",
			min: 0,
			max: 999999999,
			default: 0,
			help: "Under-the-table cash ($blackmoney), also in pence. Default 0.",
		})
	);

	// ---- Time ----
	fields.push(
		f({
			id: "timeStamp",
			path: "timeStamp",
			category: "time",
			label: "Time stamp",
			min: 0,
			max: 2000000000,
			default: 0,
			help: "In-game clock ($timeStamp). New game default is 0. The Time.date object is built from this. Changing it jumps the calendar; some daily flags may be out of sync until the next day rolls over.",
		})
	);

	// ---- Location ----
	fields.push(
		f({
			id: "location",
			path: "location",
			category: "location",
			label: "Location",
			type: "string",
			default: "home",
			help: "Current area tag ($location), such as home, town, school, park or beach. After the first start widget this is often 'banner', then set to 'home' in the second start widget. The passage you resume in is stored separately on the history moment (shown in the summary).",
		}),
		f({
			id: "bus",
			path: "bus",
			category: "location",
			label: "Bus / street marker",
			type: "string",
			default: "",
			help: "Optional finer location or bus-stop marker ($bus), used on some streets and alleys.",
		}),
		f({
			id: "outside",
			path: "outside",
			category: "location",
			label: "Outside",
			type: "boolean",
			default: 0,
			help: "Whether the player is outdoors ($outside). 1 = outside, 0 = inside.",
		})
	);

	// ---- Reputation ----
	for (const [key, help] of Object.entries(FAME_KEYS)) {
		fields.push(
			f({
				id: "fame." + key,
				path: "fame." + key,
				category: "reputation",
				label: "Fame: " + key,
				min: 0,
				max: 10000,
				default: 0,
				help: help + " Stored as $fame." + key + ". Default 0.",
			})
		);
	}
	fields.push(
		f({
			id: "plusContRep",
			path: "plusContRep",
			category: "reputation",
			label: "Town rumour score",
			min: 0,
			max: 1000,
			default: 0,
			plusOnly: true,
			help: "DoL Plus town rumour / accident reputation ($plusContRep). Range 0–1000, default 0. Public comments use this (and $plusContRepPublic). Levels run from unknown up to notorious.",
		}),
		f({
			id: "plusContRepPublic",
			path: "plusContRepPublic",
			category: "reputation",
			label: "Public rumour score",
			min: 0,
			max: 1000,
			default: 0,
			plusOnly: true,
			help: "DoL Plus public-facing rumour score ($plusContRepPublic). Range 0–1000, default 0. Catches up toward the town score over nights.",
		}),
		f({
			id: "schoolrep.continence",
			path: "schoolrep.continence",
			category: "reputation",
			label: "School rumour step",
			min: 0,
			max: 5,
			default: 0,
			plusOnly: true,
			help: "DoL Plus school rumour step ($schoolrep.continence). 0–5. Hallway comments use this.",
		})
	);
	for (const [key, label] of Object.entries(CRIME_KEYS)) {
		fields.push(
			f({
				id: "crime." + key + ".current",
				path: "crime." + key + ".current",
				category: "reputation",
				label: "Crime (" + label + ")",
				min: 0,
				max: 100000,
				default: 0,
				help: "Current wanted level for " + label + " ($crime." + key + ".current). Default 0. History and daily counters stay in Advanced.",
			})
		);
	}

	// ---- Transformations ----
	fields.push(
		f({
			id: "transformPreferred",
			path: "transformPreferred",
			category: "transformations",
			label: "Displayed transformation",
			type: "select",
			options: [
				{ value: "automatic", label: "Automatic (priority order)" },
				{ value: "okami", label: "Okami (hybrid)" },
				{ value: "seraphim", label: "Seraphim (hybrid)" },
				{ value: "kitsune", label: "Kitsune (hybrid)" },
				...TRANSFORM_FORMS.map(fr => ({ value: fr.key, label: fr.label + (fr.plusOnly ? " (Plus)" : "") })),
			],
			default: "automatic",
			plusOnly: true,
			help: "Which qualified form to show when several are active ($transformPreferred). Default 'automatic'. Plus-only; vanilla saves may not have this yet.",
		})
	);
	for (const fr of TRANSFORM_FORMS) {
		fields.push(
			f({
				id: fr.stage,
				path: fr.stage,
				category: "transformations",
				label: fr.label + " stage",
				min: 0,
				max: fr.complete,
				default: 0,
				plusOnly: fr.plusOnly,
				help:
					fr.label +
					" transformation stage ($" +
					fr.stage +
					"). 0 is none; " +
					fr.complete +
					" is the usual complete stage in this catalog. Default 0." +
					(fr.plusOnly ? " DoL Plus only." : ""),
			}),
			f({
				id: fr.build,
				path: fr.build,
				category: "transformations",
				label: fr.label + " build-up",
				min: 0,
				max: 100,
				default: 0,
				plusOnly: fr.plusOnly,
				help: "Progress toward the next " + fr.label + " stage ($" + fr.build + "). Default 0.",
			})
		);
	}

	// ---- Continence (Plus) ----
	fields.push(
		f({
			id: "plusHunger",
			path: "plusHunger",
			category: "continence",
			label: "Hunger (fullness)",
			min: 0,
			max: 2000,
			default: 2000,
			plusOnly: true,
			help: "DoL Plus hunger ($plusHunger). 2000 is fully satisfied, 0 is empty. Default 2000.",
		}),
		f({
			id: "plusThirst",
			path: "plusThirst",
			category: "continence",
			label: "Thirst (hydration)",
			min: 0,
			max: 2000,
			default: 2000,
			plusOnly: true,
			help: "DoL Plus thirst ($plusThirst). 2000 is fully quenched, 0 is empty. Default 2000.",
		}),
		f({
			id: "plusBladder",
			path: "plusBladder",
			category: "continence",
			label: "Bladder remaining",
			min: 0,
			max: 2000,
			default: 2000,
			plusOnly: true,
			help: "DoL Plus bladder capacity remaining ($plusBladder). 2000 is empty (comfortable), 0 means full / accident risk. Default 2000.",
		}),
		f({
			id: "plusBowels",
			path: "plusBowels",
			category: "continence",
			label: "Bowels remaining",
			min: 0,
			max: 2000,
			default: 2000,
			plusOnly: true,
			help: "DoL Plus bowels capacity remaining ($plusBowels). 2000 is empty (comfortable), 0 means full / accident risk. Default 2000.",
		}),
		f({
			id: "plusContinence",
			path: "plusContinence",
			category: "continence",
			label: "Continence level",
			type: "select",
			options: CONTINENCE_NAMES.map((name, i) => ({ value: i, label: i + " — " + name })),
			min: 0,
			max: 6,
			default: 3,
			plusOnly: true,
			help: "DoL Plus continence rank ($plusContinence). 0 Leaky, 1 Weak, 2 Unreliable, 3 Normal (default), 4 Strong, 5 Iron, 6 Steel.",
		}),
		f({
			id: "plusContinenceXP",
			path: "plusContinenceXP",
			category: "continence",
			label: "Continence XP",
			min: -10000,
			max: 10000,
			default: 0,
			plusOnly: true,
			help: "Experience toward the next continence level ($plusContinenceXP). Default 0.",
		})
	);

	// ---- Settings ----
	fields.push(
		f({
			id: "debug",
			path: "debug",
			category: "settings",
			label: "Debug mode",
			type: "boolean",
			default: 0,
			help: "In-game debug menu ($debug). 0 off (default for a normal new game), 1 on. Do not leave this on if you want a fair playthrough.",
		}),
		f({
			id: "ironmanmode",
			path: "ironmanmode",
			category: "settings",
			label: "Ironman mode",
			type: "boolean",
			default: false,
			warn: "Ironman saves are integrity-checked. Changing this or other values may make the official ironman loader refuse the save.",
			help: "Ironman flag ($ironmanmode). Default false. Leave this alone unless you know you want to turn it off.",
		}),
		f({
			id: "tutorial",
			path: "tutorial",
			category: "settings",
			label: "Tutorial flag",
			type: "number",
			min: 0,
			max: 10,
			default: 0,
			help: "Tutorial progress ($tutorial). Default 0.",
		}),
		f({
			id: "adultshopunlocked",
			path: "adultshopunlocked",
			category: "settings",
			label: "Adult shop unlocked",
			type: "boolean",
			default: 0,
			help: "Whether the Adult Shop (and related Plus store sizes) is unlocked ($adultshopunlocked).",
		}),
		f({
			id: "options.images",
			path: "options.images",
			category: "settings",
			label: "Images",
			type: "boolean",
			default: 1,
			help: "Show images ($options.images). Default 1 (on).",
		}),
		f({
			id: "options.audio",
			path: "options.audio",
			category: "settings",
			label: "Audio",
			type: "boolean",
			default: 1,
			help: "Master audio enable ($options.audio). Default 1.",
		}),
		f({
			id: "options.timestyle",
			path: "options.timestyle",
			category: "settings",
			label: "Clock style",
			type: "select",
			options: [
				{ value: "military", label: "24-hour" },
				{ value: "ampm", label: "12-hour" },
			],
			default: "military",
			help: "Clock display style ($options.timestyle). Default is military (24-hour).",
		}),
		f({
			id: "options.fahrenheit",
			path: "options.fahrenheit",
			category: "settings",
			label: "Fahrenheit",
			type: "boolean",
			default: false,
			help: "Use Fahrenheit for temperatures ($options.fahrenheit). Default false.",
		})
	);

	return fields;
}

export const STATIC_FIELDS = buildStaticFields();

export function npcIndex(variables, name) {
	const list = variables && variables.NPCName;
	if (!Array.isArray(list)) return -1;
	return list.findIndex(n => n && (n.nam === name || n.description === name));
}

/**
 * Relationship fields for adult named NPCs present in the save.
 * Student / teen characters and Danny are omitted on purpose.
 */
export function relationshipFields(variables) {
	const fields = [];
	const list = variables && variables.NPCName;
	if (!Array.isArray(list)) return fields;
	for (const npc of list) {
		if (!npc || !npc.nam) continue;
		if (PROTECTED_NPCS.has(npc.nam) || npc.teen === 1) continue;
		const i = npcIndex(variables, npc.nam);
		if (i < 0) continue;
		const rel = NPC_RELATION_LABEL[npc.nam] || "Trust";
		const prefix = "NPCName." + i + ".";
		const helpBase = npc.nam + " is an adult named character. Values usually sit between 0 and 100 (default 0).";
		fields.push(
			f({
				id: prefix + "love",
				path: prefix + "love",
				category: "relationships",
				label: npc.nam + " — " + rel.toLowerCase(),
				min: -50,
				max: 200,
				default: 0,
				help: helpBase + " This is $NPCName[" + i + "].love, shown in-game as “" + rel + "”.",
			}),
			f({
				id: prefix + "lust",
				path: prefix + "lust",
				category: "relationships",
				label: npc.nam + " — interest",
				min: -50,
				max: 200,
				default: 0,
				help: helpBase + " This is lust (social/attraction interest), not a scene editor.",
			}),
			f({
				id: prefix + "dom",
				path: prefix + "dom",
				category: "relationships",
				label: npc.nam + " — dominance",
				min: -50,
				max: 200,
				default: 0,
				help: helpBase + " Dominance ($NPCName[" + i + "].dom).",
			}),
			f({
				id: prefix + "trust",
				path: prefix + "trust",
				category: "relationships",
				label: npc.nam + " — trust",
				min: -50,
				max: 200,
				default: 0,
				help: helpBase + " Trust ($NPCName[" + i + "].trust).",
			})
		);
	}
	return fields;
}

export function allFields(variables) {
	const list = STATIC_FIELDS.slice();
	list.push(...relationshipFields(variables || {}));
	return list;
}

export function effectiveMax(field, variables) {
	if (field.maxPath && variables) {
		const v = variables[field.maxPath];
		if (Number.isFinite(v)) return v;
	}
	if (field.id === "player.breastsize" && variables && Number.isFinite(variables.breastsizemax)) {
		return variables.breastsizemax;
	}
	return field.max;
}

export function validateValue(field, value, variables) {
	const errors = [];
	if (value === undefined || value === null || value === "") {
		if (field.type === "string") return errors;
		if (field.type === "boolean") return errors;
	}
	if (field.type === "number" || field.type === "money-pence") {
		const n = Number(value);
		if (!Number.isFinite(n)) errors.push("Enter a number.");
		else {
			if (field.min != null && n < field.min) errors.push("Minimum is " + field.min + ".");
			const max = effectiveMax(field, variables);
			if (max != null && n > max) errors.push("Maximum is " + max + ".");
		}
	}
	return errors;
}

export function formatDisplay(field, value) {
	if (field.type === "money-pence") {
		const n = Number(value);
		if (!Number.isFinite(n)) return "";
		const pounds = n / 100;
		return "£" + pounds.toFixed(2) + " (" + n + " pence)";
	}
	if (field.type === "boolean") return value === true || value === 1 || value === "1" ? "On" : "Off";
	return value == null ? "" : String(value);
}

export function parseInput(field, raw) {
	if (field.type === "boolean") {
		if (raw === true || raw === "true" || raw === "1" || raw === 1) return 1;
		if (raw === false || raw === "false" || raw === "0" || raw === 0 || raw === "") return 0;
		return raw;
	}
	if (field.type === "number" || field.type === "money-pence") {
		if (raw === "" || raw == null) return raw;
		const n = Number(raw);
		return Number.isFinite(n) ? n : raw;
	}
	if (field.type === "select") {
		const opt = (field.options || []).find(o => String(o.value) === String(raw));
		if (opt) return opt.value;
		if (field.min != null || field.max != null) {
			const n = Number(raw);
			if (Number.isFinite(n)) return n;
		}
		return raw;
	}
	return raw;
}

export function searchFields(fields, query) {
	const q = (query || "").trim().toLowerCase();
	if (!q) return fields;
	return fields.filter(f =>
		[f.label, f.path, f.help, f.id, f.category].filter(Boolean).join(" ").toLowerCase().includes(q)
	);
}
