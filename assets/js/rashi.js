// =========================================================
// The family's Rashi chart, and the rules that sort a name into it.
// Letters are exactly the ones on the family's own sheet. Sort by the Indian
// letter, never by English spelling: "D" can be द (Meen) or ड (Kark).
// =========================================================
const RASHIS = [
  { id: "mesh",     name: "Mesh",     guj: "મેષ",     zodiac: "Aries",       animal: "ram",       letters: [["अ", "A"], ["ल", "La"], ["ई", "E, I"]] },
  { id: "vrushabh", name: "Vrushabh", guj: "વૃષભ",    zodiac: "Taurus",      animal: "bull",      letters: [["ब", "Ba"], ["व", "Va"], ["ऊ", "U"]] },
  { id: "mithun",   name: "Mithun",   guj: "મિથુન",   zodiac: "Gemini",      animal: "monkey",    letters: [["क", "Ka"], ["छ", "Chha"], ["घ", "Gha"]] },
  { id: "kark",     name: "Kark",     guj: "કર્ક",     zodiac: "Cancer",      animal: "crab",      letters: [["ड", "Da (hard)"], ["ह", "Ha"]] },
  { id: "sinh",     name: "Sinh",     guj: "સિંહ",     zodiac: "Leo",         animal: "lion",      letters: [["म", "Ma"], ["ट", "Ta (hard)"]] },
  { id: "kanya",    name: "Kanya",    guj: "કન્યા",    zodiac: "Virgo",       animal: "peacock",   letters: [["प", "Pa"], ["ठ", "Tha (hard)"], ["ण", "Na (hard)"]] },
  { id: "tula",     name: "Tula",     guj: "તુલા",     zodiac: "Libra",       animal: "flamingo",  letters: [["र", "Ra"], ["त", "Ta"]] },
  { id: "vrushik",  name: "Vrushik",  guj: "વૃશ્ચિક",  zodiac: "Scorpio",     animal: "scorpion",  letters: [["न", "Na"], ["य", "Ya"]] },
  { id: "dhanu",    name: "Dhanu",    guj: "ધનુ",     zodiac: "Sagittarius", animal: "horse",     letters: [["भ", "Bha"], ["ध", "Dha"], ["फ", "Pha, Fa"], ["ढ", "Dha (hard)"]] },
  { id: "makar",    name: "Makar",    guj: "મકર",     zodiac: "Capricorn",   animal: "crocodile", letters: [["ख", "Kha"], ["ज", "Ja"]] },
  { id: "kumbh",    name: "Kumbh",    guj: "કુંભ",     zodiac: "Aquarius",    animal: "elephant",  letters: [["ग", "Ga"], ["स", "Sa"], ["श", "Sha"], ["ष", "Sha"]] },
  { id: "meen",     name: "Meen",     guj: "મીન",     zodiac: "Pisces",      animal: "fish",      letters: [["द", "Da"], ["च", "Cha"], ["थ", "Tha"], ["झ", "Jha"]] },
];

// The Moon's Rashi around the due date, to the minute, in Pacific time (Lahiri ayanamsa, from NASA JPL Moon positions).
// Published panchangs agree to within about a minute.
// Whatever day it is, the moment of birth counts, not the time zone. Empty this list to stop highlighting.
const LIKELY = [
  { id: "makar", when: "January\u00a08, 2:29\u00a0am and January\u00a010, 3:05\u00a0pm" },
  { id: "kumbh", when: "January\u00a010, 3:05\u00a0pm and January\u00a013, 2:10\u00a0am" },
  { id: "meen", when: "January\u00a013, 2:10\u00a0am and January\u00a015, 10:21\u00a0am" },
  { id: "mesh", when: "January\u00a015, 10:21\u00a0am and January\u00a017, 2:52\u00a0pm" },
].map((l) => Object.assign(RASHIS.find((r) => r.id === l.id), { when: l.when }));

const LETTER_TO_RASHI = {};
RASHIS.forEach((r) => r.letters.forEach(([l]) => { LETTER_TO_RASHI[l] = r; }));

