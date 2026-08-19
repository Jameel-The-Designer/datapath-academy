/* DataPath Academy — Weekly Projects (one per week, 12 total) */
window.DPA = window.DPA || {};

DPA.PROJECTS = [
  {
    id: "p1",
    number: 1,
    unlockAfterWeek: 1,
    skillLevel: "Pure Python — variables, types, strings, operators",
    title: "Personal Budget Snapshot",
    tagline: "Turn a handful of numbers into a clear financial snapshot, using nothing but variables and f-strings.",
    background: "A friend wants a quick, honest snapshot of their monthly finances — income, fixed expenses, and how much they're actually able to save. They don't need a full app, just a script they can update with new numbers each month.",
    purpose: "This project proves you can model a real, if small, problem using only Week 1's tools: variables, arithmetic, type conversion, and formatted output. Every later project builds on this same foundation.",
    skillsUsed: ["Variables", "Arithmetic operators", "Type conversion", "f-strings"],
    datasetFiles: [],
    datasetDescription: "No file needed — all figures are provided directly as variables in your starter code, reflecting one month of a real household budget.",
    externalResources: [
      { label: "Python official tutorial — an informal introduction", url: "https://docs.python.org/3/tutorial/introduction.html", description: "A good refresher on numbers and strings if anything from Week 1 feels shaky." }
    ],
    tasks: [
      "Store income and at least 4 separate expense categories (e.g. rent, groceries, transport, subscriptions) as variables.",
      "Compute total_expenses as the sum of all expense variables.",
      "Compute savings as income minus total_expenses.",
      "Compute savings_rate as a percentage of income.",
      "Print a clean, formatted summary report using f-strings, with all money values to 2 decimal places.",
      "Add a one-line comment above the savings_rate calculation explaining the formula."
    ],
    deliverables: [
      "A single script that runs top-to-bottom without errors.",
      "A printed summary covering income, total expenses, savings, and savings rate.",
      "One sentence (as a comment or printed line) noting whether this is a healthy savings rate and why."
    ],
    submissionNote: "Save your script, then use the checklist below to self-review before treating it as done. There's no server-side grading here on purpose — the review checklist plus the AI feedback prompt below are how you get a second opinion on quality.",
    starterData: `# One month of budget figures
income = 28500
rent = 9500
groceries = 3200
transport = 1800
subscriptions = 450
# TODO: add at least one more expense category

# TODO: compute total_expenses, savings, and savings_rate
# TODO: print a formatted summary report
`
  },
  {
    id: "p2",
    number: 2,
    unlockAfterWeek: 2,
    skillLevel: "Pure Python — if/elif/else, boolean logic",
    title: "Loan & Discount Eligibility Checker",
    tagline: "Translate real, multi-part eligibility rules into correct, readable Python conditions.",
    background: "A small retailer wants to automate two everyday decisions their staff currently make by hand and memory: whether a customer qualifies for a loyalty discount, and whether an order should be flagged for manual review before shipping. Both decisions follow specific rules — but the rules have exceptions.",
    purpose: "This project proves you can turn prose business rules into correct if/elif/else logic, combine conditions with and/or/not, and — critically — test your own logic against edge cases before trusting it.",
    skillsUsed: ["if/elif/else", "Comparison & boolean logic", "Nested conditions", "Truthiness"],
    datasetFiles: [],
    datasetDescription: "No file needed — you'll test your eligibility logic against several hand-crafted customer scenarios provided as variables.",
    externalResources: [
      { label: "Python official docs — more control flow tools", url: "https://docs.python.org/3/tutorial/controlflow.html", description: "The official reference for if/elif/else and boolean operators, if you want the full detail beyond this course." }
    ],
    tasks: [
      "Rule 1 (discount): a customer qualifies for a 10% discount if they are a loyalty member OR their order total is over R2000 — but never if the order is already on sale.",
      "Rule 2 (review flag): an order should be flagged for review if quantity is over 50, OR total is over R10000, OR the shipping address country differs from the billing address country.",
      "Write both rules as clear, correctly-ordered conditions, computing qualifies_for_discount and needs_review for a given scenario.",
      "Test your logic against at least 3 different hand-crafted scenarios (change the input variables and re-run), including at least one edge case exactly at a boundary value.",
      "Print a clear report for each scenario showing the inputs and both results.",
      "Use tiered if/elif/else to also assign a customer tier (Gold/Silver/Bronze) based on total spend, exactly like Week 2's lesson."
    ],
    deliverables: [
      "A script that computes both eligibility rules correctly for a given scenario.",
      "Evidence you tested at least 3 scenarios, including one boundary case, with printed output for each.",
      "A short written note (2-3 sentences) on any tricky edge case you found and how you resolved it."
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt to get a second opinion — ask specifically whether your condition ordering is correct for every edge case.",
    starterData: `# Scenario 1
is_member = True
order_total = 2500
is_on_sale = False
qty = 12
billing_country = "South Africa"
shipping_country = "South Africa"

# TODO: compute qualifies_for_discount using Rule 1
# TODO: compute needs_review using Rule 2
# TODO: compute a spend tier (Gold >= 5000, Silver >= 1500, else Bronze)
# TODO: print a clear report, then change the variables above and re-run for 2 more scenarios
`
  },
  {
    id: "p3",
    number: 3,
    unlockAfterWeek: 3,
    skillLevel: "Pure Python — loops & functions",
    title: "Batch Interest & Growth Calculator",
    tagline: "Apply a well-tested function across many accounts at once, instead of repeating the same calculation by hand.",
    background: "A small credit union wants to calculate simple interest earned across a batch of savings accounts, each with its own principal, rate, and term — currently done one at a time in a spreadsheet, which doesn't scale and invites copy-paste errors.",
    purpose: "This project proves you can write a correct, reusable function and apply it across a whole collection with a loop — the single highest-leverage pattern in Week 3, and the direct ancestor of everything pandas will later do across entire columns at once.",
    skillsUsed: ["Functions (def, parameters, return)", "for loops", "Accumulator pattern", "Tuple unpacking"],
    datasetFiles: [],
    datasetDescription: "No file needed — account data is provided as a list of tuples in your starter code, representing 8 real savings accounts.",
    externalResources: [
      { label: "Python official docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions", description: "Official reference for def, parameters, and return values." }
    ],
    tasks: [
      "Write a function simple_interest(principal, rate, years) returning the interest earned (principal * rate/100 * years).",
      "Write a second function final_balance(principal, rate, years) that calls simple_interest() internally and returns principal plus the interest.",
      "Loop over all 8 accounts, calling both functions for each, and print a formatted line per account.",
      "Accumulate and print the grand total interest earned across all accounts.",
      "Find and print which single account earned the most interest (store the best result while looping, comparing as you go — no need for numpy or sorting yet).",
      "Add input validation: if any account has a negative principal or rate, skip it and print a warning instead of computing nonsense results."
    ],
    deliverables: [
      "A script with both functions correctly defined and tested.",
      "A printed per-account report plus a grand total.",
      "Correct identification of the best-performing account.",
      "At least one warning correctly triggered by adding a deliberately invalid account to test it."
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt — ask whether your two functions are each doing exactly one clear job.",
    starterData: `def simple_interest(principal, rate, years):
    # TODO: return the interest earned
    pass

def final_balance(principal, rate, years):
    # TODO: return principal + interest earned (call simple_interest)
    pass

accounts = [
    (1000, 5, 2),
    (2500, 3, 4),
    (500, 7, 1),
    (8000, 4, 3),
    (1500, 6, 2),
    (3200, 2.5, 5),
    (750, 8, 1),
    (6000, 3.5, 2),
]

# TODO: loop over accounts, print each account's interest and final balance
# TODO: accumulate and print the grand total interest
# TODO: find and print the best-performing account
`
  },
  {
    id: "p4",
    number: 4,
    unlockAfterWeek: 4,
    skillLevel: "Pure Python — lists, dicts, tuples & sets",
    title: "Sales Receipt Analyzer",
    tagline: "Turn a stack of raw receipts into real answers, using nothing but lists, dicts, loops and functions.",
    background: "A small stationery shop keeps every sale as a simple record: product, price, quantity, and category. Nobody has ever summarized this data — the owner just has a pile of receipts and a gut feeling about what sells. You've been asked to write a script that actually answers their questions.",
    purpose: "This project proves you can model real records with dictionaries, process a whole dataset with loops, and package your logic into functions — the exact foundation every later project (and every real pandas DataFrame) builds on top of.",
    skillsUsed: ["Lists & dictionaries", "for loops", "Functions", "Sets (deduplication)", "if/elif/else"],
    datasetFiles: [],
    datasetDescription: "20 receipts from one week of trading (product, price, qty, category, date), provided directly as a Python list of dicts in your starter code below — no CSV yet, that's Week 5.",
    externalResources: [
      { label: "Kaggle — Sample Sales Data", url: "https://www.kaggle.com/datasets/kyanyoga/sample-sales-data", description: "A larger real-world sales dataset if you want to challenge yourself beyond the provided mock data." }
    ],
    tasks: [
      "Write a function total_for_receipt(receipt) that returns price × qty for one receipt.",
      "Compute the grand total revenue across all 20 receipts.",
      "Find which single product generated the most total revenue.",
      "Count how many receipts belong to each category using a plain dictionary (no pandas).",
      "Flag any receipt where qty >= 5 as a 'bulk order' and print those separately.",
      "Use a set to find and print how many distinct products were sold across the whole week.",
      "Print a clean, formatted summary report of everything above."
    ],
    deliverables: [
      "A single Python script that runs top-to-bottom without errors.",
      "A printed summary report covering: grand total, top product, category counts, bulk orders, and distinct product count.",
      "One paragraph (3-5 sentences) in your own words describing what you found."
    ],
    submissionNote: "Save your script, then use the checklist below to self-review before treating it as done. There's no server-side grading here on purpose — the review checklist plus the AI feedback prompt below are how you get a second opinion on quality.",
    starterData: `receipts = [
    {"product": "Notebook", "price": 49.99, "qty": 3, "category": "Stationery", "date": "2026-08-03"},
    {"product": "Pen Set", "price": 89.00, "qty": 1, "category": "Stationery", "date": "2026-08-03"},
    {"product": "Mouse", "price": 129.50, "qty": 2, "category": "Electronics", "date": "2026-08-03"},
    {"product": "Keyboard", "price": 349.00, "qty": 1, "category": "Electronics", "date": "2026-08-04"},
    {"product": "Desk Lamp", "price": 259.00, "qty": 1, "category": "Home", "date": "2026-08-04"},
    {"product": "Notebook", "price": 49.99, "qty": 6, "category": "Stationery", "date": "2026-08-04"},
    {"product": "Monitor", "price": 1899.00, "qty": 1, "category": "Electronics", "date": "2026-08-05"},
    {"product": "Pen Set", "price": 89.00, "qty": 2, "category": "Stationery", "date": "2026-08-05"},
    {"product": "Desk Organizer", "price": 149.00, "qty": 1, "category": "Home", "date": "2026-08-05"},
    {"product": "Mouse", "price": 129.50, "qty": 1, "category": "Electronics", "date": "2026-08-06"},
    {"product": "Notebook", "price": 49.99, "qty": 10, "category": "Stationery", "date": "2026-08-06"},
    {"product": "Keyboard", "price": 349.00, "qty": 2, "category": "Electronics", "date": "2026-08-06"},
    {"product": "Desk Lamp", "price": 259.00, "qty": 2, "category": "Home", "date": "2026-08-07"},
    {"product": "Pen Set", "price": 89.00, "qty": 1, "category": "Stationery", "date": "2026-08-07"},
    {"product": "Monitor", "price": 1899.00, "qty": 1, "category": "Electronics", "date": "2026-08-07"},
    {"product": "Desk Organizer", "price": 149.00, "qty": 3, "category": "Home", "date": "2026-08-08"},
    {"product": "Notebook", "price": 49.99, "qty": 4, "category": "Stationery", "date": "2026-08-08"},
    {"product": "Mouse", "price": 129.50, "qty": 3, "category": "Electronics", "date": "2026-08-08"},
    {"product": "Desk Lamp", "price": 259.00, "qty": 1, "category": "Home", "date": "2026-08-09"},
    {"product": "Keyboard", "price": 349.00, "qty": 1, "category": "Electronics", "date": "2026-08-09"},
]

# TODO: write total_for_receipt(receipt) and use it throughout
# TODO: grand total, top product, category counts, bulk orders, distinct product count
`
  },
  {
    id: "p5",
    number: 5,
    unlockAfterWeek: 5,
    skillLevel: "Pure Python — file I/O, the csv module & error handling",
    title: "Robust Order Log Processor",
    tagline: "Parse a real, deliberately messy order log and produce a trustworthy report that survives bad rows.",
    background: "An online store's order export has grown messy over time: a few rows have missing prices, a couple have non-numeric quantities from a data-entry glitch. Previous attempts to summarize it in a plain script kept crashing partway through.",
    purpose: "This project proves you can combine csv parsing with proper error handling to build a script that's actually trustworthy on real, imperfect data — not just on a clean demo file. This exact combination is what separates a script that 'ran once' from one a team can rely on.",
    skillsUsed: ["csv.DictReader", "try/except", "Type conversion", "File writing"],
    datasetFiles: [],
    datasetDescription: "A messy order log (18 rows, including a few bad prices and quantities) provided as CSV text in your starter code, exactly like the real export you'd receive from a store's system.",
    externalResources: [
      { label: "Python csv module docs", url: "https://docs.python.org/3/library/csv.html", description: "Official reference for DictReader, DictWriter, and CSV dialects." },
      { label: "Python docs — errors and exceptions", url: "https://docs.python.org/3/tutorial/errors.html", description: "The full official reference on try/except and exception types." }
    ],
    tasks: [
      "Parse the order log with csv.DictReader.",
      "For each row, safely convert price and qty, wrapped in try/except — on failure, record the row as skipped (don't crash).",
      "Compute the grand total revenue across all successfully-processed rows.",
      "Count and list which specific rows were skipped, and why (which field failed).",
      "Write your final summary report out to a real file (summary.txt) using 'with open(...)', then read it back and print it to confirm the round trip worked.",
      "Report what percentage of rows were successfully processed vs skipped."
    ],
    deliverables: [
      "A script that never crashes, regardless of bad rows in the input.",
      "A printed (and file-saved) report: total revenue, rows processed, rows skipped with reasons, and success percentage.",
      "A short note on whether the skip rate you found would be acceptable in a real business context, and why."
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt — ask specifically whether your error handling would survive a file with completely different kinds of bad data.",
    starterData: `import csv
import io

order_log = """order_id,product,price,qty
1,Mouse,129.50,2
2,Keyboard,349.00,1
3,Monitor,N/A,1
4,Desk Lamp,259.00,abc
5,Notebook,49.99,5
6,Pen Set,89.00,3
7,Desk Organizer,149.00,1
8,Mouse,129.50,N/A
9,Keyboard,349.00,2
10,Monitor,1899.00,1
11,Notebook,49.99,10
12,Desk Lamp,259.00,2
13,Pen Set,,1
14,Mouse,129.50,3
15,Keyboard,349.00,1
16,Desk Organizer,149.00,3
17,Notebook,49.99,4
18,Monitor,1899.00,1"""

# TODO: parse with csv.DictReader(io.StringIO(order_log))
# TODO: try/except around price/qty conversion, tracking skipped rows and reasons
# TODO: compute grand total, write a summary to summary.txt, read it back and print it
`
  },
  {
    id: "p6",
    number: 6,
    unlockAfterWeek: 6,
    skillLevel: "NumPy — arrays, vectorized math, aggregation",
    title: "Weekly Sales Numbers Snapshot",
    tagline: "Replace hand-written loops with fast, vectorized NumPy analysis of a week of sales figures.",
    background: "A shop manager tracks daily sales totals by hand in a notebook. They want fast answers to simple but recurring questions: what's the weekly total, the daily average, which was the best day, and how consistent (or volatile) sales have been.",
    purpose: "This project proves you can move from Python loops to NumPy's vectorized operations for numeric analysis — the same shift that will make every future numeric task in this course dramatically faster and more concise.",
    skillsUsed: ["NumPy arrays", "Vectorized math & broadcasting", "Aggregations (sum/mean/std/argmax)", "Boolean masking"],
    datasetFiles: [],
    datasetDescription: "Two weeks of daily sales figures, provided directly as NumPy arrays in your starter code — no file needed yet.",
    externalResources: [
      { label: "NumPy official quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html", description: "The official reference for anything array-related that comes up while you build this." }
    ],
    tasks: [
      "Compute total, mean, and standard deviation of sales across both weeks combined.",
      "Find which single day (by position) had the highest sales using argmax(), and print which week and day-of-week that corresponds to.",
      "Use boolean masking to count how many days exceeded the overall mean.",
      "Compute week 2's total as a percentage change from week 1's total, without a loop.",
      "Apply a hypothetical 8% growth target to week 1 and compare it against week 2's actual results using vectorized math.",
      "Print a clean summary report covering all of the above."
    ],
    deliverables: [
      "A script that performs the entire analysis using NumPy array operations (no manual loops over the data).",
      "A printed summary report covering all six tasks.",
      "A short written note (2-3 sentences) on whether week 2 met, beat, or missed the 8% growth target."
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt for a second opinion — ask specifically whether any step could have been written more concisely with NumPy.",
    starterData: `import numpy as np

days = np.array(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
week1_sales = np.array([1200, 950, 1800, 700, 1400, 2100, 300])
week2_sales = np.array([1350, 1100, 1600, 900, 1500, 2400, 500])

# TODO: total, mean, std across both weeks combined
# TODO: best single day using argmax() — print which week and which day name
# TODO: count days above the overall mean using boolean masking
# TODO: week 2 total as a percentage change from week 1 total
# TODO: apply an 8% growth target to week1_sales and compare to week2_sales
`
  },
  {
    id: "p7",
    number: 7,
    unlockAfterWeek: 7,
    skillLevel: "NumPy — real CSV file + boolean masking + 2D arrays",
    title: "Store Inventory & Pricing Analyzer",
    tagline: "Load a real CSV of inventory data and answer numeric questions fast, using NumPy instead of hand-written loops.",
    background: "A small electronics reseller has an inventory export with prices, stock counts, and reorder thresholds for 25 products. They want to know: what's overpriced, what's about to run out, and what a 12% blanket price increase would do to total inventory value.",
    purpose: "This project proves you can move numeric work out of slow, hand-written loops and into fast, vectorized NumPy arrays loaded from a real file — including boolean masking, which is the exact pattern pandas filtering is built on in Week 8.",
    skillsUsed: ["csv.DictReader", "Type conversion", "NumPy arrays", "Vectorized math & broadcasting", "Boolean masking", "2D array slicing"],
    datasetFiles: [{ path: "data/p7_inventory.csv", label: "p7_inventory.csv" }],
    datasetDescription: "25 products with columns: product_id, name, category, price, stock_qty, reorder_level.",
    externalResources: [
      { label: "Kaggle — Retail Store Inventory dataset", url: "https://www.kaggle.com/datasets", description: "Search 'retail inventory' on Kaggle for larger real inventory datasets to practice on beyond the provided CSV." },
      { label: "NumPy official quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html", description: "The official reference for anything array-related that comes up while you build this." }
    ],
    tasks: [
      "Read data/p7_inventory.csv with csv.DictReader, then build separate NumPy arrays for price, stock_qty, and reorder_level.",
      "Compute total inventory value: sum(price * stock_qty) across every product.",
      "Use boolean masking to find every product where stock_qty < reorder_level — these need reordering.",
      "Use boolean masking to find every product priced above the average price.",
      "Apply a 12% blanket price increase to the whole price array and compute the new total inventory value, and the R and % difference from the original.",
      "Sanity-check your work: confirm the number of values in each array matches the number of rows read from the file.",
      "Print a clean summary report covering all of the above."
    ],
    deliverables: [
      "A script that reads the CSV, does all analysis with NumPy arrays (not manual loops over dicts), and prints a full report.",
      "A short written summary (3-5 sentences) stating: how many products need reordering, and what the 12% increase would mean in Rand terms.",
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt for a second opinion on your NumPy usage specifically — ask it whether you could have avoided any loops.",
    starterData: `import csv
import numpy as np

with open("data/p7_inventory.csv") as f:
    reader = csv.DictReader(f)
    rows = list(reader)

# TODO: build NumPy arrays for price, stock_qty, and reorder_level from rows
# TODO: compute total inventory value
# TODO: use boolean masking to find products needing reorder
# TODO: use boolean masking to find products priced above average
# TODO: apply a 12% price increase and compare totals
# TODO: print a summary report
`
  },
  {
    id: "p8",
    number: 8,
    unlockAfterWeek: 8,
    skillLevel: "Pandas Foundations — read_csv, inspect, select & filter",
    title: "First Dataset Exploration Report",
    tagline: "Load a real dataset for the first time and produce a proper first-look exploration report.",
    background: "A small coffee shop owner has an export of a month's orders and wants to understand it before doing anything else: what's actually in the file, what sells, and what a typical order looks like. Nobody has explored this data at all yet.",
    purpose: "This project proves you can run the professional 'first 5 minutes with any dataset' checklist and turn it into a clear exploration report — the essential first step of literally every real analysis you'll ever do.",
    skillsUsed: ["pd.read_csv", ".head()/.shape/.info()/.describe()", "Column & boolean-mask selection", ".loc[]", "Sorting"],
    datasetFiles: [{ path: "data/p8_orders.csv", label: "p8_orders.csv" }],
    datasetDescription: "32 coffee shop orders across 10 days: order_id, item, category, price, qty, order_date.",
    externalResources: [
      { label: "pandas official 10 minutes guide", url: "https://pandas.pydata.org/docs/user_guide/10min.html", description: "A fast official refresher covering everything used in this project." },
      { label: "Kaggle Datasets", url: "https://www.kaggle.com/datasets", description: "Browse for a similar small transactional dataset if you want more practice beyond the provided file." }
    ],
    tasks: [
      "Read the CSV and run .head(), .shape, .info(), and .describe() — your first-5-minutes checklist.",
      "Add a revenue column (price * qty).",
      "Find the single highest-revenue order using filtering or sorting.",
      "Filter to only Coffee category orders and compute their total revenue.",
      "Use .loc[] to select just the item and revenue columns for orders over R100.",
      "Sort the whole dataset by revenue, descending, and print the top 5 orders.",
      "Write a short exploration summary: what does a 'typical' order look like here, and what's the best-selling category by revenue?"
    ],
    deliverables: [
      "A script running the full first-look checklist plus all filtering/sorting tasks.",
      "Printed output for each task.",
      "A written exploration summary (3-5 sentences) aimed at someone who has never seen this data."
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt — ask whether your exploration missed anything a thorough first-look should have caught.",
    starterData: `import pandas as pd

df = pd.read_csv("data/p8_orders.csv")

# TODO: .head(), .shape, .info(), .describe()
# TODO: add a revenue column
# TODO: find the highest-revenue order
# TODO: filter to Coffee category, compute total revenue
# TODO: .loc[] to select item + revenue for orders over R100
# TODO: sort by revenue descending, print top 5
`
  },
  {
    id: "p9",
    number: 9,
    unlockAfterWeek: 9,
    skillLevel: "Pandas Data Cleaning — missing data, dtypes, duplicates, text",
    title: "Messy Customer Data Cleanup Challenge",
    tagline: "Take a genuinely messy customer signup export and turn it into a clean, trustworthy dataset.",
    background: "A company's customer signup data has been exported directly from their sign-up form with no cleaning at all: missing emails, missing ages, wildly inconsistent city name casing, and at least one customer who appears to have signed up twice. Marketing wants to use this data, but not until it's actually reliable.",
    purpose: "This project proves you can run a full, deliberate data-cleaning pipeline — the exact skillset that separates 'a dataset that loads' from 'a dataset you can trust for a real decision'.",
    skillsUsed: [".isna() / missing data handling", "dtype diagnosis & conversion", ".duplicated() / .drop_duplicates()", ".str cleaning", ".unique() / .value_counts() diagnostics"],
    datasetFiles: [{ path: "data/p9_customers_messy.csv", label: "p9_customers_messy.csv" }],
    datasetDescription: "34 customer signups with deliberately realistic messiness: several missing emails and ages, inconsistent city name casing/whitespace, and at least one duplicate signup.",
    externalResources: [
      { label: "pandas docs — working with missing data", url: "https://pandas.pydata.org/docs/user_guide/missing_data.html", description: "The official, more in-depth reference on NaN handling strategies." },
      { label: "Kaggle — search 'messy data'", url: "https://www.kaggle.com/datasets?search=messy", description: "Practice datasets specifically designed for cleaning exercises." }
    ],
    tasks: [
      "Inspect: run .info() and .isna().sum() to quantify exactly how much data is missing, per column.",
      "Diagnose city inconsistency: print .unique() on the city column before touching it, to see every messy variant.",
      "Clean the city column with .str methods so all variants of the same city collapse into one consistent value.",
      "Handle missing ages: fill with the column median (a sensible choice for age) rather than dropping those rows.",
      "Handle missing emails: since an email can't be reasonably guessed, fill with a clear placeholder like 'unknown@example.com' rather than leaving NaN, and separately report how many were affected.",
      "Find and remove the duplicate signup(s) — look past customer_id, since it's unique for every row by design.",
      "Verify your work: re-run .isna().sum() and .duplicated().sum() at the end and confirm both are now 0 (or explain why not)."
    ],
    deliverables: [
      "A script running a complete, verified cleaning pipeline.",
      "A before/after comparison showing the data quality issues found and fixed.",
      "A short data-quality report (4-6 sentences) summarizing exactly what was wrong and how you fixed each issue."
    ],
    submissionNote: "This is a great one to run through the AI feedback prompt below — ask specifically whether your fill strategy for missing ages/emails was reasonable, or whether dropping those rows would have been better here.",
    starterData: `import pandas as pd

df = pd.read_csv("data/p9_customers_messy.csv")

# TODO: .info() and .isna().sum() to quantify missingness
# TODO: print city.unique() to see the messy variants, then clean with .str
# TODO: fill missing ages with the median
# TODO: fill missing emails with a placeholder, and report how many were affected
# TODO: find and drop duplicate signups (look past customer_id)
# TODO: verify: re-check .isna().sum() and .duplicated().sum()
`
  },
  {
    id: "p10",
    number: 10,
    unlockAfterWeek: 10,
    skillLevel: "Pandas Aggregation — groupby, agg, pivot_table, value_counts",
    title: "Regional & Category Performance Report",
    tagline: "Summarize a larger sales dataset across two dimensions at once, and surface the story hidden in the totals.",
    background: "A retail chain operating across 4 regions wants their first real performance breakdown: which region sells the most, which product category drives that, and how performance looks when you cross both dimensions at once — not just one flat total.",
    purpose: "This project proves you can use groupby, multi-statistic agg(), and pivot_table together to answer genuinely multi-dimensional business questions — arguably the single most commonly requested type of analysis in a real analyst's job.",
    skillsUsed: ["groupby()", "agg() with multiple/per-column stats", "pivot_table()", "value_counts()", "Sorting summarized results"],
    datasetFiles: [{ path: "data/p10_regional_sales.csv", label: "p10_regional_sales.csv" }],
    datasetDescription: "84 transactions across 4 regions and 3 categories: transaction_id, region, category, product, revenue, qty, date.",
    externalResources: [
      { label: "pandas docs — group by: split-apply-combine", url: "https://pandas.pydata.org/docs/user_guide/groupby.html", description: "The official, in-depth reference on everything groupby can do." },
      { label: "Kaggle — Retail Sales Datasets", url: "https://www.kaggle.com/datasets?search=retail+sales", description: "Browse for a larger multi-region retail dataset once you're comfortable with this workflow." }
    ],
    tasks: [
      "Total revenue by region, sorted highest to lowest.",
      "Total revenue by category, sorted highest to lowest.",
      "Use .agg() to get sum, mean, and count of revenue per region in one call.",
      "Build a pivot table of region (rows) vs category (columns), showing total revenue in each cell, with fill_value=0 and margins=True for totals.",
      "Use value_counts() to find which single product appears most often across all transactions.",
      "Identify the single best-performing region+category combination from your pivot table, and the weakest.",
      "Print a clean, complete performance report covering all of the above."
    ],
    deliverables: [
      "A script producing all the aggregations and the pivot table.",
      "Printed output for every task.",
      "A written performance summary (5-7 sentences) identifying the standout region, category, and the single best combination, with a recommendation."
    ],
    submissionNote: "This is a strong one to run through the AI feedback prompt — ask whether your pivot table interpretation actually matches what the numbers show.",
    starterData: `import pandas as pd

df = pd.read_csv("data/p10_regional_sales.csv")

# TODO: total revenue by region, sorted descending
# TODO: total revenue by category, sorted descending
# TODO: agg() for sum/mean/count of revenue per region
# TODO: pivot_table region x category, values=revenue, aggfunc=sum, fill_value=0, margins=True
# TODO: value_counts() on product to find the most frequent
# TODO: identify best and weakest region+category combination
`
  },
  {
    id: "p11",
    number: 11,
    unlockAfterWeek: 11,
    skillLevel: "Merging & Visualization — merge(), matplotlib",
    title: "Multi-Table Retail Performance Report",
    tagline: "Merge two real datasets, clean the messy parts, and present a visual report with a written conclusion.",
    background: "A small retail chain with 3 stores wants their first real performance report. You've been given two separate CSV exports — one of individual sales transactions, one of store details — because that's how the data actually lives in their systems. Nobody has ever joined them together before.",
    purpose: "This project proves you can merge related tables, clean the messy parts along the way, and produce both a chart and a written summary — the exact workflow a junior data analyst is expected to deliver in their first month on the job.",
    skillsUsed: ["pd.read_csv & first-look inspection", "Cleaning: missing values, inconsistent text, duplicates", "pd.merge()", "groupby & pivot_table", "matplotlib visualization", "Written communication of findings"],
    datasetFiles: [
      { path: "data/p11_sales.csv", label: "p11_sales.csv" },
      { path: "data/p11_stores.csv", label: "p11_stores.csv" }
    ],
    datasetDescription: "p11_sales.csv: 41 transactions across 3 stores (deliberately includes a few missing prices, inconsistent category casing, and one duplicate row, to mirror real messy data). p11_stores.csv: store_id, store_name, city, opened_year.",
    externalResources: [
      { label: "Kaggle — Retail Sales Datasets", url: "https://www.kaggle.com/datasets?search=retail+sales", description: "Browse for a larger, real multi-table retail dataset once you're comfortable with this workflow." },
      { label: "Matplotlib pyplot tutorial", url: "https://matplotlib.org/stable/tutorials/pyplot.html", description: "Official reference for chart types and customization beyond bar/line." }
    ],
    tasks: [
      "Read both CSVs, and run .head(), .shape, .info() on each to understand what you're working with.",
      "Clean p11_sales.csv: fill missing price values with the category's mean price, standardize the category column's casing/whitespace with .str, and drop the exact duplicate row.",
      "Add a revenue column (price * qty).",
      "Merge the cleaned sales data with the store details on store_id (use how='left' and confirm the row count didn't change unexpectedly).",
      "Group by store_name to find total revenue per store, and separately pivot store vs category to see revenue broken down both ways.",
      "Make at least one bar chart (revenue by store) and one more chart of your choice (e.g. revenue by category).",
      "Write a findings summary: which store performed best, which category drives the most revenue, and one recommendation based on the data."
    ],
    deliverables: [
      "A script/notebook that loads, cleans, merges, analyzes and visualizes both datasets end-to-end.",
      "At least 2 labeled charts.",
      "A written findings summary (5-8 sentences) aimed at a non-technical store owner — this is your portfolio piece."
    ],
    submissionNote: "This is a great project to submit for outside review — see the submission panel below for how to share it and get real feedback, including the ready-made AI feedback prompt.",
    starterData: `import pandas as pd
import matplotlib.pyplot as plt

sales = pd.read_csv("data/p11_sales.csv")
stores = pd.read_csv("data/p11_stores.csv")

# TODO: inspect both with .head(), .shape, .info()
# TODO: clean sales — fill missing price with category mean, standardize category text, drop the duplicate row
# TODO: add a revenue column
# TODO: merge sales with stores on store_id
# TODO: groupby store_name, and a pivot_table of store vs category
# TODO: plot at least 2 charts
# TODO: print a written findings summary
`
  },
  {
    id: "p12",
    number: 12,
    unlockAfterWeek: 12,
    skillLevel: "Capstone — the full workflow, statistics, and reporting, all at once",
    title: "Capstone: End-to-End Retail Intelligence Report",
    tagline: "The biggest project of the course: three real files, a full cleaning-to-reporting pipeline, statistics, multiple charts, and a genuine written report.",
    background: "A 4-store retail chain wants a comprehensive first intelligence report covering three months of trading. You've been given three related files — transactions, store details, and a product catalog with cost prices — exactly as they'd exist in a real company's systems. This report will inform decisions about staffing, stock, and marketing spend, so it needs to be both correct and clearly communicated.",
    purpose: "This is the portfolio centerpiece of the entire course: it draws on every single skill from all twelve weeks — cleaning, merging three tables, aggregation, statistics, visualization, and professional written communication — in one comprehensive, realistic analysis.",
    skillsUsed: ["Full read/inspect/clean pipeline", "Merging 3 tables", "groupby & pivot_table", "Basic statistics (mean/median/std/correlation)", "Multiple chart types", "Structured written reporting"],
    datasetFiles: [
      { path: "data/p12_transactions.csv", label: "p12_transactions.csv" },
      { path: "data/p12_stores.csv", label: "p12_stores.csv" },
      { path: "data/p12_products.csv", label: "p12_products.csv" }
    ],
    datasetDescription: "p12_transactions.csv: 130 transactions across 4 stores and 3 months (includes a handful of missing prices — the actual price charged in that sale). p12_stores.csv: store_id, store_name, region, opened_year. p12_products.csv: product_id, product_name, category, list_price, cost — note the product catalog's list_price is deliberately a separate column from the transaction's actual price, so merging doesn't collide the two.",
    externalResources: [
      { label: "pandas official 10 minutes guide", url: "https://pandas.pydata.org/docs/user_guide/10min.html", description: "A fast official refresher covering the full pandas toolkit used in this capstone." },
      { label: "Kaggle Datasets", url: "https://www.kaggle.com/datasets", description: "Browse for a larger multi-table dataset if you want to extend this capstone further." },
      { label: "Matplotlib pyplot tutorial", url: "https://matplotlib.org/stable/tutorials/pyplot.html", description: "Reference for the chart types used in the final report." }
    ],
    tasks: [
      "Load and inspect all three files (.head, .shape, .info on each).",
      "Clean p12_transactions.csv: fill missing prices sensibly (consider filling by product, since price should be consistent per product) and verify with .isna().sum() afterward.",
      "Merge transactions with products (on product_id) and then with stores (on store_id) into one combined table.",
      "Add revenue (price * qty) and margin (price - cost) * qty columns.",
      "Build a region x month pivot table of total revenue (extract month from the date column first).",
      "Compute basic statistics: mean and median order value, and the correlation between product price and quantity sold.",
      "Produce at least 3 charts: revenue by store, revenue trend by month, and one chart of your own choice that supports your findings.",
      "Write a complete structured report: headline finding, key numbers with context, why it matters, and at least one concrete recommendation — aimed at a non-technical store owner."
    ],
    deliverables: [
      "A script/notebook running the complete pipeline: load, clean, merge (3 tables), aggregate, analyze statistically, and visualize.",
      "At least 3 labeled charts.",
      "A complete written report (8-12 sentences) following the 4-part structure from Week 12: headline, key numbers with context, why it matters, recommendation.",
    ],
    submissionNote: "This is THE project worth submitting for outside review and keeping in your portfolio — see the submission panel below for how to share it and get real feedback, including the ready-made AI feedback prompt.",
    starterData: `import pandas as pd
import matplotlib.pyplot as plt

transactions = pd.read_csv("data/p12_transactions.csv")
stores = pd.read_csv("data/p12_stores.csv")
products = pd.read_csv("data/p12_products.csv")

# TODO: inspect all three with .head(), .shape(), .info()
# TODO: clean transactions — handle missing prices (consider filling by product_id)
# TODO: merge transactions -> products -> stores into one combined table
# TODO: add revenue and margin columns
# TODO: extract month from date, build a region x month revenue pivot table
# TODO: compute mean/median order value and price-vs-qty correlation
# TODO: produce at least 3 charts
# TODO: write a full structured findings report
`
  }
];
