/* The engine and the rules. The writing is in story.js. */

const $ = id => document.getElementById(id);

/* ---------- rules you can tweak ---------- */
const RULES = {
  firstChance: 5,    // the earliest loop she can be saved
  lastLoop: 20,      // the slipper shatters at the end of this one
  nudgeFrom: 5,      // when the Healer starts reminding you what's missing
  canTell: 4,        // the earliest loop you can tell the party the truth
  before: 300,       // midnights she lived through before you came
  walk: 5, act: 10, actHelped: 5, talk: 5, mistake: 10, hearts: 3,
  dawdle: 3          // looks in one night before she mentions it
};

/* ---------- saving ---------- */
const disk = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem("lc-" + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("lc-" + k, JSON.stringify(v)); } catch { /* storage is off */ } },
  del(k) { try { localStorage.removeItem("lc-" + k); } catch { /* storage is off */ } }
};
const seen = new Set(disk.get("seen", []));
const endings = new Set(disk.get("endings", []));
let sound = disk.get("sound", true);

const fresh = () => ({ loop: 1, time: 0, at: "start", items: {}, told: false, notes: [], got: {}, visited: {}, talked: {}, looks: {}, dawdle: 0, idled: 0, lates: 0, owed: [], believed: false, lost: false });
let S = fresh();
const save = at => { S.at = at; disk.set("save", S); disk.set("seen", [...seen]); };

/* ---------- small helpers ---------- */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const cap = s => s[0].toUpperCase() + s.slice(1);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const spoken = [];

function fill(t) {
  return t.replace(/\{(\w+)\}/g, (m, k, at) => {
    const w = WORDS[S.loop];
    if (k === "n" || k === "words") return at === 0 ? cap(w) : w;
    if (k === "total") return "Three hundred and " + w;
    return m;
  });
}

/* ---------- the picture ---------- */
let bg = "", who = "", look = "", outfit = "gown";

function setBg(name) {
  if (name === bg) return;
  bg = name;
  const d = document.createElement("div");
  d.innerHTML = ART.scenes[name]();
  $("bg").append(d);
  while ($("bg").children.length > 2) $("bg").firstChild.remove();
  aimHands($("clock").textContent);
  hideFigure();
  AUDIO.music(["ballroom", "stairs", "dawn"].includes(name), name === "dawn" ? 0 : S.loop);
  if (name === "black") AUDIO.tick();
}
function showFigure(id, expr) {
  if (id !== who) look = "neutral";
  if (!expr) expr = look;
  const entering = id !== who;
  who = id; look = expr;
  $("figure").innerHTML = `<svg class="${entering ? "enter" : ""}" viewBox="0 -10 400 650">${ART.figures[id](expr, outfit)}</svg>`;
  $("figure").classList.remove("off");
}
function hideFigure() { who = ""; $("figure").classList.add("off"); }

function setClock(t) {
  $("clock").textContent = t;
  $("clock").classList.toggle("late", /^(11:[45]|12)/.test(t));
  aimHands(t);
}
function aimHands(t) {
  const [h, m] = t.split(":").map(Number);
  document.querySelectorAll(".hand-m").forEach(e => e.style.transform = `rotate(${m * 6}deg)`);
  document.querySelectorAll(".hand-h").forEach(e => e.style.transform = `rotate(${(h % 12) * 30 + m / 2}deg)`);
}
const cracks = n => Math.round(n * 20 / RULES.lastLoop);   // spreads the drawn cracks over the whole game
const clockText = () => S.time >= 60 ? "12:00" : "11:" + String(S.time).padStart(2, "0");
function hud() {
  setClock(clockText());
  $("loop").textContent = "Loop " + S.loop;
  $("slip").innerHTML = S.loop > 1 ? ART.slipper(cracks(S.loop - 1)) : "";
}
function shake() {
  if (calm) return;
  $("game").classList.remove("shake"); void $("game").offsetWidth; $("game").classList.add("shake");
}

/* ---------- text, taps and choices ---------- */
let skipping = false, tap = null;

function onTap() {
  if (!$("panel").hidden) return;
  if (tap) { const t = tap; tap = null; t(); }
}
const waitTap = () => new Promise(r => { tap = r; });

