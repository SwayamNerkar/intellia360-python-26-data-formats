import { PRACTICE_QUESTION_BANK } from './practiceBank.js';

export const STORY_SLIDES = [
  {
    id: 1,
    audioKey: 'story_1',
    sceneEmoji: '⚙️',
    sceneTag: 'Engine Core',
    sceneBadge: 'CSV vs JSON',
    sceneSub: 'Structured data powers Byte’s Data Engine',
    title: 'Welcome to Byte’s Data Engine!',
    body: 'Byte’s Data Engine receives thousands of game logs, high scores, and robot configs every second. To keep everything organized, Python uses two superstar data formats: CSV for flat tables and JSON for structured objects!',
    quote: 'CSV is for tidy tables; JSON is for rich, nested trees!',
    bubble: 'Let’s power up the engine and decode both formats!',
    codePeek: [
      '# Two universal data formats:',
      '# scores.csv  -> flat rows & columns',
      '# config.json -> nested keys & lists'
    ]
  },
  {
    id: 2,
    audioKey: 'story_2',
    sceneEmoji: '📊',
    sceneTag: 'CSV Tables',
    sceneBadge: 'name,score,level',
    sceneSub: 'Comma-Separated Values in rows & columns',
    title: 'CSV: Rows & Columns',
    body: 'CSV stands for Comma-Separated Values. Line 1 is usually the header row naming each column, and every line after it is one data row with commas separating the cells.',
    quote: 'Every line is a row; every comma marks the next column!',
    bubble: 'Just like a spreadsheet saved as plain text!',
    codePeek: [
      'name,score,level',
      'Ada,98,5',
      'Byte,120,6'
    ],
    interactiveTest: {
      prompt: 'Quick Check: How many columns are in "Ada,98,5"?',
      options: [
        { label: '3 columns', valid: true, msg: 'Spot on! Ada, 98, and 5 are 3 comma-separated columns.' },
        { label: '2 columns', valid: false, msg: 'Count again! There are 2 commas, which split 3 values.' },
        { label: '1 column', valid: false, msg: 'Commas separate multiple columns on each line.' }
      ]
    }
  },
  {
    id: 3,
    audioKey: 'story_3',
    sceneEmoji: '📋',
    sceneTag: 'csv.reader()',
    sceneBadge: "['Ada', '98', '5']",
    sceneSub: 'Reading CSV rows as Python lists of strings',
    title: 'Reading CSV with csv.reader()',
    body: 'Python’s built-in csv module makes reading tables easy! csv.reader(f) gives you each row as a Python list of strings. Remember: even numbers like "98" arrive as strings, so use int() for math!',
    quote: 'csv.reader() turns each line into a list of strings!',
    bubble: 'Row 0 is the header, and row[1] is a string until you cast it!',
    codePeek: [
      'import csv',
      'with open("scores.csv", "r") as f:',
      '    for row in csv.reader(f):',
      '        print(row[0], row[1])'
    ]
  },
  {
    id: 4,
    audioKey: 'story_4',
    sceneEmoji: '🗂️',
    sceneTag: 'csv.DictReader()',
    sceneBadge: "row['score']",
    sceneSub: 'Using column names instead of index numbers',
    title: 'Header Keys with DictReader',
    body: 'Tired of guessing whether score is row[1] or row[2]? csv.DictReader(f) automatically uses the header row as dictionary keys, so you can write row["name"] and row["score"] cleanly!',
    quote: 'DictReader lets you ask for columns by name, not number!',
    bubble: 'Readable code is happy code in Byte’s Data Engine!',
    codePeek: [
      'import csv',
      'with open("scores.csv", "r") as f:',
      '    for row in csv.DictReader(f):',
      '        print(row["name"], row["score"])'
    ],
    interactiveTest: {
      prompt: 'Quick Check: With DictReader, how do you read the "score" column?',
      options: [
        { label: 'row["score"]', valid: true, msg: 'Yes! DictReader maps each header name to its cell value.' },
        { label: 'row(score)', valid: false, msg: 'Dictionaries use square brackets ["score"], not parentheses.' },
        { label: 'score[row]', valid: false, msg: 'The row dict comes first: row["score"].' }
      ]
    }
  },
  {
    id: 5,
    audioKey: 'story_5',
    sceneEmoji: '🧩',
    sceneTag: 'JSON Syntax',
    sceneBadge: '{ "active": true }',
    sceneSub: 'Objects {}, arrays [], double quotes, and null',
    title: 'JSON Syntax Rules',
    body: 'JSON (JavaScript Object Notation) is the web’s favorite format for nested data! Keys and strings MUST use double quotes (" "), objects use {}, arrays use [], and booleans/nothing are lowercase true, false, and null.',
    quote: 'Double quotes only, no trailing commas, and lowercase true/false/null!',
    bubble: 'Careful—Python uses True/None, but JSON uses true/null!',
    codePeek: [
      '{',
      '  "bot": "Byte",',
      '  "online": true,',
      '  "badge": null,',
      '  "skills": ["csv", "json"]',
      '}'
    ],
    interactiveTest: {
      prompt: 'Quick Check: Which JSON snippet is 100% valid?',
      options: [
        { label: '{"ok": true}', valid: true, msg: 'Correct! Double quotes and lowercase true!' },
        { label: "{'ok': True}", valid: false, msg: 'JSON forbids single quotes and capitalized True!' },
        { label: '{"ok": true,}', valid: false, msg: 'Watch out! JSON does not allow trailing commas.' }
      ]
    }
  },
  {
    id: 6,
    audioKey: 'story_6',
    sceneEmoji: '🔓',
    sceneTag: 'json.loads() & load()',
    sceneBadge: 'JSON -> Python',
    sceneSub: 'Parsing JSON strings and files into dicts & lists',
    title: 'Parsing with json.loads() & load()',
    body: 'To decode JSON into Python, import json! Use json.loads(text) ("load string") for a JSON string in memory, or json.load(file) for an open .json file. JSON {} becomes a dict, [] becomes a list, and true/null become True/None!',
    quote: 'loads() reads a string; load() reads an open file!',
    bubble: 'That extra "s" in loads() stands for String!',
    codePeek: [
      'import json',
      'raw = \'{"bot": "Byte", "xp": 50}\'',
      'data = json.loads(raw)',
      'print(data["bot"], data["xp"] + 10)'
    ]
  },
  {
    id: 7,
    audioKey: 'story_7',
    sceneEmoji: '💾',
    sceneTag: 'json.dumps() & dump()',
    sceneBadge: 'Python -> JSON',
    sceneSub: 'Serializing Python dicts & lists back to JSON',
    title: 'Saving with json.dumps() & dump()',
    body: 'Need to send or save Python data? json.dumps(obj, indent=2) ("dump string") turns a Python dict or list into a neatly formatted JSON string, while json.dump(obj, file, indent=2) writes it straight into a file!',
    quote: 'dumps() makes a JSON string; dump() writes to a file!',
    bubble: 'indent=2 makes your JSON look crisp and human-readable!',
    codePeek: [
      'import json',
      'state = {"bot": "Byte", "ready": True}',
      'text = json.dumps(state, indent=2)',
      'print(text)'
    ]
  },
  {
    id: 8,
    audioKey: 'story_8',
    sceneEmoji: '🚀',
    sceneTag: 'Lab Ready!',
    sceneBadge: 'Engine Online!',
    sceneSub: 'Step into Byte’s Data Engine Simulation Lab',
    title: 'Engine Core Online!',
    body: 'Awesome work! You now know how Byte’s Data Engine reads CSV tables with csv.reader() and DictReader, and converts JSON with json.loads() and json.dumps(). Step into the Simulation Lab to test your skills!',
    quote: 'Pick CSV for flat tables, JSON for nested data, and Python to master both!',
    bubble: 'Let’s head into Byte’s Data Engine Lab!',
    codePeek: [
      '# Ready for the Lab:',
      'import csv, json',
      'print("Byte Data Engine: ONLINE!")'
    ]
  }
];

