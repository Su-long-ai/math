# Real determinant windows and the large-determinant edge

18 December 2026 UTC. **Two positive subregions of the real four-root count. Neither subregion is forced by the cross-coprime reduction.** In particular this does not pay arbitrary large determinants or the remaining S01 main term.

Freeze \(y\le C(\log H)^{3/2}\), with \(C\) fixed. All roots below are actual positive \(y\)-smooth integers at most \(H\), and can belong to any subset of the genuine stock. Write their equation as
\[
 k=x-x'=y-y',\qquad h=x-y=x'-y',\qquad
 \Delta=x y'-x'y=-kh.
\]
Keep \(hk\ne0\). The strict [cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md) in particular have \(h\ne0\): if \(h=0\), the cross condition forces all four roots to be \(1\). The bounds here in fact apply without cross-coprimality when both adjacent gaps are nonzero. The two uses of true integer gaps below do not replace either gap by a residue or an independently chosen variable.

## 1. A translated determinant window

Let \(J\) be any preassigned real interval of length \(L\ge1\), and first restrict \(|h|\) to \(D\le |h|\le 2D\), \(1\le D\le H\). The number of words with \(\Delta\in J\) is
\[
             \ll H^{1/3+o(1)}(D+L)^{1/3}.                         \tag{1}
\]
Indeed choose the two real roots \(x,y\) with \(|x-y|\le2D\), at cost \(H^{1/3+o(1)}D^{1/3}\) using the uniform translated short-interval cap on the second root. Once this **actual** \(h\) is fixed, \(k\) lies in the moving interval \(-J/h\), of length \(L/|h|\); hence \(x'=x-k\) belongs to one true translated interval of that length. Its count is at most \(H^{o(1)}(1+L/D)^{1/3}\), and \(y'=y-k\) is determined. Both location and length of the second window depend on the first physical difference. The elementary cap used here follows by putting aside roots below a constant times the window length, and using a genuine smooth divisor larger than the window length but at most \(y\) times it to mark every remaining root; each such divisor marks at most one multiple in the interval.

For \(H^{1/9}\le D\le H^{2/3}\), (1) saves an additional fixed \(H^{-c_0}\), uniformly in the centre of \(J\). Use the genuine close-pair upper bound from [mixed cells, Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution), with \(m=1\) and bin width \(D\). To see its uniformity over all root heights, split into dyads with scale \(V\) and sum their actual bin squares by Cauchy. At \(V\ge DH^{1/100}\), the resolution \(V/D\) is in its fixed interior power range. The dyadic upper is
\[
 H^{o(1)}V^{2/3}(V/D)^{-(1+\rho)/3}
   =H^{o(1)}V^{(1-\rho)/3}D^{(1+\rho)/3}
\]
for a uniform \(\rho>0\) which may be made at most \(1/2\). At \(V<DH^{1/100}\), the trivial dyadic square \(H^{o(1)}(D H^{1/100})^{2/3}\) has fixed slack. A pair at physical distance \(\le2D\) links only boundedly many neighbouring bins in each direction. The resulting pair count is \(H^{1/3-c_0+o(1)}D^{1/3}\). The second, moving-window step is unchanged.

In particular every prescribed translated determinant window of length \(H^{5/4-\epsilon}\) with fixed \(0<\epsilon<1/4\) is strictly below exponent \(3/4\) by (1) and the \(O(\log H)\) gap bins. For an origin interval the threshold improves: some fixed \(\eta>0\) permits
\[
                      |\Delta|\le H^{5/4+\eta}.                    \tag{2}
\]
Take \(0<\eta<\min(1/24,3c_0/2)\), use the smaller of the two real adjacent gaps for the first pair, and allow a bounded relabelling of the actual vertices. This smaller gap is at most \(H^{5/8+\eta/2}\). When it is at most \(H^{1/8}\), just leave the other gap unrestricted and use the elementary exponent \((2+1/8)/3=17/24\). Otherwise the relevant dyads lie in the above compact range for \(D\), and (1) with the fixed saving gives exponent at most \(3/4+\eta/3-c_0\). This improves the elementary \(5/4\) two-gap product threshold in the [primitive envelope](polylog-friable-energy-primitive-envelope.md); it asserts no control of an unrestricted menu of determinant windows.

