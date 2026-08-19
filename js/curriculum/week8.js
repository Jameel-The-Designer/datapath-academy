/* DataPath Academy — Week 8: Pandas Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 8,
  id: "w8",
  title: "Pandas Foundations",
  theme: "Meet pandas — the tool real data analysts use every single day.",
  days: [
    {
      id: "w8d1", day: 1, title: "Series & DataFrame",
      objective: "Understand pandas' two core objects and why they exist.",
      lesson: [
        { h: "Built on NumPy", p: "pandas builds directly on NumPy. A Series is a labeled 1D array (think: one column, with an index attached). A DataFrame is a table made of Series that all share the same row index — conceptually, a dict of NumPy arrays with labels on both axes." },
        { h: "Building a DataFrame", p: "The most direct way in: a dict of lists, where each key becomes a column. This is the natural evolution of Week 4's 'list of dicts' idea — pandas essentially does the transposing and labeling for you.", code: `import pandas as pd
data = {"product": ["Mouse", "Keyboard"], "price": [129.50, 349.00]}
df = pd.DataFrame(data)
print(df)` },
        { h: "The index", p: "Every DataFrame has a row index — by default, 0, 1, 2, ... — printed as the leftmost unlabeled column. You can set a more meaningful index (like a product ID or a date) with `.set_index('column_name')`, which becomes useful once you start looking up specific rows by a natural key." },
        { h: "The convention", p: "import pandas as pd — as universal as numpy's np. You'll see this exact line at the top of virtually every data analysis script in existence." }
      ],
      languageTask: {
        title: "Build your first DataFrame",
        prompt: "Build a DataFrame from a dict of lists (product, price, qty) and print it.",
        starter: `import pandas as pd
data = {
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": [129.50, 349.00, 1899.00],
    "qty": [2, 1, 1],
}
`,
        hint: "pd.DataFrame(data)",
        solution: `import pandas as pd
data = {
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": [129.50, 349.00, 1899.00],
    "qty": [2, 1, 1],
}
df = pd.DataFrame(data)
print(df)`
      },
      projectPrepTask: {
        title: "Add a computed column",
        prompt: "Add a 'revenue' column equal to price times qty to the DataFrame.",
        starter: `import pandas as pd
data = {
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": [129.50, 349.00, 1899.00],
    "qty": [2, 1, 1],
}
df = pd.DataFrame(data)
`,
        hint: "df['revenue'] = df['price'] * df['qty'] — assigning to a new column name creates it.",
        solution: `import pandas as pd
data = {
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": [129.50, 349.00, 1899.00],
    "qty": [2, 1, 1],
}
df = pd.DataFrame(data)
df["revenue"] = df["price"] * df["qty"]
print(df)`
      },
      quiz: [
        { type: "mcq", q: "A pandas Series is most like a:", options: ["Single labeled column of data", "A whole spreadsheet", "A Python function", "A file on disk"], answer: 0, explain: "A Series is a one-dimensional labeled array — think of it as one column." },
        { type: "mcq", q: "A DataFrame is best described as:", options: ["A single number", "A collection of Series sharing the same row index — a table", "A type of loop", "A plotting library"], answer: 1, explain: "Every column in a DataFrame is technically a Series." },
        { type: "mcq", q: "The universal convention for importing pandas is:", options: ["import pandas as pnd", "import pandas as pd", "from pandas import DataFrame only", "import Pandas"], answer: 1, explain: "You'll see 'pd' in essentially every pandas codebase you ever read." },
        { type: "mcq", q: "By default, a new DataFrame's row index is:", options: ["The first column's values", "0, 1, 2, ... — a simple incrementing integer sequence", "Always the current date", "Undefined until you set one"], answer: 1, explain: "You can override this with .set_index() once you have a more meaningful natural key, like a product ID." }
      ]
    },
    {
      id: "w8d2", day: 2, title: "Reading Data & First Look",
      objective: "Load real data and quickly understand its shape and quality.",
      lesson: [
        { h: "pd.read_csv()", p: "The single most-used pandas function — loads a CSV directly into a DataFrame, doing all the parsing and type-inference that took several manual steps back in Week 5 and 7.", code: `import pandas as pd
df = pd.read_csv("sales.csv")` },
        { h: "First-look methods", p: ".head(n) previews the first n rows (default 5). .tail(n) previews the last n. .shape gives (rows, columns) as a tuple. .columns lists the column names. .info() shows column types and non-null counts. .describe() gives summary statistics for numeric columns." },
        { h: "Your first-5-minutes checklist", p: "With any new dataset: .head(), .shape, .info(), .describe() — in that order, every single time, before writing a single line of actual analysis. This habit catches type problems, missing data, and surprising column names before they waste your time later." },
        { h: "read_csv's automatic type inference", p: "pandas usually guesses column types correctly (numbers become int64/float64, text stays as object/string) — but not always. A column that looks numeric but has even one stray text value (like \"N/A\") gets the whole column read as text (object dtype) instead. Always check .info() to confirm types are what you expect." }
      ],
      languageTask: {
        title: "Inspect a dataset",
        prompt: "Read the given CSV text and print .head(3), .shape, and .info().",
        starter: `import pandas as pd
import io

csv_text = """product,price,qty,category
Mouse,129.50,2,Electronics
Keyboard,349.00,1,Electronics
Monitor,1899.00,1,Electronics
Notebook,49.99,5,Stationery
Pen Set,89.00,3,Stationery
Desk Lamp,259.00,2,Home"""
`,
        hint: "pd.read_csv(io.StringIO(csv_text)) reads CSV text that isn't a real file yet.",
        solution: `import pandas as pd
import io

csv_text = """product,price,qty,category
Mouse,129.50,2,Electronics
Keyboard,349.00,1,Electronics
Monitor,1899.00,1,Electronics
Notebook,49.99,5,Stationery
Pen Set,89.00,3,Stationery
Desk Lamp,259.00,2,Home"""

df = pd.read_csv(io.StringIO(csv_text))
print(df.head(3))
print(df.shape)
print(df.info())`
      },
      projectPrepTask: {
        title: "Get summary statistics",
        prompt: "Run .describe() on the same DataFrame to see summary stats for its numeric columns.",
        starter: `import pandas as pd
import io

csv_text = """product,price,qty,category
Mouse,129.50,2,Electronics
Keyboard,349.00,1,Electronics
Monitor,1899.00,1,Electronics
Notebook,49.99,5,Stationery
Pen Set,89.00,3,Stationery
Desk Lamp,259.00,2,Home"""
df = pd.read_csv(io.StringIO(csv_text))
`,
        hint: "df.describe()",
        solution: `import pandas as pd
import io

csv_text = """product,price,qty,category
Mouse,129.50,2,Electronics
Keyboard,349.00,1,Electronics
Monitor,1899.00,1,Electronics
Notebook,49.99,5,Stationery
Pen Set,89.00,3,Stationery
Desk Lamp,259.00,2,Home"""
df = pd.read_csv(io.StringIO(csv_text))
print(df.describe())`
      },
      quiz: [
        { type: "mcq", q: "Which function loads a CSV file into a DataFrame?", options: ["pd.load_csv()", "pd.read_csv()", "pd.open_csv()", "pd.DataFrame.csv()"], answer: 1, explain: "pd.read_csv() is the standard entry point for tabular data." },
        { type: "mcq", q: "df.info() is most useful for quickly seeing:", options: ["The prettiest chart", "Column names, data types, and non-null (missing value) counts", "Only the first row", "The file's creation date"], answer: 1, explain: "It's your fastest way to spot data-quality issues before you start analyzing." },
        { type: "mcq", q: "df.describe() by default summarizes:", options: ["Only text columns", "Only numeric columns (count, mean, std, min, max, quartiles)", "The entire file size", "Nothing until you specify columns"], answer: 1, explain: "Text columns need df.describe(include='object') to be included." },
        { type: "mcq", q: "If a numeric-looking CSV column contains even one stray text value like \"N/A\", what typically happens?", options: ["pandas raises an error and refuses to load the file", "The entire column is read as text (object dtype) instead of numeric", "pandas silently deletes that one row", "Nothing — pandas ignores the bad value automatically"], answer: 1, explain: "This is exactly why checking .info() for unexpected dtypes is part of the first-5-minutes checklist." }
      ]
    },
    {
      id: "w8d3", day: 3, title: "Selecting & Filtering",
      objective: "Pull exactly the rows and columns you need.",
      lesson: [
        { h: "Selecting columns", p: "df['col'] returns a Series; df[['col1', 'col2']] (note the double brackets) returns a DataFrame with just those columns. The double brackets are actually a list literal passed as the selector — easy to forget at first." },
        { h: "Filtering rows with a boolean mask", p: "This is Week 7's array masking, applied to a whole DataFrame: df[df['price'] > 200] keeps only matching rows, across every column.", code: `import pandas as pd
df = pd.DataFrame({"price": [50, 250, 900]})
print(df[df["price"] > 200])` },
        { h: "Combining conditions", p: "Exactly like NumPy: use & and |, with parentheses around each condition — not the plain `and`/`or` keywords. `df[(df['price'] > 100) & (df['category'] == 'Electronics')]`." },
        { h: ".loc and .iloc", p: ".loc[] selects by label/condition, .iloc[] selects by integer position (0, 1, 2... regardless of the actual index labels). `.loc[condition, ['col1','col2']]` filters rows and picks columns in one step — extremely common in real analysis code." },
        { h: "A common mistake: chained indexing", p: "Writing `df[df['price'] > 200]['category'] = 'Premium'` (filtering, then trying to assign) often triggers a SettingWithCopyWarning and may silently fail to update the original DataFrame. The safe pattern is `df.loc[df['price'] > 200, 'category'] = 'Premium'` instead." }
      ],
      languageTask: {
        title: "Filter expensive products",
        prompt: "Filter the DataFrame to only rows where price is above 200.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook", "Pen Set", "Desk Lamp"],
    "price": [129.50, 349.00, 1899.00, 49.99, 89.00, 259.00],
    "category": ["Electronics", "Electronics", "Electronics", "Stationery", "Stationery", "Home"],
})
`,
        hint: "df[df['price'] > 200]",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook", "Pen Set", "Desk Lamp"],
    "price": [129.50, 349.00, 1899.00, 49.99, 89.00, 259.00],
    "category": ["Electronics", "Electronics", "Electronics", "Stationery", "Stationery", "Home"],
})
print(df[df["price"] > 200])`
      },
      projectPrepTask: {
        title: "Filter and update with .loc",
        prompt: "Use .loc to safely set a new 'tier' column to 'Premium' only for rows where price is over 200 (leave others as they are by first setting a default).",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, 349.00, 1899.00, 49.99],
})
df["tier"] = "Standard"
`,
        hint: "df.loc[df['price'] > 200, 'tier'] = 'Premium'",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, 349.00, 1899.00, 49.99],
})
df["tier"] = "Standard"
df.loc[df["price"] > 200, "tier"] = "Premium"
print(df)`
      },
      quiz: [
        { type: "mcq", q: "df['price'] returns a:", options: ["DataFrame", "Series", "List", "Dictionary"], answer: 1, explain: "Single-bracket column selection always returns a Series." },
        { type: "mcq", q: "To select rows AND specific columns by label in one step, you use:", options: [".iloc[]", ".loc[]", ".select[]", ".filter[]()"], answer: 1, explain: ".loc[row_condition, column_list] does both at once." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [10, 20, 30]})
print(df[df["a"] > 1]["b"].tolist())`, answer: "[20, 30]", explain: "Rows where a > 1 are the 2nd and 3rd rows, whose b values are 20 and 30." },
        { type: "mcq", q: "What's the safe pattern for filtering rows and then updating a column, avoiding a SettingWithCopyWarning?", options: ["df[condition]['col'] = value", "df.loc[condition, 'col'] = value", "df.filter(condition).col = value", "There's no safe way to do this"], answer: 1, explain: ".loc[] performs the filter and assignment in one clear operation on the original DataFrame, avoiding the ambiguous chained-indexing pattern." }
      ]
    },
    {
      id: "w8d4", day: 4, title: "Modifying, Sorting & String Ops",
      objective: "Add/change columns, order rows, and clean text columns.",
      lesson: [
        { h: "Adding & sorting", p: "Assign to a new column name to create it. .sort_values('col', ascending=False) orders rows by a column, largest first. .sort_values(['col1', 'col2']) sorts by multiple columns, using the second to break ties in the first.", code: `df["revenue"] = df["price"] * df["qty"]
df.sort_values("revenue", ascending=False)` },
        { h: "Vectorized string operations", p: "The .str accessor applies string methods to an entire column at once — the pandas equivalent of Week 1's string methods, but running across every row simultaneously.", code: `df["category"] = df["category"].str.strip().str.title()` },
        { h: "Dropping columns and renaming", p: "df.drop(columns=['col']) removes a column (returns a new DataFrame unless you pass inplace=True). df.rename(columns={'old_name': 'new_name'}) renames — useful when a source file has inconsistent or unclear column names." },
        { h: "Why this matters", p: "Messy text columns (inconsistent casing, stray whitespace) are one of the most common real-world data problems — .str fixes them in one line instead of a manual loop. This single accessor is responsible for a huge fraction of real-world data-cleaning code." }
      ],
      languageTask: {
        title: "Sort by revenue",
        prompt: "Add a revenue column and sort the DataFrame by it, largest first.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, 349.00, 1899.00, 49.99],
    "qty": [2, 1, 1, 5],
})
`,
        hint: "df.sort_values('revenue', ascending=False)",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, 349.00, 1899.00, 49.99],
    "qty": [2, 1, 1, 5],
})
df["revenue"] = df["price"] * df["qty"]
print(df.sort_values("revenue", ascending=False))`
      },
      projectPrepTask: {
        title: "Clean a text column",
        prompt: "A category column has inconsistent casing and whitespace. Standardize it in one line using .str methods.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor"],
    "category": [" electronics", "ELECTRONICS ", "Electronics"],
})
`,
        hint: ".str.strip().str.title() chained together fixes both problems at once.",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor"],
    "category": [" electronics", "ELECTRONICS ", "Electronics"],
})
df["category"] = df["category"].str.strip().str.title()
print(df)`
      },
      quiz: [
        { type: "mcq", q: "Which sorts a DataFrame by a column, largest first?", options: ["df.sort_values('col')", "df.sort_values('col', ascending=False)", "df.order('col')", "df.rank('col')"], answer: 1, explain: "ascending=False reverses the default smallest-first order." },
        { type: "mcq", q: "To apply .upper() to every value in a text column at once, you write:", options: ["df['col'].upper()", "df['col'].str.upper()", "upper(df['col'])", "df.upper('col')"], answer: 1, explain: "The .str accessor is required to apply string methods across a whole column." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"x": [3, 1, 2]})
print(df.sort_values("x")["x"].tolist())`, answer: "[1, 2, 3]", explain: "Default sort_values is ascending." },
        { type: "mcq", q: "df.rename(columns={'old_name': 'new_name'}) is used to:", options: ["Delete a column", "Rename a column, useful when source data has unclear or inconsistent names", "Sort columns alphabetically", "Change a column's data type"], answer: 1, explain: "Renaming for clarity is a common early cleaning step, especially with real-world exports that have cryptic column headers." }
      ]
    },
    {
      id: "w8d5", day: 5, title: "Week 8 Wrap-Up — A First Exploration Report",
      objective: "Combine read_csv, inspection, filtering, and sorting into a small end-to-end exploration.",
      lesson: [
        { h: "Week 8 recap", p: "read_csv loads real data. head/shape/info/describe give you a fast first look. Column and boolean-mask selection pull exactly what you need. .loc handles combined filter+update safely. Sorting and .str cleaning round out the daily toolkit. Missing data — the next major real-world problem — is next week's focus." }
      ],
      languageTask: {
        title: "A mini exploration",
        prompt: "Read a CSV, filter to a category, sort by price, and print the result.",
        starter: `import pandas as pd
import io

csv_text = """product,price,category
Mouse,129.50,Electronics
Keyboard,349.00,Electronics
Notebook,49.99,Stationery
Monitor,1899.00,Electronics
Pen Set,89.00,Stationery"""
`,
        hint: "Read the CSV, filter to category == 'Electronics', then sort_values('price').",
        solution: `import pandas as pd
import io

csv_text = """product,price,category
Mouse,129.50,Electronics
Keyboard,349.00,Electronics
Notebook,49.99,Stationery
Monitor,1899.00,Electronics
Pen Set,89.00,Stationery"""

df = pd.read_csv(io.StringIO(csv_text))
electronics = df[df["category"] == "Electronics"]
print(electronics.sort_values("price"))`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project explores a real CSV and writes a short summary. Practice the pattern: given a DataFrame's shape, print a one-sentence description of the dataset's size.",
        starter: `rows, cols = 40, 5\n`,
        hint: "Use an f-string with both values.",
        solution: `rows, cols = 40, 5\nprint(f"This dataset contains {rows} rows and {cols} columns.")`
      },
      quiz: [
        { type: "mcq", q: "What is the recommended first-5-minutes checklist for any new dataset?", options: ["Immediately start plotting charts", ".head(), .shape, .info(), .describe() — in that order", "Sort the whole dataset first", "Delete any column you don't immediately understand"], answer: 1, explain: "This sequence surfaces type issues, missing data, and structure before you invest time in deeper analysis." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"cat": ["a", "b", "a"], "val": [10, 5, 20]})
filtered = df[df["cat"] == "a"]
print(filtered["val"].sum())`, answer: "30", explain: "Rows where cat is 'a' have val 10 and 20, summing to 30." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[8] = "p8";
