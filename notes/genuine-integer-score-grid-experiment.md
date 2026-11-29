# Finite search for genuine integer score grids

The [local-solubility obstruction](cubic-grid-local-primitive-barrier.md) gives numerical grids but not their integral labels. This experiment searches the full integer interval and does require actual labels, distinct endpoints globally, and distinct absolute label lengths. It is a finite experiment only, separate from that local construction.

For every signed integer score $f$ and every ordered outer pair $(x,y)$, the companion value must be $v=f-x^3+y^3$. Precompute every lift of each nonzero cubic difference in $[1,M]$. For each $f$ build the graph with edge $(x,y)$ if at least one companion lift avoids $x,y$. Candidate $K_{3,3}$ boxes are enumerated by grouping triples of neighbors occurring in at least three rows. Then enumerate actual companion lifts by backtracking, avoiding all six outer roots, previous companion roots, and repeated absolute companion lengths. Only $f\ge0$ need be searched; exchange all row and column roles and reverse each lifted pair to negate $f$. An optional numerical cap is applied to all pairwise gcds of the nine companion cubic values. Batching score intervals affects memory only; no random sampling is used.

Reproduce with:
```sh
c++ -O3 -std=c++17 -Wall -Wextra experiments/search_genuine_cubic_score_grids.cpp -o /tmp/cubic-grid
/tmp/cubic-grid 90 0
/tmp/cubic-grid 116 0
/tmp/cubic-grid 190 6
```

* At $M=90$ with no gcd cap the exhaustive test found 30,164,658 eligible edges across scores and 11,610 graph candidates, but no candidate passed full distinctness and length tests.
* At $M=116$ the first hit in the search order has score $f=12320$, rows $(9,18,42)$ and columns $(8,43,88)$. Its companion pairs are
$$
\begin{pmatrix}
(23,4)&(45,3)&(90,33)\\
(20,10)&(51,36)&(102,72)\\
(14,40)&(30,21)&(116,98)
\end{pmatrix}.
$$
All 24 roots are distinct and all nine absolute companion lengths are distinct. The values in the middle and right cells of row two, however, are $85995$ and $687960=8\cdot85995$. This is not a primitive/asymptotic counterexample; it is captured by the earlier arithmetic cuts.
* At $M=190$ with cap 6, the program exhausted 623,029,486 eligible edges and 152,262 graph candidates without a strict full grid passing the cap. The graph-candidate totals include cases that fail global outer-root distinctness or the gcd cap. This is limited finite evidence, not an assertion of nonexistence at other scales or without those tests.

[Exact regression](../experiments/affine_line_and_integer_grid_witness.py) verifies the hit without relying on the search code.