/* =========================================================================
   SIMULATION LAB DATA (6 Interactive Labs across 3 Stations)
   ========================================================================= */

// Lab 1: JSON/CSV Mapping Slot Challenge
export const FORMAT_SLOT_ROUNDS = [
  {
    id: 'slot_1',
    level: 'Level 1 · Core Functions',
    title: 'Match Each Engine Task to Its Python Tool',
    hint: 'Remember: "s" in loads/dumps means string; DictReader reads CSV columns by header name.',
    tokens: ['json.loads()', 'json.dumps()', 'csv.reader()', 'csv.DictReader()'],
    slots: [
      { slotName: 'parse_json_str', expectedValue: 'json.loads()', dataType: 'json', clue: 'Turn a JSON string into a Python dict/list' },
      { slotName: 'make_json_str', expectedValue: 'json.dumps()', dataType: 'json', clue: 'Turn a Python dict/list into a JSON string' },
      { slotName: 'read_csv_lists', expectedValue: 'csv.reader()', dataType: 'csv', clue: 'Read each CSV row as a list of strings' },
      { slotName: 'read_csv_dicts', expectedValue: 'csv.DictReader()', dataType: 'dict', clue: 'Read each CSV row as a dict using headers' }
    ]
  },
  {
    id: 'slot_2',
    level: 'Level 2 · JSON vs Python',
    title: 'Match JSON Values to Their Python Equivalents',
    hint: 'JSON uses lowercase true, false, null and double quotes; Python uses True, False, None.',
    tokens: ['true', 'null', '"Byte"', '[1, 2]'],
    slots: [
      { slotName: 'py_True', expectedValue: 'true', dataType: 'json', clue: 'How Python True is written in JSON' },
      { slotName: 'py_None', expectedValue: 'null', dataType: 'json', clue: 'How Python None is written in JSON' },
      { slotName: 'py_str', expectedValue: '"Byte"', dataType: 'str', clue: 'JSON string (must use double quotes)' },
      { slotName: 'py_list', expectedValue: '[1, 2]', dataType: 'list', clue: 'JSON array matching a Python list' }
    ]
  },
  {
    id: 'slot_3',
    level: 'Level 3 · File Operations',
    title: 'Match File I/O Tools to Their Purpose',
    hint: 'json.load / json.dump work with open files (no "s"); writerow writes one CSV row.',
    tokens: ['json.load(f)', 'json.dump(d, f)', 'writer.writerow()', 'indent=2'],
    slots: [
      { slotName: 'read_json_file', expectedValue: 'json.load(f)', dataType: 'json', clue: 'Read JSON directly from an open file f' },
      { slotName: 'write_json_file', expectedValue: 'json.dump(d, f)', dataType: 'json', clue: 'Write Python dict d into open file f' },
      { slotName: 'write_csv_row', expectedValue: 'writer.writerow()', dataType: 'csv', clue: 'Write one list row to a CSV file' },
      { slotName: 'pretty_print', expectedValue: 'indent=2', dataType: 'dict', clue: 'Format JSON across lines with 2 spaces' }
    ]
  }
];

