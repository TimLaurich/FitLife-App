const FOODS = [
  {id:"f1",  name:"Kuřecí prsa",     cat:"Maso",     kcal:165, p:31,  c:0,   f:3.6},
  {id:"f2",  name:"Hovězí maso",     cat:"Maso",     kcal:217, p:26,  c:0,   f:12},
  {id:"f3",  name:"Vepřová panenka", cat:"Maso",     kcal:143, p:22,  c:0,   f:5.5},
  {id:"f4",  name:"Losos",           cat:"Ryby",     kcal:208, p:20,  c:0,   f:13},
  {id:"f5",  name:"Tuňák v nálevu",  cat:"Ryby",     kcal:116, p:26,  c:0,   f:1},
  {id:"f6",  name:"Treska",          cat:"Ryby",     kcal:82,  p:18,  c:0,   f:0.7},
  {id:"f7",  name:"Vejce",           cat:"Mléčné",   kcal:155, p:13,  c:1,   f:11},
  {id:"f8",  name:"Řecký jogurt",    cat:"Mléčné",   kcal:59,  p:10,  c:3.6, f:0.4},
  {id:"f9",  name:"Cottage cheese",  cat:"Mléčné",   kcal:98,  p:11,  c:3.4, f:4.3},
  {id:"f10", name:"Tvaroh",          cat:"Mléčné",   kcal:72,  p:12,  c:3,   f:0.5},
  {id:"f11", name:"Mléko (2%)",      cat:"Mléčné",   kcal:50,  p:3.4, c:5,   f:2},
  {id:"f12", name:"Ovesné vločky",   cat:"Cereálie", kcal:389, p:17,  c:66,  f:7},
  {id:"f13", name:"Hnědá rýže",      cat:"Cereálie", kcal:216, p:4.5, c:45,  f:1.8},
  {id:"f14", name:"Quinoa",          cat:"Cereálie", kcal:222, p:8,   c:39,  f:3.5},
  {id:"f15", name:"Celozrnný chléb", cat:"Pečivo",   kcal:247, p:9,   c:41,  f:4},
  {id:"f16", name:"Tortilla",        cat:"Pečivo",   kcal:237, p:6,   c:38,  f:7},
  {id:"f17", name:"Banán",           cat:"Ovoce",    kcal:89,  p:1,   c:23,  f:0.3},
  {id:"f18", name:"Jablko",          cat:"Ovoce",    kcal:52,  p:0.3, c:14,  f:0.2},
  {id:"f19", name:"Avokádo",         cat:"Ovoce",    kcal:160, p:2,   c:9,   f:15},
  {id:"f20", name:"Brokolice",       cat:"Zelenina", kcal:34,  p:2.8, c:7,   f:0.4},
  {id:"f21", name:"Špenát",          cat:"Zelenina", kcal:23,  p:2.9, c:3.6, f:0.4},
  {id:"f22", name:"Sladký brambor",  cat:"Zelenina", kcal:86,  p:1.6, c:20,  f:0.1},
  {id:"f23", name:"Mandle",          cat:"Ořechy",   kcal:579, p:21,  c:22,  f:50},
  {id:"f24", name:"Arašídové máslo", cat:"Ořechy",   kcal:588, p:25,  c:20,  f:50},
];

const EXERCISES = [
  {name:"Bench press",        muscle:"Hrudník", sets:"4×8",   tip:"Spouštěj osu na prsa"},
  {name:"Kliky",              muscle:"Hrudník", sets:"3×15",  tip:"Tělo v přímé linii"},
  {name:"Přítahy na hrazdě", muscle:"Záda",    sets:"4×8",   tip:"Lopatky stáhnout dolů"},
  {name:"Mrtvý tah",         muscle:"Záda",    sets:"3×5",   tip:"Záda rovná po celou dobu"},
  {name:"Stahování kladky",  muscle:"Záda",    sets:"3×12",  tip:"Lopatky dolů"},
  {name:"Dřep s činkou",     muscle:"Nohy",    sets:"4×6",   tip:"Kolena nad špičkami"},
  {name:"Leg press",         muscle:"Nohy",    sets:"4×10",  tip:"Plná amplituda pohybu"},
  {name:"Výpady",            muscle:"Nohy",    sets:"3×12",  tip:"Přední koleno 90°"},
  {name:"Vojenský tlak",     muscle:"Ramena",  sets:"3×10",  tip:"Core zpevněné"},
  {name:"Bicepsový zdvih",   muscle:"Paže",    sets:"3×12",  tip:"Lokte u těla"},
  {name:"Tricepsové stlačení",muscle:"Paže",   sets:"3×12",  tip:"Kontrolovaný pohyb"},
  {name:"Plank",             muscle:"Core",    sets:"3×60s", tip:"Boky nenadhazovat"},
  {name:"Russian twist",     muscle:"Core",    sets:"3×20",  tip:"Chodidla nad zemí"},
];

