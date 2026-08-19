/* DataPath Academy — Week 9: Data Cleaning with Pandas */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 9,
  id: "w9",
  title: "Data Cleaning with Pandas",
  theme: "Find and fix the problems that show up in nearly every real dataset.",
  days: [
    {
      id: "w9d1", day: 1, title: "Missing Data Deep Dive",
      objective: "Find, understand, and handle missing values with intention rather than guesswork.",
      lesson: [
        { h: "Spotting gaps", p: "Missing values appear as NaN (Not a Number). .isna() (or the identical .isnull()) flags them as True/False; chain .sum() to count per column.", code: `import pandas as pd
import numpy as np
df = pd.DataFrame({"price": [129.50, np.nan, 1899.00]})
print(df.isna().sum())` },
        { h: "Why data goes missing", p: "Missing values happen for many real reasons: a form field was optional, a sensor failed, a merge didn't find a match, or someone genuinely forgot to enter it. The *reason* matters for deciding how to handle it — missing 'because optional' is very different from missing 'because something broke'." },
        { h: "Three ways to handle missing data", p: "1) .dropna() removes rows (or columns) with any missing value — safe when missing data is rare and random. 2) .fillna(value) fills gaps with something specific — often the column mean/median for numbers, or a placeholder like 'Unknown' for text. 3) Leave it as NaN deliberately, if the downstream analysis (like .mean()) already skips NaN automatically." },
        { h: "fillna with groupwise values", p: "Filling with the *overall* mean can be crude if your data has meaningful categories — filling a missing Electronics price with the overall average (including cheap Stationery items) understates it. `df.groupby('category')['price'].transform(lambda s: s.fillna(s.mean()))` fills each missing value with its *own category's* mean instead." },
        { h: "The golden rule", p: "Never silently drop or fill missing data without checking how much there is and roughly why. `df.isna().sum()` takes one line and should be part of your first-5-minutes checklist alongside .info() — in fact .info()'s non-null counts already hint at this." }
      ],
      languageTask: {
        title: "Find the gaps",
        prompt: "Given a df with some missing prices, count nulls per column.",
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
        title: "Fill missing prices by category average",
        prompt: "Fill missing prices with each row's own category's mean price, not the overall mean.",
        starter: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Pen", "Keyboard", "Notebook"],
    "category": ["Electronics", "Stationery", "Electronics", "Stationery"],
    "price": [129.50, np.nan, 349.00, 49.99],
})
`,
        hint: "df.groupby('category')['price'].transform(lambda s: s.fillna(s.mean()))",
        solution: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "Pen", "Keyboard", "Notebook"],
    "category": ["Electronics", "Stationery", "Electronics", "Stationery"],
    "price": [129.50, np.nan, 349.00, 49.99],
})
df["price"] = df.groupby("category")["price"].transform(lambda s: s.fillna(s.mean()))
print(df)`
      },
      quiz: [
        { type: "mcq", q: "Missing values in a pandas DataFrame are typically represented as:", options: ["0", "'missing'", "NaN", "-1"], answer: 2, explain: "NaN ('Not a Number') is pandas' standard marker for a missing value." },
        { type: "mcq", q: "df.dropna() by default:", options: ["Fills all missing values with 0", "Removes any row containing at least one missing value", "Removes all columns", "Does nothing unless you specify a column"], answer: 1, explain: "Add a subset= argument to only consider specific columns." },
        { type: "mcq", q: "Why might filling a missing price with the OVERALL mean (across all categories) be misleading?", options: ["It's never misleading", "It ignores that different categories can have very different typical prices, skewing the fill value", "The overall mean is always wrong", "pandas doesn't allow this operation"], answer: 1, explain: "A groupwise fill (per category) is usually more representative than one blanket average across unrelated categories." },
        { type: "mcq", q: "What should you check before deciding how to handle missing data?", options: ["Nothing — always just drop missing rows", "How much data is missing, and if possible, why it's missing", "Only whether the file loaded without an error", "Missing data never needs to be handled deliberately"], answer: 1, explain: "The right handling strategy depends heavily on the amount and likely cause of the missingness." }
      ]
    },
    {
      id: "w9d2", day: 2, title: "Data Types & Conversion in Pandas",
      objective: "Diagnose and fix incorrect column types — a frequent source of silent bugs.",
      lesson: [
        { h: "Checking types", p: "df.dtypes lists every column's type at once. A price column showing as 'object' (text) instead of 'float64' is a red flag — it means at least one value in that column couldn't be read as a number, exactly like Week 8's warning about read_csv's type inference." },
        { h: "Converting a column's type", p: "`df['price'] = df['price'].astype(float)` converts a whole column at once — but it will raise an error if any value truly can't convert (like actual text mixed with numbers), which you'll need to clean first.", code: `df["qty"] = df["qty"].astype(int)` },
        { h: "pd.to_numeric — a more forgiving converter", p: "`pd.to_numeric(df['price'], errors='coerce')` attempts conversion and turns anything that fails into NaN instead of crashing — extremely useful for messy real data. Combine this with yesterday's missing-data handling: coerce first, then decide how to fill or drop the resulting NaNs." },
        { h: "Dates need special handling", p: "`pd.to_datetime(df['date'])` converts a text date column into pandas' proper datetime type, unlocking date-specific operations (extracting the month, computing days between dates, sorting chronologically) that plain text can't support." },
        { h: "Why this matters", p: "A column stuck as text when it should be numeric will silently break sorting (\"9\" sorts after \"10\" as text!), fail arithmetic, and produce wrong .describe() output. Checking and fixing dtypes early prevents a whole category of confusing downstream bugs." }
      ],
      languageTask: {
        title: "Diagnose and fix a wrong dtype",
        prompt: "This price column got read as text because of one bad value. Use pd.to_numeric with errors='coerce' to fix it, turning the bad value into NaN.",
        starter: `import pandas as pd
df = pd.DataFrame({"price": ["129.50", "349.00", "N/A", "89.00"]})
print(df.dtypes)
`,
        hint: "df['price'] = pd.to_numeric(df['price'], errors='coerce')",
        solution: `import pandas as pd
df = pd.DataFrame({"price": ["129.50", "349.00", "N/A", "89.00"]})
print(df.dtypes)
df["price"] = pd.to_numeric(df["price"], errors="coerce")
print(df.dtypes)
print(df)`
      },
      projectPrepTask: {
        title: "Convert a date column",
        prompt: "Convert a text date column to real datetimes, then extract just the month for each row.",
        starter: `import pandas as pd
df = pd.DataFrame({"order_date": ["2026-01-15", "2026-02-03", "2026-01-28"]})
`,
        hint: "df['order_date'] = pd.to_datetime(df['order_date']); then df['order_date'].dt.month",
        solution: `import pandas as pd
df = pd.DataFrame({"order_date": ["2026-01-15", "2026-02-03", "2026-01-28"]})
df["order_date"] = pd.to_datetime(df["order_date"])
df["month"] = df["order_date"].dt.month
print(df)`
      },
      quiz: [
        { type: "mcq", q: "If a numeric column shows dtype 'object' in df.dtypes, this usually means:", options: ["Nothing unusual — object is a normal numeric type", "At least one value in that column isn't a clean number, so pandas stored the whole column as text", "The column contains only whole numbers", "The DataFrame is corrupted"], answer: 1, explain: "This is one of the most common real-data-quality symptoms, and worth investigating immediately." },
        { type: "mcq", q: "What does pd.to_numeric(col, errors='coerce') do with a value that can't convert?", options: ["Raises an error and stops", "Turns it into NaN instead of crashing", "Deletes the entire row", "Silently leaves it as the original text"], answer: 1, explain: "This lets you convert the rest of the column successfully while flagging the bad values as missing, ready for Week 9 Day 1's techniques." },
        { type: "mcq", q: "Why is sorting a numeric-looking column that's actually stored as text (object) dangerous?", options: ["It isn't dangerous", "Text sorting compares character by character, so \"9\" sorts after \"10\" — the opposite of numeric order", "Text columns can't be sorted at all", "It only affects date columns"], answer: 1, explain: "This is a classic, easy-to-miss bug caused by an unfixed dtype problem." },
        { type: "mcq", q: "pd.to_datetime() unlocks which kind of operation that plain text can't support?", options: ["String concatenation", "Extracting components like month/year and doing chronological math (e.g. days between dates)", "Uppercasing values", "Nothing extra — it's purely cosmetic"], answer: 1, explain: "The .dt accessor (similar in spirit to .str) exposes date-specific operations once a column is a real datetime type." }
      ]
    },
    {
      id: "w9d3", day: 3, title: "Duplicates & Consistency",
      objective: "Find and remove duplicate records, and enforce consistency across a dataset.",
      lesson: [
        { h: "Finding duplicates", p: ".duplicated() returns a boolean Series flagging rows that are exact repeats of an earlier row (by default, considering every column). `.duplicated().sum()` counts them; `df[df.duplicated()]` shows you the actual duplicate rows.", code: `import pandas as pd
df = pd.DataFrame({"a": [1, 2, 1], "b": [10, 20, 10]})
print(df.duplicated())` },
        { h: "Dropping duplicates", p: ".drop_duplicates() removes them, keeping the first occurrence by default. Pass `subset=['col1', 'col2']` to consider only specific columns when deciding what counts as a duplicate — useful when an ID column makes every row 'unique' even though the meaningful data repeats." },
        { h: "Why an ID column can hide duplicates", p: "If every row has a unique auto-incrementing ID, plain .drop_duplicates() will never find anything to drop, even if the real-world data (same customer, same order, same everything else) was recorded twice. This is exactly why `subset=` matters: `df.drop_duplicates(subset=['customer_id', 'order_date', 'amount'])` looks past the ID to the meaningful fields." },
        { h: "Consistency beyond exact duplicates", p: "Two rows for \"Johannesburg\" and \"johannesburg \" aren't caught by .duplicated() at all, since the strings differ — this is why cleaning text columns (Week 8's .str methods) usually needs to happen *before* duplicate detection, not after." },
        { h: "Verifying your cleaning worked", p: "After any cleaning step, re-run `.duplicated().sum()` or `.isna().sum()` to confirm the count actually changed the way you expected. Trust, but verify — a cleaning script that silently does nothing is a very easy mistake to miss." }
      ],
      languageTask: {
        title: "Find and drop duplicates",
        prompt: "Find how many exact duplicate rows exist, then drop them.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Mouse"],
    "price": [129.50, 349.00, 129.50],
})
`,
        hint: "df.duplicated().sum() counts them; df.drop_duplicates() removes them.",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Mouse"],
    "price": [129.50, 349.00, 129.50],
})
print(df.duplicated().sum())
df = df.drop_duplicates()
print(df)`
      },
      projectPrepTask: {
        title: "Duplicates hidden by a unique ID column",
        prompt: "This data has a unique order_id per row, so plain drop_duplicates() won't find anything — use subset= to look past the ID.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "order_id": [1, 2, 3],
    "customer": ["Ada", "Grace", "Ada"],
    "amount": [250, 400, 250],
})
`,
        hint: "df.drop_duplicates(subset=['customer', 'amount'])",
        solution: `import pandas as pd
