/* DataPath Academy — Week 1: Python Absolute Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = [];

DPA.CURRICULUM.push({
  week: 1,
  id: "w1",
  title: "Python Absolute Foundations",
  theme: "Think like a programmer for the first time: variables, types, strings, and operators.",
  days: [
    {
      id: "w1d1", day: 1, title: "Hello, Python — Variables & print()",
      objective: "Write and run your first Python statements, and understand what a variable actually is.",
      lesson: [
        { h: "Why Python for data analysis?", p: "Python is consistently ranked the #1 language for data analytics — not because it's the fastest, but because one language takes you from cleaning a spreadsheet to building a machine-learning model, with a massive ecosystem (pandas, NumPy, matplotlib, scikit-learn) built around exactly that journey. Every single skill you build in this course compounds into the next one." },
        { h: "What a variable actually is", p: "Think of a variable as a labeled box in your computer's memory. `name = \"Ada\"` creates a box labeled 'name' and puts the text \"Ada\" inside it. From then on, writing `name` anywhere in your code means 'go get whatever is in that box right now'. The box's contents can change — that's the whole point of a *variable*.", code: `name = "Ada"\nage = 28\nprint(name, age)` },
        { h: "Dynamic typing — no declarations needed", p: "In many languages you must declare a variable's type before using it (e.g. `int age;`). Python figures the type out automatically from whatever value you assign, and happily lets you reassign a variable to a completely different type later. This is convenient, but it also means Python won't stop you from accidentally mixing types by mistake — that discipline is on you, and it's exactly the kind of bug that causes real headaches in data work." },
        { h: "Naming rules and conventions", p: "Variable names use snake_case in Python (all lowercase, words separated by underscores: `total_revenue`, not `TotalRevenue` or `totalRevenue`). Names can't start with a digit, can't contain spaces or hyphens, and can't be a reserved word like `class`, `for`, or `print`. Beyond the rules: name things descriptively. `x = 49.99` tells a reader nothing; `unit_price = 49.99` tells them everything." },
        { h: "print() in depth", p: "print() writes text to the console so you can see what your program is doing — it's the tool you'll reach for constantly to sanity-check your own code. Pass multiple values separated by commas and Python inserts a space between them automatically. You'll learn far more precise formatting with f-strings on Day 3." }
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
        { type: "mcq", q: "What will print(\"a\", \"b\") output?", options: ["ab", "a b", "a, b", "Error"], answer: 1, explain: "print() inserts a single space between comma-separated arguments by default." },
        { type: "mcq", q: "Why does Python not require you to declare a variable's type first?", options: ["Python doesn't have types at all", "Python infers the type automatically from the assigned value (dynamic typing)", "All Python variables are text by default", "It's a syntax error to use types in Python"], answer: 1, explain: "Python is dynamically typed — the type is determined at runtime from the value, and can even change if you reassign the variable." }
      ]
    },
    {
      id: "w1d2", day: 2, title: "Data Types & Type Conversion",
      objective: "Recognize Python's core data types and convert between them safely.",
      lesson: [
        { h: "The four types you'll use constantly", p: "int (whole numbers), float (decimals), str (text), bool (True/False). Use type(x) to check what you're working with at any point — this is one of the first things to check when a script isn't behaving as expected.", code: `print(type(42))\nprint(type(3.14))\nprint(type("hi"))\nprint(type(True))` },
        { h: "Why types matter in data analysis", p: "Every value read from a CSV file arrives as text (str) — even numbers. Doing math on a str price before converting it causes bugs or crashes. This trips up almost every beginner at least once, and it's worth internalizing now: 'looks like a number' and 'is a number' are two very different things in Python." },
        { h: "Converting types explicitly", p: "int(), float(), str(), and bool() convert between types. Converting text that isn't actually numeric — like int(\"abc\") — raises a ValueError and stops your program. In real data work, you'll almost always wrap risky conversions in error handling (Week 5)." },
        { h: "The falsy/truthy gotcha", p: "bool() reveals something surprising: bool(0), bool(\"\"), bool(None), and bool([]) are all False; almost everything else is True. This matters because Python lets you use any value directly in an `if` condition — `if some_list:` silently checks 'is this list non-empty', not 'does this list exist'." },
        { h: "Common mistake to avoid", p: "A very frequent beginner bug: writing `\"5\" + 3` and expecting 8. Python raises a TypeError instead, because you can't add a string and an int directly — you must convert first: `int(\"5\") + 3`. Watch for this whenever your data mixes types unexpectedly." }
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
        { type: "mcq", q: "Which line raises an error?", options: [`int("42")`, `float("3.14")`, `int("hello")`, `str(42)`], answer: 2, explain: "\"hello\" isn't a valid number, so int(\"hello\") raises a ValueError." },
        { type: "mcq", q: "Which of these evaluates to False when passed to bool()?", options: ["\"False\" (the string)", "1", "\"\" (empty string)", "[0]"], answer: 2, explain: "An empty string is falsy. Interestingly, the string \"False\" is NOT falsy — any non-empty string is truthy, regardless of its content." }
      ]
    },
    {
      id: "w1d3", day: 3, title: "Strings: Slicing, Methods & f-strings",
      objective: "Manipulate and format text — the backbone of cleaning real-world data.",
      lesson: [
        { h: "Strings are sequences", p: "Every character has a position, starting at 0. Use [i] to grab one character, [-1] for the last one, and [a:b] to slice a range (which stops *before* index b, not including it).", code: `s = "data analyst"\nprint(s[0])\nprint(s[-1])\nprint(s[0:4])` },
        { h: "Handy string methods", p: ".upper(), .lower(), .strip(), .split(), .replace(), and .title() are the ones you'll reach for daily when cleaning text columns. Methods can be chained: `\"  Ada \".strip().upper()` runs left to right, giving \"ADA\"." },
        { h: "Searching inside strings", p: ".startswith(), .endswith(), and the `in` keyword let you check for substrings without manual loops: `\"error\" in log_line` returns True/False instantly. This is exactly how you'll flag rows of data that match a pattern." },
        { h: "f-strings — the modern way to format text", p: "Wrap a string with f\" \" and put variables directly inside curly braces. You can even do quick math inside the braces, and control decimal places with a format spec.", code: `total = 149.973\nprint(f"Total: R{total:.2f}")  # Total: R149.97` },
        { h: "Why this matters for DA", p: "Nearly every real dataset has text fields that need cleaning before they're usable: extra whitespace from a form, inconsistent capitalization (\"johannesburg\" vs \"Johannesburg\"), or values you need to search or reformat for a report. String methods are the tools for all of it." }
      ],
      languageTask: {
        title: "Slice & clean a name",
        prompt: "Clean up a messy name: strip extra whitespace and fix the casing to Title Case.",
        starter: `raw_name = "  THAMI nqola  "\n`,
        hint: "Chain .strip() and .title().",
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
        { type: "mcq", q: "Which correctly builds an f-string?", options: [`f"Total: {x}"`, `f"Total: (x)"`, `"Total: {x}"`, "fstring(x)"], answer: 0, explain: "f-strings need the f prefix and curly braces around the variable." },
        { type: "predict", q: "What does this print?", code: `print("error" in "system error: disk full")`, answer: "True", explain: "The `in` keyword checks whether one string appears anywhere inside another." }
      ]
    },
    {
      id: "w1d4", day: 4, title: "Numbers & Operators",
      objective: "Use arithmetic, comparison, and boolean logic to answer questions about data.",
      lesson: [
        { h: "Arithmetic operators", p: "+ - * / do the obvious thing. // is floor division (drops the remainder), % is modulo (the remainder itself), and ** is exponent. // and % together are how you'd split a number into groups plus a leftover — useful more often than it first sounds.", code: `print(17 // 5)   # 3\nprint(17 % 5)    # 2\nprint(2 ** 3)    # 8` },
        { h: "Order of operations", p: "Python follows standard math precedence (PEMDAS): parentheses first, then exponents, then multiplication/division, then addition/subtraction. When in doubt, add parentheses — `(price * qty) - discount` is clearer than relying on memorized precedence rules, and it protects you from subtle bugs." },
        { h: "Comparison operators", p: "== != > < >= <= all return a boolean (True/False). This is exactly how you'll filter rows of data later on: 'give me every row where price > 100' is, underneath, just this comparison operator repeated across many rows." },
        { h: "Boolean logic", p: "Combine conditions with and / or / not — e.g. `price > 100 and in_stock == True`. `and` requires both sides to be True; `or` requires at least one; `not` flips a boolean. Python evaluates left-to-right and stops early when the result is already determined (called short-circuiting)." },
        { h: "A note on float precision", p: "You'll sometimes see `0.1 + 0.2` print as `0.30000000000000004` instead of exactly `0.3`. This isn't a Python bug — it's how all computers store decimal numbers in binary. For money and precise reporting, round with `round(x, 2)` or format with `:.2f` rather than comparing floats for exact equality." }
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
        { type: "predict", q: "What does this print?", code: `print(2 ** 3)`, answer: "8", explain: "** is exponentiation: 2 to the power of 3." },
        { type: "mcq", q: "Why might 0.1 + 0.2 not print as exactly 0.3 in Python?", options: ["It's a bug specific to Python", "Computers store decimals in binary, which can't represent some decimal fractions exactly", "Python always rounds down", "You must import a 'decimal' module before adding floats"], answer: 1, explain: "This is a property of binary floating-point representation shared by virtually every programming language, not a Python-specific issue." }
      ]
    },
    {
      id: "w1d5", day: 5, title: "Input, Comments & Week 1 Wrap-Up",
      objective: "Combine everything from Week 1 into one small script.",
      lesson: [
        { h: "Comments", p: "Anything after # is ignored by Python and read only by humans. Analysts write comments to explain assumptions and decisions about the data — future-you will thank present-you. A good comment explains *why*, not *what* (the code already shows what)." },
        { h: "input()", p: "Reads what the user types as a string — always. If you need a number, convert it: age = int(input()). In this course, most exercises use hardcoded values instead of input() so your work is repeatable and testable, but it's essential to know for interactive scripts." },
        { h: "Writing readable code from day one", p: "Even at this early stage, habits matter: descriptive variable names, consistent spacing around operators (`x = 1`, not `x=1`), and breaking a long calculation into a few named steps instead of one dense line. Code is read far more often than it's written — including by you, a week later." },
        { h: "Week 1 recap", p: "Variables store values. Types (int/float/str/bool) determine what you can do with them, and must sometimes be converted explicitly. Strings can be sliced, cleaned, and formatted with f-strings. Operators compute and compare, feeding into boolean logic. Comments explain your thinking. Next week: making decisions with if/elif/else." }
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
        { type: "mcq", q: "Why do comments matter in a data analysis script?", options: ["They make the code run faster", "They explain assumptions and decisions to future readers, including you", "Python requires at least one comment per file", "They convert data types automatically"], answer: 1, explain: "Comments have zero effect on execution — they exist purely to communicate intent." },
        { type: "mcq", q: "A good comment generally explains:", options: ["What the code does, line by line", "Why a decision was made, which the code alone can't show", "The entire history of the project", "Nothing — comments should be avoided entirely"], answer: 1, explain: "Well-named variables and clear code already show *what* is happening; comments earn their place by explaining *why*." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[1] = "p1";
