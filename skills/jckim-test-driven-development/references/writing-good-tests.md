# Writing good tests

Read this when writing or changing tests, adding mocks, or adding test helpers.

Two rules govern everything here:

1. Every test names the break it catches.
2. Every test exercises the real thing.

A test written first and watched failing against real code already satisfies both.

## 1. Name the break

Before writing the test body, answer: **what product change would make this test fail, and is that change a bug or a decision?** A test earns its place by catching a wrong branch, a missing side effect, a wrong argument, a boundary case, or a broken contract.

**Derive expected values by hand.** Use literals and hand-checked fixtures; a table of inputs with literal expected outputs is the preferred shape. An expected value computed by the code under test, or by its helpers, passes no matter what the code does.

```js
// Bad: the same builder computes both sides
const expected = buildSearchQuery({ tag: 'urgent' });
assert.equal(buildSearchQuery({ tag: 'urgent' }), expected);

// Good: hand-derived literal
assert.equal(buildSearchQuery({ tag: 'urgent' }), 'tag:"urgent"');
```

**No change detectors.** If only intentional decisions can fail a test (a constant's value, exact message wording, private structure), it fires on redesign and sleeps through bugs. Test the behaviour that depends on the decision: not `MAX_RETRIES === 5` but "a failing call is retried 5 times and a 6th attempt never happens".

**Behaviour, not text.** A test that greps a script, config, or document for an exact line proves only that the source is the source. Run the artifact on controlled input and check its output, side effects, or exit code.

**Your code, not the framework.** Test the contract at your code's boundary: the route you register, the query you emit, the payload you produce. Constructors, getters, constants, and plain forwarding earn tests only when they validate, normalise, default, derive, or cause side effects; otherwise check the first visible result that depends on them.

### Check before writing the body

- Cannot name a product change that would fail it: redesign the test around an observable behaviour.
- Only "the source text changed" would fail it: run the artifact and check its effects.
- Only intentional decisions would fail it: it is a change detector; test the behaviour that depends on the decision.
- The expected value reuses the code's logic or helpers: replace it with a literal.

## 2. Exercise the real thing

**A mock earns no assertions.** Asserting that a mock was rendered or called passes when the mock exists and says nothing about your code. Assert the real component's behaviour, or remove the assertion.

**Mock at the right level.** Learn every side effect of the real method before replacing it. Mock only the slow or external part (network, clock, process spawn) and keep real whatever the test depends on. When unsure, run the test against the real implementation first and see what actually needs to happen.

**Make doubles specific.** When arguments, call counts, or order are part of the contract, assert them. Give each branch (success, error, malformed input) its own fixture so the wrong branch cannot satisfy the test.

**Mirror real data completely.** A mocked response has every field the real one has, not only the fields this test reads. Partial mocks pass while integration breaks.

**Product code carries product methods only.** Cleanup or reset methods that only tests call live in test utilities, never on the product class.

**Prefer real components over complex mocks.** When mock setup outgrows the test, switch to a test with real components.

## Tests ship with the code

The cycle (failing test, minimal code, refactor) is what "done" means. Ship the tests the behaviour needs and only those; a test written only to satisfy process costs maintenance forever.

## Mutation check

Before finishing, mutate the product code in your head. At least one test should fail for each realistic mutation:

- wrong constant or argument (off by one at a limit),
- wrong branch,
- missing state change or side effect,
- empty or default return,
- missing handling of zero, empty, null, or malformed input.

A mutation nothing catches marks an unprotected behaviour or a test that checks nothing.

## Warning signs

- Setup and assertion share the same object, so they are always equal.
- The test can fail only by crashing.
- The test fails on every intentional change and never on accidental breakage.
- Expected values are hidden behind loops, builders, or helpers.
- The test greps source text.
- An assertion checks a mock's test id, or fails only if you remove the mock.
- A method is called only from test files.
- Mock setup is more than half the test, or you cannot say why the mock is needed.
