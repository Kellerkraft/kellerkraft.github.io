/**
 * Hinterlegter 30-Minuten-Plan: Workout A, B, C.
 * Extras und Langhantel-Tag gehören zum selben Plan.
 */

export const ABC_LAST_DAY_KEY = "kg_abc_last_day_v1";

export const ABC_WARMUP_SUGGESTION =
  "Vorschlag: 5 Minuten locker aufwärmen, danach bei der ersten Übung ein leichter Aufwärmsatz.";

const slot = (id, block, sets, minReps, maxReps, name, note = "") => ({
  id,
  block,
  sets,
  minReps,
  maxReps,
  name,
  note
});

export const ABC_SESSIONS = Object.freeze({
  A: {
    id: "A",
    title: "Workout A",
    subtitle: "Beine, Brust, Rücken",
    durationMin: 30,
    exercises: [
      slot("jammersquat", "1a", 3, 8, 12, "Belt Squat (Jammerarm unten)", "Jammerarm unten"),
      slot("inclinebench", "1b", 3, 8, 12, "Kurzhantel-Schrägbankdrücken"),
      slot("latpulldown", "2a", 3, 8, 12, "Latzug"),
      slot("hyperext", "2b", 3, 10, 15, "Back Extensions mit Scheibe", "Scheibe vor der Brust halten"),
      slot("seitheben", "Abschluss", 3, 12, 20, "Seitheben")
    ]
  },
  B: {
    id: "B",
    title: "Workout B",
    subtitle: "Brust, Beine, Rücken, Schultern",
    durationMin: 30,
    exercises: [
      slot("khbankdruecken", "1a", 3, 8, 12, "Kurzhantel-Bankdrücken flach", "Bank flach"),
      slot("khrdl", "1b", 3, 8, 12, "Kurzhantel-RDL"),
      slot("cablerow", "2a", 3, 8, 12, "Kabelrudern sitzend"),
      slot("schulterdruecken", "2b", 3, 8, 12, "Kurzhantel-Schulterdrücken stehend"),
      slot("declinesitup", "Abschluss", 3, 10, 20, "Decline-Sit-ups", "Ab & Back Trainer")
    ]
  },
  C: {
    id: "C",
    title: "Workout C",
    subtitle: "Klimmzüge, Ausfallschritte, Core-Kraft",
    durationMin: 30,
    exercises: [
      slot("pullup", "1a", 3, 5, 10, "Klimmzüge", "Bei Bedarf mit Band"),
      slot("reverselunge", "1b", 3, 8, 12, "Rückwärts-Ausfallschritte mit Kurzhanteln", "8–12 je Bein"),
      slot("nordic", "2a", 3, 5, 8, "Assisted Nordic Curls", "Knie gepolstert, bei Bedarf assistieren"),
      slot("liegestuetze", "2b", 3, 8, 20, "Liegestütze"),
      slot("khcurl", "Abschluss", 2, 10, 15, "Kurzhantel-Curls"),
      slot("trizepsoverhead", "Abschluss", 2, 10, 15, "Trizeps Overhead am Kabel")
    ]
  },
  L: {
    id: "L",
    title: "Langhantel-Tag",
    subtitle: "ca. 50 Min. · statt A oder B",
    durationMin: 50,
    exercises: [
      slot("benchpress", "1", 4, 5, 8, "Langhantel-Bankdrücken", "Nur richtig eingestellt, Spotterarme unten. Jammerarm vorher hochsetzen."),
      slot("jammerschulter", "2", 3, 8, 12, "Jammerarm-Schulterdrücken", "3 Runden mit Latzug"),
      slot("latpulldown", "2", 3, 8, 12, "Latzug", "Alternativ Rudern")
    ]
  }
});

export const ABC_EXTRAS = Object.freeze([
  {
    id: "arme",
    title: "Arme",
    time: "8 Min.",
    detail: "SZ-Curls am Kabel + Trizepsdrücken, 3 Runden",
    exercises: [
      slot("szcurl", "Extra", 3, 10, 15, "SZ-Curls am Kabel"),
      slot("pushdown", "Extra", 3, 10, 15, "Trizepsdrücken")
    ]
  },
  {
    id: "schulter",
    title: "Hintere Schulter",
    time: "6 Min.",
    detail: "Facepulls liegend, 3 × 12–20",
    exercises: [
      slot("facepull", "Extra", 3, 12, 20, "Facepulls liegend")
    ]
  },
  {
    id: "beine",
    title: "Beine",
    time: "12 Min.",
    detail: "Knee Extensions + Kabel-Beinbeuger stehend, 3 Runden",
    exercises: [
      slot("legextensioncable", "Extra", 3, 10, 15, "Knee Extensions"),
      slot("legcurlcable", "Extra", 3, 10, 15, "Kabel-Beinbeuger stehend")
    ]
  },
  {
    id: "rumpf",
    title: "Rumpf",
    time: "8 Min.",
    detail: "Pallof Press + Seitstütz, 3 Runden",
    exercises: [
      slot("pallof", "Extra", 3, 10, 15, "Pallof Press"),
      slot("seitstuetz", "Extra", 3, 20, 40, "Seitstütz", "Sekunden statt Wiederholungen")
    ]
  }
]);

export const ABC_DAY_ORDER = Object.freeze(["A", "B", "C"]);

export function nextAbcDay(lastDay) {
  const idx = ABC_DAY_ORDER.indexOf(lastDay);
  if (idx < 0) return "A";
  return ABC_DAY_ORDER[(idx + 1) % ABC_DAY_ORDER.length];
}

export function readLastAbcDay() {
  try {
    const day = localStorage.getItem(ABC_LAST_DAY_KEY);
    return ABC_DAY_ORDER.includes(day) ? day : null;
  } catch {
    return null;
  }
}

export function writeLastAbcDay(day) {
  if (!ABC_DAY_ORDER.includes(day)) return;
  try {
    localStorage.setItem(ABC_LAST_DAY_KEY, day);
  } catch {
    /* ignore */
  }
}

export function getAbcSession(day) {
  return ABC_SESSIONS[day] || null;
}

export function planSlotsToQueue(slots, findExercise) {
  return (slots || []).map((item) => {
    const base = findExercise(item.id);
    if (!base) return null;
    return {
      ...base,
      name: item.name || base.name,
      defMin: item.minReps,
      defMax: item.maxReps,
      planBlock: item.block,
      planTargetSets: item.sets,
      planNote: item.note || "",
      planMinReps: item.minReps,
      planMaxReps: item.maxReps
    };
  }).filter(Boolean);
}
