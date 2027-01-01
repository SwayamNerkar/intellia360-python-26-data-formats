/* =========================================================================
   100 DISTINCT PYTHON DATA FORMATS QUESTIONS (10 WORLDS x 10 UNIQUE QUESTIONS)
   Topic: 26 Data Formats — Byte's Data Engine
   Progression: Easy (W1-W3) -> Medium (W4-W7) -> Hard (W8-W10)
   ========================================================================= */

export function toSpokenPython(text) {
  return String(text)
    .replace(/\.csv\b/g, ' dot C S V')
    .replace(/\.json\b/g, ' dot J S O N')
    .replace(/\bcsv\.reader\(\)/g, 'C S V dot reader')
    .replace(/\bcsv\.DictReader\(\)/g, 'C S V dot DictReader')
    .replace(/\bjson\.loads\(\)/g, 'J S O N dot loads')
    .replace(/\bjson\.load\(\)/g, 'J S O N dot load')
    .replace(/\bjson\.dumps\(\)/g, 'J S O N dot dumps')
    .replace(/\bjson\.dump\(\)/g, 'J S O N dot dump')
    .replace(/\bDictReader\b/g, 'Dict Reader')
    .replace(/\bprint\(([^)]*)\)/g, 'print $1')
    .replace(/==/g, 'double equals')
    .replace(/=/g, ' equals ')
    .replace(/"([^"]*)"/g, 'quotes $1 quotes')
    .replace(/'([^']*)'/g, 'quotes $1 quotes')
    .replace(/\s+/g, ' ')
    .trim();
}

