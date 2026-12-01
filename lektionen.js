// Ausführliche Lerninhalte pro Kurs. Jede Lektion: titel, min (Lesezeit), kurz, inhalt (HTML), merke (Liste), probier (Übung)
const LEKTIONEN = {
cc101: [
{
titel: "Was ist Claude Code?", min: 4,
kurz: "Ein KI-Agent, der direkt in deinem Projekt arbeitet, statt nur Antworten in einen Chat zu schreiben.",
inhalt: `
<p>Claude Code ist ein <b>KI-Coding-Agent</b>, der im Terminal läuft. Es gibt ihn auch in VS Code, JetBrains, als Desktop-App und im Browser. Du beschreibst in normaler Sprache, was du willst, und Claude erledigt die Arbeit direkt in deinem Projekt.</p>
<h4>Chat vs. Agent</h4>
<div class="vergleich">
  <div><b>Chat-Assistent</b><ul><li>Du kopierst Code hinein</li><li>Er schlägt eine Lösung vor</li><li>Du kopierst sie zurück und testest selbst</li></ul></div>
  <div><b>Claude Code (Agent)</b><ul><li>Liest selbst die passenden Dateien</li><li>Ändert Code direkt im Projekt</li><li>Führt Tests und Befehle aus und prüft das Ergebnis</li></ul></div>
</div>
<p>Der große Unterschied: Claude Code <b>handelt</b>. Es sucht sich den nötigen Kontext, macht Änderungen und kontrolliert, ob sie funktionieren. Du bleibst dabei der Chef. Vor riskanten Aktionen fragt Claude um Erlaubnis.</p>
<h4>Wofür du es nutzen kannst</h4>
<ul>
<li><b>Code verstehen:</b> „Erklär mir, wie die Anmeldung in diesem Projekt funktioniert.“</li>
<li><b>Features bauen:</b> „Füge eine Suchfunktion zur Produktliste hinzu.“</li>
<li><b>Bugs fixen:</b> Fehlermeldung einfügen und „Behebe das“ schreiben.</li>
<li><b>Routinearbeit:</b> Tests schreiben, umbenennen, Commit-Messages, Dokumentation.</li>
</ul>`,
merke: ["Claude Code ist ein Agent: Er liest, ändert, führt aus und prüft.", "Du steuerst mit normaler Sprache, ganz ohne spezielle Syntax.", "Vor riskanten Aktionen fragt Claude nach deiner Erlaubnis."],
probier: "Überleg dir drei Aufgaben aus deinem Alltag, die du bisher per Copy-Paste mit einem Chat gelöst hast. Diese eignen sich perfekt für deine ersten Versuche."
},
{
titel: "Wie Claude Code arbeitet", min: 5,
kurz: "Der agentische Loop: Kontext sammeln, handeln, Ergebnis prüfen und das so lange, bis die Aufgabe erledigt ist.",
inhalt: `
<p>Hinter jeder Aufgabe steckt derselbe Kreislauf, der <b>agentische Loop</b>:</p>
<div class="loop"><span>1 · Kontext sammeln</span><i>→</i><span>2 · Handeln</span><i>→</i><span>3 · Prüfen</span><i>↺</i></div>
<ol>
<li><b>Kontext sammeln:</b> Claude durchsucht das Projekt, liest Dateien und schaut sich die Struktur an.</li>
<li><b>Handeln:</b> Es ändert Dateien oder führt Befehle aus.</li>
<li><b>Prüfen:</b> Es startet Tests, liest Fehlermeldungen und entscheidet, ob es fertig ist oder noch einmal ansetzen muss.</li>
</ol>
<h4>Tools: die Hände des Agenten</h4>
<p>Das Sprachmodell selbst kann nur Text erzeugen. Damit es handeln kann, bekommt es <b>Tools</b>:</p>
<table class="tbl"><tr><td><code>Read</code> / <code>Grep</code> / <code>Glob</code></td><td>Dateien lesen und durchsuchen</td></tr>
<tr><td><code>Edit</code> / <code>Write</code></td><td>Dateien ändern oder neu anlegen</td></tr>
<tr><td><code>Bash</code></td><td>Terminal-Befehle ausführen, z. B. Tests oder git</td></tr>
<tr><td><code>WebFetch</code> / <code>WebSearch</code></td><td>Webseiten und Dokumentation lesen</td></tr>
<tr><td>Agent / Subagents</td><td>Teilaufgaben an Helfer delegieren</td></tr></table>
<h4>Berechtigungen</h4>
<p>Lesen ist meist erlaubt. Bevor Claude Dateien ändert oder Befehle ausführt, fragt es standardmäßig nach. Du kannst einmalig zustimmen, für die Session erlauben oder ablehnen. Wenn du ablehnst, schlägt Claude einen anderen Weg vor.</p>`,
merke: ["Loop: Kontext sammeln → handeln → prüfen, so lange, bis die Aufgabe gelöst ist.", "Tools wie Read, Edit und Bash machen das Modell zum Agenten.", "Gib Claude eine Möglichkeit zum Prüfen, z. B. Tests. Dann werden die Ergebnisse deutlich besser."],
probier: "Frag Claude in einem Projekt: „Wie ist dieses Projekt aufgebaut?“ Beobachte, welche Tools es nacheinander nutzt."
},
{
titel: "Installation & erster Start", min: 4,
kurz: "Claude Code installieren, anmelden und im Projektordner starten.",
inhalt: `
<h4>Voraussetzungen</h4>
<ul><li>macOS, Linux oder Windows</li><li>Ein Claude-Abo (Pro, Max, Team oder Enterprise) oder ein API-Key aus der Claude Console</li><li>Ein Terminal und ein Projektordner</li></ul>
<h4>Installieren</h4>
<p>Empfohlen ist der native Installer (macOS / Linux):</p>
<pre><code>curl -fsSL https://claude.ai/install.sh | bash</code></pre>
<p>Alternativen:</p>
<pre><code># Homebrew (macOS)
brew install --cask claude-code

# npm (benötigt Node.js 22+, ohne sudo)
npm install -g @anthropic-ai/claude-code

# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex</code></pre>
<h4>Starten</h4>
<pre><code>cd mein-projekt
claude</code></pre>
<p>Beim ersten Start meldest du dich im Browser an. Danach siehst du die Eingabezeile und kannst loslegen.</p>
<div class="tipp"><b>Tipp:</b> Starte Claude immer <b>im Projektordner</b>. Dieser Ordner bestimmt, worauf Claude zugreifen kann und welche CLAUDE.md geladen wird.</div>
<h4>Nützlich zu wissen</h4>
<table class="tbl"><tr><td><code>claude -c</code></td><td>Letzte Unterhaltung fortsetzen</td></tr>
<tr><td><code>claude -r</code></td><td>Eine frühere Unterhaltung auswählen und fortsetzen</td></tr>
<tr><td><code>claude doctor</code></td><td>Installation überprüfen</td></tr>
<tr><td><code>/help</code></td><td>Alle Befehle anzeigen</td></tr></table>`,
merke: ["Am einfachsten installierst du mit dem nativen Installer.", "Starte mit claude im Projektordner.", "Mit claude -c machst du da weiter, wo du aufgehört hast."],
probier: "Installiere Claude Code, wechsle in einen beliebigen Projektordner, starte claude und tippe /help."
},
{
titel: "Dein erster Prompt", min: 5,
kurz: "Gute Prompts sind konkret, geben Kontext und sagen, woran man Erfolg erkennt.",
inhalt: `
<p>Du sprichst mit Claude wie mit einem erfahrenen Kollegen, der dein Projekt noch nicht kennt. Je klarer die Aufgabe, desto besser das Ergebnis.</p>
<div class="vergleich">
<div class="schlecht"><b>✗ Vage</b><p>„Mach die Suche besser.“</p></div>
<div class="gut"><b>✓ Konkret</b><p>„Die Suche in <code>@src/search.ts</code> findet keine Ergebnisse, wenn man Großbuchstaben benutzt. Mach sie unabhängig von Groß-/Kleinschreibung und ergänze einen Test dafür.“</p></div>
</div>
<h4>Die Bausteine eines guten Prompts</h4>
<ul>
<li><b>Was</b> soll passieren?</li>
<li><b>Wo</b>? Dateien mit <code>@</code> erwähnen, z. B. <code>@src/app.ts</code></li>
<li><b>Warum</b> bzw. Kontext: Fehlermeldung, Screenshot, Anforderung</li>
<li><b>Wann ist es fertig?</b> „Alle Tests müssen grün sein.“</li>
</ul>
<h4>Praktische Eingaben</h4>
<table class="tbl">
<tr><td><code>@datei</code></td><td>Datei gezielt in den Kontext holen</td></tr>
<tr><td><code>!befehl</code></td><td>Shell-Befehl direkt ausführen, z. B. <code>!git status</code></td></tr>
<tr><td>Bild einfügen</td><td>Screenshot mit <kbd>Ctrl</kbd>+<kbd>V</kbd> einfügen, ideal für UI-Fehler</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Claude unterbrechen, um umzusteuern</td></tr>
<tr><td><kbd>Esc</kbd> <kbd>Esc</kbd></td><td>Bei leerer Eingabezeile: zu einem früheren Stand zurückspringen</td></tr></table>
<div class="tipp"><b>Tipp:</b> Unterbrich ruhig früh. Wenn Claude in die falsche Richtung läuft, drückst du <kbd>Esc</kbd> und schreibst, was du stattdessen willst. Das spart Zeit und Kontext.</div>`,
merke: ["Konkret statt vage: Was, wo, warum und wann ist es fertig.", "Mit @ holst du Dateien gezielt in den Kontext.", "Mit Esc unterbrichst du Claude, mit Esc Esc gehst du zurück."],
probier: "Lass Claude eine kleine Änderung machen und nenne dabei ausdrücklich ein Erfolgskriterium, z. B. „…und führe danach die Tests aus“."
},
{
titel: "Tägliche Workflows", min: 6,
kurz: "Erkunden → planen → umsetzen → committen. Für größere Aufgaben ist der Plan Mode dein bester Freund.",
inhalt: `
<p>Für alles, was größer als eine Kleinigkeit ist, hat sich dieser Ablauf bewährt:</p>
<ol class="schritte">
<li><b>Erkunden:</b> „Lies dir an, wie das Bezahlsystem aufgebaut ist. Noch nichts ändern.“</li>
<li><b>Planen:</b> Mit dem Plan Mode einen Plan erstellen lassen und ihn prüfen.</li>
<li><b>Umsetzen:</b> Plan freigeben, Claude arbeitet ihn Schritt für Schritt ab und testet.</li>
<li><b>Committen:</b> „Erstelle einen Commit mit einer passenden Message.“</li>
</ol>
<h4>Plan Mode</h4>
<p>Mit <kbd>Shift</kbd>+<kbd>Tab</kbd> wechselst du zwischen den Modi. Im <b>Plan Mode</b> darf Claude nur lesen und recherchieren, aber nichts verändern. Am Ende legt es dir einen Plan vor, den du anpassen oder freigeben kannst.</p>
<div class="tipp"><b>Wann Plan Mode?</b> Bei Änderungen über mehrere Dateien, wenn du unsicher bist, wie du vorgehen sollst, oder wenn du Claude erst verstehen lassen willst, bevor es loslegt.</div>
<h4>Weitere typische Workflows</h4>
<ul>
<li><b>Test-first:</b> Erst Tests schreiben lassen, die fehlschlagen, dann den Code, bis sie grün sind.</li>
<li><b>Bug-Fix:</b> Fehlermeldung oder Stacktrace einfügen und „Finde die Ursache und behebe sie“ schreiben.</li>
<li><b>Visuell:</b> Screenshot eines Designs einfügen, Claude baut es nach und vergleicht.</li>
<li><b>Git:</b> Claude kann Branches anlegen, Commits schreiben und Pull Requests erstellen.</li>
</ul>`,
merke: ["Erkunden → planen → umsetzen → committen.", "Shift+Tab wechselt in den Plan Mode, dort wird nur gelesen und geplant.", "Prüfe Pläne, bevor Claude größere Änderungen macht."],
probier: "Wechsle mit Shift+Tab in den Plan Mode und lass Claude eine kleine neue Funktion planen. Lies den Plan und gib Feedback, bevor du ihn freigibst."
},
{
titel: "Kontext-Management", min: 5,
kurz: "Das Kontextfenster ist Claudes Arbeitsgedächtnis. Halte es sauber, dann bleiben die Ergebnisse gut.",
inhalt: `
<p>Alles, was Claude in einer Session sieht, landet im <b>Kontextfenster</b>: deine Nachrichten, gelesene Dateien, Befehlsausgaben und die CLAUDE.md. Das Fenster ist begrenzt. Ist es voll mit altem, unwichtigem Material, sinkt die Qualität.</p>
<h4>Deine Werkzeuge</h4>
<table class="tbl">
<tr><td><code>/context</code></td><td>Zeigt, wie voll der Kontext ist und womit</td></tr>
<tr><td><code>/clear</code></td><td>Löscht den Verlauf, frischer Start für eine neue Aufgabe</td></tr>
<tr><td><code>/compact</code></td><td>Fasst den bisherigen Verlauf zusammen und behält das Wichtige</td></tr>
<tr><td><code>/compact Fokus auf die API-Änderungen</code></td><td>Zusammenfassen mit eigenem Schwerpunkt</td></tr></table>
<p>Wird der Kontext knapp, fasst Claude Code automatisch zusammen (Auto-Compact).</p>
<h4>Faustregeln</h4>
<ul>
<li><b>Eine Aufgabe = eine Session.</b> Neue Aufgabe? <code>/clear</code>.</li>
<li><b>Gezielt statt alles:</b> Mit <code>@datei</code> genau das liefern, was gebraucht wird.</li>
<li><b>Recherche auslagern:</b> Subagents durchsuchen viel, geben aber nur das Ergebnis zurück.</li>
<li><b>Wichtiges festhalten:</b> Was in jeder Session gelten soll, gehört in die CLAUDE.md.</li>
</ul>`,
merke: ["Der Kontext ist begrenzt. Altes Material verschlechtert die Ergebnisse.", "/clear für eine neue Aufgabe, /compact zum Zusammenfassen.", "Mit /context siehst du, wie voll der Kontext ist."],
probier: "Arbeite eine Weile, tippe dann /context und schau dir an, was am meisten Platz braucht. Probier danach /compact aus."
},
{
titel: "Code Review", min: 4,
kurz: "Claude als zweites Paar Augen: Änderungen prüfen, bevor sie live gehen.",
inhalt: `
<p>Claude kann nicht nur Code schreiben, sondern auch prüfen, deinen eigenen wie den von Kollegen.</p>
<h4>So geht's</h4>
<pre><code>Schau dir die Änderungen in git diff main an.
Achte auf Bugs, Sicherheitsprobleme und unklare Namen.
Sortiere die Funde nach Schwere.</code></pre>
<ul>
<li><b>Frische Augen:</b> Lass Code in einer neuen Session oder von einem Subagent reviewen, nicht in derselben Session, die ihn geschrieben hat. So ist Claude weniger voreingenommen.</li>
<li><b>Eingebaute Helfer:</b> <code>/code-review</code> (Kurzform <code>/review</code>) prüft deine Änderungen auf Bugs, <code>/security-review</code> gezielt auf Sicherheitslücken.</li>
<li><b>Automatisch im Team:</b> Über GitHub Actions kann Claude jeden Pull Request reviewen (mehr dazu in „Claude Code in Action“).</li>
</ul>
<div class="tipp"><b>Tipp:</b> Bitte um konkrete Funde mit Datei und Zeile, keine allgemeinen Ratschläge. Und entscheide selbst, welche Funde du umsetzt.</div>`,
merke: ["Reviews am besten in einer frischen Session oder per Subagent.", "/code-review prüft auf Bugs, /security-review auf Sicherheitsprobleme.", "Konkrete Funde mit Datei und Zeile anfordern."],
probier: "Mach eine kleine Änderung, starte eine neue Session mit /clear und lass Claude die Änderung reviewen."
},
{
titel: "CLAUDE.md: Claudes Gedächtnis", min: 6,
kurz: "Eine Datei mit Anweisungen, die zu Beginn jeder Session automatisch geladen wird.",
inhalt: `
<p>Claude startet jede Session ohne Erinnerung an frühere Sessions. Die <b>CLAUDE.md</b> löst das: Sie wird automatisch geladen und enthält, was Claude über dein Projekt wissen muss.</p>
<h4>Erstellen</h4>
<p>Tippe <code>/init</code>. Claude analysiert das Projekt und schreibt eine erste Version. Danach passt du sie selbst an.</p>
<h4>Was gehört hinein?</h4>
<pre><code># Projekt: Shop-Frontend

## Befehle
- npm run dev    → Entwicklungsserver
- npm test       → Tests (vor jedem Commit ausführen)

## Konventionen
- TypeScript, keine any-Typen
- Komponenten in src/components/, eine pro Datei

## Wichtig
- Niemals direkt auf main pushen
- API-Keys liegen in .env, diese Datei nie ändern</code></pre>
<h4>Wo sie liegen kann</h4>
<table class="tbl">
<tr><td><code>~/.claude/CLAUDE.md</code></td><td>Persönlich, gilt für alle deine Projekte</td></tr>
<tr><td><code>./CLAUDE.md</code> oder <code>./.claude/CLAUDE.md</code></td><td>Projekt, wird mit ins Repo eingecheckt und gilt fürs ganze Team</td></tr>
<tr><td><code>unterordner/CLAUDE.md</code></td><td>Wird nachgeladen, sobald Claude Dateien in diesem Ordner liest oder bearbeitet</td></tr></table>
<div class="tipp"><b>Halte sie schlank!</b> Die CLAUDE.md belegt in jeder Session Kontext. Schreib nur hinein, was wirklich immer gilt. Spezialwissen gehört in Skills.</div>`,
merke: ["Die CLAUDE.md wird in jeder Session automatisch geladen.", "/init erstellt eine erste Version.", "Kurz und knapp: Befehle, Konventionen, No-Gos."],
probier: "Führe /init in einem Projekt aus, lies das Ergebnis und ergänze eine Regel, die dir wichtig ist."
},
{
titel: "Subagents", min: 5,
kurz: "Spezialisierte Helfer mit eigenem Kontextfenster. Sie erledigen Teilaufgaben und liefern nur das Ergebnis zurück.",
inhalt: `
<p>Ein <b>Subagent</b> ist ein eigener Claude, an den die Haupt-Session eine Aufgabe abgibt. Er hat sein <b>eigenes Kontextfenster</b>: Er kann 50 Dateien durchsuchen, gibt aber nur eine kurze Zusammenfassung zurück. So bleibt dein Hauptkontext sauber.</p>
<h4>Wofür?</h4>
<ul><li>Große Recherchen im Code („Wo wird überall X verwendet?“)</li><li>Unabhängige Reviews</li><li>Mehrere Aufgaben parallel</li></ul>
<p>Claude Code bringt eingebaute Subagents mit, z. B. einen zum Erkunden der Codebasis. Eigene legst du als Markdown-Datei an: in <code>.claude/agents/</code> fürs Projekt oder in <code>~/.claude/agents/</code> für dich persönlich.</p>
<pre><code>---
name: code-reviewer
description: Prüft Code-Änderungen auf Bugs und Lesbarkeit.
  Nutze ihn nach größeren Änderungen.
tools: Read, Grep, Glob
---
Du bist ein erfahrener Reviewer. Prüfe die Änderungen
und liste konkrete Probleme mit Datei und Zeile auf.</code></pre>
<p>Die <code>description</code> entscheidet, wann Claude den Subagent automatisch einsetzt. Pflicht sind nur <code>name</code> und <code>description</code>. Mit dem optionalen Feld <code>tools</code> beschränkst du, was er darf. Ein Reviewer braucht z. B. keine Schreibrechte.</p>`,
merke: ["Subagents haben ein eigenes Kontextfenster.", "Sie geben nur das Ergebnis zurück, nicht den ganzen Suchweg.", "Eigene Subagents legst du als Datei in .claude/agents/ an."],
probier: "Bitte Claude: „Nutze einen Subagent, um herauszufinden, wo in diesem Projekt Fehler behandelt werden.“"
},
{
titel: "Skills, MCP & Hooks im Überblick", min: 6,
kurz: "Drei Wege, Claude zu erweitern: Wissen paketieren, externe Tools anbinden, Abläufe erzwingen.",
inhalt: `
<h4>Skills: paketiertes Know-how</h4>
<p>Ein Skill ist ein Ordner mit einer <code>SKILL.md</code>, die beschreibt, wie eine bestimmte Aufgabe erledigt wird, z. B. „Release-Notes schreiben“. Claude lädt ihn nur, wenn er gebraucht wird. Ausführlich dazu: Kurs „Introduction to Agent Skills“.</p>
<h4>MCP: Claude mit der Außenwelt verbinden</h4>
<p>Das <b>Model Context Protocol</b> ist ein offener Standard, mit dem Claude externe Tools nutzen kann: Browser, Datenbanken, Jira, Notion, Figma und mehr.</p>
<pre><code># Browser-Steuerung mit Playwright hinzufügen
claude mcp add --transport stdio playwright -- npx @playwright/mcp@latest

# Remote-Server per HTTP
claude mcp add --transport http notion https://mcp.notion.com/mcp

claude mcp list      # alle Server anzeigen</code></pre>
<p>In der Session zeigt <code>/mcp</code> den Status. Mit <code>--scope project</code> landet die Konfiguration in <code>.mcp.json</code> und wird mit dem Team geteilt.</p>
<h4>Hooks: Regeln, die immer greifen</h4>
<p>Hooks sind Befehle, die automatisch bei bestimmten Ereignissen laufen, z. B. nach jeder Dateiänderung. Anders als Anweisungen in der CLAUDE.md werden sie <b>garantiert</b> ausgeführt.</p>
<table class="tbl">
<tr><td><code>PreToolUse</code></td><td>Vor einer Aktion, kann sie auch blockieren</td></tr>
<tr><td><code>PostToolUse</code></td><td>Nach einer Aktion, z. B. Code formatieren</td></tr>
<tr><td><code>Stop</code></td><td>Wenn Claude fertig sein will, z. B. Tests erzwingen</td></tr>
<tr><td><code>SessionStart</code></td><td>Beim Start einer Session</td></tr></table>
<p>Hooks werden in <code>.claude/settings.json</code> eingetragen. Mit <code>/hooks</code> siehst du, welche aktiv sind. Beispiele dazu in „Claude Code in Action“.</p>`,
merke: ["Skills = Wissen, das bei Bedarf geladen wird.", "MCP = externe Tools und Datenquellen anbinden.", "Hooks = garantierte, automatische Abläufe."],
probier: "Füge mit claude mcp add einen MCP-Server hinzu und prüfe mit /mcp, ob er verbunden ist."
}
],

skills: [
{
titel: "Was sind Skills?", min: 5,
kurz: "Ordner mit Anweisungen, Skripten und Ressourcen, die Claude genau dann lädt, wenn sie gebraucht werden.",
inhalt: `
<p>Stell dir vor, du erklärst Claude jedes Mal aufs Neue, wie dein Team Release-Notes schreibt: welches Format, welcher Ton, welche Abschnitte. Ein <b>Skill</b> hält dieses Wissen einmal fest, und Claude nutzt es automatisch, sobald es passt.</p>
<h4>Aufbau</h4>
<pre><code>release-notes/
├── SKILL.md          ← Pflicht: Beschreibung + Anleitung
├── vorlage.md        ← optional: Vorlagen, Beispiele
└── scripts/
    └── changelog.sh  ← optional: Skripte</code></pre>
<h4>Progressive Disclosure: das Prinzip dahinter</h4>
<p>Skills belegen fast keinen Kontext, bis sie gebraucht werden. Das funktioniert in drei Stufen:</p>
<ol class="schritte">
<li><b>Immer geladen:</b> Nur <code>name</code> und <code>description</code> aller Skills, also ein paar Zeilen.</li>
<li><b>Bei Bedarf:</b> Passt eine Aufgabe zur Beschreibung, liest Claude die komplette <code>SKILL.md</code>.</li>
<li><b>Nur wenn nötig:</b> Zusatzdateien und Skripte werden erst gelesen oder ausgeführt, wenn die Anleitung darauf verweist.</li>
</ol>
<p>Deshalb kannst du viele Skills installieren, ohne Claude zu überladen.</p>
<div class="tipp"><b>Skills sind ein offener Standard.</b> Sie funktionieren in Claude Code, in der Claude-App und über die API.</div>`,
merke: ["Ein Skill ist ein Ordner mit einer SKILL.md.", "Progressive Disclosure: Erst kennt Claude nur Name und Beschreibung, der Rest kommt bei Bedarf.", "Viele Skills sind kein Problem für den Kontext."],
probier: "Überleg dir eine Aufgabe, die du Claude immer wieder gleich erklärst. Das ist dein erster Skill-Kandidat."
},
{
titel: "Deinen ersten Skill erstellen", min: 6,
kurz: "Eine SKILL.md mit Frontmatter (name, description) und darunter die Anleitung. Fertig.",
inhalt: `
<h4>1. Ordner anlegen</h4>
<table class="tbl">
<tr><td><code>~/.claude/skills/</code></td><td>Persönlich, gilt in all deinen Projekten</td></tr>
<tr><td><code>.claude/skills/</code></td><td>Im Projekt, wird über das Repo mit dem Team geteilt</td></tr></table>
<pre><code>mkdir -p ~/.claude/skills/commit-message</code></pre>
<h4>2. SKILL.md schreiben</h4>
<pre><code>---
name: commit-message
description: Schreibt Commit-Messages im Conventional-Commits-
  Format. Nutze diesen Skill, wenn der Nutzer einen Commit
  erstellen oder eine Commit-Message formulieren möchte.
---

# Commit-Messages schreiben

1. Lies die Änderungen mit git diff --staged.
2. Wähle den Typ: feat, fix, docs, refactor, test oder chore.
3. Format: typ(bereich): kurze Beschreibung im Imperativ
4. Maximal 72 Zeichen in der ersten Zeile.
5. Bei größeren Änderungen: Leerzeile, dann Stichpunkte.

## Beispiel
feat(warenkorb): Mengenänderung direkt in der Liste</code></pre>
<h4>Die Felder im Frontmatter</h4>
<ul>
<li><b>description:</b> das wichtigste Feld. Es sagt, <b>was</b> der Skill tut <b>und wann</b> er genutzt werden soll. Daran erkennt Claude, wann der Skill passt.</li>
<li><b>name:</b> optional. Ohne Angabe wird der Ordnername verwendet. Am besten klein geschrieben, mit Bindestrichen.</li>
</ul>
<h4>3. Nutzen</h4>
<p>Neue Skills werden sofort erkannt, auch in der laufenden Session. Claude nutzt den Skill automatisch, wenn deine Aufgabe passt. Du kannst ihn auch direkt aufrufen: <code>/commit-message</code>.</p>`,
merke: ["Persönlich: ~/.claude/skills/, Projekt: .claude/skills/", "Das wichtigste Feld ist die description, name ist optional.", "Die description sagt, was der Skill tut und wann er genutzt werden soll."],
probier: "Lege den Commit-Message-Skill von oben an, mach eine Änderung und sag Claude einfach „Commit das“."
},
{
titel: "Konfiguration & Multi-File-Skills", min: 6,
kurz: "Zusätzliche Optionen im Frontmatter und Skills, die aus mehreren Dateien und Skripten bestehen.",
inhalt: `
<h4>Optionale Felder im Frontmatter</h4>
<table class="tbl">
<tr><td><code>allowed-tools</code></td><td>Welche Tools Claude im Skill ohne Nachfrage nutzen darf, z. B. <code>Read, Grep</code></td></tr>
<tr><td><code>disable-model-invocation</code></td><td><code>true</code> = nur manuell per <code>/name</code> aufrufbar, nie automatisch. Sinnvoll z. B. für Deployments.</td></tr></table>
<h4>Mehrere Dateien</h4>
<p>Halte die SKILL.md kurz und lagere Details aus. Claude liest sie erst, wenn sie gebraucht werden:</p>
<pre><code>pdf-bericht/
├── SKILL.md
├── referenz/
│   ├── styleguide.md
│   └── beispiele.md
└── scripts/
    └── erzeuge_pdf.py</code></pre>
<p>In der SKILL.md verweist du gezielt darauf:</p>
<pre><code>## Ablauf
1. Lies referenz/styleguide.md für Farben und Schriften.
2. Erzeuge das PDF mit: python scripts/erzeuge_pdf.py input.md
3. Nur bei Unsicherheit: Beispiele in referenz/beispiele.md ansehen.</code></pre>
<h4>Warum Skripte?</h4>
<p>Für Dinge, die immer exakt gleich laufen sollen (Dateien umwandeln, Daten validieren), ist ein Skript zuverlässiger und sparsamer als jedes Mal neu generierter Code. Claude führt das Skript aus und sieht nur die Ausgabe.</p>`,
merke: ["SKILL.md kurz halten, Details in Zusatzdateien auslagern.", "Skripte für Aufgaben, die immer gleich ablaufen müssen.", "disable-model-invocation: true heißt, der Skill wird nur manuell aufgerufen."],
probier: "Erweitere deinen ersten Skill um eine Datei beispiele.md und verweise in der SKILL.md darauf."
},
{
titel: "Skills vs. andere Features", min: 5,
kurz: "Wann nimmst du einen Skill und wann lieber CLAUDE.md, Subagent, Hook oder MCP?",
inhalt: `
<table class="tbl gross">
<tr><th>Feature</th><th>Wann geladen / aktiv?</th><th>Nutze es für …</th></tr>
<tr><td><b>CLAUDE.md</b></td><td>Immer, in jeder Session</td><td>Regeln und Fakten, die <i>immer</i> gelten (Befehle, Konventionen)</td></tr>
<tr><td><b>Skill</b></td><td>Nur, wenn die Aufgabe passt</td><td>Spezielles Know-how und Abläufe für bestimmte Aufgaben</td></tr>
<tr><td><b>Subagent</b></td><td>Wenn delegiert wird, mit eigenem Kontext</td><td>Abgeschlossene Teilaufgaben, Recherche, unabhängige Reviews</td></tr>
<tr><td><b>Hook</b></td><td>Automatisch bei Ereignissen, garantiert</td><td>Dinge, die <i>ausnahmslos</i> passieren müssen (Formatieren, Tests, Schutz)</td></tr>
<tr><td><b>MCP</b></td><td>Als Tool dauerhaft verfügbar</td><td>Zugriff auf externe Systeme (Datenbank, Browser, Jira)</td></tr></table>
<h4>Faustregeln</h4>
<ul>
<li>„Claude soll das <b>immer wissen</b>“ → CLAUDE.md</li>
<li>„Claude soll wissen, <b>wie</b> man X macht, wenn X dran ist“ → Skill</li>
<li>„Das <b>muss</b> passieren, egal was“ → Hook</li>
<li>„Claude braucht <b>Zugriff</b> auf System Y“ → MCP</li>
<li>„Das soll <b>jemand anderes</b> abarbeiten, ohne meinen Kontext zu füllen“ → Subagent</li>
</ul>
<div class="tipp"><b>Kombinieren erlaubt:</b> Ein Skill kann ein MCP-Tool nutzen, ein Subagent kann Skills verwenden. Die Features ergänzen sich.</div>`,
merke: ["CLAUDE.md = immer, Skill = bei Bedarf.", "Hook = garantiert, MCP = externer Zugriff, Subagent = eigener Kontext.", "Die Features lassen sich kombinieren."],
probier: "Schau in deine CLAUDE.md: Gibt es Abschnitte, die nur für eine bestimmte Aufgabe gelten? Die wären als Skill besser aufgehoben."
},
{
titel: "Skills teilen", min: 4,
kurz: "Vom persönlichen Skill zum Team-Standard: über das Repo, als Plugin oder unternehmensweit.",
inhalt: `
<h4>Drei Wege</h4>
<ol class="schritte">
<li><b>Im Projekt-Repo:</b> Skill in <code>.claude/skills/</code> ablegen und committen. Jeder, der das Repo nutzt, hat ihn automatisch.</li>
<li><b>Als Plugin:</b> Mehrere Skills (plus Subagents, Hooks, MCP-Server) zu einem Plugin bündeln und über einen Marketplace verteilen. Gut für Skills, die in vielen Projekten gebraucht werden.</li>
<li><b>Unternehmensweit:</b> Admins können Skills über verwaltete Einstellungen für die ganze Organisation bereitstellen.</li>
</ol>
<h4>Plugin installieren</h4>
<pre><code>/plugin marketplace add meine-firma/claude-plugins
/plugin install team-skills@meine-firma</code></pre>
<div class="tipp"><b>Bevor du teilst:</b> Teste den Skill mit ein paar typischen Aufgaben. Prüfe, ob er zuverlässig auslöst, und schreib klare Anleitungen, denn auch Kollegen sollen verstehen, was er tut.</div>
<div class="warn"><b>Vorsicht bei fremden Skills:</b> Skills können Skripte enthalten. Installiere nur Skills aus vertrauenswürdigen Quellen und schau sie dir vorher an.</div>`,
merke: ["Teilen im Team: .claude/skills/ ins Repo committen.", "Projektübergreifend teilen: als Plugin.", "Fremde Skills vor dem Installieren prüfen."],
probier: "Lege einen Skill in .claude/skills/ eines Projekts ab und committe ihn. Damit steht er allen im Team zur Verfügung."
},
{
titel: "Troubleshooting", min: 4,
kurz: "Der Skill wird nicht genutzt oder macht etwas Falsches? Hier findest du die häufigsten Ursachen.",
inhalt: `
<h4>Problem: Der Skill wird nie automatisch genutzt</h4>
<ul>
<li><b>Ursache Nr. 1: Die description ist zu vage.</b> „Hilft bei Dokumenten“ reicht nicht. Besser: „Erstellt Rechnungen als PDF. Nutze ihn, wenn der Nutzer eine Rechnung, ein Angebot oder eine Quittung erstellen möchte.“</li>
<li>Nenne die <b>Wörter, die Nutzer typischerweise verwenden</b>.</li>
<li>Prüfe, ob die Datei exakt <code>SKILL.md</code> heißt und im richtigen Ordner liegt.</li>
<li>Ist das <b>YAML-Frontmatter gültig</b>? Es muss mit <code>---</code> beginnen und enden.</li>
<li>Taucht ein neuer Skill nicht auf, lade die Skills mit <code>/reload-skills</code> neu.</li>
</ul>
<h4>Problem: Der Skill wird bei falschen Aufgaben genutzt</h4>
<ul><li>Die description ist zu breit. Grenze sie ein und schreib auch dazu, wann der Skill <i>nicht</i> passt.</li><li>Zwei Skills mit ähnlicher Beschreibung? Mach die Unterschiede deutlich.</li></ul>
<h4>Problem: Claude befolgt die Anleitung nicht richtig</h4>
<ul><li>Schreib klare, nummerierte Schritte statt Fließtext.</li><li>Füge ein konkretes Beispiel für das gewünschte Ergebnis hinzu.</li><li>Lagere starre Abläufe in Skripte aus.</li></ul>
<div class="tipp"><b>Schneller Check:</b> Frag Claude „Welche Skills stehen dir zur Verfügung?“. Fehlt deiner, liegt es an Pfad, Dateiname oder Frontmatter.</div>`,
merke: ["Meistens ist die description schuld: zu vage oder zu breit.", "Prüfe Dateiname (SKILL.md), Ordner und YAML-Frontmatter.", "Klare Schritte und Beispiele verbessern die Ausführung."],
probier: "Formuliere die description deines Skills so um, dass sie konkrete Auslöser-Wörter enthält, und teste ihn mit drei unterschiedlichen Formulierungen."
}
],

action: [
{
titel: "Lange Sessions steuern", min: 6,
kurz: "Plan Mode, Compaction und Rewind halten auch lange Arbeitssitzungen auf Kurs.",
inhalt: `
<p>Je länger eine Session läuft, desto wichtiger wird es, sie aktiv zu steuern. Drei Werkzeuge helfen dabei:</p>
<h4>1. Plan Mode für die Richtung</h4>
<p>Bevor eine große Aufgabe startet, mit <kbd>Shift</kbd>+<kbd>Tab</kbd> in den Plan Mode wechseln. Einen guten Plan zu prüfen kostet eine Minute und spart oft eine Stunde Korrekturen.</p>
<h4>2. Compaction für den Kontext</h4>
<p>Wird der Kontext voll, fasst <code>/compact</code> zusammen. Mit einer Anweisung steuerst du, was erhalten bleibt:</p>
<pre><code>/compact Behalte den Plan, offene TODOs und die Testergebnisse</code></pre>
<h4>3. Rewind für Fehltritte</h4>
<p>Claude legt automatisch <b>Checkpoints</b> an. Mit <kbd>Esc</kbd> <kbd>Esc</kbd> (bei leerer Eingabezeile) oder <code>/rewind</code> springst du zurück und wählst, ob du den <b>Code</b>, das <b>Gespräch</b> oder beides zurücksetzen willst.</p>
<div class="warn"><b>Achtung:</b> Checkpoints erfassen Dateiänderungen, die Claude mit seinen Edit-Tools gemacht hat. Was nur per Bash-Befehl passiert ist (gelöschte Dateien, Datenbank-Änderungen, Deployments), wird nicht zurückgedreht. Dafür brauchst du Git.</div>
<h4>Eng begleiten oder laufen lassen?</h4>
<div class="vergleich">
<div><b>Eng begleiten</b><p>Unklare Anforderungen, neue Codebasis, heikle Bereiche. Du prüfst jeden Schritt.</p></div>
<div><b>Autonom laufen lassen</b><p>Klares Ziel und überprüfbares Ergebnis (z. B. „alle Tests grün“). Claude arbeitet selbstständig, bis das Ziel erreicht ist.</p></div>
</div>`,
merke: ["Erst planen, dann loslegen.", "/compact mit Anweisung, was erhalten bleiben soll.", "Rewind setzt Code und Gespräch zurück, aber keine Bash-Effekte."],
probier: "Lass Claude eine Änderung machen, drück Esc Esc und setz nur den Code zurück. Das Gespräch bleibt dabei erhalten."
},
{
titel: "Eine CLAUDE.md, die befolgt wird", min: 5,
kurz: "Weniger ist mehr: Eine schlanke, präzise CLAUDE.md wirkt besser als eine lange.",
inhalt: `
<p>Viele CLAUDE.md-Dateien werden mit der Zeit immer länger, und Claude befolgt sie dann immer schlechter. Jede Zeile kostet Kontext und konkurriert um Aufmerksamkeit.</p>
<h4>So bleibt sie wirksam</h4>
<ul>
<li><b>Nur das, was Claude nicht selbst herausfindet.</b> Dass es ein React-Projekt ist, sieht Claude selbst. Dass Tests mit <code>pnpm test:unit</code> laufen, vielleicht nicht.</li>
<li><b>Konkret statt allgemein:</b> statt „Schreibe sauberen Code“ besser „Funktionen max. 40 Zeilen, keine default exports“.</li>
<li><b>Wiederkehrende Abläufe auslagern:</b> „So machen wir ein Release“ gehört in einen Skill, nicht in die CLAUDE.md.</li>
<li><b>Muss-Regeln als Hook:</b> Was nie vergessen werden darf, erzwingt ein Hook zuverlässiger als ein Satz in der CLAUDE.md.</li>
<li><b>Regelmäßig ausmisten:</b> Was nicht mehr stimmt, sofort löschen.</li>
</ul>
<h4>Andere Dateien einbinden</h4>
<pre><code>Siehe @docs/architektur.md für den Systemaufbau.</code></pre>
<p>Mit <code>@pfad</code> verweist du auf weitere Dateien, statt alles in die CLAUDE.md zu kopieren.</p>`,
merke: ["Schlank und konkret: nur das, was Claude nicht selbst sieht.", "Abläufe gehören in Skills, Muss-Regeln in Hooks.", "Regelmäßig ausmisten."],
probier: "Geh deine CLAUDE.md durch und streiche alles, was Claude auch selbst aus dem Code ablesen könnte."
},
{
titel: "Permission Modes", min: 5,
kurz: "Wie viel darf Claude ohne Nachfrage? Die Modi und Regeln bestimmen das.",
inhalt: `
<h4>Die Modi</h4>
<table class="tbl">
<tr><td><b>Standard</b> (Manual)</td><td>Fragt vor Dateiänderungen und Befehlen</td></tr>
<tr><td><b>Accept Edits</b></td><td>Dateiänderungen ohne Nachfrage, Befehle weiterhin mit Nachfrage</td></tr>
<tr><td><b>Plan Mode</b></td><td>Nur lesen und planen, keine Änderungen</td></tr>
<tr><td><b>Auto</b></td><td>Claude arbeitet ohne Rückfragen, Sicherheitsprüfungen im Hintergrund stoppen riskante Aktionen. In neueren Versionen der Startmodus, sofern verfügbar.</td></tr>
<tr><td><b>Bypass</b></td><td><code>--dangerously-skip-permissions</code> beim Start: keinerlei Prüfungen mehr. Nur in isolierten Umgebungen wie Containern nutzen!</td></tr></table>
<p>Mit <kbd>Shift</kbd>+<kbd>Tab</kbd> wechselst du während der Session zwischen den Modi.</p>
<h4>Feste Regeln in den Einstellungen</h4>
<p>In <code>.claude/settings.json</code> legst du fest, was immer erlaubt oder verboten ist:</p>
<pre><code>{
  "permissions": {
    "allow": ["Bash(npm run test *)", "Bash(git status)"],
    "deny":  ["Read(./.env)", "Bash(rm -rf *)"]
  }
}</code></pre>
<p>Der <code>*</code> steht für beliebige weitere Argumente. Mit <code>/permissions</code> siehst und bearbeitest du die Regeln in der Session.</p>
<div class="tipp"><b>Faustregel:</b> Sichere, häufige Befehle (Tests, Linter, git status) erlauben, damit du nicht ständig klicken musst. Gefährliches (Secrets lesen, Löschen, Deployen) verbieten oder immer nachfragen lassen.</div>`,
merke: ["Shift+Tab wechselt den Modus.", "allow/deny-Regeln in .claude/settings.json.", "Bypass nur in isolierten Umgebungen."],
probier: "Erlaube deinen Test-Befehl dauerhaft über /permissions und schau, wie viel flüssiger die Arbeit läuft."
},
{
titel: "Hooks in der Praxis", min: 7,
kurz: "Formatieren, schützen, Tests erzwingen: Hooks machen Regeln verbindlich.",
inhalt: `
<p>Ein Hook ist ein Shell-Befehl, der bei einem Ereignis läuft. Er bekommt Infos als JSON (z. B. welche Datei bearbeitet wird) und kann über seinen <b>Exit-Code</b> reagieren:</p>
<table class="tbl"><tr><td><code>exit 0</code></td><td>Alles okay, weiter</td></tr><tr><td><code>exit 2</code></td><td>Blockieren: Die Fehlermeldung (stderr) geht an Claude, das darauf reagiert</td></tr></table>
<h4>Beispiel 1: Nach jeder Änderung formatieren</h4>
<pre><code>{
  "hooks": {
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "hooks": [{
        "type": "command",
        "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write"
      }]
    }]
  }
}</code></pre>
<h4>Beispiel 2: .env-Dateien schützen</h4>
<pre><code>#!/bin/bash
# .claude/hooks/schuetze-env.sh  (als PreToolUse-Hook für Edit|Write)
DATEI=$(jq -r '.tool_input.file_path')
if [[ "$DATEI" == *.env* ]]; then
  echo "Änderungen an .env-Dateien sind nicht erlaubt." >&2
  exit 2
fi</code></pre>
<h4>Beispiel 3: Erst fertig, wenn Tests grün sind</h4>
<p>Ein <code>Stop</code>-Hook läuft, wenn Claude aufhören will. Schlagen die Tests fehl, gibt der Hook <code>exit 2</code> zurück, und Claude arbeitet weiter, bis alles grün ist.</p>
<div class="warn"><b>Endlosschleifen vermeiden:</b> Der Stop-Hook bekommt das Feld <code>stop_hook_active</code>. Ist es <code>true</code>, läuft Claude schon wegen des Hooks weiter. Prüf das, damit der Hook nicht ewig blockiert.</div>
<p>Eingetragen werden Hooks in <code>.claude/settings.json</code> (fürs Team) oder <code>.claude/settings.local.json</code> (nur für dich). Mit <code>/hooks</code> prüfst du, welche Hooks aktiv sind.</p>`,
merke: ["exit 2 blockiert und schickt die Meldung an Claude.", "PostToolUse zum Formatieren, PreToolUse zum Schützen, Stop zum Erzwingen von Tests.", "Bei Stop-Hooks stop_hook_active beachten."],
probier: "Richte den Prettier-Hook ein, lass Claude absichtlich unformatierten Code schreiben und schau, was passiert."
},
{
titel: "Geplante Aufgaben & Headless Mode", min: 5,
kurz: "Claude ohne Chat-Fenster: in Skripten, Pipelines und nach Zeitplan.",
inhalt: `
<h4>Headless Mode</h4>
<p>Mit <code>-p</code> läuft Claude ohne interaktive Oberfläche: Prompt rein, Ergebnis raus. Ideal für Skripte und CI.</p>
<pre><code># Einfache Frage
claude -p "Fasse die Änderungen der letzten 5 Commits zusammen"

# Eingabe per Pipe
git diff | claude -p "Schreibe eine Commit-Message dafür"

# Maschinenlesbar und mit eingeschränkten Tools
claude -p "Finde ungenutzte Funktionen" \\
  --output-format json \\
  --allowedTools "Read,Grep,Glob"</code></pre>
<div class="tipp"><b>Sicherheit:</b> Da niemand Nachfragen beantworten kann, gibst du mit <code>--allowedTools</code> gezielt frei, was Claude darf. So wenig wie möglich, so viel wie nötig.</div>
<h4>Geplante Aufgaben: Claude nach Zeitplan</h4>
<p>Mit <code>/schedule</code> richtest du <b>geplante Aufgaben</b> ein (früher „Routines“ genannt): Agenten, die regelmäßig in der Cloud laufen, z. B.</p>
<ul><li>jeden Morgen offene Issues sortieren,</li><li>jeden Freitag Abhängigkeiten auf Updates prüfen,</li><li>nachts fehlgeschlagene Tests analysieren.</li></ul>
<p>Für Wiederholungen innerhalb einer laufenden Session gibt es <code>/loop</code>, z. B. „prüfe alle 5 Minuten den Build“.</p>`,
merke: ["claude -p = headless, ideal für Skripte und CI.", "--allowedTools begrenzt, was Claude darf.", "/schedule für geplante Aufgaben in der Cloud."],
probier: "Führe git log --oneline -10 | claude -p \"Was wurde zuletzt gemacht?\" in einem Projekt aus."
},
{
titel: "GitHub Actions & Code Review", min: 5,
kurz: "Claude im Team-Workflow: auf @claude reagieren und Pull Requests automatisch reviewen.",
inhalt: `
<h4>Einrichten</h4>
<p>Am schnellsten geht es direkt aus Claude Code heraus:</p>
<pre><code>/install-github-app</code></pre>
<p>Der Assistent installiert die GitHub-App, hinterlegt den API-Key als Secret und legt einen Workflow an. Dahinter steckt die Action <code>anthropics/claude-code-action</code>.</p>
<h4>Was dann möglich ist</h4>
<ul>
<li><b>@claude in Issues und PRs:</b> „@claude behebe diesen Bug“ → Claude erstellt einen Branch mit Fix und öffnet einen PR.</li>
<li><b>Automatisches Review:</b> Bei jedem neuen Pull Request kommentiert Claude Bugs, Risiken und Verbesserungen.</li>
<li><b>Fragen zum Code:</b> „@claude wie hängt dieses Modul mit der API zusammen?“</li>
</ul>
<h4>Die CLAUDE.md gilt auch hier</h4>
<p>Claude in GitHub Actions liest dieselbe CLAUDE.md wie lokal. Review-Regeln wie „Achte besonders auf fehlende Tests“ wirken also auch dort.</p>
<div class="tipp"><b>Mensch bleibt im Loop:</b> Claudes PRs werden wie jeder andere PR reviewt und gemerged, nicht automatisch.</div>`,
merke: ["/install-github-app richtet alles ein.", "@claude in Issues/PRs startet Claude in GitHub.", "Die CLAUDE.md steuert auch dort das Verhalten."],
probier: "Richte die GitHub-App in einem Test-Repo ein und schreib in einem Issue „@claude“ mit einer kleinen Aufgabe."
},
{
titel: "Unbeaufsichtigten Läufen vertrauen", min: 5,
kurz: "Wie du sicherstellst, dass Claudes Arbeit stimmt, auch wenn du nicht zugesehen hast.",
inhalt: `
<p>Je selbstständiger Claude arbeitet, desto wichtiger wird die Frage: <b>Woher weißt du, dass das Ergebnis stimmt?</b> Die Antwort ist nicht „blind vertrauen“, sondern „überprüfbar machen“.</p>
<h4>Fünf Bausteine</h4>
<ol class="schritte">
<li><b>Klares Ziel:</b> „Fertig heißt: alle Tests grün, Linter ohne Fehler, Build läuft.“</li>
<li><b>Automatische Prüfung:</b> Ein Stop-Hook lässt Claude erst aufhören, wenn die Tests bestehen.</li>
<li><b>Beweise verlangen:</b> „Zeig mir am Ende die Testausgabe“ statt „Ich habe es getestet“.</li>
<li><b>Begrenzte Rechte:</b> Nur die Tools freigeben, die nötig sind. Am besten auf einem eigenen Branch oder in einem Worktree arbeiten.</li>
<li><b>Ergebnis prüfen:</b> Den Diff durchsehen, eventuell per Review-Subagent mit frischem Blick.</li>
</ol>
<div class="warn"><b>Typische Fallen:</b> Tests, die angepasst werden, damit sie grün sind, statt den Code zu fixen. Ignorierte Fehler. „TODO“ statt Implementierung. Darauf solltest du beim Review besonders achten. Am besten schreibst du in die Anweisung, dass Tests nicht verändert werden dürfen.</div>`,
merke: ["Überprüfbar machen statt blind vertrauen.", "Stop-Hook + Tests = automatisches Qualitäts-Gate.", "Den Diff immer selbst ansehen, vor allem bei geänderten Tests."],
probier: "Gib Claude eine Aufgabe mit klarer Definition von „fertig“ und lass es am Ende die Testausgabe als Beweis zeigen."
},
{
titel: "Plugins: dein Setup fürs Team", min: 5,
kurz: "Skills, Subagents, Hooks und MCP-Server als ein Paket, mit einem Befehl installiert.",
inhalt: `
<p>Du hast dir ein gutes Setup gebaut: ein paar Skills, einen Review-Subagent, Hooks und MCP-Server. Ein <b>Plugin</b> bündelt das alles, damit dein Team es nicht mühsam nachbauen muss.</p>
<h4>Aufbau</h4>
<pre><code>team-setup/
├── .claude-plugin/
│   └── plugin.json      ← Name, Version, Beschreibung
├── skills/
│   └── release-notes/SKILL.md
├── agents/
│   └── code-reviewer.md
├── hooks/
│   └── hooks.json
└── .mcp.json            ← MCP-Server</code></pre>
<h4>Verteilen über einen Marketplace</h4>
<p>Ein Marketplace ist ein Git-Repo, das Plugins auflistet. Das Team fügt ihn einmal hinzu:</p>
<pre><code>/plugin marketplace add meine-firma/claude-plugins
/plugin install team-setup@meine-firma</code></pre>
<p>Mit <code>/plugin</code> siehst du alle installierten Plugins und kannst sie aktivieren, deaktivieren oder entfernen.</p>
<div class="tipp"><b>Wann Plugin, wann Repo?</b> Gilt etwas nur für ein Projekt, reicht der <code>.claude/</code>-Ordner im Repo. Soll es in vielen Projekten gelten, ist ein Plugin besser.</div>`,
merke: ["Ein Plugin bündelt Skills, Subagents, Hooks und MCP.", "Verteilung über einen Marketplace (Git-Repo).", "/plugin zum Verwalten."],
probier: "Schau mit /plugin, welche Marketplaces und Plugins bereits verfügbar sind."
}
]
};

