/* DataPath Academy — Week 4: NumPy Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 4,
  id: "w4",
  title: "NumPy Foundations",
  theme: "Move from plain Python to fast, vectorized numeric computing.",
  days: [
    {
      id: "w4d1", day: 1, title: "Why NumPy?",
      objective: "Understand what NumPy arrays are and why analysts use them instead of plain lists.",
      lesson: [
        { h: "The problem with lists for numbers", p: "Lists weren't built for math: [1,2,3] * 2 repeats the list instead of doubling every value. NumPy arrays fix this.", code: `lst = [1, 2, 3]\nprint(lst * 2)  # [1, 2, 3, 1, 2, 3] — not what you want!` },
        { h: "Meet the array", p: "import numpy as np is the universal convention. np.array() turns a list into a NumPy array that supports fast, element-wise math.", code: `import numpy as np\nprices = np.array([199.99, 49.50, 899.00])\nprint(prices * 2)` },
        { h: "Why this matters for pandas", p: "Every column of a pandas DataFrame is a NumPy array under the hood. Everything you learn this week transfers directly." }
      ],
      languageTask: {
        title: "Your first array",
        prompt: "Convert a list of 5 prices to a NumPy array and print it along with its dtype.",
        starter: `import numpy as np
prices = [199.99, 49.50, 899.00, 12.75, 5.00]
# convert to a numpy array called prices_arr, print it and its dtype
`,
        hint: "np.array(prices) creates the array; .dtype shows what type it's storing.",
        solution: `import numpy as np
prices = [199.99, 49.50, 899.00, 12.75, 5.00]
prices_arr = np.array(prices)
print(prices_arr)
print(prices_arr.dtype)`
      },
      projectPrepTask: {
        title: "List vs array multiplication",
        prompt: "Increase every price in an array by 10% using a single multiplication.",
        starter: `import numpy as np
prices = np.array([100, 250, 75, 400])
# increase every price by 10%
`,
        hint: "prices * 1.10 scales every element at once — no loop needed.",
        solution: `import numpy as np
prices = np.array([100, 250, 75, 400])
new_prices = prices * 1.10
print(new_prices)`
      },
      quiz: [
        { type: "mcq", q: "What's the standard alias used when importing NumPy?", options: ["import numpy as ny", "import numpy as np", "import np as numpy", "from numpy import *"], answer: 1, explain: "'np' is the near-universal convention you'll see in every codebase and tutorial." },
        { type: "predict", q: "What does this print?", code: `lst = [1, 2, 3]\nprint(lst * 2)`, answer: "[1, 2, 3, 1, 2, 3]", explain: "Multiplying a plain Python list repeats it — it does not do element-wise math." },
        { type: "mcq", q: "Why do analysts prefer NumPy arrays over plain lists for numeric data?", options: ["Arrays support fast, element-wise math without writing a loop", "Lists can't store numbers", "Arrays are a built-in Python type with no import needed", "There's no real difference"], answer: 0, explain: "That single property — vectorized math — is why NumPy exists." }
      ]
    },
    {
      id: "w4d2", day: 2, title: "Array Creation, Shape & Indexing",
      objective: "Create arrays multiple ways and access their contents precisely.",
      lesson: [
        { h: "Creation helpers", p: "np.arange(20) builds a range like Python's range(), but as an array. np.zeros(5) and np.ones(5) build filled arrays.", code: `import numpy as np\narr = np.arange(10)\nprint(arr)` },
        { h: ".shape and 2D arrays", p: ".shape tells you the dimensions. A 2D array (rows and columns) is indexed as arr[row, col] — one set of brackets, not two." },
        { h: "Slicing still works", p: "1D slicing is exactly like lists: arr[5:10]. 2D slicing uses arr[:, 1] to grab an entire column." }
      ],
      languageTask: {
        title: "Build and slice an array",
        prompt: "Use np.arange to build the numbers 0–19, then slice out elements from index 5 up to (not including) 10.",
        starter: `import numpy as np
arr = np.arange(20)
# slice elements from index 5 up to (not including) 10
`,
        hint: "arr[5:10]",
        solution: `import numpy as np
arr = np.arange(20)
print(arr[5:10])`
      },
      projectPrepTask: {
        title: "2D inventory grid",
        prompt: "Build a 2D array of [price, qty] pairs for 3 products. Print its shape, then print the price (column 0) of the 2nd product (row 1).",
        starter: `import numpy as np
inventory = np.array([[129.50, 2], [349.00, 1], [1899.00, 1]])
# print the shape, then print row 1, column 0
`,
        hint: "inventory.shape gives (rows, cols). inventory[1, 0] gets one specific cell.",
        solution: `import numpy as np
inventory = np.array([[129.50, 2], [349.00, 1], [1899.00, 1]])
print(inventory.shape)
print(inventory[1, 0])`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.arange(5)\nprint(arr)`, answer: "[0 1 2 3 4]", explain: "np.arange(5) produces 0 through 4, printed without commas." },
        { type: "mcq", q: "What does .shape tell you about an array?", options: ["Its data type", "Its dimensions (rows, columns, etc.)", "Its memory address", "Whether it's sorted"], answer: 1, explain: "For a 2D array, .shape returns (num_rows, num_cols)." },
        { type: "mcq", q: "To access the element in row 2, column 1 of a 2D array called grid, you write:", options: ["grid[2, 1]", "grid(2, 1)", "grid.at(2, 1)", "grid->2->1"], answer: 0, explain: "2D NumPy indexing uses a single pair of brackets with a comma inside." }
      ]
    },
    {
      id: "w4d3", day: 3, title: "Vectorized Operations & Broadcasting",
      objective: "Apply math across entire arrays at once, and combine arrays of different shapes with broadcasting.",
      lesson: [
        { h: "Element-wise math", p: "Two same-shaped arrays combine element-by-element automatically — no loop required.", code: `import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)` },
        { h: "Broadcasting", p: "NumPy can combine an array with a single number (or a smaller array) by 'stretching' it across every element — this is called broadcasting." },
        { h: "Comparisons produce boolean arrays", p: "arr > 8 doesn't error — it returns an array of True/False, one per element. This sets up tomorrow's filtering." }
      ],
      languageTask: {
        title: "Compute revenue per product",
        prompt: "Given parallel arrays of prices and quantities, compute revenue element-wise.",
        starter: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00])
quantities = np.array([2, 1, 1])
# compute revenue for each product
`,
        hint: "prices * quantities multiplies matching positions together.",
        solution: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00])
quantities = np.array([2, 1, 1])
revenue = prices * quantities
print(revenue)`
      },
      projectPrepTask: {
        title: "Apply a blanket discount",
        prompt: "Broadcast a single discount rate across an entire price array to get the discounted prices.",
        starter: `import numpy as np
prices = np.array([250, 899, 45, 1200])
discount = 0.15
`,
        hint: "prices * (1 - discount) applies the same discount to every element.",
        solution: `import numpy as np
prices = np.array([250, 899, 45, 1200])
discount = 0.15
discounted = prices * (1 - discount)
print(discounted)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)`, answer: "[11 22 33]", explain: "Element-wise addition: 1+10, 2+20, 3+30." },
        { type: "mcq", q: "Broadcasting lets you combine:", options: ["Only two arrays of the exact same shape", "An array with a single number (or smaller array) without writing a loop", "Strings with numbers", "Only 1D arrays"], answer: 1, explain: "Broadcasting 'stretches' the smaller operand to match, so `arr * 2` just works." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([5, 10, 15])\nprint(arr > 8)`, answer: "[False True True]", explain: "5 is not > 8, but 10 and 15 both are — comparisons return a boolean array." }
      ]
    },
    {
      id: "w4d4", day: 4, title: "Aggregations & Boolean Masking",
      objective: "Summarize arrays with aggregate functions, and filter them using boolean conditions.",
      lesson: [
        { h: "Aggregations", p: ".sum(), .mean(), .min(), .max(), .std() summarize an entire array in one call.", code: `import numpy as np\nprices = np.array([129.50, 349.00, 1899.00])\nprint(prices.mean())` },
        { h: "Boolean masking", p: "arr[arr > 200] returns only the elements that satisfy the condition. This single pattern is the foundation of filtering data in pandas." },
        { h: "Combining conditions", p: "On arrays, use & (and) and | (or) instead of the plain 'and'/'or' keywords — this is a common gotcha." }
      ],
      languageTask: {
        title: "Summarize prices",
        prompt: "Compute the mean, max, and min of a prices array.",
        starter: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00])
`,
        hint: ".mean(), .max(), .min() are methods on the array itself.",
        solution: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00])
print(prices.mean())
print(prices.max())
print(prices.min())`
      },
      projectPrepTask: {
        title: "Filter expensive items",
        prompt: "Use boolean masking to pull out only the prices above R200.",
        starter: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00])
`,
        hint: "prices[prices > 200]",
        solution: `import numpy as np
prices = np.array([129.50, 349.00, 1899.00, 45.00, 899.00])
expensive = prices[prices > 200]
print(expensive)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([2, 4, 6, 8, 10])\nprint(arr.mean())`, answer: "6.0", explain: "(2+4+6+8+10)/5 = 6.0." },
        { type: "mcq", q: "To combine two boolean conditions on NumPy arrays, you use:", options: ["and / or", "& / |", "&& / ||", "plus / minus"], answer: 1, explain: "Python's plain 'and'/'or' don't work element-wise on arrays — use & and |." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([1, 5, 10, 15, 20])\nprint(arr[arr >= 10])`, answer: "[10 15 20]", explain: "Boolean masking keeps only elements meeting the condition." }
      ]
    },
    {
      id: "w4d5", day: 5, title: "NumPy Review + Mini Analysis",
      objective: "Combine array creation, vectorized math, aggregation, and masking into one analysis.",
      lesson: [
        { h: "Week 4 recap", p: "Array creation, shape & indexing, vectorized operations & broadcasting, aggregations, and boolean masking — together, this is roughly 80% of what you need before pandas makes everything even easier." }
      ],
      languageTask: {
        title: "Full mini analysis",
        prompt: "Given a week of daily sales, compute the total, the average, the best day, and how many days beat the average.",
        starter: `import numpy as np
daily_sales = np.array([1200, 950, 1800, 700, 1400, 2100, 300])
`,
        hint: "Use .sum(), .mean(), .max(), then len(daily_sales[daily_sales > average]) for the last part.",
        solution: `import numpy as np
daily_sales = np.array([1200, 950, 1800, 700, 1400, 2100, 300])
total = daily_sales.sum()
average = daily_sales.mean()
best_day = daily_sales.max()
above_avg_days = len(daily_sales[daily_sales > average])
print(f"Total: {total}, Average: {average:.2f}, Best day: {best_day}, Days above average: {above_avg_days}")`
      },
      projectPrepTask: {
        title: "Preview this week's project data shape",
        prompt: "This week's project uses a real CSV of store inventory. Build a small 2D array of [price, qty, reorder_level] for 3 products and use masking to find which ones need reordering (qty < reorder_level).",
        starter: `import numpy as np
# columns: price, qty, reorder_level
inventory = np.array([
    [129.50, 4, 10],
    [349.00, 25, 5],
    [899.00, 2, 8],
])
`,
        hint: "inventory[:, 1] grabs the whole qty column; inventory[:, 2] grabs reorder_level.",
        solution: `import numpy as np
inventory = np.array([
    [129.50, 4, 10],
    [349.00, 25, 5],
    [899.00, 2, 8],
])
qty = inventory[:, 1]
reorder_level = inventory[:, 2]
needs_reorder = qty < reorder_level
print(needs_reorder)`
      },
      quiz: [
        { type: "mcq", q: "Which NumPy skill directly becomes 'filtering rows' in pandas?", options: ["Array creation", "Boolean masking", "dtype checking", "Broadcasting only for strings"], answer: 1, explain: "df[df['col'] > x] in pandas is exactly this pattern, applied to a DataFrame." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([10, 20, 30, 40])\nprint(arr.sum() / len(arr))`, answer: "25.0", explain: "(10+20+30+40)/4 = 25.0 — the same as .mean()." },
        { type: "mcq", q: "inventory[:, 1] selects:", options: ["Row 1 of every column", "Column 1 across every row", "The whole array", "Only the first element"], answer: 1, explain: "The ':' before the comma means 'every row'; the '1' after picks column index 1." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[4] = "p2";