const RAW_WORLDS_QUESTIONS = [
  // ================= WORLD 0 (W1): CSV BASICS & ROWS (Easy) =================
  [
    {
      prompt: "What does CSV stand for in Byte's Data Engine?",
      hint: "Look at how items on each line are separated: Ada,98,5.",
      options: ["Comma-Separated Values", "Coded System Variables", "Computer Serial Vector", "Central Storage Vault"],
      correctIndex: 0,
      diagramData: { varName: "scores.csv", valueDisplay: "Ada,98,5", dataType: "csv", hideTypeBadge: true, codeLines: ["name,score,level", "Ada,98,5"] },
      explanation: "CSV stands for Comma-Separated Values—each value in a row is separated by a comma."
    },
    {
      prompt: "In a CSV file, what does each line represent?",
      hint: "Think of a spreadsheet table going from top to bottom.",
      options: ["One row (record) of data", "One Python function", "One random comment", "One JSON dictionary"],
      correctIndex: 0,
      diagramData: { varName: "row 1", valueDisplay: "Byte,120", dataType: "csv", hideTypeBadge: true, codeLines: ["player,xp", "Byte,120", "Maya,150"] },
      explanation: "Each line in a CSV file represents a single row or record in the table."
    },
    {
      prompt: "What is the first line of a standard CSV file usually used for?",
      hint: "In 'name,score,level', what do those words describe?",
      options: ["Column headers (field names)", "The grand total", "Python import statements", "Closing brackets"],
      correctIndex: 0,
      diagramData: { varName: "header", valueDisplay: "name,score", dataType: "csv", hideTypeBadge: true, codeLines: ["name,score,level", "Leo,85,3"] },
      explanation: "The first line of a CSV file usually holds the column headers naming each field."
    },
    {
      prompt: "How many columns are in the CSV row: 'Ada,98,5,True'?",
      hint: "Count the values separated by commas.",
      options: ["4 columns", "3 columns", "2 columns", "5 columns"],
      correctIndex: 0,
      diagramData: { varName: "row", valueDisplay: "4 values", dataType: "csv", hideTypeBadge: true, codeLines: ["Ada,98,5,True"] },
      explanation: "There are 4 comma-separated values: Ada, 98, 5, and True."
    },
    {
      prompt: "Which file extension is used for Comma-Separated Values files?",
      hint: "It matches the 3-letter abbreviation of Comma-Separated Values.",
      options: [".csv", ".json", ".py", ".txt"],
      correctIndex: 0,
      diagramData: { varName: "filename", valueDisplay: "data.csv", dataType: "csv", hideTypeBadge: true, codeLines: ["# Save table as data.csv"] },
      explanation: "CSV files use the .csv file extension."
    },
    {
      prompt: "Which tool can open a .csv file just like a table?",
      hint: "CSV stores flat rows and columns.",
      options: ["A spreadsheet app (like Excel or Sheets)", "An audio mixer", "A 3D game engine only", "A video player"],
      correctIndex: 0,
      diagramData: { varName: "table", valueDisplay: "rows x cols", dataType: "csv", hideTypeBadge: true, codeLines: ["item,price", "bolt,2.5", "gear,4.0"] },
      explanation: "Spreadsheets like Excel and Google Sheets open .csv files directly as rows and columns."
    },
    {
      prompt: "What character separates columns in a standard CSV file?",
      hint: "The 'C' in CSV stands for this punctuation mark.",
      options: ["A comma (,)", "A curly brace ({)", "A semicolon only (;)", "A hash (#)"],
      correctIndex: 0,
      diagramData: { varName: "delimiter", valueDisplay: ",", dataType: "csv", hideTypeBadge: true, codeLines: ["bot,power", "Byte,100"] },
      explanation: "Standard CSV uses a comma (,) to separate values in each row."
    },
    {
      prompt: "Why is CSV best for flat tables instead of deeply nested trees?",
      hint: "Every row in CSV has the same fixed columns.",
      options: ["CSV only stores flat rows and columns", "CSV cannot store numbers", "CSV only works in browsers", "CSV requires curly braces"],
      correctIndex: 0,
      diagramData: { varName: "flat table", valueDisplay: "2D grid", dataType: "csv", hideTypeBadge: true, codeLines: ["id,name,xp", "1,Byte,40", "2,Nova,55"] },
      explanation: "CSV is designed for 2D flat tables (rows and columns), not nested objects or lists."
    },
    {
      prompt: "What happens if a CSV value itself contains a comma, like 'Seattle, WA'?",
      hint: "Think about how we protect text that has a comma inside it.",
      options: ["Wrap that value in double quotes", "Delete the city name", "Replace the file with .py", "Use curly braces {}"],
      correctIndex: 0,
      diagramData: { varName: "quoted cell", valueDisplay: "\"Seattle, WA\"", dataType: "csv", hideTypeBadge: true, codeLines: ["name,city", "Maya,\"Seattle, WA\""] },
      explanation: "Wrapping \"Seattle, WA\" in double quotes tells CSV parsers that the comma is part of the text, not a column split."
    },
    {
      prompt: "Which Python built-in module lets Byte read and write CSV files?",
      hint: "You import it with a 3-letter module name.",
      options: ["csv", "json", "math", "random"],
      correctIndex: 0,
      diagramData: { varName: "module", valueDisplay: "import csv", dataType: "csv", hideTypeBadge: true, codeLines: ["import csv"] },
      explanation: "Python's built-in csv module provides reader, DictReader, writer, and DictWriter."
    }
  ],

  // ================= WORLD 1 (W2): csv.reader() & FILES (Easy) =================
  [
    {
      prompt: "What does csv.reader(file) give you for each row in a CSV file?",
      hint: "It gives values by position, like row[0] and row[1].",
      options: ["A Python list of strings", "A Python dictionary", "A single integer", "A Boolean"],
      correctIndex: 0,
      diagramData: { varName: "row", valueDisplay: "['Ada', '98']", dataType: "list", hideTypeBadge: true, codeLines: ["import csv", "reader = csv.reader(f)", "for row in reader:", "    print(row)"] },
      explanation: "csv.reader() yields each row as a Python list of strings, such as ['Ada', '98']."
    },
    {
      prompt: "In row = ['Ada', '98', '5'], what data type is '98' from csv.reader()?",
      hint: "Look for the quotes around '98'!",
      options: ["str (string)", "int (integer)", "float", "bool"],
      correctIndex: 0,
      diagramData: { varName: "row[1]", valueDisplay: "'98'", dataType: "str", hideTypeBadge: true, codeLines: ["row = ['Ada', '98', '5']", "print(type(row[1]))"] },
      explanation: "csv.reader() reads every cell as a string (str), even if it looks like a number!"
    },
    {
      prompt: "If row = ['Byte', '120', '4'], what does print(row[0]) display?",
      hint: "Python list indexing starts at 0.",
      options: ["Byte", "120", "4", "['Byte']"],
      correctIndex: 0,
      diagramData: { varName: "row[0]", valueDisplay: "'Byte'", dataType: "list", hideTypeBadge: true, codeLines: ["row = ['Byte', '120', '4']", "print(row[0])"] },
      explanation: "Index 0 is the first item in the row list, which is 'Byte'."
    },
    {
      prompt: "Why do we open a CSV file using 'with open(...) as f:'?",
      hint: "Think about what happens to the file when the block finishes.",
      options: ["It automatically closes the file safely", "It converts CSV to JSON", "It deletes the header row", "It sorts all numbers"],
      correctIndex: 0,
      diagramData: { varName: "with open", valueDisplay: "auto-close", dataType: "csv", hideTypeBadge: true, codeLines: ["with open('scores.csv', 'r') as f:", "    reader = csv.reader(f)"] },
      explanation: "A 'with' block automatically closes the file even if an error occurs."
    },
    {
      prompt: "What does next(reader) do right after creating reader = csv.reader(f)?",
      hint: "It grabs the very first row and moves the reader forward.",
      options: ["Reads/skips the header row", "Deletes the whole file", "Turns strings into floats", "Writes a new row"],
      correctIndex: 0,
      diagramData: { varName: "header", valueDisplay: "next(reader)", dataType: "csv", hideTypeBadge: true, codeLines: ["reader = csv.reader(f)", "header = next(reader)"] },
      explanation: "Calling next(reader) reads the first row (usually the header) so your loop starts on the data rows."
    },
    {
      prompt: "To do math with row[1] = '98' from csv.reader(), what should you do first?",
      hint: "Convert the string '98' into a whole number.",
      options: ["Convert it with int(row[1])", "Add quotes around it", "Use json.dumps(row[1])", "Rename the file to .json"],
      correctIndex: 0,
      diagramData: { varName: "score", valueDisplay: "int('98')", dataType: "int", hideTypeBadge: true, codeLines: ["score = int(row[1])", "print(score + 2)"] },
      explanation: "int(row[1]) converts the string '98' into the integer 98 so you can add or compare numbers."
    },
    {
      prompt: "Which mode opens 'data.csv' for reading?",
      hint: "Reading starts with the letter 'r'.",
      options: ["open('data.csv', 'r')", "open('data.csv', 'w')", "open('data.csv', 'x')", "open('data.csv', 'd')"],
      correctIndex: 0,
      diagramData: { varName: "mode", valueDisplay: "'r'", dataType: "csv", hideTypeBadge: true, codeLines: ["with open('data.csv', 'r') as f:", "    reader = csv.reader(f)"] },
      explanation: "Mode 'r' opens a file for reading."
    },
    {
      prompt: "What does newline='' do in open('out.csv', 'w', newline='') on Windows?",
      hint: "Without it, CSV writers can insert extra blank lines.",
      options: ["Prevents extra blank rows when writing CSV", "Deletes all commas", "Turns CSV into JSON", "Makes text uppercase"],
      correctIndex: 0,
      diagramData: { varName: "newline", valueDisplay: "''", dataType: "csv", hideTypeBadge: true, codeLines: ["with open('out.csv', 'w', newline='') as f:", "    writer = csv.writer(f)"] },
      explanation: "Passing newline='' prevents Python's csv.writer from adding extra blank lines between rows."
    },
    {
      prompt: "Which method writes a single list row like ['Ada', 98] to a CSV file?",
      hint: "Singular 'row', not 'rows'.",
      options: ["writer.writerow(['Ada', 98])", "writer.writejson(['Ada', 98])", "writer.addcell(['Ada', 98])", "writer.loads(['Ada', 98])"],
      correctIndex: 0,
      diagramData: { varName: "writerow", valueDisplay: "1 row", dataType: "csv", hideTypeBadge: true, codeLines: ["writer = csv.writer(f)", "writer.writerow(['Ada', 98])"] },
      explanation: "writer.writerow() writes one list as a comma-separated line in the CSV file."
    },
    {
      prompt: "What does csv.reader(f, delimiter=';') change?",
      hint: "Delimiter means the separator character between columns.",
      options: ["It splits columns on semicolons instead of commas", "It removes all headers", "It converts CSV to XML", "It skips every second row"],
      correctIndex: 0,
      diagramData: { varName: "delimiter", valueDisplay: "';'", dataType: "csv", hideTypeBadge: true, codeLines: ["reader = csv.reader(f, delimiter=';')"] },
      explanation: "The delimiter parameter tells csv.reader() which character separates columns."
    }
  ],

  // ================= WORLD 2 (W3): csv.DictReader() & HEADERS (Easy) =================
  [
    {
      prompt: "What does csv.DictReader(f) return for each row in a CSV file?",
      hint: "Notice the word 'Dict' in DictReader!",
      options: ["A dictionary mapping column names to values", "A plain list with no keys", "A single string", "A tuple of integers"],
      correctIndex: 0,
      diagramData: { varName: "row", valueDisplay: "{'name': 'Ada'}", dataType: "dict", hideTypeBadge: true, codeLines: ["reader = csv.DictReader(f)", "for row in reader:", "    print(row['name'])"] },
      explanation: "csv.DictReader() uses the header row as keys and returns each data row as a dictionary."
    },
    {
      prompt: "With headers 'name,score,level', how do you get the score using DictReader?",
      hint: "Use the column name inside square brackets.",
      options: ["row['score']", "row.score()", "row{1}", "score['row']"],
      correctIndex: 0,
      diagramData: { varName: "row['score']", valueDisplay: "'98'", dataType: "dict", hideTypeBadge: true, codeLines: ["for row in csv.DictReader(f):", "    print(row['score'])"] },
      explanation: "With DictReader, you access values by their header key, like row['score']."
    },
    {
      prompt: "Why is csv.DictReader() often clearer than csv.reader()?",
      hint: "Compare row['score'] vs row[1].",
      options: ["You use readable column names instead of index numbers", "It deletes the need for a file", "It automatically turns strings into JSON", "It runs 100x faster on empty files"],
      correctIndex: 0,
      diagramData: { varName: "readable", valueDisplay: "row['name']", dataType: "dict", hideTypeBadge: true, codeLines: ["# Clearer than row[0]:", "print(row['name'], row['xp'])"] },
      explanation: "DictReader makes code self-documenting because you read row['name'] instead of guessing what row[0] means."
    },
    {
      prompt: "What does csv.DictReader() use as the dictionary keys by default?",
      hint: "Where are the column names stored in a CSV file?",
      options: ["The first row (header row) of the CSV", "The last row of the CSV", "The filename", "Numbers 0, 1, 2"],
      correctIndex: 0,
      diagramData: { varName: "keys", valueDisplay: "row 1 headers", dataType: "csv", hideTypeBadge: true, codeLines: ["bot,xp", "Byte,250"] },
      explanation: "By default, DictReader reads the first row as the field names (keys) for every following row."
    },
    {
      prompt: "If a CSV has 'name,xp' and row 2 is 'Byte,250', what is row['xp']?",
      hint: "Remember that CSV readers return cell values as strings.",
      options: ["'250' (a string)", "250 (an integer)", "['Byte', '250']", "True"],
      correctIndex: 0,
      diagramData: { varName: "row['xp']", valueDisplay: "'250'", dataType: "str", hideTypeBadge: true, codeLines: ["name,xp", "Byte,250"] },
      explanation: "Just like csv.reader(), csv.DictReader() stores cell values as strings ('250')."
    },
    {
      prompt: "When using csv.DictReader(), does your 'for row in reader:' loop include the header row as a data row?",
      hint: "DictReader already consumed the header row to build the keys.",
      options: ["No, it starts on the first data row", "Yes, the header is printed first", "Only if there are 3 columns", "Only in JSON"],
      correctIndex: 0,
      diagramData: { varName: "loop", valueDisplay: "data rows only", dataType: "dict", hideTypeBadge: true, codeLines: ["for row in csv.DictReader(f):", "    print(row['name'])"] },
      explanation: "DictReader uses the first row as keys automatically, so the loop yields only the data rows."
    },
    {
      prompt: "What happens if you swap two columns in a CSV file when your code uses DictReader?",
      hint: "Does row['score'] care if 'score' moved from column 2 to column 3?",
      options: ["row['score'] still works because it looks up by name", "It crashes immediately", "It reads the wrong column", "It deletes the header"],
      correctIndex: 0,
      diagramData: { varName: "resilient", valueDisplay: "by key name", dataType: "dict", hideTypeBadge: true, codeLines: ["# Works even if column order changes:", "print(row['score'])"] },
      explanation: "DictReader looks up values by column name, so reordering columns won't break row['score']."
    },
    {
      prompt: "What if a CSV file has NO header row and you still want to use DictReader?",
      hint: "You can pass a list of column names as an argument.",
      options: ["Pass fieldnames=['col1', 'col2'] to DictReader", "You cannot ever use DictReader", "Use json.loads() instead", "Add curly braces to line 1"],
      correctIndex: 0,
      diagramData: { varName: "fieldnames", valueDisplay: "['name','xp']", dataType: "dict", hideTypeBadge: true, codeLines: ["csv.DictReader(f, fieldnames=['name', 'xp'])"] },
      explanation: "The fieldnames parameter lets you supply column names when the CSV file has no header row."
    },
    {
      prompt: "Which class writes dictionaries into a CSV file with matching headers?",
      hint: "It is the writing partner of DictReader.",
      options: ["csv.DictWriter", "csv.JsonWriter", "csv.TableSaver", "csv.ListReader"],
      correctIndex: 0,
      diagramData: { varName: "DictWriter", valueDisplay: "write dicts", dataType: "csv", hideTypeBadge: true, codeLines: ["writer = csv.DictWriter(f, fieldnames=['name', 'xp'])", "writer.writeheader()"] },
      explanation: "csv.DictWriter writes dictionaries as CSV rows using the specified fieldnames."
    },
    {
      prompt: "What does writer.writeheader() do on a csv.DictWriter?",
      hint: "It writes the top line of column names.",
      options: ["Writes the fieldnames as the first row", "Closes the CSV file", "Reads all rows into a list", "Converts dicts to JSON"],
      correctIndex: 0,
      diagramData: { varName: "writeheader", valueDisplay: "name,xp", dataType: "csv", hideTypeBadge: true, codeLines: ["writer.writeheader()", "writer.writerow({'name': 'Byte', 'xp': 90})"] },
      explanation: "writeheader() writes the column names (fieldnames) as the header row at the top of the CSV."
    }
  ],

  // ================= WORLD 3 (W4): JSON SYNTAX & RULES (Medium) =================
  [
    {
      prompt: "What does JSON stand for?",
      hint: "It starts with JavaScript and ends with Notation.",
      options: ["JavaScript Object Notation", "Java Standard Output Network", "Joined String Object Name", "Junior Script Open Node"],
      correctIndex: 0,
      diagramData: { varName: "JSON", valueDisplay: "{ \"key\": 1 }", dataType: "json", hideTypeBadge: true, codeLines: ["{", "  \"bot\": \"Byte\",", "  \"active\": true", "}"] },
      explanation: "JSON stands for JavaScript Object Notation, a universal text format for structured data."
    },
    {
      prompt: "Which type of quotes MUST JSON keys and strings use?",
      hint: "Single quotes are NOT valid in JSON!",
      options: ["Double quotes (\"...\")", "Single quotes ('...')", "Backticks (`...`)", "No quotes at all"],
      correctIndex: 0,
      diagramData: { varName: "JSON rule", valueDisplay: "\"key\": \"val\"", dataType: "json", hideTypeBadge: true, codeLines: ["{\"name\": \"Byte\"}"] },
      explanation: "JSON strictly requires double quotes (\") around all object keys and string values."
    },
    {
      prompt: "How is Python's True written in valid JSON?",
      hint: "In JSON, booleans are all lowercase.",
      options: ["true", "True", "TRUE", "\"true\""],
      correctIndex: 0,
      diagramData: { varName: "boolean", valueDisplay: "true / false", dataType: "json", hideTypeBadge: true, codeLines: ["{\"online\": true, \"paused\": false}"] },
      explanation: "JSON uses lowercase true and false (without quotes) for booleans."
    },
    {
      prompt: "How is Python's None written in valid JSON?",
      hint: "It is a 4-letter lowercase word.",
      options: ["null", "None", "nil", "empty"],
      correctIndex: 0,
      diagramData: { varName: "null", valueDisplay: "null", dataType: "json", hideTypeBadge: true, codeLines: ["{\"badge\": null}"] },
      explanation: "Python's None maps to lowercase null in JSON."
    },
    {
      prompt: "Which JSON snippet is INVALID because of a trailing comma?",
      hint: "JSON does not allow a comma after the last item in {} or [].",
      options: ["{\"a\": 1,}", "{\"a\": 1, \"b\": 2}", "[1, 2, 3]", "{\"ok\": true}"],
      correctIndex: 0,
      diagramData: { varName: "syntax error", valueDisplay: "{\"a\": 1,}", isInvalid: true, codeLines: ["{\"a\": 1,}  // invalid trailing comma"] },
      explanation: "Trailing commas after the last property or array item are forbidden in JSON."
    },
    {
      prompt: "What symbols wrap a JSON object (key-value pairs) and a JSON array (list)?",
      hint: "Objects use curly braces; arrays use square brackets.",
      options: ["{} for objects, [] for arrays", "[] for objects, {} for arrays", "() for objects, <> for arrays", "\"\" for objects, () for arrays"],
      correctIndex: 0,
      diagramData: { varName: "containers", valueDisplay: "{} and []", dataType: "json", hideTypeBadge: true, codeLines: ["{\"items\": [\"gear\", \"bolt\"]}"] },
      explanation: "JSON objects use curly braces {} and JSON arrays use square brackets []."
    },
    {
      prompt: "Why is {'name': 'Byte'} INVALID JSON?",
      hint: "Check the quote style!",
      options: ["It uses single quotes instead of double quotes", "It has too few keys", "Byte must be a number", "Objects cannot have strings"],
      correctIndex: 0,
      diagramData: { varName: "invalid JSON", valueDisplay: "'name'", isInvalid: true, codeLines: ["{'name': 'Byte'}"] },
      explanation: "Single quotes are valid in Python dicts, but JSON strictly requires double quotes."
    },
    {
      prompt: "Can a JSON object store numbers, booleans, arrays, and other objects?",
      hint: "JSON is great for nested data!",
      options: ["Yes, JSON supports nested objects, arrays, numbers, strings, booleans, and null", "No, JSON only stores strings", "No, JSON cannot hold arrays", "Only integers are allowed"],
      correctIndex: 0,
      diagramData: { varName: "nested", valueDisplay: "rich data", dataType: "json", hideTypeBadge: true, codeLines: ["{\"id\": 7, \"tags\": [\"ai\", \"bot\"], \"ok\": true}"] },
      explanation: "JSON supports objects, arrays, strings, numbers, true/false, and null, including nesting."
    },
    {
      prompt: "Are comments like // or # allowed inside standard JSON files?",
      hint: "JSON is pure data—no comment syntax exists in standard JSON.",
      options: ["No, standard JSON does not allow comments", "Yes, # comments work", "Yes, // comments work", "Only /* */ comments work"],
      correctIndex: 0,
      diagramData: { varName: "no comments", valueDisplay: "pure data", isInvalid: true, codeLines: ["# Not allowed in .json!"] },
      explanation: "Standard JSON does not support comments (# or //); adding them causes a JSONDecodeError."
    },
    {
      prompt: "Which file extension is used for JSON data files?",
      hint: "It matches the format name.",
      options: [".json", ".csv", ".jsn", ".py"],
      correctIndex: 0,
      diagramData: { varName: "extension", valueDisplay: "config.json", dataType: "json", hideTypeBadge: true, codeLines: ["# Save config as config.json"] },
      explanation: "JSON files use the .json extension."
    }
  ],

  // ================= WORLD 4 (W5): json.loads() & PARSING (Medium) =================
  [
    {
      prompt: "What does json.loads(text) do?",
      hint: "Think of 'loads' as 'load string' -> Python!",
      options: ["Parses a JSON string into a Python dict or list", "Saves a Python dict to a file", "Reads a CSV file", "Deletes quotes from a string"],
      correctIndex: 0,
      diagramData: { varName: "json.loads", valueDisplay: "str -> dict", dataType: "dict", hideTypeBadge: true, codeLines: ["import json", "raw = '{\"xp\": 50}'", "data = json.loads(raw)"] },
      explanation: "json.loads() ('load string') converts a JSON-formatted string into Python objects like dicts and lists."
    },
    {
      prompt: "What does the 's' at the end of json.loads() stand for?",
      hint: "You pass a JSON string directly to json.loads().",
      options: ["string", "save", "sort", "schema"],
      correctIndex: 0,
      diagramData: { varName: "loads", valueDisplay: "load string", dataType: "json", hideTypeBadge: true, codeLines: ["data = json.loads('{\"ok\": true}')"] },
      explanation: "The 's' in loads stands for string—it parses a JSON string in memory."
    },
    {
      prompt: "After data = json.loads('{\"name\": \"Byte\", \"level\": 5}'), what is type(data)?",
      hint: "A JSON object {} becomes what Python type?",
      options: ["dict", "str", "list", "csv"],
      correctIndex: 0,
      diagramData: { varName: "data", valueDisplay: "<class 'dict'>", dataType: "dict", hideTypeBadge: true, codeLines: ["data = json.loads('{\"name\": \"Byte\", \"level\": 5}')", "print(type(data))"] },
      explanation: "A JSON object {} parses into a Python dictionary (dict)."
    },
    {
      prompt: "After nums = json.loads('[10, 20, 30]'), what is type(nums)?",
      hint: "A JSON array [] becomes what Python type?",
      options: ["list", "dict", "str", "tuple"],
      correctIndex: 0,
      diagramData: { varName: "nums", valueDisplay: "<class 'list'>", dataType: "list", hideTypeBadge: true, codeLines: ["nums = json.loads('[10, 20, 30]')", "print(type(nums))"] },
      explanation: "A JSON array [] parses into a Python list."
    },
    {
      prompt: "When json.loads() parses '{\"active\": true, \"error\": null}', what Python values do you get?",
      hint: "JSON true/null convert to Python's capitalized equivalents.",
      options: ["{'active': True, 'error': None}", "{'active': 'true', 'error': 'null'}", "{'active': 1, 'error': 0}", "{'active': true, 'error': null}"],
      correctIndex: 0,
      diagramData: { varName: "parsed", valueDisplay: "True & None", dataType: "dict", hideTypeBadge: true, codeLines: ["d = json.loads('{\"active\": true, \"error\": null}')", "print(d)"] },
      explanation: "json.loads() converts JSON true -> Python True and JSON null -> Python None."
    },
    {
      prompt: "What error does Python raise if you pass invalid JSON to json.loads()?",
      hint: "Look for the error name that mentions JSON decoding.",
      options: ["json.JSONDecodeError", "KeyError", "ZeroDivisionError", "IndentationError"],
      correctIndex: 0,
      diagramData: { varName: "error", valueDisplay: "JSONDecodeError", isInvalid: true, codeLines: ["json.loads(\"{bad: 1}\")"] },
      explanation: "Malformed JSON triggers a json.JSONDecodeError."
    },
    {
      prompt: "Given d = json.loads('{\"bot\": \"Byte\", \"xp\": 40}'), what does print(d['xp'] + 10) output?",
      hint: "In JSON, 40 without quotes is a real number!",
      options: ["50", "'4010'", "TypeError", "40"],
      correctIndex: 0,
      diagramData: { varName: "d['xp'] + 10", valueDisplay: "50", dataType: "int", hideTypeBadge: true, codeLines: ["d = json.loads('{\"bot\": \"Byte\", \"xp\": 40}')", "print(d['xp'] + 10)"] },
      explanation: "Unlike CSV, JSON keeps numbers as real int/float types, so d['xp'] is 40 and 40 + 10 = 50."
    },
    {
      prompt: "Which import is required before calling json.loads()?",
      hint: "It's a 4-letter built-in module.",
      options: ["import json", "import csv", "import loads", "import dict"],
      correctIndex: 0,
      diagramData: { varName: "import", valueDisplay: "import json", dataType: "json", hideTypeBadge: true, codeLines: ["import json"] },
      explanation: "You must write 'import json' to use json.loads(), json.dumps(), json.load(), and json.dump()."
    },
    {
      prompt: "If you pass a Python dict directly into json.loads({'a': 1}), what happens?",
      hint: "json.loads() expects a string or bytes, not a dict!",
      options: ["TypeError: it expects a JSON string, not a dict", "It returns {'a': 1}", "It writes a file", "It converts it to CSV"],
      correctIndex: 0,
      diagramData: { varName: "TypeError", valueDisplay: "expects str", isInvalid: true, codeLines: ["json.loads({'a': 1})  # TypeError!"] },
      explanation: "json.loads() parses a JSON string; passing an already-built dict raises a TypeError."
    },
    {
      prompt: "What does json.loads('\"hello\"') return in Python?",
      hint: "A JSON string inside a Python string parses to a Python string.",
      options: ["'hello' (a Python str)", "{'hello': None}", "['hello']", "JSONDecodeError"],
      correctIndex: 0,
      diagramData: { varName: "result", valueDisplay: "'hello'", dataType: "str", hideTypeBadge: true, codeLines: ["s = json.loads('\"hello\"')", "print(s)"] },
      explanation: "Valid JSON can be a single string '\"hello\"', which json.loads() parses into the Python string 'hello'."
    }
  ],

  // ================= WORLD 5 (W6): json.dumps() & FORMATTING (Medium) =================
  [
    {
      prompt: "What does json.dumps(obj) do?",
      hint: "Think of 'dumps' as 'dump to string'!",
      options: ["Converts a Python dict or list into a JSON string", "Reads a JSON file from disk", "Deletes a dictionary key", "Parses a CSV row"],
      correctIndex: 0,
      diagramData: { varName: "json.dumps", valueDisplay: "dict -> str", dataType: "json", hideTypeBadge: true, codeLines: ["import json", "bot = {'name': 'Byte', 'ok': True}", "text = json.dumps(bot)"] },
      explanation: "json.dumps() ('dump string') serializes a Python object into a JSON-formatted string."
    },
    {
      prompt: "What does json.dumps({'ok': True, 'badge': None}) return?",
      hint: "Python True/None become JSON true/null with double quotes on keys.",
      options: ["'{\"ok\": true, \"badge\": null}'", "\"{'ok': True, 'badge': None}\"", "{'ok': True, 'badge': None}", "'{\"ok\": True, \"badge\": None}'"],
      correctIndex: 0,
      diagramData: { varName: "output", valueDisplay: "true / null", dataType: "json", hideTypeBadge: true, codeLines: ["print(json.dumps({'ok': True, 'badge': None}))"] },
      explanation: "json.dumps() converts single quotes to double quotes, True to true, and None to null."
    },
    {
      prompt: "What does the indent=2 parameter do in json.dumps(data, indent=2)?",
      hint: "It makes multi-line JSON easy for humans to read.",
      options: ["Pretty-prints JSON with 2 spaces per level", "Removes all spaces", "Skips the first 2 keys", "Limits the file to 2 lines"],
      correctIndex: 0,
      diagramData: { varName: "indent=2", valueDisplay: "pretty JSON", dataType: "json", hideTypeBadge: true, codeLines: ["print(json.dumps(data, indent=2))"] },
      explanation: "Setting indent=2 formats the JSON output across multiple lines with 2-space indentation."
    },
    {
      prompt: "What does sort_keys=True do in json.dumps(data, sort_keys=True)?",
      hint: "Think about alphabetical order of dictionary keys.",
      options: ["Sorts object keys alphabetically", "Sorts list values numerically", "Deletes duplicate keys", "Converts keys to uppercase"],
      correctIndex: 0,
      diagramData: { varName: "sort_keys", valueDisplay: "A -> Z keys", dataType: "json", hideTypeBadge: true, codeLines: ["json.dumps({'z': 1, 'a': 2}, sort_keys=True)"] },
      explanation: "sort_keys=True outputs JSON object keys in alphabetical order."
    },
    {
      prompt: "What is type(json.dumps([1, 2, 3]))?",
      hint: "json.dumps() always produces text!",
      options: ["str", "list", "dict", "int"],
      correctIndex: 0,
      diagramData: { varName: "type", valueDisplay: "<class 'str'>", dataType: "str", hideTypeBadge: true, codeLines: ["out = json.dumps([1, 2, 3])", "print(type(out))"] },
      explanation: "json.dumps() always returns a Python string (str) containing JSON text."
    },
    {
      prompt: "Which Python type CANNOT be converted by json.dumps() by default?",
      hint: "JSON has arrays [], objects {}, strings, numbers, booleans, and null—not Python sets!",
      options: ["A Python set like {1, 2, 3}", "A Python list like [1, 2, 3]", "A Python dict like {'a': 1}", "A Python bool like False"],
      correctIndex: 0,
      diagramData: { varName: "set error", valueDisplay: "TypeError", isInvalid: true, codeLines: ["json.dumps({1, 2, 3})  # TypeError!"] },
      explanation: "Python sets are not JSON-serializable by default and raise a TypeError."
    },
    {
      prompt: "If you pass a Python tuple (10, 20) to json.dumps(), what does it become in JSON?",
      hint: "JSON only has one sequence type: arrays [...].",
      options: ["A JSON array: '[10, 20]'", "A JSON object: '{10, 20}'", "A TypeError", "A string '10,20'"],
      correctIndex: 0,
      diagramData: { varName: "tuple -> array", valueDisplay: "'[10, 20]'", dataType: "json", hideTypeBadge: true, codeLines: ["print(json.dumps((10, 20)))"] },
      explanation: "json.dumps() converts both Python lists and tuples into JSON arrays [...]."
    },
    {
      prompt: "How do you make compact JSON with no extra spaces after commas or colons?",
      hint: "Use the separators parameter.",
      options: ["json.dumps(data, separators=(',', ':'))", "json.dumps(data, compact=True)", "json.dumps(data, indent=-1)", "json.dumps(data, trim=True)"],
      correctIndex: 0,
      diagramData: { varName: "compact", valueDisplay: "separators", dataType: "json", hideTypeBadge: true, codeLines: ["json.dumps({'a': 1, 'b': 2}, separators=(',', ':'))"] },
      explanation: "separators=(',', ':') removes whitespace after commas and colons for compact JSON."
    },
    {
      prompt: "Which pair of functions are exact opposites in memory (string <-> Python object)?",
      hint: "Both end with 's' for string!",
      options: ["json.loads() and json.dumps()", "json.load() and csv.reader()", "csv.DictReader() and json.dumps()", "open() and print()"],
      correctIndex: 0,
      diagramData: { varName: "round trip", valueDisplay: "loads <-> dumps", dataType: "json", hideTypeBadge: true, codeLines: ["s = json.dumps(obj)", "obj2 = json.loads(s)"] },
      explanation: "json.dumps() turns Python objects into a JSON string; json.loads() turns a JSON string back into Python objects."
    },
    {
      prompt: "What does json.dumps({'name': 'Byte'}) output for the quotes?",
      hint: "JSON always uses double quotes.",
      options: ["Double quotes around both 'name' and 'Byte'", "Single quotes around both", "No quotes around 'name'", "Backticks around 'Byte'"],
      correctIndex: 0,
      diagramData: { varName: "quotes", valueDisplay: "\"name\": \"Byte\"", dataType: "json", hideTypeBadge: true, codeLines: ["print(json.dumps({'name': 'Byte'}))"] },
      explanation: "json.dumps() outputs valid JSON with double quotes: {\"name\": \"Byte\"}."
    }
  ],

  // ================= WORLD 6 (W7): json.load() & json.dump() FILES (Medium) =================
  [
    {
      prompt: "What is the difference between json.load(f) and json.loads(s)?",
      hint: "One reads from an open file object; the other reads from a string.",
      options: ["load() reads from a file object; loads() reads from a string", "load() is for CSV; loads() is for JSON", "load() writes files; loads() deletes files", "There is no difference"],
      correctIndex: 0,
      diagramData: { varName: "load vs loads", valueDisplay: "file vs str", dataType: "json", hideTypeBadge: true, codeLines: ["with open('bot.json', 'r') as f:", "    data = json.load(f)"] },
      explanation: "json.load(f) reads directly from a file object, while json.loads(s) parses a JSON string."
    },
    {
      prompt: "Which line correctly writes a Python dict 'cfg' into an open file 'f'?",
      hint: "Remember: dump() writes to a file; dumps() returns a string.",
      options: ["json.dump(cfg, f)", "json.dumps(cfg, f)", "json.load(cfg, f)", "csv.dump(cfg, f)"],
      correctIndex: 0,
      diagramData: { varName: "json.dump", valueDisplay: "write file", dataType: "json", hideTypeBadge: true, codeLines: ["with open('cfg.json', 'w') as f:", "    json.dump(cfg, f, indent=2)"] },
      explanation: "json.dump(obj, file_obj) writes the JSON representation directly into the open file."
    },
    {
      prompt: "In json.dump(data, f), what order do the arguments go in?",
      hint: "First what you are saving, then where you are saving it.",
      options: ["Data object first, file object second", "File object first, data object second", "Only the filename string", "Only the data object"],
      correctIndex: 0,
      diagramData: { varName: "arg order", valueDisplay: "(data, f)", dataType: "json", hideTypeBadge: true, codeLines: ["json.dump(data, f)"] },
      explanation: "json.dump() takes the Python data first and the open file handle second."
    },
    {
      prompt: "What happens if you call json.load('data.json') with a filename string instead of an open file?",
      hint: "json.load() expects a file object with a .read() method.",
      options: ["AttributeError: 'str' object has no attribute 'read'", "It opens and reads data.json automatically", "It returns 'data.json'", "It creates a new CSV"],
      correctIndex: 0,
      diagramData: { varName: "common bug", valueDisplay: "need open()", isInvalid: true, codeLines: ["json.load('data.json')  # Bug! Need with open(...) as f"] },
      explanation: "json.load() needs an open file object from open(), not a filename string."
    },
    {
      prompt: "Which file mode should you use with open('save.json', ___) before calling json.dump()?",
      hint: "Writing a new/overwritten file uses 'w'.",
      options: ["'w'", "'r'", "'l'", "'j'"],
      correctIndex: 0,
      diagramData: { varName: "write mode", valueDisplay: "'w'", dataType: "json", hideTypeBadge: true, codeLines: ["with open('save.json', 'w') as f:", "    json.dump(state, f)"] },
      explanation: "Use mode 'w' to open a file for writing with json.dump()."
    },
    {
      prompt: "How can you make a saved .json file easy to read in a text editor?",
      hint: "Pass an indentation number to json.dump().",
      options: ["json.dump(data, f, indent=2)", "json.dump(data, f, csv=True)", "json.dump(data, f, pretty='yes')", "json.loads(data, f)"],
      correctIndex: 0,
      diagramData: { varName: "pretty file", valueDisplay: "indent=2", dataType: "json", hideTypeBadge: true, codeLines: ["json.dump(data, f, indent=2)"] },
      explanation: "Adding indent=2 (or indent=4) formats the saved JSON file cleanly across lines."
    },
    {
      prompt: "What encoding is recommended when opening JSON or CSV files with international text/emojis?",
      hint: "It is the standard Unicode encoding on the web.",
      options: ["encoding='utf-8'", "encoding='ascii-only'", "encoding='binary'", "encoding='csv'"],
      correctIndex: 0,
      diagramData: { varName: "utf-8", valueDisplay: "encoding='utf-8'", dataType: "json", hideTypeBadge: true, codeLines: ["with open('bot.json', 'r', encoding='utf-8') as f:", "    data = json.load(f)"] },
      explanation: "encoding='utf-8' ensures emojis and international characters are read and written safely."
    },
    {
      prompt: "If 'empty.json' has 0 bytes (completely blank), what happens when you run json.load(f)?",
      hint: "An empty file is not valid JSON.",
      options: ["JSONDecodeError is raised", "It returns {}", "It returns None", "It returns []"],
      correctIndex: 0,
      diagramData: { varName: "empty file", valueDisplay: "JSONDecodeError", isInvalid: true, codeLines: ["# empty.json has 0 bytes", "json.load(f)  # JSONDecodeError!"] },
      explanation: "An empty file has no valid JSON value, so json.load() raises JSONDecodeError."
    },
    {
      prompt: "You want to update 'score' inside 'save.json'. What is the right pattern?",
      hint: "Read with 'r', update the dict in Python, then write back with 'w'.",
      options: ["Load with json.load(), update dict, save with json.dump()", "Append a line with mode 'a' and json.dump()", "Use csv.DictReader() on save.json", "Use json.loads() without open()"],
      correctIndex: 0,
      diagramData: { varName: "update flow", valueDisplay: "load -> edit -> dump", dataType: "json", hideTypeBadge: true, codeLines: ["data['score'] += 10", "with open('save.json', 'w') as f:", "    json.dump(data, f, indent=2)"] },
      explanation: "To update a JSON file, load it into Python, modify the dict/list, and dump it back with mode 'w'."
    },
    {
      prompt: "What does json.dump(data, f) return?",
      hint: "Unlike json.dumps(), it writes straight to the file.",
      options: ["None", "The JSON string", "True", "The number of lines"],
      correctIndex: 0,
      diagramData: { varName: "return value", valueDisplay: "None", dataType: "json", hideTypeBadge: true, codeLines: ["res = json.dump({'a': 1}, f)", "print(res)  # None"] },
      explanation: "json.dump() writes directly to the file and returns None."
    }
  ],

  // ================= WORLD 7 (W8): NESTED JSON & LISTS (Hard) =================
  [
    {
      prompt: "Given data = {'bot': {'name': 'Byte', 'hp': 100}}, how do you access 100?",
      hint: "Chain two key lookups from outer dict to inner dict.",
      options: ["data['bot']['hp']", "data['hp']", "data[0][1]", "data.bot.hp()"],
      correctIndex: 0,
      diagramData: { varName: "nested dict", valueDisplay: "100", dataType: "dict", hideTypeBadge: true, codeLines: ["data = {'bot': {'name': 'Byte', 'hp': 100}}", "print(data['bot']['hp'])"] },
      explanation: "First data['bot'] gets the inner dictionary, then ['hp'] gets 100."
    },
    {
      prompt: "Given data = {'tags': ['csv', 'json', 'python']}, what does data['tags'][1] return?",
      hint: "Index 0 is 'csv', index 1 is...",
      options: ["'json'", "'csv'", "'python'", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "list in dict", valueDisplay: "'json'", dataType: "str", hideTypeBadge: true, codeLines: ["data = {'tags': ['csv', 'json', 'python']}", "print(data['tags'][1])"] },
      explanation: "data['tags'] is a list, and index [1] is the second element: 'json'."
    },
    {
      prompt: "Given users = [{'id': 1, 'name': 'Ada'}, {'id': 2, 'name': 'Byte'}], how do you get 'Byte'?",
      hint: "First index the list [1], then the dictionary key ['name'].",
      options: ["users[1]['name']", "users['name'][1]", "users[0]['name']", "users['Byte']"],
      correctIndex: 0,
      diagramData: { varName: "list of dicts", valueDisplay: "'Byte'", dataType: "str", hideTypeBadge: true, codeLines: ["users = [{'id': 1, 'name': 'Ada'}, {'id': 2, 'name': 'Byte'}]", "print(users[1]['name'])"] },
      explanation: "users[1] selects the second dict, and ['name'] gets 'Byte'."
    },
    {
      prompt: "What does len(json.loads('[{\"a\":1}, {\"a\":2}, {\"a\":3}]')) return?",
      hint: "Count the items in the outer JSON array.",
      options: ["3", "6", "1", "2"],
      correctIndex: 0,
      diagramData: { varName: "len()", valueDisplay: "3", dataType: "int", hideTypeBadge: true, codeLines: ["items = json.loads('[{\"a\":1}, {\"a\":2}, {\"a\":3}]')", "print(len(items))"] },
      explanation: "The outer JSON array has 3 dictionary objects, so len(items) is 3."
    },
    {
      prompt: "Which method safely returns a default value if a key might be missing in a parsed JSON dict?",
      hint: "Instead of data['rank'], use .get().",
      options: ["data.get('rank', 'Unranked')", "data.find('rank')", "data.load('rank')", "data['rank' or 'Unranked']"],
      correctIndex: 0,
      diagramData: { varName: ".get()", valueDisplay: "safe lookup", dataType: "dict", hideTypeBadge: true, codeLines: ["rank = data.get('rank', 'Unranked')"] },
      explanation: "dict.get(key, default) prevents a KeyError when an optional JSON field is missing."
    },
    {
      prompt: "In JSON, what does {\"items\": []} parse to in Python?",
      hint: "[] inside {} is an empty list inside a dict.",
      options: ["{'items': []}", "['items']", "{'items': None}", "{}"],
      correctIndex: 0,
      diagramData: { varName: "empty list", valueDisplay: "{'items': []}", dataType: "dict", hideTypeBadge: true, codeLines: ["print(json.loads('{\"items\": []}'))"] },
      explanation: "An empty JSON array [] becomes an empty Python list []."
    },
    {
      prompt: "Given cfg = {'engine': {'ports': [8080, 9090]}}, what is cfg['engine']['ports'][0]?",
      hint: "Follow the path: 'engine' -> 'ports' -> index 0.",
      options: ["8080", "9090", "[8080, 9090]", "'ports'"],
      correctIndex: 0,
      diagramData: { varName: "ports[0]", valueDisplay: "8080", dataType: "int", hideTypeBadge: true, codeLines: ["cfg = {'engine': {'ports': [8080, 9090]}}", "print(cfg['engine']['ports'][0])"] },
      explanation: "cfg['engine']['ports'] is [8080, 9090], and index 0 is 8080."
    },
    {
      prompt: "How do you loop over every user's name in data = {'users': [{'name': 'Ada'}, {'name': 'Byte'}]}?",
      hint: "Loop over data['users'] and access u['name'].",
      options: ["for u in data['users']: print(u['name'])", "for u in data: print(u['name'])", "for u in data['name']: print(u)", "print(data['users']['name'])"],
      correctIndex: 0,
      diagramData: { varName: "loop nested", valueDisplay: "Ada, Byte", dataType: "list", hideTypeBadge: true, codeLines: ["for u in data['users']:", "    print(u['name'])"] },
      explanation: "Iterate over the list at data['users'], then read u['name'] from each dictionary."
    },
    {
      prompt: "If a JSON key is \"2025\", what type is that key in Python after json.loads()?",
      hint: "All JSON object keys are strings!",
      options: ["str ('2025')", "int (2025)", "float (2025.0)", "bool"],
      correctIndex: 0,
      diagramData: { varName: "JSON key", valueDisplay: "'2025'", dataType: "str", hideTypeBadge: true, codeLines: ["d = json.loads('{\"2025\": 99}')", "print(d['2025'])"] },
      explanation: "JSON object keys are always strings, so in Python you must access d['2025'], not d[2025]."
    },
    {
      prompt: "Which structure best represents a 3-level nested config (app -> database -> host)?",
      hint: "Nested objects are JSON's superpower.",
      options: ["JSON", "A single-column CSV", "A raw integer", "A flat string without delimiters"],
      correctIndex: 0,
      diagramData: { varName: "hierarchy", valueDisplay: "3 levels", dataType: "json", hideTypeBadge: true, codeLines: ["{\"app\": {\"db\": {\"host\": \"localhost\"}}}"] },
      explanation: "JSON naturally represents multi-level hierarchical data using nested objects and arrays."
    }
  ],

  // ================= WORLD 8 (W9): CSV VS JSON CONVERSIONS (Hard) =================
  [
    {
      prompt: "You read rows with csv.DictReader(f) and convert list(reader). What Python structure do you get?",
      hint: "Each row is a dict, wrapped inside a list!",
      options: ["A list of dictionaries", "A single string", "A dictionary of integers", "A nested tuple of tuples"],
      correctIndex: 0,
      diagramData: { varName: "list(DictReader)", valueDisplay: "[{...}, {...}]", dataType: "list", hideTypeBadge: true, codeLines: ["rows = list(csv.DictReader(f))", "json.dump(rows, out_file, indent=2)"] },
      explanation: "list(csv.DictReader(f)) produces a list of dicts—which can be saved straight to JSON with json.dump()!"
    },
    {
      prompt: "When converting CSV to JSON, why might you write int(row['score']) before json.dump()?",
      hint: "CSV readers return every cell as a string.",
      options: ["So score is stored as a JSON number (98) instead of a string (\"98\")", "Because JSON cannot store strings", "Because json.dump() crashes on strings", "To delete the score key"],
      correctIndex: 0,
      diagramData: { varName: "type cast", valueDisplay: "\"98\" -> 98", dataType: "int", hideTypeBadge: true, codeLines: ["row['score'] = int(row['score'])"] },
      explanation: "Casting to int() ensures the resulting JSON stores a real number instead of a quoted string."
    },
    {
      prompt: "Which format is usually smaller and cleaner for a 10,000-row flat leaderboard with the same 3 columns?",
      hint: "In CSV, column names are written only once on line 1!",
      options: ["CSV (no repeated key names on every row)", "JSON (repeats keys 10,000 times)", "Both are identical in size", "Neither can hold 10,000 rows"],
      correctIndex: 0,
      diagramData: { varName: "efficiency", valueDisplay: "CSV wins flat", dataType: "csv", hideTypeBadge: true, codeLines: ["name,score,level", "Ada,98,5", "Byte,120,6"] },
      explanation: "CSV avoids repeating key names on every record, making it compact for large flat tables."
    },
    {
      prompt: "You have JSON: [{'name': 'Ada', 'xp': 50}, {'name': 'Byte', 'xp': 80}]. How do you export it to CSV?",
      hint: "Use DictWriter with fieldnames=['name', 'xp'].",
      options: ["csv.DictWriter with writeheader() and writerows(data)", "json.dumps(data) into a .csv file", "csv.DictReader(data)", "print(data) into open()"],
      correctIndex: 0,
      diagramData: { varName: "JSON -> CSV", valueDisplay: "DictWriter", dataType: "csv", hideTypeBadge: true, codeLines: ["w = csv.DictWriter(f, fieldnames=['name', 'xp'])", "w.writeheader()", "w.writerows(data)"] },
      explanation: "csv.DictWriter accepts a list of dictionaries via writerows() and writes clean CSV rows."
    },
    {
      prompt: "What happens if you pass a dict with an extra key NOT in fieldnames to DictWriter?",
      hint: "By default, DictWriter is strict about unknown keys.",
      options: ["ValueError: dict contains fields not in fieldnames", "It adds a new column automatically", "It converts the file to JSON", "It ignores the whole file"],
      correctIndex: 0,
      diagramData: { varName: "extra key", valueDisplay: "ValueError", isInvalid: true, codeLines: ["# extrasaction='raise' is default", "w.writerow({'name': 'Ada', 'xp': 50, 'bonus': 5})"] },
      explanation: "By default, DictWriter raises ValueError if a dict contains keys not listed in fieldnames (unless extrasaction='ignore')."
    },
    {
      prompt: "Why does JSON preserve booleans and numbers better than CSV?",
      hint: "Think about what csv.reader() returns for every cell.",
      options: ["JSON has native types (number, bool, null); CSV stores plain text", "CSV deletes all numbers", "JSON encrypts booleans", "CSV only allows 1 column"],
      correctIndex: 0,
      diagramData: { varName: "types", valueDisplay: "native types", dataType: "json", hideTypeBadge: true, codeLines: ["# JSON: 42, true, null", "# CSV: '42', 'True', ''"] },
      explanation: "JSON natively distinguishes numbers, booleans, arrays, objects, and null, whereas CSV cells are all plain text."
    },
    {
      prompt: "A web API sends Byte a response with user info, a list of badges, and nested settings. Which format is it?",
      hint: "Web APIs almost always use nested key-value/array data.",
      options: ["JSON", "CSV", "PNG", "WAV"],
      correctIndex: 0,
      diagramData: { varName: "API payload", valueDisplay: "JSON", dataType: "json", hideTypeBadge: true, codeLines: ["{\"user\": \"Byte\", \"badges\": [\"gold\"], \"prefs\": {\"sound\": true}}"] },
      explanation: "Web APIs use JSON because it supports nested objects and arrays cleanly."
    },
    {
      prompt: "To convert a CSV string in memory (not a file) using csv.reader(), what can you pass?",
      hint: "csv.reader() accepts any iterable of lines, like text.splitlines()!",
      options: ["csv.reader(text.splitlines())", "csv.loads(text)", "json.reader(text)", "csv.DictReader(123)"],
      correctIndex: 0,
      diagramData: { varName: "in-memory CSV", valueDisplay: "splitlines()", dataType: "csv", hideTypeBadge: true, codeLines: ["text = 'a,b\\n1,2'", "rows = list(csv.reader(text.splitlines()))"] },
      explanation: "csv.reader() works on any iterable of strings, so text.splitlines() works without needing a file."
    },
    {
      prompt: "What does json.loads('null') return in Python?",
      hint: "JSON null maps to Python's empty/nothing value.",
      options: ["None", "False", "0", "'null'"],
      correctIndex: 0,
      diagramData: { varName: "null -> None", valueDisplay: "None", dataType: "json", hideTypeBadge: true, codeLines: ["val = json.loads('null')", "print(val is None)"] },
      explanation: "JSON null parses to Python's None."
    },
    {
      prompt: "Which statement about CSV vs JSON is TRUE?",
      hint: "Choose the right tool for the shape of your data.",
      options: ["Use CSV for flat tables; use JSON for nested or hierarchical data", "Always use CSV for everything", "Always use JSON for spreadsheets", "Python cannot use both in the same script"],
      correctIndex: 0,
      diagramData: { varName: "best tool", valueDisplay: "CSV vs JSON", dataType: "json", hideTypeBadge: true, codeLines: ["# Flat table -> .csv", "# Nested tree -> .json"] },
      explanation: "CSV excels at flat 2D tables, while JSON excels at nested, hierarchical, or typed data."
    }
  ],

  // ================= WORLD 9 (W10): BYTE'S ENGINE BOSS CHALLENGES (Hard) =================
  [
    {
      prompt: "Trace this code: d = json.loads('{\"a\": [10, 20]}'); print(d['a'][-1])",
      hint: "Index -1 gets the last item of a Python list.",
      options: ["20", "10", "[10, 20]", "KeyError"],
      correctIndex: 0,
      diagramData: { varName: "boss trace 1", valueDisplay: "20", dataType: "int", hideTypeBadge: true, codeLines: ["d = json.loads('{\"a\": [10, 20]}')", "print(d['a'][-1])"] },
      explanation: "d['a'] is [10, 20], and index [-1] is the last element, 20."
    },
    {
      prompt: "Trace: row = {'score': '45'}; print(int(row['score']) * 2)",
      hint: "Convert '45' to 45, then multiply by 2.",
      options: ["90", "'4545'", "45", "TypeError"],
      correctIndex: 0,
      diagramData: { varName: "boss trace 2", valueDisplay: "90", dataType: "int", hideTypeBadge: true, codeLines: ["row = {'score': '45'}", "print(int(row['score']) * 2)"] },
      explanation: "int('45') is 45, and 45 * 2 equals 90."
    },
    {
      prompt: "What happens if you run: row = {'score': '45'}; print(row['score'] * 2)?",
      hint: "Multiplying a Python string by 2 repeats the string!",
      options: ["'4545'", "90", "TypeError", "47"],
      correctIndex: 0,
      diagramData: { varName: "string * 2", valueDisplay: "'4545'", dataType: "str", hideTypeBadge: true, codeLines: ["row = {'score': '45'}", "print(row['score'] * 2)"] },
      explanation: "Because CSV values are strings, '45' * 2 repeats the string to give '4545' instead of 90!"
    },
    {
      prompt: "Which line fixes this broken JSON string: raw = \"{'bot': 'Byte', 'ok': True}\"?",
      hint: "Use double quotes for strings/keys and lowercase true.",
      options: ["raw = '{\"bot\": \"Byte\", \"ok\": true}'", "raw = \"{'bot': 'Byte', 'ok': true}\"", "raw = '{\"bot\": \"Byte\", \"ok\": True}'", "raw = \"{bot: Byte, ok: true}\""],
      correctIndex: 0,
      diagramData: { varName: "fix JSON", valueDisplay: "valid JSON", dataType: "json", hideTypeBadge: true, codeLines: ["raw = '{\"bot\": \"Byte\", \"ok\": true}'", "print(json.loads(raw))"] },
      explanation: "Valid JSON needs double quotes around keys/strings and lowercase true."
    },
    {
      prompt: "What does json.dumps({'b': 1, 'a': 2}, sort_keys=True) output?",
      hint: "'a' comes before 'b' alphabetically.",
      options: ["{\"a\": 2, \"b\": 1}", "{\"b\": 1, \"a\": 2}", "[\"a\", \"b\"]", "{\"1\": \"b\", \"2\": \"a\"}"],
      correctIndex: 0,
      diagramData: { varName: "sorted", valueDisplay: "{\"a\": 2, \"b\": 1}", dataType: "json", hideTypeBadge: true, codeLines: ["print(json.dumps({'b': 1, 'a': 2}, sort_keys=True))"] },
      explanation: "sort_keys=True orders the keys alphabetically: \"a\" first, then \"b\"."
    },
    {
      prompt: "You have CSV lines: ['name,xp', 'Ada,30', 'Byte,70']. What is sum(int(r['xp']) for r in csv.DictReader(lines))?",
      hint: "Add 30 + 70.",
      options: ["100", "3070", "2", "ValueError"],
      correctIndex: 0,
      diagramData: { varName: "sum xp", valueDisplay: "100", dataType: "int", hideTypeBadge: true, codeLines: ["lines = ['name,xp', 'Ada,30', 'Byte,70']", "print(sum(int(r['xp']) for r in csv.DictReader(lines)))"] },
      explanation: "DictReader yields {'name': 'Ada', 'xp': '30'} and {'name': 'Byte', 'xp': '70'}; summing int(r['xp']) gives 100."
    },
    {
      prompt: "In Python, why does json.loads(json.dumps({1: 'one'})) turn key 1 into '1'?",
      hint: "Remember what type all JSON object keys must be!",
      options: ["JSON object keys must be strings, so 1 becomes \"1\"", "json.dumps() deletes integer keys", "Python dicts cannot have integer keys", "It is a bug in Python"],
      correctIndex: 0,
      diagramData: { varName: "key coercion", valueDisplay: "1 -> '1'", dataType: "str", hideTypeBadge: true, codeLines: ["d = json.loads(json.dumps({1: 'one'}))", "print(d)  # {'1': 'one'}"] },
      explanation: "JSON only allows string keys, so json.dumps() converts integer key 1 to string \"1\"."
    },
    {
      prompt: "Which code safely reads 'config.json' and falls back to {'mode': 'safe'} if the file is missing?",
      hint: "Catch FileNotFoundError with try/except!",
      options: ["try: with open('config.json') as f: cfg = json.load(f)\nexcept FileNotFoundError: cfg = {'mode': 'safe'}", "cfg = json.load('config.json') or {'mode': 'safe'}", "cfg = csv.DictReader('config.json')", "if 'config.json': json.dumps(cfg)"],
      correctIndex: 0,
      diagramData: { varName: "safe load", valueDisplay: "try/except", dataType: "json", hideTypeBadge: true, codeLines: ["try:", "    with open('config.json') as f:", "        cfg = json.load(f)", "except FileNotFoundError:", "    cfg = {'mode': 'safe'}"] },
      explanation: "Using try/except FileNotFoundError lets Byte's Data Engine fall back gracefully when a JSON file doesn't exist yet."
    },
    {
      prompt: "What does print(len(list(csv.reader(['a,b', '1,2', '3,4'])))) output?",
      hint: "csv.reader() does NOT skip the header row automatically!",
      options: ["3", "2", "6", "1"],
      correctIndex: 0,
      diagramData: { varName: "csv.reader len", valueDisplay: "3 rows", dataType: "int", hideTypeBadge: true, codeLines: ["rows = list(csv.reader(['a,b', '1,2', '3,4']))", "print(len(rows))"] },
      explanation: "csv.reader() includes the header row ['a', 'b'] as row 0, so there are 3 lists total."
    },
    {
      prompt: "Final Boss: Which command converts a Python dict 'report' into a pretty-printed JSON string with sorted keys?",
      hint: "Combine indent=2 and sort_keys=True in json.dumps().",
      options: ["json.dumps(report, indent=2, sort_keys=True)", "json.dump(report, indent=2, sort_keys=True)", "json.loads(report, indent=2, sort_keys=True)", "csv.DictWriter(report, indent=2)"],
      correctIndex: 0,
      diagramData: { varName: "Boss Complete", valueDisplay: "dumps + indent", dataType: "json", hideTypeBadge: true, codeLines: ["out = json.dumps(report, indent=2, sort_keys=True)"] },
      explanation: "json.dumps(report, indent=2, sort_keys=True) returns a formatted, sorted JSON string!"
    }
  ]
];

export const PRACTICE_QUESTION_BANK = RAW_WORLDS_QUESTIONS.map((worldList, wIdx) =>
  worldList.map((q, qIdx) => {
    const audioKey = `q_w${wIdx}_q${qIdx}`;
    const hintAudioKey = `h_w${wIdx}_q${qIdx}`;
    return {
      ...q,
      audioKey,
      hintAudioKey,
      spokenPrompt: q.spokenPrompt || toSpokenPython(q.prompt),
      spokenHint: q.spokenHint || toSpokenPython(q.hint)
    };
  })
);
