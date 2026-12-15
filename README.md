# One Spreadsheet Formula That Saves an Hour

[![make.fun](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/vansouthrace/formula-hour-dec15/rank.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/vansouthrace/formula-hour-dec15/reward.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

An Excel 365 formula that unpivots wide monthly columns into tidy
name/month/value rows with one LET + MAKEARRAY spill, so a monthly report
becomes pivot-ready without copy-pasting every row by hand.

`main.ts` writes the entry text (formula, worked example, when to use it,
how to scale it, and an error checklist) to `/output/entry.txt`.

How it works: `MAKEARRAY` builds one output row per name/month pair;
`INT((r-1)/m)` picks the name row and `MOD(r-1,m)` picks the month column,
and `CHOOSE` selects name, month header, or value for each of the three
output columns. Widening the value block and header row together adds
months; lengthening the name range and value block together adds names.
