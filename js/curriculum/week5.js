/* DataPath Academy — Week 5: Pandas Foundations */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 5,
  id: "w5",
  title: "Pandas Foundations",
  theme: "Meet pandas — the tool real data analysts use every single day.",
  days: [
    {
      id: "w5d1", day: 1, title: "Series & DataFrame",
      objective: "Understand pandas' two core objects and why they exist.",
      lesson: [
        { h: "Built on NumPy", p: "pandas builds directly on NumPy. A Series is a labeled 1D array (think: one column). A DataFrame is a table made of Series that all share the same row index." },
        { h: "Building a DataFrame", p: "The most direct way in: a dict of lists, where each key becomes a column. This is the natural evolution of Week 2's 'list of dicts' idea.", code: `import pandas as pd
data = {"product": ["Mouse", "Keyboard"], "price": [129.50, 349.00]}
df = pd.DataFrame(data)
print(df)` },
        { h: "The convention", p: "import pandas as pd — as universal as numpy's np." }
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
        { type: "mcq", q: "The universal convention for importing pandas is:", options: ["import pandas as pnd", "import pandas as pd", "from pandas import DataFrame only", "import Pandas"], answer: 1, explain: "You'll see 'pd' in essentially every pandas codebase you ever read." }
      ]
    },
    {
      id: "w5d2", day: 2, title: "Reading Data & First Look",
      objective: "Load real data and quickly understand its shape and quality.",
      lesson: [
        { h: "pd.read_csv()", p: "The single most-used pandas function — loads a CSV directly into a DataFrame.", code: `import pandas as pd
df = pd.read_csv("sales.csv")` },
        { h: "First-look methods", p: ".head(n) previews the first n rows, .shape gives (rows, columns), .info() shows column types and missing-value counts, and .describe() gives summary statistics for numeric columns." },
        { h: "Your first-5-minutes checklist", p: "With any new dataset: .head(), .shape, .info(), .describe() — in that order, every time." }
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
        { type: "mcq", q: "df.info() is most useful for quickly seeing:", options: ["The prettiest chart", "Column names, data types, and missing value counts", "Only the first row", "The file's creation date"], answer: 1, explain: "It's your fastest way to spot data-quality issues before you start analyzing." },
        { type: "mcq", q: "df.describe() by default summarizes:", options: ["Only text columns", "Only numeric columns (count, mean, std, min, max, quartiles)", "The entire file size", "Nothing until you specify columns"], answer: 1, explain: "Text columns need df.describe(include='object') to be included." }
      ]
    },
    {
      id: "w5d3", day: 3, title: "Selecting & Filtering",
      objective: "Pull exactly the rows and columns you need.",
      lesson: [
        { h: "Selecting columns", p: "df['col'] returns a Series; df[['col1', 'col2']] (note the double brackets) returns a DataFrame with just those columns." },
        { h: "Filtering rows with a boolean mask", p: "This is Week 4's array masking, applied to a whole DataFrame: df[df['price'] > 200] keeps only matching rows.", code: `import pandas as pd
df = pd.DataFrame({"price": [50, 250, 900]})
print(df[df["price"] > 200])` },
        { h: ".loc and .iloc", p: ".loc[] selects by label/condition, .iloc[] selects by integer position. .loc[condition, ['col1','col2']] filters rows and picks columns in one step." }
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
        title: "Select specific columns for review",
        prompt: "Select only the product and price columns, for rows in the 'Electronics' category, in a single .loc call.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook", "Pen Set", "Desk Lamp"],
    "price": [129.50, 349.00, 1899.00, 49.99, 89.00, 259.00],
    "category": ["Electronics", "Electronics", "Electronics", "Stationery", "Stationery", "Home"],
})
`,
        hint: "df.loc[condition, ['col1', 'col2']]",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook", "Pen Set", "Desk Lamp"],
    "price": [129.50, 349.00, 1899.00, 49.99, 89.00, 259.00],
    "category": ["Electronics", "Electronics", "Electronics", "Stationery", "Stationery", "Home"],
})
print(df.loc[df["category"] == "Electronics", ["product", "price"]])`
      },
      quiz: [
        { type: "mcq", q: "df['price'] returns a:", options: ["DataFrame", "Series", "List", "Dictionary"], answer: 1, explain: "Single-bracket column selection always returns a Series." },
        { type: "mcq", q: "To select rows AND specific columns by label in one step, you use:", options: [".iloc[]", ".loc[]", ".select[]", ".filter[]()"], answer: 1, explain: ".loc[row_condition, column_list] does both at once." },
        { type: "predict", q: "What does this print?", code: `import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [10, 20, 30]})
print(df[df["a"] > 1]["b"].tolist())`, answer: "[20, 30]", explain: "Rows where a > 1 are the 2nd and 3rd rows, whose b values are 20 and 30." }
      ]
    },
    {
      id: "w5d4", day: 4, title: "Modifying, Sorting & String Ops",
      objective: "Add/change columns, order rows, and clean text columns.",
      lesson: [
        { h: "Adding & sorting", p: "Assign to a new column name to create it. .sort_values('col', ascending=False) orders rows by a column, largest first.", code: `df["revenue"] = df["price"] * df["qty"]
df.sort_values("revenue", ascending=False)` },
        { h: "Vectorized string operations", p: "The .str accessor applies string methods to an entire column at once — the pandas equivalent of Week 1's string methods.", code: `df["category"] = df["category"].str.strip().str.title()` },
        { h: "Why this matters", p: "Messy text columns (inconsistent casing, stray whitespace) are one of the most common real-world data problems — .str fixes them in one line instead of a manual loop." }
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
print(df.sort_values("x")["x"].tolist())`, answer: "[1, 2, 3]", explain: "Default sort_values is ascending." }
      ]
    },
    {
      id: "w5d5", day: 5, title: "Missing Data & Week 5 Wrap-Up",
      objective: "Find and handle missing values — one of the most common real-world data problems.",
      lesson: [
        { h: "Spotting gaps", p: "Missing values appear as NaN. .isna() (or .isnull()) flags them; chain .sum() to count per column.", code: `df.isna().sum()` },
        { h: "Handling gaps", p: ".dropna() removes rows with any missing value. .fillna(value) fills gaps with something specific — often the column mean." },
        { h: "Week 5 recap", p: "read_csv, first-look inspection, selecting/filtering, modifying/sorting, string cleaning, and missing data — this is the daily toolkit of a working analyst." }
      ],
      languageTask: {
        title: "Find the gaps",
        prompt: "Given a DataFrame with some missing prices, count the nulls per column.",
        starter: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, np.nan, 1899.00, np.nan],
})
`,
        hint: "df.isna().sum()",
        solution: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, np.nan, 1899.00, np.nan],
})
print(df.isna().sum())`
      },
      projectPrepTask: {
        title: "Fill missing prices with the average",
        prompt: "Fill missing prices with the column's mean — a common cleaning technique you'll reuse directly in this week's project.",
        starter: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, np.nan, 1899.00, np.nan],
})
`,
        hint: "df['price'].fillna(df['price'].mean())",
        solution: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor", "Notebook"],
    "price": [129.50, np.nan, 1899.00, np.nan],
})
df["price"] = df["price"].fillna(df["price"].mean())
print(df)`
      },
      quiz: [
        { type: "mcq", q: "Missing values in a pandas DataFrame are typically represented as:", options: ["0", "'missing'", "NaN", "-1"], answer: 2, explain: "NaN ('Not a Number') is pandas' standard marker for a missing value." },
        { type: "mcq", q: "df.dropna() by default:", options: ["Fills all missing values with 0", "Removes any row containing at least one missing value", "Removes all columns", "Does nothing unless you specify a column"], answer: 1, explain: "Add a subset= argument to only consider specific columns." },
        { type: "mcq", q: "A common way to fill missing numeric values without discarding the row is:", options: ["df.fillna(df['col'].mean())", "Deleting the entire dataset", "Ignoring it, pandas handles it automatically", "Converting the column to text"], answer: 0, explain: "Filling with the mean (or median) preserves the row while giving a reasonable estimate." }
      ]
    }
  ]
});