const GLOSSAR = [
  ["Agent", "Eine KI, die nicht nur antwortet, sondern selbstständig handelt: Dateien lesen, Code ändern, Befehle ausführen."],
  ["Agentischer Loop", "Der Kreislauf aus Kontext sammeln, Handeln und Prüfen, bis eine Aufgabe erledigt ist."],
  ["Kontextfenster", "Claudes Arbeitsgedächtnis in einer Session. Es ist begrenzt."],
  ["Token", "Die Einheit, in der Text gemessen wird. Ungefähr ein Wortteil."],
  ["CLAUDE.md", "Datei mit Projekt-Anweisungen, die in jeder Session automatisch geladen wird."],
  ["Plan Mode", "Modus, in dem Claude nur liest und plant, ohne etwas zu ändern. Wechsel mit Shift+Tab."],
  ["Auto Mode", "Modus, in dem Claude ohne Rückfragen arbeitet und Sicherheitsprüfungen riskante Aktionen stoppen."],
  ["Compaction", "Zusammenfassen des bisherigen Verlaufs, um Kontext freizumachen (/compact)."],
  ["Checkpoint / Rewind", "Automatische Zwischenstände, zu denen du mit Esc Esc zurückspringen kannst."],
  ["Skill", "Ordner mit SKILL.md: Know-how für bestimmte Aufgaben, das bei Bedarf geladen wird."],
  ["Progressive Disclosure", "Prinzip, Informationen erst dann zu laden, wenn sie gebraucht werden."],
  ["Subagent", "Helfer mit eigenem Kontextfenster für abgeschlossene Teilaufgaben."],
  ["MCP", "Model Context Protocol: Standard zum Anbinden externer Tools und Datenquellen."],
  ["Hook", "Befehl, der automatisch bei einem Ereignis läuft. Wird garantiert ausgeführt."],
  ["Headless Mode", "Claude ohne Oberfläche ausführen, mit claude -p, z. B. in Skripten."],
  ["Geplante Aufgabe", "Ein Agent, der nach Zeitplan in der Cloud läuft (/schedule, früher „Routine“)."],
  ["Plugin", "Paket aus Skills, Subagents, Hooks und MCP-Servern zum Teilen."],
  ["Permission Mode", "Legt fest, was Claude ohne Nachfrage darf."]
];
