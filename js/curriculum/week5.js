/* DataPath Academy — Week 5: Files, CSV & Robust Code */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 5,
  id: "w5",
  title: "Files, CSV & Robust Code",
  theme: "Read and write real files, parse CSV data, and handle errors gracefully.",
  days: [
    {
      id: "w5d1", day: 1, title: "Reading & Writing Files",
      objective: "Read data from and write data to files the safe, standard way.",
      lesson: [
        { h: "The with open(...) pattern", p: "Always open files using 'with' — it automatically closes the file for you, even if an error happens partway through. This is the standard, professional pattern you'll use for essentially every file operation.", code: `with open("summary.txt", "w") as f:\n    f.write("Total sales: R2867.50")\n\nwith open("summary.txt", "r") as f:\n    print(f.read())` },
        { h: "File modes", p: "\"r\" opens for reading (default). \"w\" opens for writing, erasing any existing content. \"a\" opens for appending, adding to the end without erasing what's there. Using \"w\" when you meant \"a\" is a classic way to accidentally destroy existing data — always double-check." },
        { h: "Reading line by line", p: "f.readlines() gives a list of lines from an open file; .splitlines() does the same for a string already in memory. Each line typically ends with a trailing newline character (\\n), which .strip() removes.", code: `with open("data.txt") as f:\n    for line in f:\n        print(line.strip())` },
        { h: "A note on this sandbox", p: "The code runner here uses an in-browser filesystem, so file operations behave exactly like real Python — the exact same code works unchanged once you run it on your own machine against real files on disk." }
      ],
      languageTask: {
        title: "Split a block of text into lines",
        prompt: "Given a multi-line string standing in for file content, split it into lines and print each one.",
        starter: `raw_file = """Mouse,129.50
Keyboard,349.00
Monitor,1899.00"""
# split raw_file into lines and print each one
`,
        hint: "raw_file.splitlines() returns a list of lines you can loop over.",
        solution: `raw_file = """Mouse,129.50
Keyboard,349.00
Monitor,1899.00"""
lines = raw_file.splitlines()
for line in lines:
    print(line)`
      },
      projectPrepTask: {
        title: "Write a summary to a file, then read it back",
        prompt: "Write total_sales to a file called summary.txt, then read it back and print it, to confirm the round trip works.",
        starter: `total_sales = 2867.50
# write total_sales to summary.txt, then read it back and print it
`,
        hint: "Use two separate 'with open(...)' blocks — one with mode 'w' to write, one with mode 'r' to read.",
        solution: `total_sales = 2867.50
with open("summary.txt", "w") as f:
    f.write(f"Total sales: R{total_sales:.2f}")

with open("summary.txt", "r") as f:
    print(f.read())`
      },
      quiz: [
        { type: "mcq", q: "What's the safest way to open a file in Python (it auto-closes even if an error occurs)?", options: ["f = open('data.txt'); ...; f.close()", "with open('data.txt') as f: ...", "read('data.txt')", "import file 'data.txt'"], answer: 1, explain: "The 'with' statement guarantees the file closes, even if your code crashes inside the block." },
        { type: "mcq", q: "Which file mode would accidentally erase an existing file's contents if you meant to add to it?", options: ["\"a\"", "\"w\"", "\"r\"", "\"x\""], answer: 1, explain: "\"w\" (write) truncates the file first; \"a\" (append) adds to the end without erasing anything." },
        { type: "mcq", q: "What does .strip() typically remove when reading a line from a file?", options: ["All numbers", "Leading/trailing whitespace, including the newline character", "Every letter 's'", "Commas"], answer: 1, explain: "Lines read from a file usually end with \\n, which .strip() removes." }
      ]
    },
    {
      id: "w5d2", day: 2, title: "The csv Module",
      objective: "Parse real CSV data into Python data structures — the exact bridge into pandas.",
      lesson: [
        { h: "Why CSV?", p: "Comma-Separated Values is the universal exchange format for tabular data — nearly every tool (Excel, SQL databases, web exports) can produce and read it. Understanding it at the raw level makes pandas' shortcuts feel far less magical later." },
        { h: "csv.DictReader", p: "Turns each row into a dict using the header row as keys — this is what you'll use 95% of the time, and it directly produces the 'list of dicts' shape from last week.", code: `import csv, io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1"""

reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(row)` },
        { h: "Everything arrives as text", p: "Just like input(), every field from a CSV — including numbers — is read as a string. You'll need Week 1's type conversion for every numeric column, every single time." },
        { h: "Writing CSV data", p: "csv.DictWriter mirrors DictReader for output: you give it fieldnames and a file, then call .writeheader() followed by .writerow(dict) for each record. This is how you'd save your own processed results back out as a CSV a colleague could open in Excel." }
      ],
      languageTask: {
        title: "Parse CSV text with DictReader",
        prompt: "Use csv.DictReader on the given CSV text and print each row as a dict.",
        starter: `import csv
import io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1
Monitor,1899.00,1"""

# use csv.DictReader to read csv_text and print each row
`,
        hint: "Wrap csv_text in io.StringIO(csv_text) first — DictReader expects a file-like object.",
        solution: `import csv
import io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1
Monitor,1899.00,1"""

reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(row)`
      },
      projectPrepTask: {
        title: "Compute totals from parsed CSV",
        prompt: "Extend the CSV parsing to convert price and qty to numbers, and print the grand total across all rows.",
        starter: `import csv
import io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1
Monitor,1899.00,1"""

# sum price * qty across every row
`,
        hint: "Remember row['price'] is a string — wrap it with float(), and row['qty'] with int().",
        solution: `import csv
import io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1
Monitor,1899.00,1"""

reader = csv.DictReader(io.StringIO(csv_text))
grand_total = 0
for row in reader:
    grand_total += float(row["price"]) * int(row["qty"])
print(f"Grand total: R{grand_total:.2f}")`
      },
      quiz: [
        { type: "mcq", q: "csv.DictReader turns each row into a:", options: ["List", "Tuple", "Dictionary, using the header row as keys", "Set"], answer: 2, explain: "Each row becomes {header1: value1, header2: value2, ...}." },
        { type: "mcq", q: "After reading a CSV, a numeric column like 'price' will initially be of type:", options: ["int", "float", "str — you must convert it yourself", "It depends on the file"], answer: 2, explain: "csv (and DictReader) always gives you strings; conversion is always manual." },
        { type: "predict", q: "What does this print?", code: `import csv, io
data = io.StringIO("a,b\\n1,2\\n3,4")
reader = csv.DictReader(data)
rows = list(reader)
print(len(rows))`, answer: "2", explain: "The header row doesn't count — there are 2 data rows." }
      ]
    },
    {
      id: "w5d3", day: 3, title: "Error Handling — try / except",
      objective: "Write scripts that don't crash on bad data.",
      lesson: [
        { h: "try / except basics", p: "Wrap risky code in try, and handle the failure in except instead of letting the whole script crash.", code: `values = ["19.99", "n/a", "42.50"]\nfor v in values:\n    try:\n        print(float(v))\n    except ValueError:\n        print(f"Skipping bad value: {v}")` },
        { h: "Catching specific exceptions", p: "You can (and should) catch specific exception types rather than a bare `except:`, which silently swallows everything including bugs you'd actually want to know about. Common ones: ValueError (bad conversion), KeyError (missing dict key), ZeroDivisionError, FileNotFoundError." },
        { h: "The finally clause", p: "An optional `finally:` block always runs, whether or not an exception occurred — useful for cleanup code that must happen regardless (though `with open(...)` already handles this automatically for files)." },
        { h: "Why this matters in DA", p: "Real datasets have missing or malformed values. A script that crashes on row 4,000 of 10,000 wastes your whole run — catch the problem, log or skip it, and keep going. This is exactly the difference between a script that works on your clean test data and one that survives contact with the real world." }
      ],
      languageTask: {
        title: "Handle a bad conversion",
        prompt: "Loop over values, try to convert each to float, and print a warning instead of crashing when it fails.",
        starter: `values = ["19.99", "n/a", "42.50"]
# loop over values; try to convert each to float; on failure, print a warning
`,
        hint: "Wrap float(v) in a try block, and catch ValueError in the except.",
        solution: `values = ["19.99", "n/a", "42.50"]
for v in values:
    try:
        print(float(v))
    except ValueError:
        print(f"Skipping bad value: {v}")`
      },
      projectPrepTask: {
        title: "Catch a specific KeyError",
        prompt: "Given a list of dicts where one is missing the 'price' key, loop over them and print the price, catching KeyError and printing a warning instead of crashing.",
        starter: `records = [{"product": "Mouse", "price": 129.50}, {"product": "Keyboard"}]
`,
        hint: "try: print(r['price']) except KeyError: print('missing price for', r['product'])",
        solution: `records = [{"product": "Mouse", "price": 129.50}, {"product": "Keyboard"}]
for r in records:
    try:
        print(r["price"])
    except KeyError:
        print(f"Missing price for {r['product']}")`
      },
      quiz: [
        { type: "mcq", q: "What does try/except let you do?", options: ["Run code faster", "Catch and handle errors instead of crashing the whole script", "Skip writing functions", "Automatically fix bad data"], answer: 1, explain: "It contains the failure to just that one piece of code, rather than stopping the entire script." },
        { type: "mcq", q: "Which exception is raised by float('abc')?", options: ["TypeError", "KeyError", "ValueError", "NameError"], answer: 2, explain: "'abc' isn't a valid number, so Python raises a ValueError." },
        { type: "mcq", q: "Why is catching a specific exception type (like ValueError) usually better than a bare `except:`?", options: ["It isn't better — bare except is always preferred", "A bare except silently swallows every kind of error, including real bugs you'd want to notice", "Specific exceptions run faster", "Python doesn't allow bare except"], answer: 1, explain: "A bare except can hide genuine bugs in your code, making them much harder to find later." }
      ]
    },
    {
      id: "w5d4", day: 4, title: "Combining File I/O, CSV & Error Handling",
      objective: "Build a genuinely robust script that survives messy real-world data.",
      lesson: [
        { h: "Putting it all together", p: "A production-quality data-processing script combines everything from this week: read the file safely with `with open(...)`, parse it with csv.DictReader, and wrap risky conversions in try/except so one bad row doesn't sink the whole run.", code: `import csv

with open("orders.csv") as f:
    reader = csv.DictReader(f)
    total = 0
    for row in reader:
        try:
            total += float(row["price"]) * int(row["qty"])
        except (ValueError, KeyError) as e:
            print(f"Skipping bad row: {e}")
print(total)` },
        { h: "Catching multiple exception types at once", p: "`except (ValueError, KeyError) as e:` catches either type in one block, and `as e` gives you the actual exception object, whose message (via `str(e)`) can help you understand exactly what went wrong." },
        { h: "Logging problems instead of silently skipping", p: "In real work, silently skipping bad rows is dangerous — you might not notice you're discarding a third of your data. A better habit: collect a count or a list of skipped rows and report it at the end, so a human can decide whether that's acceptable." },
        { h: "This is the mindset of a working analyst", p: "The gap between a script that works on a tidy demo file and one that's trustworthy on real, messy data is almost entirely made up of exactly this week's skills. This is what separates 'a script that ran once' from 'a script a team can rely on'." }
      ],
      languageTask: {
        title: "A robust row processor",
        prompt: "Combine csv.DictReader with try/except so one bad row doesn't stop the whole loop — sum the rows that convert successfully, and count how many failed.",
        starter: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00"""

# read rows, try to convert price to float, count + warn on failure, sum the rest
`,
        hint: "Keep a skipped_count variable, incrementing it inside the except block.",
        solution: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00"""

reader = csv.DictReader(io.StringIO(csv_text))
total = 0
skipped_count = 0
for row in reader:
    try:
        total += float(row["price"])
    except ValueError:
        skipped_count += 1
        print(f"Skipping {row['product']}: bad price '{row['price']}'")
print(f"Total: R{total:.2f} ({skipped_count} rows skipped)")`
      },
      projectPrepTask: {
        title: "Report skipped rows at the end",
        prompt: "Extend the pattern above: instead of just printing each skip immediately, collect the skipped product names into a list and print a summary at the end.",
        starter: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00
Desk Lamp,N/A"""

skipped = []
`,
        hint: "skipped.append(row['product']) inside the except block, then print(skipped) after the loop.",
        solution: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00
Desk Lamp,N/A"""

reader = csv.DictReader(io.StringIO(csv_text))
total = 0
skipped = []
for row in reader:
    try:
        total += float(row["price"])
    except ValueError:
        skipped.append(row["product"])
print(f"Total: R{total:.2f}")
print(f"Skipped {len(skipped)} rows: {skipped}")`
      },
      quiz: [
        { type: "mcq", q: "Why is silently skipping bad rows without any record of it a risky habit?", options: ["It isn't risky at all", "You might not notice you're discarding a large portion of your data, undermining trust in your results", "Python forbids silent skipping", "It makes the script run slower"], answer: 1, explain: "Always track and report how much data was skipped and why, so a human can judge whether that's acceptable." },
        { type: "mcq", q: "except (ValueError, KeyError) as e: does what?", options: ["Only catches ValueError", "Catches either ValueError or KeyError, and gives you the exception object as e", "Is a syntax error", "Catches every possible exception"], answer: 1, explain: "Parentheses let you catch multiple specific exception types in a single except block." },
        { type: "mcq", q: "What separates a script that merely works on a clean demo file from one that's trustworthy in real work?", options: ["Using more advanced syntax", "Robust handling of real-world messiness — bad rows, missing fields, unexpected formats — via try/except and reporting", "Writing longer variable names", "Nothing — they're the same thing"], answer: 1, explain: "This week's combination of file I/O, CSV parsing, and error handling is exactly the skillset that makes that difference." }
      ]
    },
    {
      id: "w5d5", day: 5, title: "Week 5 Wrap-Up — A Production-Style Script",
      objective: "Consolidate everything from Week 5 into one robust, complete script.",
      lesson: [
        { h: "Week 5 recap", p: "with open(...) safely reads and writes files. csv.DictReader turns raw CSV text into the list-of-dicts shape from last week. try/except stops one bad row from crashing an entire run. Combined, these three things let you build genuinely robust scripts — exactly the toolkit behind this week's project." },
        { h: "What's coming next", p: "Next week you'll meet NumPy — the library that makes numeric work on entire columns of data dramatically faster and more concise than hand-written loops. Everything about type conversion, loops, and error handling you've built so far transfers directly." }
      ],
      languageTask: {
        title: "Full pipeline: read, parse, validate, report",
        prompt: "Write a script that reads CSV text, converts price and qty, skips and counts bad rows, computes the grand total, and prints a clean final report with both the total and the skip count.",
        starter: `import csv, io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,N/A,1
Monitor,1899.00,abc
Desk Lamp,259.00,1"""

# read, convert, skip bad rows (either price or qty could be bad), report
`,
        hint: "Both float(row['price']) and int(row['qty']) can fail — put both inside the same try block.",
        solution: `import csv, io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,N/A,1
Monitor,1899.00,abc
Desk Lamp,259.00,1"""

reader = csv.DictReader(io.StringIO(csv_text))
total = 0
skipped = 0
for row in reader:
    try:
        total += float(row["price"]) * int(row["qty"])
    except ValueError:
        skipped += 1
print(f"Grand total: R{total:.2f}")
print(f"Rows skipped due to bad data: {skipped}")`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project is exactly this pipeline, applied to a longer, messier order log. As a preview, write the summary line you'd want to see at the end of that report, using an f-string.",
        starter: `total = 4521.80
skipped = 3
processed = 27
`,
        hint: "Combine all three variables into one clear f-string summary.",
        solution: `total = 4521.80
skipped = 3
processed = 27
print(f"Processed {processed} orders successfully (R{total:.2f} total), skipped {skipped} rows with bad data.")`
      },
      quiz: [
        { type: "mcq", q: "The combination of with open(), csv.DictReader, and try/except together achieves:", options: ["Faster code execution only", "A robust pipeline that reads real files, parses them into usable records, and survives bad data without crashing", "Automatic data visualization", "Nothing beyond what a single print statement could do"], answer: 1, explain: "This is the exact combination behind almost every real-world data ingestion script." },
        { type: "predict", q: "What does this print?", code: `values = ["10", "x", "20", "y", "30"]
total = 0
skipped = 0
for v in values:
    try:
        total += int(v)
    except ValueError:
        skipped += 1
print(total, skipped)`, answer: "60 2", explain: "10+20+30=60 succeed; 'x' and 'y' fail conversion and are counted as skipped." },
        { type: "mcq", q: "Why does this course use io.StringIO(csv_text) instead of a real file path in exercises?", options: ["It's required by Python", "It lets exercises simulate CSV file content from a plain string, without needing an actual file on disk — the same DictReader code works identically on a real file", "StringIO is faster than real files", "It's only for testing and never used in real code"], answer: 1, explain: "io.StringIO wraps a string so it behaves like a file object — useful for examples and tests, and a real technique used in production code too." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[5] = "p5";