df = pd.DataFrame({
    "order_id": [1, 2, 3],
    "customer": ["Ada", "Grace", "Ada"],
    "amount": [250, 400, 250],
})
print(df.duplicated().sum())  # 0 — order_id makes every row "unique"
print(df.duplicated(subset=["customer", "amount"]).sum())  # finds the real duplicate
df_clean = df.drop_duplicates(subset=["customer", "amount"])
print(df_clean)`
      },
      quiz: [
        { type: "mcq", q: "By default, .duplicated() flags a row as duplicate if:", options: ["Any single column matches an earlier row", "Every column exactly matches an earlier row", "The row index matches", "It never flags anything without a subset argument"], answer: 1, explain: "Without subset=, pandas requires an exact match across all columns to call a row a duplicate." },
        { type: "mcq", q: "Why might a unique ID column hide real-world duplicate records?", options: ["It doesn't — IDs are irrelevant to duplicate detection", "Since every ID differs, .duplicated() (without subset=) never finds a full-row match, even if all the meaningful fields repeat", "IDs must always be removed before analysis", "pandas automatically ignores ID columns"], answer: 1, explain: "Using subset= to exclude the ID column reveals duplicates based on the fields that actually matter." },
        { type: "mcq", q: "Why should text cleaning (like .str.strip().str.title()) typically happen BEFORE duplicate detection?", options: ["Order doesn't matter at all", "Inconsistent casing/whitespace (\"NYC\" vs \" nyc\") makes otherwise-identical values look different, hiding duplicates from .duplicated()", "Duplicate detection automatically standardizes text first", "Text cleaning is only relevant for numeric columns"], answer: 1, explain: "Cleaning first ensures values that should match, do match, before you go looking for duplicates." }
      ]
    },
    {
      id: "w9d4", day: 4, title: "String Cleaning at Scale",
      objective: "Clean an entire messy text column efficiently and verify the results.",
      lesson: [
        { h: "The full .str toolkit, together", p: ".str.strip() removes whitespace. .str.lower()/.upper()/.title() standardizes case. .str.replace(old, new) substitutes text (supports regex with regex=True for advanced patterns). .str.contains(pattern) flags rows matching a pattern — useful for finding rows that need fixing in the first place.", code: `df["city"] = df["city"].str.strip().str.title()
