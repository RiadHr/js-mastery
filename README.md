Alright — engineer mode. I'm giving you a task the way I'd hand it to a junior on my team: a clear spec, acceptance criteria, and no code. You write it, I review it.

## Setup (2 minutes)

```bash
mkdir expense-tracker && cd expense-tracker
npm init -y
```

Create two files:
- `tracker.js` — where `createTracker()` lives
- `app.js` — where you use it (we'll wire up the CLI later; for now just call it directly to test)

At the top of `package.json`, add `"type": "module"` so you can use `import/export` — cleaner and it's what you'll use in real projects.

---

## Task: `createTracker()` — Milestone 1

Build a factory function `createTracker()` that returns an object with three methods. The catch — and the whole point — is that the list of expenses must be **private**, held in a closure backpack. No one outside should be able to reach in and touch the array directly.

### Spec

`createTracker()` returns an object with:

**`add(label, amount)`**
Adds an expense. Internally store each one as an object like `{ label, amount }`. Returns nothing (for now).

**`list()`**
Returns the array of all expenses. (Just return it — printing is `app.js`'s job, not the tracker's.)

**`total()`**
Returns the sum of all `amount` values as a number.

### Acceptance criteria

Your code must make this exact test in `app.js` produce the commented output:

```js
import { createTracker } from "./tracker.js";

const t = createTracker();

t.add("taxi", 500);
t.add("coffee", 150);
t.add("lunch", 800);

console.log(t.list());
// [
//   { label: 'taxi', amount: 500 },
//   { label: 'coffee', amount: 150 },
//   { label: 'lunch', amount: 800 }
// ]

console.log(t.total()); // 1450

// Isolation check — a second tracker must be completely independent:
const t2 = createTracker();
t2.add("book", 1200);
console.log(t2.total()); // 1200
console.log(t.total());  // still 1450 — t must be untouched
```

Run it with `node app.js`.

### Rules (these are the learning, not bureaucracy)

1. **The expenses array must be private.** It should live inside `createTracker`, captured by the methods' backpack — *not* as a property on the returned object. Test yourself: after your code works, try `console.log(t.expenses)` in `app.js`. If it prints `undefined`, you did it right. If it prints the array, your state is leaking and you need to fix it.
2. **Type every line yourself.** No copy-paste, no AI writing it.
3. **For `total()`** — you haven't formally done array methods yet, so a plain `for` loop is fine here. (We'll refactor it to `reduce` in Phase 2, on purpose.)

---

Three things I'm checking when you send it back:
- Is the array actually private (backpack), or did it leak onto the object?
- Do `t` and `t2` stay independent? (That's the isolation property you just proved you understand — now make it real.)
- Does `total()` return a **number**, not a string or `undefined`?

That's a pass. Milestone 1 complete. ✅

Let's verify against every acceptance criterion:

- `t.list()` → the three expenses ✅
- `t.total()` → `1450` ✅
- `t2.total()` → `1200` ✅
- `t.total()` → still `1450` — **`t` untouched by `t2`** ✅ ← this is the isolation property, proven live in your own code

Run one last check to confirm the privacy rule, then we move on:

```js
console.log(t.expenses); // should print: undefined
```

If that's `undefined`, your state is truly private — sealed in the backpack, unreachable from outside. That's the closure doing exactly what closures are for.

Take a second to appreciate what just happened: you built a factory function with **private, isolated, encapsulated state** using nothing but a closure. That's not a toy pattern — it's the same mechanism behind Express middleware, database connection modules, and rate limiters. You now understand it from the inside.

## Milestone 2 — Make it a real CLI

Right now you're calling the tracker from inside `app.js` with hardcoded values. Let's make it respond to **terminal commands** so it behaves like an actual tool:

```bash
node app.js add "taxi" 500
node app.js list
node app.js total
```

### The one new concept: `process.argv`

Node gives you everything typed on the command line as an array called `process.argv`. Add this line to `app.js` and run `node app.js add "taxi" 500` to see it:

```js
console.log(process.argv);
```

You'll get something like:

```js
[
  '/path/to/node',        // [0] the node executable
  '/path/to/app.js',      // [1] your script
  'add',                  // [2] ← the command
  'taxi',                 // [3] ← the label
  '500'                   // [4] ← the amount
]
```

The first two entries are always there and you ignore them. **Your actual arguments start at index 2.**

### Your task

In `app.js`:

1. Grab the arguments after the first two. `const args = process.argv.slice(2);` gives you `['add', 'taxi', '500']`.
2. Read the command: `const command = args[0];`
3. Branch on it (an `if/else if` chain or a `switch` — your choice):
   - `"add"` → read the label (`args[1]`) and amount (`args[2]`), call `t.add(...)`, print a confirmation
   - `"list"` → print `t.list()`
   - `"total"` → print `t.total()`
   - anything else → print a helpful "unknown command" message

### One trap to watch for ⚠️

Everything from `process.argv` is a **string**. So `args[2]` is `"500"`, the string, not the number `500`. Remember your diagnostic — `"500" + 3` gives `"5003"`, not `503`. If you pass the string straight into `add`, your totals will concatenate into garbage instead of summing.

So you'll need to **convert it to a number** before storing. `Number(args[2])` does that. Figure out where that conversion belongs.

### Don't worry about (yet)

Persistence — the data still vanishes when the program exits, since it's only in memory. Saving to a JSON file is Milestone 3. Keep focus: right now it's just `process.argv` → command routing → number conversion.

Write it, run all three commands, and paste `app.js` plus the terminal output. I'll review it like a PR again — I'll be watching specifically for how you handle that string-to-number conversion.


