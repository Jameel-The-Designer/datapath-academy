/* DataPath Academy — Week 10: Aggregation & Reshaping */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 10,
  id: "w10",
  title: "Aggregation & Reshaping",
  theme: "Summarize data by category — the single most powerful family of operations for analysts.",
  days: [
    {
      id: "w10d1", day: 1, title: "groupby() Fundamentals",
      objective: "Understand and apply the split-apply-combine pattern behind almost every summary table.",
      lesson: [
        { h: "Split, apply, combine", p: "groupby() splits your data into groups by a column, applies a function to each group, then combines the results into a new, smaller Series or DataFrame — the core idea behind almost every summary you'll ever build.", code: `df.groupby("category")["revenue"].sum()` },
        { h: "What groupby() alone actually is", p: "`df.groupby('category')` on its own creates a special GroupBy object — not a visible table yet. It only produces output once you tell it what to do with each group: `.sum()`, `.mean()`, `.count()`, or something more custom. This two-step nature (group, then aggregate) trips up beginners at first." },
        { h: "Selecting a column before or after grouping", p: "`df.groupby('category')['revenue'].sum()` groups, then narrows to one column before summarizing — the common pattern when you only care about one result column. Leaving the column selection off (`df.groupby('category').sum()`) aggregates every numeric column at once." },
        { h: "count() vs size()", p: "`.count()` counts non-null values per group, per column (so different columns can show different counts if they have different amounts of missing data). `.size()` counts rows per group, full stop, regardless of missing values in any particular column. This distinction catches people off guard." },
        { h: "Why this matters for DA", p: "'Total revenue by region', 'average order size by customer segment', 'how many orders per day' — nearly every business question an analyst is asked boils down to some version of groupby(). It's arguably the single highest-value pandas skill in this entire course." }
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
        title: "Count rows per group with size()",
        prompt: "Count how many orders fall into each category using .size(), not .count().",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
`,
        hint: "df.groupby('category').size()",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery", "Home"],
    "revenue": [259.00, 1899.00, 149.97, 89.00, 518.00],
})
print(df.groupby("category").size())`
      },
      quiz: [
        { type: "mcq", q: "groupby() follows the pattern of:", options: ["Sort, filter, drop", "Split the data into groups, apply a function to each, combine the results", "Read, write, close", "Import, export, delete"], answer: 1, explain: "This 'split-apply-combine' idea is the foundation of nearly every summary table." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"g": ["a", "a", "b"], "v": [10, 20, 5]})
print(df.groupby("g")["v"].sum().to_dict())`, answer: "{'a': 30, 'b': 5}", explain: "Group 'a' has values 10+20=30, group 'b' has just 5." },
        { type: "mcq", q: "What's the difference between .count() and .size() after a groupby?", options: ["They're always identical", ".count() counts non-null values per column per group; .size() counts rows per group regardless of nulls in any column", ".size() only works on numeric columns", ".count() is deprecated"], answer: 1, explain: "If a group has missing values in some column, .count() and .size() for that group can differ." },
        { type: "mcq", q: "df.groupby('category') on its own, with no aggregation method chained after it, produces:", options: ["A visible summary table immediately", "A GroupBy object — you must chain an aggregation like .sum() to see a result", "An error", "The original DataFrame, unchanged"], answer: 1, explain: "groupby() is a two-step process: group, then decide how to summarize each group." }
      ]
    },
    {
      id: "w10d2", day: 2, title: "Multiple Aggregations & agg()",
      objective: "Compute several summary statistics at once, and apply different aggregations to different columns.",
      lesson: [
        { h: "Multiple stats in one call", p: ".agg(['sum', 'mean', 'count']) computes several statistics per group in a single call instead of three separate lines, returning a DataFrame with one column per statistic.", code: `df.groupby("category")["revenue"].agg(["sum", "mean", "count"])` },
        { h: "Different aggregations per column", p: "Pass a dict to .agg() to specify a different function for each column: `df.groupby('category').agg({'revenue': 'sum', 'qty': 'mean'})` sums revenue but averages quantity, all in one call." },
        { h: "Named aggregations for clean output", p: "`.agg(total_revenue=('revenue', 'sum'), avg_qty=('qty', 'mean'))` lets you name the resulting columns directly, avoiding the sometimes-awkward default column names pandas produces automatically — worth knowing once your reports need to look presentable." },
        { h: "Custom aggregation functions", p: "Beyond the built-in strings ('sum', 'mean', etc.), you can pass your own function: `.agg(lambda s: s.max() - s.min())` computes a custom 'range' statistic per group. This is where groupby's real flexibility shows — almost any per-group summary you can imagine is expressible this way." }
      ],
      languageTask: {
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
      projectPrepTask: {
        title: "Different aggregations per column",
        prompt: "Sum revenue but average qty, per category, in a single agg() call using a dict.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery"],
    "revenue": [259.00, 1899.00, 149.97, 89.00],
    "qty": [1, 1, 3, 1],
})
`,
        hint: "df.groupby('category').agg({'revenue': 'sum', 'qty': 'mean'})",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Electronics", "Stationery", "Stationery"],
    "revenue": [259.00, 1899.00, 149.97, 89.00],
    "qty": [1, 1, 3, 1],
})
print(df.groupby("category").agg({"revenue": "sum", "qty": "mean"}))`
      },
      quiz: [
        { type: "mcq", q: "df.groupby('col').agg(['sum','mean']) returns:", options: ["A single number", "Multiple summary statistics per group in one table", "An error — agg only accepts one function", "A plot"], answer: 1, explain: "agg() with a list computes each named statistic per group." },
        { type: "mcq", q: "How do you apply a DIFFERENT aggregation to different columns in one groupby call?", options: ["It's not possible — one function only", "Pass a dict to .agg(), mapping column names to their own aggregation function", "Call .agg() multiple times in a chain", "Use .apply() exclusively instead"], answer: 1, explain: "`.agg({'col1': 'sum', 'col2': 'mean'})` is the standard pattern for per-column aggregation choices." },
        { type: "mcq", q: "Why might you use a custom lambda function inside .agg() instead of a built-in string like 'sum'?", options: ["Custom functions run faster than built-ins", "To compute a statistic pandas doesn't provide directly, like max-minus-min per group", "Lambdas are required syntax for all aggregations", "It's not possible to use custom functions in agg()"], answer: 1, explain: "agg() accepts any function, built-in or custom, giving you flexibility beyond the standard named aggregations." }
      ]
    },
    {
      id: "w10d3", day: 3, title: "pivot_table()",
      objective: "Reshape grouped data into a rows-by-columns summary grid, like an Excel pivot table.",
      lesson: [
        { h: "pd.pivot_table()", p: "Like an Excel pivot table: pick a row grouping (index), a column grouping (columns), values to summarize, and an aggregation function.", code: `pd.pivot_table(df, index="store", columns="category", values="revenue", aggfunc="sum")` },
        { h: "groupby vs pivot_table", p: "pivot_table is essentially groupby with the result reshaped into a grid — most useful when you're comparing two grouping dimensions at once (e.g. store AND category) and want them laid out as rows vs columns rather than stacked in a single index." },
        { h: "Handling gaps in the grid", p: "If a particular store/category combination has no data at all, pivot_table shows NaN in that cell by default. Pass `fill_value=0` to replace those gaps with 0 instead, which is usually more useful for a revenue-style report where 'no sales' really does mean zero." },
        { h: "Adding row/column totals", p: "`margins=True` adds a 'Total' row and column automatically — a small but very useful touch for a report a non-technical reader will actually look at, saving you from computing grand totals separately." }
      ],
      languageTask: {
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
      projectPrepTask: {
        title: "Pivot table with totals and no gaps",
        prompt: "Build the same pivot table, but add margins=True for totals and fill_value=0 for any missing combinations.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "store": ["North", "North", "South"],
    "category": ["Electronics", "Stationery", "Electronics"],
    "revenue": [1500, 300, 900],
})
`,
        hint: "pd.pivot_table(df, index='store', columns='category', values='revenue', aggfunc='sum', fill_value=0, margins=True)",
        solution: `import pandas as pd
df = pd.DataFrame({
    "store": ["North", "North", "South"],
    "category": ["Electronics", "Stationery", "Electronics"],
    "revenue": [1500, 300, 900],
})
print(pd.pivot_table(df, index="store", columns="category", values="revenue", aggfunc="sum", fill_value=0, margins=True))`
      },
      quiz: [
        { type: "mcq", q: "pd.pivot_table() is most similar to:", options: ["A for loop", "An Excel pivot table — reshaping data into a rows-by-columns summary grid", "A CSV file", "A boolean mask"], answer: 1, explain: "index becomes rows, columns becomes columns, values gets summarized by aggfunc." },
        { type: "mcq", q: "By default, what does a pivot_table cell show when there's no data for that row/column combination?", options: ["0", "NaN", "An error is raised", "It's omitted from the table entirely"], answer: 1, explain: "Pass fill_value=0 if you'd rather see explicit zeros than NaN for a report." },
        { type: "mcq", q: "What does margins=True add to a pivot table?", options: ["Extra spacing between cells", "A 'Total' row and column with grand totals", "A chart", "Nothing — it's not a real parameter"], answer: 1, explain: "margins=True is a small but valuable addition for reports meant to be read by non-technical stakeholders." }
      ]
    },
    {
      id: "w10d4", day: 4, title: "value_counts() & Sorting Summaries",
      objective: "Quickly answer frequency questions, and present summary results in a useful order.",
      lesson: [
        { h: "value_counts()", p: "df['col'].value_counts() returns how many times each unique value appears, sorted descending by default — the fastest first question to ask about any categorical column, and something you already used for cleaning diagnostics in Week 9.", code: `df["category"].value_counts()` },
        { h: "Normalizing to percentages", p: "`df['category'].value_counts(normalize=True)` gives proportions (0 to 1) instead of raw counts — handy for saying '42% of orders were Electronics' rather than just a raw count that needs context." },
        { h: "Sorting a groupby result", p: "A groupby/agg result is just a Series or DataFrame, so the same .sort_values() from Week 8 works on it directly: `df.groupby('category')['revenue'].sum().sort_values(ascending=False)` immediately shows you the top-performing category first." },
        { h: "nlargest() and nsmallest()", p: "`.nlargest(3)` and `.nsmallest(3)` are shortcuts for 'sort then take the top/bottom N', slightly more efficient and more readable than sorting the whole thing when you only care about a handful of extremes — like 'top 5 best-selling products'." },
        { h: "Presenting results, not just computing them", p: "A raw groupby result with default column names and an arbitrary row order rarely makes a good report on its own. Sorting meaningfully (usually by the metric that matters, descending) and renaming columns clearly are small final touches that make a real difference to how useful your output actually is." }
      ],
      languageTask: {
        title: "Count categories, with percentages",
        prompt: "value_counts on a category column, then again with normalize=True to see percentages.",
        starter: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery", "Electronics", "Home", "Electronics", "Stationery"]})
`,
        hint: "df['category'].value_counts() and df['category'].value_counts(normalize=True)",
        solution: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery", "Electronics", "Home", "Electronics", "Stationery"]})
print(df["category"].value_counts())
print(df["category"].value_counts(normalize=True))`
      },
      projectPrepTask: {
        title: "Top category by revenue",
        prompt: "Group by category, sum revenue, and sort descending to reveal the top-performing category first.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery"],
    "revenue": [1899, 89, 259, 518, 149],
})
`,
        hint: "df.groupby('category')['revenue'].sum().sort_values(ascending=False)",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery"],
    "revenue": [1899, 89, 259, 518, 149],
})
by_category = df.groupby("category")["revenue"].sum().sort_values(ascending=False)
print(by_category)
print(f"Top category: {by_category.index[0]}")`
      },
      quiz: [
        { type: "mcq", q: "df['col'].value_counts() returns:", options: ["The sum of a column", "How many times each unique value appears, sorted descending", "The average value", "A random sample"], answer: 1, explain: "It's the fastest first question to ask about any categorical column." },
        { type: "mcq", q: "value_counts(normalize=True) changes the output to show:", options: ["Raw counts, unchanged", "Proportions (0 to 1) instead of raw counts", "Only the top value", "Nothing — normalize isn't a real parameter"], answer: 1, explain: "Useful for expressing results as percentages of the whole." },
        { type: "mcq", q: ".nlargest(3) on a Series is roughly a shortcut for:", options: ["Sorting descending and taking the first 3 — but often more efficient/readable", "Sorting ascending and taking the last 3", "Finding the smallest 3 values", "Something unrelated to sorting"], answer: 0, explain: "nlargest/nsmallest are purpose-built for 'give me the top/bottom N' questions." }
      ]
    },
    {
      id: "w10d5", day: 5, title: "Week 10 Wrap-Up — A Performance Report",
      objective: "Combine groupby, agg, pivot_table, and sorting into one polished summary report.",
      lesson: [
        { h: "Week 10 recap", p: "groupby() implements split-apply-combine — the foundation of nearly every summary. .agg() computes multiple (or per-column-specific) statistics at once. pivot_table() reshapes two grouping dimensions into a grid. value_counts() and sorting turn raw aggregation results into an actually useful, ordered report." },
        { h: "What's coming next", p: "Next week you'll learn to merge multiple related tables together — since real business data almost never lives in one single file — and turn your summaries into charts with matplotlib, so your analysis can be seen and understood at a glance, not just read as numbers." }
      ],
      languageTask: {
        title: "A small performance report",
        prompt: "Group by category, get sum and count with agg(), sort by sum descending, and print the result.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery", "Electronics"],
    "revenue": [1899, 89, 259, 518, 149, 449],
})
`,
        hint: "Chain groupby().agg() then sort_values on the 'sum' column of the result.",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": ["Electronics", "Stationery", "Electronics", "Home", "Stationery", "Electronics"],
    "revenue": [1899, 89, 259, 518, 149, 449],
})
report = df.groupby("category")["revenue"].agg(["sum", "count"]).sort_values("sum", ascending=False)
print(report)`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project builds a regional/category performance report. As a preview, write a one-sentence insight summary given a top category and region.",
        starter: `top_category = "Electronics"\ntop_region = "North"\n`,
        hint: "Combine both into one clear f-string sentence.",
        solution: `top_category = "Electronics"\ntop_region = "North"\nprint(f"{top_category} was the top-performing category overall, led by strong sales in the {top_region} region.")`
      },
      quiz: [
        { type: "mcq", q: "Which combination of tools produces a clean, ranked summary table ready for a report?", options: ["groupby() alone, with no sorting", "groupby().agg() followed by .sort_values() on the resulting metric", "Only .describe()", "value_counts() alone, regardless of the actual question"], answer: 1, explain: "Aggregating and then sorting meaningfully is what turns a raw computation into an actually readable report." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"cat": ["a", "b", "a", "a"], "val": [10, 5, 20, 5]})
result = df.groupby("cat")["val"].sum()
print(result["a"])`, answer: "35", explain: "Group 'a' contains 10, 20, and 5, which sum to 35." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[10] = "p10";
