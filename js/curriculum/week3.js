/* DataPath Academy — Week 3: Loops & Functions */
window.DPA = window.DPA || {};
window.DPA.CURRICULUM = window.DPA.CURRICULUM || [];

DPA.CURRICULUM.push({
  week: 3,
  id: "w3",
  title: "Loops & Functions",
  theme: "Repeat work automatically, and package logic into reusable, testable functions.",
  days: [
    {
      id: "w3d1", day: 1, title: "for Loops & range()",
      objective: "Automate repetition — the pattern behind almost every script you'll ever write as an analyst.",
      lesson: [
        { h: "The for loop pattern", p: "`for item in sequence:` runs its indented block once per item, with `item` taking on each value in turn. This single pattern — visit every element, one at a time — is the foundation of processing any dataset, from 5 values to 5 million rows.", code: `prices = [199.99, 49.50, 899.00]\nfor p in prices:\n    print(p)` },
        { h: "range() for counted loops", p: "`for i in range(5):` loops 5 times, with i taking values 0, 1, 2, 3, 4 — without needing an actual list. `range(1, 11)` goes from 1 up to (not including) 11. `range(0, 10, 2)` steps by 2: 0, 2, 4, 6, 8." },
        { h: "Accumulator pattern", p: "The single most common loop pattern in data work: start a variable at a 'zero' value before the loop (0 for sums, [] for collecting items, an empty dict for counts), then update it inside the loop. This is how you'll compute totals, build lists of results, and tally category counts.", code: `total = 0\nfor p in prices:\n    total += p  # total = total + p\nprint(total)` },
        { h: "Looping with both index and value", p: "`enumerate(sequence)` gives you both the position and the value together, which is handy when you need to know 'which item number' you're on: `for i, p in enumerate(prices): print(i, p)`." },
        { h: "Why this matters for DA", p: "Every 'process each row', 'sum this column', or 'find all values matching X' task starts life as a for loop over some sequence. Later, pandas will let you do these same operations without writing an explicit loop — but understanding what's happening underneath makes you far better at debugging when something goes wrong." }
      ],
      languageTask: {
        title: "Sum the first N numbers",
        prompt: "Use a for loop with range to sum the numbers 1 through 10 (inclusive).",
        starter: `total = 0\n# loop from 1 to 10 and add to total\n`,
        hint: "range(1, 11) — remember range's upper bound is exclusive.",
        solution: `total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)`
      },
      projectPrepTask: {
        title: "Total a list of prices",
        prompt: "Loop over a list of prices with a for loop, building a running total using the accumulator pattern.",
        starter: `prices = [199.99, 49.50, 899.00, 12.75]\ntotal = 0\n`,
        hint: "for p in prices: total += p",
        solution: `prices = [199.99, 49.50, 899.00, 12.75]\ntotal = 0\nfor p in prices:\n    total += p\nprint(total)`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `total = 0\nfor i in range(3):\n    total += i\nprint(total)`, answer: "3", explain: "range(3) gives 0, 1, 2. Their sum is 3." },
        { type: "mcq", q: "range(1, 11) produces which sequence?", options: ["1 through 11, inclusive", "1 through 10, inclusive (11 is excluded)", "0 through 11", "1, 11 only"], answer: 1, explain: "range's stop value is always exclusive — it goes up to but not including that number." },
        { type: "predict", q: "What does this print?", code: `names = ["Ada", "Grace"]\nfor i, name in enumerate(names):\n    print(i, name)`, answer: "0 Ada\n1 Grace", explain: "enumerate() pairs each item with its position, starting at 0." },
        { type: "mcq", q: "The 'accumulator pattern' refers to:", options: ["A special Python keyword", "Starting a variable at a zero-equivalent value before a loop, then updating it each iteration", "A way to make loops run faster", "Only applicable to numeric sums, never lists or dicts"], answer: 1, explain: "The same pattern — init before the loop, update inside it — works for sums, built lists, counts, and more." }
      ]
    },
    {
      id: "w3d2", day: 2, title: "while Loops, break & continue",
      objective: "Repeat code until a condition changes, and control a loop's flow precisely.",
      lesson: [
        { h: "The while loop", p: "A while loop repeats as long as its condition stays True — used when you don't know in advance how many times you'll need to loop (unlike a for loop over a fixed sequence).", code: `count = 0\nwhile count < 5:\n    print(count)\n    count += 1` },
        { h: "The infinite loop trap", p: "If nothing inside the loop ever makes the condition False, the loop runs forever, freezing your program. Every while loop needs something that moves it toward its exit condition — almost always by updating the variable being checked." },
        { h: "break — exit immediately", p: "`break` stops the loop instantly, skipping any remaining iterations, useful for 'stop as soon as you find what you're looking for' patterns rather than checking every remaining item unnecessarily." },
        { h: "continue — skip to the next iteration", p: "`continue` skips the rest of the current iteration's code and jumps straight to the next one, without exiting the loop entirely — useful for 'skip this item and move on' logic, like ignoring invalid rows while still processing the rest." },
        { h: "for vs while — which to reach for", p: "Use a for loop whenever you're iterating over a known, existing collection (a list, a range, a dataset). Use a while loop when you're waiting for some condition to become true and don't know the exact number of iterations in advance (like 'keep asking the user for input until they enter something valid')." }
      ],
      languageTask: {
        title: "Find the first value over a threshold",
        prompt: "Loop over the values list and break as soon as you find one greater than 100, printing it.",
        starter: `values = [12, 45, 30, 150, 88, 200]\n`,
        hint: "for v in values: if v > 100: print(v); break",
        solution: `values = [12, 45, 30, 150, 88, 200]\nfor v in values:\n    if v > 100:\n        print(v)\n        break`
      },
      projectPrepTask: {
        title: "Skip invalid entries with continue",
        prompt: "Loop over stock_counts, using continue to skip any negative values (bad data), and sum only the valid ones.",
        starter: `stock_counts = [12, -5, 30, 8, -1, 20]\ntotal = 0\n`,
        hint: "if s < 0: continue — this skips straight to the next iteration.",
        solution: `stock_counts = [12, -5, 30, 8, -1, 20]\ntotal = 0\nfor s in stock_counts:\n    if s < 0:\n        continue\n    total += s\nprint(total)`
      },
      quiz: [
        { type: "mcq", q: "What's the primary risk of a while loop whose condition never becomes False?", options: ["SyntaxError", "It runs forever (an infinite loop), freezing your program", "Python auto-stops after 1000 iterations", "Nothing — it's fine"], answer: 1, explain: "Always make sure something inside the loop moves the condition toward False, or use break to guarantee an exit." },
        { type: "mcq", q: "What's the difference between break and continue?", options: ["They're identical", "break exits the loop entirely; continue skips only the rest of the current iteration", "continue exits the loop entirely; break skips only the current iteration", "Both only work inside while loops"], answer: 1, explain: "break stops the loop immediately; continue jumps to the next iteration but keeps looping." },
        { type: "predict", q: "What does this print?", code: `total = 0\nfor v in [1, 2, 3, 4, 5]:\n    if v == 3:\n        continue\n    total += v\nprint(total)`, answer: "12", explain: "Every value is added except 3 (1+2+4+5 = 12), because continue skips the addition just for that one iteration." },
        { type: "mcq", q: "When should you prefer a while loop over a for loop?", options: ["Always — while loops are strictly better", "When you're iterating a known, fixed collection", "When you don't know in advance how many iterations you'll need, and are waiting for a condition to change", "Never — while loops are deprecated"], answer: 2, explain: "for loops shine over known sequences; while loops shine when the number of repetitions depends on a condition that changes at runtime." }
      ]
    },
    {
      id: "w3d3", day: 3, title: "Functions — def, Parameters & Return",
      objective: "Package logic into reusable, named, testable pieces.",
      lesson: [
        { h: "Why functions exist", p: "Without functions, any logic you need more than once gets copy-pasted everywhere it's used — and every future fix has to be repeated in every copy. A function lets you write the logic once, give it a name, and call it as many times as you need. This is one of the highest-leverage habits you can build as a programmer." },
        { h: "def, parameters, and return", p: "`def` starts a function definition. Parameters are the named inputs it accepts. `return` sends a value back to wherever the function was called — critically different from print(), which only displays something and gives nothing back to use further.", code: `def apply_discount(price, percent):\n    return price - (price * percent / 100)\n\nresult = apply_discount(200, 10)\nprint(result)` },
        { h: "Functions with no return", p: "If a function has no return statement (or a bare `return` with no value), calling it gives you back `None`. This is a common source of confusion: `x = apply_discount(200, 10)` gives you a usable number, but if you forgot the return line inside the function, x would just be None." },
        { h: "Multiple parameters and default values", p: "Functions can take several parameters, and any parameter can have a default value used when the caller doesn't supply one: `def apply_discount(price, percent=10):` lets you call `apply_discount(200)` and get a 10% discount automatically, or `apply_discount(200, 25)` to override it." },
        { h: "Scope — variables inside vs outside a function", p: "A variable created inside a function only exists inside that function (this is called local scope) — it disappears once the function finishes and can't be accessed from outside. This is a deliberate safety feature: functions can't accidentally clobber variables elsewhere in your script." }
      ],
      languageTask: {
        title: "Write a discount function",
        prompt: "Write apply_discount(price, percent) that returns the discounted price, then call it twice with different arguments.",
        starter: `def apply_discount(price, percent):\n    # return the discounted price\n    pass\n`,
        hint: "return price - (price * percent / 100)",
        solution: `def apply_discount(price, percent):\n    return price - (price * percent / 100)\n\nprint(apply_discount(200, 10))\nprint(apply_discount(50, 25))`
      },
      projectPrepTask: {
        title: "A function with a default parameter",
        prompt: "Write apply_discount(price, percent=10) with a default of 10%, then call it once with no percent argument and once overriding it to 25.",
        starter: `def apply_discount(price, percent=10):\n    pass\n`,
        hint: "Calling apply_discount(200) should use percent=10 automatically.",
        solution: `def apply_discount(price, percent=10):\n    return price - (price * percent / 100)\n\nprint(apply_discount(200))\nprint(apply_discount(200, 25))`
      },
      quiz: [
        { type: "mcq", q: "What's the key difference between return and print() inside a function?", options: ["No difference", "return sends a value back to be used elsewhere; print() only displays text and gives nothing back", "print() is faster", "return only works inside loops"], answer: 1, explain: "You can do further work with a returned value; a printed value just appears in the console and is lost otherwise." },
        { type: "predict", q: "What does this print?", code: `def add(a, b):\n    return a + b\nprint(add(3, 4) + 1)`, answer: "8", explain: "add(3,4) returns 7, and 7 + 1 is 8." },
        { type: "mcq", q: "What happens if a function has no return statement, and you try to use its result?", options: ["SyntaxError", "The result is None", "The result is 0", "Python auto-detects the last computed value as the return value"], answer: 1, explain: "A function without an explicit return implicitly returns None — a very common source of confusing bugs." },
        { type: "mcq", q: "A variable created inside a function (and not returned) is:", options: ["Accessible everywhere in your script", "Only accessible inside that function (local scope) — it disappears when the function ends", "Automatically saved to a file", "Shared between all functions"], answer: 1, explain: "This is called local scope, and it's a deliberate safety feature that prevents functions from silently interfering with each other's variables." }
      ]
    },
    {
      id: "w3d4", day: 4, title: "Combining Loops & Functions",
      objective: "Apply a function repeatedly across a collection — the pattern behind almost every real analysis script.",
      lesson: [
        { h: "The real power move: functions inside loops", p: "The combination of 'a function that does one thing correctly' plus 'a loop that applies it to every item' is how nearly all real data processing works. Write and test the function once on a single example, then trust it inside the loop.", code: `def apply_discount(price, percent):\n    return price - (price * percent / 100)\n\nprices = [100, 250, 75]\ndiscounted = []\nfor p in prices:\n    discounted.append(apply_discount(p, 10))\nprint(discounted)` },
        { h: "Building a new list from a loop", p: "The pattern above — start with an empty list, then `.append()` a computed result inside the loop — is extremely common. It's called 'building up a result list', and it's worth recognizing on sight, since you'll write it constantly." },
        { h: "Functions calling other functions", p: "Functions can call other functions, which is how complex logic gets built from simple, well-tested pieces. A `format_row()` function might call a `calculate_total()` function internally — each one focused on doing exactly one thing well." },
        { h: "Debugging tip: test the function alone first", p: "When something goes wrong inside a loop that calls a function, isolate the problem: call the function directly with one specific input outside the loop and check the result by hand. It's far easier to debug one function call than to debug a whole loop at once." }
      ],
      languageTask: {
        title: "Apply a function across a list",
        prompt: "Write a function celsius_to_fahrenheit(c) that converts Celsius to Fahrenheit (F = C * 9/5 + 32), then apply it to every value in a list, building a new list of results.",
        starter: `def celsius_to_fahrenheit(c):\n    pass\n\ntemps_c = [0, 20, 37, 100]\n`,
        hint: "Build an empty list, loop over temps_c, and .append() the converted value each time.",
        solution: `def celsius_to_fahrenheit(c):\n    return c * 9 / 5 + 32\n\ntemps_c = [0, 20, 37, 100]\ntemps_f = []\nfor c in temps_c:\n    temps_f.append(celsius_to_fahrenheit(c))\nprint(temps_f)`
      },
      projectPrepTask: {
        title: "A row-formatter function used in a loop",
        prompt: "Write format_row(product, price, qty) returning a formatted string, then loop over three products calling it for each.",
        starter: `def format_row(product, price, qty):\n    pass\n\nproducts = [("Mouse", 129.50, 2), ("Keyboard", 349.00, 1), ("Monitor", 1899.00, 1)]\n`,
        hint: "Each tuple in products can be unpacked directly in the loop: for name, price, qty in products:",
        solution: `def format_row(product, price, qty):\n    return f"{qty}x {product} = R{price*qty:.2f}"\n\nproducts = [("Mouse", 129.50, 2), ("Keyboard", 349.00, 1), ("Monitor", 1899.00, 1)]\nfor name, price, qty in products:\n    print(format_row(name, price, qty))`
      },
      quiz: [
        { type: "predict", q: "What does this print?", code: `def double(x):\n    return x * 2\n\nresults = []\nfor n in [1, 2, 3]:\n    results.append(double(n))\nprint(results)`, answer: "[2, 4, 6]", explain: "double() is applied to each element, and each result is appended to the growing results list." },
        { type: "mcq", q: "What's a good debugging strategy when a function misbehaves inside a loop?", options: ["Add more print statements to the loop only", "Rewrite the whole script from scratch", "Test the function directly with one specific input outside the loop first", "Ignore it and hope it self-corrects"], answer: 2, explain: "Isolating the function call makes it far easier to pinpoint whether the bug is in the function itself or in how the loop uses it." },
        { type: "mcq", q: "The pattern of starting with an empty list, then .append()-ing a computed value inside a loop, is used to:", options: ["Delete items from a list", "Build up a new list of results, one per input item", "Sort a list", "Convert a list to a dictionary"], answer: 1, explain: "This 'build up a result list' pattern is one of the most common things you'll write as a data analyst." }
      ]
    },
    {
      id: "w3d5", day: 5, title: "Week 3 Wrap-Up — A Batch Processor",
      objective: "Combine loops and functions into a small but complete batch-processing script.",
      lesson: [
        { h: "Week 3 recap", p: "for loops iterate known sequences; while loops repeat until a condition changes; break/continue give you fine control over a loop's flow; functions package logic into reusable, testable pieces with parameters and return values; and combining a well-tested function with a loop is how you apply logic across many pieces of data at once." },
        { h: "What's coming next", p: "Next week you'll go deeper on the data structures themselves — lists, dictionaries, tuples, and sets — which, combined with this week's loops and functions, gives you everything you need to model and process a real dataset by hand, before pandas makes it dramatically easier." }
      ],
      languageTask: {
        title: "Batch interest calculator",
        prompt: "Write a function simple_interest(principal, rate, years) returning principal * rate/100 * years, then apply it across a list of (principal, rate, years) tuples, printing each result.",
        starter: `def simple_interest(principal, rate, years):\n    pass\n\naccounts = [(1000, 5, 2), (2500, 3, 4), (500, 7, 1)]\n`,
        hint: "Unpack each tuple in the loop: for principal, rate, years in accounts:",
        solution: `def simple_interest(principal, rate, years):\n    return principal * rate / 100 * years\n\naccounts = [(1000, 5, 2), (2500, 3, 4), (500, 7, 1)]\nfor principal, rate, years in accounts:\n    interest = simple_interest(principal, rate, years)\n    print(f"Principal R{principal}: interest earned R{interest:.2f}")`
      },
      projectPrepTask: {
        title: "Preview this week's project",
        prompt: "This week's project applies a growth calculation across several accounts, just like the language task above, but adds a running grand total. Compute and print the grand total of interest across all accounts.",
        starter: `def simple_interest(principal, rate, years):\n    return principal * rate / 100 * years\n\naccounts = [(1000, 5, 2), (2500, 3, 4), (500, 7, 1)]\ngrand_total = 0\n`,
        hint: "Add each account's interest to grand_total inside the loop.",
        solution: `def simple_interest(principal, rate, years):\n    return principal * rate / 100 * years\n\naccounts = [(1000, 5, 2), (2500, 3, 4), (500, 7, 1)]\ngrand_total = 0\nfor principal, rate, years in accounts:\n    grand_total += simple_interest(principal, rate, years)\nprint(f"Total interest across all accounts: R{grand_total:.2f}")`
      },
      quiz: [
        { type: "mcq", q: "Which combination of tools lets you apply the same correct logic to every item in a collection?", options: ["if/elif/else alone", "A function combined with a loop that calls it for each item", "print() statements alone", "Variables without any function or loop"], answer: 1, explain: "This is the central pattern of Week 3, and one of the most important patterns in all of programming." },
        { type: "predict", q: "What does this print?", code: `def square(x):\n    return x * x\n\ntotal = 0\nfor n in range(1, 4):\n    total += square(n)\nprint(total)`, answer: "14", explain: "square(1)+square(2)+square(3) = 1+4+9 = 14." },
        { type: "mcq", q: "Why write and test a function on its own before trusting it inside a loop?", options: ["It's not necessary — loops always work correctly", "It's far easier to verify correctness on one example than to debug a whole loop's worth of output at once", "Functions run faster when tested first", "Python requires functions to be tested before use"], answer: 1, explain: "Isolating logic into a small, independently-verifiable function is one of the best habits for writing correct code." }
      ]
    }
  ]
});

DPA.PROJECT_UNLOCKS = DPA.PROJECT_UNLOCKS || {};
DPA.PROJECT_UNLOCKS[3] = "p3";
