# tsheet

[![make.fun](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/miuoas47-gif/tsheet/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/miuoas47-gif/tsheet/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201)

Tiny spreadsheet evaluator for make.fun's "Build a tiny spreadsheet, 1 December 2026" bounty ($150 USDC). One Node program reads `/input/<id>/workbook.txt`, evaluates every formula cell, and writes `/output/<id>/values.txt`. Deterministic: two runs write identical bytes.

## Run

`node main.ts`
