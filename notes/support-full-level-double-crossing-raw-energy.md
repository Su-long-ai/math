# Full scalar level: double-crossing raw-vector energy

Support only. This is a true integer displacement **upper** on one full scalar level, not a lower from the original prime-projected extractor and not a proof of the cubic scalar eighth moment.

## 1. Setup and conclusion

Let \(P(X)=X^3+\kappa X\) with fixed real \(\kappa\); an affine change reduces an ordinary fixed cubic to this form. Let \(t\ne0\), and put
\[
S_t=\{x\in\mathbb R^4:\ F(x)= P(x_1)+P(x_2)-P(x_3)-P(x_4)=t\}.
\]
If \(B\subset S_t\) is finite, write \(b=|B|\) and \(m=\max(1,\max_\ell|\ell\cap B|)\), where **all real affine lines** are included. Then
\[
 E_{\rm raw}(B)=\sum_v r_{B-B}(v)^2
 \ll_\varepsilon m^{2/3} b^{7/3+\varepsilon}. \tag{1}
\]
In particular \(|B-B|\gg_\varepsilon m^{-2/3}b^{5/3-\varepsilon}\). Constants are independent of heights, \(t,\kappa\); for arithmetic conversion back to a fixed original cubic its fixed denominator is harmless. This is stronger than the whole-level cube exponent for a dense one-roster case; a genuinely sparse old edge mask must still use the mask-sensitive bound in [the weighted cube note](support-full-level-weighted-raw-cube.md) when stronger.

## 2. Points not in cells

The projective leading Fermat cubic is smooth and geometrically irreducible. Its defining homogeneous cubic therefore cannot factor, and by leading terms neither can \(F-t\). There is no nonzero translation stabilizer: \(F(x+v)-F(x)\) would vanish on the irreducible \(S_t\), has degree at most two, and its quadratic term is \(3\sum_i\epsilon_i v_i x_i^2\), so \(v=0\).

There are no real affine planes in \(S_t\). On a parametrized 2-plane the cubic leading identity is an identity between signed cubes of four real binary linear forms. Cubes of at most four pairwise projectively distinct binary forms are independent (Vandermonde in a generic projective chart). To have two independent directions, there must be exactly two groups each of two proportional nonzero forms. Within each group the cancellation of the real cubes makes the signed forms opposites; the quadratic coefficient then forces the corresponding signed affine constants to be opposites (absorb the original \(\epsilon_i\) into both the linear form and constant). Both pairs cancel identically, including their linear terms, forcing \(t=0\).

