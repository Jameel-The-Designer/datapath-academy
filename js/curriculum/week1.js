/* DataPath Academy — Week 1: Python Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = [];

DPA.CURRICULUM.push({
  week: 1,
  id: "w1",
  title: "Python Foundations",
  theme: "Think like a programmer: variables, types, and your first lines of real code.",
  days: [
    {
      id: "w1d1", day: 1, title: "Hello, Python — Variables & print()",
      objective: "Write and run your first Python statements, and store values in variables.",
      lesson: [
        { h: "Why Python for data analysis?", p: "Python is the most widely used language in data analytics because it's readable, has a huge ecosystem (pandas, NumPy, matplotlib), and the same language takes you from a spreadsheet-sized task to a machine-learning model. Every skill you build here compounds." },
        { h: "Variables", p: "A variable is a named box that holds a value. Python figures out the type automatically — you don't declare it. Names should be snake_case, can't start with a digit, and can't be a reserved word like class or print.", code: `name = "Ada"\nage = 28\nprint(name, age)` },
        { h: "print() is your best friend", p: "print() displays values to the console. Pass multiple values separated by commas and Python inserts spaces automatically — this is how you'll sanity-check your code every single day." }
      ],
      languageTask: {
        title: "Introduce yourself in code",
        prompt: "Create three variables — name, age, city — with your own details, then use one print() statement to introduce yourself using all three.",
        starter: `name = ""\nage = 0\ncity = ""\n\n# print a sentence introducing yourself\n`,
        hint: "print() can take multiple values separated by commas — it adds spaces between them automatically.",
        solution: `name = "Thami"\nage = 24\ncity = "Johannesburg"\nprint("My name is", name, "I am", age, "years old, and I live in", city)`
      },
      projectPrepTask: {
        title: "Every project starts with data",
        prompt: "Real datasets are just organised facts. Store one sales 'receipt' as three variables — product, price, qty — and print a line describing it.",
        starter: `product = ""\nprice = 0\nqty = 0\n`,
        hint: "print(product, price, qty) is enough for today — formatting comes later this week.",
        solution: `product = "Notebook"\nprice = 49.99\nqty = 3\nprint(product, price, qty)`
      },
      quiz: [
        { type: "mcq", q: "Which of these is a valid Python variable name?", options: ["2total", "total_2", "total-2", "class"], answer: 1, explain: "Names can't start with a digit, can't contain hyphens (Python reads that as subtraction), and can't be a reserved word like class." },
        { type: "predict", q: "What does this print?", code: `x = 10\nx = x + 5\nprint(x)`, answer: "15", explain: "x is reassigned to its old value (10) plus 5, giving 15." },
        { type: "mcq", q: "What will print(\"a\", \"b\") output?", options: ["ab", "a b", "a, b", "Error"], answer: 1, explain: "print() inserts a single space between comma-separated arguments by default." }
      ]
    },
    {
      id: "w1d2", day: 2, title: "Data Types & Type Conversion",
      objective: "Recognize Python's core data types and convert between them safely.",
      lesson: [
        { h: "The four types you'll use constantly", p: "int (whole numbers), float (decimals), str (text), bool (True/False). Use type(x) to check what you're working with.", code: `print(type(42))\nprint(type(3.14))\nprint(type("hi"))\nprint(type(True))` },
        { h: "Why types matter in data analysis", p: "Every value read from a CSV file arrives as text (str) — even numbers. Doing math on a str price before converting it causes bugs or crashes. This trips up almost every beginner at least once." },
        { h: "Converting types", p: "int(), float(), str(), and bool() convert between types. Converting text that isn't actually numeric — like int(\"abc\") — raises a ValueError." }
      ],
      languageTask: {
        title: "Fix the type bug",
        prompt: "This code tries to multiply a text price by a quantity and doesn't do what you'd expect. Fix it so total is a real number.",
        starter: `price_text = "49.99"\nquantity = 3\ntotal = price_text * quantity  # bug: repeats the string instead of multiplying!\nprint(total)`,
        hint: "You need float(price_text), not the raw string.",
        solution: `price_text = "49.99"\nquantity = 3\ntotal = float(price_text) * quantity\nprint(total)`
      },
      projectPrepTask: {
        title: "Clean a messy number",
        prompt: "Real data often looks like \"R 1,299.00\". Strip the currency symbol and comma, then convert it to a usable float.",
        starter: `raw = "R 1,299.00"\n# turn raw into a usable float\n`,
        hint: "Chain .replace(\"R\", \"\").replace(\",\", \"\").strip() before calling float().",
        solution: `raw = "R 1,299.00"\ncleaned = raw.replace("R", "").replace(",", "").strip()\nprice = float(cleaned)\nprint(price)`
      },
      quiz: [
        { type: "mcq", q: "What is the type of the value 3.0?", options: ["int", "float", "str", "bool"], answer: 1, explain: "Any number written with a decimal point is a float, even 3.0." },
        { type: "predict", q: "What does this print?", code: `print(type(10) == type(10.0))`, answer: "False", explain: "10 is an int and 10.0 is a float — different types, so the comparison is False." },
        { type: "mcq", q: "Which line raises an error?", options: [`int("42")`, `float("3.14")`, `int("hello")`, `str(42)`], answer: 2, explain: "\"hello\" isn't a valid number, so int(\"hello\") raises a ValueError." }
      ]
    },
    {
      id: "w1d3", day: 3, title: "Strings: Slicing, Methods & f-strings",
      objective: "Manipulate and format text — the backbone of cleaning real-world data.",
      lesson: [
        { h: "Strings are sequences", p: "Every character has a position, starting at 0. Use [i] to grab one character, [-1] for the last one, and [a:b] to slice a range.", code: `s = "data analyst"\nprint(s[0])\nprint(s[-1])\nprint(s[0:4])` },
        { h: "Handy string methods", p: ".upper(), .lower(), .strip(), .split(), .replace(), and .title() are the ones you'll reach for daily when cleaning text columns." },
        { h: "f-strings", p: "The modern way to build strings with embedded values — wrap the string with f\" \" and put variables in curly braces.", code: `total = 149.97\nprint(f"Total: R{total}")` }
      ],
      languageTask: {
        title: "Slice & clean a name",
        prompt: "Clean up a messy name: strip extra whitespace and fix the casing to Title Case.",
        starter: `raw_name = "  THAMI nqola  "\n`,
        hint: "Chain .strip() and .title() together.",
        solution: `raw_name = "  THAMI nqola  "\nclean_name = raw_name.strip().title()\nprint(clean_name)`
      },
      projectPrepTask: {
        title: "Build a formatted report line",
        prompt: "Given product, price and qty, print a receipt-style line like '3x Notebook @ R49.99 = R149.97' using one f-string.",
        starter: `product = "Notebook"\nprice = 49.99\nqty = 3\n`,
        hint: `Try: f"{qty}x {product} @ R{price} = R{price*qty:.2f}"`,
        solution: `product = "Notebook"\nprice = 49.99\nqty = 3\nprint(f"{qty}x {product} @ R{price} = R{price*qty:.2f}")`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `s = "data analyst"\nprint(s[0:4])`, answer: "data", explain: "Slicing [0:4] grabs characters at index 0,1,2,3 — 'd','a','t','a'." },
        { type: "mcq", q: "What does 'Hello'.upper() return?", options: ["hello", "HELLO", "Hello", "Error"], answer: 1, explain: ".upper() converts every letter to uppercase." },
        { type: "mcq", q: "Which correctly builds an f-string?", options: [`f"Total: {x}"`, `f"Total: (x)"`, `"Total: {x}"`, "fstring(x)"], answer: 0, explain: "f-strings need the f prefix and curly braces around the variable." }
      ]
    },
    {
      id: "w1d4", day: 4, title: "Numbers & Operators",
      objective: "Use arithmetic, comparison, and boolean logic to answer questions about data.",
      lesson: [
        { h: "Arithmetic operators", p: "+ - * / do the obvious thing. // is floor division (drops the remainder), % is modulo (the remainder itself), and ** is exponent.", code: `print(17 // 5)   # 3\nprint(17 % 5)    # 2\nprint(2 ** 3)    # 8` },
        { h: "Comparison operators", p: "== != > < >= <= all return a boolean (True/False). This is exactly how you'll filter rows of data later on." },
        { h: "Boolean logic", p: "Combine conditions with and / or / not — e.g. price > 100 and in_stock == True." }
      ],
      languageTask: {
        title: "Compute a discounted price",
        prompt: "Given price and discount_percent, compute the final price after the discount.",
        starter: `price = 250\ndiscount_percent = 20\n`,
        hint: "final_price = price - (price * discount_percent / 100)",
        solution: `price = 250\ndiscount_percent = 20\nfinal_price = price - (price * discount_percent / 100)\nprint(final_price)`
      },
      projectPrepTask: {
        title: "Flag low stock",
        prompt: "Given stock_count and reorder_level, compute a boolean needs_reorder that is True when stock is below the reorder level.",
        starter: `stock_count = 4\nreorder_level = 10\n`,
        hint: "needs_reorder = stock_count < reorder_level",
        solution: `stock_count = 4\nreorder_level = 10\nneeds_reorder = stock_count < reorder_level\nprint(needs_reorder)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `print(17 // 5, 17 % 5)`, answer: "3 2", explain: "17 // 5 floors to 3, and 17 % 5 is the remainder, 2." },
        { type: "mcq", q: "What does 5 > 3 and 2 > 4 evaluate to?", options: ["True", "False", "Error", "None"], answer: 1, explain: "5 > 3 is True but 2 > 4 is False, and True and False is False." },
        { type: "predict", q: "What does this print?", code: `print(2 ** 3)`, answer: "8", explain: "** is exponentiation: 2 to the power of 3." }
      ]
    },
    {
      id: "w1d5", day: 5, title: "Input, Comments & Week 1 Wrap-Up",
      objective: "Combine everything from Week 1 into one small script.",
      lesson: [
        { h: "Comments", p: "Anything after # is ignored by Python and read only by humans. Analysts write comments to explain assumptions and decisions about the data — future-you will thank present-you." },
        { h: "input()", p: "Reads what the user types as a string — always. If you need a number, convert it: age = int(input())." },
        { h: "Week 1 recap", p: "Variables store values. Types (int/float/str/bool) determine what you can do with them. Strings can be sliced, cleaned, and formatted. Operators compute and compare. Comments explain your thinking. Next week: making decisions and repeating work." }
      ],
      languageTask: {
        title: "Mini receipt script",
        prompt: "Write one script that defines product, price and qty, computes the total, and prints a formatted receipt line — with a comment explaining the calculation.",
        starter: `# TODO: define product, price, qty\n# TODO: compute total\n# TODO: print a formatted receipt line\n`,
        hint: "This is everything from Monday to Thursday combined — reuse your earlier code.",
        solution: `# Receipt for one line item\nproduct = "Wireless Mouse"\nprice = 129.50\nqty = 2\ntotal = price * qty  # unit price times quantity\nprint(f"{qty}x {product} @ R{price:.2f} = R{total:.2f}")`
      },
      projectPrepTask: {
        title: "Preview: what's a dataset?",
        prompt: "Next week you'll start turning many of these single 'receipts' into a list of records — the shape of every real dataset. For now, compute totals for three separate items using three sets of variables.",
        starter: `# Compute totals for three items\n`,
        hint: "Repeat the same pattern three times with different variable names, e.g. total_1, total_2, total_3.",
        solution: `total_1 = 129.50 * 2\ntotal_2 = 49.99 * 1\ntotal_3 = 899.00 * 1\nprint(total_1, total_2, total_3)`
      },
      quiz: [
        { type: "mcq", q: "What symbol starts a comment in Python?", options: ["//", "#", "--", "<!--"], answer: 1, explain: "Python comments start with #." },
        { type: "mcq", q: "input() always returns which type, no matter what the user types?", options: ["int", "float", "str", "bool"], answer: 2, explain: "input() always gives back a string — you must convert it yourself if you need a number." },
        { type: "mcq", q: "Why do comments matter in a data analysis script?", options: ["They make the code run faster", "They explain assumptions and decisions to future readers, including you", "Python requires at least one comment per file", "They convert data types automatically"], answer: 1, explain: "Comments have zero effect on execution — they exist purely to communicate intent." }
      ]
    }
  ]
});