async function say(speaker, line, key) {
  line = fill(line);
  const old = seen.has(key);
  seen.add(key);
  spoken.push([speaker, line]); if (spoken.length > 120) spoken.shift();
  $("name").textContent = speaker;
  $("text").className = speaker ? "" : "narration";
  $("choices").replaceChildren();
  if (skipping && old) { $("text").textContent = line; $("next").hidden = true; await sleep(28); return; }
  if (skipping && !old) setSkip(false);

  // typewriter: the full line is laid out from the start, so nothing jumps
  $("next").hidden = true;
  const shown = document.createElement("span"), rest = document.createElement("span");
  rest.style.opacity = 0;
  $("text").replaceChildren(shown, rest);
  let done = calm;
  tap = () => { done = true; };
  for (let i = 0; i < line.length && !done; i += 2) {
    shown.textContent = line.slice(0, i); rest.textContent = line.slice(i);
    await sleep(22);
  }
  tap = null;
  $("text").textContent = line;
  $("next").hidden = false;
  if (skipping && old) return;
  await waitTap();
}

function choose(options) {
  $("next").hidden = true; tap = null;
  return new Promise(res => {
    $("choices").replaceChildren(...options.map(o => {
      const b = document.createElement("button");
      b.type = "button"; b.disabled = !!o.off; b.dataset.v = o.value;
      const s = document.createElement("span"); s.textContent = o.label; b.append(s);
      if (o.cost) { const c = document.createElement("small"); c.textContent = o.cost; b.append(c); }
      b.onclick = e => { e.stopPropagation(); $("choices").replaceChildren(); res(o.value); };
      return b;
    }));
    $("box").scrollTop = 0;
  });
}
function prompt(speaker, line) {
  $("name").textContent = speaker; $("text").className = speaker ? "" : "narration"; $("text").textContent = line;
}
function setSkip(v) { skipping = v; $("skip").setAttribute("aria-pressed", v); }

/* ---------- the script reader ---------- */
const CAST = ["Cinderella", "Tank", "Mage", "Leader", "Healer", "Prince"];
const SPEECH = new RegExp(`^(${CAST.join("|")})(?: \\[(\\w+)\\])?: (.*)$`);

async function play(id) {
  const lines = STORY[id].split("\n").map(l => l.trim()).filter(Boolean);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l[0] === "@") { await command(l.slice(1)); continue; }
    if (l.startsWith("* ")) {
      const opts = [];
      while (i < lines.length && lines[i].startsWith("* ")) {
        const [label, value] = lines[i].slice(2).split(" => ");
        opts.push({ label, value }); i++;
      }
      i--;
      const v = await choose(opts);
      if (v[0] === "=") return v.slice(1);
      if (v !== ".") await play(v);
      continue;
    }
    const m = l.match(SPEECH);
    if (m) {
      if (m[1] !== "Healer") showFigure(m[1].toLowerCase(), m[2]);
      await say(m[1], m[3], id + i);
    } else await say("", l, id + i);
  }
}

async function command(c) {
  const [name, arg] = c.split(" ");
  if (name === "bg") setBg(arg);
  else if (name === "clock") setClock(arg);
  else if (name === "hide") hideFigure();
  else if (name === "outfit") { outfit = arg; if (who === "cinderella") showFigure("cinderella", look); }
  else if (name === "shake") shake();
  else if (name === "bell") { AUDIO.bell(); shake(); }
  else if (name === "glass" || name === "chime") AUDIO[name]();
  else if (name === "note") note(arg);
}

function note(key) { if (!S.notes.includes(key)) S.notes.push(key); }

/* ---------- one night ---------- */
const PLACES = {
  kitchen:  { label: "The kitchen",  first: "kitchen1", again: "kitchen2", look: "kitchenLook", pick: "kitchenPick", right: "soot",  good: "kitchenRight", bad: "kitchenWrong", told: "kitchenTold", item: "letter",  short: "the letter",  verb: "Search under the hearthstones" },
  garden:   { label: "The garden",   first: "garden1",  again: "garden2",  look: "gardenLook",  pick: "gardenPick",  right: "kneel", good: "gardenRight",  bad: "gardenWrong",  told: "gardenTold",  item: "ribbon",  short: "the ribbon",  verb: "Try to reach the ribbon" },
  ballroom: { label: "The dance floor", first: "ball1", again: "ball2",    look: "ballLook",    pick: "ballPick",    right: "ashes", good: "ballRight",    bad: "ballWrong",    told: "ballTold",    item: "slipper", short: "the slipper", verb: "Answer the Prince" }
};
const has = i => !!S.items[i];
const hasAll = () => has("ribbon") && has("letter") && has("slipper");
function spend(min) { S.time = Math.min(60, S.time + min); hud(); }