df["phone"] = df["phone"].str.replace("-", "", regex=False)` },
        { h: "Finding what needs cleaning, before cleaning it", p: "`df['category'].unique()` lists every distinct value currently in a column — the fastest way to actually SEE all the messy variants (\"Electronics\", \" electronics\", \"ELECTRONICS\") you're dealing with before you write the cleaning code." },
        { h: "value_counts() as a cleaning diagnostic", p: "`df['category'].value_counts()` shows each unique value along with how many times it appears — genuinely messy data often reveals itself here as several near-identical categories each with a handful of rows, instead of one clean category with the full count." },
        { h: "Mapping values to standardized categories", p: "When cleaning goes beyond simple case/whitespace fixes — say, consolidating \"NY\", \"N.Y.\", and \"New York\" into one value — `.replace({'NY': 'New York', 'N.Y.': 'New York'})` (a dict-based replace) is the tool, distinct from .str.replace() which works on substrings within each string." }
      ],
      languageTask: {
        title: "Diagnose messy categories before cleaning",
        prompt: "Use .unique() to see every distinct category value currently in the column, so you know exactly what needs fixing.",
        starter: `import pandas as pd
df = pd.DataFrame({"category": [" electronics", "ELECTRONICS", "Electronics", "stationery ", "Stationery"]})
`,
        hint: "df['category'].unique()",
        solution: `import pandas as pd
