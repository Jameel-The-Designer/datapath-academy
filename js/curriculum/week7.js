/* DataPath Academy — Week 7: NumPy Applied */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 7,
  id: "w7",
  title: "NumPy Applied",
  theme: "Master boolean masking and apply NumPy to real, file-based numeric data.",
  days: [
    {
      id: "w7d1", day: 1, title: "Boolean Masking Deep Dive",
      objective: "Filter arrays confidently using conditions — the single most useful NumPy pattern.",
      lesson: [
        { h: "The masking pattern", p: "arr[arr > 200] returns only the elements that satisfy the condition. Read it in two steps: `arr > 200` builds a boolean array; then using that boolean array *as the index* keeps only the True positions.", code: `import numpy as np\nprices = np.array([50, 250, 899, 45, 1200])\nexpensive = prices[prices > 200]\nprint(expensive)` },
        { h: "Combining conditions with & and |", p: "On arrays, use & (and) and | (or) instead of the plain `and`/`or` keywords — this is a common gotcha, since Python's built-in `and`/`or` don't work element-wise on arrays and will raise an error. Each condition needs its own parentheses when combined.", code: `import numpy as np\nprices = np.array([50, 250, 899, 45, 1200])\nmid_range = prices[(prices > 100) & (prices < 1000)]\nprint(mid_range)` },
        { h: "Masking one array using another", p: "The condition array and the array you're filtering don't have to be the same one — as long as they're the same shape. This is exactly how you'd filter one column based on a condition from a different column: `names[prices > 500]`." },
        { h: "Counting matches without extracting them", p: "Since a boolean array's True counts as 1 and False as 0, `.sum()` on a boolean array counts how many elements matched — often more useful than the filtered values themselves: `(prices > 500).sum()` tells you how many products are expensive, without needing the actual list." },
        { h: "Updating values that match a condition", p: "You can assign directly into a masked selection to update only the matching elements in place: `prices[prices < 0] = 0` — a very fast way to clean up invalid negative values across an entire array at once." }
      ],
      languageTask: {
        title: "Filter and combine conditions",
        prompt: "Given a prices array, filter to values that are over 100 AND under 1000.",
        starter: `import numpy as np
prices = np.array([50, 250, 899, 45, 1200, 500])
`,
        hint: "prices[(prices > 100) & (prices < 1000)] — note the parentheses around each condition.",
        solution: `import numpy as np
prices = np.array([50, 250, 899, 45, 1200, 500])
mid_range = prices[(prices > 100) & (prices < 1000)]
print(mid_range)`
      },
      projectPrepTask: {
        title: "Count matches and fix invalid values",
        prompt: "Given a stock array with an invalid negative value, count how many values are negative, then fix them to 0 in place.",
        starter: `import numpy as np
stock = np.array([12, -5, 30, 8, -1, 20])
`,
        hint: "(stock < 0).sum() counts negatives. stock[stock < 0] = 0 fixes them.",
        solution: `import numpy as np
stock = np.array([12, -5, 30, 8, -1, 20])
invalid_count = (stock < 0).sum()
print(f"Invalid entries: {invalid_count}")
stock[stock < 0] = 0
print(stock)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([1, 5, 10, 15, 20])\nprint(arr[arr >= 10])`, answer: "[10 15 20]", explain: "Boolean masking keeps only elements meeting the condition." },
        { type: "mcq", q: "To combine two boolean conditions on NumPy arrays, you use:", options: ["and / or", "& / |", "&& / ||", "plus / minus"], answer: 1, explain: "Python's plain 'and'/'or' don't work element-wise on arrays — use & and |, with parentheses around each condition." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\nprices = np.array([50, 250, 899])\nprint((prices > 100).sum())`, answer: "2", explain: "True counts as 1 in a sum, so .sum() on a boolean array counts how many elements matched." },
        { type: "mcq", q: "What does `arr[arr < 0] = 0` do?", options: ["Deletes negative elements from the array", "Replaces every negative element with 0, in place", "Raises an error since arrays are immutable", "Creates a new array without changing arr"], answer: 1, explain: "Assigning into a masked selection updates the original array's matching elements directly." }
      ]
    },
    {
      id: "w7d2", day: 2, title: "2D Arrays as Tabular Data",
      objective: "Treat a 2D array as a lightweight table, and analyze it column by column.",
      lesson: [
        { h: "Recap: rows, columns, and slicing", p: "A 2D array is a grid — think of each row as one record and each column as one field, exactly like a spreadsheet without headers. `arr[:, i]` pulls out column i across every row; `arr[i, :]` (or just `arr[i]`) pulls out row i across every column.", code: `import numpy as np\ndata = np.array([[129.50, 4, 10], [349.00, 25, 5], [899.00, 2, 8]])\nprice_col = data[:, 0]\nprint(price_col)` },
        { h: "Masking a whole row based on a column condition", p: "Since rows and columns share the same array, you can use one column's condition to select entire matching *rows*: `data[data[:, 0] > 300]` keeps every row where the first column (price) exceeds 300 — pulling all the columns for those matching rows along with it." },
        { h: "Combining columns arithmetically", p: "Because each column is itself a 1D array, you can compute derived values across columns directly: `data[:, 0] * data[:, 1]` multiplies price by qty for every row at once, giving you a revenue-per-row array." },
        { h: "The limits of plain NumPy for tabular work", p: "Notice that so far, columns only have numeric positions (0, 1, 2), not names like 'price' or 'qty' — you have to remember which column means what. This is precisely the gap pandas fills: labeled columns, mixed data types across columns, and much richer built-in operations, while still being built on NumPy arrays underneath." }
      ],
      languageTask: {
        title: "Filter rows by a column condition",
        prompt: "Given the inventory grid, select all rows (all columns) where price (column 0) is over 300.",
        starter: `import numpy as np
inventory = np.array([[129.50, 4, 10], [349.00, 25, 5], [899.00, 2, 8], [79.00, 50, 15]])
`,
        hint: "inventory[inventory[:, 0] > 300]",
        solution: `import numpy as np
inventory = np.array([[129.50, 4, 10], [349.00, 25, 5], [899.00, 2, 8], [79.00, 50, 15]])
expensive_rows = inventory[inventory[:, 0] > 300]
print(expensive_rows)`
      },
      projectPrepTask: {
        title: "Compute a derived column",
        prompt: "Given the inventory grid (columns: price, qty, reorder_level), compute total value per row (price * qty) as a new array.",
        starter: `import numpy as np
inventory = np.array([[129.50, 4, 10], [349.00, 25, 5], [899.00, 2, 8]])
`,
        hint: "inventory[:, 0] * inventory[:, 1]",
        solution: `import numpy as np
inventory = np.array([[129.50, 4, 10], [349.00, 25, 5], [899.00, 2, 8]])
total_value = inventory[:, 0] * inventory[:, 1]
print(total_value)`
      },
      quiz: [
        { type: "mcq", q: "What does data[data[:, 0] > 1] return, given data = [[1,100], [2,200], [3,300]]?", options: ["Just the value 1", "Both full rows [2,200] and [3,300] — the rows where column 0 exceeds 1", "Only column 0's values above 1", "An error, since data[:, 0] can't be compared"], answer: 1, explain: "Masking with a column condition selects entire matching rows, keeping every column for each row that matches." },
        { type: "mcq", q: "data[:, 0] * data[:, 1] computes:", options: ["A single total across the whole array", "An element-wise product between column 0 and column 1, one result per row", "A new column appended to data", "An error, since columns can't be multiplied"], answer: 1, explain: "Each column is its own 1D array, so this multiplies matching row-positions together, exactly like any other element-wise operation." },
        { type: "mcq", q: "What key thing does plain NumPy lack that pandas adds on top?", options: ["The ability to store numbers", "Named/labeled columns and richer mixed-type tabular operations", "Any form of indexing", "The ability to do math at all"], answer: 1, explain: "Plain NumPy columns are only addressable by position (0, 1, 2...); pandas adds named labels and much more, while still using NumPy arrays internally." }
      ]
    },
    {
      id: "w7d3", day: 3, title: "NumPy + the csv Module Together",
      objective: "Load a real CSV file and convert it into NumPy arrays for fast analysis.",
      lesson: [
        { h: "The bridge from Week 5 to Week 6/7", p: "csv.DictReader gives you a list of dicts, with every value as a string. To use NumPy's speed, you convert each column into its own array, using Week 1's type conversion inside a list comprehension.", code: `import csv
with open("data.csv") as f:
    rows = list(csv.DictReader(f))

import numpy as np
prices = np.array([float(r["price"]) for r in rows])` },
        { h: "One array per column", p: "Unlike the list-of-dicts shape from Week 4 (one dict per row), NumPy analysis works column-first: build a separate array for each column you need, using a comprehension over the same `rows` list for each one." },
        { h: "Handling bad values during conversion", p: "Combine this with Week 5's error handling if a column might have bad data: instead of a plain comprehension, use a loop with try/except to build the array while skipping or flagging invalid rows, exactly like you did for a running total." },
        { h: "Why this two-step process is worth knowing", p: "In upcoming weeks, pandas' `pd.read_csv()` will do this entire column-conversion step for you in one line. Knowing what's happening underneath — parse text, convert types, build arrays — means you'll actually understand what pandas is doing (and how to debug it) instead of treating it as a black box." }
      ],
      languageTask: {
        title: "CSV rows to NumPy arrays",
        prompt: "Given parsed CSV rows (as a list of dicts), build a NumPy array of prices using a list comprehension with type conversion.",
        starter: `rows = [{"product": "Mouse", "price": "129.50"}, {"product": "Keyboard", "price": "349.00"}, {"product": "Monitor", "price": "1899.00"}]

import numpy as np
`,
        hint: "np.array([float(r['price']) for r in rows])",
        solution: `rows = [{"product": "Mouse", "price": "129.50"}, {"product": "Keyboard", "price": "349.00"}, {"product": "Monitor", "price": "1899.00"}]

import numpy as np
prices = np.array([float(r["price"]) for r in rows])
print(prices)
print(prices.mean())`
      },
      projectPrepTask: {
        title: "Build two arrays and combine them",
        prompt: "Build both a price array and a qty array from the same rows, then compute total revenue using NumPy multiplication.",
        starter: `rows = [{"product": "Mouse", "price": "129.50", "qty": "2"}, {"product": "Keyboard", "price": "349.00", "qty": "1"}]

import numpy as np
`,
        hint: "Build prices and quantities as two separate arrays, then multiply and .sum().",
        solution: `rows = [{"product": "Mouse", "price": "129.50", "qty": "2"}, {"product": "Keyboard", "price": "349.00", "qty": "1"}]

import numpy as np
prices = np.array([float(r["price"]) for r in rows])
quantities = np.array([int(r["qty"]) for r in rows])
total_revenue = (prices * quantities).sum()
print(total_revenue)`
      },
      quiz: [
        { type: "mcq", q: "Why do you typically build one separate array per column, rather than one array of the whole rows list?", options: ["It's not actually necessary", "NumPy's vectorized math works column-by-column, on arrays of a single consistent type", "Python forbids arrays of dicts", "It makes the file smaller"], answer: 1, explain: "A NumPy array holds one consistent type — mixing a whole row (name + price + qty) into one array would lose the type-specific vectorized math." },
        { type: "mcq", q: "What does pd.read_csv() (coming in a future week) do that you're currently doing manually?", options: ["Nothing — they're unrelated", "It parses the CSV, converts each column's types, and organizes everything into arrays/columns automatically, in one line", "It only works for numeric data", "It replaces the need for any further analysis"], answer: 1, explain: "Understanding this manual process now means pandas' shortcut won't feel like unexplained magic later." },
        { type: "predict", q: "What does this print?", code: `rows = [{"x": "1"}, {"x": "2"}, {"x": "3"}]
import numpy as np
arr = np.array([int(r["x"]) for r in rows])
print(arr.sum())`, answer: "6", explain: "The comprehension converts each string to int, building [1, 2, 3], whose sum is 6." }
      ]
    },
    {
      id: "w7d4", day: 4, title: "Combining Everything — A Numeric File Analysis",
      objective: "Run a complete numeric analysis on real file-based data using NumPy end to end.",
      lesson: [
        { h: "The full NumPy analysis workflow", p: "1) Read and parse the file with csv.DictReader. 2) Convert each needed column to a NumPy array. 3) Compute derived values with vectorized math. 4) Filter with boolean masking. 5) Summarize with aggregations. This five-step shape will look extremely familiar once you meet pandas, because it's exactly what pandas streamlines." },
        { h: "A worked example", p: "Loading inventory data, computing each row's value, flagging low stock, and reporting a summary — combining literally everything from Weeks 5, 6, and 7 in one script.", code: `import csv
import numpy as np

with open("inventory.csv") as f:
    rows = list(csv.DictReader(f))

price = np.array([float(r["price"]) for r in rows])
stock = np.array([int(r["stock_qty"]) for r in rows])
reorder = np.array([int(r["reorder_level"]) for r in rows])

total_value = (price * stock).sum()
low_stock_count = (stock < reorder).sum()
print(f"Total value: R{total_value:.2f}, low stock items: {low_stock_count}")` },
        { h: "Sanity-checking your results", p: "Before trusting any aggregation, spot-check it: does `len(rows)` match the number of arrays you expect? Does the total look roughly right given the data? Professional analysts build this habit of quick sanity checks into every step, because a silent type-conversion bug can produce a confidently wrong number." }
      ],
      languageTask: {
        title: "Compute value and flag low stock",
        prompt: "Given parsed rows with price, stock_qty, and reorder_level fields, compute total inventory value and count how many items need reordering.",
        starter: `rows = [
    {"product": "Mouse", "price": "129.50", "stock_qty": "4", "reorder_level": "10"},
    {"product": "Keyboard", "price": "349.00", "stock_qty": "25", "reorder_level": "5"},
    {"product": "Monitor", "price": "1899.00", "stock_qty": "2", "reorder_level": "8"},
]
import numpy as np
`,
        hint: "Build three arrays (price, stock_qty, reorder_level), then use them together.",
        solution: `rows = [
    {"product": "Mouse", "price": "129.50", "stock_qty": "4", "reorder_level": "10"},
    {"product": "Keyboard", "price": "349.00", "stock_qty": "25", "reorder_level": "5"},
    {"product": "Monitor", "price": "1899.00", "stock_qty": "2", "reorder_level": "8"},
]
import numpy as np
price = np.array([float(r["price"]) for r in rows])
stock = np.array([int(r["stock_qty"]) for r in rows])
reorder = np.array([int(r["reorder_level"]) for r in rows])

total_value = (price * stock).sum()
low_stock_count = (stock < reorder).sum()
print(f"Total value: R{total_value:.2f}, low stock items: {low_stock_count}")`
      },
      projectPrepTask: {
        title: "Sanity-check your own result",
        prompt: "Extend the script above with a sanity check: print the number of rows processed and confirm it matches len(price).",
        starter: `rows = [
    {"product": "Mouse", "price": "129.50", "stock_qty": "4", "reorder_level": "10"},
    {"product": "Keyboard", "price": "349.00", "stock_qty": "25", "reorder_level": "5"},
]
import numpy as np
price = np.array([float(r["price"]) for r in rows])
`,
        hint: "Compare len(rows) and len(price) — they should always match.",
        solution: `rows = [
    {"product": "Mouse", "price": "129.50", "stock_qty": "4", "reorder_level": "10"},
    {"product": "Keyboard", "price": "349.00", "stock_qty": "25", "reorder_level": "5"},
]
import numpy as np
price = np.array([float(r["price"]) for r in rows])
print(f"Rows in source: {len(rows)}, values in array: {len(price)}")
assert len(rows) == len(price), "Mismatch! Some rows may have been silently dropped."
print("Sanity check passed.")`
      },
      quiz: [
        { type: "mcq", q: "What's the correct order of the full NumPy file-analysis workflow?", options: ["Aggregate, then read the file, then parse it", "Read/parse the file, convert columns to arrays, compute derived values, filter/mask, then summarize", "Filter first, then read the file", "There is no meaningful order"], answer: 1, explain: "This sequence — read, convert, compute, filter, summarize — is the backbone of nearly every numeric analysis script." },
        { type: "mcq", q: "Why is it good practice to sanity-check that len(rows) matches len(your_array)?", options: ["It's not useful — Python guarantees this automatically", "A mismatch could reveal a silent bug where rows were unexpectedly dropped during conversion", "It makes the code run faster", "This check only matters for very large files"], answer: 1, explain: "Silent, confidently-wrong results are one of the most dangerous categories of bugs in data analysis." },
        { type: "mcq", q: "An assert statement like `assert condition, \"message\"` does what if the condition is False?", options: ["Silently continues", "Raises an AssertionError with the given message, stopping the script", "Prints a warning but continues", "Only works inside functions"], answer: 1, explain: "assert is a lightweight way to enforce an assumption you're relying on, failing loudly if it's ever violated." }
      ]
    },
    {
      id: "w7d5", day: 5, title: "Week 7 Wrap-Up — Ready for Real Files",
      objective: "Consolidate the full NumPy + file-handling workflow ahead of this week's project.",
      lesson: [
        { h: "Week 7 recap", p: "Boolean masking filters and counts efficiently. 2D arrays behave like a lightweight, unlabeled table. Combining csv parsing with NumPy conversion is the bridge from raw file text to fast numeric analysis. Together with Weeks 5 and 6, you now have every tool needed for this week's real, file-based project." }
      ],
      languageTask: {
        title: "Full masking + aggregation review",
        prompt: "Given a prices array, find how many are above the mean price, and what percentage of all products that represents.",
        starter: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00, 79.00])
