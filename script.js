/*
  Tennessee price board.
  Edit SCENARIOS and the reference block to change prices and descriptions.

  mode
    "reference"  stored AAA averages (the numbers in REFERENCE, unless edited on the page)
    "absolute"   the prices written on that scenario
    "delta"      adds delta dollars to every stored reference grade

  basis
    "display"        the stored reference for November 23, 2026
    "aaa-regular"    regular is the cited AAA figure; midgrade and premium are estimates
    "reported"       regular comes from a cited report of AAA's tracker; other grades are estimates
    "estimate"       all three grades are an illustration, not a recorded average
*/

const AAA_URL = "https://gasprices.aaa.com/?state=TN";
const STORAGE_KEY = "tn-gas-reference-board-v1";

const REFERENCE = {
  dateLabel: "November 23, 2026",
  prices: { regular: 3.26, midgrade: 3.71, premium: 4.14 },
  manual: false
};

const GRADES = ["regular", "midgrade", "premium"];
const GRADE_LABELS = { regular: "Regular", midgrade: "Midgrade", premium: "Premium" };

const SCENARIOS = [
  {
    name: "Current Gas Prices",
    mode: "reference",
    basis: "display",
    title: "Tennessee statewide average",
    text: "These are stored Tennessee statewide averages for November 23, 2026. AAA’s Auto Club Group reported the regular average at $3.26 ($3.264) that Monday. Midgrade $3.71 and premium $4.14 are the other grades kept with this display. This file cannot load AAA live. Refresh opens AAA and lets you type in replacement averages."
  },
  {
    name: "Pandemic",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "April 13, 2020",
    prices: { regular: 1.63, midgrade: 2.03, premium: 2.33 },
    title: "Pandemic",
    text: "On April 13, 2020, AAA’s Auto Club Group reported Tennessee regular at $1.63 ($1.632). Stay-at-home orders had cut driving, and the state average had fallen for 47 straight days. Midgrade and premium are estimates, 40¢ and 70¢ above that regular price. The release quoted regular only."
  },
  {
    name: "Pipeline Shutdown",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "May 17, 2021",
    prices: { regular: 2.90, midgrade: 3.30, premium: 3.60 },
    title: "Pipeline shutdown",
    text: "Colonial Pipeline went offline on May 7, 2021, after a ransomware attack and restarted on May 12. On May 17, AAA reported Tennessee regular at $2.90 ($2.896), about 18¢ above the week before, with supply still tight. Midgrade and premium are estimates, 40¢ and 70¢ above regular."
  },
  {
    name: "Hurricane",
    mode: "delta",
    basis: "estimate",
    delta: 0.35,
    title: "Hurricane",
    text: "Illustrative estimate: 35¢ added to each stored Tennessee grade, the sort of rise a Gulf hurricane can cause if it slows refineries that feed the state. This is not a measured average. Hurricane Helene and Hurricane Milton are separate rows with AAA’s recorded regular prices."
  },
  {
    name: "International Conflict",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "June 13, 2022",
    prices: { regular: 4.64, midgrade: 5.04, premium: 5.34 },
    title: "International conflict",
    text: "AAA reported a Tennessee record regular average of $4.64 ($4.642) on June 13, 2022, with the same reading on June 12, while crude was high after Russia’s invasion of Ukraine. Midgrade and premium are estimates, 40¢ and 70¢ above that regular price."
  },
  {
    name: "Rising Oil Costs",
    mode: "delta",
    basis: "estimate",
    delta: 0.40,
    title: "Rising oil costs",
    text: "Illustrative estimate: 40¢ added to each stored Tennessee grade. Crude oil is a large share of the pump price, so a sustained rise usually shows up statewide. These are not measured prices."
  },
  {
    name: "Holiday Travel",
    mode: "delta",
    basis: "estimate",
    delta: 0.08,
    title: "Holiday travel",
    text: "Illustrative estimate: 8¢ added to each stored grade for a busy travel weekend. Thanksgiving 2026 and Labor Day 2026 have their own rows, with the regular prices AAA reported for those holidays."
  },
  {
    name: "Economic Recession",
    mode: "delta",
    basis: "estimate",
    delta: -0.55,
    title: "Economic recession",
    text: "Illustrative estimate: 55¢ below each stored grade, for a moderate drop in driving. The documented collapse is the April 2020 pandemic average on its own row, not this one."
  },
  {
    name: "Extreme Cold",
    mode: "delta",
    basis: "estimate",
    delta: 0.12,
    title: "Extreme cold",
    text: "Illustrative estimate: 12¢ added to each stored grade. A hard freeze can slow refineries and fuel deliveries. This is not a recorded Tennessee average."
  },
  {
    name: "Oil Production Cuts",
    mode: "delta",
    basis: "estimate",
    delta: 0.28,
    title: "Oil production cuts",
    text: "Illustrative estimate: 28¢ added to each stored grade, as when producers hold crude back and oil prices rise. Not a recorded Tennessee average."
  },
  {
    name: "Oil Oversupply",
    mode: "delta",
    basis: "estimate",
    delta: -0.45,
    title: "Oil oversupply",
    text: "Illustrative estimate: 45¢ below each stored grade when crude is plentiful and gasoline stocks build. Not a recorded Tennessee average."
  },
  {
    name: "Natural Disaster",
    mode: "delta",
    basis: "estimate",
    delta: 0.20,
    title: "Natural disaster",
    text: "Illustrative estimate: 20¢ added to each stored grade for an in-state disruption. A statewide average and a local outage are different things. After Hurricane Helene, AAA’s statewide regular price barely moved."
  },
  {
    name: "Refinery Shutdown",
    mode: "delta",
    basis: "estimate",
    delta: 0.25,
    title: "Refinery shutdown",
    text: "Illustrative estimate: 25¢ added to each stored grade if refining capacity that supplies Tennessee goes offline. Not a recorded average."
  },
  {
    name: "Gas Tax Increase",
    mode: "delta",
    basis: "estimate",
    delta: 0.10,
    title: "Gas tax increase",
    text: "Illustrative estimate: a hypothetical extra 10¢ a gallon on each stored grade. This is not an enacted Tennessee tax change."
  },
  {
    name: "Panic Buying",
    mode: "delta",
    basis: "estimate",
    delta: 0.22,
    title: "Panic buying",
    text: "Illustrative estimate: 22¢ added to each stored grade when drivers top off every tank at once. The documented case is the May 2021 Colonial shutdown, on its own row."
  },
  {
    name: "Global Oil Disruption",
    mode: "absolute",
    basis: "reported",
    dateLabel: "March 24, 2026",
    prices: { regular: 3.65, midgrade: 4.10, premium: 4.53 },
    title: "Global oil disruption",
    text: "The Memphis Commercial Appeal, citing AAA’s tracker, reported Tennessee regular at $3.65 on March 24, 2026, after a rise of about $1.10 during the conflict involving Iran and the Strait of Hormuz. Midgrade and premium add the 45¢ and 88¢ gaps from the November 23 display. Those grades were not in the article."
  },
  {
    name: "Seasonal Change",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "August 24, 2026",
    prices: { regular: 3.65, midgrade: 4.10, premium: 4.53 },
    title: "Seasonal change",
    text: "AAA reported Tennessee regular at $3.65 ($3.649) on August 24, 2026, late in the summer. By November 23 the regular average was $3.26. Midgrade and premium add the November 23 grade gaps and are estimates."
  },
  {
    name: "Thanksgiving Travel",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "November 26, 2026",
    prices: { regular: 3.19, midgrade: 3.64, premium: 4.07 },
    title: "Thanksgiving travel",
    text: "AAA said Tennessee drivers paid $3.19 a gallon for regular on Thanksgiving Day 2026, a record for that holiday and one cent above the 2012 mark. It was still below the November 23 average of $3.26 because prices were falling that month. Midgrade and premium are estimates using the November 23 gaps."
  },
  {
    name: "Labor Day Travel",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "September 7, 2026",
    prices: { regular: 3.81, midgrade: 4.26, premium: 4.69 },
    title: "Labor Day travel",
    text: "AAA said Tennessee drivers paid $3.81 a gallon for regular on Labor Day 2026, the highest Labor Day price it had recorded in the state. The September 8 release tied that to elevated crude and strong travel, including volatility around the Strait of Hormuz. Midgrade and premium are estimates using the November 23 gaps."
  },
  {
    name: "Hurricane Helene",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "September 30, 2024",
    prices: { regular: 2.76, midgrade: 3.16, premium: 3.46 },
    title: "Hurricane Helene",
    text: "Helene’s flooding hit eastern Tennessee in late September 2024. On September 30, AAA reported the statewide regular average at $2.76 ($2.761), unchanged from the week before after a brief move to $2.80. Eastern counties still faced temporary outages, closed roads, and stalled deliveries. Midgrade and premium are estimates, 40¢ and 70¢ above regular."
  },
  {
    name: "Hurricane Milton",
    mode: "absolute",
    basis: "aaa-regular",
    dateLabel: "October 14, 2024",
    prices: { regular: 2.85, midgrade: 3.25, premium: 3.55 },
    title: "Hurricane Milton",
    text: "On October 14, 2024, AAA reported Tennessee regular at $2.85 ($2.854), about 12¢ higher than the week before. Milton struck Florida, not Tennessee. AAA said the storm would not severely cut national gasoline supply and tied the state’s increase partly to higher crude. Midgrade and premium are estimates, 40¢ and 70¢ above regular."
  }
];

