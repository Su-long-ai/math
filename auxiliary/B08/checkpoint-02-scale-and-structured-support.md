# B08 checkpoint 02 — scale extension and non-interval support tests

**Status: no superlinear counterfamily found.** This checkpoint extends the exact interval regression to \(n=1000,2000\) and records targeted searches on several non-interval root sets. It does not convert finite samples into an asymptotic claim.

## 1. Larger critical-height interval fixtures

Continue with \(P(X)=X^3\) and
\[
A_n=\{n,2n,\ldots,n^2\},\qquad M=n^2.
\]
The actual level is \(T=n^3t_0\). Both switch ratios are required to have projective height at least \(\sqrt p/4\); all four gaps, both row colours, and the main local first-prime invariants \(h,q,R,\Delta_{\rm sec},\Omega\) are required to be \(p\)-units.

| \(n\) | \(p\) | base \(t_0\) | \(t_0/p\) | \(M/p\) | high oriented records | unique foursets | joint shapes | min height | qualifying cycles |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1000 | 340927 | 133643384 | 392 | 2.933 | 936 | 234 | 936 | (146,146) | 5, lengths 3–4 |
| 2000 | 1206263 | 1270194939 | 1053 | 3.316 | 1016 | 254 | 1016 | (275,275) | 0, lengths 3–8 |

For \(n=1000\), the seeded greedy procedure finds five pairwise root-disjoint cycles, with lengths \(4,4,4,4,3\). For \(n=2000\), the exhaustive cycle search finds no qualifying cycle through length eight. In both cases every observed joint shape \((\alpha,\beta,w\bmod p)\) has exactly one radius residue, and the separate row-colour counts are (924,924) and (1010,1010).

The unique-support ratios are
\[
234/1000=0.234,\qquad 254/2000=0.127.
\]
Thus the larger samples continue to show a linear-sized or smaller support, not \(n^{1+\delta}\). This is evidence about these selected levels only; it is not an upper bound for all \(T\).

The reproduction script now includes both fixtures:
\[
\texttt{auxiliary/B08/two\_switch\_actual\_integer\_search.py}.
\]
The standard-library run reproduces the counts above.

## 2. Targeted non-interval root-set scan

To test whether the interval's arithmetic structure is hiding a larger family, use \(n\) actual roots in \([1,M]\) with \(M\asymp n^2\), construct the full ordered pair-score table, and sample exact levels \(t\) as differences from a small number of anchor pair scores. For each sampled \(t\), retain prime factors
\[
0.25n^2\le p\le1.5n^2,\qquad p>n,
\]
and require both projective heights at least \(\sqrt p/4\). These are targeted candidate scans, not exhaustive scans over all possible levels.

| root-set architecture | \(n\) | \(M\) | anchor scores / candidate levels sampled | witness \((p,t)\) | high records | maximum unique foursets |
|---|---:|---:|---:|---:|---:|---:|
| two interleaved progressions | 90 | 8011 | 5 / 800 | (9133, 88444793970) | 8 | 2 |
| three interleaved progressions | 90 | 8011 | 5 / 800 | (9133, 88444793970) | 8 | 2 |
| quadratic sparse set \(ni+i^2+1\) | 90 | 15932 | 5 / 800 | (4021, -743800152879) | 4 | 1 |
| random sparse set | 90 | 8071 | 5 / 800 | (3343, 41565919274) | 4 | 1 |
| two separated blocks | 80 | 3240 | 8 / 2000 | (5981, -33199962805) | 16 | 4 |
| two separated blocks | 100 | 5050 | 8 / 2000 | (3499, 127643397535) | 12 | 3 |
| two separated blocks | 120 | 7260 | 8 / 2000 | (10889, -4538317420) | 8 | 2 |
| two-dimensional digit grid | 64 | 4104 | 6 / 1500 | (2017, -37499210809) | 4 | 1 |
| two-dimensional digit grid | 100 | 10010 | 6 / 1500 | (4733, 37056588064) | 8 | 2 |
| two-dimensional digit grid | 144 | 20748 | 6 / 1500 | (9521, -5099078032864) | 8 | 2 |

The scan measures unique four-root supports after deduplicating the four sign-role orientations. It does not run the cycle-packing audit on these small candidate sets, so no cycle conclusion is claimed. The largest observed non-interval support count is four, far below the linear scale. Because the sampled levels are only a subset of all possible \(t\), this is a failed construction search, not a finite theorem.

## 3. Reproduction of the non-interval scan

The targeted scan is executable with SymPy for integer factorization:

    pip install sympy
    python auxiliary/B08/noninterval_support_scan.py

The script prints the sampled candidate-level count, the best witness \((p,t)\), the high oriented-record count, and the deduplicated four-root support count for each architecture. It enforces the same root, gap, row-colour, \(h,q,R,\Delta_{\rm sec},\Omega\) unit conditions and both \(\sqrt p/4\) height thresholds. It does not enumerate cycles for these small non-interval candidates.

## 4. Mathematical interpretation

The new data reinforce three separate points:

1. The two-radius conic cut is not being challenged: the observed multiplicity remains one for every tested joint shape.
2. Genuine cycles do occur in the interval fixtures (including the length-eight witness from checkpoint 01), but their total unique support remains linear-sized in the tested examples.
3. Simply replacing one progression by a few interleaved progressions, separated blocks, a quadratic sequence, or a digit grid did not create a larger fixed-level family in the sampled ranges.

This leaves the central B08 target unresolved: a single \((p,T)\) supporting \(n^{1+\delta}\) unique four-root records with both ratios high and with a genuine rainbow cycle structure. Equally, the experiments do not prove that such a family cannot exist.

## 5. Next active construction route

The next search should target a genuinely multi-directional family on the fixed cubic level surface
\[
F(x,y,z,w)=x^3-y^3-z^3+w^3=T,
\]
rather than taking a small union of one-dimensional progressions.

For an affine line \(A+rV\) to remain on one level, its coefficients must satisfy the exact polynomial identities
\[
F(V)=0,\qquad
\sum_i\varepsilon_i A_iV_i^2=0,\qquad
\sum_i\varepsilon_i A_i^2V_i=0,\qquad
F(A)=T,
\]
where \(\varepsilon=(1,-1,-1,1)\). A single such line only gives a linear family. The next discriminating test is whether multiple rational directions can be made to share a common finite coordinate set without collapsing to the already-known fixed-ratio affine construction. Any candidate must be checked for both high switch heights, unique four-root supports, exact level equality, and private-companion rainbow cycles before it is promoted.

The positive length-eight cycle and the cycle-free \(n=300\) control from checkpoint 01 remain the regression pair. No main A01–A09 files or global handoff files were changed.


## Source pins

- B08 task packet: auxiliary/2026-12-02/B08.md, blob 065c65491a2ed0dc2c5ce65ca3630921eb136355 (branch baseline 792af678b1bfa5c2c870be0521b5771879d0af8f).
- Proved joint two-switch conic cut: notes/support-two-switch-conic.md, blob 9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776.
- Live integrator synthesis read before this pass: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, main blob 0161eab201cb8911f7365708e095e6f4141bb5d4.
