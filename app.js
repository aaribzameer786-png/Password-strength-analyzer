"use strict";

/* Expanded list of widely breached passwords (numeric runs, keyboard walks, defaults, common words) */
const COMMON = new Set([
  "password", "password1", "password12", "password123", "password1234", "password1!", "password@123",
  "p@ssw0rd", "p@ssword", "passw0rd", "p@ssw0rd123", "pass", "pass123", "pass@123", "passpass",
  "1234", "12345", "123456", "1234567", "12345678", "123456789", "1234567890", "0123456789",
  "12345678910", "987654321", "12344321", "111111", "11111111", "000000", "00000000",
  "222222", "333333", "444444", "555555", "666666", "7777777", "888888", "88888888", "999999",
  "123123", "123123123", "654321", "121212", "112233", "102030", "147258369", "2580", "1212", "1313",
  "2020", "2021", "2022", "2023", "2024", "2025", "2026", "aa123456", "a123456", "a1b2c3", "abcd1234",
  "abc123", "abc12345", "abcd12345", "1234abcd", "1234qwer", "123qwe", "qwe123", "qweqwe",
  "qwerty", "qwerty1", "qwerty123", "qwerty12345", "qwerty@123", "qwertyuiop", "qwertyui",
  "1q2w3e", "1q2w3e4r", "1q2w3e4r5t", "1qaz2wsx", "zaq12wsx", "qazwsx", "qazwsxedc",
  "asdf", "asdfgh", "asdfghjkl", "asdf1234", "asdfasdf", "zxcvbnm", "zxcvbnm123",
  "poiuytrewq", "lkjhgfdsa", "mnbvcxz", "azerty", "azerty123",
  "admin", "admin123", "admin1234", "admin@123", "admin@1234", "administrator",
  "root", "root123", "toor", "user", "user123", "guest", "login", "manager", "system",
  "support", "service", "demo", "default", "default123", "changeme", "changeme123",
  "test", "test123", "test1234", "test@123", "temp123", "oracle", "cisco", "access",
  "welcome", "welcome1", "welcome123", "welcome@123", "letmein", "letmein123",
  "hello", "hello123", "hello@123", "iloveyou", "iloveyou1", "lovely", "sweetheart",
  "babygirl", "angel", "forever", "always", "friends", "family", "happy", "smile",
  "monkey", "dragon", "master", "sunshine", "princess", "trustno1", "shadow", "freedom",
  "secret", "magic", "heaven", "starlight", "diamond", "platinum", "whatever", "nothing", "nobody", "unknown",
  "football", "baseball", "soccer", "cricket", "liverpool", "arsenal", "chelsea", "barcelona",
  "realmadrid", "manutd", "cristiano", "messi", "sachin", "virat", "kohli", "dhoni",
  "superman", "batman", "spiderman", "ironman", "avengers", "starwars", "matrix", "pokemon", "naruto",
  "michael", "jennifer", "jordan", "hunter", "harley", "ranger", "buster", "thomas", "tigger",
  "robert", "charlie", "andrew", "daniel", "matthew", "jessica", "ashley", "nicole",
  "anthony", "william", "david", "richard", "joseph", "charles", "alex", "taylor",
  "cheese", "chocolate", "strawberry", "pepper", "ginger", "apple", "banana", "coffee",
  "summer", "winter", "spring", "autumn", "flower", "butterfly", "sunflower", "mustang", "killer",
  "computer", "internet", "security", "hacker", "samsung", "iphone", "google", "facebook",
  "instagram", "linkedin", "youtube", "netflix", "amazon", "microsoft", "windows",
  "india", "india123", "india@123", "bharat", "mumbai", "delhi", "bangalore", "hyderabad",
  "chennai", "kolkata", "pakistan", "london", "paris", "newyork", "super123",
  "love", "hunter2", "passphrase", "correcthorsebatterystaple"
]);

const COMMON_ALPHA_WORDS = Array.from(COMMON).filter((w) => /^[a-z]{5,}$/.test(w));

const KB_TRACKS = [
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "1234567890",
  "1qaz2wsx3edc4rfv5tgb6yhn7ujm8ik9ol0p",
  "qazwsxedcrfvtgbyhnujmikolp",
  "741852963",
  "159357",
  "azertyuiop"
];

const KB_PATTERNS = [
  "pass", "admin", "login", "iloveyou", "letmein", "welcome", "0000"
];

