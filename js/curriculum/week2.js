/* DataPath Academy — Week 2: Making Decisions (Control Flow) */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 2,
  id: "w2",
  title: "Making Decisions",
  theme: "Branch your program's behaviour based on conditions — the first real 'thinking' your code will do.",
  days: [
    {
      id: "w2d1", day: 1, title: "if / elif / else",
      objective: "Make your program take different paths depending on a condition.",
      lesson: [
        { h: "The basic if statement", p: "An if statement runs a block of code only when its condition is True. The block is defined by indentation — 4 spaces is the standard convention, and it's not optional decoration, it's how Python knows what's inside the block.", code: `spend = 750\nif spend >= 500:\n    print("You qualify for free shipping")` },
        { h: "Adding else and elif", p: "else runs when the if condition is False. elif ('else if') lets you check additional conditions in order — Python checks each one top to bottom and runs the first one that matches, then skips the rest.", code: `if spend >= 1000:\n    tier = "Gold"\nelif spend >= 500:\n    tier = "Silver"\nelse:\n    tier = "Bronze"` },
        { h: "Order matters", p: "Conditions are checked top to bottom, and only the FIRST matching branch runs. If you checked `spend >= 500` before `spend >= 1000`, a spend of 1500 would incorrectly land in the Silver branch, because Python never even looks at the Gold check. Always order from most specific / most restrictive to least." },
        { h: "Indentation is not optional", p: "Unlike many languages that use curly braces `{ }`, Python uses whitespace itself to define blocks. Mixing tabs and spaces, or getting indentation levels inconsistent, causes an IndentationError. Most editors (and this site's code runner) default to 4 spaces — stick with that consistently." },
        { h: "Where this shows up in DA", p: "Categorizing values into tiers ('High/Medium/Low' spend, 'Pass/Fail' scores, 'In Stock/Low Stock/Out of Stock') is one of the most common things an analyst's code does — and later, pandas will let you apply this exact if/elif/else logic across an entire column at once." }
      ],
      languageTask: {
        title: "Grade the discount tier",
        prompt: "Given spend, set tier to 'Gold' if spend >= 1000, 'Silver' if >= 500, otherwise 'Bronze'.",
        starter: `spend = 750\n`,
        hint: "Check the highest tier first with if, then elif for the next, then else.",
        solution: `spend = 750\nif spend >= 1000:\n    tier = "Gold"\nelif spend >= 500:\n    tier = "Silver"\nelse:\n    tier = "Bronze"\nprint(tier)`
      },
      projectPrepTask: {
        title: "Flag suspicious orders",
        prompt: "Given qty and price, set status to 'Review' if qty > 50 or price > 5000, otherwise 'OK'.",
        starter: `qty = 80\nprice = 120\n`,
        hint: "Combine both checks in one if with 'or'.",
        solution: `qty = 80\nprice = 120\nif qty > 50 or price > 5000:\n    status = "Review"\nelse:\n    status = "OK"\nprint(status)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")`, answer: "odd", explain: "7 % 2 is 1, not 0, so the else branch runs." },
        { type: "mcq", q: "What does Python use to define a code block instead of curly braces?", options: ["Semicolons", "Indentation", "Parentheses", "Nothing — blocks aren't a thing"], answer: 1, explain: "Consistent indentation (usually 4 spaces) is how Python knows what's inside a block." },
        { type: "mcq", q: "elif is short for:", options: ["else if", "end if", "element if", "exit if"], answer: 0, explain: "elif lets you chain additional conditions after the first if." },
        { type: "predict", q: "What does this print? (order of checks matters!)", code: `spend = 1500\nif spend >= 500:\n    tier = "Silver"\nelif spend >= 1000:\n    tier = "Gold"\nelse:\n    tier = "Bronze"\nprint(tier)`, answer: "Silver", explain: "Even though spend qualifies for Gold, the Silver check comes first and matches, so Python never even evaluates the Gold condition. Order matters." }
      ]
    },
    {
      id: "w2d2", day: 2, title: "Comparison & Boolean Logic Deep Dive",
      objective: "Combine multiple conditions confidently and avoid the most common logic bugs.",
      lesson: [
        { h: "All six comparison operators", p: "== (equal), != (not equal), > < >= <= (ordering). A very common beginner slip is writing `=` (assignment) when you meant `==` (comparison) — Python will actually raise a SyntaxError if you try this inside an if condition, which is a helpful safety net.", code: `age = 24\nprint(age == 24)   # True\nprint(age != 24)   # False` },
        { h: "and, or, not", p: "`and` requires both sides True. `or` requires at least one side True. `not` flips a boolean. These combine to express real-world rules: `is_member and total > 200` (a members-only discount above a spend threshold)." },
        { h: "Operator precedence with booleans", p: "`not` binds tighter than `and`, which binds tighter than `or`. `a or b and not c` is evaluated as `a or (b and (not c))`. Rather than memorizing this, use parentheses to make your intent explicit — it costs nothing and prevents an entire class of bugs." },
        { h: "Chained comparisons", p: "Python allows a neat shortcut: `18 <= age < 65` checks both bounds in one readable expression, equivalent to `age >= 18 and age < 65`. This is more concise and, once you're used to it, easier to read at a glance than the `and` version." },
        { h: "Common mistake: comparing to True/False directly", p: "Writing `if is_active == True:` works, but `if is_active:` is the idiomatic, preferred style — since is_active is already a boolean, comparing it to True is redundant. Save explicit `== True` comparisons for when the value might not actually be a boolean." }
      ],
      languageTask: {
        title: "Membership discount eligibility",
        prompt: "A customer gets a discount if they are a member AND their total spend is over 200, OR if their total spend is over 1000 regardless of membership. Compute is_eligible.",
        starter: `is_member = True\ntotal_spend = 250\n`,
        hint: "is_eligible = (is_member and total_spend > 200) or total_spend > 1000",
        solution: `is_member = True\ntotal_spend = 250\nis_eligible = (is_member and total_spend > 200) or total_spend > 1000\nprint(is_eligible)`
      },
      projectPrepTask: {
        title: "Age range check with a chained comparison",
        prompt: "Given age, use a chained comparison to check if it falls in the working-age range 18 up to (not including) 65.",
        starter: `age = 42\n`,
        hint: "18 <= age < 65",
        solution: `age = 42\nis_working_age = 18 <= age < 65\nprint(is_working_age)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `print(18 <= 17 < 65)`, answer: "False", explain: "18 <= 17 is already False, so the whole chained comparison is False regardless of the second part." },
        { type: "mcq", q: "In Python, mistakenly writing `if x = 5:` (single =) instead of `if x == 5:` will:", options: ["Silently always be True", "Silently always be False", "Raise a SyntaxError immediately", "Assign 5 to x and then run the block"], answer: 2, explain: "Python explicitly forbids assignment inside a condition, catching this common typo at parse time rather than letting it fail silently." },
        { type: "mcq", q: "Which is considered more idiomatic (preferred) Python style?", options: ["if is_active == True:", "if is_active:", "if is_active is True:", "They're all equally preferred"], answer: 1, explain: "Since is_active is already a boolean, comparing it to True adds nothing — just use the value directly in the condition." },
        { type: "predict", q: "What does this print?", code: `a = True\nb = False\nc = True\nprint(a or b and c)`, answer: "True", explain: "`and` binds tighter than `or`, so this is a or (b and c) = True or (False and True) = True or False = True." }
      ]
    },
    {
      id: "w2d3", day: 3, title: "Nested Conditions & Truthiness",
      objective: "Structure multi-level decisions clearly, and understand what Python treats as True or False.",
      lesson: [
        { h: "Nesting if statements", p: "You can put an if statement inside another if statement to check a second condition only when the first one is already True. Each level of nesting adds one more indentation level.", code: `if in_stock:\n    if price < 100:\n        label = "Budget pick"\n    else:\n        label = "In stock"\nelse:\n    label = "Unavailable"` },
        { h: "When to flatten instead of nest", p: "Deeply nested conditions (3+ levels) get hard to read fast. Often you can flatten them by combining conditions with `and`, or by using `elif`. As a rule of thumb: if you're nesting more than two levels deep, stop and ask whether the logic can be simplified." },
        { h: "Truthiness recap and expansion", p: "Any value can be used directly as a condition. Falsy values: 0, 0.0, \"\" (empty string), [] (empty list), {} (empty dict), None, and False itself. Everything else — including negative numbers and the string \"0\" — is truthy. This lets you write `if my_list:` instead of the more verbose `if len(my_list) > 0:`." },
        { h: "None — Python's 'nothing' value", p: "None represents the deliberate absence of a value — different from 0 or an empty string. It commonly shows up as a function's default return value, or to represent 'this data point is missing' before you've decided how to handle it (a topic you'll revisit heavily with pandas)." },
        { h: "Why this matters for DA", p: "Real-world business rules are rarely a single flat condition — 'if the customer is a member AND has spent enough THIS YEAR, but only if their account isn't flagged' is a nested, multi-part rule. Being able to translate a messy real rule into clean, correctly-ordered Python conditions is a core analyst skill." }
      ],
      languageTask: {
        title: "Nested stock & price labeling",
        prompt: "Given in_stock and price, set label to 'Budget pick' if in stock and under 100, 'In stock' if in stock but 100 or more, or 'Unavailable' if not in stock.",
        starter: `in_stock = True\nprice = 45\n`,
        hint: "Nest an if/else for price inside the in_stock check.",
        solution: `in_stock = True\nprice = 45\nif in_stock:\n    if price < 100:\n        label = "Budget pick"\n    else:\n        label = "In stock"\nelse:\n    label = "Unavailable"\nprint(label)`
      },
      projectPrepTask: {
        title: "Truthiness check on a list",
        prompt: "Given a list of flagged_orders, print 'Review needed' if the list is non-empty, otherwise 'All clear' — using the list directly as the condition (no len()).",
        starter: `flagged_orders = ["order_88", "order_92"]\n`,
        hint: "if flagged_orders: ...",
        solution: `flagged_orders = ["order_88", "order_92"]\nif flagged_orders:\n    print("Review needed")\nelse:\n    print("All clear")`
      },
      quiz: [
        { type: "mcq", q: "Which of these is considered falsy in Python?", options: ["\"0\" (the string containing zero)", "[] (an empty list)", "-1", "\"False\" (the string)"], answer: 1, explain: "An empty list, empty string, 0, 0.0, None, and False are the main falsy values. The string \"0\" and \"False\" are both non-empty strings, so they're actually truthy." },
        { type: "mcq", q: "What does None represent?", options: ["The number zero", "An empty string", "The deliberate absence of a value", "A syntax error"], answer: 2, explain: "None is Python's explicit way to represent 'no value here' — distinct from 0, False, or an empty string." },
        { type: "predict", q: "What does this print?", code: `items = []\nif items:\n    print("has items")\nelse:\n    print("empty")`, answer: "empty", explain: "An empty list is falsy, so the else branch runs." },
        { type: "mcq", q: "What's a good rule of thumb about nested if statements?", options: ["Nest as deeply as needed, depth has no downside", "If you're nesting more than ~2 levels deep, consider flattening with `and` or `elif`", "Nested ifs are forbidden in Python", "Only nest inside for loops, never inside if"], answer: 1, explain: "Deep nesting quickly becomes hard to read — flattening the logic (where possible) keeps code maintainable." }
      ]
    },
    {
      id: "w2d4", day: 4, title: "Combining Conditions — Real Business Rules",
      objective: "Translate a messy, real-world rule into correct, readable Python conditions.",
      lesson: [
        { h: "Reading a rule like an analyst", p: "Real business rules arrive as prose, not code: 'Give a 10% discount to members, or to anyone spending over R2000, but never on already-discounted items.' Your job is to identify each condition, decide how they combine (and/or), and watch for exceptions (the 'but never' part usually becomes a `not` or an early exit)." },
        { h: "Building it up step by step", p: "Don't try to write the whole condition in one shot. Build a variable for each piece, then combine: `is_eligible_member = is_member`, `is_eligible_spend = total > 2000`, `qualifies = (is_eligible_member or is_eligible_spend) and not already_discounted`. This is slower to type but dramatically easier to debug when something's wrong.", code: `qualifies = (is_member or total > 2000) and not already_discounted` },
        { h: "Guard clauses — exiting early", p: "Inside a function (which you'll meet properly next week), it's often cleaner to handle disqualifying conditions first and exit immediately, rather than nesting the 'good' case deep inside several ifs. This pattern is called a guard clause, and it's widely used in professional code for exactly this kind of eligibility logic." },
        { h: "Testing your own logic", p: "Once you've written a condition, don't just trust it — plug in 2-3 concrete example values by hand and check the result matches what you expect, including edge cases (what happens right at a boundary, like total_spend exactly equal to 2000?). This habit catches more bugs than almost anything else at this stage." }
      ],
      languageTask: {
        title: "Translate a real discount rule",
        prompt: "Rule: give a discount if the customer is a member OR total spend is over 2000, but never if the order is already discounted. Compute qualifies_for_discount.",
        starter: `is_member = False\ntotal_spend = 2500\nalready_discounted = False\n`,
        hint: "qualifies = (is_member or total_spend > 2000) and not already_discounted",
        solution: `is_member = False\ntotal_spend = 2500\nalready_discounted = False\nqualifies_for_discount = (is_member or total_spend > 2000) and not already_discounted\nprint(qualifies_for_discount)`
      },
      projectPrepTask: {
        title: "Test your logic against edge cases",
        prompt: "Using the same rule as above, test it against a boundary case: total_spend exactly 2000 (not over). Print whether it still qualifies.",
        starter: `is_member = False\ntotal_spend = 2000\nalready_discounted = False\n`,
        hint: "Since the rule says 'over 2000', exactly 2000 should NOT qualify on spend alone.",
        solution: `is_member = False\ntotal_spend = 2000\nalready_discounted = False\nqualifies_for_discount = (is_member or total_spend > 2000) and not already_discounted\nprint(qualifies_for_discount)  # False — 2000 is not "over" 2000`
      },
      quiz: [
        { type: "mcq", q: "In the rule 'discount if member OR spend > 2000, but never if already discounted', the 'but never' part becomes:", options: ["An additional `or` condition", "An additional `and not` condition", "It should be ignored", "A separate elif branch"], answer: 1, explain: "Disqualifying exceptions are combined with `and not condition` onto the overall eligibility check." },
        { type: "mcq", q: "A 'guard clause' refers to:", options: ["A security feature in Python", "Handling disqualifying conditions first and exiting early, instead of deeply nesting the success case", "A type of loop", "A comment that warns other developers"], answer: 1, explain: "Guard clauses keep code flatter and more readable by dealing with edge cases up front." },
        { type: "predict", q: "What does this print?", code: `is_member = False\ntotal_spend = 2000\nqualifies = is_member or total_spend > 2000\nprint(qualifies)`, answer: "False", explain: "2000 is not strictly greater than 2000, and is_member is False, so neither condition is met." },
        { type: "mcq", q: "Why is it good practice to test your own boolean logic against edge cases (like an exact boundary value)?", options: ["It isn't necessary if the code runs without errors", "Boundary values (like exactly equal to a threshold) are where off-by-one logic bugs most often hide", "Python automatically tests edge cases for you", "Edge cases only matter for loops, not conditions"], answer: 1, explain: "Bugs involving > vs >=, or < vs <=, are extremely common and often only reveal themselves exactly at the boundary." }
      ]
    },
    {
      id: "w2d5", day: 5, title: "Week 2 Wrap-Up — A Small Decision Engine",
      objective: "Combine everything from this week into one multi-rule decision script.",
      lesson: [
        { h: "Week 2 recap", p: "if/elif/else branches your code; and/or/not combine conditions; nesting handles multi-level decisions (but flatten when you can); truthiness lets you use values directly as conditions; and real business rules translate into Python by breaking them into named pieces and testing edge cases." },
        { h: "From single decisions to a decision engine", p: "A 'decision engine' is just several related if/elif/else rules applied to the same piece of data to produce a final classification — exactly what you're about to build. This pattern scales directly: next week, you'll apply this same logic across many records at once with loops, instead of just one." }
      ],
      languageTask: {
        title: "Shipping cost decision engine",
        prompt: "Given order_total and is_member, compute shipping_cost: free (0) if order_total >= 500, R50 if is_member (regardless of total, as long as under 500), otherwise R99.",
        starter: `order_total = 320\nis_member = True\n`,
        hint: "Check the free-shipping threshold first (highest priority), then membership, then the default.",
        solution: `order_total = 320\nis_member = True\nif order_total >= 500:\n    shipping_cost = 0\nelif is_member:\n    shipping_cost = 50\nelse:\n    shipping_cost = 99\nprint(shipping_cost)`
      },
      projectPrepTask: {
        title: "Combine tier + shipping into one report line",
        prompt: "Reusing Week 1's f-string skills and this week's tier/shipping logic, print one line: 'Silver tier — Shipping: R50'.",
        starter: `order_total = 320\nis_member = True\n\n# compute tier (Gold >=1000, Silver >=500, else Bronze)\n# compute shipping_cost using the rule from the language task\n# print a combined report line\n`,
        hint: "Compute tier and shipping_cost first with separate if/elif/else blocks, then combine them into one f-string.",
        solution: `order_total = 320\nis_member = True\n\nif order_total >= 1000:\n    tier = "Gold"\nelif order_total >= 500:\n    tier = "Silver"\nelse:\n    tier = "Bronze"\n\nif order_total >= 500:\n    shipping_cost = 0\nelif is_member:\n    shipping_cost = 50\nelse:\n    shipping_cost = 99\n\nprint(f"{tier} tier — Shipping: R{shipping_cost}")`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `order_total = 600\nis_member = False\nif order_total >= 500:\n    shipping_cost = 0\nelif is_member:\n    shipping_cost = 50\nelse:\n    shipping_cost = 99\nprint(shipping_cost)`, answer: "0", explain: "600 meets the free-shipping threshold, so the first branch runs and the rest are skipped entirely." },
        { type: "mcq", q: "Why does a 'decision engine' built from if/elif/else become more powerful once you learn loops?", options: ["It doesn't — loops are unrelated to decisions", "You can apply the exact same decision logic to every record in a whole dataset, not just one value", "Loops replace the need for if/elif/else entirely", "Decision engines only work inside loops"], answer: 1, explain: "The real power comes from reusing one correct set of rules across many rows of data — exactly what next week's loops unlock." },
        { type: "mcq", q: "When several elif conditions could technically all be true for the same input, which one runs?", options: ["All of them run", "Only the last matching one", "Only the first matching one, top to bottom", "Python picks randomly"], answer: 2, explain: "Python checks top to bottom and stops at the first True condition — this is exactly why condition order matters." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[2] = "p2";