## 2. The genuinely large determinant at the edge of one fixed interval

Fix a **single preassigned physical interval** \([A,A+W]\), \(W\asymp H\), and require all four roots to lie in it. For \(0<Z\le W^2\), consider
\[
                        |\Delta|\ge W^2/4-Z.                       \tag{3}
\]
Let \(m\) be the least of the four actual roots. For either sign of either gap their unordered multiset is
\[
       \{m,\ m+|h|,\ m+|k|,\ m+|h|+|k|\}.
\]
In particular the span is exactly \(s=|h|+|k|\le W\). With \(d=||h|-|k||\), the exact identity \(4|\Delta|=s^2-d^2\) gives
\[
   W^2-s^2+d^2\le4Z,\qquad W-s\le4Z/W,\qquad d\le2\sqrt Z.
\]
Thus the least and greatest roots lie respectively in the two fixed physical endpoint windows of width \(O(Z/W)\). Both middle roots lie within \(O(\sqrt Z)\) of the **fixed** midpoint \(A+W/2\): the error is at most \(6Z/W+\sqrt Z\), and \(Z/W\le\sqrt Z\). For each choice of least root, greatest root and one true middle root, the other middle root is exactly their extreme sum minus the chosen middle root. The possible assignments of these four values to the original slots contribute only a bounded multiplicity. This also handles coincident middle roots if they are allowed.

The ordinary translated cap in these three real windows proves
\[
         \#\mathcal W_{\rm edge}
         \ll H^{o(1)}(1+Z/W)^{2/3}(1+\sqrt Z)^{1/3}.               \tag{4}
\]
For \(Z=H^\gamma\), \(1\le\gamma<2\), the exponent in (4) is \((5\gamma-4)/6\), strictly below \(3/4\) for \(\gamma<17/10\).

On the original physical dyad, take \([A,A+W]\subseteq[H/2,H]\), \(W\asymp H\), still fixed in advance. Then for some fixed \(\epsilon_1>0\), (3) is paid even for
\[
                         Z=H^{17/10+\epsilon_1}.                  \tag{5}
\]
In fact [the single unit-address theorem](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier) applies to all three windows with \(m=1\), physical dyad parameter \(V=H/2\), and ambient parameter \(X=H\) in that theorem. Uniformly for \(8/5\le\gamma\le9/5\), their resolution exponents, up to \(o(1)\) from fixed constants, are \(2-\gamma\) for each endpoint and \(1-\gamma/2\) for the middle. All lie in \([1/10,2/5]\) and hence in a compact interval strictly inside \((0,1/(1+3\theta))\), since the theorem's \(\theta=1/3-\epsilon_0<1/3\). For instance allow the wider margins \([9/100,41/100]\). Intersect all three windows with the same original dyad. The theorem then supplies a single fixed saving \(c_1>0\) in each of the three chosen roots, with exponent \((5\gamma-4)/6-3c_1+o(1)\) in place of (4). Choose \(0<\epsilon_1<\min(1/10,18c_1/5)\) strictly. Smaller \(Z\) follow by monotonicity. The use of the mixed-cell theorem includes its genuine short-factor construction; no factor not dividing its physical root is introduced.

In this edge application neither extreme root has to be lower than a fixed fraction of \(H\), and both adjacent gaps are \(\asymp H\). This distinguishes (5) from a low-root or a small-gap payment. The position restriction (3) is decisive: an arbitrary slope, an arbitrary large determinant, or a freely chosen physical window does not imply (3) in a predetermined interval.

A finite integer check tested the signed determinant and edge inequalities on 372,040 actual bounded words (including coincident middle roots). It is a check of the identities, not of the asymptotic bounds.