df = pd.DataFrame({"category": [" electronics", "ELECTRONICS", "Electronics", "stationery ", "Stationery"]})
print(df["category"].unique())`
      },
      projectPrepTask: {
        title: "Clean and verify",
        prompt: "Clean the category column with .str methods, then verify your work by checking .unique() again — it should now show far fewer distinct values.",
        starter: `import pandas as pd
df = pd.DataFrame({"category": [" electronics", "ELECTRONICS", "Electronics", "stationery ", "Stationery"]})
`,
        hint: "df['category'] = df['category'].str.strip().str.title(), then print df['category'].unique() again.",
        solution: `import pandas as pd
df = pd.DataFrame({"category": [" electronics", "ELECTRONICS", "Electronics", "stationery ", "Stationery"]})
print("Before:", df["category"].unique())
df["category"] = df["category"].str.strip().str.title()
print("After:", df["category"].unique())`
      },
      quiz: [
        { type: "mcq", q: "Which method shows every distinct value currently present in a column, without counts?", options: [".value_counts()", ".unique()", ".describe()", ".duplicated()"], answer: 1, explain: ".unique() is the fastest way to actually see the messy variants you're dealing with." },
        { type: "mcq", q: "value_counts() showing several near-identical categories each with only a few rows (instead of one clean category with the full count) is a strong signal of:", options: ["Perfectly clean data", "Inconsistent text values that need standardizing", "A pandas bug", "Missing data specifically"], answer: 1, explain: "This pattern is one of the fastest ways to visually spot a text-cleaning problem." },
        { type: "mcq", q: "What's the difference between .str.replace() and the dict-based .replace() for standardizing categories?", options: ["They're identical in every way", ".str.replace() substitutes matching substrings within each string; dict-based .replace() maps whole values to new whole values", ".replace() only works on numbers", "There is no dict-based .replace() in pandas"], answer: 1, explain: "Use .str.replace() for substring fixes (like removing dashes from phone numbers), and .replace({...}) for consolidating whole category values." }
      ]
    },
    {
      id: "w9d5", day: 5, title: "Week 9 Wrap-Up — A Full Cleaning Pipeline",
      objective: "Combine everything from this week into one complete, verified cleaning pipeline.",
      lesson: [
        { h: "Week 9 recap", p: "Missing data: detect with .isna(), handle deliberately with .dropna()/.fillna() (ideally groupwise). Wrong types: diagnose with .dtypes, fix with .astype()/pd.to_numeric()/pd.to_datetime(). Duplicates: detect with .duplicated() (using subset= to look past ID columns), remove with .drop_duplicates(). Inconsistent text: diagnose with .unique()/.value_counts(), fix with .str methods." },
        { h: "The professional cleaning workflow", p: "1) Inspect (.info(), .isna().sum(), .unique() on key columns). 2) Fix types. 3) Clean text. 4) Handle missing values. 5) Remove duplicates. 6) Re-verify everything worked. This order matters — cleaning text before deduplicating, for instance, ensures near-identical values are actually caught." }
      ],
      languageTask: {
        title: "Full cleaning pipeline",
        prompt: "Given messy data with mixed casing, a missing price, and a duplicate row, run the full cleaning sequence: clean text, fill missing price with the mean, drop duplicates, and verify with a final .info().",
        starter: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "mouse", "Keyboard"],
    "category": [" Electronics", "electronics", "Electronics"],
    "price": [129.50, 129.50, np.nan],
})
`,
        hint: "Clean category first, fill price's NaN with the mean, then drop_duplicates() (all columns should now genuinely match for the mouse rows if 'product' were also cleaned — for this exercise, focus on category + price).",
        solution: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "product": ["Mouse", "mouse", "Keyboard"],
    "category": [" Electronics", "electronics", "Electronics"],
    "price": [129.50, 129.50, np.nan],
})
df["category"] = df["category"].str.strip().str.title()
df["product"] = df["product"].str.strip().str.title()
df["price"] = df["price"].fillna(df["price"].mean())
df = df.drop_duplicates()
print(df)
print(df.info())`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project cleans a real messy customer dataset. As a preview, write a short data-quality summary line reporting how many issues were found and fixed.",
        starter: `missing_found = 4\nduplicates_found = 2\ninconsistent_text_fixed = 6\n`,
        hint: "Combine all three counts into one clear f-string.",
        solution: `missing_found = 4\nduplicates_found = 2\ninconsistent_text_fixed = 6\nprint(f"Data quality report: fixed {missing_found} missing values, removed {duplicates_found} duplicate rows, and standardized {inconsistent_text_fixed} inconsistent text entries.")`
      },
      quiz: [
        { type: "mcq", q: "Why does cleaning text columns typically come BEFORE deduplication in a cleaning pipeline?", options: ["Order truly doesn't matter", "Inconsistent text can hide real duplicates from .duplicated(), so cleaning first lets duplicate detection actually work", "Deduplication must always happen first by pandas convention", "Text cleaning depends on duplicates being removed first"], answer: 1, explain: "This ordering issue is one of the more subtle but important lessons from this week." },
        { type: "mcq", q: "What's the recommended final step of any cleaning pipeline?", options: ["Immediately delete the original raw data", "Re-verify your cleaning actually worked (e.g. re-check .isna().sum(), .duplicated().sum(), .info())", "Skip verification to save time", "Re-run the entire script from scratch with no changes"], answer: 1, explain: "Trust, but verify — confirming your cleaning steps had the intended effect catches silent mistakes." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[9] = "p9";