// Shown only when an English spelling could be more than one letter.
const SOUND_HINTS = {
  "द": "soft D, as in Diya",      "ड": "hard D, as in Damru",
  "त": "soft T, as in Tara",      "ट": "hard T, as in Tina",
  "थ": "soft Th, as in Thali",    "ठ": "hard Th, as in Thakur",
  "च": "Ch, as in Chandni",       "छ": "Chh, as in Chhaya",
  "ज": "J or Z, as in Jiya", "झ": "Jh, as in Jharna",
};

// Longest match first. The most likely letter comes first in each list.
const ENGLISH_SOUNDS = [
  [/^oo/, ["ऊ"]],                        // Oorja, Oorvi
  [/^(gy|gn|jn|dny|o|aum|x)/, []],       // ज्ञ, ओ and X aren't on the chart: sort by hand
  [/^chh/, ["छ"]], [/^ch/, ["च", "छ"]],
  [/^jhanv/, ["ज", "झ"]], [/^jh/, ["झ", "ज"]], [/^j/, ["ज"]],  [/^z/, ["ज", "झ"]],
  [/^dh/, ["ध"]],  [/^d/, ["द", "ड"]],
  [/^th/, ["थ", "ठ"]], [/^t/, ["त", "ट"]],
  [/^kh/, ["ख"]],  [/^[kqc]/, ["क"]],
  [/^gh/, ["घ"]],  [/^g/, ["ग"]],
  [/^bh/, ["भ"]],  [/^b/, ["ब"]],
  [/^(ph|f)/, ["फ"]], [/^p/, ["प"]],
  [/^sh/, ["श"]],  [/^s/, ["स"]],
  [/^[vw]/, ["व"]], [/^h/, ["ह"]], [/^m/, ["म"]], [/^n/, ["न"]],
  [/^r/, ["र"]],   [/^y/, ["य"]],  [/^l/, ["ल"]],
  [/^a/, ["अ"]],   [/^[ei]/, ["ई"]], [/^u/, ["ऊ"]],
];
const toHindi = (s) => s.replace(/[\u0A80-\u0AFF]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x180));
const VOWELS = { "आ": "अ", "इ": "ई", "ए": "ई", "ऐ": "ई", "ऍ": "ई", "उ": "ऊ", "ऋ": "र" };

// Returns the possible starting letters, best guess first. [] = not on the chart.
function startingLetters(name) {
  let s = String(name || "").trim().toLowerCase().normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "");
  if (!s) return [];
  // Gujarati letters sit exactly 0x180 above their Hindi equivalents.
  s = toHindi(s);
  if (/^[\u0900-\u097F]/.test(s)) {
    if (s.startsWith("ज्ञ")) return [];
    const l = VOWELS[s[0]] || s[0];
    return LETTER_TO_RASHI[l] ? [l] : [];
  }
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hit = ENGLISH_SOUNDS.find(([re]) => re.test(s));
  return hit ? hit[1] : [];
}

// Other spellings the parents might type in the sheet's Rashi column.
const ALSO = {
  mesha: "mesh", vrishabh: "vrushabh", vrishabha: "vrushabh", vrushabha: "vrushabh", mithuna: "mithun", karka: "kark",
  singh: "sinh", simha: "sinh", sinha: "sinh", vrushchik: "vrushik", vrishchik: "vrushik", vrischik: "vrushik", vrishchika: "vrushik",
  dhan: "dhanu", dhanush: "dhanu", makara: "makar", kumbha: "kumbh", min: "meen", meena: "meen",
};

// A row from the sheet -> its Rashi. A Rashi typed in the sheet always wins.
function rashiFor(row) {
  const typed = toHindi(String(row.rashi || "").trim().toLowerCase());
  const byName = typed && RASHIS.find((r) => [r.id, r.zodiac.toLowerCase(), toHindi(r.guj)].includes(ALSO[typed] || typed));
  if (byName) return byName;
  if (LETTER_TO_RASHI[row.letter]) return LETTER_TO_RASHI[row.letter];
  return LETTER_TO_RASHI[startingLetters(row.name)[0]] || null;
}

if (typeof module !== "undefined") module.exports = { RASHIS, LIKELY, startingLetters, rashiFor, LETTER_TO_RASHI };
