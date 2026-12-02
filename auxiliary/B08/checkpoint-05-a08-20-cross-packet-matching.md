# B08 checkpoint 05 — A08.20 is a high-height rainbow matching, not a cycle family

**Status: exact finite audit completed.** The A08.20 depth-one family survives both high projective-height tests and the full local first-prime unit package, but its entire exact-level record set is a disjoint union of four-root packets. After counting one physical support once, the high-high subfamily is a rainbow matching. This is a finite classification of this explicit root set, not an asymptotic obstruction.

## 1. Source and exact model

This audit independently reconstructs the deterministic A08.20 family from B01's current source:

- B01 branch: \`research/aux-b01-height-lattice\`, head \`8f6f122e0e4bea417c4b3ad87dba59a8d258d624\`.
- B01 source: \`auxiliary/B01/exact-line-label-spread.md\`, blob \`a70e331f7b5a1991ccbea27d0b5c1bb3de0cc8d9\`.
- The source gives \(b=400\), \(p=3b^2-3b+1=478801\), the four quadratic root polynomials, the exceptional parameter \(u=398\), and the deterministic minimum-current-degree conflict thinning.

For every retained parameter \(u\), define
\[
\begin{aligned}
x(u)&=2u^2+4bu+4u+7b+1,\\
y(u)&=2u^2+4bu+3u+5b,\\
z(u)&=2u^2+4bu+5u+7b+2,\\
w(u)&=2u^2+4bu+4u+5b+2.
\end{aligned}
\]
The exact identity is
\[
x(u)^3-y(u)^3-z(u)^3+w(u)^3=p.
\]
The deterministic selection retains 392 parameters and all \(4\cdot392=1568\) physical roots are distinct. The resulting scale is
\[
n=1568,\quad M=955205,\quad M/p=1.995,\quad M/n^2=0.388512\ldots.
\]
Thus this is at the intended \(M\asymp p\asymp n^2\) scale.

## 2. Exhaustive integer join, not just the designated witnesses

The committed C++ regression implements an exhaustive ordered-pair score join. A separately compiled C++ prototype of the same join, run against the reconstructed root set, returned the exact counts below; the committed file also contains assertions for these counts. It forms every ordered pair score
\[
s(a,b)=a^3-b^3,\qquad a,b\in A,\ a\ne b,
\]
for the full 1568-root set \(A\), sorts the \(1568\cdot1567\) scores, and exhaustively joins score \(s\) to score \(s-p\). It then discards any tuple with a repeated physical root and deduplicates the unordered four-root support.

The exact output is:

| Quantity | Exact count |
|---|---:|
| Selected parameters | 392 |
| Ordered four-distinct records at level \(T=p\) | 1568 |
| Distinct unordered four-root supports | 392 |
| Orientations per support | exactly 4 |
| Supports involving roots from more than one parameter packet | 0 |
| Records satisfying every checked local first-prime unit condition | 1568 |

In particular, the full join finds **no hidden cross-parameter record**. Every exact-level record is one of the 392 original packets, in one of its four sign-role orientations. This is stronger than merely checking the 392 designated records.

The local-unit audit checks nonvanishing modulo \(p\) of the four roots, all four gaps, both switch row colours, and
\[
h=x-y-z+w,\quad q=x^2-y^2-z^2+w^2,
\]
\[
R=(x-y)(x-z)(w-y)(w-z),\quad
\Delta_{\rm sec}=(x-y)(z-w)((z+w)-(x+y)),
\]
\[
\Omega=(x-y)(z^2+zw+w^2)-(z-w)(x^2+xy+y^2).
\]

## 3. Both switch heights: 223 genuinely high-high supports

For each orientation, compute the exact projective heights of
\[
\alpha=(x-y)/(z-w)\pmod p,\qquad
\beta=(x-z)/(y-w)\pmod p
\]
by minimizing \(\max(|k|,|m|)\) over primitive pairs \(k\alpha\equiv m\pmod p\), using the Dirichlet search range \(1\le k\le\lfloor\sqrt p\rfloor+1\).

The threshold is imposed exactly as
\[
16H_p(\alpha)^2\ge p,\qquad16H_p(\beta)^2\ge p.
\]
Among the full 1568 ordered records, 892 orientations pass both tests. They are exactly four orientations of each of 223 physical supports.

For the designated A08.20 orientation, 223 records pass both height tests, with
\[
H_p(\alpha)\in[217,649],\qquad
H_p(\beta)\in[173,399].
\]
Their first-switch and crossed-switch row colours are each pairwise distinct across the 223 records. Thus the high-high subset is genuinely rainbow in both channels, not merely high after a large unreduced representative.

The exact B01 lift pair is also retained. Put \(\rho=u+2b\), so
\[
j=x-y=\rho+1,\qquad j'=z-w=\rho.
\]
For the primitive direction \((k,m)=(\rho,\rho+1)\), the two integer lifts are
\[
U=\frac{\rho j-(\rho+1)j'}p=0,\qquad
V=\frac{\rho q'-(\rho+1)q}p=-1,
\]
where \(q=x^2+xy+y^2\) and \(q'=z^2+zw+w^2\). Hence this tests the high-height, fixed-\((U,V)\) depth-one regime rather than a low-height affine line.

## 4. Exact graph classification: matching, no cycle

The 392 physical supports are pairwise root-disjoint. The exhaustive join in §2 proves that no other support appears at the same exact level.

Consequently, after one orientation is selected per physical support, no two graph edges can share an endpoint. In particular, the 223 designated high-high records give
- 223 edges;
- 446 distinct graph endpoints;
- 223 distinct first-switch colours;
- 223 distinct crossed-switch colours.

They form a **rainbow matching**. A physical cycle using distinct four-root supports is impossible: adjacent graph edges would have to share a physical root, but distinct supports have disjoint root sets. Using two orientations of the same support is not allowed because that would count one physical support twice.

This settles the B08 classification for this finite model: high-height, fixed two-lift, depth-one records can be plentiful and rainbow, yet remain matching-only. The four orientation copies are not extra edges for the support-counting problem.

## 5. Interpretation and limits

The audit separates three properties that must not be conflated:

1. **High height:** both switch ratios can be at the \(\sqrt p\) scale.
2. **Rainbow:** both row-colour channels can be injective on a large selected subfamily.
3. **Cycle-rich overlap:** different physical supports must share actual endpoints.

A08.20 supplies the first two but deliberately has no third. It has only \(223=0.1422n\) high-high supports, so it is neither a superlinear construction nor a counterexample to a cycle-extraction theorem.

The result does not imply that every depth-one family is a matching. It only rules out treating this particular disjoint-packet family as evidence for a superlinear cycle-rich obstruction.

## 6. Next active subclaim

Leave the disjoint-packet architecture. The next B08 search is for **asynchronous cross-packet coupling**:

- keep one exact nonzero \(T\), one genuine \(p\mid T\), and both high projective heights;
- allow the four coordinates of a record to come from different parameter packets;
- require a positive density of such cross-packet records, not just the four sign-role orientations;
- build the physical endpoint graph after support deduplication and test for private-companion rainbow cycles;
- retain the A08.20 model as a mandatory negative control: the exhaustive join must continue to return exactly 392 supports and no cycle.

B04's finite-field root-disjoint cycles are a useful shape source, but they do not yet have common exact integer \(t,T\). Any attempted lift must keep the same four physical roots through both switch orientations and preserve the exact integer lift digits; independent modular root lifts are not acceptable.

No A01–A09 owner log, main STATUS, or global HANDOFF was changed.

## 7. Reproduction

Compile and run:
\`\`\`bash
g++ -O3 -std=c++17 auxiliary/B08/a08_20_cross_packet_audit.cpp -o audit
./audit
\`\`\`
The regression reconstructs the deterministic 392-parameter selection, checks the exact \((U,V)=(0,-1)\) lifts, performs the full ordered-pair-score join, audits all local units and both projective heights, and verifies the root-disjoint matching conclusion.
