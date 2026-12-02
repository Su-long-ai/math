# Two finite nonpure branch values decode a true switch; two marked real contours can share none

**A constant-cost deletion for a predicted two-branch sector, and an exact obstruction to inferring that sector from both prime conditions alone.** As in the [nonpure rooted smooth branch gate](support-nonpure-rooted-smooth-switch-branches.md), a true integer edge in stored orientation has four distinct positive roots \((X,Y,A,B)\), \(h=Y-X\ne0\), \(\alpha=(A-B)/h\), \(L=(B-X)/h\), and oriented nonzero level
\[
 t=f(X)-f(Y)+f(A)-f(B),\qquad f(x)=x^3+\kappa x,\quad \kappa\ne0.
\]
Its deformation along the source \(W\), with target \(W'=W+\Delta\), has equation
\[
 A_2\Delta^3+3A_1W\Delta^2+\sigma(3W^2+\kappa)\Delta-t=0,\quad
 \sigma=\alpha-1,\quad
 A_1=2\alpha L+\alpha^2-1,\quad
 A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
Fix the orientation including the sign of \(t\). Over characteristic zero or at an independent good prime \(q>3\), require \(\alpha,\sigma,A_2,t,\kappa\ne0\) in the field. At \(q\) the physical roots are whole-\(q\)-injective, with all gaps used in the definitions units. In particular this is not the native zero-level reduction \(p\mid t\). One may include both directions by considering the two signs independently. All branch values below are literal source-coordinate values; they are not defined up to translation, scaling, or Möbius change of \(W\).

## 1. Any two different finite source branch values suffice

Set \(u=\sigma\Delta,\ c=A_1/\sigma^2,\ d=A_2/\sigma^3\). For a proposed finite branch value \(b\) over the algebraic closure put \(L_b=3b^2+\kappa\). The discriminant of \(d u^3+3cb u^2+L_bu-t\) in \(u\) is
\[
 D_b(c,d)=-27t^2d^2-(4L_b^3+54ctbL_b)d+
                   9c^2b^2L_b^2+108c^3tb^3 .
\]
Being an actual branch value implies \(D_b(c,d)=0\): a nonzero constant leading coefficient makes the affine projection finite and a nonzero discriminant gives an étale fiber, also after normalization. No converse for singular models is needed. As a quadratic in \(d\), its discriminant in turn is
\[
              16\big(L_b^2+9ctb\big)^3.
\]
For \(b\ne0\), this has an odd-order zero in \(c\), hence is not a square in the rational function field even over the algebraic closure. The quadratic has unit leading coefficient in the polynomial ring in \(c\), and therefore is irreducible there by Gauss. Its *total* degree is three because \(108tb^3\ne0\).

For two distinct nonzero \(b,b'\), the cubics \(D_b,D_{b'}\) cannot be associates. The \(d^2\) coefficient would fix the scalar to \(1\), the \(c^3\) coefficient would give \(b^3=b'^3\), and the \(dc\) coefficient would give \(b(3b^2+\kappa)=b'(3b'^2+\kappa)\). The last two relations and \(\kappa\ne0\) force \(b=b'\). At \(b=0\), \(D_0=-27t^2d^2-4\kappa^3d\) is a nonzero quadratic in \(d\) only. It cannot share a component with \(D_{b'}\) for nonzero \(b'\), which is irreducible of degree three and depends on \(c\). Thus Bézout bounds the number of normalized shape pairs \((c,d)\) by 9, or 6 if one supplied value is zero. The \(dc\) comparison is precisely where nonpurity is essential in the \(W\)-coordinate. A pole at infinity is not an input to this statement; on the retained smooth three-simple-pole curves infinity is unramified.

The exact physical shape relation \(4\alpha(A_2+1)=3(A_1+1)^2+\alpha^4\), with \(s_0=\alpha-1\), gives
\[
 (4d-3c^2-1)s_0^2+(4d-4)s_0-6(c+1)=0
\]
after canceling the nonzero factor \(s_0^2\). It has at most two choices of \(s_0\), unless \(d=1,c=-1\). In that case \(A_1=-s_0^2\) implies \(L=1-\alpha\) since \(\alpha\ne0\), giving \(A=Y\) in the field, contrary to physical or whole-\(q\) injectivity. The allowed \(L\) is uniquely recovered from \(\alpha,A_1\). A prescribed **literal** root \(X\) then supplies \(h\) from the cubic
\[
 t=h[A_2h^2+3A_1Xh+\sigma(3X^2+\kappa)].
\]
For a fixed \(X\) there are at most \(9\cdot 2\cdot 3=54\) actual rooted edges, using whole-\(q\) (raw root) injectivity for a modular count. Existence of an algebraic candidate does not assert existence of actual roots.

For comparison, in the pure model use \(Z=W^3\), with source map \(Z=t/(du^3+3cu^2+3u)\) and \(u=\sigma\Delta/W\). The point \(Z=0\) is universal and does not supply a constraint. For any other source branch put \(v=t/Z\), allowing \(v=0\) if \(Z=\infty\). The discriminant in \(u\) is \(D_v=81c^2-108d+108c^3v-27d^2v^2-162cdv\), with \(d\)-discriminant \(16(9+9cv)^3\). The same coprime Bézout argument uses the constant \(d\) coefficient \(-108\) and the \(c^3\) coefficient when \(v,v'\ne0\); for \(v=0\) it uses the linear \(d\) polynomial. If there is only one additional branch, the derivative has a repeated critical point, so \(d=c^2\), \(u=-1/c\), and \(v=-1/c\), again a fixed normalized shape. This is a comparison in the correct pure base coordinate, not an exception to the nonpure proof.

## 2. The real second-prime colour substitutes for a prescribed physical start

Fix a true absolute score \(s=f(X)-f(Y)\) in the coefficient field (in particular the original switched residue modulo \(q\)). At an allowed shape write \(r=X/h,\ T=t+\sigma s,\ A_*=3(A_1-\sigma),\ B_*=A_2-\sigma\). The two exact equations are
\[
    s=-h^3(3r^2+3r+1)-\kappa h,\qquad T=h^3(A_*r+B_*).
\]
The case \(A_*=B_*=0\) gives \(A_1=A_2=\sigma\). The physical shape identity gives \(\alpha^2(\alpha^2-1)=0\); \(\alpha=0\) is excluded and \(\alpha=\pm1\) repeats the two endpoint roots (the allowed formulas give \(L=(1-\alpha)/2\)). Thus:
* If \(A_*\ne0,\ T\ne0\), let \(v=1/h\). Substituting \(r=(Tv^3-B_*)/A_*\) gives a polynomial in \(v\) of degree six, with nonzero leading coefficient \(3T^2\).
* If \(A_*\ne0,\ T=0\), \(r\) is fixed and the score equation is a nonzero polynomial of degree at most three in \(h\), since \(\kappa\ne0\).
* If \(A_*=0,\ B_*\ne0\), the cases \(T=0\) are impossible and \(T\ne0\) gives at most three \(h\) and then at most two \(r\).

Consequently the two supplied finite branch values **and actual q-colour s**, without a literal root or any p-row prediction, give at most \(9\cdot2\cdot6=108\) actual modular edge lifts, including their real companion endpoints by whole-\(q\) injectivity. Fixed \(t,\kappa\) are necessary, sign is frozen, and changing the level or using a different colour is not licensed by this bound.

For the local [original weighted occupancy](support-native-cycle-weighted-ot-occupancy.md), fix one retained marked edge with colour \(s\) and any bounded branch palette computed just from its own \(q\)-selected cycle (the union of its bounded-length source branch sets, for example). The other marked edge may share **any two** distinct finite literal source branch values with that palette, without guessing its whole edge or half-word. Its colour remains \(s\), so it has \(O_k(1)\) possible physical realizations. The bound holds for a \(q\)-dependent packing, since each stored marked edge occurs in only one packed cycle at a fixed \(q\). More generally for a menu of \(J\) branch pairs from each first edge, the weighted subfamily is negligible when \(J\le (E/Q)n^{-\xi}\) with slack in that note's notation. Indeed \(O_k(QEJ)\) marked pairs receive their original two p-pads \(w_e,w_{e'}\) and the same two q-pads \((H_{q,s}H_{q,s-t})^{-1}\); their ratio to the local common-pool lower is \(O_k(QJ/E)n^{o(1)}\). This only concerns the *marked edge's* own branches. Two arbitrary common branches elsewhere in the independently varying contours are not interchangeable with the above input.

## 3. Both primes and all true q weights can coexist with disjoint contour branch palettes

Use \(f=x^3-x\), \(p=11783,\ t=70698=6p,\ q=12853\). The rows below list the stored \((X,Y,A,B)\) of two genuine physical four-cycles; traverse rows 2 and 4 in reverse (exchange \(X,Y\), \(A,B\), and the sign of \(t\)).
\[
\begin{array}{c|rrrr|rrrr}
 & \multicolumn{4}{c|}{C} & \multicolumn{4}{c}{C'}\\
1&128&5&148&174&164&7&138&191\\
2&58&5&203&204&83&7&37&82\\
3&58&42&129&130&83&30&228&231\\
4&128&42&9&125&164&30&208&237
\end{array}
\]
The positive integer root set is exactly the union of the 24 displayed distinct physical vertices and private companions (cycle vertices appear twice). Both complete root sets are disjoint. Every stored row has exact level \(t\), all eight original \(p\)-colours are different, and each cycle is internally \(q\)-rainbow; all roots and their distinct signed scores are injective at both primes, and all roots and derivatives are units. The two row-1 scores are **different exact integers**, \(2096904\) and \(4410444\), but both are \(s=1865\bmod q\). The marked companion scores \(f(B)-f(A)\) are consequently both \(s-t\bmod q\). This is an endpoint-disjoint contribution to the original positive four-pad sum, not an arbitrary residue construction. The test also checks leading multiplier exclusions in characteristic zero and good nonpure source/target cubics in characteristic \(q\) (simple finite branches; no branch at \(0\), the literal source, or a critical replacement root; three distinct poles).

Here is how to verify the stronger disjointness of **entire** short contour branch palettes, not only first-edge profiles. For an actual oriented edge use the integral form \(G_e(W,U)=0\) with \(U=W'\), obtained by clearing \(h^3\). Let \(B_e(W)=\operatorname{disc}_U G_e(W,U)\). For a fixed word form
\[
 B_{(e_1,\ldots,e_j)}(W)
 =B_{e_1}(W)\operatorname{Res}_U\bigl(G_{e_1}(W,U),B_{(e_2,\ldots,e_j)}(U)\bigr).
\]
This may overcount branch values. It contains all *finite* ones by induction: outside the first discriminant and the resultant, each first lift is étale and avoids all the old branch values of the remaining word; successive étale base changes and composition are étale. Both coordinates have the same three distinct pole points with simple poles at each edge (reversal checks the other cubic leading coefficient), so every path remains unramified over initial infinity. In this example the reversed-prefix bound is coprime with the next edge discriminant for every cyclic prefix of length 1 or 2 in both directions. Each tested extension thus grows by three by the branch innovation criterion. The test also certifies a nonzero four-edge closure norm by exhibiting a source specialization with no common root of the opposite 3-edge and reverse 1-edge endpoint eliminants in each cycle; this certifies absence of an identity component over \(q\), and over characteristic zero for these words.

At \(q\) the two row-1 \(B_e\)'s are coprime. Even the bounds from the complete marked two-edge prefixes (and from the complete marked three-edge prefixes) are relatively prime, hence the true geometric branch palettes of those two marked contours are disjoint over \(\overline{\mathbb F}_q\). All tests use the *same* fixed integer records and the same two original prime marks. This disproves any pairwise implication from clean, same-\(t\), switched-\(q\)-coloured, branch-innovating true cyclic records to a shared finite branch pair, or even to a single shared branch in these contour palettes. It is a finite fixture, not a superlinear counterexample: a high-density aggregate can impose statistical restrictions not assumed in the example. The hypothesis supplying a useful branch menu on such an aggregate is still open.

[Symbolic identities and exact true-cycle/prime regression](../experiments/check_support_two_branch_value_decoder.py).
