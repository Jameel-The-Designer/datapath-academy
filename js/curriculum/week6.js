/* DataPath Academy — Week 6: Aggregation, Merging & Visualization */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 6,
  id: "w6",
  title: "Aggregation, Merging & Visualization",
  theme: "Summarize, combine, and visualize — turn raw rows into real insight.",
  days: [
    {
      id: "w6d1", day: 1, title: "groupby()",
      objective: "Summarize data by category — the single most powerful pandas operation for analysts.",
      lesson: [
        { h: "Split, apply, combine", p: "groupby() splits your data into groups by a column, applies a function to each group, then combines the results — the core idea behind almost every summary you'll ever build.", code: `df.groupby("category")["revenue"].sum()` },
        { h: "Multiple stats at once", p: ".agg(['sum', 'mean', 'count']) computes several statistics per group in a single call instead of three separate lines." },
        { h: "Grouping by multiple columns", p: "df.groupby(['store', 'category']) groups by the combination of both columns at once." }
      ],
      languageTask: {
        title: "Total revenue by category",
        prompt: "Group by category and sum revenue.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
`,
        hint: "df.groupby('category')['revenue'].sum()",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
print(df.groupby("category")["revenue"].sum())`
      },
      projectPrepTask: {
        title: "Multiple stats at once",
        prompt: "Use .agg() to get sum, mean, and count of revenue per category in a single call.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
`,
        hint: "df.groupby('category')['revenue'].agg(['sum', 'mean', 'count'])",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
print(df.groupby("category")["revenue"].agg(["sum", "mean", "count"]))`
      },
      quiz: [
        { type: "mcq", q: "groupby() follows the pattern of:", options: ["Sort, filter, drop", "Split the data into groups, apply a function to each, combine the results", "Read, write, close", "Import, export, delete"], answer: 1, explain: "This 'split-apply-combine' idea is the foundation of nearly every summary table." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"g": ["a", "a", "b"], "v": [10, 20, 5]})
print(df.groupby("g")["v"].sum().to_dict())`, answer: "{'a': 30, 'b': 5}", explain: "Group 'a' has values 10+20=30, group 'b' has just 5." },
        { type: "mcq", q: "df.groupby('col').agg(['sum','mean']) returns:", options: ["A single number", "Multiple summary statistics per group in one table", "An error — agg only accepts one function", "A plot"], answer: 1, explain: "agg() with a list computes each named statistic per group." }
      ]
    },
    {
      id: "w6d2", day: 2, title: "pivot_table & value_counts",
      objective: "Reshape data into cross-tab summaries and quickly count category frequencies.",
      lesson: [
        { h: "value_counts()", p: "The fastest way to answer 'how often does each value appear?' for a categorical column.", code: `df["category"].value_counts()` },
        { h: "pivot_table()", p: "Like an Excel pivot table: pick a row grouping (index), a column grouping (columns), values to summarize, and an aggregation function.", code: `pd.pivot_table(df, index="store", columns="category", values="revenue", aggfunc="sum")` },
        { h: "groupby vs pivot_table", p: "pivot_table is essentially groupby with the result reshaped into a grid — most useful when you're comparing two grouping dimensions at once." }
      ],
      languageTask: {
        title: "Count categories",
        prompt: "Use value_counts() to see how often each category appears.",
        starter: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery", "Electronics", "Home", "Electronics", "Stationery"]})
`,
        hint: "df['category'].value_counts()",
        solution: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery", "Electronics", "Home", "Electronics", "Stationery"]})
print(df["category"].value_counts())`
      },
      projectPrepTask: {
        title: "Build a pivot table",
        prompt: "Pivot store vs category, showing total revenue in each cell.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "store": ["North", "North", "South", "South"],
    "category": ["Electronics", "Stationery", "Electronics", "Stationery"],
    "revenue": [1500, 300, 900, 450],
})
`,
        hint: "pd.pivot_table(df, index='store', columns='category', values='revenue', aggfunc='sum')",
        solution: `import pandas as pd
df = pd.DataFrame({
    "store": ["North", "North", "South", "South"],
    "category": ["Electronics", "Stationery", "Electronics", "Stationery"],
    "revenue": [1500, 300, 900, 450],
})
print(pd.pivot_table(df, index="store", columns="category", values="revenue", aggfunc="sum"))`
      },
      quiz: [
        { type: "mcq", q: "df['col'].value_counts() returns:", options: ["The sum of a column", "How many times each unique value appears, sorted descending", "The average value", "A random sample"], answer: 1, explain: "It's the fastest first question to ask about any categorical column." },
        { type: "mcq", q: "pd.pivot_table() is most similar to:", options: ["A for loop", "An Excel pivot table — reshaping data into a rows-by-columns summary grid", "A CSV file", "A boolean mask"], answer: 1, explain: "index becomes rows, columns becomes columns, values gets summarized by aggfunc." },
        { type: "mcq", q: "In pivot_table, the aggfunc parameter controls:", options: ["Which rows to include", "How values are combined when multiple rows share the same row/column combo (e.g. sum, mean)", "The chart color", "The file format"], answer: 1, explain: "Without aggfunc, pandas wouldn't know how to collapse multiple matching rows into one cell." }
      ]
    },
    {
      id: "w6d3", day: 3, title: "merge / join",
      objective: "Combine two related datasets into one — essential for any real multi-table analysis.",
      lesson: [
        { h: "Why data lives in multiple tables", p: "Real datasets are often split — sales in one file, store or product details in another — just like tables in a SQL database. Joining them is a core analyst skill." },
        { h: "pd.merge()", p: "pd.merge(df1, df2, on='key_column') joins on a shared column. how='inner' keeps only matches (default), how='left' keeps every row from the first table.", code: `pd.merge(sales, products, on="product_id", how="left")` },
        { h: "The classic gotcha", p: "Mismatched key values — typos, different casing, extra whitespace — silently drop rows during a merge. Always compare row counts before and after." }
      ],
      languageTask: {
        title: "Merge two small tables",
        prompt: "Merge a sales table with a products table on product_id.",
        starter: `import pandas as pd
sales = pd.DataFrame({"product_id": [1, 2, 1, 3], "qty": [2, 1, 1, 4]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Notebook"]})
`,
        hint: "pd.merge(sales, products, on='product_id')",
        solution: `import pandas as pd
sales = pd.DataFrame({"product_id": [1, 2, 1, 3], "qty": [2, 1, 1, 4]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Notebook"]})
merged = pd.merge(sales, products, on="product_id")
print(merged)`
      },
      projectPrepTask: {
        title: "Left join to catch missing matches",
        prompt: "Use how='left' and spot a product_id in sales that has no match in products — its name will show as NaN.",
        starter: `import pandas as pd
sales = pd.DataFrame({"product_id": [1, 2, 9], "qty": [2, 1, 3]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Notebook"]})
`,
        hint: "pd.merge(sales, products, on='product_id', how='left')",
        solution: `import pandas as pd
sales = pd.DataFrame({"product_id": [1, 2, 9], "qty": [2, 1, 3]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Notebook"]})
merged = pd.merge(sales, products, on="product_id", how="left")
print(merged)`
      },
      quiz: [
        { type: "mcq", q: "pd.merge(df1, df2, on='key') combines two DataFrames based on:", options: ["Row position only", "Matching values in a shared key column", "Alphabetical order", "File size"], answer: 1, explain: "It works just like a SQL join — matching on the key column's values." },
        { type: "mcq", q: "how='left' in a merge means:", options: ["Keep only rows that match in both", "Keep all rows from the left DataFrame, filling unmatched right-side values with NaN", "Keep only the left DataFrame's columns", "Reverse the column order"], answer: 1, explain: "Left joins are the safest default when you don't want to silently lose rows." },
        { type: "mcq", q: "Before trusting a merge result, an analyst should always:", options: ["Assume it's correct", "Check row counts before/after to catch unexpectedly dropped or duplicated rows", "Delete the original DataFrames", "Skip validation to save time"], answer: 1, explain: "Silent row loss from mismatched keys is one of the most common real-world merge bugs." }
      ]
    },
    {
      id: "w6d4", day: 4, title: "Visualization Basics with matplotlib",
      objective: "Turn a DataFrame into a chart — the moment analysis becomes communication.",
      lesson: [
        { h: "The basics", p: "import matplotlib.pyplot as plt, then plt.bar(), plt.plot(), plt.hist(), or plt.scatter() depending on what you're showing.", code: `import matplotlib.pyplot as plt
plt.bar(["A", "B"], [10, 20])
plt.title("Example")
plt.show()` },
        { h: "Always label your chart", p: "plt.title(), plt.xlabel(), plt.ylabel() — a chart without labels tells no story to anyone but you." },
        { h: "Choosing the right chart", p: "bar: compare categories. line: show a trend over time. hist: show a distribution. scatter: show the relationship between two numeric variables." }
      ],
      languageTask: {
        title: "Bar chart of revenue by category",
        prompt: "Plot a bar chart of revenue by category, with a title and axis labels.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Home"],
    "revenue": [3500, 420, 890],
})
`,
        hint: "plt.bar(df['category'], df['revenue']), then plt.title/xlabel/ylabel, then plt.show().",
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Home"],
    "revenue": [3500, 420, 890],
})
plt.bar(df["category"], df["revenue"])
plt.title("Revenue by Category")
plt.xlabel("Category")
plt.ylabel("Revenue (R)")
plt.show()`
      },
      projectPrepTask: {
        title: "Line chart of a trend",
        prompt: "Plot daily sales over 7 days as a line chart with markers and labeled axes.",
        starter: `import matplotlib.pyplot as plt
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
sales = [1200, 950, 1800, 700, 1400, 2100, 300]
`,
        hint: "plt.plot(days, sales, marker='o')",
        solution: `import matplotlib.pyplot as plt
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
sales = [1200, 950, 1800, 700, 1400, 2100, 300]
plt.plot(days, sales, marker="o")
plt.title("Daily Sales")
plt.xlabel("Day")
plt.ylabel("Sales (R)")
plt.show()`
      },
      quiz: [
        { type: "mcq", q: "Which chart type is best for comparing revenue across categories?", options: ["Bar chart", "Scatter plot only", "Pie of pies", "None — use a table"], answer: 0, explain: "Bar charts make comparing discrete category totals immediately obvious." },
        { type: "mcq", q: "Which chart type best shows a trend over time (e.g. daily sales)?", options: ["Bar chart only", "Line chart", "Histogram", "Box plot exclusively"], answer: 1, explain: "Line charts make the direction and shape of change over time easy to read." },
        { type: "mcq", q: "A chart without a title or axis labels is a problem because:", options: ["Python will throw an error", "matplotlib requires labels to run", "It fails to communicate what the data actually shows to anyone else", "Charts need labels to save correctly"], answer: 2, explain: "An unlabeled chart is technically valid code but useless communication." }
      ]
    },
    {
      id: "w6d5", day: 5, title: "Putting It Together + Week 6 Wrap-Up",
      objective: "Run a mini end-to-end analysis: load, clean, group, merge, visualize.",
      lesson: [
        { h: "The full analyst workflow", p: "Load → inspect → clean → analyze (filter/group/merge) → visualize → conclude. This exact sequence is what this week's project asks you to run on real data." },
        { h: "Six weeks, one straight line", p: "Variables & types → control flow & functions → files & data structures → NumPy → pandas → aggregation, merging & visualization. Every step fed directly into the next." }
      ],
      languageTask: {
        title: "Mini end-to-end analysis",
        prompt: "Compute revenue, group by category, and print the top-performing category.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery"],
    "price": [349.00, 49.99, 1899.00, 259.00, 89.00],
    "qty": [1, 5, 1, 2, 3],
})
`,
        hint: "Compute revenue, then df.groupby('category')['revenue'].sum().sort_values(ascending=False), then take .index[0].",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery"],
    "price": [349.00, 49.99, 1899.00, 259.00, 89.00],
    "qty": [1, 5, 1, 2, 3],
})
df["revenue"] = df["price"] * df["qty"]
by_category = df.groupby("category")["revenue"].sum().sort_values(ascending=False)
print(by_category)
print("Top category:", by_category.index[0])`
      },
      projectPrepTask: {
        title: "Practice writing an insight summary",
        prompt: "This week's project ends with a written summary of findings. Practice the pattern: print one sentence naming the top category and its value using an f-string.",
        starter: `top_cat = "Electronics"
top_value = 2248.00
# print one sentence summarizing this finding
`,
        hint: `f"{top_cat} was the top-performing category, generating R{top_value:.2f} in total revenue."`,
        solution: `top_cat = "Electronics"
top_value = 2248.00
print(f"{top_cat} was the top-performing category, generating R{top_value:.2f} in total revenue.")`
      },
      quiz: [
        { type: "mcq", q: "The typical end-to-end analyst workflow in pandas is:", options: ["Plot first, then load data", "Load → inspect → clean → analyze (filter/group/merge) → visualize → conclude", "Only visualize, skip cleaning", "Delete missing rows without checking them first"], answer: 1, explain: "Skipping the inspect/clean steps is how bad numbers make it into a final report." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"cat": ["a", "b", "a"], "val": [10, 5, 20]})
result = df.groupby("cat")["val"].sum()
print(result["a"])`, answer: "30", explain: "Group 'a' contains 10 and 20, which sum to 30." },
        { type: "mcq", q: "Why does a good analysis end with a written summary, not just a chart?", options: ["Charts are illegal without text", "A summary translates the data into a clear takeaway a non-technical reader can act on", "It's required by pandas", "It replaces the need for accurate data"], answer: 1, explain: "The chart shows the data; the summary tells the reader what to do about it." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[6] = "p3";
