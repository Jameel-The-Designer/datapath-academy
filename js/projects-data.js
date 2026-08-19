/* DataPath Academy — Weekly Projects */
window.DPA = window.DPA || {};

DPA.PROJECTS = [
  {
    id: "p1",
    number: 1,
    unlockAfterWeek: 2,
    skillLevel: "Pure Python — no libraries yet",
    title: "Sales Receipt Analyzer",
    tagline: "Turn a stack of raw receipts into real answers, using nothing but lists, dicts, loops and functions.",
    background: "A small stationery shop keeps every sale as a simple record: product, price, and quantity. Nobody has ever summarized this data — the owner just has a pile of receipts and a gut feeling about what sells. You've been asked to write a script that actually answers their questions.",
    purpose: "This project proves you can model real records with dictionaries, process a whole dataset with loops, and package your logic into functions — the exact foundation every later project (and every real pandas DataFrame) builds on top of.",
    skillsUsed: ["Variables & f-strings", "Lists & dictionaries", "for loops", "Functions", "if/elif/else"],
    datasetFiles: [],
    datasetDescription: "20 receipts from one week of trading (product, price, qty, category, date), provided directly as a Python list of dicts in your starter code below — no CSV yet, that's Week 3.",
    externalResources: [
      { label: "Kaggle — Sample Sales Data", url: "https://www.kaggle.com/datasets/kyanyoga/sample-sales-data", description: "A larger real-world sales dataset if you want to challenge yourself beyond the provided mock data." },
      { label: "Python csv module docs", url: "https://docs.python.org/3/library/csv.html", description: "Official reference for reading CSV files once you're working locally with real files (you'll formally learn this in Week 3)." }
    ],
    tasks: [
      "Load the 20 receipts (provided as a Python list of dicts in the starter code — you don't need the csv module yet, that's Week 3).",
      "Write a function total_for_receipt(receipt) that returns price × qty for one receipt.",
      "Compute the grand total revenue across all 20 receipts.",
      "Find which single product generated the most total revenue.",
      "Count how many receipts belong to each category using a plain dictionary (no pandas).",
      "Flag any receipt where qty >= 5 as a 'bulk order' and print those separately.",
      "Print a clean, formatted summary report of everything above."
    ],
    deliverables: [
      "A single Python script (or notebook) that runs top-to-bottom without errors.",
      "A printed summary report covering: grand total, top product, category counts, and bulk orders.",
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
]`
  },
  {
    id: "p2",
    number: 2,
    unlockAfterWeek: 4,
    skillLevel: "NumPy — arrays, vectorized math, masking",
    title: "Store Inventory & Pricing Analyzer",
    tagline: "Load a real CSV of inventory data and answer numeric questions fast, using NumPy instead of hand-written loops.",
    background: "A small electronics reseller has an inventory export with prices, stock counts, and reorder thresholds for 25 products. They want to know: what's overpriced, what's about to run out, and what a 12% blanket price increase would do to total inventory value.",
    purpose: "This project proves you can move numeric work out of slow, hand-written loops and into fast, vectorized NumPy arrays — including boolean masking, which is the exact pattern pandas filtering is built on in Week 5.",
    skillsUsed: ["csv.DictReader (Week 3)", "Type conversion", "NumPy arrays", "Vectorized math & broadcasting", "Boolean masking", "Aggregations (sum/mean/max)"],
    datasetFiles: [{ path: "data/p2_inventory.csv", label: "p2_inventory.csv" }],
    datasetDescription: "25 products with columns: product_id, name, category, price, stock_qty, reorder_level.",
    externalResources: [
      { label: "Kaggle — Retail Store Inventory dataset", url: "https://www.kaggle.com/datasets", description: "Search 'retail inventory' on Kaggle for larger real inventory datasets to practice on beyond the provided CSV." },
      { label: "NumPy official quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html", description: "The official reference for anything array-related that comes up while you build this." }
    ],
    tasks: [
      "Read data/p2_inventory.csv with csv.DictReader, then build separate NumPy arrays for price, stock_qty, and reorder_level (converting each field to the right type as you go).",
      "Compute total inventory value: sum(price * stock_qty) across every product.",
      "Use boolean masking to find every product where stock_qty < reorder_level — these need reordering.",
      "Use boolean masking to find every product priced above the average price.",
      "Apply a 12% blanket price increase to the whole price array and compute the new total inventory value, and the R and % difference from the original.",
      "Print a clean summary report covering all of the above."
    ],
    deliverables: [
      "A script that reads the CSV, does all analysis with NumPy arrays (not manual loops over dicts), and prints a full report.",
      "A short written summary (3-5 sentences) stating: how many products need reordering, and what the 12% increase would mean in Rand terms.",
    ],
    submissionNote: "Self-review with the checklist below, then optionally use the AI feedback prompt for a second opinion on your NumPy usage specifically — ask it whether you could have avoided any loops.",
    starterData: `import csv
import numpy as np

with open("data/p2_inventory.csv") as f:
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
    id: "p3",
    number: 3,
    unlockAfterWeek: 6,
    skillLevel: "Full pandas + matplotlib — the flagship project",
    title: "Retail Performance Report",
    tagline: "Merge two real datasets, clean the messy parts, summarize performance by store and category, and present a visual report with a written conclusion.",
    background: "A small retail chain with 3 stores wants their first real performance report. You've been given two separate CSV exports — one of individual sales transactions, one of store details — because that's how the data actually lives in their systems. Nobody has ever joined them together before.",
    purpose: "This is the flagship project: it uses everything from all six weeks. You'll read and clean real (messy, on purpose) data, merge two tables, group and pivot to find patterns, and produce both a chart and a written summary — the exact workflow a junior data analyst is expected to deliver in their first month on the job.",
    skillsUsed: ["pd.read_csv & first-look inspection", "Cleaning: missing values, inconsistent text, duplicates", "Filtering & selecting", "groupby & pivot_table", "merge", "matplotlib visualization", "Written communication of findings"],
    datasetFiles: [
      { path: "data/p3_sales.csv", label: "p3_sales.csv" },
      { path: "data/p3_stores.csv", label: "p3_stores.csv" }
    ],
    datasetDescription: "p3_sales.csv: 41 transactions across 3 stores (deliberately includes a few missing prices, inconsistent category casing, and one duplicate row, to mirror real messy data). p3_stores.csv: store_id, store_name, city, opened_year.",
    externalResources: [
      { label: "Kaggle — Retail Sales Datasets", url: "https://www.kaggle.com/datasets?search=retail+sales", description: "Browse for a larger, real multi-table retail dataset once you're comfortable with this workflow." },
      { label: "UCI Machine Learning Repository", url: "https://archive.ics.uci.edu/", description: "A long-standing source of free real-world datasets across many domains, useful once you want data beyond retail." },
      { label: "pandas official 10 minutes guide", url: "https://pandas.pydata.org/docs/user_guide/10min.html", description: "A fast official refresher covering everything used in this project." },
      { label: "Matplotlib pyplot tutorial", url: "https://matplotlib.org/stable/tutorials/pyplot.html", description: "Official reference for chart types and customization beyond bar/line." }
    ],
    tasks: [
      "Read both CSVs with pd.read_csv, and run .head(), .shape, .info() on each to understand what you're working with.",
      "Clean p3_sales.csv: fill missing price values with the category's mean price, standardize the category column's casing/whitespace with .str, and drop the exact duplicate row.",
      "Add a revenue column (price * qty).",
      "Merge the cleaned sales data with the store details on store_id (use how='left' and confirm the row count didn't change unexpectedly).",
      "Group by store_name to find total revenue per store, and separately pivot store vs category to see revenue broken down both ways.",
      "Make at least one bar chart (revenue by store) and one more chart of your choice (e.g. revenue by category, or a trend if you bucket by date).",
      "Write a findings summary: which store performed best, which category drives the most revenue, and one recommendation based on the data."
    ],
    deliverables: [
      "A script/notebook that loads, cleans, merges, analyzes and visualizes both datasets end-to-end.",
      "At least 2 labeled charts.",
      "A written findings summary (5-8 sentences) aimed at a non-technical store owner — this is your portfolio piece."
    ],
    submissionNote: "This is the project worth submitting for outside review — see the submission panel below for how to share it and get real feedback, including the ready-made AI feedback prompt.",
    starterData: `import pandas as pd

sales = pd.read_csv("data/p3_sales.csv")
stores = pd.read_csv("data/p3_stores.csv")

# TODO: inspect both with .head(), .shape, .info()
# TODO: clean sales — fill missing price with category mean, standardize category text, drop the duplicate row
# TODO: add a revenue column
# TODO: merge sales with stores on store_id
# TODO: groupby store_name, and a pivot_table of store vs category
# TODO: plot at least 2 charts
# TODO: print a written findings summary
`
  }
];
