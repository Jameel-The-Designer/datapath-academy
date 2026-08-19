/* DataPath Academy — Week 4: Core Data Structures */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 4,
  id: "w4",
  title: "Core Data Structures",
  theme: "Master lists, dictionaries, tuples, and sets — the building blocks of every dataset you'll ever touch.",
  days: [
    {
      id: "w4d1", day: 1, title: "Lists Deep Dive",
      objective: "Store, access, and manipulate ordered collections of values fluently.",
      lesson: [
        { h: "Creating and indexing lists", p: "A list holds an ordered, changeable collection. Index from 0, use negative indices to count from the end, and slice with [a:b] to grab a range.", code: `prices = [199.99, 49.50, 899.00, 12.75]\nprint(prices[0])\nprint(prices[-1])\nprint(prices[1:3])` },
        { h: "Modifying a list in place", p: ".append(x) adds to the end. .insert(i, x) adds at a specific position. .remove(x) deletes the first matching value. .pop() removes and returns the last item (or a specific index). Lists are mutable — these methods change the list itself rather than returning a new one." },
        { h: "Useful built-ins on lists", p: "len() gives the count. sum(), min(), max() work directly on numeric lists. sorted(list) returns a new sorted list without changing the original; list.sort() sorts the list in place and returns None — mixing these two up is a common bug." },
        { h: "List comprehensions — a compact way to build lists", p: "`[x * 2 for x in prices]` builds a new list by applying an expression to every item — equivalent to a for loop with .append(), but in one line. Add a condition to filter: `[x for x in prices if x > 100]`.", code: `prices = [50, 150, 30, 200]\nexpensive = [p for p in prices if p > 100]\nprint(expensive)` },
        { h: "The DA mental model", p: "A column of a real dataset is, structurally, just a list of values. Everything you learn about lists — indexing, slicing, filtering, iterating — transfers almost directly to how a pandas column (Series) behaves later." }
      ],
      languageTask: {
        title: "Work the price list",
        prompt: "Given a list of prices, print its length, its maximum value, then append a new price and print the list again.",
        starter: `prices = [199.99, 49.50, 899.00, 12.75]\n`,
        hint: "len(prices), max(prices), and prices.append(...) — in that order.",
        solution: `prices = [199.99, 49.50, 899.00, 12.75]\nprint(len(prices))\nprint(max(prices))\nprices.append(59.99)\nprint(prices)`
      },
      projectPrepTask: {
        title: "Filter with a list comprehension",
        prompt: "Given a list of prices, use a list comprehension to build a new list containing only prices over 100.",
        starter: `prices = [199.99, 49.50, 899.00, 12.75, 250.00]\n`,
        hint: "[p for p in prices if p > 100]",
        solution: `prices = [199.99, 49.50, 899.00, 12.75, 250.00]\nexpensive = [p for p in prices if p > 100]\nprint(expensive)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `nums = [4, 8, 15, 16, 23, 42]\nprint(nums[2])`, answer: "15", explain: "Index 2 is the third item: 4(0), 8(1), 15(2)." },
        { type: "mcq", q: "What's the key difference between sorted(my_list) and my_list.sort()?", options: ["They're identical", "sorted() returns a new sorted list, leaving the original unchanged; .sort() sorts in place and returns None", "sort() is faster in every case", "sorted() only works on numbers"], answer: 1, explain: "Assigning `x = my_list.sort()` is a very common bug, since .sort() returns None, not the sorted list." },
        { type: "predict", q: "What does this print?", code: `nums = [1, 2, 3, 4, 5]\nsquares = [n * n for n in nums if n % 2 == 0]\nprint(squares)`, answer: "[4, 16]", explain: "The comprehension keeps only even numbers (2 and 4) and squares them." },
        { type: "mcq", q: "Which method adds one item to the end of a list?", options: [".add()", ".append()", ".insert()", ".push()"], answer: 1, explain: ".append() adds a single item to the end. .insert() also works but needs a position argument." }
      ]
    },
    {
      id: "w4d2", day: 2, title: "Dictionaries Deep Dive",
      objective: "Model real-world records with key-value pairs, and manipulate them confidently.",
      lesson: [
        { h: "Creating and accessing dicts", p: "A dictionary maps keys to values — perfect for a single record like one product. Access with [\"key\"], add/update with the same syntax.", code: `product = {"name": "Keyboard", "price": 349.00}\nprint(product["name"])\nproduct["qty"] = 3\nprint(product)` },
        { h: ".get() — safe access", p: "Accessing a missing key with [] raises a KeyError and crashes your script. .get(\"key\", default) returns a fallback value instead, which is invaluable when working with real data where not every record has every field: `product.get(\"qty\", 1)`." },
        { h: "Looping over dicts", p: "`for key in product:` loops over keys. `.values()` loops over values. `.items()` gives you both together, which is what you'll use most often: `for key, value in product.items(): print(key, value)`." },
        { h: "Checking for a key, updating, and removing", p: "`\"price\" in product` checks whether a key exists (returns True/False). `.update({...})` merges another dict's keys/values in. `del product[\"qty\"]` or `.pop(\"qty\")` removes a key — .pop() also returns the removed value, which is often useful." },
        { h: "The big idea: a list of dicts = a dataset", p: "A list where every dict has the same keys is structurally identical to a table with rows and columns — each dict is one row, each shared key is one column. This is literally what's happening inside a pandas DataFrame. You're about to build one of these by hand, and it will look extremely familiar once you meet pandas in a few weeks." }
      ],
      languageTask: {
        title: "Build and update a product record",
        prompt: "Create a dict for one product with keys name, price, qty. Then update its price to a new value and print the whole dict.",
        starter: `product = {}\n`,
        hint: "Assigning to an existing key overwrites its value: product['price'] = 99.99",
        solution: `product = {"name": "Keyboard", "price": 349.00, "qty": 3}\nproduct["price"] = 299.00\nprint(product)`
      },
      projectPrepTask: {
        title: "Safe access with .get()",
        prompt: "Given a product dict that's missing a 'discount' key, safely read it with a default of 0 using .get(), and compute the discounted price.",
        starter: `product = {"name": "Mouse", "price": 129.50}\n`,
        hint: "discount = product.get('discount', 0)",
        solution: `product = {"name": "Mouse", "price": 129.50}\ndiscount = product.get("discount", 0)\nfinal_price = product["price"] - discount\nprint(final_price)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `d = {"a": 1, "b": 2}\nprint(d["b"])`, answer: "2", explain: "Dictionary access by key returns its value." },
        { type: "mcq", q: "Which method safely gets a key that might not exist, returning a default instead of crashing?", options: ["d.find()", "d.get()", "d.fetch()", "d.safe()"], answer: 1, explain: "d.get('key', default) never raises a KeyError, unlike d['key']." },
        { type: "mcq", q: "Which lets you loop over both keys and values of a dict together?", options: [".keys()", ".values()", ".items()", ".pairs()"], answer: 2, explain: "for key, value in d.items(): is the standard pattern for visiting both at once." },
        { type: "mcq", q: "A list of dictionaries, where every dict has the same keys, is structurally the same as:", options: ["A single number", "A table / dataset with rows and columns", "A function", "A string"], answer: 1, explain: "Each dict is a row; each shared key is a column — exactly the shape pandas works with." }
      ]
    },
    {
      id: "w4d3", day: 3, title: "Tuples & Sets",
      objective: "Know when to reach for a tuple or a set instead of a list.",
      lesson: [
        { h: "Tuples — fixed, ordered records", p: "Tuples look like lists but can't be changed after creation (immutable). Great for a fixed-shape record, like a single (name, price) pair, or coordinates that should never accidentally be modified.", code: `product = ("Monitor", 1899.00)\nname, price = product\nprint(name, price)` },
        { h: "Why immutability is a feature, not a limitation", p: "Because a tuple can't change, it's safe to use as a dictionary key (lists can't be used as dict keys — Python would raise a TypeError). Tuples also signal intent to anyone reading your code: 'this shouldn't change'." },
        { h: "Sets — unique, unordered values", p: "A set automatically drops duplicates and has no guaranteed order. Converting a list to a set is the fastest way to deduplicate — a classic first step in cleaning real data.", code: `ids = [101, 102, 101, 105]\nprint(set(ids))` },
        { h: "Set operations", p: "Sets support mathematical operations directly: `set_a & set_b` (intersection — items in both), `set_a | set_b` (union — items in either), `set_a - set_b` (difference — in A but not B). These are surprisingly useful for comparing two groups of data, like 'which customer IDs appear in both this month and last month'." },
        { h: "Choosing the right structure", p: "list: ordered, changeable, allows duplicates. tuple: ordered, fixed, allows duplicates. set: unique, unordered, no duplicates. dict: key → value mapping. You'll use all four constantly, and picking the right one makes your intent — and your code — much clearer." }
      ],
      languageTask: {
        title: "Deduplicate customer IDs",
        prompt: "Given a list with duplicate IDs, get the unique ones and print them as a sorted list.",
        starter: `customer_ids = [101, 102, 101, 105, 102, 110]\n`,
        hint: "sorted(set(customer_ids)) converts to a set to dedupe, then back to a sorted list.",
        solution: `customer_ids = [101, 102, 101, 105, 102, 110]\nunique_ids = sorted(set(customer_ids))\nprint(unique_ids)`
      },
      projectPrepTask: {
        title: "Compare two groups with set operations",
        prompt: "Given customers who bought in January and customers who bought in February, find customers who bought in BOTH months using set intersection.",
        starter: `jan_customers = {101, 102, 103, 104}\nfeb_customers = {103, 104, 105, 106}\n`,
        hint: "jan_customers & feb_customers",
        solution: `jan_customers = {101, 102, 103, 104}\nfeb_customers = {103, 104, 105, 106}\nrepeat_customers = jan_customers & feb_customers\nprint(repeat_customers)`
      },
      quiz: [
        { type: "mcq", q: "What's the main difference between a list and a tuple?", options: ["Tuples can only hold numbers", "Tuples are immutable — they can't be changed after creation", "Lists can't be looped over", "There is no difference"], answer: 1, explain: "Once created, a tuple's contents are fixed, which is exactly why they can be used as dictionary keys." },
        { type: "predict", q: "What does this print?", code: `s = {1, 2, 2, 3, 3, 3}\nprint(len(s))`, answer: "3", explain: "Sets automatically discard duplicates, leaving only {1, 2, 3}." },
        { type: "predict", q: "What does this print?", code: `a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)`, answer: "{2, 3}", explain: "& is set intersection — the values present in both sets." },
        { type: "mcq", q: "Why can't a list be used as a dictionary key, while a tuple can?", options: ["Lists are too large", "Dictionary keys must be immutable, and lists are mutable while tuples are not", "It's an arbitrary Python restriction with no reason", "Both actually work fine as keys"], answer: 1, explain: "Python requires dict keys to be hashable, which requires immutability — tuples qualify, lists don't." }
      ]
    },
    {
      id: "w4d4", day: 4, title: "Nested Data Structures",
      objective: "Navigate the list-of-dicts and dict-of-lists shapes real datasets come in.",
      lesson: [
        { h: "Reaching into nested data", p: "Data structures often nest — a dict containing a list of dicts is extremely common. Chain [] to drill down, working from the outside in.", code: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\nprint(store["products"][1]["price"])` },
        { h: "Looping through nested structures", p: "`for p in store[\"products\"]:` gives you each inner dict one at a time, just like any other list of dicts. Combine this with everything from this week: filter with a comprehension, accumulate a total, or build a new list of formatted strings." },
        { h: "Modifying nested data in place", p: "Because dicts and lists are mutable, you can reach in and change a nested value directly: `store[\"products\"][0][\"price\"] = 99.99` updates the first product's price without rebuilding the whole structure." },
        { h: "Why this matters", p: "JSON from APIs and many real-world datasets arrive nested — a customer record with a list of their orders, an order with a list of line items. Before pandas can help, you often need to flatten or reach into this shape by hand, and even once you're comfortable with pandas, this skill remains essential for pre-processing raw API responses." }
      ],
      languageTask: {
        title: "Reach into and modify nested data",
        prompt: "Given a store dict with a 'products' key, print the price of the second product, then update it to 399.00 and print the whole products list.",
        starter: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\n`,
        hint: "store[\"products\"][1][\"price\"] = 399.00",
        solution: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\nprint(store["products"][1]["price"])\nstore["products"][1]["price"] = 399.00\nprint(store["products"])`
      },
      projectPrepTask: {
        title: "Sum nested values with a comprehension",
        prompt: "Given the store dict, use a list comprehension plus sum() to total the value of all stock (no manual for loop with a total variable).",
        starter: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\n`,
        hint: "sum(p['price'] for p in store['products']) — this is a generator expression, a close cousin of the list comprehension.",
        solution: `store = {"name": "Downtown Branch", "products": [{"name": "Mouse", "price": 129.5}, {"name": "Keyboard", "price": 349.0}]}\ntotal = sum(p["price"] for p in store["products"])\nprint(total)`
      },
      quiz: [
        { type: "predict", q: "Using store = {\"products\": [{\"name\": \"Mouse\"}, {\"name\": \"Keyboard\"}]}, what does this print?", code: `store = {"products": [{"name": "Mouse"}, {"name": "Keyboard"}]}\nprint(store["products"][0]["name"])`, answer: "Mouse", explain: "Index 0 is the first product dict, then ['name'] reads its name field." },
        { type: "mcq", q: "To get the price of the first product in a dict shaped like {'products': [...]} you'd write:", options: ["store['products'][0]['price']", "store[0]['products']['price']", "store.products[0].price", "store['price']['products'][0]"], answer: 0, explain: "Drill down left to right: dict key, then list index, then dict key again." },
        { type: "mcq", q: "Nested data structures matter for data analysts because:", options: ["They make code run faster", "Real-world data (APIs, JSON, some CSVs) often arrives nested and must be navigated before analysis", "Python requires all data to be nested", "They replace the need for loops"], answer: 1, explain: "You'll hit nested JSON constantly once you start pulling data from APIs, well beyond this course." }
      ]
    },
    {
      id: "w4d5", day: 5, title: "Week 4 Wrap-Up — Building a Mini Dataset",
      objective: "Combine lists, dicts, and functions to model and process a small dataset entirely by hand.",
      lesson: [
        { h: "Week 4 recap", p: "Lists hold ordered, changeable collections. Dicts model records with named fields. Tuples represent fixed records safely. Sets guarantee uniqueness and support fast comparisons. Nested structures combine all of these to represent real, complex data — and a list of same-shaped dicts is, structurally, a dataset." },
        { h: "This is exactly what's coming in Project 4", p: "Everything from this week — building a list of dicts, looping over it, applying a function to each record, filtering with comprehensions — is exactly the skillset behind this week's project. You now have everything you need to process a genuinely realistic small dataset using nothing but core Python." }
      ],
      languageTask: {
        title: "Build a mini dataset from scratch",
        prompt: "Create a list of 3 product dicts (keys: product, price, qty), loop over it printing each formatted line using a format_row function, and print a grand total.",
        starter: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nreceipts = [\n    # add 3 dicts here with keys: product, price, qty\n]\n`,
        hint: "Loop with 'for r in receipts:' and access each field with r['product'], r['price'], r['qty'].",
        solution: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nreceipts = [\n    {"product": "Notebook", "price": 49.99, "qty": 3},\n    {"product": "Pen Set", "price": 89.00, "qty": 1},\n    {"product": "Mouse", "price": 129.50, "qty": 2},\n]\n\ngrand_total = 0\nfor r in receipts:\n    print(format_row(r["product"], r["price"], r["qty"]))\n    grand_total += r["price"] * r["qty"]\nprint(f"Grand total: R{grand_total:.2f}")`
      },
      projectPrepTask: {
        title: "Filter and count by category",
        prompt: "Given a list of receipt dicts with a 'category' field, count how many receipts belong to each category using a plain dictionary (no libraries).",
        starter: `receipts = [\n    {"product": "Notebook", "category": "Stationery"},\n    {"product": "Mouse", "category": "Electronics"},\n    {"product": "Pen Set", "category": "Stationery"},\n]\ncounts = {}\n`,
        hint: "For each receipt, use counts[category] = counts.get(category, 0) + 1",
        solution: `receipts = [\n    {"product": "Notebook", "category": "Stationery"},\n    {"product": "Mouse", "category": "Electronics"},\n    {"product": "Pen Set", "category": "Stationery"},\n]\ncounts = {}\nfor r in receipts:\n    cat = r["category"]\n    counts[cat] = counts.get(cat, 0) + 1\nprint(counts)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `counts = {}\nfor word in ["a", "b", "a", "c", "b", "a"]:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts["a"])`, answer: "3", explain: "'a' appears three times, and the counting pattern with .get(key, 0) + 1 tallies each occurrence." },
        { type: "mcq", q: "The counting pattern `counts[key] = counts.get(key, 0) + 1` works because:", options: [".get() always returns 1", ".get(key, 0) returns the current count, or 0 if the key is new — then adds 1 either way", "It only works after the dict is sorted", "counts must be a list, not a dict"], answer: 1, explain: "This elegant one-liner handles both the 'first time seeing this key' and 'seen it before' cases identically." },
        { type: "mcq", q: "Which core Python data structure is structurally equivalent to a real dataset's rows and columns?", options: ["A single string", "A list of dictionaries where each dict shares the same keys", "A set of tuples", "A single integer"], answer: 1, explain: "This is exactly the mental model pandas' DataFrame builds on — you've been rehearsing it all week." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[4] = "p4";