// Lab 2: Live JSON & CSV Data Converter Presets
export const FORMAT_CONVERTER_PRESETS = [
  { id: 'bot', name: 'Byte', score: 120, active: true },
  { id: 'ada', name: 'Ada', score: 98, active: true },
  { id: 'nova', name: 'Nova', score: 75, active: false }
];

// Lab 3: CSV vs JSON Sorter
export const FORMAT_SORT_CARDS = [
  { id: 'c1', text: 'name,score,level', answer: 'csv', note: 'Comma-separated header row in a CSV table.' },
  { id: 'c2', text: '{"bot": "Byte", "xp": 50}', answer: 'json', note: 'Curly-brace key-value object in JSON.' },
  { id: 'c3', text: 'csv.DictReader(f)', answer: 'csv', note: 'Reads CSV rows into dictionaries by column header.' },
  { id: 'c4', text: 'json.loads(raw_text)', answer: 'json', note: 'Parses a JSON string into Python dicts or lists.' },
  { id: 'c5', text: '{"online": true, "err": null}', answer: 'json', note: 'Uses JSON lowercase true and null.' },
  { id: 'c6', text: 'Ada,98,5', answer: 'csv', note: 'A flat comma-separated data row.' },
  { id: 'c7', text: 'json.dumps(data, indent=2)', answer: 'json', note: 'Pretty-prints Python data as a JSON string.' },
  { id: 'c8', text: 'writer.writerow(["Ada", 98])', answer: 'csv', note: 'Writes a single list row to a .csv file.' }
];