/* 512-word curated offline wordlist (9.0 bits per word) */
const WORDS = [
  "acorn", "agate", "alder", "almond", "alpaca", "amber", "anchor", "anise",
  "antler", "anvil", "apricot", "arch", "arctic", "argon", "armor", "arrow",
  "aspen", "aster", "atlas", "atoll", "atom", "attic", "aurora", "autumn",
  "avenue", "avocado", "awning", "axis", "azalea", "azure", "badge", "badger",
  "bagel", "bakery", "balcony", "bamboo", "banjo", "banner", "banyan", "barley",
  "barrel", "basalt", "basket", "basset", "beacon", "beaker", "beaver", "beetle",
  "belfry", "berry", "beryl", "birch", "bison", "blade", "blizzard", "blossom",
  "bluff", "bobcat", "boiler", "bonfire", "bonnet", "bonsai", "border", "boulder",
  "bouquet", "boxwood", "bramble", "branch", "brandy", "brass", "breeze", "briar",
  "brick", "bridge", "bridle", "bronze", "brook", "brush", "bucket", "buckler",
  "buffalo", "bugle", "builder", "bullet", "bumble", "bunker", "burrow", "bushel",
  "butter", "button", "cabin", "cactus", "cadence", "calico", "camel", "cameo",
  "camera", "camphor", "canal", "canary", "candle", "canine", "canyon", "caper",
  "capsule", "caramel", "carbon", "caribou", "carmine", "carpet", "carrot", "carver",
  "cascade", "cashew", "castle", "catkin", "cavern", "cedar", "celery", "cellar",
  "cement", "census", "chalet", "chalk", "chamfer", "channel", "chapel", "charter",
  "chasm", "cherry", "chess", "chestnut", "chime", "chimney", "chisel", "chrome",
  "cider", "cinder", "cinema", "cipher", "circle", "citadel", "citron", "citrus",
  "clamor", "clarinet", "clarity", "clasp", "clover", "cobalt", "cobble", "cocoa",
  "coconut", "codex", "collar", "colony", "column", "comet", "compass", "condor",
  "conifer", "copper", "coral", "cornet", "corona", "corral", "corset", "cosmos",
  "cotton", "cougar", "cove", "coyote", "cradle", "crater", "crayon", "creek",
  "crest", "cricket", "crimson", "crocus", "croquet", "crown", "crystal", "cubicle",
  "culvert", "curfew", "curtain", "cushion", "custom", "cyclone", "cypress", "dagger",
  "dahlia", "daisy", "damask", "dandelion", "dapple", "daybreak", "decade", "decibel",
  "deckle", "decoy", "delta", "denim", "desert", "desire", "detail", "device",
  "diadem", "dial", "diaper", "diesel", "digit", "dimple", "dinghy", "diorama",
  "dipole", "direct", "discus", "diver", "dizzy", "dock", "dodge", "dolphin",
  "domino", "donkey", "dorado", "dormer", "double", "dove", "dowel", "draft",
  "dragonfly", "drape", "drawer", "drift", "drizzle", "drone", "droplet", "druid",
  "drumlin", "duet", "dugout", "dune", "duplex", "durian", "duster", "dynamo",
  "eagle", "earring", "easel", "ebony", "echo", "eclipse", "eddy", "edition",
  "egret", "elder", "elegy", "element", "elm", "embassy", "ember", "emblem",
  "emerald", "emery", "empire", "enamel", "enclave", "encore", "engine", "enigma",
  "ensign", "epoch", "equinox", "ermine", "errand", "escape", "estate", "ether",
  "evergreen", "fable", "fabric", "facade", "facet", "factor", "falcon", "fallow",
  "famine", "fanfare", "farmland", "fathom", "feather", "feldspar", "fennel", "ferret",
  "ferry", "fescue", "fiddle", "field", "fiesta", "figment", "filbert", "filigree",
  "filter", "finch", "firefly", "firkin", "fjord", "flagon", "flannel", "flare",
  "flaxen", "fleece", "flicker", "flint", "flotsam", "flounder", "flourish", "flower",
  "flute", "foal", "focus", "fodder", "foliage", "folio", "fondue", "forage",
  "forest", "forge", "formula", "fortress", "fossil", "fountain", "foxglove", "foyer",
  "fraction", "fragile", "fresco", "friar", "frigate", "fringe", "frond", "frost",
  "fructose", "frugal", "fudge", "fulcrum", "funnel", "furlong", "furnace", "furrow",
  "fusion", "gable", "gadget", "galaxy", "gale", "galley", "gallon", "gallop",
  "gambit", "gander", "garage", "garden", "garland", "garlic", "garment", "garnet",
  "garret", "garter", "gazebo", "gazelle", "gecko", "geyser", "gherkin", "gibbon",
  "giggle", "gimbal", "gingham", "ginkgo", "giraffe", "girder", "glacier", "glade",
  "glamour", "glance", "glider", "glimmer", "glint", "glitter", "globe", "gloom",
  "gloss", "glove", "glowworm", "glucose", "gnarly", "goblet", "goblin", "gondola",
  "gopher", "gorge", "gossamer", "gourd", "grackle", "graft", "grain", "granary",
  "granite", "grapple", "gravel", "gravity", "grebe", "griddle", "griffin", "grill",
  "grind", "grotto", "ground", "grouse", "grove", "grumble", "guano", "guava",
  "gudgeon", "guided", "guitar", "gulch", "gull", "gumbo", "guppy", "gusto",
  "gutter", "gypsum", "habitat", "haddock", "hailstone", "halcyon", "halibut", "hallway",
  "halves", "hamlet", "hammer", "hammock", "hamper", "handy", "hangar", "harbor",
  "hardy", "harmonica", "harness", "harpoon", "harrier", "harvest", "hatchet", "haven",
  "hawk", "hawthorn", "hazel", "header", "hearth", "heather", "hectare", "hedge",
  "helium", "helmet", "hemlock", "herald", "heron", "herring", "hexagon", "hickory",
  "hidden", "highland", "hilton", "hinge", "hippo", "hobble", "hockey", "hollow",
  "holly", "holster", "homage", "homestead", "honey", "hoodie", "hoopla", "horizon",
  "hornet", "hostel", "hound", "hovel", "howler", "huddle", "hummock", "humor",
  "humus", "hurdle", "hyacinth", "hybrid", "hydra", "hyena", "hymnal", "hyphen",
  "ibex", "iceberg", "icicle", "iguana", "illusion", "image", "impala", "impulse",
  "incense", "indigo", "infant", "ingot", "inlet", "inning", "insect", "inside",
  "intake", "interval", "invent", "invoice", "iodine", "iridium", "iris", "irony",
  "island", "isobar", "isotope", "ivory", "ivy", "jacket", "jackal", "jade",
  "jaguar", "jalopy", "jamboree", "jasmine", "jasper", "javelin", "jaywalk", "jazz",
  "jelly", "jester", "jetsam", "jetty", "jewel", "jigsaw", "jingle", "jockey",
  "jogger", "jovial", "jubilee", "juggler", "jujube", "julep", "jumble", "jumper",
  "junction", "juniper", "juror", "justice", "kabob", "kalimba", "kale", "kangaroo",
  "kaolin", "kayak", "keepsake", "kelpie", "kennel", "kerchief", "kernel", "kestrel",
  "kettle", "keynote", "keystone", "khaki", "kibble", "kicker", "kidney", "kiln",
  "kimono", "kindle", "kinetic", "kingfisher", "kiosk", "kipper", "kitten", "kiwi",
  "knapsack", "knight", "knoll", "knot", "koala", "komodo", "krypton", "kudos",
  "kumquat", "label", "labor", "lacquer", "ladder", "ladle", "lagoon", "lakeside",
  "lament", "lamprey", "lance", "lancet", "landfall", "lantern", "lapel", "lapis",
  "lapwing", "larch", "larder", "larkspur", "larva", "laser", "lasso", "latch",
  "lateral", "lathe", "lather", "lattice", "laurel", "lava", "lavender", "lavish",
  "lawn", "layer", "lazuli", "leach", "leader", "leaflet", "league", "leaping",
  "leather", "lectern", "ledge", "ledger", "leek", "legacy", "legend", "legume",
  "lemon", "lemur", "lentil", "leopard", "lesson", "letter", "lettuce", "levee",
  "level", "lever", "lexicon", "lichen", "lifeboat", "liftoff", "ligament", "light",
  "lilac", "limber", "limerick", "limestone", "limit", "limpet", "linden", "linen",
  "linger", "liniment", "link", "linnet", "lintel", "lion", "liquid", "lizard",
  "llama", "loader", "loaf", "lobelia", "lobster", "locale", "locker", "locket",
  "locust", "lodge", "loft", "logger", "logic", "loiter", "lonesome", "longbow",
  "lookout", "loom", "loophole", "loquat", "lotus", "lounge", "louvre", "lowland",
  "lucid", "luck", "luggage", "lullaby", "lumber", "luminary", "lunar", "lunch",
  "lupine", "lurch", "luster", "lute", "lynx", "lyric", "macaw", "mace",
  "mackerel", "madras", "magenta", "magma", "magnet", "magpie", "mahogany", "maiden",
  "mailbox", "mainland", "maize", "majesty", "major", "mallet", "mallow", "malted",
  "mamba", "mammal", "mammoth", "mandarin", "mandate", "mandolin", "mane", "manger",
  "mango", "mangrove", "manhole", "manifold", "manor", "mantel", "mantis", "mantle",
  "manual", "maple", "marigold", "marina", "mariner", "marjoram", "market", "marlin",
  "marmot", "maroon", "marquee", "marrow", "marsh", "marten", "martin", "marvel",
  "mascot", "mason", "mastiff", "match", "matrix", "matron", "matter", "mattock",
  "meadow", "meander", "measure", "medal", "median", "medley", "meerkat", "melody",
  "melon", "member", "memoir", "memory", "menace", "mender", "menhir", "menthol",
  "mentor", "mercury", "meridian", "merino", "merit", "mermaid", "mesa", "mesquite",
  "metal", "meteor", "meter", "method", "metric", "microbe", "midday", "middle",
  "midget", "midway", "mighty", "migrate", "mildew", "milepost", "milieu", "milkweed",
  "miller", "millet", "mimosa", "minaret", "mineral", "mingle", "minimal", "minnow",
  "minor", "mint", "minuet", "minute", "mirage", "mirror", "mirth", "mischance",
  "miser", "misfit", "mishap", "missile", "mission", "mist", "mister", "mitten",
  "mixer", "mobile", "mocha", "mockup", "model", "modem", "modern", "modest",
  "module", "mogul", "mohair", "molar", "molasses", "molding", "molecule", "mollusk",
  "molten", "moment", "monarch", "monday", "money", "mongoose", "monitor", "monk",
  "monocle", "monolith", "monsoon", "monster", "montage", "month", "monument", "moody",
  "moonbeam", "mooring", "moose", "moped", "moral", "morass", "moray", "morel",
  "morning", "morocco", "morsel", "mortar", "mosaic", "moss", "moth", "mother",
  "motif", "motion", "motive", "motor", "mottle", "mound", "mountain", "mouse",
  "mousse", "mouth", "mover", "movie", "muffin", "muffler", "mugger", "mulberry",
  "mulch", "mullet", "mumble", "mummy", "munch", "mural", "murmur", "muscle",
  "museum", "mushroom", "music", "musk", "musket", "muslin", "mussel", "mustard",
  "mutter", "mutton", "mutual", "muzzle", "myriad", "myrrh", "myrtle", "mystery",
  "myth", "nacho", "nadir", "naiad", "napkin", "narrow", "narwhal", "nasal",
  "native", "nature", "nautical", "navel", "navy", "nebula", "nectar", "needle",
  "neighbor", "neon", "nephew", "neptune", "nerve", "nestle", "nettle", "network",
  "neutral", "neutron", "newborn", "newcomer", "newsprint", "newt", "nexus", "nibble",
  "nicety", "niche", "nickel", "nimbus", "nimble", "nitrate", "nitro", "nobility",
  "noble", "nocturne", "nodule", "noggin", "nomad", "noodle", "nordic", "normal",
  "north", "nostril", "notary", "notch", "notebook", "notion", "nougat", "novel",
  "novice", "nozzle", "nuance", "nuclear", "nugget", "number", "numeral", "nunnery",
  "nursery", "nutmeg", "nutrient", "nylon", "oak", "oarlock", "oasis", "oatmeal",
  "obelisk", "object", "oblong", "oboe", "obscure", "observe", "obsidian", "obtain",
  "ocean", "ocelot", "octagon", "octane", "octave", "octet", "octopus", "ocular",
  "odyssey", "offbeat", "offset", "offshore", "ogre", "oilcan", "ointment", "okapi",
  "okra", "olive", "omega", "omelet", "omen", "ominous", "omnibus", "onion",
  "onward", "onyx", "ooze", "opal", "opaque", "opener", "opera", "opinion",
  "opossum", "optic", "optimal", "option", "oracle", "orange", "orator", "orbit",
  "orchard", "orchid", "ordeal", "order", "ordinary", "oregano", "organ", "orient",
  "origin", "oriole", "ornament", "ornate", "orphan", "osprey", "ostrich", "other",
  "otter", "ounce", "outback", "outcast", "outcome", "outdoor", "outer", "outfit",
  "outlaw", "outlet", "outline", "outlook", "output", "outrigger", "outset", "outside",
  "oval", "ovary", "oven", "overall", "overcast", "overcoat", "overdo", "overflow",
  "overhead", "overlap", "overlay", "overlook", "overpass", "oversee", "overtone", "ovule",
  "owlet", "owner", "oxbow", "oxford", "oxide", "oxygen", "oyster", "ozone"
].slice(0, 512);