const $ = (id) => document.getElementById(id);
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let reference = loadReference();
let scenarioIndex = 0;
let gradeIndex = 0;
let animateNext = false;

function loadReference() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !saved.prices) return cloneReference();
    const prices = normalizePrices(saved.prices);
    if (!prices) return cloneReference();
    return {
      dateLabel: String(saved.dateLabel || "Entered by hand").slice(0, 40),
      prices,
      manual: true
    };
  } catch (error) {
    return cloneReference();
  }
}

function cloneReference() {
  return {
    dateLabel: REFERENCE.dateLabel,
    prices: { ...REFERENCE.prices },
    manual: false
  };
}

function normalizePrices(prices) {
  const next = {};
  for (const grade of GRADES) {
    const value = Number(prices[grade]);
    if (!Number.isFinite(value) || value < 0 || value > 99.99) return null;
    next[grade] = roundCents(value);
  }
  return next;
}

function roundCents(value) {
  return Math.round(value * 100) / 100;
}

function clampPrice(value) {
  return Math.min(99.99, Math.max(0, roundCents(value)));
}

function scenarioPrices(scenario) {
  if (scenario.mode === "reference") return { ...reference.prices };
  if (scenario.mode === "delta") {
    const prices = {};
    for (const grade of GRADES) prices[grade] = clampPrice(reference.prices[grade] + scenario.delta);
    return prices;
  }
  return { ...scenario.prices };
}

