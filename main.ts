import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `Excel 365: turn wide monthly columns into tidy rows
Paste in F2:
=LET(d,B2:D3,n,ROWS(d),m,COLUMNS(d),MAKEARRAY(n*m,3,LAMBDA(r,c,CHOOSE(c,INDEX($A$2:$A$3,INT((r-1)/m)+1),INDEX($B$1:$D$1,MOD(r-1,m)+1),INDEX(d,INT((r-1)/m)+1,MOD(r-1,m)+1)))))
Example in A1:D3:
Name Jan Feb Mar
Ana 5 7 9
Ben 3 4 6
Result spills from F2 (6 rows x 3 columns):
Ana Jan 5
Ana Feb 7
Ana Mar 9
Ben Jan 3
Ben Feb 4
Ben Mar 6
Use it when: a report arrives with one column per month and you need one row per value for a pivot, chart, or import, instead of copy-pasting rows by hand.
Scale: widen d and the header row together for more months; lengthen the name range and d together for more names.
Checklist: name range must match the value block's rows; month headers one row; blank values spill as 0, fill or filter after; keep the spill area empty or #SPILL!; older Excel without LET/MAKEARRAY shows #NAME?; semicolon-locale Excel needs ; as the argument separator.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', entry);