async function night() {
  outfit = "gown";
  if (S.at !== "hub") {
    save("start"); hud();
    $("box").hidden = false; $("hud").hidden = false;
    await play("intro" + S.loop);
    if (S.lost) { S.lost = false; await play("again"); }
    if (S.loop >= RULES.nudgeFrom) await nudge();
  }
  $("box").hidden = false; $("hud").hidden = false; hud();

  let went = false;
  while (S.time < 60 && !went) {
    save("hub"); setBg("ballroom"); hideFigure();
    const left = 60 - S.time;
    prompt("", left <= 10 ? `${left} minutes left. Don't be late for her.` : "Where do you go?");
    const v = await choose([
      ...Object.entries(PLACES).map(([k, p]) => ({
        label: S.got[p.item] && !has(p.item) ? p.label + ": get " + p.short : p.label, value: k, off: has(p.item),
        cost: has(p.item) ? "found" : RULES.walk + (S.got[p.item] ? (S.told ? RULES.actHelped : RULES.act) : 0) + " min"
      })),
      { label: "Talk to the party", value: "party", cost: RULES.talk + " min" },
      { label: hasAll() ? "Take all three to her" : S.loop === 1 ? "Wait for midnight" : "Go and sit with her", value: "her" }
    ]);
    if (v === "her") went = true;
    else if (v === "party") await party();
    else if (S.got[PLACES[v].item]) await fetchItem(v);
    else await place(v);
  }
  return midnight(went);
}

async function nudge() {
  const item = ["letter", "ribbon", "slipper"].find(i => !S.got[i]);
  const mate = ["tank", "mage", "leader"].find(m => !S.notes.includes(m));
  if (item) await play("nudge" + cap(item));
  if (!S.believed) await play("nudge" + (mate ? cap(mate) : "Tell"));
  else if (!item) await play("nudgeReady");
}

// once you know the trick, one tap is enough
async function fetchItem(k) {
  const p = PLACES[k];
  spend(RULES.walk + (S.told ? RULES.actHelped : RULES.act));
  await play("known");
  AUDIO.chime();
  S.items[p.item] = true;
  await say("", `You have: ${ITEMS[p.item].name}.`, "have" + p.item);
}

async function place(k) {
  const p = PLACES[k];
  spend(RULES.walk);
  await play(S.visited[k] ? p.again : p.first);
  S.visited[k] = true;
  while (S.time < 60) {
    const act = S.told ? RULES.actHelped : RULES.act;
    prompt("", S.told ? "The others are right behind you." : "What do you do?");
    const v = await choose([
      { label: p.verb, value: "try", cost: act + " min" },
      { label: ["Look around", "Keep looking", "Look closer"][S.looks[k] || 0] || "Look again", value: "look", cost: RULES.talk + " min" },
      { label: "Leave", value: "leave" }
    ]);
    if (v === "leave") return;
    if (v === "look") {
      const n = S.looks[k] = Math.min(4, (S.looks[k] || 0) + 1);
      S.dawdle++;
      spend(RULES.talk); await play(p.look + (n > 1 ? n : ""));
      if (S.time >= 60) await play("lookLate");
      continue;
    }
    if (S.told) await play(p.told);
    const right = (await play(p.pick)) === p.right;
    if (right) {
      spend(act); await play(p.good);
      S.items[p.item] = true; S.got[p.item] = true;
      await say("", `You have: ${ITEMS[p.item].name}.`, "have" + p.item);
      return;
    }
    spend(RULES.mistake); await play(p.bad);
  }
}

async function party() {
  setBg("ballroom");
  prompt("", S.told ? "They know. They're with you." : "Who do you talk to?");
  const v = await choose([
    ...["tank", "mage", "leader"].map(id => ({ label: cap(id), value: id, cost: RULES.talk + " min" })),
    ...(S.loop >= RULES.canTell && !S.told ? [{ label: "Tell them everything", value: "tell", cost: RULES.talk + " min" }] : []),
    { label: "Never mind", value: "no" }
  ]);
  if (v === "no") return;
  spend(RULES.talk);
  if (v === "tell") return tell();
  const n = Math.min(3, (S.talked[v] || 0) + 1);
  S.talked[v] = n;
  await play(v + n);
  if (n === 3) S.talked[v] = 1;       // after the third talk, go back to the second
}

async function tell() {
  await play("tellStart");
  if (S.believed) {
    prompt("Healer", "I can prove it.");
    const v = await choose([{ label: "Say the three things that worked before", value: "yes" }, { label: "Never mind", value: "no" }]);
    if (v === "yes") { S.told = true; return play("tellYesShort"); }
    return play("tellNo");
  }
  for (const q of ["tellTank", "tellMage", "tellLeader"]) {
    if (await play(q) !== "yes") { spend(RULES.mistake - RULES.talk); return play("tellNo"); }
  }
  S.told = S.believed = true;
  await play("tellYes");
}