// Lab 4: Data Format Detective
export const FORMAT_DETECTIVE_CASES = [
  {
    id: 'det_1',
    difficulty: 'Case 1 · Easy',
    suspect: 'scores.csv',
    code: ['name,score,level', 'Ada,98,5', 'Byte,120,6'],
    answer: 'csv',
    clue: 'Look at the first line of column headers and commas separating flat values.',
    explanation: 'This is CSV (Comma-Separated Values)—flat rows and columns with a header line.'
  },
  {
    id: 'det_2',
    difficulty: 'Case 2 · Easy',
    suspect: 'payload',
    code: ['{', '  "bot": "Byte",', '  "active": true,', '  "badge": null', '}'],
    answer: 'json',
    clue: 'Notice the double quotes, curly braces {}, and lowercase true / null.',
    explanation: 'This is valid JSON! Lowercase true and null with double quotes are classic JSON markers.'
  },
  {
    id: 'det_3',
    difficulty: 'Case 3 · Medium',
    suspect: 'parsed_row',
    code: ["{'name': 'Ada', 'score': '98', 'active': True}"],
    answer: 'dict',
    clue: 'Look at the single quotes and capitalized True—that is NOT valid JSON!',
    explanation: 'This is a Python dictionary (dict), using single quotes and Python’s capitalized True.'
  },
  {
    id: 'det_4',
    difficulty: 'Case 4 · Medium',
    suspect: 'csv_row',
    code: ["['Byte', '120', '6']"],
    answer: 'list',
    clue: 'Square brackets with string items—this is what csv.reader() gives for each row!',
    explanation: 'This is a Python list of strings, just like a row returned by csv.reader().'
  },
  {
    id: 'det_5',
    difficulty: 'Case 5 · Hard',
    suspect: 'nested_api',
    code: ['{', '  "engine": "Byte",', '  "ports": [8080, 9090]', '}'],
    answer: 'json',
    clue: 'Double-quoted keys with a nested array [8080, 9090] inside curly braces.',
    explanation: 'This is JSON—perfect for nested objects and arrays.'
  }
];

