/* DataPath Academy — Week 6: NumPy Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 6,
  id: "w6",
  title: "NumPy Foundations",
  theme: "Move from plain Python to fast, vectorized numeric computing.",
  days: [
    {
      id: "w6d1", day: 1, title: "Why NumPy? Arrays vs Lists",
      objective: "Understand what NumPy arrays are and why analysts use them instead of plain lists.",
      lesson: [
        { h: "The problem with lists for numbers", p: "Lists weren't built for math: [1,2,3] * 2 repeats the list instead of doubling every value, and adding two lists with + concatenates them instead of adding element-by-element. NumPy arrays fix both of these.", code: `lst = [1, 2, 3]\nprint(lst * 2)  # [1, 2, 3, 1, 2, 3] — not what you want!` },
        { h: "Meet the array", p: "import numpy as np is the universal convention. np.array() turns a list into a NumPy array that supports fast, element-wise math directly, with no loop required.", code: `import numpy as np\nprices = np.array([199.99, 49.50, 899.00])\nprint(prices * 2)` },
        { h: "Why NumPy is fast", p: "Under the hood, a NumPy array stores its data in one contiguous, fixed-type block of memory (unlike a Python list, which stores pointers to separately-scattered objects), and its operations run in optimized, compiled C code instead of the Python interpreter loop. For large datasets, this can be 10-100x faster than an equivalent Python for loop." },
        { h: "Why this matters for pandas", p: "Every column of a pandas DataFrame is a NumPy array under the hood. Everything you learn this week — vectorized math, boolean masking, aggregation — transfers directly and is exactly what makes pandas fast and concise." }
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
        { type: "mcq", q: "Why is NumPy typically much faster than an equivalent Python for loop for large numeric data?", options: ["It uses a completely different programming language file format", "Data is stored in contiguous, fixed-type memory and operations run in optimized compiled code, avoiding the overhead of the Python interpreter loop", "It's not actually faster", "It only appears faster because of caching"], answer: 1, explain: "This is the core architectural reason vectorized NumPy operations outperform manual loops, especially at scale." },
        { type: "mcq", q: "Why do analysts prefer NumPy arrays over plain lists for numeric data?", options: ["Arrays support fast, element-wise math without writing a loop", "Lists can't store numbers", "Arrays are a built-in Python type with no import needed", "There's no real difference"], answer: 0, explain: "That single property — vectorized math — is why NumPy exists." }
      ]
    },
    {
      id: "w6d2", day: 2, title: "Array Creation, Shape & Indexing",
      objective: "Create arrays multiple ways and access their contents precisely.",
      lesson: [
        { h: "Creation helpers", p: "np.arange(20) builds a range like Python's range(), but as an array. np.zeros(5) and np.ones(5) build filled arrays — handy as starting points for building up results. np.linspace(0, 1, 5) gives 5 evenly-spaced values between 0 and 1.", code: `import numpy as np\narr = np.arange(10)\nprint(arr)` },
        { h: ".shape, .ndim, and .size", p: ".shape tells you the dimensions as a tuple. .ndim tells you how many dimensions (1 for a plain array, 2 for a grid/matrix). .size gives the total element count. For a 2D array, .shape is (rows, columns)." },
        { h: "1D indexing and slicing", p: "Works exactly like lists: arr[5], arr[-1], arr[5:10]. The key difference comes with 2D arrays." },
        { h: "2D arrays — rows and columns", p: "A 2D array is indexed with a single set of brackets and a comma: arr[row, col] — not two separate bracket pairs. Use `:` alone to mean 'every row' or 'every column': arr[:, 1] selects the entire second column.", code: `grid = np.array([[1, 2], [3, 4], [5, 6]])\nprint(grid.shape)   # (3, 2)\nprint(grid[1, 0])   # 3\nprint(grid[:, 1])   # [2 4 6] — the whole second column` },
        { h: "Why 2D arrays matter", p: "A 2D array is essentially a grid of numbers — rows and columns, just like a spreadsheet without the labels. This is conceptually a very short step away from a pandas DataFrame, which adds row/column labels on top of exactly this structure." }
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
        prompt: "Build a 2D array of [price, qty] pairs for 3 products. Print its shape, then print the entire price column (column 0) using : slicing.",
        starter: `import numpy as np
inventory = np.array([[129.50, 2], [349.00, 1], [1899.00, 1]])
# print the shape, then print the entire price column
`,
        hint: "inventory.shape gives (rows, cols). inventory[:, 0] gets the whole first column.",
        solution: `import numpy as np
inventory = np.array([[129.50, 2], [349.00, 1], [1899.00, 1]])
print(inventory.shape)
print(inventory[:, 0])`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.arange(5)\nprint(arr)`, answer: "[0 1 2 3 4]", explain: "np.arange(5) produces 0 through 4, printed without commas." },
        { type: "mcq", q: "What does .shape tell you about an array?", options: ["Its data type", "Its dimensions (rows, columns, etc.), as a tuple", "Its memory address", "Whether it's sorted"], answer: 1, explain: "For a 2D array, .shape returns (num_rows, num_cols)." },
        { type: "mcq", q: "To access the element in row 2, column 1 of a 2D array called grid, you write:", options: ["grid[2, 1]", "grid(2, 1)", "grid.at(2,1)", "grid->2->1"], answer: 0, explain: "2D NumPy indexing uses a single pair of brackets with a comma inside." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\ngrid = np.array([[1, 2], [3, 4], [5, 6]])\nprint(grid[:, 1])`, answer: "[2 4 6]", explain: "The ':' means 'every row', and column index 1 selects the second column from each row." }
      ]
    },
    {
      id: "w6d3", day: 3, title: "Vectorized Operations & Broadcasting",
      objective: "Apply math across entire arrays at once, and combine arrays of different shapes with broadcasting.",
      lesson: [
        { h: "Element-wise math", p: "Two same-shaped arrays combine element-by-element automatically — no loop required. This applies to +, -, *, /, and more.", code: `import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)` },
        { h: "Broadcasting", p: "NumPy can combine an array with a single number (or a smaller-shaped array) by conceptually 'stretching' it across every element — this is called broadcasting, and it's what lets `prices * 1.10` work without needing an array of 1.10s the same length as prices." },
        { h: "Broadcasting rules (a quick intuition)", p: "Two shapes are compatible for broadcasting if, comparing dimensions from the right, they're either equal or one of them is 1. A single number broadcasts against anything. A (3,) array broadcasts against a (3,2) array's rows. If shapes are genuinely incompatible, NumPy raises a clear ValueError rather than guessing." },
        { h: "Comparisons produce boolean arrays", p: "arr > 8 doesn't error — it returns an array of True/False, one per element, the exact same shape as the original. This sets up tomorrow's boolean masking, arguably the single most useful NumPy pattern for data analysis.", code: `import numpy as np\narr = np.array([5, 10, 15])\nprint(arr > 8)  # [False  True  True]` }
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
        { type: "mcq", q: "Broadcasting lets you combine:", options: ["Only two arrays of the exact same shape", "An array with a single number (or compatible smaller array) without writing a loop", "Strings with numbers", "Only 1D arrays"], answer: 1, explain: "Broadcasting 'stretches' the smaller operand to match, so `arr * 2` just works." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([5, 10, 15])\nprint(arr > 8)`, answer: "[False True True]", explain: "5 is not > 8, but 10 and 15 both are — comparisons return a boolean array." },
        { type: "mcq", q: "If two array shapes are genuinely incompatible for broadcasting, what happens?", options: ["NumPy silently returns garbage results", "NumPy raises a clear ValueError", "Python crashes with no message", "NumPy automatically resizes one array by deleting elements"], answer: 1, explain: "NumPy is explicit about broadcasting failures rather than silently producing wrong results." }
      ]
    },
    {
      id: "w6d4", day: 4, title: "Aggregations",
      objective: "Summarize entire arrays with a single function call.",
      lesson: [
        { h: "Core aggregations", p: ".sum(), .mean(), .min(), .max(), .std() (standard deviation) summarize an entire array in one call — no loop, no accumulator pattern needed.", code: `import numpy as np\nprices = np.array([129.50, 349.00, 1899.00])\nprint(prices.mean())` },
        { h: "Aggregating along an axis (2D arrays)", p: "For a 2D array, you can aggregate the whole thing, or just one direction: `.sum(axis=0)` sums down each column; `.sum(axis=1)` sums across each row. Getting axis=0 vs axis=1 backwards is a very common early mistake — axis=0 collapses rows (giving one result per column), axis=1 collapses columns (giving one result per row)." },
        { h: "argmin() and argmax()", p: ".argmax() returns the *index* of the largest value (not the value itself) — useful when you need to know 'which product' had the highest price, not just what the highest price was: `prices[prices.argmax()]` gets you both." },
        { h: "Rounding results", p: "Aggregation results are often long floats. round(value, 2) or an f-string format spec (:.2f) keeps output readable, exactly like Week 1's money formatting." }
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
        title: "Find which product has the highest price",
        prompt: "Given parallel arrays of names and prices, use argmax() to find and print the name of the most expensive product.",
        starter: `import numpy as np
names = np.array(["Mouse", "Keyboard", "Monitor"])
prices = np.array([129.50, 349.00, 1899.00])
`,
        hint: "prices.argmax() gives the index of the highest price; use that index on names.",
        solution: `import numpy as np
names = np.array(["Mouse", "Keyboard", "Monitor"])
prices = np.array([129.50, 349.00, 1899.00])
top_index = prices.argmax()
print(names[top_index], prices[top_index])`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([2, 4, 6, 8, 10])\nprint(arr.mean())`, answer: "6.0", explain: "(2+4+6+8+10)/5 = 6.0." },
        { type: "mcq", q: "For a 2D array, .sum(axis=0) gives you:", options: ["One total sum for the whole array", "One sum per column (collapsing down the rows)", "One sum per row (collapsing across the columns)", "The same result as .sum(axis=1) always"], answer: 1, explain: "axis=0 collapses along rows, producing one result per column — a common point of confusion worth memorizing carefully." },
        { type: "mcq", q: "What does .argmax() return, as opposed to .max()?", options: ["The same thing as .max()", "The index of the largest value, not the value itself", "The average value", "The number of elements"], answer: 1, explain: "arr[arr.argmax()] would give you back the actual max value — argmax() alone gives you its position." }
      ]
    },
    {
      id: "w6d5", day: 5, title: "Week 6 Wrap-Up — A Numeric Snapshot",
      objective: "Combine array creation, vectorized math, and aggregation into one complete numeric analysis.",
      lesson: [
        { h: "Week 6 recap", p: "Array creation, shape & indexing, vectorized operations & broadcasting, and aggregations — together, this is the foundation everything else in NumPy (and pandas, later) builds on. Next week goes deeper on boolean masking specifically, since it's the single most important pattern for filtering data." }
      ],
      languageTask: {
        title: "Full numeric snapshot",
        prompt: "Given a week of daily sales, compute the total, the average, the best day's value, and which day (by position) had the best day.",
        starter: `import numpy as np
daily_sales = np.array([1200, 950, 1800, 700, 1400, 2100, 300])
days = np.array(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
`,
        hint: "Use .sum(), .mean(), .max(), and .argmax() together with the days array.",
        solution: `import numpy as np
daily_sales = np.array([1200, 950, 1800, 700, 1400, 2100, 300])
days = np.array(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
total = daily_sales.sum()
average = daily_sales.mean()
best_day_index = daily_sales.argmax()
print(f"Total: {total}, Average: {average:.2f}")
print(f"Best day: {days[best_day_index]} with {daily_sales[best_day_index]}")`
      },
      projectPrepTask: {
        title: "Preview: 2D data with a reorder flag",
        prompt: "This week's project uses a small 2D array representing [price, qty, reorder_level] for 3 products. Use column slicing and a comparison to find which products need reordering (qty < reorder_level).",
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
        { type: "mcq", q: "Which NumPy skill directly becomes 'filtering rows' in pandas next month?", options: ["Array creation", "Boolean masking (arr[condition])", "dtype checking", "Broadcasting only for strings"], answer: 1, explain: "df[df['col'] > x] in pandas is exactly this same pattern, applied to a labeled DataFrame." },
        { type: "predict", q: "What does this print?", code: `import numpy as np\narr = np.array([10, 20, 30, 40])\nprint(arr.sum() / len(arr))`, answer: "25.0", explain: "(10+20+30+40)/4 = 25.0 — the same result you'd get from .mean()." },
        { type: "mcq", q: "inventory[:, 1] selects:", options: ["Row 1 of every column", "Column 1 across every row", "The whole array", "Only the first element"], answer: 1, explain: "The ':' before the comma means 'every row'; the '1' after picks column index 1." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[6] = "p6";
