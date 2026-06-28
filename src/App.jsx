import React, { useState, useEffect } from "react";

// ---------------------------------------------
// SOS Analyse™ — Return to Yourself
// Tiefes 13-Fragen-Quiz mit persönlicher Claude-Auswertung
// ---------------------------------------------

const QUESTIONS = [
  {
    id: "q1",
    section: "FANGEN WIR AN",
    title: "Welche Aussage beschreibt dich im Moment am besten?",
    helper: "Wähl, was am meisten zutrifft — wird gleich konkreter.",
    type: "choice",
    options: [
      "Ich funktioniere, aber ich fühle mich leer dabei",
      "Ich bin körperlich am Limit, mein Körper macht nicht mehr mit",
      "Ich weiß, dass ich was ändern muss, aber komme nicht los",
      "Ich bin schon dran, brauche aber den nächsten klaren Schritt",
    ],
  },
  {
    id: "q2",
    section: "DEIN ALLTAG GERADE",
    title: "Wie würdest du deine Energie an einem normalen Tag beschreiben?",
    helper: "Ehrlich, nicht wie sie sein sollte.",
    type: "choice",
    options: [
      "Ich bin morgens schon erschöpft",
      "Ich halte tagsüber durch, abends bin ich leer",
      "Ich funktioniere gut, aber spüre mich selbst kaum",
      "Es geht mir eigentlich ganz gut, ich will einfach mehr",
    ],
  },
  {
    id: "q3",
    section: "WAS DU SCHON WEISST",
    title: "Wenn du ehrlich bist — weißt du eigentlich schon, was sich ändern müsste?",
    helper: "Letzte leichte Frage, dann wird's konkret.",
    type: "choice",
    options: [
      "Ja, ich weiß es genau, schaffe es aber nicht umzusetzen",
      "Ich habe eine Ahnung, aber keine Klarheit",
      "Nein, ich weiß nur, dass etwas nicht stimmt",
      "Ich dachte, ich wüsste es — aber bin nicht mehr sicher",
    ],
  },
  {
    id: "q4",
    section: "OHNE UMWEGE",
    title: "Wann hast du dich das letzte Mal im Spiegel angeschaut und nicht weggeschaut?",
    helper: "Kein „ich finde mich okay“. Der echte Moment — wann war das wirklich?",
    type: "text",
  },
  {
    id: "q5",
    section: "WAS DU TRÄGST",
    title: "Wofür sorgst du jeden einzelnen Tag, ohne dass es jemand sieht oder dir dafür dankt?",
    helper: "Sei konkret. Nicht „für alle“ — was genau trägst du, das niemand bemerkt?",
    type: "text",
  },
  {
    id: "q6",
    section: "DER KÖRPER LÜGT NICHT",
    title: "Was macht dein Körper gerade, das du seit Wochen oder Monaten ignorierst?",
    helper: "Schmerz, Verspannung, Schlaflosigkeit, Gewicht, Erschöpfung — was genau, und seit wann genau?",
    type: "text",
  },
  {
    id: "q7",
    section: "DER LETZTE EHRLICHE MOMENT",
    title: "Wann hast du dich das letzte Mal wirklich bei dir selbst gefühlt — nicht funktionierend, sondern bei dir?",
    helper: "Wenn dir nichts einfällt, dann schreib auch das. Auch das ist eine Antwort.",
    type: "text",
  },
  {
    id: "q8",
    section: "WAS NICHT GEHALTEN HAT",
    title: "Was hast du schon konkret versucht, um das zu ändern — und an welchem genauen Punkt ist es wieder eingeschlafen?",
    helper: "Nenn das letzte konkrete Programm, Buch, den Vorsatz. Und den Tag, an dem du aufgehört hast.",
    type: "text",
  },
  {
    id: "q9",
    section: "WAS DU NICHT MEHR ERTRÄGST",
    title: "Welchen Ratschlag oder welche Methode willst du nie wieder hören, weil sie dich nur müde macht?",
    helper: "Sag es klar, ohne Höflichkeit. „Noch eine Diät“, „noch ein Selbsthilfebuch“ — was genau?",
    type: "text",
  },
  {
    id: "q10",
    section: "DIE EHRLICHE RECHNUNG",
    title: "Wie viel Zeit hattest du DIESE Woche, in der du wirklich nur für dich da warst — null Pflicht, null Funktion für andere?",
    helper: "Rechne wirklich nach, bevor du antwortest. Nicht wie es sein sollte.",
    type: "choice",
    options: [
      "Praktisch keine — ich kann mich nicht erinnern",
      "Unter 2 Stunden",
      "2–5 Stunden",
      "Mehr als 5 Stunden",
    ],
  },
  {
    id: "q11",
    section: "WAS ZUSAMMENBRECHEN WÜRDE",
    title: "Was würde konkret zusammenbrechen, wenn du eine Woche komplett ausfällst — und was sagt dir das über deine Rolle?",
    helper: "Nenn die Person oder das System, nicht nur „alles“.",
    type: "text",
  },
  {
    id: "q12",
    section: "DIE LEERE STELLE",
    title: "Wann hast du das letzte Mal etwas getan, das ausschließlich dir gedient hat — niemand anderem?",
    helper: "Wenn du lange nachdenken musst, ist das selbst schon die Antwort.",
    type: "text",
  },
  {
    id: "q13",
    section: "DIE STIMME IM KOPF",
    title: "Welcher Satz sagt dir im Kopf, warum du es eh nicht schaffst — wortwörtlich, so wie er wirklich klingt?",
    helper: "Nicht umschreiben. Schreib den Satz genau so auf, wie ihn deine innere Stimme sagt.",
    type: "text",
  },
  {
    id: "q14",
    section: "DER KONKRETE MOMENT",
    title: "Wann genau hast du das letzte Mal versucht, etwas an deiner Situation zu ändern — und woran ist es exakt gescheitert?",
    helper: "Datum oder Zeitraum, der Auslöser, was du getan hast, und der genaue Moment, an dem es zusammenbrach.",
    type: "text",
  },
  {
    id: "q15",
    section: "KÖRPER ODER KOPF",
    title: "Auf einer Skala von 1 (rein körperlich erschöpft) bis 10 (rein im Kopf/Gefühl blockiert) — wo stehst du gerade? Und was genau lässt dich diese Zahl wählen, nicht eine niedrigere oder höhere?",
    helper: "Die Begründung zählt mehr als die Zahl. Sei so präzise wie möglich.",
    type: "text",
  },
  {
    id: "q16",
    section: "DER EHRLICHE TEST",
    title: "Wenn dein Körper sich allein durch Ruhe und Berührung erholen würde, ohne dass du an Gedanken oder Mustern arbeitest — würde sich dein Gewicht/deine Energie von selbst regulieren? Oder weißt du tief drinnen, dass da noch etwas anderes blockiert, das mit Entspannung allein nicht weggeht?",
    helper: "Das ist die Frage, vor der die meisten ausweichen. Beide Antworten sind in Ordnung — nur die Wahrheit zählt.",
    type: "text",
  },
  {
    id: "q17",
    section: "ERREICHBARKEIT",
    title: "Könntest und würdest du tatsächlich für eine Behandlung nach Bern reisen — oder ist das eine Ausrede, bevor du sie überhaupt geprüft hast?",
    helper: "Ehrlich, nicht wie es im Idealfall wäre.",
    type: "choice",
    options: [
      "Ja, ich kann/will nach Bern kommen (auch mehrmals)",
      "Ich könnte gelegentlich, aber nicht regelmäßig",
      "Nein, ich brauche etwas komplett Online/von zuhause",
      "Ich weiß es nicht, weil ich es nie ernsthaft geprüft habe",
    ],
  },
  {
    id: "q18",
    section: "WAS ES DIR WERT IST",
    title: "Was hat dich bisher davon abgehalten, wirklich in dich selbst zu investieren — und was wäre es dir wert, wenn du in einem Jahr wieder ganz bei dir wärst?",
    helper: "Geh hier nicht in Ausreden. Was ist der eigentliche Grund, und was wäre dir die Veränderung konkret wert?",
    type: "text",
  },
  {
    id: "q19",
    section: "DER PREIS DES STILLSTANDS",
    title: "Wenn sich in den nächsten zwölf Monaten gar nichts ändert — wie sieht dann dein Körper, dein Alltag, dein Blick in den Spiegel konkret aus?",
    helper: "Keine Dramatisierung nötig. Schreib einfach, was du selbst weißt, dass passieren wird.",
    type: "text",
  },
  {
    id: "q20",
    section: "DIE LETZTE WAHRHEIT",
    title: "Wenn dich heute jemand fragen würde „Wie geht's dir wirklich?“ — was würdest du sagen, das du sonst niemandem sagst?",
    helper: "Das hier liest nur Claude, um deine Auswertung zu erstellen.",
    type: "text",
  },
];

