/* DataPath Academy — Week 11: Merging Data & Visualization */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 11,
  id: "w11",
  title: "Merging Data & Visualization",
  theme: "Combine multiple tables into one, and turn analysis into charts that communicate.",
  days: [
    {
      id: "w11d1", day: 1, title: "merge() Deep Dive",
      objective: "Combine two related datasets into one — essential for any real multi-table analysis.",
      lesson: [
        { h: "Why data lives in multiple tables", p: "Real datasets are often split — sales in one file, store or product details in another — just like tables in a SQL database, normalized to avoid repeating the same store name on every single sales row. Joining them back together for analysis is a core analyst skill." },
        { h: "pd.merge()", p: "pd.merge(df1, df2, on='key_column') joins on a shared column, matching rows where the key values are equal.", code: `pd.merge(sales, products, on="product_id")` },
        { h: "The four join types", p: "how='inner' (default) keeps only rows with a match in both tables. how='left' keeps every row from the first table, filling unmatched right-side columns with NaN. how='right' is the mirror of left. how='outer' keeps every row from both, matched where possible." },
        { h: "The classic gotcha", p: "Mismatched key values — typos, different casing, extra whitespace, or genuinely unmatched records — silently drop rows during an inner merge. Always compare row counts before and after a merge, and prefer how='left' when you want to be sure you haven't silently lost rows you expected to keep." },
        { h: "Merging on differently-named columns", p: "If the key column has different names in each table (e.g. 'product_id' vs 'id'), use `left_on='product_id', right_on='id'` instead of `on=`. The result will contain both key columns unless you drop the redundant one afterward." }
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
print(merged)
print(f"Rows with no matching product: {merged['name'].isna().sum()}")`
      },
      quiz: [
        { type: "mcq", q: "pd.merge(df1, df2, on='key') combines two DataFrames based on:", options: ["Row position only", "Matching values in a shared key column", "Alphabetical order", "File size"], answer: 1, explain: "It works just like a SQL join — matching on the key column's values." },
        { type: "mcq", q: "how='left' in a merge means:", options: ["Keep only rows that match in both", "Keep all rows from the left DataFrame, filling unmatched right-side values with NaN", "Keep only the left DataFrame's columns", "Reverse the column order"], answer: 1, explain: "Left joins are the safest default when you don't want to silently lose rows." },
        { type: "mcq", q: "Before trusting a merge result, an analyst should always:", options: ["Assume it's correct", "Check row counts before/after to catch unexpectedly dropped or duplicated rows", "Delete the original DataFrames", "Skip validation to save time"], answer: 1, explain: "Silent row loss from mismatched keys is one of the most common real-world merge bugs." },
        { type: "mcq", q: "If the key column is named 'product_id' in one table and 'id' in the other, you'd merge using:", options: ["on='product_id'", "left_on='product_id', right_on='id'", "It's impossible to merge on differently-named columns", "on=['product_id', 'id']"], answer: 1, explain: "left_on/right_on let you specify different column names for each side of the join." }
      ]
    },
    {
      id: "w11d2", day: 2, title: "Concatenating & Multi-Table Workflows",
      objective: "Stack similar datasets together, and understand when to concat vs merge.",
      lesson: [
        { h: "pd.concat() — stacking, not matching", p: "Unlike merge (which joins on a key), pd.concat() simply stacks DataFrames together — by default, adding rows underneath each other, useful for combining multiple months' files that share the same columns.", code: `jan = pd.DataFrame({"product": ["Mouse"], "qty": [5]})
feb = pd.DataFrame({"product": ["Mouse"], "qty": [8]})
all_months = pd.concat([jan, feb], ignore_index=True)` },
        { h: "ignore_index=True", p: "Without this, concat keeps each piece's original index, which can result in duplicate index values (e.g. two rows both labeled '0'). ignore_index=True generates a fresh, clean 0..n sequence for the combined result — almost always what you want when stacking files." },
        { h: "concat for columns too", p: "`pd.concat([df1, df2], axis=1)` stacks side-by-side (adding columns) instead of underneath (adding rows) — less common, but useful when you have two DataFrames describing the same rows with different columns and a shared, aligned index." },
        { h: "merge vs concat — choosing the right tool", p: "Use merge() when you're combining DIFFERENT information about the SAME entities via a shared key (sales + product details). Use concat() when you're combining the SAME kind of information from DIFFERENT sources or time periods (January's sales + February's sales, same columns)." }
      ],
      languageTask: {
        title: "Stack two months of data",
        prompt: "Concatenate two DataFrames with the same columns (different months), with a clean fresh index.",
        starter: `import pandas as pd
jan = pd.DataFrame({"product": ["Mouse", "Keyboard"], "qty": [5, 3]})
feb = pd.DataFrame({"product": ["Mouse", "Monitor"], "qty": [8, 2]})
`,
        hint: "pd.concat([jan, feb], ignore_index=True)",
        solution: `import pandas as pd
jan = pd.DataFrame({"product": ["Mouse", "Keyboard"], "qty": [5, 3]})
feb = pd.DataFrame({"product": ["Mouse", "Monitor"], "qty": [8, 2]})
all_months = pd.concat([jan, feb], ignore_index=True)
print(all_months)`
      },
      projectPrepTask: {
        title: "Combine concat and groupby",
        prompt: "Stack the two months, then group by product to see total quantity sold across both months combined.",
        starter: `import pandas as pd
jan = pd.DataFrame({"product": ["Mouse", "Keyboard"], "qty": [5, 3]})
feb = pd.DataFrame({"product": ["Mouse", "Monitor"], "qty": [8, 2]})
`,
        hint: "Concat first, then groupby('product')['qty'].sum() on the combined result.",
        solution: `import pandas as pd
jan = pd.DataFrame({"product": ["Mouse", "Keyboard"], "qty": [5, 3]})
feb = pd.DataFrame({"product": ["Mouse", "Monitor"], "qty": [8, 2]})
all_months = pd.concat([jan, feb], ignore_index=True)
totals = all_months.groupby("product")["qty"].sum()
print(totals)`
      },
      quiz: [
        { type: "mcq", q: "pd.concat() differs from pd.merge() in that it:", options: ["Requires a shared key column, just like merge", "Simply stacks DataFrames together (rows or columns), without matching on a key", "Is only used for numeric data", "Always removes duplicate rows automatically"], answer: 1, explain: "concat is about combining similarly-shaped data; merge is about joining on a relationship." },
        { type: "mcq", q: "Why use ignore_index=True when concatenating row-wise?", options: ["It's required syntax with no effect", "Without it, the combined result can have duplicate index values from each original piece", "It changes the column names", "It merges on a key automatically"], answer: 1, explain: "ignore_index=True generates a fresh, clean sequential index for the combined DataFrame." },
        { type: "mcq", q: "When should you reach for merge() instead of concat()?", options: ["When combining the same kind of data from different time periods", "When combining DIFFERENT information about the SAME entities via a shared key column", "They're interchangeable in every situation", "Never — concat replaces merge entirely"], answer: 1, explain: "merge() is for relational joins; concat() is for stacking similarly-shaped pieces." }
      ]
    },
    {
      id: "w11d3", day: 3, title: "Matplotlib Basics",
      objective: "Turn a DataFrame into a chart — the moment analysis becomes communication.",
      lesson: [
        { h: "The basics", p: "import matplotlib.pyplot as plt, then plt.bar(), plt.plot(), plt.hist(), or plt.scatter() depending on what you're showing.", code: `import matplotlib.pyplot as plt
plt.bar(["A", "B"], [10, 20])
plt.title("Example")
plt.show()` },
        { h: "Always label your chart", p: "plt.title(), plt.xlabel(), plt.ylabel() — a chart without labels tells no story to anyone but you. Add plt.legend() whenever a chart shows more than one series, so a reader can tell them apart." },
        { h: "Choosing the right chart", p: "bar: compare categories. line: show a trend over time. hist: show the distribution/spread of a single numeric column (how values cluster). scatter: show the relationship between two numeric variables (does one tend to increase as the other does?)." },
        { h: "Plotting directly from a DataFrame", p: "pandas DataFrames and Series have a built-in `.plot()` method that's a convenient shortcut over plt: `df.groupby('category')['revenue'].sum().plot(kind='bar')` builds a bar chart directly from a groupby result in one line." }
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
        title: "Plot directly from a groupby result",
        prompt: "Use the DataFrame's built-in .plot() method to chart a groupby().sum() result directly, without calling plt.bar() manually.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Home", "Electronics"],
    "revenue": [1899, 89, 518, 349],
})
`,
        hint: "df.groupby('category')['revenue'].sum().plot(kind='bar', title='Revenue by Category')",
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Home", "Electronics"],
    "revenue": [1899, 89, 518, 349],
})
df.groupby("category")["revenue"].sum().plot(kind="bar", title="Revenue by Category")
plt.ylabel("Revenue (R)")
plt.show()`
      },
      quiz: [
        { type: "mcq", q: "Which chart type is best for comparing revenue across categories?", options: ["Bar chart", "Scatter plot only", "Pie of pies", "None — use a table"], answer: 0, explain: "Bar charts make comparing discrete category totals immediately obvious." },
        { type: "mcq", q: "Which chart type best shows how a single numeric column's values are distributed/clustered?", options: ["Bar chart only", "Line chart", "Histogram", "Box plot exclusively"], answer: 2, explain: "A histogram groups values into bins and shows how many fall into each range — ideal for understanding a distribution's shape." },
        { type: "mcq", q: "A chart without a title or axis labels is a problem because:", options: ["Python will throw an error", "matplotlib requires labels to run", "It fails to communicate what the data actually shows to anyone else", "Charts need labels to save correctly"], answer: 2, explain: "An unlabeled chart is technically valid code but useless communication." },
        { type: "mcq", q: "df.groupby('cat')['val'].sum().plot(kind='bar') is a shortcut for:", options: ["Manually calling plt.bar() with the grouped result's index and values", "Something unrelated to matplotlib", "A method that only works on raw, ungrouped DataFrames", "An error — Series don't have a .plot() method"], answer: 0, explain: "pandas' .plot() accessor wraps matplotlib, letting you chart directly from a Series or DataFrame with less boilerplate." }
      ]
    },
    {
      id: "w11d4", day: 4, title: "Chart Types & Styling",
      objective: "Choose and style the right chart for a range of common analysis questions.",
      lesson: [
        { h: "Line charts for trends", p: "plt.plot(x, y, marker='o') draws a line with visible point markers, ideal for showing how a value changes over time (daily sales, monthly growth). Multiple plt.plot() calls before one plt.show() overlay multiple lines on the same axes for comparison.", code: `plt.plot(days, sales_2025, label="2025", marker="o")
plt.plot(days, sales_2026, label="2026", marker="o")
plt.legend()
plt.show()` },
        { h: "Scatter plots for relationships", p: "plt.scatter(x, y) shows every individual data point, revealing whether two numeric variables tend to move together (like price vs. quantity sold) — patterns a summary table alone would never reveal." },
        { h: "Histograms for distributions", p: "plt.hist(values, bins=10) groups a numeric column into 10 equal-width ranges and counts how many values fall in each — the standard way to see whether data clusters, spreads evenly, or has outliers." },
        { h: "Basic styling", p: "color='steelblue' sets a specific color. figsize via `plt.figure(figsize=(8, 5))` before plotting controls the chart's size. plt.xticks(rotation=45) rotates x-axis labels when category names are long enough to overlap — a small touch that makes a real difference for readability." },
        { h: "Saving a chart, not just showing it", p: "plt.savefig('report.png', dpi=150) saves the current figure to a file instead of (or in addition to) displaying it — useful once you're generating charts to include in an actual written report rather than just viewing them interactively." }
      ],
      languageTask: {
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
      projectPrepTask: {
        title: "Scatter plot of price vs. quantity",
        prompt: "Plot a scatter chart to explore whether price and quantity sold appear related.",
        starter: `import matplotlib.pyplot as plt
prices = [49.99, 129.50, 349.00, 899.00, 1899.00]
qty_sold = [40, 22, 15, 6, 2]
`,
        hint: "plt.scatter(prices, qty_sold)",
        solution: `import matplotlib.pyplot as plt
prices = [49.99, 129.50, 349.00, 899.00, 1899.00]
qty_sold = [40, 22, 15, 6, 2]
plt.scatter(prices, qty_sold)
plt.title("Price vs. Quantity Sold")
plt.xlabel("Price (R)")
plt.ylabel("Quantity Sold")
plt.show()`
      },
      quiz: [
        { type: "mcq", q: "Which chart type reveals whether two numeric variables tend to move together?", options: ["Bar chart", "Scatter plot", "Pie chart", "None can show this"], answer: 1, explain: "Each point represents one row's pair of values, letting you visually spot a relationship (or lack thereof)." },
        { type: "mcq", q: "plt.hist(values, bins=10) does what?", options: ["Draws a line through every value", "Groups values into 10 ranges and counts how many fall in each, showing the distribution's shape", "Sorts the values", "Removes outliers automatically"], answer: 1, explain: "Histograms are the standard tool for understanding how a single numeric column's values are spread out." },
        { type: "mcq", q: "plt.savefig('report.png') is used to:", options: ["Display the chart on screen only", "Save the current figure to a file, useful for including it in a written report", "Delete the chart", "Convert the chart to a DataFrame"], answer: 1, explain: "Once you're producing a real deliverable, saving charts as image files is often more useful than only viewing them interactively." }
      ]
    },
    {
      id: "w11d5", day: 5, title: "Week 11 Wrap-Up — Merge + Visualize",
      objective: "Combine merging and visualization into one complete multi-table analysis.",
      lesson: [
        { h: "Week 11 recap", p: "merge() joins related tables on a shared key, with how='left' as the safe default for not silently losing rows. concat() stacks similarly-shaped data. matplotlib turns any Series or DataFrame result into a labeled, readable chart — bar for comparisons, line for trends, scatter for relationships, histogram for distributions." },
        { h: "What's coming next", p: "Next week is the capstone: basic statistics, the full end-to-end analyst workflow from raw file to written report, and a final comprehensive project that draws on literally everything from the previous eleven weeks." }
      ],
      languageTask: {
        title: "Merge, aggregate, and chart",
        prompt: "Merge sales with product names, group by product to get total revenue, and plot it as a bar chart.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

sales = pd.DataFrame({"product_id": [1, 2, 1, 3], "revenue": [259, 349, 259, 899]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Monitor"]})
`,
        hint: "Merge first, then groupby('name')['revenue'].sum(), then .plot(kind='bar').",
        solution: `import pandas as pd
import matplotlib.pyplot as plt

sales = pd.DataFrame({"product_id": [1, 2, 1, 3], "revenue": [259, 349, 259, 899]})
products = pd.DataFrame({"product_id": [1, 2, 3], "name": ["Mouse", "Keyboard", "Monitor"]})

merged = pd.merge(sales, products, on="product_id")
by_product = merged.groupby("name")["revenue"].sum().sort_values(ascending=False)
by_product.plot(kind="bar", title="Revenue by Product")
plt.ylabel("Revenue (R)")
plt.show()
print(by_product)`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project merges two real datasets and visualizes the result. As a preview, write a two-sentence insight summary combining a top performer and a chart reference.",
        starter: `top_product = "Monitor"\ntop_revenue = 899.00\n`,
        hint: "Write a natural-sounding two-sentence summary referencing both the finding and the chart.",
        solution: `top_product = "Monitor"\ntop_revenue = 899.00\nprint(f"{top_product} was the top-performing product, generating R{top_revenue:.2f} in revenue. See the chart above for the full breakdown across all products.")`
      },
      quiz: [
        { type: "mcq", q: "The full 'merge + visualize' workflow typically follows which order?", options: ["Visualize first, then merge the data afterward", "Merge related tables, aggregate with groupby, then chart the result", "Chart raw unmerged data, then merge afterward for no reason", "Order doesn't matter at all"], answer: 1, explain: "Getting the data combined and summarized correctly comes before turning it into a chart." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
sales = pd.DataFrame({"id": [1, 2], "amt": [100, 200]})
names = pd.DataFrame({"id": [1, 2], "name": ["A", "B"]})
merged = pd.merge(sales, names, on="id")
print(merged["name"].tolist())`, answer: "['A', 'B']", explain: "The merge matches id 1->A and id 2->B, adding the name column onto the sales rows." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[11] = "p11";
