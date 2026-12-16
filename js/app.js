"use strict";

(function () {
  const PT = window.PT_ELEMENTS;
  if (!PT) {
    const box = document.getElementById("data-error");
    if (box) {
      box.hidden = false;
      box.textContent = "Element data did not load.";
    }
    return;
  }

  const ORBITALS = [
    { id: "1s", n: 1, type: "s", boxes: 1 },
    { id: "2s", n: 2, type: "s", boxes: 1 },
    { id: "2p", n: 2, type: "p", boxes: 3 },
    { id: "3s", n: 3, type: "s", boxes: 1 },
    { id: "3p", n: 3, type: "p", boxes: 3 },
    { id: "4s", n: 4, type: "s", boxes: 1 },
    { id: "3d", n: 3, type: "d", boxes: 5 },
    { id: "4p", n: 4, type: "p", boxes: 3 },
    { id: "5s", n: 5, type: "s", boxes: 1 },
    { id: "4d", n: 4, type: "d", boxes: 5 },
    { id: "5p", n: 5, type: "p", boxes: 3 },
    { id: "6s", n: 6, type: "s", boxes: 1 },
    { id: "4f", n: 4, type: "f", boxes: 7 },
    { id: "5d", n: 5, type: "d", boxes: 5 },
    { id: "6p", n: 6, type: "p", boxes: 3 },
    { id: "7s", n: 7, type: "s", boxes: 1 },
    { id: "5f", n: 5, type: "f", boxes: 7 },
    { id: "6d", n: 6, type: "d", boxes: 5 },
    { id: "7p", n: 7, type: "p", boxes: 3 }
  ];

  const MAX = { s: 2, p: 6, d: 10, f: 14 };

  const CORE = {
    He: "helium (2 electrons)",
    Ne: "neon (10 electrons)",
    Ar: "argon (18 electrons)",
    Kr: "krypton (36 electrons)",
    Xe: "xenon (54 electrons)",
    Rn: "radon (86 electrons)"
  };

  const CORE_EXPAND = {
    He: "1s2",
    Ne: "1s2 2s2 2p6",
    Ar: "1s2 2s2 2p6 3s2 3p6",
    Kr: "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6",
    Xe: "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6",
    Rn: "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6"
  };

  const CATS = [
    ["alkali", "Alkali metal"],
    ["alkaline", "Alkaline earth metal"],
    ["transition", "Transition metal"],
    ["post", "Post-transition metal"],
    ["lanthanide", "Lanthanide"],
    ["actinide", "Actinide"],
    ["metalloid", "Metalloid"],
    ["nonmetal", "Nonmetal"],
    ["halogen", "Halogen"],
    ["noble", "Noble gas"]
  ];

  const BLOCKS = [
    ["s", "s block"],
    ["p", "p block"],
    ["d", "d block"],
    ["f", "f block"]
  ];

  const BLURB = {
    category: "Colors show the kind of element, from reactive metals on the left to nonmetals and noble gases on the right.",
    block: "Colors show which orbital is filling. Coral is s, teal is p, blue is d, and purple is f. Helium keeps the s color even though it sits on the right.",
    radius: "Dark blue is a smaller atom. Yellow is a larger atom. Atoms generally shrink across a row and grow down a column.",
    en: "Dark blue is a weaker pull on bonding electrons. Yellow is a stronger pull. Fluorine is the strongest.",
    ie: "Dark blue means an electron is easier to remove. Yellow means it is harder. Helium is the highest.",
    melt: "Dark blue melts at a lower temperature. Yellow melts at a higher one. This pattern is not a smooth ramp.",
    density: "Dark blue is less dense. Yellow is more dense. Gases sit at the low end because their atoms are far apart."
  };

  const HEAT = {
    radius: {
      pick: function (e) { return e.radiusCalc; },
      low: "Smaller",
      high: "Larger",
      format: function (v) { return v + " pm"; }
    },
    en: {
      pick: function (e) { return e.en; },
      low: "Weaker pull",
      high: "Stronger pull",
      format: function (v) { return trimNum(v, 2); }
    },
    ie: {
      pick: function (e) { return e.ie; },
      low: "Easier to remove",
      high: "Harder to remove",
      format: function (v) { return trimNum(v, 1) + " kJ/mol"; }
    },
    melt: {
      pick: function (e) { return e.melt; },
      low: "Lower melting point",
      high: "Higher melting point",
      format: function (v) { return formatTemp(v); }
    },
    density: {
      pick: function (e) { return e.density; },
      low: "Less dense",
      high: "More dense",
      format: function (v) { return formatDensityNum(v) + " g/cm³"; }
    }
  };

  const FAMILY_BLURB = {
    alkali: "Alkali metals, group 1 except hydrogen, have 1 valence electron. They give it away easily, so they are very reactive metals.",
    alkaline: "Alkaline earth metals, group 2, have 2 valence electrons. They are reactive metals, calmer than the alkali metals.",
    halogen: "Halogens, group 17, have 7 valence electrons. They need one more, so they react readily.",
    noble: "Noble gases, group 18, have a full outer shell. They rarely react.",
    transition: "Transition metals are the d block. Their d orbitals are filling, and their chemistry varies.",
    lanthanide: "Lanthanides are the first bottom row. They fill f orbitals and behave a lot alike.",
    actinide: "Actinides are the second bottom row. They are radioactive, and f orbitals are filling."
  };

  const CONFIG_NOTES = {
    24: "Chromium breaks the simple filling rule. The rule would write 4s2 3d4. The real atom is 4s1 3d5. A half-full d set, 5 electrons, is extra stable, so one electron moves from 4s into 3d.",
    29: "Copper breaks the simple filling rule. The rule would write 4s2 3d9. The real atom is 4s1 3d10. A full d set, 10 electrons, is extra stable.",
    46: "Palladium is an extreme exception. The simple rule would leave 2 electrons in 5s. In the real atom, 5s is empty and all 10 are in 4d."
  };

  const PLACE_NOTES = {
    57: "Lanthanum has no f electron. Its outer electron is in 5d. This table still keeps it with the lanthanides.",
    71: "Lutetium has a full 4f set and one 5d electron. Some charts call it a d-block metal. This table keeps it on the lanthanide row.",
    89: "Actinium has no f electron. Its outer electron is in 6d. It is still shown with the actinides.",
    90: "Thorium keeps its outer electrons in 6d, not 5f. The simple rule expected 5f. Measurements show otherwise.",
    103: "Lawrencium's last electron is predicted to sit in a 7p orbital, not 6d. It still ends the actinide row."
  };

  const STOPS = [
    [0, [27, 58, 75]],
    [0.35, [42, 111, 151]],
    [0.62, [61, 155, 143]],
    [0.82, [230, 193, 90]],
    [1, [244, 224, 77]]
  ];

  const ROWS = [1, 2, 3, 4, 5, 6, 7, 9, 10];

  const QUIZ = [
    {
      q: "Which element pulls harder on electrons in a bond?",
      choices: [
        { t: "Fluorine (F)", ok: true },
        { t: "Sodium (Na)", ok: false }
      ],
      why: "Fluorine is small and far to the right. Its nucleus holds electrons tightly. Sodium is a metal on the left. It gives an electron away. That pull is called electronegativity, and fluorine has the highest value on this table."
    },
    {
      q: "Which atom is larger?",
      choices: [
        { t: "Lithium (Li)", ok: false },
        { t: "Cesium (Cs)", ok: true }
      ],
      why: "Lithium and cesium are in the same column. Cesium is lower, so it has more shells. More shells means a bigger atom."
    },
    {
      q: "How many valence electrons does a halogen have?",
      choices: [
        { t: "1", ok: false },
        { t: "2", ok: false },
        { t: "7", ok: true },
        { t: "8", ok: false }
      ],
      why: "Halogens are group 17. They are one electron short of a full shell of 8, so they have 7 valence electrons."
    },
    {
      q: "Why did Mendeleev leave gaps in his table?",
      choices: [
        { t: "The paper was too small for every element", ok: false },
        { t: "He was saving spots for elements that had not been found", ok: true },
        { t: "He refused to include metals", ok: false },
        { t: "Gaps are only for noble gases", ok: false }
      ],
      why: "He saw a repeating pattern. If an element was missing, he left a hole and predicted what it would be like. Gallium and germanium later fit those holes."
    },
    {
      q: "Mendeleev's eka-silicon turned out to be which element?",
      choices: [
        { t: "Gallium", ok: false },
        { t: "Germanium", ok: true },
        { t: "Scandium", ok: false },
        { t: "Silicon", ok: false }
      ],
      why: "Eka-silicon meant the spot under silicon. Germanium, found in 1886, matched that prediction. Gallium matched eka-aluminium. Scandium matched eka-boron."
    }
  ];

  const byZ = {};
  const cells = {};
  const at = {};
  PT.forEach(function (e) { byZ[e.z] = e; });

  const state = { mode: "category", family: null, selected: null, builderZ: 1 };
  const quiz = { i: 0, picked: null, correct: 0, done: false, review: [] };
  let heatExtent = null;

  const els = {
    slider: document.getElementById("z-slider"),
    dec: document.getElementById("z-dec"),
    inc: document.getElementById("z-inc"),
    prev: document.getElementById("prev-el"),
    next: document.getElementById("next-el"),
    live: document.getElementById("live"),
    blockToggle: document.getElementById("block-toggle")
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function motion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  function trimNum(n, digits) {
    return Number(n).toFixed(digits).replace(/\.?0+$/, "");
  }

  function formatTemp(k) {
    const c = k - 273.15;
    const cText = Math.abs(c) >= 100 ? String(Math.round(c)) : trimNum(c, 1);
    const kText = k >= 20 ? String(Math.round(k)) : trimNum(k, 2);
    return cText + " °C (" + kText + " K)";
  }

  function formatDensityNum(d) {
    if (d >= 0.1) return trimNum(d, 2);
    if (d >= 0.001) return trimNum(d, 4);
    return trimNum(d, 6);
  }

  function fillIdeal(z) {
    let left = z;
    const counts = {};
    for (let i = 0; i < ORBITALS.length; i++) {
      if (left <= 0) break;
      const o = ORBITALS[i];
      const take = Math.min(left, MAX[o.type]);
      counts[o.id] = take;
      left -= take;
    }
    return counts;
  }

  function parseCounts(config) {
    let text = String(config).trim();
    const m = text.match(/^\[([A-Z][a-z]?)\]\s*(.*)$/);
    if (m) text = (CORE_EXPAND[m[1]] || "") + " " + (m[2] || "");
    const counts = {};
    text.trim().split(/\s+/).forEach(function (tok) {
      const mm = tok.match(/^(\d)([spdf])(\d+)$/);
      if (mm) counts[mm[1] + mm[2]] = Number(mm[3]);
    });
    return counts;
  }

  function sameConfig(z, config) {
    const ideal = fillIdeal(z);
    const actual = parseCounts(config);
    const keys = new Set(Object.keys(ideal).concat(Object.keys(actual)));
    let same = true;
    keys.forEach(function (k) {
      if ((ideal[k] || 0) !== (actual[k] || 0)) same = false;
    });
    return same;
  }

  function plainConfig(config) {
    const m = String(config).match(/^\[([A-Z][a-z]?)\]\s*(.*)$/);
    let rest = String(config);
    let core = null;
    if (m) {
      core = m[1];
      rest = m[2] || "";
    }
    const bits = [];
    rest.trim().split(/\s+/).forEach(function (tok) {
      if (!tok) return;
      const mm = tok.match(/^(\d)([spdf])(\d+)$/);
      if (!mm) return;
      const count = Number(mm[3]);
      const id = mm[1] + mm[2];
      const word = count === 1 ? "1 electron" : count + " electrons";
      const orbWord = mm[2] === "s" || count === 1 ? "orbital" : "orbitals";
      bits.push(word + " in the " + id + " " + orbWord);
    });
    const coreText = core ? (CORE[core] || core) : null;
    if (coreText && bits.length) return "The inside matches " + coreText + ". Then " + bits.join(", ") + ".";
    if (coreText) return "The electrons match " + coreText + ".";
    if (!bits.length) return String(config);
    const sentence = bits.join(", ");
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
  }

  function idealShells(z) {
    const counts = fillIdeal(z);
    const byN = {};
    ORBITALS.forEach(function (o) {
      const n = counts[o.id] || 0;
      if (!n) return;
      byN[o.n] = (byN[o.n] || 0) + n;
    });
    const maxN = Math.max.apply(null, Object.keys(byN).map(Number));
    const arr = [];
    for (let n = 1; n <= maxN; n++) arr.push(byN[n] || 0);
    return arr;
  }

  function hund(boxCount, n) {
    const boxes = [];
    for (let i = 0; i < boxCount; i++) boxes.push([]);
    let left = n;
    for (let i = 0; i < boxCount && left; i++) { boxes[i].push("up"); left--; }
    for (let i = 0; i < boxCount && left; i++) { boxes[i].push("down"); left--; }
    return boxes;
  }

  function valenceCount(el) {
    if (el.series || el.block === "d") return null;
    if (el.z === 2) return 2;
    if (el.group === 1 || el.group === 2) return el.group;
    if (el.group >= 13 && el.group <= 18) return el.group - 10;
    return null;
  }

  function inFamily(el, family) {
    if (family === "alkali") return el.category === "alkali";
    if (family === "alkaline") return el.category === "alkaline";
    if (family === "halogen") return el.group === 17;
    if (family === "noble") return el.group === 18;
    if (family === "transition") return el.block === "d";
    if (family === "lanthanide") return el.series === "lanthanide";
    if (family === "actinide") return el.series === "actinide";
    return false;
  }

  function mainBehavior(el) {
    if (el.z === 1) return "Hydrogen has 1 valence electron, so it sits above the alkali metals. It is not an alkali metal. It is a nonmetal gas.";
    if (el.z === 2) return "Helium's electrons are in an s orbital, so it is in the s block. It sits with the noble gases because its shell is full and it almost never reacts.";
    if (el.category === "alkali") return "Alkali metals have 1 valence electron. They give that electron away easily, so they are very reactive metals.";
    if (el.category === "alkaline") return "Alkaline earth metals have 2 valence electrons. They are reactive metals, but less reactive than the alkali metals.";
    if (el.category === "halogen") return "Halogens have 7 valence electrons. They need 1 more to fill the shell, so they react readily, especially with metals.";
    if (el.category === "noble" && el.predictedKind) return "This element is predicted to be a noble gas, with a full outer shell. Only a few atoms have been made.";
    if (el.category === "noble") return "Noble gases have a full outer shell. They rarely react.";
    if (el.series === "lanthanide") return "Lanthanides are filling f orbitals. Those electrons sit inward, so these elements behave a lot like each other.";
    if (el.series === "actinide") return "Actinides are radioactive. Their f orbitals are filling, and the row behaves in a related way.";
    if (el.block === "d") return "This is a transition metal. D orbitals are filling. These metals are not all alike, because d electrons can join reactions in more than one way.";
    if (el.z === 85) return "Astatine sits in the halogen column, with 7 valence electrons. It is rare, radioactive, and sometimes called a metalloid.";
    if (el.z === 117) return "Tennessine sits in the halogen column. Only a few atoms have been made, and it is predicted to be a metalloid.";
    if (el.category === "metalloid") return "Metalloids have some properties of metals and some of nonmetals.";
    if (el.category === "post") return "Post-transition metals sit to the right of the transition block. They are metals, often softer, with lower melting points than many transition metals.";
    if (el.category === "nonmetal") return "This is a nonmetal. Nonmetals are on the right side of the table. They gain or share electrons when they react.";
    return "Scientists are still learning how this element behaves.";
  }

  function notesFor(el) {
    const notes = [];
    if (el.z >= 104) notes.push("Only a few atoms of this element have been made. Many of the numbers are predictions, not measurements.");
    if (PLACE_NOTES[el.z]) notes.push(PLACE_NOTES[el.z]);
    if (el.predicted) notes.push("This configuration is a prediction. Scientists have not confirmed it by experiment yet.");
    else if (CONFIG_NOTES[el.z]) notes.push(CONFIG_NOTES[el.z]);
    else if (!sameConfig(el.z, el.config) && !PLACE_NOTES[el.z]) {
      notes.push("This configuration does not follow the simple filling order. The arrangement shown here is the measured one.");
    }
    if (el.radiusEmp != null && el.radiusCalc != null && el.radiusEmp > el.radiusCalc * 1.8) {
      notes.push("The empirical radius is much larger because it was estimated a different way. To compare elements, use the calculated radius.");
    }
    return notes;
  }

  function groupText(el) {
    if (el.series === "lanthanide") return "Lanthanide row (the star in period 6)";
    if (el.series === "actinide") return "Actinide row (the double star in period 7)";
    return String(el.group);
  }

  function extent(pick) {
    let min = Infinity;
    let max = -Infinity;
    PT.forEach(function (e) {
      const v = pick(e);
      if (v == null || Number.isNaN(v)) return;
      if (v < min) min = v;
      if (v > max) max = v;
    });
    return { min: min, max: max };
  }

  function mix(t) {
    if (t <= 0) return STOPS[0][1];
    if (t >= 1) return STOPS[STOPS.length - 1][1];
    for (let i = 1; i < STOPS.length; i++) {
      if (t <= STOPS[i][0]) {
        const t0 = STOPS[i - 1][0];
        const c0 = STOPS[i - 1][1];
        const t1 = STOPS[i][0];
        const c1 = STOPS[i][1];
        const u = (t - t0) / (t1 - t0);
        return c0.map(function (c, k) { return Math.round(c + (c1[k] - c) * u); });
      }
    }
    return STOPS[STOPS.length - 1][1];
  }

  function relLum(r, g, b) {
    function f(c) {
      c /= 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function contrastRatio(l1, l2) {
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function readableHeat(rgb) {
    let r = rgb[0];
    let g = rgb[1];
    let b = rgb[2];
    const ink = relLum(23, 32, 42);
    let guard = 0;
    while (guard < 10) {
      const L = relLum(r, g, b);
      const onInk = contrastRatio(L, ink);
      const onWhite = contrastRatio(L, 1);
      if (onInk >= 4.5 || onWhite >= 4.5) {
        return { bg: "rgb(" + r + ", " + g + ", " + b + ")", fg: onWhite >= onInk ? "#ffffff" : "#17202a" };
      }
      if (onWhite >= onInk) {
        r = Math.round(r * 0.84);
        g = Math.round(g * 0.84);
        b = Math.round(b * 0.84);
      } else {
        r = Math.round(r + (255 - r) * 0.18);
        g = Math.round(g + (255 - g) * 0.18);
        b = Math.round(b + (255 - b) * 0.18);
      }
      guard += 1;
    }
    return { bg: "rgb(" + r + ", " + g + ", " + b + ")", fg: "#17202a" };
  }

  function heatStyle(el) {
    const spec = HEAT[state.mode];
    if (!spec || !heatExtent) return null;
    const v = spec.pick(el);
    if (v == null || Number.isNaN(v)) return { missing: true };
    const min = heatExtent.min;
    const max = heatExtent.max;
    const t = max === min ? 0.5 : (v - min) / (max - min);
    return readableHeat(mix(t));
  }

  function ariaFor(el) {
    let s = el.name + ", symbol " + el.sym + ", atomic number " + el.z + ", period " + el.period;
    s += el.series ? ", " + el.series + " row" : ", group " + el.group;
    const spec = HEAT[state.mode];
    if (spec) {
      const v = spec.pick(el);
      s += v == null ? ", no number in the data" : ", " + spec.format(v);
    }
    if (state.family && !inFamily(el, state.family)) s += ", not in the highlighted family";
    return s;
  }

  function builderLesson(z) {
    if (z === 1) return "Hydrogen has one electron. It sits alone in the 1s orbital, in shell 1.";
    if (z === 2) return "Helium fills 1s. Shell 1 is now full, so period 1 ends. The next electron must start shell 2.";
    if (z === 3) return "Lithium starts period 2. Its third electron goes into 2s, a new shell. That is why lithium is much bigger than helium.";
    if (z === 4) return "Beryllium fills 2s. The next electrons will go into 2p.";
    if (z >= 5 && z <= 9) return "The 2p orbitals are filling. There are three p boxes. Electrons spread out, one per box, before they pair up.";
    if (z === 10) return "Neon finishes period 2. Shell 2 holds 8 electrons: 2 in 2s and 6 in 2p. The row is 8 elements long for that reason.";
    if (z === 11) return "Sodium starts period 3 the same way lithium started period 2: one electron in a new s orbital.";
    if (z === 12) return "Magnesium fills 3s, just as beryllium filled 2s. Both are alkaline earth metals, with 2 valence electrons.";
    if (z >= 13 && z <= 17) return "Period 3 is filling 3p, just as period 2 filled 2p. The same number of valence electrons means similar chemistry, which is why each element sits under its partner.";
    if (z === 18) return "Argon finishes period 3. This row is 8 elements too (3s and 3p). The 3d orbitals can hold 10 electrons, but they do not fill yet.";
    if (z === 19 || z === 20) return "The 4s orbital fills before 3d. Shell 4 has started, and shell 3 is still not full. That is why period 4 begins here.";
    if (z === 24) return "The simple rule would give chromium 4s2 3d4. The real atom is 4s1 3d5. A half-full d set (5 electrons) is extra stable, so one electron moves from 4s into 3d. The boxes show the simple rule. The element card shows the real configuration.";
    if (z === 29) return "Copper is another exception. The simple rule says 4s2 3d9. The real atom is 4s1 3d10. A full d set (10 electrons) is extra stable. The boxes show the simple rule. The card shows the real atom.";
    if (z >= 21 && z <= 30) return "These are transition metals. Electrons are filling the five 3d boxes. Ten electrons fill a d set, so this block is 10 columns wide, from scandium through zinc.";
    if (z >= 31 && z <= 35) return "The d set is full. Now 4p fills. A p set holds 6 electrons, so there are 6 columns on the right, from gallium through krypton.";
    if (z === 36) return "Krypton finishes period 4. The row held 18 elements: 2 in 4s, 10 in 3d, and 6 in 4p. Period 5 repeats this pattern. Periods 6 and 7 add f orbitals and hold 32.";
    return "Keep going. Watch which orbital is filling, and find that element on the table.";
  }

  function bohrSVG(shells, sym) {
    const cx = 110;
    const cy = 110;
    const radii = [32, 54, 76, 98];
    let dots = "";
    shells.forEach(function (count, i) {
      if (!count) return;
      const r = radii[i];
      dots += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55"/>';
      for (let k = 0; k < count; k++) {
        const a = -Math.PI / 2 + (2 * Math.PI * k) / count;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.3" fill="currentColor"/>';
      }
    });
    return '<svg viewBox="0 0 220 220" aria-hidden="true">' + dots +
      '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#0f5c56"/>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-family="sans-serif">' + esc(sym) + "</text></svg>";
  }

  function renderBoxes(z) {
    const counts = fillIdeal(z);
    const parts = [];
    let shownNext = false;
    for (let i = 0; i < ORBITALS.length; i++) {
      const o = ORBITALS[i];
      const n = counts[o.id] || 0;
      const cap = o.boxes * 2;
      if (n === 0) {
        if (!shownNext) {
          parts.push(boxRow(o, 0, "next"));
          shownNext = true;
        }
        break;
      }
      parts.push(boxRow(o, n, n < cap ? "filling" : "full"));
    }
    return parts.join("");
  }

  function boxRow(o, n, status) {
    const arrows = hund(o.boxes, n);
    const boxes = arrows.map(function (pair) {
      const up = pair.indexOf("up") >= 0 ? "↑" : "";
      const down = pair.indexOf("down") >= 0 ? "↓" : "";
      return '<div class="box"><span>' + up + "</span><span>" + down + "</span></div>";
    }).join("");
    const label = status === "next" ? "next" : n + " of " + (o.boxes * 2);
    return '<div class="orb ' + status + '"><div class="orb-label"><span class="mono">' + o.id + '</span> <span class="orb-count">' + label + '</span></div><div class="boxes">' + boxes + "</div></div>";
  }

  function renderBuilder() {
    const z = state.builderZ;
    const el = byZ[z];
    const shells = idealShells(z);
    document.getElementById("builder-readout").textContent = el.name + " · " + el.sym + " · atomic number " + z + ". This picture uses the simple filling rule.";
    document.getElementById("z-out").textContent = String(z);
    els.slider.value = String(z);
    els.slider.setAttribute("aria-valuetext", el.name + ", atomic number " + z);
    els.dec.disabled = z <= 1;
    els.inc.disabled = z >= 36;
    document.getElementById("bohr").innerHTML = bohrSVG(shells, el.sym);
    document.getElementById("shell-list").innerHTML = shells.map(function (n, i) {
      return "<li>Shell " + (i + 1) + ": " + n + (n === 1 ? " electron" : " electrons") + "</li>";
    }).join("");
    document.getElementById("boxes").innerHTML = renderBoxes(z);
    document.getElementById("builder-lesson").textContent = builderLesson(z);
    const measured = document.getElementById("builder-measured");
    if (!sameConfig(z, el.config)) {
      measured.hidden = false;
      measured.textContent = "Measured configuration: " + el.config + ". The boxes above follow the simple rule, which is a little different for this atom.";
    } else {
      measured.hidden = true;
      measured.textContent = "";
    }
  }

  function renderDetail() {
    const body = document.getElementById("detail-body");
    const el = state.selected ? byZ[state.selected] : null;
    els.prev.disabled = !el || el.z <= 1;
    els.next.disabled = !el || el.z >= 118;
    els.prev.setAttribute("aria-label", el && el.z > 1 ? "Previous element, atomic number " + (el.z - 1) : "Previous element");
    els.next.setAttribute("aria-label", el && el.z < 118 ? "Next element, atomic number " + (el.z + 1) : "Next element");
    if (!el) {
      body.innerHTML = "<h3>Pick an element</h3><p>Tap or click any box in the table. The card will show its electrons, its family, and the numbers chemists use.</p>";
      return;
    }
    const rows = [];
    function add(dt, dd) {
      rows.push("<div><dt>" + esc(dt) + "</dt><dd>" + dd + "</dd></div>");
    }
    function addText(dt, text) {
      add(dt, esc(text));
    }
    const label = el.predictedKind ? el.categoryLabel + " (predicted)" : el.categoryLabel;
    let mass = esc(el.massText);
    if (el.massBracket) {
      mass += '<span class="fine">Brackets mean there is no everyday mix of this element to weigh. The number is the mass number of one form of the atom.</span>';
    }
    add("Atomic number (Z)", esc(String(el.z)));
    add("Standard atomic weight", mass);
    add("Electron configuration", '<span class="mono">' + esc(el.config) + "</span>");
    add("In words", esc(plainConfig(el.config)));
    add("Full configuration", '<span class="mono">' + esc(el.configFull) + "</span>");
    addText("Electrons in each shell", el.shells.join(", ") + " (from the inside out)");
    const valence = valenceCount(el);
    if (valence != null) addText("Valence electrons", String(valence));
    addText("Group", groupText(el));
    addText("Period", String(el.period));
    addText("Block", el.block + " block");
    addText("Category", label);
    addText("Electronegativity (Pauling)", el.en == null ? "Not usually given" : trimNum(el.en, 2));
    if (el.radiusCalc != null) addText("Atomic radius (calculated)", el.radiusCalc + " pm");
    if (el.radiusEmp != null) addText("Atomic radius (empirical)", el.radiusEmp + " pm");
    if (el.radiusCalc == null && el.radiusEmp == null) addText("Atomic radius", "Not in the data set");
    if (el.ie == null) addText("First ionization energy", "Not in the data set");
    else addText("First ionization energy", trimNum(el.ie, 1) + " kJ/mol" + (el.z >= 104 ? " (predicted)" : ""));
    if (el.melt == null) addText("Melting point", el.meltNote || "Not in the data set");
    else add("Melting point", esc(formatTemp(el.melt) + (el.z >= 104 ? " (predicted)" : "")) + (el.meltNote ? '<span class="fine">' + esc(el.meltNote) + "</span>" : ""));
    if (el.density == null) addText("Density", "Not in the data set");
    else {
      let d = formatDensityNum(el.density) + " g/cm³";
      if (el.z >= 104) d += " (predicted)";
      else if (el.phase === "Gas") d += " (a gas, so the atoms are spread out)";
      else if (el.phase === "Liquid") d += " (a liquid near room temperature)";
      addText("Density", d);
    }
    addText("Discovery", el.discovery);
    const notes = notesFor(el).map(function (n) { return '<p class="note">' + esc(n) + "</p>"; }).join("");
    const where = el.series ? el.series + " row" : "group " + el.group;
    body.innerHTML =
      '<p class="element-kicker">' + esc(label) + " · period " + el.period + " · " + esc(where) + "</p>" +
      '<div class="element-title"><span class="big-sym">' + esc(el.sym) + "</span><span>" + esc(el.name) + "</span></div>" +
      '<p class="behavior">' + esc(mainBehavior(el)) + "</p>" +
      '<dl class="facts">' + rows.join("") + "</dl>" + notes;
  }

  function renderLegend() {
    const legend = document.getElementById("legend");
    const spec = HEAT[state.mode];
    if (spec && heatExtent && isFinite(heatExtent.min)) {
      legend.innerHTML =
        '<div class="heatlegend"><div class="heatbar" role="img" aria-label="Color scale from low values to high values"></div>' +
        '<div class="heatends"><span>' + esc(spec.low) + " · " + esc(spec.format(heatExtent.min)) + "</span><span>" +
        esc(spec.high) + " · " + esc(spec.format(heatExtent.max)) + "</span></div>" +
        '<p class="missing-key"><span class="swatch is-missing"></span> No number in the data</p></div>';
      return;
    }
    if (state.mode === "block") {
      legend.innerHTML = BLOCKS.map(function (b) {
        return '<span class="item"><span class="swatch blk-' + b[0] + '"></span>' + esc(b[1]) + "</span>";
      }).join("");
      return;
    }
    legend.innerHTML = CATS.map(function (c) {
      return '<span class="item"><span class="swatch cat-' + c[0] + '"></span>' + esc(c[1]) + "</span>";
    }).join("");
  }

  function syncControls() {
    document.querySelectorAll("[data-set-mode]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.setMode === state.mode ? "true" : "false");
    });
    document.querySelectorAll("[data-set-family]").forEach(function (b) {
      const want = b.dataset.setFamily || "";
      const have = state.family || "";
      b.setAttribute("aria-pressed", want === have ? "true" : "false");
    });
    document.querySelectorAll("[data-trend]").forEach(function (el) {
      el.classList.toggle("is-active", el.dataset.trend === state.mode);
    });
    document.querySelectorAll("[data-family-card]").forEach(function (el) {
      el.classList.toggle("is-active", el.dataset.familyCard === state.family);
    });
    if (els.blockToggle) els.blockToggle.checked = state.mode === "block";
    document.getElementById("mode-blurb").textContent = BLURB[state.mode] || "";
    const fb = document.getElementById("family-blurb");
    if (state.family && FAMILY_BLURB[state.family]) {
      fb.hidden = false;
      fb.textContent = FAMILY_BLURB[state.family];
    } else {
      fb.hidden = true;
      fb.textContent = "";
    }
  }

  function styleCell(el) {
    const btn = cells[el.z];
    const classes = ["el"];
    if (state.mode === "block") classes.push("blk-" + el.block);
    else classes.push("cat-" + el.category);
    btn.style.background = "";
    btn.style.color = "";
    const heat = heatStyle(el);
    if (heat && heat.missing) classes.push("is-missing");
    else if (heat && heat.bg) {
      btn.style.background = heat.bg;
      btn.style.color = heat.fg;
    }
    const dim = state.family && !inFamily(el, state.family) && state.selected !== el.z && state.builderZ !== el.z;
    if (dim) classes.push("is-dim");
    if (state.selected === el.z) classes.push("is-selected");
    if (state.builderZ === el.z) classes.push("is-building");
    btn.className = classes.join(" ");
    if (state.selected === el.z) btn.setAttribute("aria-current", "true");
    else btn.removeAttribute("aria-current");
    btn.setAttribute("aria-label", ariaFor(el));
  }

  function paint() {
    heatExtent = HEAT[state.mode] ? extent(HEAT[state.mode].pick) : null;
    syncControls();
    renderLegend();
    PT.forEach(styleCell);
  }

  function setTabStop(btn) {
    document.querySelectorAll("#ptable .el, #ptable .star").forEach(function (b) { b.tabIndex = -1; });
    if (btn) btn.tabIndex = 0;
  }

  function scrollCellIntoScroller(btn) {
    if (!btn) return;
    const scroller = document.getElementById("table-scroll");
    const sb = scroller.getBoundingClientRect();
    const bb = btn.getBoundingClientRect();
    const pad = 10;
    if (bb.left < sb.left + pad) scroller.scrollLeft -= sb.left + pad - bb.left;
    else if (bb.right > sb.right - pad) scroller.scrollLeft += bb.right - (sb.right - pad);
  }

  function selectElement(z, opts) {
    opts = opts || {};
    const el = byZ[z];
    if (!el) return;
    state.selected = z;
    if (z <= 36 && opts.syncBuilder !== false) {
      state.builderZ = z;
      renderBuilder();
    }
    renderDetail();
    paint();
    const btn = cells[z];
    setTabStop(btn);
    scrollCellIntoScroller(btn);
    if (!opts.quiet) els.live.textContent = el.name + ", atomic number " + el.z + ", " + el.categoryLabel + ".";
    if (opts.focus && btn) btn.focus({ preventScroll: true });
    if (opts.scrollTarget === "table") {
      document.getElementById("table").scrollIntoView({ behavior: motion(), block: "start" });
    } else if (opts.scrollTarget === "detail") {
      document.getElementById("detail").scrollIntoView({ behavior: motion(), block: "start" });
    }
  }

  function setMode(mode) {
    state.mode = mode;
    paint();
  }

  function setFamily(fam) {
    if (!fam) state.family = null;
    else state.family = state.family === fam ? null : fam;
    paint();
  }

  function findHoriz(x, y, dir) {
    let nx = x + dir;
    while (nx >= 1 && nx <= 18) {
      const hit = at[nx + "," + y];
      if (hit) return hit;
      nx += dir;
    }
    return null;
  }

  function findVert(x, y, dir) {
    let i = ROWS.indexOf(y);
    if (i < 0) return null;
    while (true) {
      i += dir;
      if (i < 0 || i >= ROWS.length) return null;
      const hit = at[x + "," + ROWS[i]];
      if (hit) return hit;
    }
  }

  function firstInRow(y) {
    for (let x = 1; x <= 18; x++) if (at[x + "," + y]) return at[x + "," + y];
    return null;
  }

  function lastInRow(y) {
    for (let x = 18; x >= 1; x--) if (at[x + "," + y]) return at[x + "," + y];
    return null;
  }

  function headerRow() {
    const row = document.createElement("div");
    row.className = "prow";
    const corner = document.createElement("div");
    corner.className = "gh";
    corner.setAttribute("aria-label", "Periods down the side, groups across the top");
    row.appendChild(corner);
    for (let x = 1; x <= 18; x++) {
      const gh = document.createElement("div");
      gh.className = "gh";
      gh.textContent = String(x);
      gh.setAttribute("aria-label", "Group " + x);
      row.appendChild(gh);
    }
    return row;
  }

  function makeGap() {
    const d = document.createElement("div");
    d.className = "gap";
    d.setAttribute("aria-hidden", "true");
    return d;
  }

  function makeEl(el) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "el";
    b.dataset.z = String(el.z);
    b.dataset.x = String(el.x);
    b.dataset.y = String(el.y);
    b.tabIndex = el.z === 1 ? 0 : -1;
    const zn = document.createElement("span");
    zn.className = "z";
    zn.textContent = String(el.z);
    const sym = document.createElement("span");
    sym.className = "sym";
    sym.textContent = el.sym;
    b.append(zn, sym);
    cells[el.z] = b;
    at[el.x + "," + el.y] = b;
    return b;
  }

  function makeStar(y) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "star";
    b.dataset.x = "3";
    b.dataset.y = String(y);
    b.dataset.jump = y === 6 ? "57" : "89";
    b.dataset.row = y === 6 ? "lanth" : "act";
    b.tabIndex = -1;
    b.textContent = y === 6 ? "*" : "**";
    b.setAttribute("aria-label", y === 6 ? "Lanthanides fit here. Jump to that row." : "Actinides fit here. Jump to that row.");
    at["3," + y] = b;
    return b;
  }

  function bodyRow(y, label) {
    const row = document.createElement("div");
    row.className = "prow";
    if (y === 9) row.id = "lanth";
    if (y === 10) row.id = "act";
    const rh = document.createElement("div");
    rh.className = "rh";
    rh.textContent = label;
    rh.setAttribute("aria-label", y === 9 ? "Lanthanides" : y === 10 ? "Actinides" : "Period " + y);
    row.appendChild(rh);
    for (let x = 1; x <= 18; x++) {
      const found = PT.find(function (item) { return item.x === x && item.y === y; });
      if (found) row.appendChild(makeEl(found));
      else if ((y === 6 || y === 7) && x === 3) row.appendChild(makeStar(y));
      else row.appendChild(makeGap());
    }
    return row;
  }

  function buildTable() {
    const root = document.getElementById("ptable");
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "Periodic table of 118 elements");
    root.appendChild(headerRow());
    [1, 2, 3, 4, 5, 6, 7].forEach(function (y) { root.appendChild(bodyRow(y, String(y))); });
    const gap = document.createElement("div");
    gap.className = "f-gap";
    gap.setAttribute("aria-hidden", "true");
    root.appendChild(gap);
    root.appendChild(bodyRow(9, "*"));
    root.appendChild(bodyRow(10, "**"));
  }

  function renderQuiz() {
    const root = document.getElementById("quiz-root");
    if (quiz.done) {
      const items = quiz.review.map(function (r) {
        return "<li>" + (r.ok ? "Correct. " : "Not this time. ") + esc(r.why) + "</li>";
      }).join("");
      root.innerHTML =
        "<h3>You got " + quiz.correct + " out of " + QUIZ.length + ".</h3>" +
        "<ol class=\"review\">" + items + "</ol>" +
        '<button type="button" class="next-btn" id="quiz-retry">Try again</button>';
      document.getElementById("quiz-retry").addEventListener("click", function () {
        quiz.i = 0;
        quiz.picked = null;
        quiz.correct = 0;
        quiz.done = false;
        quiz.review = [];
        renderQuiz();
      });
      return;
    }
    const item = QUIZ[quiz.i];
    const choices = item.choices.map(function (c, i) {
      let cls = "choice";
      if (quiz.picked !== null && c.ok) cls += " is-correct";
      if (quiz.picked === i && !c.ok) cls += " is-wrong";
      const disabled = quiz.picked !== null ? " disabled" : "";
      let label = esc(c.t);
      if (quiz.picked !== null && c.ok) label += ' <span class="mark">Correct</span>';
      if (quiz.picked === i && !c.ok) label += ' <span class="mark">Not this one</span>';
      return '<button type="button" class="' + cls + '" data-choice="' + i + '"' + disabled + ">" + label + "</button>";
    }).join("");
    const why = quiz.picked === null ? "" : '<p id="quiz-status" tabindex="-1">' + (item.choices[quiz.picked].ok ? "Correct. " : "Not quite. ") + esc(item.why) + "</p>";
    const next = quiz.picked === null ? "" : '<button type="button" class="next-btn" id="quiz-next">' + (quiz.i === QUIZ.length - 1 ? "See your score" : "Next question") + "</button>";
    root.innerHTML =
      '<p class="quiz-progress">Question ' + (quiz.i + 1) + " of " + QUIZ.length + "</p>" +
      "<h3 id=\"quiz-q\" tabindex=\"-1\">" + esc(item.q) + "</h3>" +
      '<div class="choices" role="group" aria-labelledby="quiz-q">' + choices + "</div>" + why + next;
    root.querySelectorAll("[data-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quiz.picked !== null) return;
        const i = Number(btn.dataset.choice);
        quiz.picked = i;
        const ok = !!QUIZ[quiz.i].choices[i].ok;
        if (ok) quiz.correct++;
        quiz.review.push({ ok: ok, why: QUIZ[quiz.i].why });
        renderQuiz();
        const status = document.getElementById("quiz-status");
        if (status) status.focus();
      });
    });
    const nextBtn = document.getElementById("quiz-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (quiz.i === QUIZ.length - 1) quiz.done = true;
        else {
          quiz.i += 1;
          quiz.picked = null;
        }
        renderQuiz();
        const heading = document.getElementById("quiz-q");
        if (heading) heading.focus();
      });
    }
  }

  function syncThemeButton() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const btn = document.getElementById("theme-toggle");
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.textContent = dark ? "Light mode" : "Dark mode";
  }

  function selfCheck() {
    const problems = [];
    if (PT.length !== 118) problems.push("expected 118 elements");
    const pos = new Set();
    PT.forEach(function (e) {
      const k = e.x + ":" + e.y;
      if (pos.has(k)) problems.push("duplicate " + k);
      pos.add(k);
      if (e.y <= 7 && e.group !== e.x) problems.push("group " + e.sym);
    });
    if (pos.has("3:6") || pos.has("3:7")) problems.push("gap filled");
    if (byZ[24].config !== "[Ar] 3d5 4s1") problems.push("Cr " + byZ[24].config);
    if (byZ[29].config !== "[Ar] 3d10 4s1") problems.push("Cu " + byZ[29].config);
    if (byZ[46].config !== "[Kr] 4d10") problems.push("Pd " + byZ[46].config);
    if (sameConfig(24, byZ[24].config)) problems.push("Cr should differ from Aufbau");
    if (sameConfig(46, byZ[46].config)) problems.push("Pd should differ from Aufbau");
    if (!sameConfig(36, byZ[36].config)) problems.push("Kr should match Aufbau");
    if (!(byZ[9].en > byZ[11].en)) problems.push("EN order");
    if (!(byZ[55].radiusCalc > byZ[3].radiusCalc)) problems.push("radius order");
    if (document.querySelectorAll("#ptable .el").length !== 118) problems.push("button count");
    if (problems.length) {
      console.error(problems.join("; "));
      const box = document.getElementById("data-error");
      box.hidden = false;
      box.textContent = problems.join("; ");
    }
  }

  document.getElementById("ptable").addEventListener("click", function (e) {
    const star = e.target.closest(".star");
    if (star) {
      selectElement(Number(star.dataset.jump), { focus: true });
      const row = document.getElementById(star.dataset.row);
      if (row) row.scrollIntoView({ behavior: motion(), block: "nearest", inline: "nearest" });
      return;
    }
    const btn = e.target.closest(".el");
    if (!btn) return;
    const mobile = window.matchMedia("(max-width: 979px)").matches;
    selectElement(Number(btn.dataset.z), { scrollTarget: mobile ? "detail" : null });
  });

  document.getElementById("ptable").addEventListener("keydown", function (e) {
    const btn = e.target.closest(".el, .star");
    if (!btn) return;
    const x = Number(btn.dataset.x);
    const y = Number(btn.dataset.y);
    let dest = null;
    if (e.key === "ArrowRight") dest = findHoriz(x, y, 1);
    else if (e.key === "ArrowLeft") dest = findHoriz(x, y, -1);
    else if (e.key === "ArrowDown") dest = findVert(x, y, 1);
    else if (e.key === "ArrowUp") dest = findVert(x, y, -1);
    else if (e.key === "Home") dest = firstInRow(y);
    else if (e.key === "End") dest = lastInRow(y);
    else return;
    e.preventDefault();
    if (!dest) return;
    if (!dest.dataset.z) {
      setTabStop(dest);
      dest.focus({ preventScroll: true });
      scrollCellIntoScroller(dest);
      return;
    }
    selectElement(Number(dest.dataset.z), { focus: true });
  });

  document.body.addEventListener("click", function (e) {
    const modeBtn = e.target.closest("[data-set-mode]");
    if (modeBtn) {
      setMode(modeBtn.dataset.setMode);
      if (modeBtn.dataset.scroll === "table") {
        document.getElementById("table").scrollIntoView({ behavior: motion(), block: "start" });
      }
      return;
    }
    const fam = e.target.closest("[data-set-family]");
    if (fam) {
      setFamily(fam.dataset.setFamily || "");
      if (fam.dataset.scroll === "table") {
        document.getElementById("table").scrollIntoView({ behavior: motion(), block: "start" });
      }
      return;
    }
    const show = e.target.closest("[data-show-z]");
    if (show) selectElement(Number(show.dataset.showZ), { focus: true, scrollTarget: "table" });
  });

  els.slider.addEventListener("input", function () {
    selectElement(Number(els.slider.value), { quiet: true });
  });
  els.slider.addEventListener("change", function () {
    selectElement(Number(els.slider.value));
  });
  els.dec.addEventListener("click", function () {
    selectElement(Math.max(1, state.builderZ - 1));
  });
  els.inc.addEventListener("click", function () {
    selectElement(Math.min(36, state.builderZ + 1));
  });
  document.getElementById("show-on-table").addEventListener("click", function () {
    selectElement(state.builderZ, { focus: true, scrollTarget: "table" });
  });
  els.prev.addEventListener("click", function () {
    if (state.selected > 1) selectElement(state.selected - 1);
  });
  els.next.addEventListener("click", function () {
    if (state.selected && state.selected < 118) selectElement(state.selected + 1);
  });
  els.blockToggle.addEventListener("change", function () {
    setMode(els.blockToggle.checked ? "block" : "category");
  });
  document.getElementById("theme-toggle").addEventListener("click", function () {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("pt-theme", next); } catch (err) { /* ignore */ }
    syncThemeButton();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    let saved = null;
    try { saved = localStorage.getItem("pt-theme"); } catch (err) { saved = "set"; }
    if (saved) return;
    document.documentElement.setAttribute("data-theme", e.matches ? "dark" : "light");
    syncThemeButton();
  });

  buildTable();
  renderQuiz();
  selectElement(1, { quiet: true });
  syncThemeButton();
  selfCheck();
})();
