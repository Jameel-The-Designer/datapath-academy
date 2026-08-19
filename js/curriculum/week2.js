/* DataPath Academy — Week 2: Control Flow, Lists & Functions */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 2,
  id: "w2",
  title: "Control Flow & Functions",
  theme: "Make decisions, repeat work, and package logic into reusable functions.",
  days: [
    {
      id: "w2d1", day: 1, title: "if / elif / else",
      objective: "Make your program branch based on conditions.",
      lesson: [
        { h: "Branching with if", p: "if/elif/else lets your code take different paths. Python uses indentation (not braces) to define each block — 4 spaces is the convention.", code: `spend = 750\nif spend >= 1000:\n    tier = "Gold"\nelif spend >= 500:\n    tier = "Silver"\nelse:\n    tier = "Bronze"\nprint(tier)` },
        { h: "Combining conditions", p: "Use and / or inside a single if instead of nesting multiple ifs when you're checking related things together." },
        { h: "Where this shows up in DA", p: "Categorizing values into tiers — 'High/Medium/Low' spend, 'Pass/Fail' scores — is one of the most common things an analyst's code does." }
      ],
      languageTask: {
        title: "Grade the discount tier",
        prompt: "Given spend, set tier to 'Gold' if spend >= 1000, 'Silver' if >= 500, otherwise 'Bronze'.",
        starter: `spend = 750\n`,
        hint: "Check the highest tier first with if, then elif for the next, then else.",
        solution: `spend = 750\nif spend >= 1000:\n    tier = "Gold"\nelif spend >= 500:\n    tier = "Silver"\nelse:\n    tier = "Bronze"\nprint(tier)`
      },
      projectPrepTask: {
        title: "Flag suspicious orders",
        prompt: "Given qty and price, set status to 'Review' if qty > 50 or price > 5000, otherwise 'OK'.",
        starter: `qty = 80\nprice = 120\n`,
        hint: "Combine both checks in one if with 'or'.",
        solution: `qty = 80\nprice = 120\nif qty > 50 or price > 5000:\n    status = "Review"\nelse:\n    status = "OK"\nprint(status)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")`, answer: "odd", explain: "7 % 2 is 1, not 0, so the else branch runs." },
        { type: "mcq", q: "What does Python use to define a code block instead of curly braces?", options: ["Semicolons", "Indentation", "Parentheses", "Nothing — blocks aren't a thing"], answer: 1, explain: "Consistent indentation (usually 4 spaces) is how Python knows what's inside a block." },
        { type: "mcq", q: "elif is short for:", options: ["else if", "end if", "element if", "exit if"], answer: 0, explain: "elif lets you chain additional conditions after the first if." }
      ]
    },
    {
      id: "w2d2", day: 2, title: "Lists",
      objective: "Store and manipulate ordered collections of values — the building block of every dataset.",
      lesson: [
        { h: "Creating and indexing lists", p: "A list holds an ordered collection. Index from 0, or use negative indices to count from the end, and slice with [a:b].", code: `prices = [199.99, 49.50, 899.00, 12.75]\nprint(prices[0])\nprint(prices[-1])` },
        { h: "Common methods", p: ".append() adds an item, len() gives the count, .sort() orders it in place, and sum()/min()/max() work directly on numeric lists." },
        { h: "The DA mental model", p: "A column of a real dataset is, structurally, just a list of values. Everything you learn about lists transfers directly to how pandas columns behave." }
      ],
      languageTask: {
        title: "Work the price list",
        prompt: "Given a list of prices, print its length, its maximum value, then append a new price and print the list again.",
        starter: `prices = [199.99, 49.50, 899.00, 12.75]\n`,
        hint: "len(prices), max(prices), and prices.append(...) — in that order.",
        solution: `prices = [199.99, 49.50, 899.00, 12.75]\nprint(len(prices))\nprint(max(prices))\nprices.append(59.99)\nprint(prices)`
      },
      projectPrepTask: {
        title: "Build your first product list",
        prompt: "Create a list of 5 product names for an upcoming project's dataset, then print the 2nd item and the last item.",
        starter: `products = []\n`,
        hint: "Remember: index 1 is the second item, and index -1 is always the last.",
        solution: `products = ["Notebook", "Pen Set", "Mouse", "Monitor", "Keyboard"]\nprint(products[1])\nprint(products[-1])`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `nums = [4, 8, 15, 16, 23, 42]\nprint(nums[2])`, answer: "15", explain: "Index 2 is the third item: 4(0), 8(1), 15(2)." },
        { type: "mcq", q: "Which method adds one item to the end of a list?", options: [".add()", ".append()", ".insert()", ".push()"], answer: 1, explain: ".append() adds a single item to the end. .insert() also works but needs a position." },
        { type: "predict", q: "What does this print?", code: `nums = [3, 1, 4, 1, 5]\nnums.sort()\nprint(nums)`, answer: "[1, 1, 3, 4, 5]", explain: ".sort() reorders the list in place, ascending by default." }
      ]
    },
    {
      id: "w2d3", day: 3, title: "for & while Loops",
      objective: "Automate repetition across a list, and repeat until a condition is met.",
      lesson: [
        { h: "for item in list", p: "The pattern you'll use in almost every script you ever write as an analyst — process every row, one at a time.", code: `prices = [199.99, 49.50, 899.00]\nfor p in prices:\n    print(p)` },
        { h: "range() for counted loops", p: "for i in range(5) loops 5 times (0 through 4) without needing a list. range(1, 11) goes from 1 to 10." },
        { h: "while loops", p: "Repeats as long as a condition stays True. break exits a loop early, continue skips to the next iteration. Watch out for conditions that never become False — that's an infinite loop." }
      ],
      languageTask: {
        title: "Total the prices",
        prompt: "Loop over a list of prices with a for loop, adding up only the ones at or under R1000.",
        starter: `prices = [199.99, 49.50, 899.00, 12.75, 1500.00]\ntotal = 0\n`,
        hint: "Use if p <= 1000: inside the loop before adding to total.",
        solution: `prices = [199.99, 49.50, 899.00, 12.75, 1500.00]\ntotal = 0\nfor p in prices:\n    if p <= 1000:\n        total += p\nprint(total)`
      },
      projectPrepTask: {
        title: "Count low-stock items",
        prompt: "Loop over a list of stock counts and count how many are below 10.",
        starter: `stock = [4, 25, 8, 60, 2, 15]\ncount = 0\n`,
        hint: "Increment count by 1 each time you find a value under 10.",
        solution: `stock = [4, 25, 8, 60, 2, 15]\ncount = 0\nfor s in stock:\n    if s < 10:\n        count += 1\nprint(count)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `total = 0\nfor i in range(3):\n    total += i\nprint(total)`, answer: "3", explain: "range(3) gives 0, 1, 2. Their sum is 3." },
        { type: "mcq", q: "What keyword immediately exits a loop?", options: ["continue", "stop", "break", "exit"], answer: 2, explain: "break stops the loop entirely; continue only skips to the next iteration." },
        { type: "mcq", q: "What's the risk of a while loop whose condition never becomes False?", options: ["SyntaxError", "It runs forever (an infinite loop)", "Python auto-stops after 1000 iterations", "Nothing, it's fine"], answer: 1, explain: "Always make sure something inside the loop moves the condition toward False." }
      ]
    },
    {
      id: "w2d4", day: 4, title: "Functions",
      objective: "Package logic into reusable, testable functions.",
      lesson: [
        { h: "def, parameters, return", p: "A function bundles code you can call by name with different inputs. return sends a value back to be used elsewhere — it's different from print(), which only displays.", code: `def apply_discount(price, percent):\n    return price - (price * percent / 100)\n\nprint(apply_discount(200, 10))` },
        { h: "Default values", p: "def apply_discount(price, percent=10): lets you call the function without specifying percent, falling back to 10." },
        { h: "Why functions matter in DA", p: "Instead of copy-pasting the same cleaning or calculation logic for every row, you write it once as a function and reuse it — fewer bugs, easier fixes." }
      ],
      languageTask: {
        title: "Write a discount function",
        prompt: "Write apply_discount(price, percent) that returns the discounted price, then call it twice with different arguments.",
        starter: `def apply_discount(price, percent):\n    # return the discounted price\n    pass\n`,
        hint: "return price - (price * percent / 100)",
        solution: `def apply_discount(price, percent):\n    return price - (price * percent / 100)\n\nprint(apply_discount(200, 10))\nprint(apply_discount(50, 25))`
      },
      projectPrepTask: {
        title: "Write a row formatter function",
        prompt: "Write format_row(product, price, qty) that returns a formatted string like your Week 1 receipt line, then call it for two different products.",
        starter: `def format_row(product, price, qty):\n    pass\n`,
        hint: "Reuse the f-string pattern from Week 1 Day 3, but put it inside a return statement.",
        solution: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nprint(format_row("Mouse", 129.50, 2))\nprint(format_row("Monitor", 1899.00, 1))`
      },
      quiz: [
        { type: "mcq", q: "What's the difference between return and print() inside a function?", options: ["No difference", "return sends a value back to be used elsewhere; print() only displays text", "print() is faster", "return only works inside loops"], answer: 1, explain: "You can do further work with a returned value; a printed value just appears in the console." },
        { type: "predict", q: "What does this print?", code: `def add(a, b):\n    return a + b\nprint(add(3, 4) + 1)`, answer: "8", explain: "add(3,4) returns 7, and 7 + 1 is 8." },
        { type: "mcq", q: "What happens if a function has no return statement?", options: ["SyntaxError", "It returns None", "It returns 0", "It returns an empty string"], answer: 1, explain: "A function without an explicit return implicitly returns None." }
      ]
    },
    {
      id: "w2d5", day: 5, title: "Dictionaries & Week 2 Wrap-Up",
      objective: "Model real-world records with key-value pairs, and combine everything from this week.",
      lesson: [
        { h: "Creating and accessing dicts", p: "A dictionary maps keys to values — perfect for a single record like one product. Access with [\"key\"], add/update with the same syntax, and .get(\"key\", default) avoids crashing on a missing key.", code: `product = {"name": "Keyboard", "price": 349.00}\nprint(product["name"])\nprint(product.get("qty", 1))` },
        { h: "Looping over dicts", p: "for key, value in product.items(): lets you visit every field." },
        { h: "The big idea: a list of dicts = a dataset", p: "A list where every dict has the same keys is structurally identical to a table with rows and columns. This is literally what's happening inside a pandas DataFrame — you're about to build one by hand." }
      ],
      languageTask: {
        title: "Build a product record",
        prompt: "Create a dict for one product with keys name, price, qty, and print a formatted line using its values.",
        starter: `product = {}\n`,
        hint: "Access dict values the same way you'd use variables inside an f-string: product['name'].",
        solution: `product = {"name": "Keyboard", "price": 349.00, "qty": 3}\nprint(f"{product['qty']}x {product['name']} = R{product['price']*product['qty']:.2f}")`
      },
      projectPrepTask: {
        title: "Build your mini dataset",
        prompt: "Create a list of 3 product dicts (keys: product, price, qty), loop over it printing each formatted line using the format_row function, and print a grand total. This is a direct rehearsal for this week's project.",
        starter: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nreceipts = [\n    # add 3 dicts here with keys: product, price, qty\n]\n`,
        hint: "Loop with 'for r in receipts:' and access each field with r['product'], r['price'], r['qty'].",
        solution: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nreceipts = [\n    {"product": "Notebook", "price": 49.99, "qty": 3},\n    {"product": "Pen Set", "price": 89.00, "qty": 1},\n    {"product": "Mouse", "price": 129.50, "qty": 2},\n]\n\ngrand_total = 0\nfor r in receipts:\n    print(format_row(r["product"], r["price"], r["qty"]))\n    grand_total += r["price"] * r["qty"]\nprint(f"Grand total: R{grand_total:.2f}")`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `d = {"a": 1, "b": 2}\nprint(d["b"])`, answer: "2", explain: "Dictionary access by key returns its value." },
        { type: "mcq", q: "Which method safely gets a key that might not exist, returning a default instead of crashing?", options: ["d.find()", "d.get()", "d.fetch()", "d.safe()"], answer: 1, explain: "d.get('key', default) never raises a KeyError." },
        { type: "mcq", q: "A list of dictionaries, where every dict has the same keys, is structurally the same as:", options: ["A single number", "A table / dataset with rows and columns", "A function", "A string"], answer: 1, explain: "Each dict is a row; each shared key is a column — exactly the shape pandas works with." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[2] = "p1";
