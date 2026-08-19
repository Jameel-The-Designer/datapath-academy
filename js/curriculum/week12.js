/* DataPath Academy — Week 12: Capstone & What's Next */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 12,
  id: "w12",
  title: "Capstone & What's Next",
  theme: "Add core statistics, sharpen your workflow, and bring everything together in one final project.",
  days: [
    {
      id: "w12d1", day: 1, title: "Basic Statistics for Data Analysis",
      objective: "Understand and compute the core statistics behind every 'average' and 'typical value' claim.",
      lesson: [
        { h: "Mean vs median — and why they can disagree", p: "Mean (.mean()) is the sum divided by the count — sensitive to extreme values. Median (.median()) is the middle value when sorted — resistant to outliers. If one billionaire moves into a small town, the mean income skyrockets, but the median barely moves. Always ask which one is more meaningful for the question you're answering.", code: `import pandas as pd
incomes = pd.Series([30000, 32000, 35000, 31000, 2000000])
print(incomes.mean())    # skewed high by the outlier
print(incomes.median())  # far more representative` },
        { h: "Standard deviation — how spread out is the data?", p: ".std() measures how much values typically deviate from the mean. A small std means values cluster tightly around the mean; a large std means they're spread widely. Two datasets can have the exact same mean but very different std — and very different real-world implications." },
        { h: "Correlation — do two variables move together?", p: "df['col1'].corr(df['col2']) returns a value from -1 to 1: near +1 means they tend to increase together, near -1 means one tends to increase as the other decreases, near 0 means little linear relationship. Critically: correlation shows an association, never proves that one variable *causes* the other." },
        { h: "Quantiles and percentiles", p: ".quantile(0.25) gives the value below which 25% of the data falls (the same numbers .describe() already shows you as the 25%/50%/75% rows). These help answer questions like 'what price do the top 10% of transactions exceed?' — `.quantile(0.9)`." },
        { h: "Why this matters for DA", p: "Every time you report 'average order value' or claim two things are 'related', you're making a specific statistical claim — one that a stakeholder may act on. Understanding what these numbers actually mean (and their limits, like correlation vs causation) is what separates a credible analyst from someone just running functions." }
      ],
      languageTask: {
        title: "Mean vs median with an outlier",
        prompt: "Compute both the mean and median of a dataset with one extreme outlier, and see how differently they respond.",
        starter: `import pandas as pd
order_values = pd.Series([250, 300, 275, 310, 15000])
`,
        hint: ".mean() and .median() — compare the results.",
        solution: `import pandas as pd
order_values = pd.Series([250, 300, 275, 310, 15000])
print(f"Mean: {order_values.mean():.2f}")
print(f"Median: {order_values.median():.2f}")`
      },
      projectPrepTask: {
        title: "Correlation between two columns",
        prompt: "Check whether price and quantity sold are correlated, and print the result with a brief interpretation.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "price": [49.99, 129.50, 349.00, 899.00, 1899.00],
    "qty_sold": [40, 22, 15, 6, 2],
})
`,
        hint: "df['price'].corr(df['qty_sold'])",
        solution: `import pandas as pd
df = pd.DataFrame({
    "price": [49.99, 129.50, 349.00, 899.00, 1899.00],
    "qty_sold": [40, 22, 15, 6, 2],
})
correlation = df["price"].corr(df["qty_sold"])
print(f"Correlation: {correlation:.2f}")
print("A strongly negative correlation suggests higher-priced items sell in lower quantities.")`
      },
      quiz: [
        { type: "mcq", q: "Why can the mean be a misleading summary of 'typical' data?", options: ["The mean is never useful", "The mean is sensitive to extreme outliers, which can pull it far from what most values actually look like", "The mean only works on whole numbers", "The mean and median are always identical"], answer: 1, explain: "The median is often a more representative 'typical value' when a dataset has outliers, like income or home prices." },
        { type: "mcq", q: "A correlation of -0.9 between two columns means:", options: ["They have no relationship at all", "As one increases, the other tends to decrease strongly (a strong negative relationship)", "One variable causes the other to decrease", "The data contains an error"], answer: 1, explain: "Correlation measures association strength and direction — it never by itself proves causation." },
        { type: "mcq", q: "What does .std() measure?", options: ["The average value", "How spread out values typically are from the mean", "The most frequent value", "The total count of values"], answer: 1, explain: "A small standard deviation means values cluster tightly; a large one means they're spread widely." },
        { type: "mcq", q: "Why is it important to remember 'correlation is not causation'?", options: ["It isn't important — correlation always implies causation", "Two variables can be correlated due to coincidence or a third underlying factor, without one actually causing the other", "Correlation and causation mean exactly the same thing in statistics", "This principle only applies to time-series data"], answer: 1, explain: "Confusing correlation with causation is one of the most common — and consequential — analytical mistakes, in and out of data science." }
      ]
    },
    {
      id: "w12d2", day: 2, title: "The Full Analyst Workflow, Reviewed",
      objective: "See the entire course's toolkit as one coherent, repeatable workflow.",
      lesson: [
        { h: "The complete workflow", p: "1) Load — read_csv, or build from raw sources. 2) Inspect — head/shape/info/describe, check dtypes and missing data. 3) Clean — fix types, handle missing values, remove duplicates, standardize text. 4) Transform — add computed columns, filter to what's relevant. 5) Aggregate — groupby/pivot_table to summarize. 6) Merge — bring in related tables if needed. 7) Analyze — statistics, correlations, comparisons. 8) Visualize — charts that make the finding obvious. 9) Communicate — a written summary a non-technical reader can act on." },
        { h: "This isn't always linear", p: "In real work, you'll often loop back — cleaning reveals a data quality issue that changes your analysis plan, or a chart reveals something that sends you back to check the underlying data again. The workflow is a mental checklist, not a rigid one-way pipeline." },
        { h: "Common pitfalls across the whole pipeline", p: "Skipping the inspect step and assuming types are correct. Filling missing values without checking how much is actually missing. Merging without verifying row counts. Charting without labels. Reporting a mean without checking whether the median tells a different story. Every one of these has been covered this course specifically because they're the most common real-world mistakes." },
        { h: "Building your own checklist", p: "As you take on new real datasets beyond this course, it's worth keeping a personal checklist based on this workflow — the specific checks that have caught real bugs for you are worth writing down and reusing every single time." }
      ],
      languageTask: {
        title: "Trace the workflow on a fresh dataset",
        prompt: "Given a small raw dataset, run through inspect (shape, dtypes), clean (fix a bad dtype), and transform (add a computed column) in sequence.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": ["129.50", "349.00", "1899.00"],
    "qty": [2, 1, 1],
})
`,
        hint: "Check df.dtypes first, convert price with pd.to_numeric, then add a revenue column.",
        solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Mouse", "Keyboard", "Monitor"],
    "price": ["129.50", "349.00", "1899.00"],
    "qty": [2, 1, 1],
})
print(df.dtypes)
df["price"] = pd.to_numeric(df["price"])
df["revenue"] = df["price"] * df["qty"]
print(df)`
      },
      projectPrepTask: {
        title: "Write your own checklist",
        prompt: "As practice for real independent work, write (as printed strings) your personal top-5 checklist for approaching any new dataset, based on everything from this course.",
        starter: `checklist = [\n    # add 5 short checklist items\n]\n`,
        hint: "Think back through the course: inspect, types, missing data, duplicates, verify merges, label charts...",
        solution: `checklist = [
    "1. Run .head(), .shape, .info(), .describe() before anything else",
    "2. Check .dtypes — fix any column that should be numeric or a date but isn't",
    "3. Check .isna().sum() and decide deliberately how to handle any gaps",
    "4. Check .duplicated() (with subset= if there's an ID column) before analyzing",
    "5. After any merge, compare row counts to catch silent data loss",
]
for item in checklist:
    print(item)`
      },
      quiz: [
        { type: "mcq", q: "Is the analyst workflow (load, inspect, clean, transform, aggregate, merge, analyze, visualize, communicate) always strictly linear in real work?", options: ["Yes, always, with no exceptions", "No — you'll often loop back as earlier steps reveal issues that affect later ones", "It's only linear for small datasets", "The workflow doesn't apply to real work, only this course"], answer: 1, explain: "Treat it as a mental checklist to revisit, not a rigid one-directional pipeline." },
        { type: "mcq", q: "Which of these is NOT one of the common pitfalls covered throughout this course?", options: ["Skipping the inspection step and assuming types are correct", "Merging without checking row counts", "Writing too many comments explaining your reasoning", "Charting without axis labels"], answer: 2, explain: "Clear comments explaining non-obvious reasoning are good practice, not a pitfall — the other three are genuine common mistakes." }
      ]
    },
    {
      id: "w12d3", day: 3, title: "Writing Analysis Reports & Communicating Findings",
      objective: "Turn a technical analysis into a report a non-technical reader can actually use.",
      lesson: [
        { h: "Numbers alone don't drive decisions", p: "A stakeholder reading 'North region revenue: R47,332.10' has no idea if that's good, bad, expected, or alarming. A useful report always adds context: compared to what? Is this better or worse than last period? What should the reader actually do about it?" },
        { h: "The structure of a good findings summary", p: "1) State the headline finding in one sentence. 2) Give the key number(s) with context (compared to something meaningful). 3) Explain briefly why it matters. 4) Suggest a concrete next step or recommendation, if appropriate. This structure works whether you're writing two sentences or two pages." },
        { h: "Being honest about limitations", p: "A trustworthy analysis says what it does NOT show, too: small sample sizes, missing data that was dropped, assumptions made during cleaning. Overstating confidence in a finding is a fast way to lose a stakeholder's trust once reality doesn't match the claim." },
        { h: "Writing for your actual audience", p: "A report for a store owner should talk about revenue and customers, not dtypes and dataframes. Save the technical detail (your code, your methodology) for an appendix or a separate technical note — the main summary should be readable by someone who has never heard of pandas." }
      ],
      languageTask: {
        title: "Write a headline finding with context",
        prompt: "Given this month's and last month's revenue, write a one-sentence headline finding that includes the comparison, not just the raw number.",
        starter: `this_month = 47332.10\nlast_month = 39104.50\n`,
        hint: "Compute the percentage change and include it in the sentence.",
        solution: `this_month = 47332.10\nlast_month = 39104.50\npercent_change = (this_month - last_month) / last_month * 100\nprint(f"Revenue reached R{this_month:,.2f} this month, up {percent_change:.1f}% from R{last_month:,.2f} last month.")`
      },
      projectPrepTask: {
        title: "Write a full structured summary",
        prompt: "Using the 4-part structure from the lesson (headline, key number with context, why it matters, recommendation), write a short multi-line findings summary.",
        starter: `top_category = "Electronics"\ncategory_share = 62\nprevious_share = 51\n`,
        hint: "Print four separate lines, one for each part of the structure.",
        solution: `top_category = "Electronics"\ncategory_share = 62\nprevious_share = 51\n\nprint(f"HEADLINE: {top_category} now dominates overall sales.")\nprint(f"KEY NUMBER: {top_category} accounts for {category_share}% of revenue, up from {previous_share}% last quarter.")\nprint(f"WHY IT MATTERS: This concentration means the business is increasingly dependent on one category's performance.")\nprint(f"RECOMMENDATION: Consider whether marketing spend should diversify toward other categories to reduce this risk.")`
      },
      quiz: [
        { type: "mcq", q: "Why is a raw number like 'Revenue: R47,332.10' often not useful on its own in a report?", options: ["It's always useful exactly as-is", "Without context (compared to what? is this good or bad?), a reader can't act on it", "Numbers should never appear in reports", "It's too precise and should be rounded"], answer: 1, explain: "Context — comparison to a prior period, a target, or a benchmark — is what turns a number into an actionable insight." },
        { type: "mcq", q: "Why should a report for a non-technical stakeholder avoid terms like 'dtype' or 'DataFrame'?", options: ["Those terms are always wrong to use", "The report should be written for its actual audience, who likely doesn't know pandas terminology", "It's illegal to use technical terms in reports", "Non-technical readers can't understand any numbers at all"], answer: 1, explain: "Save the technical methodology for an appendix or separate note; lead with plain language for the main summary." },
        { type: "mcq", q: "What's a hallmark of a trustworthy analysis report?", options: ["Never mentioning any limitations, to appear more confident", "Being honest about limitations, like small sample sizes or dropped data", "Making the strongest possible claim regardless of the evidence", "Avoiding all specific numbers"], answer: 1, explain: "Acknowledging what the analysis does and doesn't show builds credibility and trust over time." }
      ]
    },
    {
      id: "w12d4", day: 4, title: "Debugging & Code Quality for Data Analysis",
      objective: "Debug pandas/NumPy code systematically, and write scripts that are easy to trust and revisit.",
      lesson: [
        { h: "Reading a traceback", p: "When Python raises an error, the traceback shows you exactly which line failed and what kind of error occurred — read it from the BOTTOM up: the last line names the error type and message; the lines above show the chain of calls that led there. Beginners often panic at the wall of text instead of reading that last line first." },
        { h: "The most common pandas/NumPy errors", p: "KeyError: a column name doesn't exist (often a typo, or wrong casing). ValueError during conversion: a column has unexpected non-numeric values. Empty result after a filter: the condition is stricter than intended, or a dtype mismatch means the comparison never matches anything." },
        { h: "Debugging strategy: shrink the problem", p: "When something's wrong, don't stare at the whole script — isolate: print df.dtypes, print df.shape after each step, check a filter's result count before continuing. Comment out later steps and re-run to find exactly where a result stops making sense." },
        { h: "Code quality habits worth keeping", p: "Descriptive variable names over single letters (except in short throwaway loops). Breaking a long chained operation into a few named steps when it gets hard to read in one line. A short comment explaining *why* a non-obvious cleaning decision was made (like why you filled with the category mean instead of dropping rows)." },
        { h: "Why this matters going forward", p: "Every skill in this final week is what separates 'a script that happened to work once' from work you can hand to a colleague, revisit in six months, or trust with a decision that actually matters. This is the real difference between a beginner and a working analyst." }
      ],
      languageTask: {
        title: "Debug a KeyError",
        prompt: "This code has a typo causing a KeyError. Find and fix it.",
        starter: `import pandas as pd
df = pd.DataFrame({"product": ["Mouse"], "price": [129.50]})
# BUG: this line has a typo in the column name
print(df["Price"])
`,
        hint: "Column names are case-sensitive — check df.columns to see the real name.",
        solution: `import pandas as pd
df = pd.DataFrame({"product": ["Mouse"], "price": [129.50]})
print(df["price"])`
      },
      projectPrepTask: {
        title: "Isolate a filtering bug",
        prompt: "This filter returns an empty result unexpectedly. Debug it by checking the actual dtype and unique values, then fix it.",
        starter: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery"], "price": [129.50, 49.99]})
# BUG: this filter returns nothing — why?
result = df[df["category"] == "electronics"]
print(result)
`,
        hint: "Print df['category'].unique() to see the actual values — casing matters for exact string comparison.",
        solution: `import pandas as pd
df = pd.DataFrame({"category": ["Electronics", "Stationery"], "price": [129.50, 49.99]})
print(df["category"].unique())  # reveals the actual casing: "Electronics", not "electronics"
result = df[df["category"] == "Electronics"]
print(result)`
      },
      quiz: [
        { type: "mcq", q: "When reading a Python traceback, where should you look first?", options: ["The very first line at the top", "The last line, which names the error type and message", "The middle of the traceback", "Tracebacks should be ignored entirely"], answer: 1, explain: "The bottom line tells you what actually went wrong; the lines above show how execution got there." },
        { type: "mcq", q: "An empty result after filtering a DataFrame is often caused by:", options: ["A pandas bug", "A stricter-than-intended condition, or a casing/dtype mismatch causing the comparison to never match", "Always a sign the DataFrame is corrupted", "Nothing — empty results are always correct"], answer: 1, explain: "Checking .unique() on the column you're filtering is a fast way to spot exactly this kind of mismatch." },
        { type: "mcq", q: "What's a good debugging strategy when a multi-step pandas script produces a wrong final result?", options: ["Rewrite the entire script from scratch immediately", "Shrink the problem: check intermediate results (dtypes, shape, filter counts) at each step to find exactly where it goes wrong", "Ignore the wrong result and hope it's fine", "Add random extra code until it works"], answer: 1, explain: "Isolating exactly which step introduces the problem is far faster than debugging the whole pipeline at once." }
      ]
    },
    {
      id: "w12d5", day: 5, title: "Week 12 Wrap-Up — Ready for the Capstone",
      objective: "Consolidate the entire course and prepare for the final capstone project.",
      lesson: [
        { h: "The whole course, in one page", p: "Weeks 1-3: core Python (variables, types, strings, control flow, loops, functions). Week 4: data structures (lists, dicts, tuples, sets, nesting). Week 5: files, CSV, and error handling. Weeks 6-7: NumPy (arrays, vectorized math, masking, aggregation). Weeks 8-10: pandas (DataFrames, cleaning, aggregation, reshaping). Week 11: merging and visualization. Week 12: statistics, workflow, communication, and debugging." },
        { h: "You've built something real", p: "Twelve real, portfolio-worthy projects, one per week, each exercising exactly the skills taught that week — building from a pure-Python receipts script all the way to a full pandas + matplotlib multi-table analysis with a written report. That progression is the actual, honest shape of learning to be a data analyst." },
        { h: "What comes after this course", p: "From here, the natural next steps — once this Python foundation is genuinely solid — are SQL (the query language behind most real company databases), deeper statistics, and eventually the tools of your choice for visualization/BI (Power BI, Tableau) or moving into other languages like R. All of that will be dramatically easier with this course's foundation already in place." },
        { h: "The capstone", p: "This week's project is the biggest of the course: a full end-to-end analysis combining multiple files, real cleaning challenges, merging, aggregation, visualization, basic statistics, and a genuine written report — everything you've built, all at once. Treat it as your portfolio centerpiece." }
      ],
      languageTask: {
        title: "A full mini end-to-end review",
        prompt: "In one script, load a small dataset, clean a column, compute a derived value, group and summarize, and print a one-sentence finding — touching every phase of the workflow at a small scale.",
        starter: `import pandas as pd
df = pd.DataFrame({
    "category": [" Electronics", "Stationery", "electronics"],
    "price": [349.00, 49.99, 129.50],
    "qty": [1, 5, 2],
})
`,
        hint: "Clean category with .str, add revenue, groupby category, sum revenue, then print a finding.",
        solution: `import pandas as pd
df = pd.DataFrame({
    "category": [" Electronics", "Stationery", "electronics"],
    "price": [349.00, 49.99, 129.50],
    "qty": [1, 5, 2],
})
df["category"] = df["category"].str.strip().str.title()
df["revenue"] = df["price"] * df["qty"]
by_category = df.groupby("category")["revenue"].sum().sort_values(ascending=False)
print(by_category)
print(f"Top category: {by_category.index[0]}, generating R{by_category.iloc[0]:.2f}")`
      },
      projectPrepTask: {
        title: "Set your intention for the capstone",
        prompt: "As a final preparation step, write out (as a printed checklist) the phases of the workflow you intend to work through methodically in the capstone project.",
        starter: `phases = [\n    # list the workflow phases you'll follow\n]\n`,
        hint: "Refer back to Day 2's full workflow list.",
        solution: `phases = [
    "1. Load all files and inspect each one",
    "2. Clean: fix types, handle missing values, remove duplicates, standardize text",
    "3. Merge the related tables",
    "4. Aggregate with groupby/pivot_table",
    "5. Compute relevant statistics",
    "6. Visualize the key findings",
    "7. Write a clear, honest, structured summary",
]
for phase in phases:
    print(phase)`
      },
      quiz: [
        { type: "mcq", q: "What makes this course's twelve weekly projects, together, valuable as a portfolio?", options: ["They're all identical, showing consistency", "They show real progression — from basic Python through to a full multi-table pandas analysis with visualization and reporting — exactly how a working analyst's skills actually build", "Portfolio value doesn't matter for a beginner", "Only the final capstone project matters; the others should be discarded"], answer: 1, explain: "A progression of projects that shows genuine skill-building is often more compelling than one isolated flashy project." },
        { type: "mcq", q: "According to this course, what are reasonable next steps after finishing this Python-for-DA foundation?", options: ["Nothing further is needed — the journey is complete", "SQL, deeper statistics, and visualization/BI tools or other languages, all made easier by this foundation", "Starting over from Week 1 is the only valid next step", "Abandoning Python entirely is recommended"], answer: 1, explain: "This course's core Python + NumPy + pandas foundation transfers directly and makes every one of those next steps easier." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[12] = "p12";
