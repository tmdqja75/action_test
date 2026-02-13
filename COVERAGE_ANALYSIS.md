# Test Coverage Analysis

## Current Coverage Summary

| Metric     | Covered | Total | Percentage |
|------------|---------|-------|------------|
| Statements | 41      | 214   | **19.15%** |
| Branches   | 16      | 129   | **12.40%** |
| Functions  | 12      | 46    | **26.08%** |
| Lines      | 38      | 182   | **20.87%** |

## Per-File Breakdown

| File             | Stmts  | Branch | Funcs  | Lines  | Status        |
|------------------|--------|--------|--------|--------|---------------|
| math.js          | 39.39% | 25.00% | 71.42% | 44.00% | Partial       |
| stringUtils.js   | 31.03% | 19.04% | 50.00% | 34.61% | Partial       |
| validator.js     | 25.71% | 14.28% | 33.33% | 34.61% | Partial       |
| arrayUtils.js    | 18.86% | 10.34% | 20.00% | 19.14% | Barely tested |
| cache.js         | 0%     | 0%     | 0%     | 0%     | **No tests**  |
| eventEmitter.js  | 0%     | 0%     | 0%     | 0%     | **No tests**  |

---

## Gap Analysis and Recommendations

### Priority 1: Modules With Zero Coverage

#### `cache.js` — 0% coverage
The `Cache` class has no tests at all. This is a stateful module with time-dependent behavior (TTL expiration), which makes it particularly important to test.

**Recommended tests:**
- `set()` / `get()` round-trip for basic key-value storage
- TTL expiration: verify that `get()` returns `undefined` after the TTL elapses
- `has()` returning `true` for live entries and `false` for expired or missing ones
- `delete()` removing a specific key
- `clear()` emptying the store
- `size()` and `keys()` after cleanup of expired entries
- Custom TTL per entry vs. default TTL

#### `eventEmitter.js` — 0% coverage
The `EventEmitter` class has no tests. Event-driven code is easy to get wrong, especially around `once` listeners and removal during iteration.

**Recommended tests:**
- `on()` registers a listener that fires on every `emit()`
- `once()` registers a listener that fires only once then is removed
- `emit()` returns `false` when no listeners exist
- `emit()` passes arguments through to listeners
- `off()` removes a specific listener
- `removeAllListeners()` with and without an event name
- `listenerCount()` accuracy
- TypeError thrown when registering a non-function listener

---

### Priority 2: Untested Functions in Partially-Covered Modules

#### `math.js` — missing `factorial()` and `fibonacci()`
- `factorial()` (lines 25–31): No tests at all. Should test `factorial(0)`, `factorial(1)`, `factorial(5)`, and the negative-input error.
- `fibonacci()` (lines 45–53): No tests at all. Should test `fibonacci(0)`, `fibonacci(1)`, `fibonacci(10)`, and the negative-input error.
- `divide()` error branch (line 19): Division by zero is not tested.
- `isPrime()` edge cases: `isPrime(0)`, `isPrime(1)`, `isPrime(2)`, `isPrime(-3)` are untested.

#### `stringUtils.js` — missing `truncate()`, `countWords()`, `slugify()`
- `truncate()` (lines 29–36): No tests. Should test truncation with default suffix, custom suffix, and strings shorter than `maxLength`.
- `countWords()` (lines 38–43): No tests. Should test normal sentences, empty strings, and strings with multiple spaces.
- `slugify()` (lines 45–52): No tests. Should test conversion of titles to URL-safe slugs including special character removal.
- Error branches: None of the TypeError throws for non-string inputs are tested in any function.
- Edge case: `capitalize("")` (empty string) is untested.

#### `validator.js` — missing `isStrongPassword()`, `isInRange()`, `isValidDate()`, `sanitizeHTML()`
- `isStrongPassword()` (lines 22–35): No tests. Should test valid passwords, and each individual failure reason (too short, missing uppercase, missing digit, etc.).
- `isInRange()` (lines 37–40): No tests. Should test in-range, out-of-range, boundary values, and NaN input.
- `isValidDate()` (lines 42–45): No tests. Should test valid date strings, invalid strings, and non-string inputs.
- `sanitizeHTML()` (lines 47–55): No tests. This is security-critical — must test encoding of `<`, `>`, `&`, `"`, and `'`.
- `isEmail()` / `isURL()`: Non-string inputs are not tested.

#### `arrayUtils.js` — missing `flatten()`, `groupBy()`, `zip()`, `partition()`
- `flatten()` (lines 20–30): No tests. Should test shallow and deep flattening, and `depth=0`.
- `groupBy()` (lines 36–48): No tests. Should test grouping objects by a key function.
- `zip()` (lines 50–57): No tests. Should test zipping arrays of equal and unequal lengths.
- `partition()` (lines 59–74): No tests. Should test splitting arrays by a predicate.
- Error branches: TypeError for non-array inputs and non-function callbacks are untested in all functions.
- `chunk()` with invalid size (`< 1`) is untested.

---

### Priority 3: Branch Coverage Gaps

Branch coverage is the weakest metric at **12.4%**. Most of the missed branches are:

1. **Error/validation branches** — Every module throws errors for invalid inputs (wrong types, out-of-range values). None of these paths are tested.
2. **Edge-case conditionals** — `isPrime(2)`, `factorial(0)`, `fibonacci(0)`, empty strings, empty arrays.
3. **Default parameter branches** — `truncate` with default suffix, `flatten` with default depth, `Cache` constructor with default TTL.

---

## Recommended Action Plan

| Priority | Area | Impact |
|----------|------|--------|
| 1 | Add test suites for `cache.js` and `eventEmitter.js` | +30% statement coverage |
| 2 | Test the 11 uncovered functions across the 4 partially-tested modules | +25% statement coverage |
| 3 | Add error-path and edge-case tests for all existing functions | +20% branch coverage |
| 4 | Add input validation tests (TypeError, RangeError throws) | Defensive robustness |
| 5 | Add `sanitizeHTML()` tests specifically | Security-critical path |