// Lab 5: Fix the JSON/CSV Bug
export const FORMAT_BUG_CHALLENGES = [
  {
    id: 'bug_1',
    title: 'Bug 1: Single Quotes in JSON',
    buggyCode: "raw = \"{'bot': 'Byte'}\"\ndata = json.loads(raw)",
    errorMsg: 'JSONDecodeError: Expecting property name enclosed in double quotes',
    hint: 'JSON strictly requires double quotes (") around keys and string values.',
    options: [
      { label: 'raw = \'{"bot": "Byte"}\'', correct: true, feedback: 'Fixed! Double quotes inside single quotes make valid JSON.' },
      { label: 'raw = "{bot: Byte}"', correct: false, feedback: 'JSON keys and strings still need double quotes!' },
      { label: 'data = json.dumps(raw)', correct: false, feedback: 'dumps() turns a string into a JSON string, it does not parse it.' }
    ],
    expectedFix: 'raw = \'{"bot": "Byte"}\''
  },
  {
    id: 'bug_2',
    title: 'Bug 2: Trailing Comma in JSON',
    buggyCode: 'text = \'{"xp": 50, "ok": true,}\'\ndata = json.loads(text)',
    errorMsg: 'JSONDecodeError: Illegal trailing comma before closing brace',
    hint: 'Remove the comma right after true before the closing }.',
    options: [
      { label: 'text = \'{"xp": 50, "ok": true}\'', correct: true, feedback: 'Awesome! Removing the trailing comma makes it valid JSON.' },
      { label: 'text = \'{"xp": 50, "ok": True,}\'', correct: false, feedback: 'True is Python, and the trailing comma is still there!' },
      { label: 'text = \'{"xp": 50; "ok": true}\'', correct: false, feedback: 'JSON separates pairs with commas, not semicolons.' }
    ],
    expectedFix: 'text = \'{"xp": 50, "ok": true}\''
  },
  {
    id: 'bug_3',
    title: 'Bug 3: Python True/None in JSON',
    buggyCode: 'cfg = \'{"sound": True, "err": None}\'\njson.loads(cfg)',
    errorMsg: 'JSONDecodeError: Expecting value (True/None are not JSON)',
    hint: 'In JSON, True becomes true and None becomes null.',
    options: [
      { label: 'cfg = \'{"sound": true, "err": null}\'', correct: true, feedback: 'Squashed! JSON uses lowercase true and null.' },
      { label: 'cfg = \'{"sound": "True", "err": "None"}\'', correct: false, feedback: 'Putting quotes turns them into strings instead of boolean/null.' },
      { label: 'cfg = \'{"sound": TRUE, "err": NULL}\'', correct: false, feedback: 'JSON requires lowercase true and null.' }
    ],
    expectedFix: 'cfg = \'{"sound": true, "err": null}\''
  },
  {
    id: 'bug_4',
    title: 'Bug 4: String Math from CSV',
    buggyCode: "row = {'score': '45'}\nprint(row['score'] + 5)",
    errorMsg: "TypeError: can only concatenate str (not 'int') to str",
    hint: 'CSV values are strings! Convert row[\'score\'] with int() first.',
    options: [
      { label: "print(int(row['score']) + 5)", correct: true, feedback: 'Nice! int(\'45\') + 5 cleanly outputs 50.' },
      { label: "print(str(row['score']) + 5)", correct: false, feedback: 'str() keeps it a string, so + 5 still causes a TypeError.' },
      { label: "print(json.loads(row) + 5)", correct: false, feedback: 'row is already a dict, not a JSON string.' }
    ],
    expectedFix: "print(int(row['score']) + 5)"
  },
  {
    id: 'bug_5',
    title: 'Bug 5: json.load() vs json.loads()',
    buggyCode: "raw = '{\"level\": 3}'\ndata = json.load(raw)",
    errorMsg: "AttributeError: 'str' object has no attribute 'read'",
    hint: 'raw is a string, not a file! Use the function with "s" for string.',
    options: [
      { label: 'data = json.loads(raw)', correct: true, feedback: 'Spot on! json.loads() parses a JSON string in memory.' },
      { label: 'data = json.dump(raw)', correct: false, feedback: 'json.dump() writes to a file.' },
      { label: 'data = csv.reader(raw)', correct: false, feedback: 'raw is JSON, not CSV.' }
    ],
    expectedFix: 'data = json.loads(raw)'
  }
];