const PLANS = {
  "Pondělí":"Hrudník & Triceps",
  "Úterý":"Záda & Biceps",
  "Středa":"Odpočinek",
  "Čtvrtek":"Nohy",
  "Pátek":"Ramena & Core",
  "Sobota":"Celé tělo",
  "Neděle":"Odpočinek"
};
const REST_DAYS = ["Středa","Neděle"];
const WEEK_ORDER = ["Pondělí","Úterý","Středa","Čtvrtek","Pátek","Sobota","Neděle"];
const DAY_NAMES  = ["Neděle","Pondělí","Úterý","Středa","Čtvrtek","Pátek","Sobota"];

let state = {
  diary: { breakfast:[], lunch:[], dinner:[], snack:[] },
  weights: [],
  completedDays: [],
  goal: 2200
};

let selCat    = "Vše";
let selMuscle = "Vše";

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
}
function todayName() { return DAY_NAMES[new Date().getDay()]; }

function loadState() {
  try {
    const raw = localStorage.getItem("fitlife-state");
    if (raw) {
      const saved = JSON.parse(raw);
      state.diary = saved.date === todayKey()
        ? (saved.diary || { breakfast:[], lunch:[], dinner:[], snack:[] })
        : { breakfast:[], lunch:[], dinner:[], snack:[] };
      state.weights       = saved.weights       || [];
      state.completedDays = saved.completedDays || [];
      state.goal          = saved.goal          || 2200;
    }
  } catch(e) { console.warn("Chyba při načítání dat:", e); }
}

function saveState() {
  try {
    localStorage.setItem("fitlife-state", JSON.stringify({ ...state, date: todayKey() }));
  } catch(e) { console.warn("Chyba při ukládání dat:", e); }
}


let toastTimer = null;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 1800);
}

function switchTab(tab) {
  ["home","diary","food","workout","stats"].forEach(t => {
    document.getElementById("screen-" + t).classList.remove("active");
    document.getElementById("nav-"    + t).classList.remove("active");
  });
  document.getElementById("screen-" + tab).classList.add("active");
  document.getElementById("nav-"    + tab).classList.add("active");

  if (tab === "home")    renderHome();
  if (tab === "diary")   renderDiary();
  if (tab === "stats")   renderStats();
  if (tab === "workout") renderWeekPlan();
}

function calcTotals() {
  const all = [
    ...state.diary.breakfast,
    ...state.diary.lunch,
    ...state.diary.dinner,
    ...state.diary.snack
  ];
  return {
    kcal: Math.round(all.reduce((s,x) => s + x.kcal, 0)),
    p:    Math.round(all.reduce((s,x) => s + x.p,    0)),
    c:    Math.round(all.reduce((s,x) => s + x.c,    0)),
    f:    Math.round(all.reduce((s,x) => s + x.f,    0)),
  };
}

function renderHome() {
  const t    = calcTotals();
  const goal = state.goal;
  const rem  = Math.max(0, goal - t.kcal);
  const pct  = Math.min(100, Math.round(t.kcal / goal * 100));

  document.getElementById("h-kcal").textContent = t.kcal.toLocaleString("cs-CZ");
  document.getElementById("h-goal").textContent = goal.toLocaleString("cs-CZ");
  document.getElementById("h-rem").textContent  = rem.toLocaleString("cs-CZ");
  document.getElementById("h-bar").style.width  = pct + "%";
  document.getElementById("h-prot").textContent = t.p + "g";
  document.getElementById("h-carb").textContent = t.c + "g";
  document.getElementById("h-fat").textContent  = t.f + "g";

  const lastW = state.weights.length ? state.weights[state.weights.length - 1].v : null;
  document.getElementById("h-weight").textContent = lastW ? lastW.toFixed(1) : "–";

  const todayStr  = todayKey();
  const doneCnt   = state.completedDays.filter(d => d.startsWith(todayStr)).length;
  document.getElementById("h-workouts").textContent = doneCnt;
  document.getElementById("h-tw-name").textContent  = PLANS[todayName()] || "–";
}