function money(value) {
  return "$" + roundCents(value).toFixed(2);
}

function signedMoney(value) {
  const amount = Math.abs(roundCents(value)).toFixed(2);
  return (value >= 0 ? "+" : "−") + "$" + amount;
}

function buildDigits() {
  document.querySelectorAll(".digit").forEach((digit) => {
    digit.dataset.shown = "";
    digit.innerHTML =
      '<div class="half top"><span></span></div>' +
      '<div class="half bottom"><span></span></div>' +
      '<div class="flap flap-top"><span></span></div>' +
      '<div class="flap flap-bottom"><span></span></div>' +
      '<i class="seam"></i>';
  });
}

function paintHalf(half, character) {
  half.querySelector("span").textContent = character;
}

function paintDigit(digit, character) {
  paintHalf(digit.querySelector(".half.top"), character);
  paintHalf(digit.querySelector(".half.bottom"), character);
  digit.querySelectorAll(".flap").forEach((flap) => {
    flap.style.visibility = "hidden";
  });
  digit.dataset.shown = character;
}

function settleFlaps(digit) {
  digit.querySelectorAll(".flap").forEach((flap) => {
    flap.getAnimations().forEach((animation) => animation.cancel());
    flap.style.visibility = "hidden";
  });
}

function updateDigit(digit, character, animate) {
  if (!digit.dataset.shown) {
    digit.dataset.goal = character;
    paintDigit(digit, character);
    return;
  }
  if (digit.dataset.goal === character) return;

  const shown = digit.dataset.shown;
  digit.dataset.goal = character;
  digit._seq = (digit._seq || 0) + 1;
  const seq = digit._seq;
  settleFlaps(digit);
  paintHalf(digit.querySelector(".half.top"), shown);
  paintHalf(digit.querySelector(".half.bottom"), shown);

  if (!animate || prefersReduced || shown === character) {
    digit._busy = false;
    paintDigit(digit, character);
    return;
  }

  digit._busy = true;
  const topFlap = digit.querySelector(".flap-top");
  const bottomFlap = digit.querySelector(".flap-bottom");
  paintHalf(digit.querySelector(".half.top"), character);
  paintHalf(topFlap, shown);
  paintHalf(bottomFlap, character);
  topFlap.style.visibility = "visible";
  bottomFlap.style.visibility = "hidden";

  const first = topFlap.animate(
    [
      { transform: "rotateX(0deg)", boxShadow: "inset 0 0 0 rgba(0,0,0,0)" },
      { transform: "rotateX(-90deg)", boxShadow: "inset 0 -30px 20px rgba(0,0,0,.45)" }
    ],
    { duration: 180, easing: "cubic-bezier(.55, .05, .95, .4)", fill: "forwards" }
  );

  first.onfinish = () => {
    if (digit._seq !== seq) return;
    topFlap.style.visibility = "hidden";
    bottomFlap.style.visibility = "visible";
    const second = bottomFlap.animate(
      [
        { transform: "rotateX(90deg)", boxShadow: "inset 0 30px 20px rgba(0,0,0,.45)" },
        { transform: "rotateX(0deg)", boxShadow: "inset 0 0 0 rgba(0,0,0,0)" }
      ],
      { duration: 220, easing: "cubic-bezier(.15, .65, .25, 1)", fill: "forwards" }
    );
    second.onfinish = () => {
      if (digit._seq !== seq) return;
      bottomFlap.style.visibility = "hidden";
      paintDigit(digit, character);
      digit._busy = false;
    };
  };

  window.setTimeout(() => {
    if (digit._seq !== seq || digit.dataset.shown === character) return;
    settleFlaps(digit);
    paintDigit(digit, character);
    digit._busy = false;
  }, 700);
}

