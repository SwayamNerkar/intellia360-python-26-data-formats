import { PRACTICE_QUESTION_BANK } from '../data/practiceBank.js';

/* =========================================================================
   AUDIO MAP — Complete Mapping for All Phases, Simulation Guidance/Hints,
   and All 100 Practice Questions + 100 Hints
   Topic: 26 Data Formats — Byte's Data Engine
   ========================================================================= */

const BASE_AUDIO_ENTRIES = {
  wonder_1: {
    text: "Incoming transmissions just hit Byte's Data Engine! How does Python turn flat spreadsheet rows and nested web messages into clean lists and dictionaries without losing a single value?",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Welcome to Byte's Data Engine! To keep logs, scores, and configs organized, Python uses two superstar data formats: CSV for flat tables and JSON for structured objects!",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "CSV stands for Comma-Separated Values. Line one is usually the header row naming each column, and every line after it is one data row with commas separating the cells.",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "Python's built-in csv module makes reading tables easy! csv.reader gives you each row as a Python list of strings. Remember to convert numbers with int when doing math!",
    style: "statement",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "csv.DictReader automatically uses the header row as dictionary keys, so you can read row name and row score cleanly instead of guessing index numbers!",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "JSON stands for JavaScript Object Notation. Keys and strings must use double quotes, objects use curly braces, arrays use square brackets, and booleans are lowercase true, false, and null.",
    style: "emphasis",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "To decode JSON into Python, import json! Use json.loads for a JSON string in memory, or json.load for an open JSON file.",
    style: "emphasis",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "Need to save or share Python data? json.dumps turns a Python dict or list into a formatted JSON string, while json.dump writes it straight into a file!",
    style: "encouragement",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Awesome work! Byte's Data Engine is online. Step into the Simulation Lab to map data formats, convert live CSV and JSON, squash syntax bugs, and trace parsed output!",
    style: "celebration",
    file: "/assets/audio/story_8.mp3"
  },

  // Simulation Guidance for all 6 Activities
  sim_act_slot: {
    text: "JSON and CSV Mapping Slot Challenge! Drag or tap each Python tool or value card into the matching Byte's Data Engine slot.",
    style: "encouragement",
    file: "/assets/audio/sim_act_slot.mp3"
  },
  sim_act_converter: {
    text: "Live JSON and CSV Data Converter! Edit Byte's Data Engine records, toggle between CSV, JSON, and Python views, and test indent equals 2 or DictReader!",
    style: "encouragement",
    file: "/assets/audio/sim_act_converter.mp3"
  },
  sim_act_sorter: {
    text: "CSV versus JSON Sorter! Drag or tap each syntax or feature card into the right format pod: CSV or JSON.",
    style: "statement",
    file: "/assets/audio/sim_act_sorter.mp3"
  },
  sim_act_detective: {
    text: "Data Format Detective! Inspect each mystery snippet and decide whether it is CSV, JSON, a Python dict, or a Python list.",
    style: "question",
    file: "/assets/audio/sim_act_detective.mp3"
  },
  sim_act_fix: {
    text: "Fix the JSON or CSV Bug! Spot single quotes, trailing commas, Python True or None in JSON, or string math traps and pick the clean fix!",
    style: "question",
    file: "/assets/audio/sim_act_fix.mp3"
  },
  sim_act_output: {
    text: "Guess the Parsed Output! Trace json.loads, json.dumps, csv.reader, and csv.DictReader line by line to predict what print displays!",
    style: "question",
    file: "/assets/audio/sim_act_output.mp3"
  },

  // Simulation Hints
  sim_hint_slot: {
    text: "Hint: The letter s in loads and dumps stands for string. JSON uses double quotes, lowercase true, and null.",
    style: "thinking",
    file: "/assets/audio/sim_hint_slot.mp3"
  },
  sim_hint_converter: {
    text: "Hint: Try toggling indent equals 2 in JSON mode or DictReader in CSV mode to see how Python formats each structure.",
    style: "thinking",
    file: "/assets/audio/sim_hint_converter.mp3"
  },
  sim_hint_sorter: {
    text: "Hint: Flat comma-separated rows belong to CSV. Curly braces, double-quoted keys, and lowercase true or null belong to JSON.",
    style: "thinking",
    file: "/assets/audio/sim_hint_sorter.mp3"
  },
  sim_hint_detective: {
    text: "Hint: Check quotes and booleans carefully! Double quotes with true or null is JSON; single quotes with True is a Python dict.",
    style: "thinking",
    file: "/assets/audio/sim_hint_detective.mp3"
  },
  sim_hint_fix: {
    text: "Hint: JSON requires double quotes, no trailing commas, and lowercase true or null. CSV cells are always strings until cast with int.",
    style: "thinking",
    file: "/assets/audio/sim_hint_fix.mp3"
  },
  sim_hint_output: {
    text: "Hint: Remember that csv.reader returns strings, while json.loads turns JSON numbers into real Python integers and floats.",
    style: "thinking",
    file: "/assets/audio/sim_hint_output.mp3"
  },

  // Short feedback cues
  cue_correct: {
    text: "Awesome job! That's right!",
    style: "celebration",
    file: "/assets/audio/cue_correct.mp3"
  },
  cue_try_again: {
    text: "Not quite! Check the clue and try again.",
    style: "encouragement",
    file: "/assets/audio/cue_try_again.mp3"
  },

  reflect_1: {
    text: "Fantastic work powering Byte's Data Engine! Explain in your own words when to use CSV versus JSON, and how Python reads and writes them.",
    style: "thinking",
    file: "/assets/audio/reflect_1.mp3"
  },
  celebrate_1: {
    text: "Congratulations! Byte's Data Engine is running at full power and you have mastered Python Data Formats!",
    style: "celebration",
    file: "/assets/audio/celebrate_1.mp3"
  }
};

const PRACTICE_AUDIO_ENTRIES = {};
for (const worldList of PRACTICE_QUESTION_BANK) {
  for (const q of worldList) {
    PRACTICE_AUDIO_ENTRIES[q.audioKey] = {
      text: q.spokenPrompt,
      style: "question",
      file: `/assets/audio/${q.audioKey}.mp3`
    };
    PRACTICE_AUDIO_ENTRIES[q.hintAudioKey] = {
      text: `Hint: ${q.spokenHint}`,
      style: "thinking",
      file: `/assets/audio/${q.hintAudioKey}.mp3`
    };
  }
}

export const AUDIO_MAP = {
  ...BASE_AUDIO_ENTRIES,
  ...PRACTICE_AUDIO_ENTRIES
};