function renderDiary() {
  const t    = calcTotals();
  const goal = state.goal;
  const pct  = Math.min(100, Math.round(t.kcal / goal * 100));

  document.getElementById("d-summary").textContent = `${t.kcal.toLocaleString("cs-CZ")} z ${goal.toLocaleString("cs-CZ")} kcal`;
  document.getElementById("d-bar").style.width = pct + "%";

  ["breakfast","lunch","dinner","snack"].forEach(meal => {
    const el    = document.getElementById("d-" + meal);
    const items = state.diary[meal];
    if (!items.length) { el.innerHTML = '<div class="empty">Zatím prázdné</div>'; return; }
    el.innerHTML = items.map((item, i) => `
      <div class="ri">
        <div style="flex:1">
          <div class="ri-name">${item.name}</div>
          <div class="ri-sub">${item.g}g · B:${item.p}g S:${item.c}g T:${item.f}g</div>
        </div>
        <span class="ri-val" style="margin-right:8px;">${item.kcal} kcal</span>
        <button class="del-btn" onclick="removeDiaryItem('${meal}',${i})">✕</button>
      </div>`).join("");
  });
}

function removeDiaryItem(meal, idx) {
  state.diary[meal].splice(idx, 1);
  saveState(); renderDiary(); renderHome();
  toast("Odstraněno");
}

function clearDiary() {
  if (!confirm("Opravdu vymazat celý dnešní deník?")) return;
  state.diary = { breakfast:[], lunch:[], dinner:[], snack:[] };
  saveState(); renderDiary(); renderHome();
  toast("Deník vymazán");
}