const WORD_SET = new Set(WORDS);

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

/* Theme persistence & multi-tab sync */
(function initTheme() {
  const getSysDark = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const applyTheme = (pref) => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (pref === "dark" || pref === "light") {
      document.documentElement.setAttribute("data-theme", pref);
      if (meta) meta.setAttribute("content", pref);
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (meta) meta.setAttribute("content", "light dark");
    }
    updateBtn();
  };

  const updateBtn = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur === "dark" || (!cur && getSysDark());
    const lbl = $("#themeLabel");
    const icon = $("#themeIcon");
    const btn = $("#themeToggle");
    if (lbl) lbl.textContent = isDark ? "Light" : "Dark";
    if (icon) icon.textContent = isDark ? "☀" : "☾";
    if (btn) btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  };

  updateBtn();

  $("#themeToggle").onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const sysDark = getSysDark();
    const isDark = cur === "dark" || (!cur && sysDark);
    const target = isDark ? "light" : "dark";
    const matchesSystem = (target === "dark") === sysDark;

    if (matchesSystem) {
      try { localStorage.removeItem("pss_theme"); } catch {}
      applyTheme(null);
    } else {
      try { localStorage.setItem("pss_theme", target); } catch {}
      applyTheme(target);
    }
  };

  window.addEventListener("storage", (e) => {
    if (e.key === "pss_theme") {
      applyTheme(e.newValue);
    }
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      updateBtn();
    });
  }
})();

/* Sequential run detection (abc, cba, 123, 987) */
function findSequences(pw) {
  const matches = [];
  let i = 0;
  while (i <= pw.length - 3) {
    const a = pw[i].toLowerCase();
    const b = pw[i + 1].toLowerCase();
    const c = pw[i + 2].toLowerCase();
    const isSameClass =
      (/[a-z]/.test(a) && /[a-z]/.test(b) && /[a-z]/.test(c)) ||
      (/[0-9]/.test(a) && /[0-9]/.test(b) && /[0-9]/.test(c));
    if (!isSameClass) {
      i++;
      continue;
    }
    const d1 = b.charCodeAt(0) - a.charCodeAt(0);
    const d2 = c.charCodeAt(0) - b.charCodeAt(0);
    if ((d1 === 1 || d1 === -1) && d1 === d2) {
      let end = i + 3;
      while (end < pw.length) {
        const prev = pw[end - 1].toLowerCase();
        const curr = pw[end].toLowerCase();
        const same =
          (/[a-z]/.test(prev) && /[a-z]/.test(curr)) ||
          (/[0-9]/.test(prev) && /[0-9]/.test(curr));
        if (!same || curr.charCodeAt(0) - prev.charCodeAt(0) !== d1) break;
        end++;
      }
      matches.push(pw.slice(i, end));
      i = end;
    } else {
      i++;
    }
  }
  return matches;
}

/* Keyboard walk detection (forward and reverse QWERTY rows/cols + numpad + weak tokens) */
function findKeyboardWalks(pw) {
  const lower = pw.toLowerCase();
  const found = [];
  const seen = new Set();

  for (const track of KB_TRACKS) {
    const rev = track.split("").reverse().join("");
    for (const dir of [track, rev]) {
      for (let len = Math.min(dir.length, lower.length); len >= 4; len--) {
        for (let start = 0; start <= dir.length - len; start++) {
          const sub = dir.slice(start, start + len);
          if (lower.includes(sub) && !Array.from(seen).some((x) => x.includes(sub))) {
            seen.add(sub);
            found.push(sub);
          }
        }
      }
    }
  }

  for (const tok of KB_PATTERNS) {
    if (lower.includes(tok) && !Array.from(seen).some((x) => x.includes(tok))) {
      seen.add(tok);
      found.push(tok);
    }
  }

  return found;
}

/* Detect repeating multi-char chunk patterns like abcabcabc or 12341234 */
function findRepeatedChunk(pw) {
  const len = pw.length;
  if (len < 6) return null;
  for (let size = 1; size <= Math.floor(len / 2); size++) {
    if (size > 8) break;
    const chunk = pw.slice(0, size);
    const repeats = Math.floor(len / size);
    if (repeats >= 2 && chunk.repeat(repeats) === pw.slice(0, repeats * size) && repeats * size >= len - 1) {
      if (new Set(chunk).size === 1 && repeats * size < 4) continue;
      return chunk;
    }
  }
  return null;
}

/*
 * Normalize leetspeak into plain lowercase letters.
 * `oneChar` controls ambiguous "1", "!", "|" mapping ("i" or "l").
 */