Here is the wall estimate used below. A fixed-complexity algebraic subset \(Z\subset S_t\) of complex dimension at most two supports on its actual real points \(B_Z\) the estimate
\[
 E_{\rm raw}(B_Z)\ll_{D,\eta}m |B_Z|^{2+\eta}. \tag{2}
\]
Indeed apply the real projection argument from [the weighted cube note](support-full-level-weighted-raw-cube.md) to each real geometrically irreducible surface. A generic linear \(\mathbb R^4\to\mathbb R^3\) projection is finite and makes the image a real irreducible surface of bounded degree, not a plane: if the affine span has dimension at most three take the map injective on it, and if it has dimension four an image plane would put the original component in an affine 3-space. Also choose its kernel away from the finitely many real spans of differences of each noncollinear triple, and from all point differences. Consequently projected point cap on lines is at most \(\max(2,m)\). Original additive equalities imply projected ones. Invoke [Jing–Wu, Theorem 1.1](https://arxiv.org/pdf/2608.14467) on that actual projected point set. Nonreal components contribute their intersections with conjugates, of dimension at most one. A curve has only boundedly many points in the intersection with a generic nonidentical translate by Bézout. Coincident translates between irreducible component pairs, if they exist, form a coset of the translation stabilizer; on a nonline curve there is no nonzero stabilizing translation (its iterates are Zariski dense in the corresponding line, forcing a line component), so only a bounded number of differences are exceptional. For line components, the point cap pays the whole energy directly. Combine the boundedly many components using the Fourier fourth-norm triangle inequality. These are upper bounds for actual points, irrespective of how a wall was selected.

## 3. Two crossings, same original vector

Pick a real linear projection \(\pi:\mathbb R^4\to\mathbb R^3\) injective on the finite \(B\) and with direction outside the leading Fermat cone. It is dominant on complex \(S_t\): on each complex projected fibre the cubic in the kernel coordinate has fixed nonzero leading coefficient, hence a root. For fixed large \(D\), apply [Guth–Katz's point partition theorem](https://arxiv.org/pdf/1011.4105), Theorem 4.1, to \(\pi(B)\). This gives a nonzero real \(g\) of degree at most \(D\), at most \(C D^3\) connected open cells, and at most \(C b D^{-3}\) points in each cell. If the partition is stated in terms of sign regions rather than their connected components, refine each region by connected components: Barone–Basu with \(k'=3,s=1\) ensures \(O(D^3)\) total connected cells, and each inherits the occupancy bound. Write \(X_i\) for their full raw lifts, \(Y=\bigsqcup_i X_i\), and \(B_W\) for the true wall. Dominance ensures \(g\circ\pi\) does not vanish throughout \(S_t\), so the wall has complex dimension at most two and degree \(O(D)\). Apply (2); Minkowski gives \(E(B)\le 8(E(Y)+E(B_W))\).

For any genuine nonzero raw \(v\), \(S_t\cap(S_t+v)\) has real dimension at most two, and is cut out by degree-three polynomials. Apply [Barone–Basu, Theorem 1.1](https://arxiv.org/abs/1104.0636) to the two sign polynomials \(g(\pi x),g(\pi(x-v))\) on this intersection. There are \(O(D^2)\) connected components across their strictly nonzero signs, **with constant independent of \(D\)**. On each component \(\pi x,\pi(x-v)\) stay in fixed ordered open cells. Thus at most \(O(D^2)\) ordered cell pairs \((i,j)\) can satisfy \(r_{X_i-X_j}(v)>0\). The signs alone need not identify one cell; using connected components is what proves the statement.

Cauchy in those ordered pairs, separately for each nonzero \(v\), gives
\[
 E(Y)\le b^2+C D^2\sum_{i,j,v}r_{X_i-X_j}(v)^2.
\]
Now exchange the two inner differences, exactly, on the same physical four-coordinate vectors:
\[
 \sum_{i,j,v}r_{X_i-X_j}(v)^2
 =\sum_u\left(\sum_i r_{X_i-X_i}(u)\right)^2.
\]
Here the zero term is at most \(b^2\), and for \(u\ne0\) use the **same** crossing bound restricted to \(i=j\), followed by Cauchy. This gives
\[
 E(B)\le C_{D,\eta}m b^{2+\eta}+C_0D^4\sum_i E(X_i), \tag{3}
\]
where \(C_0\) is absolute and independent of \(D\). This is the two-crossing idea of [Jing–Wu, §3](https://arxiv.org/pdf/2608.14467); (3) concerns a different ambient dimension and is derived here, not invoked as their theorem.

## 4. Induction and old-input accounting

If \(b\le m\), use \(b^3\). Otherwise \(m b^{2+\varepsilon/2}\le m^{2/3} b^{7/3+\varepsilon}\). The induction term in (3) has gain \(D^4D^3(D^{-3})^{7/3+\varepsilon}=D^{-3\varepsilon}\), up to a constant independent of \(D\); fix one \(D\) large enough to make this \(<1/2\). Apply induction with the same upper cap \(m\) to \(X_i\), and absorb the resulting wall constant, now depending only on \(\varepsilon\). This proves (1). For real noninteger sets the Minkowski argument is on the compact dual of the finitely generated additive group of the points; no discretization is needed.

For arbitrary original complex weights on \(B\), order their magnitudes, or group by dyadic **rank** (not coefficient size). Minkowski and (1) imply
\[
 \|\widehat w\|_4
 \ll_\varepsilon m^{1/6} b^{1/12+\varepsilon}\|w\|_2 .
\]
Indeed on a rank block \([2^j,2^{j+1})\), the sup norm is at most \(2^{-j/2}\|w\|_2\), and the block restricted estimate is at most \(C m^{1/6}2^{j(7/12+\varepsilon)}\) times that. Summing a geometric series incurs no weight-height assumption. For a masked pair of actual rosters \(c(x,y)\le a(x)b(y)\), the vector energy is bounded by the unmasked absolute pair energy, then by \(\|\widehat a\|_4^2\|\widehat b\|_4^2\). This is a valid upper at the original weights but does **not** preserve a small masked mass gain \(W=\sum c\); use the independent \(W\)-sensitive cube bound for that. Neither upper asserts a positive coherent signed lower.

Whole-level \(m\) cannot be read from the fixed-ordinary-defect classification. The original full-level varying-defect lines really exist in the nonpure case. The [weighted cube note](support-full-level-weighted-raw-cube.md) proves the appropriate full-level rich-line removal, deleting \(O(M^\epsilon n^4/m_0^2)\) genuine rows over all actual levels, while the pure case uses the separate whole-level affine-line cut. On a true level of width \(U\) after the rich-line cut, (1) costs \(M^\epsilon m_0^{2/3}U^{7/3+\epsilon}\); there is no assumed fixed direction or signed-to-positive transfer.

The remaining missing input is a lower for this **full** exact raw-difference energy (or a comparably strong original-prime sibling), not matching one or two marginal gap inventories. See [the genuine old circulation regression](support-old-circulation-raw-shift-barrier.md).

The primary references and the connected-cell, wall, exchange and induction steps were independently rechecked. For the old pair-masked setting, [parallel-line edge pricing](support-native-parallel-line-edge-trim.md) can remove the line cap from the separate \(W\)-sensitive cube bound, not from (1) for an unmasked full roster.