function openAddFood() {
  document.getElementById("modal-food").classList.remove("hidden");
  document.getElementById("m-q").value = "";
  renderModalList();
  setTimeout(() => document.getElementById("m-q").focus(), 80);
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function renderModalList() {
  const q     = document.getElementById("m-q").value.toLowerCase();
  const foods = FOODS.filter(f => f.name.toLowerCase().includes(q)).slice(0, 8);
  const html  = foods.map(f => `
    <div class="ri" style="cursor:pointer;" onclick="addFoodEntry('${f.id}')">
      <div style="flex:1">
        <div class="ri-name">${f.name}</div>
        <div class="ri-sub">${f.kcal} kcal / 100 g</div>
      </div>
      <button class="btn sm" onclick="event.stopPropagation();addFoodEntry('${f.id}')">+</button>
    </div>`).join("");
  document.getElementById("m-list").innerHTML = html || '<div class="empty">Nenalezeno</div>';
}

function addFoodEntry(fid) {
  const food = FOODS.find(f => f.id === fid);
  if (!food) return;
  const g     = 100;
  const ratio = g / 100;
  const meal  = document.getElementById("m-meal").value;
  state.diary[meal].push({
    name: food.name, g,
    kcal: Math.round(food.kcal * ratio),
    p:    Math.round(food.p    * ratio * 10) / 10,
    c:    Math.round(food.c    * ratio * 10) / 10,
    f:    Math.round(food.f    * ratio * 10) / 10,
  });
  saveState(); renderDiary(); renderHome();
  toast(food.name + " přidáno ✓");
  closeModal("modal-food");
}

function addCustomFood() {
  const name = document.getElementById("m-custom-name").value.trim();
  const kcal = parseFloat(document.getElementById("m-custom-kcal").value) || 0;
  const p    = parseFloat(document.getElementById("m-custom-prot").value) || 0;
  const c    = parseFloat(document.getElementById("m-custom-carb").value) || 0;
  const f    = parseFloat(document.getElementById("m-custom-fat").value)  || 0;
  const g    = parseFloat(document.getElementById("m-custom-g").value)    || 100;

  if (!name || !kcal) { toast("Vyplň název a kalorie"); return; }

  const meal  = document.getElementById("m-meal").value;
  const ratio = g / 100;
  state.diary[meal].push({
    name, g,
    kcal: Math.round(kcal * ratio),
    p:    Math.round(p    * ratio * 10) / 10,
    c:    Math.round(c    * ratio * 10) / 10,
    f:    Math.round(f    * ratio * 10) / 10,
  });
  saveState(); renderDiary(); renderHome();
  toast(name + " přidáno ✓");
  closeModal("modal-food");
  ["m-custom-name","m-custom-kcal","m-custom-prot","m-custom-carb","m-custom-fat","m-custom-g"]
    .forEach(id => document.getElementById(id).value = "");
}

function renderFoodDB() {
  const q     = document.getElementById("food-q").value.toLowerCase();
  let   foods = FOODS;
  if (selCat !== "Vše") foods = foods.filter(f => f.cat === selCat);
  if (q)                foods = foods.filter(f => f.name.toLowerCase().includes(q));

  const html = foods.map(f => `
    <div class="ri">
      <div style="flex:1">
        <div class="ri-name">${f.name}</div>
        <div class="ri-sub">B:${f.p}g · S:${f.c}g · T:${f.f}g · 100 g</div>
      </div>
      <span class="ri-val">${f.kcal} kcal</span>
    </div>`).join("") || '<div class="empty">Nenalezeno</div>';

  document.getElementById("food-db-list").innerHTML =
    `<div class="card" style="padding:8px 12px;">${html}</div>`;
}

function renderFoodCats() {
  const cats = ["Vše","Maso","Ryby","Mléčné","Cereálie","Pečivo","Ovoce","Zelenina","Ořechy"];
  document.getElementById("food-cats").innerHTML = cats.map(cat =>
    `<button class="tag ${cat === selCat ? 'on' : ''}" onclick="setFoodCat('${cat}')">${cat}</button>`
  ).join("");
}

function setFoodCat(cat) {
  selCat = cat;
  renderFoodCats();
  renderFoodDB();
}

function renderWeekPlan() {
  const today    = todayName();
  const todayStr = todayKey();

  document.getElementById("week-plan").innerHTML = WEEK_ORDER.map(day => {
    const isToday = day === today;
    const isRest  = REST_DAYS.includes(day);
    const isDone  = state.completedDays.includes(todayStr + "-" + day);

    let cls = "wday" + (isDone ? " done" : "") + (isToday ? " tod" : "");
    const badge = isToday ? `<span class="pill" style="margin-left:6px;">Dnes</span>` : "";
    const icon  = isRest ? "–" : (isDone ? "✓" : "›");
    const click = isRest ? "" : `onclick="toggleDay('${day}')"`;

    return `<div class="${cls}" ${click}>
      <div>
        <div class="wday-name">${day}${badge}</div>
        <div class="wday-sub">${PLANS[day]}</div>
      </div>
      <span style="font-size:13px;color:${isDone ? 'var(--p2)' : 'var(--t3)'};">${icon}</span>
    </div>`;
  }).join("");
}

function toggleDay(day) {
  const key = todayKey() + "-" + day;
  const idx = state.completedDays.indexOf(key);
  if (idx >= 0) state.completedDays.splice(idx, 1);
  else          state.completedDays.push(key);
  saveState(); renderWeekPlan(); renderHome();
  toast(idx >= 0 ? "Trénink odznačen" : "Trénink splněn ✓");
}

function renderMuscleTags() {
  const muscles = ["Vše","Hrudník","Záda","Nohy","Ramena","Paže","Core"];
  document.getElementById("muscle-tags").innerHTML = muscles.map(m =>
    `<button class="tag ${m === selMuscle ? 'on' : ''}" onclick="setMuscle('${m}')">${m}</button>`
  ).join("");
}

function setMuscle(m) {
  selMuscle = m;
  renderMuscleTags();
  renderExercises();
}

function renderExercises() {
  const ex = selMuscle === "Vše"
    ? EXERCISES
    : EXERCISES.filter(e => e.muscle === selMuscle);

  document.getElementById("exercise-list").innerHTML = ex.map(e => `
    <div class="ex-item">
      <div class="ex-ico">${e.muscle[0]}</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:500;">${e.name}</div>
        <div style="font-size:11px;color:var(--t2);">${e.muscle} · ${e.sets} · ${e.tip}</div>
      </div>
    </div>`).join("");
}

function logWeight() {
  const v = parseFloat(document.getElementById("w-inp").value);
  if (isNaN(v) || v < 30 || v > 300) { toast("Zadej platnou hmotnost"); return; }
  state.weights.push({ date: todayKey(), v });
  if (state.weights.length > 90) state.weights = state.weights.slice(-90);
  saveState(); renderStats(); renderHome();
  document.getElementById("w-inp").value = "";
  toast(`Hmotnost uložena: ${v.toFixed(1)} kg`);
}

function renderStats() {
  const t           = calcTotals();
  const todayStr    = todayKey();
  const allItems    = Object.values(state.diary).flat();
  const doneCnt     = state.completedDays.filter(d => d.startsWith(todayStr)).length;
  const lastW       = state.weights.length ? state.weights[state.weights.length - 1].v : null;

  document.getElementById("st-entries").textContent  = allItems.length;
  document.getElementById("st-avg").textContent      = allItems.length ? t.kcal : "–";
  document.getElementById("st-workouts").textContent = doneCnt;
  document.getElementById("st-weight").textContent   = lastW ? lastW.toFixed(1) : "–";

  renderKcalChart();
  renderWeightChart();
}

function renderKcalChart() {
  const c = document.getElementById("kcal-chart");
  const l = document.getElementById("kcal-chart-lbl");

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
    days.push({ key, lbl: DAY_NAMES[d.getDay()].slice(0,2) });
  }

  const vals = days.map(d => {
    if (d.key === todayKey()) return calcTotals().kcal;
    return 0; 
  });

  const mx = Math.max(...vals, 1);
  c.innerHTML = vals.map((v, i) => {
    const h   = Math.max(4, Math.round((v / mx) * 62));
    const col = v > state.goal ? "#a32d2d" : "var(--p)";
    return `<div class="cb-w">
      <div style="font-size:9px;color:var(--t3);">${v || ""}</div>
      <div class="cb" style="height:${h}px;background:${col};opacity:${v ? 1 : 0.18};"></div>
      <div class="clbl">${days[i].lbl}</div>
    </div>`;
  }).join("");
}