function normalizeLeet(s, oneChar = "i") {
  const map = {
    "@": "a", "4": "a", "&": "a",
    "8": "b",
    "(": "c",
    "3": "e",
    "6": "g", "9": "g",
    "1": oneChar, "!": oneChar, "|": oneChar,
    "0": "o",
    "$": "s", "5": "s",
    "7": "t", "+": "t",
    "2": "z"
  };
  return s
    .toLowerCase()
    .replace(/ph/g, "f")
    .replace(/[@4&8(3691!|0$57+2]/g, (c) => map[c] || c)
    .replace(/[^a-z]/g, "");
}

/*
 * Check exact database match plus trimmed/reversed/leetspeak/collapsed-repeat/embedded variants.
 * Returns { kind: "exact" | "variant", match: string } or null.
 */
function findCommonMatch(pw) {
  const lower = pw.toLowerCase();
  if (COMMON.has(lower)) return { kind: "exact", match: lower };
  if (pw.length < 4) return null;

  const revLower = lower.split("").reverse().join("");
  if (COMMON.has(revLower)) return { kind: "variant", match: `${revLower} (reversed)` };

  const edgeTrimmed = lower.replace(/^[^a-z]+|[^a-z]+$/g, "");
  const suffixTrimmed = lower.replace(/[\d\W_]+$/g, "").replace(/^[\W_]+/g, "");
  const inputs = Array.from(new Set([lower, edgeTrimmed, suffixTrimmed].filter((x) => x.length >= 4)));

  const candidates = new Set();
  for (const src of inputs) {
    for (const oneChar of ["i", "l"]) {
      const norm = normalizeLeet(src, oneChar);
      if (norm.length >= 4) {
        candidates.add(norm);
        candidates.add(norm.split("").reverse().join(""));
        candidates.add(norm.replace(/(.)\1{2,}/g, "$1$1"));
        candidates.add(norm.replace(/(.)\1+/g, "$1"));
      }
    }
  }

  for (const cand of candidates) {
    if (COMMON.has(cand)) return { kind: "variant", match: cand };
  }

  /* Embedded >= 5-letter common word hidden inside wrappers like "My_P@ssw0rd_2026".
     Skip for multi-word passphrases (4+ distinct words) so one ordinary word in a 5-word passphrase isn't flagged. */
  if (!detectPassphrase(pw)) {
    for (const cand of candidates) {
      for (const word of COMMON_ALPHA_WORDS) {
        if (cand.includes(word)) return { kind: "variant", match: word };
      }
    }
  }

  return null;
}

/* Human-readable duration formatter */
function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 1) return "Instant (< 1 sec)";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  const mins = seconds / 60;
  if (mins < 60) return `${Math.round(mins)} min`;
  const hrs = mins / 60;
  if (hrs < 24) return `${Math.round(hrs)} hr`;
  const days = hrs / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const yrs = days / 365.25;
  if (yrs < 1e3) return `${Math.round(yrs)} years`;
  if (yrs < 1e6) return `${(yrs / 1e3).toFixed(1)}k years`;
  if (yrs < 1e9) return `${(yrs / 1e6).toFixed(1)}M years`;
  return "Centuries (1B+ yrs)";
}