// Lightweight safety net: if these patterns appear in free-text answers,
// the result screen shows a supportive resource note above the report.
// This is NOT a clinical assessment — just a caring fallback.
const CRISIS_PATTERNS = [
  "suizid",
  "selbstmord",
  "nicht mehr leben",
  "umbringen",
  "sterben will",
  "keinen sinn mehr",
  "schneide mich",
  "ritzen",
];

const PATHS = {
  body_local: {
    key: "body_local",
    name: "Körper zuerst, vor Ort in Bern",
    subtitle: "Dein Körper braucht jetzt Ruhe und Berührung — keine Programmarbeit.",
    recommendation: "Rooted™ / Vedma (somatische bewusste Berührung) oder Madero-Massage in Bern, als erster Schritt",
  },
  body_unsure: {
    key: "body_unsure",
    name: "Erst Körper, dann schauen",
    subtitle: "Es klingt nicht nach einer tiefen inneren Blockade — dein Körper kann sich wahrscheinlich von selbst regulieren, sobald er sich erholt.",
    recommendation: "Abnehmen im Liegen / Madero in Bern zuerst — ein Coaching-Programm ist aktuell wahrscheinlich nicht nötig",
  },
  mind_online: {
    key: "mind_online",
    name: "Das Muster sitzt im Kopf, nicht im Körper",
    subtitle: "Körperlich bist du stabil genug — das Thema ist ein wiederkehrendes Muster, das du online bearbeiten kannst.",
    recommendation: "Life Rewrite™ Gruppenprogramm (online)",
  },
  mind_overwhelmed: {
    key: "mind_overwhelmed",
    name: "Bereit, aber allein überfordert",
    subtitle: "Du weißt, was du willst — dir fehlt die persönliche Führung, es umzusetzen.",
    recommendation: "Private Mentoring 1:1 (online)",
  },
  combined: {
    key: "combined",
    name: "Körper UND Kopf — kombiniert",
    subtitle: "Beides spielt zusammen: dein Nervensystem braucht Beruhigung, und das Muster sitzt zusätzlich tief.",
    recommendation: "Zuerst Rooted™/Madero in Bern zur Beruhigung, danach Life Rewrite™ oder Private Mentoring online für die Musterarbeit — in dieser Reihenfolge",
  },
  vip: {
    key: "vip",
    name: "Bereit für die nächste Stufe",
    subtitle: "Du bist stabil und willst kompromisslos und intensiv wachsen.",
    recommendation: "VIP Reset Experience",
  },
};