function renderWeightChart() {
  const c    = document.getElementById("weight-chart");
  const data = state.weights.slice(-12);

  if (data.length < 2) {
    c.innerHTML = '<div class="empty" style="font-size:11px;width:100%;">Zatím málo dat – zapiš hmotnost</div>';
    return;
  }
  const vals = data.map(x => x.v);
  const mx   = Math.max(...vals);
  const mn   = Math.min(...vals) - 0.5;

  c.innerHTML = data.map(x => {
    const h = Math.max(8, Math.round(((x.v - mn) / (mx - mn + 0.5)) * 56) + 8);
    return `<div class="cb-w">
      <div style="font-size:9px;color:var(--t3);">${x.v}</div>
      <div class="cb" style="height:${h}px;background:var(--p2);"></div>
      <div class="clbl">${x.date.slice(5)}</div>
    </div>`;
  }).join("");
}

function clearAll() {
  if (!confirm("Opravdu smazat veškerá data?")) return;
  state = { diary:{ breakfast:[], lunch:[], dinner:[], snack:[] }, weights:[], completedDays:[], goal:2200 };
  localStorage.removeItem("fitlife-state");
  renderHome(); renderDiary(); renderStats(); renderWeekPlan();
  toast("Data smazána");
}

function updateTime() {
  const n = new Date();
  const h = n.getHours();
  const m = n.getMinutes() < 10 ? "0" + n.getMinutes() : n.getMinutes();
  document.getElementById("sb-time").textContent = `${h}:${m}`;
}

function setDate() {
  const d = new Date();
  document.getElementById("hdr-date").textContent =
    `${DAY_NAMES[d.getDay()]} ${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`;
}
function init() {
  updateTime();
  setDate();
  setInterval(updateTime, 30000);

  loadState();

  renderHome();
  renderDiary();
  renderFoodCats();
  renderFoodDB();
  renderWeekPlan();
  renderMuscleTags();
  renderExercises();
  renderStats();
}

init();