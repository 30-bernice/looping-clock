const $ = id => document.getElementById(id);
const KEY = "midnight-seen";
const store = {
  get(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } },
  set(v){ try { localStorage.setItem(KEY, JSON.stringify([...v])); } catch {} }
};
const seen = new Set(store.get());
let scene = "start", i = 0, waiting = false, skipping = false, ended = false, timer;

function show(who, line){
  $("name").textContent = who;
  $("text").textContent = line;
  $("text").className = who ? "" : "narration";
  const key = who.toLowerCase();
  const fig = $("f-" + key);
  if (fig) {
    document.querySelectorAll("#figure g").forEach(g => g.style.display = "none");
    fig.style.display = "inline";
    $("figure").style.color = key === "cinderella" ? "#cfe3ff" : "#8f7fb0";
  }
  // the healer is the player, so the last figure stays on screen
  if (!who) $("figure").style.opacity = 0; else if (fig) $("figure").style.opacity = 1;
}

function choose(options){
  waiting = true; $("next").hidden = true;
  options.forEach(([label, target]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.onclick = e => { e.stopPropagation(); $("choices").replaceChildren(); waiting = false; jump(target); };
    $("choices").append(b);
  });
}

function jump(target){ scene = target; i = 0; advance(); }

function advance(){
  clearTimeout(timer);
  if (waiting) return;
  if (ended) { ended = false; return jump("start"); }
  const step = STORY[scene][i];
  const id = scene + ":" + i;
  i++;
  if (Array.isArray(step)) {
    const old = seen.has(id);
    seen.add(id); store.set(seen);
    show(...step);
    $("next").hidden = false; $("next").textContent = "tap to continue";
    if (skipping && old) timer = setTimeout(advance, 70);
    return;
  }
  if (step.bg) $("game").className = step.bg;
  if (step.clock) $("clock").textContent = step.clock;
  if (step.loop) {
    const c = step.loop - 1;
    $("loop").textContent = "Loop " + step.loop + (c ? " · " + c + (c > 1 ? " cracks" : " crack") : "");
  }
  if (step.go) return jump(step.go);
  if (step.choice) return choose(step.choice);
  if (step.end) { ended = true; show("", step.end); $("next").hidden = false; $("next").textContent = "tap to play again"; return; }
  advance();
}

$("skip").onclick = e => {
  e.stopPropagation();
  skipping = !skipping;
  $("skip").setAttribute("aria-pressed", skipping);
  if (skipping) advance(); else clearTimeout(timer);
};
$("game").addEventListener("click", advance);
document.addEventListener("keydown", e => {
  if ((e.key === " " || e.key === "Enter") && e.target.tagName !== "BUTTON") { e.preventDefault(); advance(); }
});
advance();