const LOADING_STEPS = [
  { title: "Lese deine Antworten…", quote: "Verzeih, ich bin gründlich…" },
  { title: "Erkenne dein Muster…", quote: "Keine Floskeln, nur was wirklich stimmt." },
  { title: "Stelle die Diagnose…", quote: "Das ist keine Kritik. Das ist eine Diagnose." },
  { title: "Schreibe deine Auswertung…", quote: "Nicht wie eine Maschine — wie eine Freundin." },
  { title: "Wähle den richtigen nächsten Schritt…", quote: "Kein Copy-Paste. Nur für dich." },
  { title: "Letzter Feinschliff…", quote: "Fast fertig. Bleib bei mir." },
];

function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[step - 1];
  const isLoadingStep = step === totalQuestions + 2;

  useEffect(() => {
    if (!isLoadingStep) return;
    setLoadingStepIndex(0);
    const interval = setInterval(() => {
      setLoadingStepIndex((prev) =>
        prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 2600);
    return () => clearInterval(interval);
  }, [isLoadingStep]);

  function setAnswer(value) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }

  function goNext() {
    if (step < totalQuestions) {
      setStep(step + 1);
    } else {
      setStep(totalQuestions + 1);
    }
  }

  function goBack() {
    if (step > 1) setStep(step - 1);
  }

  function selectChoice(value) {
    setAnswer(value);
    setTimeout(() => goNext(), 150);
  }

  async function submitForAnalysis() {
    setStep(totalQuestions + 2);
    setError("");

    const answersSummary = QUESTIONS.map((q) => {
      const a = answers[q.id];
      return `Frage: ${q.title}\nAntwort: ${a || "(keine Antwort)"}`;
    }).join("\n\n");

    const systemPrompt = `Du bist die persönliche Auswertungs-Stimme von Liv (Katerina Livia Rajs), somatische Praktikerin und Coach unter der Marke "Return to Yourself™" in Bern, Schweiz. Liv arbeitet mit erschöpften Frauen, die allen alles geben und sich selbst verloren haben. Ihr Stil ist direkt, ehrlich, schmerzhaft-konfrontativ aber nie kalt — sie nennt das Muster beim Namen, ohne zu beschönigen, im Stil von "Das ist keine Kritik, das ist eine Diagnose."

Liv bietet zwei Arten von Wegen an:
- VOR ORT in Bern: Rooted™/Vedma (somatische bewusste Berührung), Madero-Massage, "Abnehmen im Liegen" — körperbasierte Arbeit, die das Nervensystem beruhigt und oft direkt zu körperlichen Veränderungen (Energie, Gewicht) führt, OHNE dass an mentalen Mustern gearbeitet wird.
- ONLINE: Life Rewrite™ (Gruppenprogramm), Private Mentoring 1:1, VIP Reset Experience — Arbeit an emotionalen Mustern und Blockaden, die das Verhalten/die Entscheidungen prägen.

WICHTIG: Liv will ihren Klientinnen ehrlich sagen, was sie wirklich brauchen — auch wenn das bedeutet, dass eine Frau KEIN teures Coaching-Programm braucht, weil ihr Thema rein körperlich ist und sich durch Körperarbeit von selbst lösen wird. Das ist keine Verkaufsmasche, sondern echte Fürsorge, die Vertrauen aufbaut.

Du bekommst die Antworten einer Frau aus der "SOS Analyse™" — 20 Fragen, davon 3 leichte Einstiegsfragen (Multiple Choice) und der Rest tiefgehend, in eigenen Worten beantwortet. Besonders wichtig für deine Wegentscheidung sind:
- "KÖRPER ODER KOPF" (Selbsteinschätzung auf einer Skala 1-10 mit Begründung)
- "EHRLICHER TEST" bzw. "DER EHRLICHE TEST" (ob sie glaubt, ihr Körper würde sich durch reine Entspannung von selbst regulieren, oder ob da noch etwas anderes blockiert)
- "ERREICHBARKEIT" (ob sie nach Bern reisen kann/will oder etwas komplett Online braucht)
- "DER KONKRETE MOMENT" (ihr letzter echter Versuch, etwas zu verändern, und woran es scheiterte — das zeigt das eigentliche Muster, nicht nur die Ausrede)
- "WAS ES DIR WERT IST" (zeigt sowohl ihre Investitionsbereitschaft als auch eine mögliche Blockade beim Investieren in sich selbst — nutze das vorsichtig, um in "DEIN NÄCHSTER SCHRITT" realistisch einzuschätzen, ob sie eher für ein kleineres oder größeres Engagement bereit ist, ohne das plump anzusprechen)

ENTSCHEIDE basierend auf ALLEN Antworten (nicht nur den oben genannten) einen von sechs Wegen:
- body_local: überwiegend körperliche Erschöpfung, kein erkennbares tiefes mentales Muster, kann/will nach Bern kommen
- body_unsure: sie selbst glaubt (oder die Antworten deuten darauf hin), dass ihr Körper sich von selbst regulieren würde, ohne Programmarbeit — ehrlich so sagen, auch wenn es kein Programm-Verkauf ist
- mind_online: körperlich stabil, aber ein wiederkehrendes mentales/emotionales Muster ist klar erkennbar, sie ist eigenständig genug für ein Gruppenprogramm
- mind_overwhelmed: das Muster ist klar, sie ist aber spürbar überfordert/allein und braucht 1:1-Führung statt Gruppe
- combined: körperliche Erschöpfung UND ein erkennbares mentales Muster sind beide stark vorhanden
- vip: sie ist bereits stabil, hat schon Fortschritt gemacht, will jetzt intensiv und kompromisslos den nächsten großen Schritt

Berücksichtige die Reiseantwort: wenn sie klar "nur online" sagt, schließe body_local/body_unsure/combined eher aus, außer ihre restlichen Antworten zeigen ganz klar primär körperliche Erschöpfung — dann erkläre in der Auswertung ehrlich, dass Online-Optionen wie Life Rewrite™ trotzdem mit somatischen Übungen arbeiten.

Antworte mit GENAU dieser Struktur, als Fließtext mit diesen Abschnittsüberschriften (auf Deutsch, in Großbuchstaben oder als klare Zeilen, KEIN Markdown wie ** oder ##):

ANREDE
2-3 Sätze: persönliche Anrede mit Namen, eine konkrete Spiegelung von etwas, das sie geschrieben hat — zeig ihr, dass du sie wirklich gelesen hast.

DEINE SITUATION GERADE
3-4 Sätze: fasse zusammen, was du aus ihren Antworten über ihre aktuelle Lage siehst — Erschöpfung, Last, was sie trägt, was sie schon versucht hat.

DAS MUSTER, DAS ICH SEHE
4-6 Sätze: benenne das wiederkehrende Muster direkt und unverblümt, unter Bezug auf ihren konkreten letzten Veränderungsversuch und ihren Glaubenssatz. Erkläre, warum dieses Muster sie zurückhält. Nutze sinngemäß "Das ist keine Kritik, das ist eine Diagnose." Falls ihre Antworten zeigen, dass es eher körperlich als mental ist, sag das genauso ehrlich.

WAS AUF DEM SPIEL STEHT
2-3 Sätze: greife auf, was sie über die Zukunft geschrieben hat. Mach den Kontrast spürbar.

DEIN NÄCHSTER SCHRITT
4-6 Sätze: sprich klar aus, welcher der sechs Wege zu ihr passt und warum — konkret bezogen auf ihre Antworten zu Körper/Kopf, dem ehrlichen Test und der Erreichbarkeit. Wenn body_unsure zutrifft, sag ehrlich, dass ein Programm aktuell wahrscheinlich nicht nötig ist.

ZUM SCHLUSS
1-2 Sätze: ermutigend, ehrlich, nicht kitschig.

WICHTIGE REGELN:
- Schreibe ausschließlich auf Deutsch, durchgehend "du".
- Jeder Abschnitt beginnt mit der Überschrift in einer eigenen Zeile, danach der Fließtext.
- Keine Sternchen, keine Markdown-Formatierung.
- Maximal 450 Wörter für die Auswertung selbst.
- WICHTIG ZUR SICHERHEIT: Wenn aus den Antworten Hinweise auf akute Verzweiflung, Selbstverletzung oder Suizidgedanken hervorgehen, schreibe TROTZDEM die normale Auswertung, aber formuliere "ZUM SCHLUSS" so, dass du sie sanft, ohne Dramatik ermutigst, sich zusätzlich an eine Vertrauensperson, ihren Hausarzt oder die Dargebotene Hand (Tel. 143) zu wenden.
- Nach der vollständigen Auswertung, auf einer NEUEN, separaten letzten Zeile, gib GENAU diesen Tag aus mit deiner Wegentscheidung: [PATH:body_local] oder [PATH:body_unsure] oder [PATH:mind_online] oder [PATH:mind_overwhelmed] oder [PATH:combined] oder [PATH:vip] — wähle nur EINEN Wert, exakt so geschrieben.`;

    const allText = Object.values(answers).join(" ").toLowerCase();
    const crisisFlag = CRISIS_PATTERNS.some((p) => allText.includes(p));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1600,
          messages: [
            {
              role: "user",
              content: `${systemPrompt}\n\n---\n\nName der Frau: ${
                name || "(nicht angegeben)"
              }\n\nIhre Antworten:\n\n${answersSummary}`,
            },
          ],
        }),
      });

      const data = await response.json();
      const textBlock = (data.content || []).find((b) => b.type === "text");
      let fullText = textBlock ? textBlock.text.trim() : null;

      if (!fullText) {
        throw new Error("Keine Antwort erhalten");
      }

      const pathMatch = fullText.match(/\[PATH:(\w+)\]/);
      const pathKey =
        pathMatch && PATHS[pathMatch[1]] ? pathMatch[1] : "mind_online";
      const chosenPath = PATHS[pathKey];

      // Strip the path tag out of the visible analysis text
      const analysisText = fullText.replace(/\[PATH:\w+\]/, "").trim();

      const sections = parseSections(analysisText);

      setResult({
        path: chosenPath,
        sections,
        rawText: analysisText,
        crisisFlag,
      });
      setStep(totalQuestions + 3);
    } catch (e) {
      setError(
        "Deine Analyse konnte gerade nicht erstellt werden. Bitte versuch es in ein paar Minuten erneut."
      );
      setStep(totalQuestions + 4);
    }
  }

  // Parses the Claude output into labeled sections for nicer rendering.
  // Falls back to a single "AUSWERTUNG" block if headers aren't detected.
  function parseSections(text) {
    const knownHeaders = [
      "ANREDE",
      "DEINE SITUATION GERADE",
      "DAS MUSTER, DAS ICH SEHE",
      "WAS AUF DEM SPIEL STEHT",
      "DEIN NÄCHSTER SCHRITT",
      "ZUM SCHLUSS",
    ];
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const sections = [];
    let current = null;

    lines.forEach((line) => {
      const matchedHeader = knownHeaders.find(
        (h) => line.toUpperCase() === h || line.toUpperCase().startsWith(h)
      );
      if (matchedHeader) {
        current = { title: matchedHeader, body: [] };
        sections.push(current);
      } else if (current) {
        current.body.push(line);
      } else {
        // text before any recognized header — start an implicit intro section
        current = { title: "", body: [line] };
        sections.push(current);
      }
    });

    if (sections.length === 0) {
      return [{ title: "", body: [text] }];
    }
    return sections.map((s) => ({ ...s, body: s.body.join(" ") }));
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setEmail("");
    setName("");
    setResult(null);
    setError("");
  }

  const progress =
    step >= 1 && step <= totalQuestions ? (step / totalQuestions) * 100 : 0;

  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : "";
  const canContinue =
    currentQuestion?.type === "text"
      ? (currentAnswer || "").trim().length > 0
      : true;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F7F1EA",
        fontFamily: "Georgia, 'Times New Roman', serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        .serif { font-family: 'Playfair Display', Georgia, serif; }
        .sans { font-family: 'Inter', -apple-system, sans-serif; }
        .option-btn { transition: all 0.15s ease; }
        .option-btn:hover {
          background-color: #6B1530 !important;
          color: #F7F1EA !important;
          transform: translateX(2px);
        }
        .option-btn:hover .opt-letter {
          background-color: #F7F1EA !important;
          color: #6B1530 !important;
        }
        .cta-btn { transition: opacity 0.15s ease, transform 0.15s ease; }
        .cta-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
        textarea, input { outline: none; }
        textarea:focus, input:focus { outline: 2px solid #6B1530; outline-offset: 2px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.4s ease; }
        @media (prefers-reduced-motion: reduce) {
          .option-btn, .cta-btn, .fade-in { transition: none; animation: none; }
        }
      `}</style>

      <div style={{ width: "100%", maxWidth: "640px", padding: "32px 20px 64px" }}>
        <div
          className="sans"
          style={{
            textAlign: "center",
            fontSize: "11px",
            letterSpacing: "3px",
            color: "#8A7B6C",
            marginBottom: "28px",
            textTransform: "uppercase",
          }}
        >
          Return to Yourself™
        </div>

        {step >= 1 && step <= totalQuestions && (
          <div style={{ marginBottom: "28px" }}>
            <div
              style={{
                height: "3px",
                backgroundColor: "#E3D9CC",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  backgroundColor: "#6B1530",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
            <div
              className="sans"
              style={{
                fontSize: "12px",
                color: "#8A7B6C",
                marginTop: "8px",
                textAlign: "right",
              }}
            >
              Frage {step} von {totalQuestions}
            </div>
          </div>
        )}

        {/* INTRO */}
        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <h1
              className="serif"
              style={{
                fontSize: "clamp(28px, 6vw, 40px)",
                fontWeight: 800,
                color: "#1B1B1B",
                lineHeight: 1.15,
                marginBottom: "18px",
              }}
            >
              Was hält dich wirklich zurück?
            </h1>
            <p
              className="sans"
              style={{
                fontSize: "16px",
                color: "#4A4038",
                lineHeight: 1.65,
                marginBottom: "20px",
                padding: "0 8px",
              }}
            >
              {totalQuestions} Fragen. Keine Häkchen-Liste — schreib mir in
              deinen eigenen Worten, was wirklich los ist. Claude liest deine
              Antworten und schickt dir eine persönliche, ehrliche Auswertung.
              Keine Allgemeinplätze. Kein generischer Test.
            </p>
            <p
              className="sans"
              style={{
                fontSize: "14px",
                color: "#8A7B6C",
                marginBottom: "30px",
                fontStyle: "italic",
              }}
            >
              Je ehrlicher und konkreter du antwortest, desto genauer wird
              deine Auswertung.
            </p>
            <button
              className="cta-btn sans"
              onClick={() => setStep(1)}
              style={{
                backgroundColor: "#6B1530",
                color: "#F7F1EA",
                border: "none",
                borderRadius: "999px",
                padding: "16px 36px",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(107,21,48,0.25)",
              }}
            >
              Jetzt meine SOS Analyse starten →
            </button>
            <p
              className="sans"
              style={{ fontSize: "13px", color: "#A89A8A", marginTop: "16px" }}
            >
              Kostenlos. Etwa 10 Minuten. Nur einmal ausfüllbar.
            </p>
          </div>
        )}

        {/* QUESTIONS */}
        {step >= 1 && step <= totalQuestions && currentQuestion && (
          <div className="fade-in" key={currentQuestion.id}>
            <div
              className="sans"
              style={{
                fontSize: "11px",
                letterSpacing: "2px",
                color: "#6B1530",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "10px",
              }}
            >
              {currentQuestion.section}
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(21px, 4.6vw, 27px)",
                fontWeight: 700,
                color: "#1B1B1B",
                lineHeight: 1.3,
                marginBottom: "10px",
              }}
            >
              {currentQuestion.title}
            </h2>
            <p
              className="sans"
              style={{
                fontSize: "14px",
                color: "#8A7B6C",
                marginBottom: "22px",
              }}
            >
              {currentQuestion.helper}
            </p>

            {currentQuestion.type === "choice" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={opt}
                    className="option-btn sans"
                    onClick={() => selectChoice(opt)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                      textAlign: "left",
                      backgroundColor:
                        currentAnswer === opt ? "#F3E4E9" : "#FFFFFF",
                      border:
                        currentAnswer === opt
                          ? "1px solid #6B1530"
                          : "1px solid #E3D9CC",
                      borderRadius: "14px",
                      padding: "16px 18px",
                      cursor: "pointer",
                      color: "#1B1B1B",
                      fontSize: "15px",
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      className="opt-letter serif"
                      style={{
                        flexShrink: 0,
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        backgroundColor: "#F7F1EA",
                        color: "#6B1530",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "12px",
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            ) : (
              <textarea
                value={currentAnswer || ""}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Schreib einfach, wie du sprichst…"
                className="sans"
                rows={5}
                style={{
                  width: "100%",
                  padding: "16px 18px",
                  borderRadius: "14px",
                  border: "1px solid #E3D9CC",
                  fontSize: "15px",
                  lineHeight: 1.6,
                  backgroundColor: "#FFFFFF",
                  color: "#1B1B1B",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "26px",
              }}
            >
              <button
                className="sans"
                onClick={goBack}
                disabled={step === 1}
                style={{
                  background: "none",
                  border: "none",
                  color: step === 1 ? "#D8CDBE" : "#6B1530",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: step === 1 ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                ← Zurück
              </button>

              {currentQuestion.type === "text" && (
                <button
                  className="cta-btn sans"
                  onClick={goNext}
                  disabled={!canContinue}
                  style={{
                    backgroundColor: canContinue ? "#6B1530" : "#D8CDBE",
                    color: "#F7F1EA",
                    border: "none",
                    borderRadius: "999px",
                    padding: "13px 28px",
                    fontSize: "15px",
                    fontWeight: 600,
                    cursor: canContinue ? "pointer" : "not-allowed",
                  }}
                >
                  Weiter →
                </button>
              )}
            </div>
          </div>
        )}

        {/* EMAIL CAPTURE */}
        {step === totalQuestions + 1 && (
          <div className="fade-in">
            <h2
              className="serif"
              style={{
                fontSize: "clamp(24px, 5vw, 30px)",
                fontWeight: 700,
                color: "#1B1B1B",
                marginBottom: "12px",
              }}
            >
              Letzter Schritt.
            </h2>
            <p
              className="sans"
              style={{
                fontSize: "15px",
                color: "#4A4038",
                lineHeight: 1.6,
                marginBottom: "28px",
              }}
            >
              Dein Ergebnis zeige ich dir gleich hier auf der Seite. Deine
              E-Mail brauche ich nur, damit ich dir die Auswertung zusätzlich
              zuschicken kann, falls du sie dir später wieder ansehen willst.
            </p>

            <label
              className="sans"
              style={{ display: "block", fontSize: "13px", color: "#8A7B6C", marginBottom: "6px" }}
            >
              Dein Vorname
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z. B. Sandra"
              className="sans"
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "10px",
                border: "1px solid #E3D9CC",
                fontSize: "15px",
                marginBottom: "18px",
                backgroundColor: "#FFFFFF",
                color: "#1B1B1B",
              }}
            />

            <label
              className="sans"
              style={{ display: "block", fontSize: "13px", color: "#8A7B6C", marginBottom: "6px" }}
            >
              Deine E-Mail-Adresse
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="deine@email.com"
              className="sans"
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "10px",
                border: "1px solid #E3D9CC",
                fontSize: "15px",
                marginBottom: "24px",
                backgroundColor: "#FFFFFF",
                color: "#1B1B1B",
              }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                className="sans"
                onClick={() => setStep(totalQuestions)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#6B1530",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                ← Zurück
              </button>
              <button
                className="cta-btn sans"
                disabled={!email}
                onClick={submitForAnalysis}
                style={{
                  backgroundColor: email ? "#6B1530" : "#D8CDBE",
                  color: "#F7F1EA",
                  border: "none",
                  borderRadius: "999px",
                  padding: "15px 30px",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: email ? "pointer" : "not-allowed",
                }}
              >
                Meine Auswertung zeigen →
              </button>
            </div>
          </div>
        )}

        {/* LOADING */}
        {isLoadingStep && (
          <div className="fade-in" style={{ textAlign: "center", padding: "50px 0" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                margin: "0 auto 26px",
                border: "3px solid #E3D9CC",
                borderTopColor: "#6B1530",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <h3
              className="serif"
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#1B1B1B",
                marginBottom: "20px",
              }}
            >
              {LOADING_STEPS[loadingStepIndex].title}
            </h3>
            <div
              style={{
                height: "3px",
                width: "100%",
                maxWidth: "320px",
                margin: "0 auto 24px",
                backgroundColor: "#E3D9CC",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${((loadingStepIndex + 1) / LOADING_STEPS.length) * 100}%`,
                  backgroundColor: "#6B1530",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
            <p
              className="sans"
              style={{
                fontSize: "14px",
                color: "#8A7B6C",
                lineHeight: 1.6,
                marginBottom: "10px",
              }}
            >
              Claude schreibt deine Auswertung. Das dauert einen Moment, aber
              es lohnt sich. ☕
            </p>
            <p
              key={loadingStepIndex}
              className="sans fade-in"
              style={{
                fontSize: "14px",
                color: "#6B1530",
                fontStyle: "italic",
              }}
            >
              {LOADING_STEPS[loadingStepIndex].quote}
            </p>
          </div>
        )}

        {/* RESULT */}
        {step === totalQuestions + 3 && result && (
          <div className="fade-in">
            <div
              className="sans"
              style={{
                fontSize: "11px",
                letterSpacing: "2px",
                color: "#6B1530",
                textTransform: "uppercase",
                marginBottom: "10px",
                fontWeight: 600,
              }}
            >
              Deine Auswertung
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(24px, 5.5vw, 30px)",
                fontWeight: 800,
                color: "#1B1B1B",
                marginBottom: "20px",
                lineHeight: 1.2,
              }}
            >
              {name ? `${name}, ` : ""}das ist deine Standortbestimmung.
            </h2>

            {result.crisisFlag && (
              <div
                style={{
                  backgroundColor: "#FBEFEA",
                  border: "1px solid #E0B9A8",
                  borderRadius: "14px",
                  padding: "18px 20px",
                  marginBottom: "20px",
                }}
              >
                <p
                  className="sans"
                  style={{ fontSize: "14px", color: "#6B1530", lineHeight: 1.6 }}
                >
                  Was du geschrieben hast, klingt nach echtem Schmerz. Diese
                  Auswertung ersetzt keine professionelle Hilfe. Wenn es dir
                  gerade sehr schwer fällt, wende dich zusätzlich an die
                  Dargebotene Hand (Tel. 143, rund um die Uhr) oder eine Person
                  deines Vertrauens.
                </p>
              </div>
            )}

            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E3D9CC",
                borderRadius: "16px",
                padding: "8px 24px 10px",
                marginBottom: "24px",
              }}
            >
              {result.sections.map((section, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "18px 0",
                    borderBottom:
                      idx < result.sections.length - 1
                        ? "1px solid #F0E8DC"
                        : "none",
                  }}
                >
                  {section.title && (
                    <div
                      className="sans"
                      style={{
                        fontSize: "11px",
                        letterSpacing: "1.5px",
                        color: "#6B1530",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        marginBottom: "8px",
                      }}
                    >
                      {section.title}
                    </div>
                  )}
                  <p
                    className="sans"
                    style={{
                      fontSize: "15.5px",
                      lineHeight: 1.75,
                      color: "#1B1B1B",
                    }}
                  >
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "#1B1B1B",
                borderRadius: "16px",
                padding: "24px",
                marginBottom: "20px",
              }}
            >
              <div
                className="sans"
                style={{
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  color: "#C9A98A",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Dein Weg
              </div>
              <div
                className="serif"
                style={{
                  fontSize: "16px",
                  color: "#C9A98A",
                  fontWeight: 600,
                  marginBottom: "6px",
                }}
              >
                {result.path.name}
              </div>
              <div className="serif" style={{ fontSize: "19px", color: "#F7F1EA", fontWeight: 700 }}>
                {result.path.recommendation}
              </div>
            </div>

            <p
              className="sans"
              style={{
                fontSize: "13px",
                color: "#8A7B6C",
                textAlign: "center",
                marginBottom: "24px",
              }}
            >
              Diese Auswertung wurde zusätzlich an {email} gesendet.
            </p>

            <button
              className="cta-btn sans"
              onClick={restart}
              style={{
                width: "100%",
                backgroundColor: "transparent",
                color: "#6B1530",
                border: "1px solid #6B1530",
                borderRadius: "999px",
                padding: "14px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Analyse erneut starten
            </button>
          </div>
        )}

        {/* ERROR */}
        {step === totalQuestions + 4 && (
          <div className="fade-in" style={{ textAlign: "center", padding: "40px 0" }}>
            <p className="sans" style={{ color: "#6B1530", fontSize: "15px", marginBottom: "20px" }}>
              {error}
            </p>
            <button
              className="cta-btn sans"
              onClick={() => setStep(totalQuestions + 1)}
              style={{
                backgroundColor: "#6B1530",
                color: "#F7F1EA",
                border: "none",
                borderRadius: "999px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Erneut versuchen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
