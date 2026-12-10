# Root cause tracing

Bugs often show up deep in the call stack: a property read on `undefined`, a file written to the wrong folder, a query with the wrong value. The instinct is to fix where the error appears. That treats the symptom.

**Trace backward through the call chain until you find where the value first went wrong, then fix there.**

## When

- The error happens deep in execution, not at the entry point.
- The stack trace shows a long chain.
- It is unclear where the bad value came from.
- You need to find which test or input triggers the problem.

## The process

### 1. Observe the symptom

```
Error: git init failed: already a git repository (packages/core)
    at initWorkspace (src/workspace.js:12)
```

### 2. Find the immediate cause

Which line throws, and which value is wrong there?

```js
await exec('git', ['init'], { cwd: projectDir }); // ran inside the source tree
```

### 3. Ask what passed that value in

```
initWorkspace(projectDir)
  ← Session.create(projectDir)
  ← Project.create(name, context.tempDir)
  ← a test, at module load time
```

### 4. Look at the actual value

Print it instead of assuming it. `JSON.stringify` shows empty strings, hidden whitespace, and types:

```js
console.error(JSON.stringify({ projectDir, cwd: process.cwd() })); // {"projectDir":"","cwd":"/repo/packages/core"}
```

`projectDir` is `""`. An empty `cwd` means "the current directory", which is the source tree.

### 5. Find the original trigger

Where did the empty string come from? The test read `context.tempDir` at module load, before the `beforeEach` that fills it ran. The test setup is the source; `initWorkspace` only shows the symptom.

**Fix at the source:** make `tempDir` throw when read before setup. A guard in `initWorkspace` that skips empty paths would make the workspace silently not exist.

## When manual tracing gets stuck

Add instrumentation just before the failing operation and run once:

```js
console.error('DEBUG git init', { dir: projectDir, cwd: process.cwd(), stack: new Error().stack });
```

- Use `console.error` in tests; loggers may be silenced.
- Log before the dangerous operation, not after it fails.
- Include the inputs, the working directory, relevant environment values.
- `new Error().stack` shows the whole call chain.

Remove the instrumentation before the fix is committed.

## Finding which test causes pollution

If a side effect appears during the test run but you don't know which test causes it, run the test files one at a time (or bisect the list) and check for the side effect after each. The first file that produces it is the polluter.

## After the source is fixed

Consider whether one extra check at a boundary would make the same class of bug impossible or at least loud (for example, the parser rejecting an unknown product with a clear error). That is defence in depth, added **after** the source fix, never instead of it. A check that silently skips or defaults is not defence; it hides the next bug.

## Key rule

Found the immediate cause? Ask "where did this value come from?" and go up one level. Repeat until the answer is "here, and this is wrong". Fix there. Never fix only where the error appears.