/* ---------- midnight ---------- */
async function midnight(went) {
  const ready = went && hasAll(), n = S.loop, last = n === RULES.lastLoop;
  if (hasAll() && !went) await play("late");
  // she notices when you waste a night looking around
  else if (went && !ready && !last && n !== 18 && S.dawdle >= RULES.dawdle) {
    if (n === 1) await play("idleFirst");
    else if (S.idled < 3) { S.idled++; await play("idle" + S.idled); }
  }

  if (ready && n >= RULES.firstChance) {
    const r = await finale();
    if (r === "good") return "good";
    if (r === "near") await ending("near");
    S.lost = r === "near";
  } else if (last) {
    /* nothing left but the final ending, below */
  } else if (ready && n === 1) {
    await play("nearFirst"); await ending("near"); S.lost = true;
  } else if (ready) {
    if (n !== 3) await playUntilBell("mid" + n);
    await play(n === RULES.firstChance - 1 ? "nearAlmost" : "nearEarly"); await ending("near"); S.lost = true;
  } else {
    // loops 1 and 3 always happen, because the story needs them
    if (n === 1) await play("mid1");
    else if (n === 3) {
      if (went) { await play("mid3"); await battle(3, true); } else await play("mid3late");
      await play("mid3after");
    }
    else {
      if (n === 2 || n === 4) S.owed.push(n);      // talks too important to miss
      if (went) await play("mid" + (S.owed.shift() || n));
      else await play(S.lates ? "tooLateAgain" : "tooLate");
    }
    if (!went) { S.lates++; await ending("late"); }   // running out of time is a bad ending
  }
  if (last) { await play("badEnd"); return "bad"; }
  return "again";
}

// plays a midnight scene but stops before the reset, so she can see what you brought
async function playUntilBell(id) {
  STORY[id + "~"] = STORY[id].split("@bg shatter")[0];
  await play(id + "~");
}

async function battle(rounds, lesson) {
  setBg("shatter");
  let hearts = RULES.hearts, order = [...BATTLE.threats].sort(() => Math.random() - .5);
  while (order.length < rounds) order.push(BATTLE.threats[Math.floor(Math.random() * 4)]);
  order = order.slice(0, rounds);
  showFigure("cinderella", "broken");
  for (const [i, t] of order.entries()) {
    prompt("♥".repeat(hearts) + "♡".repeat(RULES.hearts - hearts), t.text);
    const v = await choose(BATTLE.actions.map(a => ({ label: a.label, value: a.id })));
    if (v === t.answer) { if (v === "healer") AUDIO.chime(); else AUDIO.glass(); await say("", t.win, "win" + v); }
    else { hearts--; shake(); AUDIO.glass(); await say("", BATTLE.miss, "miss"); }
    if (hearts <= 0 && !lesson) return false;
    hearts = Math.max(hearts, 1);
    if (who !== "cinderella") showFigure("cinderella", "broken");
  }
  return true;
}

async function finale() {
  if (!S.told) { await play("nearAlone"); return "near"; }
  await play("fin1");
  if (!await battle(4)) { await play("nearBattle"); return "lost"; }
  await play("finAsh");

  const left = ["slipper", "letter", "ribbon"], right = ["ribbon", "letter", "slipper"];
  const scenes = { ribbon: "giveRibbon", letter: "giveLetter", slipper: "giveSlipper" };
  let answer;
  for (const want of right) {
    const v = await choose(left.map(k => ({ label: ITEMS[k].name, value: k })));
    if (v !== want) { await play("nearOrder"); return "near"; }
    left.splice(left.indexOf(v), 1);
    answer = await play(scenes[v]);
  }
  if (answer !== "good" || await play("finWish") !== "good") { await play("nearWords"); return "near"; }
  await play("finStrokes");
  await sleep(calm || skipping ? 200 : 1600);
  await play("finOne");
  await play("finDawn");
  return "good";
}

/* ---------- between nights ---------- */
async function ending(kind) {
  endings.add(kind === "late" ? "bad" : kind); disk.set("endings", [...endings]); disk.set("seen", [...seen]);
  setSkip(false);
  const e = ENDINGS[kind], c = $("card");
  c.innerHTML = `<small>${e.kind}</small><h2>${e.name}</h2><p>${e.line}</p><button type="button">${kind === "near" || kind === "late" ? "Go back" : "Back to the title"}</button>`;
  c.hidden = false;
  await new Promise(r => c.querySelector("button").onclick = ev => { ev.stopPropagation(); r(); });
  c.hidden = true;
}

