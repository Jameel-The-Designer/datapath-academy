/* DataPath Academy — Week 3: Data Structures Deep-Dive & File Handling */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 3,
  id: "w3",
  title: "Data Structures & File Handling",
  theme: "Work with real files, handle errors gracefully, and master every core data structure.",
  days: [
    {
      id: "w3d1", day: 1, title: "Tuples & Sets",
      objective: "Know when to reach for a tuple or a set instead of a list.",
      lesson: [
        { h: "Tuples — fixed, ordered records", p: "Tuples look like lists but can't be changed after creation. Great for a fixed-shape record, like a single (name, price) pair.", code: `product = ("Monitor", 1899.00)\nname, price = product\nprint(name, price)` },
        { h: "Sets — unique, unordered values", p: "A set automatically drops duplicates and has no guaranteed order. Converting a list to a set is the fastest way to deduplicate — a classic first step in cleaning real data.", code: `ids = [101, 102, 101, 105]\nprint(set(ids))` },
        { h: "Choosing the right structure", p: "list: ordered, changeable. tuple: ordered, fixed. set: unique, unordered. dict: key → value. You'll use all four constantly." }
      ],
      languageTask: {
        title: "Deduplicate customer IDs",
        prompt: "Given a list with duplicate IDs, get the unique ones and print them as a sorted list.",
        starter: `customer_ids = [101, 102, 101, 105, 102, 110]\n`,
        hint: "sorted(set(customer_ids)) converts to a set to dedupe, then back to a sorted list.",
        solution: `customer_ids = [101, 102, 101, 105, 102, 110]\nunique_ids = sorted(set(customer_ids))\nprint(unique_ids)`
      },
      projectPrepTask: {
        title: "A fixed record with a tuple",
        prompt: "Represent a product as a tuple (name, price), then unpack it into two variables and print a sentence.",
        starter: `product = ("Monitor", 1899.00)\n`,
        hint: "name, price = product unpacks both values in one line.",
        solution: `product = ("Monitor", 1899.00)\nname, price = product\nprint(f"{name} costs R{price:.2f}")`
      },
      quiz: [
        { type: "mcq", q: "What's the main difference between a list and a tuple?", options: ["Tuples can only hold numbers", "Tuples are immutable — they can't be changed after creation", "Lists can't be looped over", "There is no difference"], answer: 1, explain: "Once created, a tuple's contents are fixed." },
        { type: "predict", q: "What does this print?", code: `s = {1, 2, 2, 3, 3, 3}\nprint(len(s))`, answer: "3", explain: "Sets automatically discard duplicates, leaving only {1, 2, 3}." },
        { type: "mcq", q: "Sets are most useful for:", options: ["Keeping items in insertion order", "Storing key-value pairs", "Removing duplicate values", "Immutable fixed-size records"], answer: 2, explain: "A set's core superpower is guaranteeing uniqueness." }
      ]
    },
    {
      id: "w3d2", day: 2, title: "Nested Data Structures",
      objective: "Navigate the list-of-dicts and dict-of-lists shapes real datasets come in.",
      lesson: [
        { h: "Reaching into nested data", p: "Data structures often nest — a dict containing a list of dicts is extremely common. Chain [] to drill down.", code: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\nprint(store["products"][1]["price"])` },
        { h: "Looping through nested structures", p: "for p in store[\"products\"]: gives you each inner dict one at a time, just like any other list of dicts." },
        { h: "Why this matters", p: "JSON from APIs and many real-world datasets arrive nested. Before pandas can help, you often need to flatten or reach into this shape by hand." }
      ],
      languageTask: {
        title: "Reach into nested data",
        prompt: "Given a dict with a 'products' key holding a list of dicts, print the price of the second product.",
        starter: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\n`,
        hint: "store[\"products\"][1] gets the second dict, then [\"price\"] gets its price.",
        solution: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\nprint(store["products"][1]["price"])`
      },
      projectPrepTask: {
        title: "Sum nested values",
        prompt: "Loop over store['products'] and print the total value of all stock.",
        starter: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\ntotal = 0\n`,
        hint: "for p in store['products']: total += p['price']",
        solution: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\ntotal = 0\nfor p in store["products"]:\n    total += p["price"]\nprint(total)`
      },
      quiz: [
        { type: "predict", q: "Using store = {\"products\": [{\"name\": \"Mouse\"}, {\"name\": \"Keyboard\"}]}, what does this print?", code: `store = {"products": [{"name": "Mouse"}, {"name": "Keyboard"}]}\nprint(store["products"][0]["name"])`, answer: "Mouse", explain: "Index 0 is the first product dict, then ['name'] reads its name field." },
        { type: "mcq", q: "To get the price of the first product in a dict shaped like {'products': [...]}, you'd write:", options: ["store['products'][0]['price']", "store[0]['products']['price']", "store.products[0].price", "store['price']['products'][0]"], answer: 0, explain: "Drill down left to right: dict key, then list index, then dict key again." },
        { type: "mcq", q: "Nested data structures matter for data analysts because:", options: ["They make code run faster", "Real-world data (APIs, JSON, some CSVs) often arrives nested and must be navigated before analysis", "Python requires all data to be nested", "They replace the need for loops"], answer: 1, explain: "You'll hit nested JSON constantly once you start pulling data from APIs." }
      ]
    },
    {
      id: "w3d3", day: 3, title: "Reading & Writing Files",
      objective: "Read data from and write data to files the safe, standard way.",
      lesson: [
        { h: "The with open(...) pattern", p: "Always open files using 'with' — it automatically closes the file for you, even if an error happens partway through.", code: `with open("summary.txt", "w") as f:\n    f.write("Total sales: R2867.50")\n\nwith open("summary.txt", "r") as f:\n    print(f.read())` },
        { h: "Reading line by line", p: "f.readlines() gives a list of lines; .splitlines() does the same for a string already in memory. .strip() removes the trailing newline character." },
        { h: "A note on this sandbox", p: "The code runner here uses an in-browser filesystem, so file operations behave exactly like real Python — the exact same code works unchanged once you run it on your own machine against real files." }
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
        title: "Write a summary to a file",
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
        { type: "mcq", q: "What does .strip() typically remove when reading a line from a file?", options: ["All numbers", "Leading/trailing whitespace, including the newline character", "Every letter 's'", "Commas"], answer: 1, explain: "Lines read from a file usually end with \\n, which .strip() removes." },
        { type: "predict", q: "What does this print?", code: `text = """a
b
c"""
print(len(text.splitlines()))`, answer: "3", explain: "splitlines() breaks the string into 3 separate lines: 'a', 'b', 'c'." }
      ]
    },
    {
      id: "w3d4", day: 4, title: "The csv Module",
      objective: "Parse real CSV data into Python data structures — the exact bridge into pandas.",
      lesson: [
        { h: "Why CSV?", p: "Comma-Separated Values is the universal exchange format for tabular data — nearly every tool (Excel, SQL databases, web exports) can produce and read it." },
        { h: "csv.DictReader", p: "Turns each row into a dict using the header row as keys — this is what you'll use 95% of the time.", code: `import csv, io

csv_text = """product,price,qty
Mouse,129.50,2
Keyboard,349.00,1"""

reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(row)` },
        { h: "Everything arrives as text", p: "Just like input(), every field from a CSV — including numbers — is read as a string. You'll need Week 1's type conversion for every numeric column." }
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
      id: "w3d5", day: 5, title: "Error Handling & Week 3 Wrap-Up",
      objective: "Write scripts that don't crash on bad data, and consolidate everything from Week 3.",
      lesson: [
        { h: "try / except", p: "Wrap risky code in try, and handle the failure in except instead of letting the whole script crash.", code: `values = ["19.99", "n/a", "42.50"]\nfor v in values:\n    try:\n        print(float(v))\n    except ValueError:\n        print(f"Skipping bad value: {v}")` },
        { h: "Why this matters in DA", p: "Real datasets have missing or malformed values. A script that crashes on row 4,000 of 10,000 wastes your whole run — catch the problem and keep going." },
        { h: "Week 3 recap", p: "Tuples & sets, nested structures, file I/O, the csv module, and error handling — together, exactly the toolkit behind this week's project." }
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
        title: "Robust row processor",
        prompt: "Combine csv.DictReader with try/except so one bad price doesn't stop the whole loop — sum the rows that convert successfully.",
        starter: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00"""

# read rows, try to convert price to float, skip + warn on failure, sum the rest
`,
        hint: "Put the float() conversion and the addition to total inside the try block.",
        solution: `import csv, io

csv_text = """product,price
Mouse,129.50
Keyboard,N/A
Monitor,1899.00"""

reader = csv.DictReader(io.StringIO(csv_text))
total = 0
for row in reader:
    try:
        total += float(row["price"])
    except ValueError:
        print(f"Skipping {row['product']}: bad price '{row['price']}'")
print(f"Total: R{total:.2f}")`
      },
      quiz: [
        { type: "mcq", q: "What does try/except let you do?", options: ["Run code faster", "Catch and handle errors instead of crashing the whole script", "Skip writing functions", "Automatically fix bad data"], answer: 1, explain: "It contains the failure to just that one piece of code." },
        { type: "mcq", q: "Which exception is raised by float('abc')?", options: ["TypeError", "KeyError", "ValueError", "NameError"], answer: 2, explain: "'abc' isn't a valid number, so Python raises a ValueError." },
        { type: "mcq", q: "In real-world data analysis, error handling matters most because:", options: ["It's required by Python syntax", "Datasets are rarely perfectly clean, and one bad row shouldn't stop the entire analysis", "It makes plots prettier", "It's only used for web development"], answer: 1, explain: "Graceful handling of bad rows is a daily reality of working with real data." }
      ]
    }
  ]
});