function digitsFor(price) {
  return clampPrice(price).toFixed(2).padStart(5, "0").replace(".", "").split("");
}

function renderBoard(prices, animate) {
  GRADES.forEach((grade, index) => {
    const characters = digitsFor(prices[grade]);
    const digits = document.querySelectorAll('.digits[data-grade="' + grade + '"] .digit');
    digits.forEach((digit, place) => {
      const delay = animate ? place * 45 : 0;
      window.setTimeout(() => updateDigit(digit, characters[place], animate), delay);
    });
  });
}

function sizeType() {
  const sample = document.querySelector(".digit");
  if (!sample) return;
  const height = sample.getBoundingClientRect().height;
  document.querySelectorAll(".digit").forEach((digit) => {
    digit.style.fontSize = Math.max(12, height * 0.9) + "px";
  });
  document.querySelectorAll(".dot").forEach((dot) => {
    dot.style.fontSize = Math.max(10, height * 0.16) + "px";
    dot.style.paddingBottom = Math.max(0, height * 0.055) + "px";
  });
}

function currentCopy(scenario) {
  if (scenario.mode === "reference") {
    if (!reference.manual) return scenario.text;
    return "These Tennessee statewide averages were typed into this page on " + reference.dateLabel + ". They are a manual entry, not a live AAA feed. Regular " + money(reference.prices.regular) + ", midgrade " + money(reference.prices.midgrade) + ", premium " + money(reference.prices.premium) + ".";
  }
  if (scenario.mode === "delta") {
    const from = reference.manual ? "your stored reference (" + reference.dateLabel + ")" : "the stored November 23, 2026 reference";
    return scenario.text + " Applied change: " + signedMoney(scenario.delta) + " per gallon from " + from + ".";
  }
  return scenario.text;
}