// Lab 6: Guess the Parsed Output
export const FORMAT_OUTPUT_CHALLENGES = [
  {
    id: 'out_1',
    title: 'Trace 1: json.loads() Dict Lookup',
    code: [
      'import json',
      'raw = \'{"bot": "Byte", "xp": 40}\'',
      'd = json.loads(raw)',
      'print(d["xp"] + 15)'
    ],
    hint: 'JSON numbers parse into real Python ints, so 40 + 15 is math!',
    options: ['55', '4015', 'TypeError', '{"xp": 55}'],
    correctIndex: 0,
    explanation: 'json.loads() parses 40 as an int, so d["xp"] + 15 outputs 55.'
  },
  {
    id: 'out_2',
    title: 'Trace 2: csv.DictReader() Row Access',
    code: [
      'import csv',
      'lines = ["name,score", "Ada,98", "Byte,120"]',
      'rows = list(csv.DictReader(lines))',
      'print(rows[1]["name"], rows[1]["score"])'
    ],
    hint: 'DictReader skips the header for data rows: rows[0] is Ada, rows[1] is Byte.',
    options: ['Byte 120', 'Ada 98', 'name score', 'IndexError'],
    correctIndex: 0,
    explanation: 'rows[1] is the second data row (Byte), so it prints Byte 120.'
  },
  {
    id: 'out_3',
    title: 'Trace 3: json.dumps() Boolean & None',
    code: [
      'import json',
      'cfg = {"ok": True, "err": None}',
      'print(json.dumps(cfg))'
    ],
    hint: 'json.dumps() converts True -> true, None -> null, and uses double quotes.',
    options: [
      '{"ok": true, "err": null}',
      "{'ok': True, 'err': None}",
      '{"ok": True, "err": None}',
      '{"ok": "true", "err": "null"}'
    ],
    correctIndex: 0,
    explanation: 'json.dumps() serializes Python True/None into lowercase JSON true/null with double quotes.'
  },
  {
    id: 'out_4',
    title: 'Trace 4: Nested JSON Array',
    code: [
      'import json',
      'raw = \'{"tags": ["csv", "json", "py"]}\'',
      'd = json.loads(raw)',
      'print(d["tags"][-1])'
    ],
    hint: 'Index [-1] gets the last item of the parsed Python list.',
    options: ['py', 'csv', 'json', '["csv", "json", "py"]'],
    correctIndex: 0,
    explanation: 'd["tags"] is ["csv", "json", "py"], and [-1] is the last item: py.'
  },
  {
    id: 'out_5',
    title: 'Trace 5: csv.reader() String Repeat Trap',
    code: [
      'import csv',
      'rows = list(csv.reader(["Ada,10"]))',
      'print(rows[0][1] * 2)'
    ],
    hint: 'csv.reader() returns "10" as a string, and "10" * 2 repeats the string!',
    options: ['1010', '20', 'AdaAda', 'TypeError'],
    correctIndex: 0,
    explanation: 'rows[0][1] is the string "10", so "10" * 2 outputs 1010 (not 20)!'
  }
];

/* =========================================================================
   10 PRACTICE GALAXY WORLDS
   ========================================================================= */

export const PRACTICE_WORLDS = [
  { id: 0, name: 'CSV Basics Bay', icon: '📊', range: 'Easy · W1' },
  { id: 1, name: 'Reader Reef', icon: '📋', range: 'Easy · W2' },
  { id: 2, name: 'DictReader Dock', icon: '🗂️', range: 'Easy · W3' },
  { id: 3, name: 'JSON Syntax Station', icon: '🧩', range: 'Medium · W4' },
  { id: 4, name: 'Loads Lagoon', icon: '🔓', range: 'Medium · W5' },
  { id: 5, name: 'Dumps Dome', icon: '📦', range: 'Medium · W6' },
  { id: 6, name: 'File Vault', icon: '💾', range: 'Medium · W7' },
  { id: 7, name: 'Nested Nebula', icon: '🌌', range: 'Hard · W8' },
  { id: 8, name: 'Format Bridge', icon: '🌉', range: 'Hard · W9' },
  { id: 9, name: 'Engine Boss Core', icon: '⚙️', range: 'Hard · W10' }
];

export function makeQuestion(worldIndex, qIndex) {
  const worldQuestions = PRACTICE_QUESTION_BANK[worldIndex] || PRACTICE_QUESTION_BANK[0];
  return worldQuestions[qIndex % worldQuestions.length];
}