async function rewind() {
  S.loop++; S.time = 0; S.items = {}; S.told = false; S.dawdle = 0;
  save("start");
  $("box").hidden = true; $("hud").hidden = true; $("reset").hidden = false;
  $("resetSlip").innerHTML = ART.slipper(cracks(S.loop - 2));
  $("resetText").textContent = "Loop " + (S.loop - 1);
  AUDIO.music(false);
  await sleep(skipping ? 200 : 800);
  AUDIO.glass();
  $("resetSlip").innerHTML = ART.slipper(cracks(S.loop - 1));
  $("resetText").textContent = "Loop " + S.loop;
  await sleep(skipping ? 300 : 1300);
  $("reset").hidden = true;
}

async function run() {
  $("title").hidden = true;
  AUDIO.start(); AUDIO.toggle(sound);
  for (;;) {
    const r = await night();
    if (r === "again") { await rewind(); continue; }
    disk.del("save");
    $("box").hidden = true; $("hud").hidden = true; hideFigure();
    await ending(r);
    location.reload();
    return;
  }
}

/* ---------- title and menu ---------- */
function title() {
  setBg("stairs"); setClock("11:59");
  const old = disk.get("save", null), box = $("titleBtns");
  const btn = (label, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.onclick = e => { e.stopPropagation(); fn(b); }; box.append(b); };
  if (old) btn(`Continue: loop ${Math.min(old.loop, RULES.lastLoop)}`, () => { S = { ...fresh(), ...old }; S.loop = Math.min(S.loop, RULES.lastLoop); bg = ""; run(); });
  let sure = !old;
  btn("New game", b => {
    if (!sure) { sure = true; b.textContent = "Erase loop " + old.loop + " and start over?"; return; }
    S = fresh(); bg = ""; run();
  });
  $("endings").innerHTML = ["bad", "near", "good"].map(k => endings.has(k) ? `<div class="got">${ENDINGS[k].name}</div>` : `<div>${ENDINGS[k].kind}<br>not found</div>`).join("");
}

function menu() {
  const p = $("panel");
  const items = Object.keys(ITEMS).filter(has).map(k => `<li><b>${ITEMS[k].name}.</b> ${ITEMS[k].hint}</li>`).join("");
  const notes = S.notes.map(k => `<li>${NOTES[k]}</li>`).join("");
  const log = spoken.slice(-40).map(([w, l]) => `<li>${w ? `<b>${w}:</b> ` : ""}${l}</li>`).join("");
  p.innerHTML = `<div><div class="row"><button data-a="close">Back to the game</button><button data-a="sound" aria-pressed="${sound}">Sound: ${sound ? "on" : "off"}</button><button data-a="title">Save and quit</button></div>
    <h2>Carrying tonight</h2>${items ? `<ul>${items}</ul>` : `<p class="empty">Nothing yet. Whatever you find goes back at midnight.</p>`}
    <h2>What I remember</h2>${notes ? `<ul>${notes}</ul>` : `<p class="empty">Nothing yet.</p>`}
    <h2>Recent lines</h2><ul>${log}</ul></div>`;
  p.hidden = false; p.scrollTop = 0;
  p.onclick = e => {
    e.stopPropagation();
    const a = e.target.dataset.a;
    if (a === "close") p.hidden = true;
    if (a === "sound") { sound = !sound; disk.set("sound", sound); AUDIO.toggle(sound); e.target.textContent = "Sound: " + (sound ? "on" : "off"); e.target.setAttribute("aria-pressed", sound); }
    if (a === "title") location.reload();
  };
  p.querySelector("button").focus();
}

$("defs").innerHTML = ART.defs;
$("game").addEventListener("click", onTap);
$("skip").onclick = e => { e.stopPropagation(); setSkip(!skipping); if (skipping) onTap(); };
$("menuBtn").onclick = e => { e.stopPropagation(); setSkip(false); menu(); };
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { $("panel").hidden ? $("hud").hidden || menu() : $("panel").hidden = true; return; }
  if ((e.key === " " || e.key === "Enter") && e.target.tagName !== "BUTTON") { e.preventDefault(); onTap(); }
});
document.addEventListener("visibilitychange", () => AUDIO.hush(document.hidden));
title();