`,
        hint: "above_mean_count = (prices > prices.mean()).sum(); percentage = above_mean_count / len(prices) * 100",
        solution: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00, 79.00])
above_mean_count = (prices > prices.mean()).sum()
percentage = above_mean_count / len(prices) * 100
print(f"{above_mean_count} of {len(prices)} products are above average ({percentage:.1f}%)")`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project reads a real inventory CSV and reports total value, low-stock items, and the effect of a price increase. As a preview, compute what a 12% increase does to a single price.",
        starter: `price = 899.00\n`,
        hint: "new_price = price * 1.12",
        solution: `price = 899.00\nnew_price = price * 1.12\nprint(f"R{price:.2f} -> R{new_price:.2f} (+R{new_price - price:.2f})")`
      },
      quiz: [
        { type: "mcq", q: "Which two Weeks' skills combine directly to enable 'read a real file, then analyze it fast'?", options: ["Week 2 and Week 3 only", "Week 5 (files/CSV) and Weeks 6-7 (NumPy)", "Week 1 only", "None — this requires pandas"], answer: 1, explain: "File parsing gets you the raw data; NumPy makes the numeric analysis of that data fast and concise." },
        { type: "predict", q: "What does this print?", code: `import numpy as np
prices = np.array([10, 20, 30, 40])
above = (prices > prices.mean()).sum()
print(above)`, answer: "2", explain: "The mean is 25; values 30 and 40 exceed it, so 2 elements match." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[7] = "p7";