/* Detect multi-word passphrase structure (e.g. 4+ separated words, >= 20 chars) */
function detectPassphrase(pw) {
  const parts = pw.split(/[\s\-_.]+/).filter(Boolean);
  if (parts.length < 4 || pw.length < 20) return null;
  const wordParts = parts.filter((p) => /^[A-Za-z]{3,}(?:[0-9]{0,3}[!@#$%^&*?]?)$/.test(p));
  if (wordParts.length < 4) return null;
  const cleanWords = wordParts.map((p) => p.replace(/[^A-Za-z]/g, "").toLowerCase());
  const uniqueWords = new Set(cleanWords);
  if (uniqueWords.size < 3) return null;
  const inBuiltInList = cleanWords.every((w) => WORD_SET.has(w));
  return {
    wordCount: wordParts.length,
    uniqueWordCount: uniqueWords.size,
    inBuiltInList
  };
}

/* Core analysis logic with hardened pattern, variant, and passphrase entropy scoring */
function analyze(pw, opts = {}) {
  const counts = { up: 0, lo: 0, di: 0, sp: 0, ws: 0, nonAscii: 0 };
  for (const ch of pw) {
    if (/[A-Z]/.test(ch)) counts.up++;
    else if (/[a-z]/.test(ch)) counts.lo++;
    else if (/[0-9]/.test(ch)) counts.di++;
    else if (/\s/.test(ch)) counts.ws++;
    else if (/[\x21-\x7e]/.test(ch)) counts.sp++;
    else counts.nonAscii++;
  }

  const r = {
    length: pw.length,
    counts,
    up: counts.up > 0,
    lo: counts.lo > 0,
    di: counts.di > 0,
    sp: counts.sp > 0 || counts.nonAscii > 0,
    ws: counts.ws > 0,
    repPairs: 0,
    tripleRuns: 0,
    rep: 0,
    seqMatches: findSequences(pw),
    kbMatches: findKeyboardWalks(pw),
    chunkRepeat: findRepeatedChunk(pw),
    common: false,
    nearCommon: null,
    passphrase: detectPassphrase(pw)
  };

  /* Separate 2-char adjacent pairs vs 3+ runs */
  let runLen = 1;
  let tripleExcess = 0;
  for (let i = 1; i <= pw.length; i++) {
    if (i < pw.length && pw[i] === pw[i - 1]) {
      runLen++;
    } else {
      if (runLen === 2) r.repPairs++;
      else if (runLen >= 3) {
        r.tripleRuns++;
        tripleExcess += runLen - 2;
      }
      runLen = 1;
    }
  }
  r.rep = r.passphrase && !r.tripleRuns ? 0 : r.repPairs + r.tripleRuns;

  r.seqMatch = r.seqMatches[0] || null;
  r.kbMatch = r.kbMatches[0] || null;
  r.seq = r.seqMatches.length > 0;
  r.kb = r.kbMatches.length > 0;

  const cm = findCommonMatch(pw);
  r.common = Boolean(cm && cm.kind === "exact");
  r.nearCommon = cm && cm.kind === "variant" ? cm.match : null;

  const uniqueCount = new Set(pw).size;
  const n = pw.length;
  let s = 0;

  s += n < 6 ? 3 : n < 8 ? 6 : n < 12 ? 12 : n < 16 ? 20 : n < 24 ? 34 : 38;
  if (r.up) s += 8;
  if (r.lo) s += 8;
  if (r.di) s += 8;
  if (r.sp) s += 12;

  /* Passphrase diversity credit: 4+ distinct words achieve length-driven strength even without symbols */
  if (r.passphrase && !r.common && !r.nearCommon) {
    s += Math.min(20, r.passphrase.uniqueWordCount * 4);
  }

  if (n) s += Math.floor((uniqueCount * 15) / n);
  if (!r.rep && !r.seq && !r.kb && !r.chunkRepeat) s += 15;

  /* Penalties */
  if (r.tripleRuns) s -= Math.min(35, r.tripleRuns * 10 + tripleExcess * 2);
  if (!r.passphrase && r.repPairs) s -= Math.min(15, r.repPairs * 4);
  if (r.seq) s -= Math.min(25, r.seqMatches.length * 10);
  if (r.kb) s -= Math.min(25, r.kbMatches.length * 10);
  if (r.chunkRepeat) s -= 20;
  if (n >= 10 && uniqueCount / n < 0.35 && !r.passphrase) s -= 15;

  /* Hard caps */
  if (n < 8 && s > 39) s = 39;
  if (r.common && s > 10) s = 10;
  else if (r.nearCommon && s > 20) s = 20;

  r.score = Math.max(0, Math.min(100, s));
  r.cls = r.score < 40 ? "Weak" : r.score < 65 ? "Medium" : r.score < 85 ? "Strong" : "Very Strong";

  /* Honest Pool & Effective Entropy */
  let pool = 0;
  if (r.up) pool += 26;
  if (r.lo) pool += 26;
  if (r.di) pool += 10;
  if (counts.sp > 0) pool += 32;
  if (counts.nonAscii > 0) pool += 32;
  if (counts.ws > 0 && pool === 0) pool += 1;
  else if (counts.ws > 0) pool += 1;
  r.pool = pool;

  let effectiveLen = n;
  for (const seq of r.seqMatches) effectiveLen -= Math.max(0, seq.length - 2);
  for (const kb of r.kbMatches) effectiveLen -= Math.max(0, kb.length - 2);
  if (tripleExcess) effectiveLen -= tripleExcess;
  if (r.chunkRepeat) effectiveLen = Math.min(effectiveLen, r.chunkRepeat.length + 1);
  effectiveLen = Math.max(1, effectiveLen);

  let entropy = n > 0 && pool > 0 ? Math.round(effectiveLen * Math.log2(pool)) : 0;

  /* Discount heavily repetitive strings like Aaaaaaaaaaaa1! */
  if (n >= 8 && uniqueCount / n < 0.45 && !r.passphrase) {
    entropy = Math.round(entropy * (uniqueCount / n + 0.25));
  }

  /* Passphrase realistic word-level entropy (prevents inflated 228-bit claims on dictionary words) */
  if (opts.passphraseBits !== undefined) {
    entropy = opts.passphraseBits;
  } else if (r.passphrase) {
    const bitsPerWord = r.passphrase.inBuiltInList ? Math.log2(WORDS.length) : 11;
    const extraBits = (r.di ? 6 : 0) + (counts.sp > 0 ? 3 : 0);
    entropy = Math.min(entropy, Math.round(r.passphrase.uniqueWordCount * bitsPerWord + extraBits));
  }

  if (r.common) entropy = Math.min(entropy, 10);
  else if (r.nearCommon) entropy = Math.min(entropy, 24);

  r.entropy = Math.max(0, entropy);

  const combos = r.entropy > 0 ? Math.pow(2, r.entropy) : 0;
  if (r.common) {
    r.crackOnline = "Instant (dictionary)";
    r.crackOffline = "Instant (dictionary)";
  } else if (r.nearCommon) {
    r.crackOnline = "Minutes (credential stuffing)";
    r.crackOffline = "Instant (variant dictionary)";
  } else {
    r.crackOnline = formatDuration(combos / 100);
    r.crackOffline = formatDuration(combos / 1e10);
  }

  const tips = [];
  if (r.common) tips.push("This appears in common-password lists — pick something unpredictable.");
  else if (r.nearCommon) tips.push(`Variant of common password "${r.nearCommon}" detected — attackers crack substitutions and year suffixes immediately.`);
  if (n < 12) tips.push("Increase length to at least 12 characters (16+ is stronger).");
  if (!r.passphrase) {
    if (!r.up) tips.push("Add uppercase letters (A-Z).");
    if (!r.lo) tips.push("Add lowercase letters (a-z).");
    if (!r.di) tips.push("Include numbers (0-9).");
    if (!r.sp) tips.push("Include special characters such as ! @ # $ %.");
  } else if (r.passphrase.wordCount < 5) {
    tips.push("Add 1–2 more random words (5–6+ words) for stronger offline resistance.");
  }
  if (r.ws) tips.push("Note: spaces are included — verify the target site allows whitespace in passwords.");
  if (r.tripleRuns || (!r.passphrase && r.repPairs)) tips.push("Avoid repeated characters like 'aaa' or '111'.");
  if (r.chunkRepeat) tips.push(`Avoid repeating chunks like "${r.chunkRepeat}".`);
  if (r.seq) tips.push(`Avoid sequential characters like "${r.seqMatches.join('", "')}".`);
  if (r.kb) tips.push(`Avoid keyboard walks or common fragments like "${r.kbMatches.join('", "')}".`);
  if (!tips.length) tips.push("Solid composition. Use a unique password for every account.");
  r.tips = tips;

  return r;
}

const tierInfo = (cls) =>
  ({
    Weak: { tierClass: "tier-weak", segs: 1 },
    Medium: { tierClass: "tier-medium", segs: 2 },
    Strong: { tierClass: "tier-strong", segs: 3 },
    "Very Strong": { tierClass: "tier-very-strong", segs: 4 }
  }[cls]);

function checkRow(label, ok, yesText, noText, warnOnly = false) {
  const statusClass = ok ? "ok" : warnOnly ? "warn-txt" : "no";
  const prefix = ok ? "✓ " : "✕ ";
  return `<div class="check-row">
    <span>${esc(label)}</span>
    <span class="${statusClass}">${prefix}${esc(ok ? yesText : noText)}</span>
  </div>`;
}

function renderTokenStrip(pw, reveal) {
  if (!pw) return "";
  const shown = pw.slice(0, 48);
  const tokens = Array.from(shown).map((ch) => {
    const isUpper = /[A-Z]/.test(ch);
    const isLower = /[a-z]/.test(ch);
    const isDigit = /[0-9]/.test(ch);
    const isSpace = /\s/.test(ch);
    const cls = isUpper ? "u" : isLower ? "l" : isDigit ? "d" : isSpace ? "w" : "s";
    const glyph = reveal ? (isSpace ? "␠" : esc(ch)) : "•";
    const title = isUpper ? "Uppercase" : isLower ? "Lowercase" : isDigit ? "Digit" : isSpace ? "Space" : "Symbol";
    return `<span class="tok ${cls}" title="${title}">${glyph}</span>`;
  });
  const extra = pw.length > 48 ? `<span class="muted strip-extra">+${pw.length - 48} more</span>` : "";
  return `<div class="char-strip" aria-label="Character breakdown">${tokens.join("")}${extra}</div>`;
}

function renderDashboard(r, pw, reveal) {
  const st = tierInfo(r.cls);
  const segHtml = [1, 2, 3, 4]
    .map((idx) => `<span class="${idx <= st.segs ? "filled" : ""}"></span>`)
    .join("");

  const warnings = [];
  if (r.common) {
    warnings.push(`<div class="warn-box" role="alert">Exact match found in the built-in common password database.</div>`);
  } else if (r.nearCommon) {
    warnings.push(`<div class="warn-box" role="alert">Variant of common password "${esc(r.nearCommon)}" detected (trivial substitutions, reversals, or year suffixes do not hide it).</div>`);
  }
  if (r.passphrase && !r.common && !r.nearCommon) {
    warnings.push(`<div class="info-box">Multi-word passphrase detected (${r.passphrase.wordCount} words). Entropy reflects word-list unpredictability rather than raw character length.</div>`);
  }

  const commonStatus = r.common
    ? "Found in database"
    : r.nearCommon
      ? `Variant of "${r.nearCommon}"`
      : "Clean";

  const patternSummary = r.seq
    ? `Sequence "${r.seqMatches[0]}"`
    : r.kb
      ? `Keyboard/pattern "${r.kbMatches[0]}"`
      : r.chunkRepeat
        ? `Repeated chunk "${r.chunkRepeat}"`
        : "None detected";

  return `
    ${warnings.join("")}
    <div class="card ${st.tierClass}">
      <div class="score-head">
        <div>
          <span class="score-num">${r.score}/100</span>
          <span class="rating-tag">${r.cls}</span>
        </div>
        <span class="muted">${r.entropy} bits effective entropy (pool: ${r.pool})</span>
      </div>

      <div class="segments" aria-hidden="true">${segHtml}</div>

      <div class="metrics">
        <div class="metric"><div class="metric-lbl">Online (100/s)</div><div class="metric-val">${esc(r.crackOnline)}</div></div>
        <div class="metric"><div class="metric-lbl">Offline (10B/s)</div><div class="metric-val">${esc(r.crackOffline)}</div></div>
        <div class="metric"><div class="metric-lbl">Upper / Lower</div><div class="metric-val">${r.counts.up} / ${r.counts.lo}</div></div>
        <div class="metric"><div class="metric-lbl">Digits / Symbols</div><div class="metric-val">${r.counts.di} / ${r.counts.sp + r.counts.nonAscii}</div></div>
      </div>

      ${renderTokenStrip(pw, reveal)}
    </div>

    <div class="card">
      <div class="card-head"><h3 class="card-title">Security Checklist</h3></div>
      ${checkRow("Minimum length (12+ chars)", r.length >= 12, `${r.length} characters`, `${r.length} characters`)}
      ${checkRow("Uppercase letters (A-Z)", r.up, `${r.counts.up} present`, "Missing", Boolean(r.passphrase))}
      ${checkRow("Lowercase letters (a-z)", r.lo, `${r.counts.lo} present`, "Missing")}
      ${checkRow("Numbers (0-9)", r.di, `${r.counts.di} present`, "Missing", Boolean(r.passphrase))}
      ${checkRow("Special characters", r.sp, `${r.counts.sp + r.counts.nonAscii} present`, "Missing", Boolean(r.passphrase))}
      ${checkRow("No excessive character repeats", !(r.tripleRuns || (!r.passphrase && r.repPairs)), "None detected", r.tripleRuns ? `${r.tripleRuns} triple+ run(s)` : `${r.repPairs} adjacent repeat(s)`)}
      ${checkRow("No sequence / keyboard / chunk run", !(r.seq || r.kb || r.chunkRepeat), "None detected", patternSummary)}
      ${checkRow("Not a common password or variant", !(r.common || r.nearCommon), "Clean", commonStatus)}
    </div>

    <div class="card">
      <div class="card-head"><h3 class="card-title">Recommendations</h3></div>
      <ol class="clean-list">${r.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    </div>
  `;
}

function getReports() {
  try {
    const parsed = JSON.parse(localStorage.getItem("pss_reports") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReport(r) {
  try {
    const arr = getReports();
    arr.push({
      ts: new Date().toISOString(),
      d: new Date().toLocaleString(),
      score: r.score,
      cls: r.cls,
      len: r.length,
      entropy: r.entropy,
      up: r.up,
      lo: r.lo,
      di: r.di,
      sp: r.sp,
      ws: r.ws,
      rep: r.rep,
      pat: Boolean(r.seq || r.kb || r.chunkRepeat),
      common: r.common,
      nearCommon: r.nearCommon || null,
      tips: r.tips
    });
    const capped = arr.slice(-50);
    localStorage.setItem("pss_reports", JSON.stringify(capped));
    return true;
  } catch {
    return false;
  }
}

function formatReportText(x) {
  const commonTxt = x.common ? "YES (exact match)" : x.nearCommon ? `YES (variant of "${x.nearCommon}")` : "No";
  return [
    `Date/Time      : ${x.d}`,
    `Security Score : ${x.score} / 100 (${x.cls})`,
    `Length         : ${x.len} characters`,
    `Entropy        : ${x.entropy ?? "—"} bits`,
    `Uppercase      : ${x.up ? "Present" : "Missing"}`,
    `Lowercase      : ${x.lo ? "Present" : "Missing"}`,
    `Numbers        : ${x.di ? "Present" : "Missing"}`,
    `Special chars  : ${x.sp ? "Present" : "Missing"}`,
    `Repeated chars : ${x.rep} found`,
    `Patterns       : ${x.pat ? "Detected" : "None"}`,
    `Common password: ${commonTxt}`,
    `Recommendations:`,
    ...x.tips.map((t, i) => `  ${i + 1}. ${t}`)
  ].join("\n");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* Safe clipboard helper without leaving document text selected */
async function copyTextSafely(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.className = "visually-hidden";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  const sel = window.getSelection && window.getSelection();
  if (sel) sel.removeAllRanges();
  return ok;
}

/* Unbiased cryptographic integer in [0, max) */
function cryptoRand(max) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(4294967296 / max) * max;
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

/* Ephemeral in-memory state (never persisted for passwords) */
let pendingAnalyzePassword = "";
let lastAnalysis = null;
const genState = {
  mode: "random",
  len: 16,
  up: true,
  lo: true,
  num: true,
  sym: true,
  amb: false,
  words: 5,
  sep: "-",
  cap: true,
  addNum: true
};

const Views = {
  analyse() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Analyze Password Strength</h2>
          <span class="muted">Live scoring · stays in memory only</span>
        </div>
        <label class="field-label" for="pwInput">Password to evaluate</label>
        <div class="input-row">
          <div class="field-wrap">
            <input type="password" id="pwInput" placeholder="Type or paste a password to test..." autocomplete="new-password" autocorrect="off" autocapitalize="none" spellcheck="false" maxlength="512" />
            <button type="button" class="eye-btn" id="toggleEye" aria-pressed="false" aria-label="Show password">Show</button>
          </div>
          <button type="button" class="btn" id="analyseBtn">Analyze</button>
          <button type="button" class="btn ghost is-hidden" id="clearPwBtn">Clear</button>
        </div>
        <div class="btn-row is-hidden" id="actionBar">
          <button type="button" class="btn ghost" id="saveBtn">Save Report (no password stored)</button>
          <button type="button" class="btn ghost" id="exportTxtBtn">Download .txt</button>
          <span class="muted" id="saveMsg" role="status" aria-live="polite"></span>
        </div>
        <div class="muted mt-sm" id="emptyMsg" role="status" aria-live="polite"></div>
      </div>
      <div id="out"></div>
    `;

    const input = $("#pwInput");
    const eye = $("#toggleEye");
    const clearBtn = $("#clearPwBtn");
    let reveal = false;

    const run = (explicit) => {
      const pw = input.value;
      if (!pw) {
        lastAnalysis = null;
        pendingAnalyzePassword = "";
        $("#out").innerHTML = "";
        $("#actionBar").classList.add("is-hidden");
        clearBtn.classList.add("is-hidden");
        $("#emptyMsg").innerHTML = explicit ? `<span class="no">Enter a password to evaluate.</span>` : "";
        return;
      }
      pendingAnalyzePassword = pw;
      $("#emptyMsg").textContent = "";
      lastAnalysis = analyze(pw);
      $("#out").innerHTML = renderDashboard(lastAnalysis, pw, reveal);
      $("#actionBar").classList.remove("is-hidden");
      clearBtn.classList.remove("is-hidden");
      $("#saveMsg").textContent = "";
    };

    eye.onclick = () => {
      reveal = !reveal;
      input.type = reveal ? "text" : "password";
      eye.textContent = reveal ? "Hide" : "Show";
      eye.setAttribute("aria-pressed", String(reveal));
      eye.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
      if (input.value) run(false);
    };

    clearBtn.onclick = () => {
      input.value = "";
      run(false);
      input.focus();
    };

    input.addEventListener("input", () => run(false));
    $("#analyseBtn").onclick = () => run(true);
    input.onkeydown = (e) => {
      if (!e.isComposing && e.key === "Enter") run(true);
    };

    $("#saveBtn").onclick = () => {
      if (!lastAnalysis) return;
      $("#saveMsg").textContent = saveReport(lastAnalysis)
        ? "Saved to browser history."
        : "Storage unavailable.";
    };

    $("#exportTxtBtn").onclick = () => {
      if (!lastAnalysis) return;
      const rep = {
        ...lastAnalysis,
        d: new Date().toLocaleString(),
        len: lastAnalysis.length,
        pat: Boolean(lastAnalysis.seq || lastAnalysis.kb || lastAnalysis.chunkRepeat)
      };
      downloadFile("password-security-report.txt", formatReportText(rep), "text/plain");
    };

    if (pendingAnalyzePassword) {
      input.value = pendingAnalyzePassword;
      run(false);
    }
  },

  generate() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Cryptographic Password Generator</h2>
          <span class="muted">crypto.getRandomValues()</span>
        </div>

        <div class="mode-switch" role="group" aria-label="Generator mode">
          <button type="button" class="${genState.mode === "random" ? "on" : ""}" id="modeRandom">Random Characters</button>
          <button type="button" class="${genState.mode === "phrase" ? "on" : ""}" id="modePhrase">Passphrase (Words)</button>
        </div>

        <div id="genControls"></div>

        <div class="btn-row">
          <button type="button" class="btn" id="genBtn">Generate</button>
          <button type="button" class="btn ghost is-hidden" id="copyBtn">Copy</button>
          <button type="button" class="btn ghost is-hidden" id="useInAnalyzerBtn">Analyze This</button>
          <span class="muted" id="genErr" role="status" aria-live="polite"></span>
        </div>

        <div id="genOut"></div>
      </div>
    `;

    let currentGenerated = "";
    let copyTimer = null;

    const renderControls = () => {
      if (genState.mode === "random") {
        $("#genControls").innerHTML = `
          <div class="range-row">
            <label for="lenRange">Length</label>
            <input type="range" id="lenRange" min="8" max="64" value="${genState.len}" />
            <span class="range-val" id="lenVal">${genState.len} chars</span>
          </div>
          <div class="opt-grid">
            <label class="chk"><input type="checkbox" id="optU" ${genState.up ? "checked" : ""} /> Uppercase (A-Z)</label>
            <label class="chk"><input type="checkbox" id="optL" ${genState.lo ? "checked" : ""} /> Lowercase (a-z)</label>
            <label class="chk"><input type="checkbox" id="optN" ${genState.num ? "checked" : ""} /> Numbers (0-9)</label>
            <label class="chk"><input type="checkbox" id="optS" ${genState.sym ? "checked" : ""} /> Symbols (!@#$%)</label>
            <label class="chk"><input type="checkbox" id="optAmb" ${genState.amb ? "checked" : ""} /> Avoid ambiguous (0 O l 1 I)</label>
          </div>
        `;
        $("#lenRange").oninput = (e) => {
          genState.len = parseInt(e.target.value, 10);
          $("#lenVal").textContent = `${genState.len} chars`;
          generateNow();
        };
        $("#optU").onchange = (e) => { genState.up = e.target.checked; generateNow(); };
        $("#optL").onchange = (e) => { genState.lo = e.target.checked; generateNow(); };
        $("#optN").onchange = (e) => { genState.num = e.target.checked; generateNow(); };
        $("#optS").onchange = (e) => { genState.sym = e.target.checked; generateNow(); };
        $("#optAmb").onchange = (e) => { genState.amb = e.target.checked; generateNow(); };
      } else {
        $("#genControls").innerHTML = `
          <div class="range-row">
            <label for="wordRange">Words (${WORDS.length}-word list)</label>
            <input type="range" id="wordRange" min="3" max="8" value="${genState.words}" />
            <span class="range-val" id="wordVal">${genState.words} words</span>
          </div>
          <div class="opt-grid">
            <label class="chk">
              <span>Separator</span>
              <select id="sepSelect" class="select-compact">
                <option value="-" ${genState.sep === "-" ? "selected" : ""}>Hyphen (-)</option>
                <option value="_" ${genState.sep === "_" ? "selected" : ""}>Underscore (_)</option>
                <option value="." ${genState.sep === "." ? "selected" : ""}>Dot (.)</option>
                <option value=" " ${genState.sep === " " ? "selected" : ""}>Space</option>
              </select>
            </label>
            <label class="chk"><input type="checkbox" id="optCap" ${genState.cap ? "checked" : ""} /> Capitalize words</label>
            <label class="chk"><input type="checkbox" id="optNum" ${genState.addNum ? "checked" : ""} /> Append number + symbol</label>
          </div>
        `;
        $("#wordRange").oninput = (e) => {
          genState.words = parseInt(e.target.value, 10);
          $("#wordVal").textContent = `${genState.words} words`;
          generateNow();
        };
        $("#sepSelect").onchange = (e) => { genState.sep = e.target.value; generateNow(); };
        $("#optCap").onchange = (e) => { genState.cap = e.target.checked; generateNow(); };
        $("#optNum").onchange = (e) => { genState.addNum = e.target.checked; generateNow(); };
      }
    };

    const generateNow = () => {
      $("#genErr").textContent = "";
      let truePhraseBits;
      if (genState.mode === "random") {
        const len = genState.len;
        const clean = (str) => (genState.amb ? str.replace(/[0Ol1I]/g, "") : str);
        const sets = [];
        if (genState.up) sets.push(clean("ABCDEFGHIJKLMNOPQRSTUVWXYZ"));
        if (genState.lo) sets.push(clean("abcdefghijklmnopqrstuvwxyz"));
        if (genState.num) sets.push(clean("0123456789"));
        if (genState.sym) sets.push("!@#$%^&*()-_=+[]{};:,.?");

        if (!sets.length || len < sets.length) {
          $("#genErr").innerHTML = `<span class="no">Select at least one character group.</span>`;
          $("#genOut").innerHTML = "";
          $("#copyBtn").classList.add("is-hidden");
          $("#useInAnalyzerBtn").classList.add("is-hidden");
          return;
        }
        const pool = sets.join("");
        const out = sets.map((s) => s[cryptoRand(s.length)]);
        while (out.length < len) out.push(pool[cryptoRand(pool.length)]);
        for (let i = out.length - 1; i > 0; i--) {
          const j = cryptoRand(i + 1);
          [out[i], out[j]] = [out[j], out[i]];
        }
        currentGenerated = out.join("");
      } else {
        const count = genState.words;
        const picked = [];
        for (let i = 0; i < count; i++) {
          let w = WORDS[cryptoRand(WORDS.length)];
          if (genState.cap) w = w[0].toUpperCase() + w.slice(1);
          picked.push(w);
        }
        let phrase = picked.join(genState.sep);
        let extraBits = 0;
        if (genState.addNum) {
          const syms = "!@#$%&*?";
          phrase += (cryptoRand(90) + 10) + syms[cryptoRand(syms.length)];
          extraBits = Math.log2(90 * syms.length);
        }
        currentGenerated = phrase;
        truePhraseBits = Math.round(count * Math.log2(WORDS.length) + extraBits);
      }

      const res = analyze(currentGenerated, { passphraseBits: truePhraseBits });
      const st = tierInfo(res.cls);
      $("#copyBtn").classList.remove("is-hidden");
      $("#useInAnalyzerBtn").classList.remove("is-hidden");
      $("#copyBtn").textContent = "Copy";
      $("#genOut").innerHTML = `
        <div class="gen-output ${st.tierClass}">${esc(currentGenerated)}</div>
        <div class="muted ${st.tierClass}">
          <strong class="gen-rating">${res.cls} (${res.score}/100)</strong>
          · ${res.entropy} bits · Est. offline crack: ${esc(res.crackOffline)}
        </div>
      `;
    };

    $("#modeRandom").onclick = () => {
      genState.mode = "random";
      $("#modeRandom").classList.add("on");
      $("#modePhrase").classList.remove("on");
      renderControls();
      generateNow();
    };
    $("#modePhrase").onclick = () => {
      genState.mode = "phrase";
      $("#modePhrase").classList.add("on");
      $("#modeRandom").classList.remove("on");
      renderControls();
      generateNow();
    };
    $("#genBtn").onclick = generateNow;
    $("#copyBtn").onclick = async () => {
      if (!currentGenerated) return;
      const ok = await copyTextSafely(currentGenerated);
      $("#copyBtn").textContent = ok ? "Copied" : "Copy failed";
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        const btn = $("#copyBtn");
        if (btn) btn.textContent = "Copy";
      }, 2000);
    };
    $("#useInAnalyzerBtn").onclick = () => {
      if (!currentGenerated) return;
      pendingAnalyzePassword = currentGenerated;
      location.hash = "analyse";
    };

    renderControls();
    generateNow();
  },

  common() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Common Password &amp; Variant Check</h2>
          <span class="muted">${COMMON.size} known weak entries</span>
        </div>
        <label class="field-label" for="cmpPw">Password to check</label>
        <div class="input-row">
          <div class="field-wrap">
            <input type="password" id="cmpPw" placeholder="Check if a password or leetspeak variant is common..." autocomplete="new-password" autocorrect="off" autocapitalize="none" spellcheck="false" maxlength="512" />
            <button type="button" class="eye-btn" id="cmpEye" aria-pressed="false" aria-label="Show password">Show</button>
          </div>
          <button type="button" class="btn" id="cmpBtn">Check</button>
        </div>
        <div id="cmpOut" class="mt-md" role="status" aria-live="polite"></div>
      </div>
    `;

    const input = $("#cmpPw");
    let shown = false;
    $("#cmpEye").onclick = () => {
      shown = !shown;
      input.type = shown ? "text" : "password";
      $("#cmpEye").textContent = shown ? "Hide" : "Show";
      $("#cmpEye").setAttribute("aria-pressed", String(shown));
      $("#cmpEye").setAttribute("aria-label", shown ? "Hide password" : "Show password");
    };

    const run = () => {
      const p = input.value;
      if (!p) {
        $("#cmpOut").innerHTML = `<div class="warn-box">Enter a password to check.</div>`;
        return;
      }
      const cm = findCommonMatch(p);
      if (cm && cm.kind === "exact") {
        $("#cmpOut").innerHTML = `<div class="warn-box">Exact match found in the common-password database. Do not use this password.</div>`;
      } else if (cm && cm.kind === "variant") {
        $("#cmpOut").innerHTML = `<div class="warn-box">Variant of common password "${esc(cm.match)}" detected (leetspeak, reversals, padding, or year suffixes are guessed immediately).</div>`;
      } else {
        $("#cmpOut").innerHTML = `<div class="good-box">Not found in the built-in common password list. Run the Analyze tab for a full length &amp; pattern check.</div>`;
      }
    };

    $("#cmpBtn").onclick = run;
    input.onkeydown = (e) => {
      if (!e.isComposing && e.key === "Enter") run();
    };
  },

  tips() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head"><h2 class="card-title">Practical Password Guidelines</h2></div>
        <ol class="clean-list">
          <li><strong>Length beats complexity:</strong> Aim for 12–16+ characters; a 5–6 word random passphrase is easier to remember and harder to brute-force than 8 clever symbols.</li>
          <li><strong>Never reuse passwords:</strong> One breached site compromises every other account sharing that password.</li>
          <li><strong>Skip predictable patterns:</strong> Avoid names, birth years, keyboard runs (<code>qwerty</code>), and simple leetspeak (<code>p@ssw0rd</code>).</li>
          <li><strong>Use a password manager:</strong> Store unique random passwords safely without memorizing them.</li>
          <li><strong>Enable 2FA / Passkeys:</strong> Turn on two-factor authentication (especially authenticator apps or hardware keys) on important accounts.</li>
          <li><strong>Rotate compromised passwords:</strong> Change a password immediately if a service reports a breach.</li>
        </ol>
      </div>
    `;
  },

  reports() {
    const arr = getReports();
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">Saved Analysis Reports</h2>
          <span class="muted">Stored locally in browser (last 50) · passwords never saved</span>
        </div>
        ${
          arr.length
            ? `<div class="btn-row mt-0">
                <button type="button" class="btn ghost" id="exportJsonBtn">Export JSON</button>
                <button type="button" class="btn ghost" id="clearRepBtn">Clear All</button>
               </div>`
            : `<p class="muted mt-sm mb-0">No saved reports yet. Analyze a password and click Save Report.</p>`
        }
      </div>
      ${arr
        .slice()
        .reverse()
        .map((x) => `<div class="card"><pre class="rep">${esc(formatReportText(x))}</pre></div>`)
        .join("")}
    `;

    const exp = $("#exportJsonBtn");
    if (exp) exp.onclick = () => downloadFile("password-reports.json", JSON.stringify(arr, null, 2), "application/json");
    const clr = $("#clearRepBtn");
    if (clr) {
      clr.onclick = () => {
        try { localStorage.removeItem("pss_reports"); } catch {}
        Views.reports();
      };
    }
  },

  about() {
    $("#view").innerHTML = `
      <div class="card">
        <div class="card-head"><h2 class="card-title">About This Project</h2></div>
        <p>This tool is a browser port of a first-semester CSE mini-project originally written in C. It evaluates password strength locally without transmitting or persisting any input.</p>
        <p><strong>Scoring Breakdown (0–100):</strong></p>
        <ol class="clean-list">
          <li><strong>Length:</strong> up to 38 pts (24+ chars)</li>
          <li><strong>Character variety:</strong> uppercase (8), lowercase (8), digits (8), symbols (12), or passphrase multi-word bonus (up to 20)</li>
          <li><strong>Uniqueness &amp; cleanliness:</strong> up to 15 pts for unique character ratio + 15 pts if no repeats, sequences, chunks, or keyboard runs</li>
          <li><strong>Caps &amp; penalties:</strong> length &lt; 8 caps at 39 (Weak); common-password exact match caps at 10; common-password variant caps at 20 (Weak)</li>
        </ol>
        <p class="muted mt-md">
          Note: While the original C version used <code>rand()</code> for generation, this web version uses <code>crypto.getRandomValues()</code> with rejection sampling across a ${WORDS.length}-word dictionary. Scores and crack-time figures are educational estimates, not a formal security audit.
        </p>
      </div>
    `;
  }
};

const NAV_ITEMS = [
  ["analyse", "Analyze"],
  ["generate", "Generate"],
  ["common", "Common Check"],
  ["tips", "Guidelines"],
  ["reports", "Reports"],
  ["about", "About"]
];

function normalizeTabKey(raw) {
  const k = (raw || "").toLowerCase();
  if (k === "analyze") return "analyse";
  return Views[k] ? k : "analyse";
}

function initTabs() {
  const nav = $("#nav");
  nav.innerHTML = NAV_ITEMS.map(([id, label]) =>
    `<button type="button" id="tab-${id}" role="tab" aria-selected="false" tabindex="-1" data-k="${id}">${label}</button>`
  ).join("");

  const buttons = Array.from(nav.querySelectorAll('[role="tab"]'));
  buttons.forEach((btn, idx) => {
    btn.onclick = () => {
      if (location.hash.slice(1) !== btn.dataset.k) {
        location.hash = btn.dataset.k;
      } else {
        showTab(btn.dataset.k);
      }
    };
    btn.onkeydown = (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % buttons.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + buttons.length) % buttons.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = buttons.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const target = buttons[nextIdx];
        target.focus();
        target.scrollIntoView({ block: "nearest", inline: "nearest" });
        location.hash = target.dataset.k;
      }
    };
  });
}

function showTab(rawKey) {
  const key = normalizeTabKey(rawKey);
  const nav = $("#nav");
  const buttons = Array.from(nav.querySelectorAll('[role="tab"]'));
  buttons.forEach((btn) => {
    const selected = btn.dataset.k === key;
    btn.setAttribute("aria-selected", String(selected));
    btn.tabIndex = selected ? 0 : -1;
    if (selected && btn.scrollIntoView) {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  });

  $("#view").setAttribute("aria-labelledby", `tab-${key}`);
  Views[key]();
}

initTabs();
window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));
showTab(location.hash.slice(1));