function currentDate(scenario) {
  if (scenario.mode === "reference") return reference.dateLabel;
  if (scenario.mode === "delta") return "Estimate, not a recorded average";
  return scenario.dateLabel;
}

function render() {
  const scenario = SCENARIOS[scenarioIndex];
  const prices = scenarioPrices(scenario);
  renderBoard(prices, animateNext);
  animateNext = false;

  document.querySelectorAll("#scenario-list button").forEach((button, index) => {
    const on = index === scenarioIndex;
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#fuel-types button").forEach((button, index) => {
    button.setAttribute("aria-pressed", index === gradeIndex ? "true" : "false");
  });

  const grade = GRADES[gradeIndex];
  const gallons = Number($("tank").value);
  const price = prices[grade];
  $("gallon-readout").textContent = String(gallons);
  $("info-kicker").textContent = scenario.mode === "reference" ? "Latest AAA average" : "Tennessee scenario";
  $("info-title").textContent = scenario.mode === "reference" ? "Tennessee statewide average" : scenario.title;
  $("info-date").textContent = currentDate(scenario);
  $("info-copy").textContent = currentCopy(scenario);
  $("calculation").textContent = money(price) + " × " + gallons + " gallons – " + GRADE_LABELS[grade];
  $("total").textContent = money(price * gallons);
  $("price-live").textContent =
    "Regular " + money(prices.regular) + ", midgrade " + money(prices.midgrade) + ", premium " + money(prices.premium) + ". " +
    GRADE_LABELS[grade] + ", " + gallons + " gallons, total " + money(price * gallons) + ".";
}

function buildScenarios() {
  const list = $("scenario-list");
  SCENARIOS.forEach((scenario, index) => {
    const button = document.createElement("button");
    button.type = "button";
    if (index === 0) button.className = "wide";
    const number = document.createElement("span");
    number.className = "num";
    number.textContent = String(index).padStart(2, "0");
    button.append(number, document.createTextNode(scenario.name));
    button.addEventListener("click", () => {
      if (scenarioIndex === index) return;
      scenarioIndex = index;
      animateNext = true;
      render();
    });
    list.append(button);
  });
}

function buildFuels() {
  const wrap = $("fuel-types");
  GRADES.forEach((grade, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = GRADE_LABELS[grade];
    button.addEventListener("click", () => {
      gradeIndex = index;
      render();
    });
    wrap.append(button);
  });
}

function openEditor() {
  const editor = $("editor");
  editor.hidden = false;
  $("edit-regular").value = reference.prices.regular.toFixed(2);
  $("edit-midgrade").value = reference.prices.midgrade.toFixed(2);
  $("edit-premium").value = reference.prices.premium.toFixed(2);
  $("edit-date").value = reference.manual ? reference.dateLabel : "December 4, 2026";
}

function bindControls() {
  $("tank").addEventListener("input", render);
  $("refresh").addEventListener("click", () => {
    window.open(AAA_URL, "_blank", "noopener");
    openEditor();
  });
  $("editor").addEventListener("submit", (event) => {
    event.preventDefault();
    const prices = normalizePrices({
      regular: $("edit-regular").value,
      midgrade: $("edit-midgrade").value,
      premium: $("edit-premium").value
    });
    const dateLabel = $("edit-date").value.trim();
    if (!prices || !dateLabel) return;
    reference = { dateLabel, prices, manual: true };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reference));
    } catch (error) {
      /* The board still updates if storage is blocked. */
    }
    $("editor").hidden = true;
    if (scenarioIndex !== 0 && SCENARIOS[scenarioIndex].mode !== "delta") scenarioIndex = 0;
    animateNext = true;
    render();
  });
}

buildDigits();
buildScenarios();
buildFuels();
bindControls();
render();
sizeType();
window.addEventListener("resize", sizeType);
if (window.ResizeObserver) {
  const observer = new ResizeObserver(sizeType);
  observer.observe(document.querySelector(".price-rows"));
}
