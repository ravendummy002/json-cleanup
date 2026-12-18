# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ravendummy002/json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ravendummy002/json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A single Node.js 22 program (standard library only, no dependencies) that
reads a JSON array of objects from stdin, keeps the first record seen for
each `id`, sorts the survivors by ascending numeric id, and writes the
resulting JSON array to stdout with every field of each surviving record
preserved untouched.

- First record wins: later duplicates, even with different data, are dropped.
- Numeric sort: negative ids order numerically (`-5` before `-1` before `0`),
  and the comparator stays exact at the safe-integer extremes.
- Empty array in, empty array out.
- O(n log n) overall: one linear deduplication pass plus one sort.

## Run

Requires Node.js 22 or newer (runs TypeScript natively via type stripping).

```sh
echo '[{"id":2,"v":"first"},{"id":1,"v":"a"},{"id":2,"v":"second"}]' | node main.ts
# [{"id":1,"v":"a"},{"id":2,"v":"first"}]
```

## Bounty

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).
