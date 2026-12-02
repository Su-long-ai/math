# B08 checkpoint 01 — actual high-height two-switch cycles at critical height

**Status: finite exact search completed; the superlinear question remains OPEN.** This checkpoint is a reproducible integer experiment, not an asymptotic theorem.

## 1. Exact model and filters

Use the fixed cubic
\[
P(X)=X^3
\]
and, for each \(n\), the actual integer root set
\[
A_n=\{n,2n,\ldots,n^2\}\subset[1,M],\qquad M=n^2.
\]
For a base level \(t_0\), scale all four roots by \(n\). The actual level is
\[
T=n^3t_0.
\]
Every fixture below has a prime \(p>n\), \(p\mid t_0\), hence \(p\mid T\), and \(M/p\) remains bounded (between 1.49 and 4.20 in this batch).

For an ordered record \((x,y,z,w)\), define the two exact switchings
\[
P(x)-P(y)-P(z)+P(w)=T,
\]
\[
P(x)-P(z)-P(y)+P(w)=T.
\]
The second equality is the same exact identity with the negative endpoints switched; it is not counted as a second independent level condition. Put
\[
j=x-y,\quad j'=z-w,\quad k=x-z,\quad \ell=y-w,
\]
\[
\alpha=j/j'\pmod p,\qquad \beta=k/\ell\pmod p.
\]
The row colours are
\[
g=P(x)-P(y)\pmod p,\qquad g_\times=P(x)-P(z)\pmod p.
\]
Retain only records with four distinct roots, all four gaps \(j,j',k,\ell\) nonzero mod \(p\), both row colours nonzero, and the full local first-prime package nonzero modulo \(p\):
\[
h=x-y-z+w,\quad q=x^2-y^2-z^2+w^2,\quad R=(x-y)(x-z)(w-y)(w-z),
\]
\[
\Delta_{\rm sec}=(x-y)(z-w)((z+w)-(x+y)),\quad
\Omega=(x-y)Q_P(z,w)-(z-w)Q_P(x,y),
\]
where \(Q_P(u,v)=u^2+uv+v^2\). Both row equalities are checked exactly modulo \(p\).

For a nonzero ratio \(a/b\), its projective height is
\[
H_p(a/b)=\min_{\substack{(u,v)\in\mathbb Z^2_{\rm prim}\\ua\equiv vb\ (p)}}
\max(|u|,|v|).
\]
The experiment retains records with both heights at least \(\sqrt p/4\). This is a constant fraction of the Dirichlet \(\sqrt p\) scale. Since \(p>n\) and every physical root is \(ni\), the anchor derivative \(P'(w)=3w^2\) is nonzero modulo \(p\).

The joint conic shape is \((\alpha,\beta,w\bmod p)\), and its radius label is \((z-w)\bmod p\). The graph has one edge \(x-y\) per selected record; the actual crossed endpoints \(z,w\) are retained as companion roots. A counted cycle must use distinct unordered four-root supports, be simple on its graph vertices, have all companion roots pairwise distinct and outside the graph cycle, and be rainbow separately in \(g\) and \(g_\times\).

The search is exhaustive over all ordered pair-score pairs in each displayed \(A_n\) at the one fixed level \(T\). Cycle enumeration is exhaustive only up to the length cutoff shown in the table. Root-disjoint packing numbers are seeded greedy lower bounds, not maximum packings.

## 2. Exact finite results

All records are actual integer quadruples. “high” counts oriented quadruples; “foursets” deduplicates their physical four-root support. Every retained fourset occurs in exactly four orientations (swap the two positive roles and/or the two negative roles), so the fourfold orientation count is not treated as four independent supports.

| \(n\) | \(p\) | base \(t_0\) | \(M/p\) | high records | unique foursets | joint shapes | min \((H_\alpha,H_\beta)\) | cycles found | root-disjoint pack lower bound |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 60 | 859 | -114247 | 4.191 | 88 | 22 | 88 | (14,14) | 10, lengths 3–8 | 2, lengths 3+3 |
| 80 | 3581 | 390329 | 1.787 | 76 | 19 | 76 | (19,19) | 10, lengths 3–8 | 1, length 3 |
| 100 | 6679 | 607789 | 1.497 | 160 | 40 | 160 | (21,21) | 40, lengths 3–6 | 3, lengths 3+4+3 |
| 200 | 22391 | -4858847 | 1.786 | 228 | 57 | 228 | (40,40) | 30, lengths 3–5 | 3, lengths 3+3+4 |
| 300 | 51343 | 4672213 | 1.753 | 304 | 76 | 304 | (57,57) | 67, lengths 3–8 | 4, lengths 8+4+5+4 |
| 300 | 54833 | 5702632 | 1.641 | 128 | 32 | 128 | (60,60) | 0, lengths 3–8 | 0 |
| 500 | 65927 | -11009809 | 3.792 | 436 | 109 | 436 | (66,66) | 10, lengths 3–5 | 4, lengths 4+5+4+5 |

For every row of the table:

- \(p\) is prime and divides the actual scaled level \(T=n^3t_0\);
- the four actual gaps, \(h,q,R,\\Delta_{\\rm sec},\\Omega\), and both row colours are \(p\)-units;
- the number of joint shapes equals the number of high oriented records;
- the maximum number of radius residues over one fixed \((\alpha,\beta,w\bmod p)\) shape is **1** (hence within the proved two-radius conic cut);
- the distinct first-switch and crossed-switch row-colour counts are respectively (80,80), (70,70), (144,144), (222,222), (296,296), (124,124), and (430,430).

The \(n=300,p=54833\) row is a same-root-set control: at a different exact level the high records form no simple rainbow cycle of length 3 through 8 under the stated private-companion condition.

## 3. Explicit length-eight witness

Take
\[
n=300,\quad A_{300}=\{300,600,\ldots,90000\},\quad
p=51343,
\]
\[
t_0=4672213=91p,\qquad
T=300^3t_0=126149751000000.
\]
The following base-unit records are all to be multiplied coordinatewise by 300 to obtain the actual roots in \(A_{300}\). Each has exact base level \(t_0\). The two listed heights are \(H_\alpha,H_\beta\).

| base record \((x,y,z,w)\) | \((H_\alpha,H_\beta)\) |
|---|---:|
| (8, 1, 69, 171) | (102,170) |
| (8, 100, 251, 278) | (92,171) |
| (158, 100, 155, 176) | (58,76) |
| (158, 123, 34, 138) | (104,124) |
| (123, 181, 9, 206) | (197,114) |
| (181, 7, 292, 287) | (174,202) |
| (21, 7, 121, 186) | (65,179) |
| (21, 1, 63, 170) | (107,169) |

The first-switch graph edges form
\[
1\to8\to100\to158\to123\to181\to7\to21\to1.
\]
The eight companion pairs \((z,w)\) are
\[
(69,171),(251,278),(155,176),(34,138),
(9,206),(292,287),(121,186),(63,170).
\]
All eight graph vertices and all sixteen companion roots are mutually distinct. Every edge uses a different four-root support. The invariants \(h,q,R,\\Delta_{\\rm sec},\\Omega\) are all nonzero modulo \(p\) on every edge. Both switch ratios on every edge have height at least
\[
\sqrt{51343}/4<58.
\]
The eight \(g\)-colours are pairwise distinct, and the eight crossed \(g_\times\)-colours are pairwise distinct. Thus this is a genuine rainbow physical 8-cycle with 24 distinct roots, not a cycle created by reusing one four-root block.

The same \(n=300\) fixture has 76 unique four-root supports, 67 distinct cycle support-sets of lengths 3–8, and a greedy packing of four pairwise root-disjoint cycles of lengths 8, 4, 5, 4. This is substantial finite cycle structure, but the total support count is still linear in \(n\).

## 4. What this establishes—and what it does not

**Established finite obstruction to a matching-only claim.** High-height two-switch records need not form only matchings or forests. Actual cycles of lengths 3 through 8 occur with distinct four-root supports, private companion roots, and separate rainbow row colours. The length-eight witness above survives the critical scaling \(M=n^2\), \(p\asymp n^2\).

**Not established: a superlinear banded family.** After removing the four orientation copies, the largest unique-support count in this batch is 109 at \(n=500\). The examples are compatible with linear growth; they do not show \(n^{1+\delta}\) unique supports, nor do they prove an \(O(n^{1+o(1)})\) bound. The finite cycle counts also cannot be extrapolated asymptotically. The two-radius theorem remains consistent with every fixture: no joint shape has more than one observed radius.

The correct current distinction is therefore not simply “matching versus superlinear cycles”: there is a third observed regime, **linear-sized but genuinely cycle-bearing**. Any argument that discards all cycles, or that counts the four role orientations as independent support, is too crude.

## 5. Next discriminating tests

1. Move beyond one arithmetic progression: search unions of two or three interleaved progressions and nonlinear sparse root sets, retaining \(M\asymp n^2\), \(p\asymp n^2\), one exact \(T\), and both high projective heights.
2. Optimize the number of **unique four-root supports**, not oriented records. A candidate only advances the superlinear question if it gives \(n^{1+\delta}\) unique supports with actual rainbow cycles.
3. Search for a sharp two-radius example by tracking the same \((\alpha,\beta,w\bmod p)\) with two distinct radius residues; otherwise keep the observed multiplicity-one phenomenon as a regression, not a theorem.
4. Preserve the length-eight witness as a positive regression and the \(n=300,p=54833\) fixture as a cycle-free control. Keep A08's fixed-ratio affine family separate; it is not used here.

## 6. Reproduction

Run with the Python standard library only:

    python auxiliary/B08/two_switch_actual_integer_search.py

The script performs the exact pair-score join, projective-height calculation, four-support deduplication, joint-shape radius audit, and bounded-length rainbow-cycle enumeration. It asserts the prime/level conditions, both switch row identities, four-orientation support multiplicity, and the two-radius ceiling.


## Source pins

- B08 task packet: auxiliary/2026-12-02/B08.md, blob 065c65491a2ed0dc2c5ce65ca3630921eb136355 (branch baseline 792af678b1bfa5c2c870be0521b5771879d0af8f).
- Proved joint two-switch conic cut: notes/support-two-switch-conic.md, blob 9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776.
- Live integrator synthesis read before this pass: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, main blob 0161eab201cb8911f7365708e095e6f4141bb5d4.
