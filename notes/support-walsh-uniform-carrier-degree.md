# Bounded-degree compression of genuinely rich score surfaces

This improves the **positive carrier** arm of the [Walsh prescribed-horizontal dichotomy](original-robust-walsh-prescribed-horizontal-dichotomy.md): a growing-degree surface cannot carry a genuinely wide true roster by splitting into small raw curves in every actual head. The surviving main problem now includes *bounded-degree* two-line/multiple-slope carriers without any coefficient-height bound. This does not exclude those carriers, price prime-vector names, or prove the main theorem.

## 1. Arithmetic statement

Fix real exact \(t\ne0\), strict positive injective depressed cubic \(f(z)=z^3+\kappa z\), and \(A\subset[-M,M]\) of \(n\) admissible actual roots. On true private rows write
\[
  j=x-y\ne0,\quad k=u-v\ne0,\quad
  g=f(x)-f(y),\qquad f(u)-f(v)=g-t .
\]
The two actual chord scores are nonzero. A fixed such score has \(M^{o(1)}\) actual chord representations, by the elementary factorization into raw gap and quadratic cofactor. A fixed actual head therefore has at most \(M^{o(1)}n\) true complete rows at this \(t\).

For every \(\varepsilon>0\) there exist constants \(d_\varepsilon,C_\varepsilon\) with the following property. For a nonzero supplied surface polynomial \(F(J,K,G)\) of total degree \(D\) (arbitrary complex coefficients), discard all its absolutely irreducible components of degree at most \(d_\varepsilon\). The actual true rows on what remains satisfy
\[
     \#\{\text{such true rows}\}\ll_\varepsilon M^\varepsilon
                                           (1+D)^{C_\varepsilon}n .       \tag{1}
\]
More precisely, after lifting the supplied score surface to the original raw coordinates, the omitted bad raw components have this bound, and every remaining irreducible raw component itself has bounded degree. The proof yields \(d_\varepsilon=324 d_0^2\) for a suitable fixed projected curve cutoff \(d_0=d_0(\varepsilon)\).

Thus on \(U\ge n^{1+\delta}\) genuine same-level rows, \(M\le n^C\), \(D=(\log M)^{O(1)}\), choose \(\varepsilon\) with \(C\varepsilon<\delta\). If a near-full portion is on an arbitrary Walsh carrier, its high-degree components lose a power on those same original rows. No assertion is made that all the remaining bounded-degree components are identical between different \(t\)'s. If original degree is a power rather than a polylogarithm, (1) is usable only when that power pays the displayed \(D^{C_\varepsilon}\).

## 2. An elementary degree lemma for raw surfaces

Let \(X\subset\mathbb A^m_{\mathbb C}\) be an irreducible affine surface, with all its coordinate functions \(x_i\) nonconstant. Suppose that in the *geometric generic* affine hyperplane fibre of every \(x_i\), some irreducible component has degree at most \(b\). Then
\[
                              \deg X\le m b^2 .                        \tag{2}
\]
Here is why many small curves in each parallel slice cannot hide a large degree. The absolute components of the generic fibre of \(x_i\) are conjugate over \(\mathbb C(x_i)\), by irreducibility; hence all have degree at most \(b\). Let \(m_i\) be their number, equivalently the degree of the algebraic closure of \(\mathbb C(x_i)\) inside \(\mathbb C(X)\) over \(\mathbb C(x_i)\) (characteristic zero). Choose a different coordinate \(x_\ell\) algebraically independent of \(x_i\), which exists since the coordinates generate a function field of transcendence degree two. A generic geometric component \(C_\ell\) of \(x_\ell=\mathrm{const}\) with \(x_i\) nonconstant dominates the curve of this finite algebraic extension (the Stein factor, defined on a dense open). The condition that \(x_i\) varies follows from the independence, and one can choose the fibre generically to meet that dense open. Therefore
\[
                       m_i\le\deg(x_i|_{C_\ell})\le\deg C_\ell\le b .
\]
The last inequality is by intersecting the affine curve with an \(x_i\)-coordinate hyperplane. Thus the entire generic affine \(x_i\)-slice has degree at most \(b^2\).

One must still account for **curves at infinity**, since a parallel family of coordinate hyperplanes can have fixed components there. On the normalization of the projective closure of \(X\), let \(w\) be the homogenizing coordinate and use the pullback hyperplane line bundle to measure degrees. The divisor of \(w\) has degree \(\deg X\). For an infinity prime curve \(L\) of multiplicity \(e_L=v_L(w)\), the fixed contribution of \(L\) in \(\operatorname{div}(x_i-cw)\) at generic \(c\) is \(\min(v_L(x_i),e_L)\). At least one homogeneous \(x_i\) does not vanish generically along \(L\), so that coordinate pencil loses **none** of this \(e_L\) contribution. Summing the degrees of the movable parts of all coordinate pencils therefore counts at least \(\sum_L e_L\deg L=\deg X\). Their degrees are exactly the degrees of the generic affine slices (the normalization is finite birational, and these generic curves are generically reduced off the singular locus). This proves (2), without assuming a favorable projection position at infinity.

## 3. Pay the exceptional heads without a coefficient-height loss

Lift one absolutely irreducible score component to the actual raw locus
\[
 f(x)-f(y)-f(u)+f(v)=t,\qquad
 F(x-y,u-v,f(x)-f(y))=0 .
\]
Its raw components meeting \(jk\ne0\) are surfaces of degree at most \(9D\). Indeed the leading cubic of the first equation is the smooth Fermat cubic in projective three-space and irreducible, hence the first polynomial is absolutely irreducible. Its map to \((j,k,g)\) is dominant (on \(jk\ne0\), independent square-root choices of the two midpoints solve for the four roots), so the second equation is proper. The same map is finite on \(jk\ne0\); every raw surface component there dominates the score component. Coordinate-constant raw components are already paid by one actual head, so consider another irreducible raw \(X\).

For each actual coordinate \(Z\in\{x,y,u,v\}\), project \(X\) linearly to the closure \(Y\) of \((Z,J,K)\). It is an irreducible **hypersurface** of degree \(\le\deg X\), since on \(JK\ne0\) the linear projection is finite: the selected head and its own gap read its chord and score, and the opposite chord's midpoint satisfies the monic quadratic obtained from
\[
             3K(u+v)^2=4(g-t)-K^3-4\kappa K                         \tag{3}
\]
(or the swapped version). On this open set the map to its image closure is finite surjective (finite maps are closed), including after taking a geometric generic coordinate fibre. Write \(Y=P(Z,J,K)=0\), no coefficient size assumed.

Here is the needed **effective finite exceptions** claim. If the generic plane polynomial \(P(Z,J,K)\) in \((J,K)\) has no absolute factor of degree \(1,\dots,d_0\) meeting \(JK\ne0\), then all but \(D^{O_{d_0}(1)}\) distinct values of \(Z\) share that property. Separately pay the \(O(D)\) values where the slice becomes identically zero or drops the generic highest degree. To prove the claim, homogenize the slice to its generic degree \(d\le9D\) in three plane coordinates \(J,K,W\). For each fixed \(e\le d_0\) parameterize nonzero homogeneous \(B\) of degree \(e\) by its projective coefficients; their number is **fixed**. Multiplication by \(B\) from degree-\((d-e)\) forms to degree-\(d\) forms is injective. Divisibility of the slice by \(B\) is therefore equivalent to vanishing of the augmented rank minors with the slice as its extra column. Their sizes are \(O(D^2)\), and their degrees in \(Z\) and the coefficients of \(B\) are \(O(D^2+D)\). No quotient coefficients of degree growing with \(d\) are kept as variables. Exclude the finite set of monomial \(B\)'s in \(J,K,W\), which have only forbidden factors. Any remaining \(B\) gives an absolute low-degree component on the physical open set, and conversely. Cover the fixed projective parameter space by fixed many affine charts. Generalized Bézout in this fixed dimension bounds the degrees and number of irreducible components of the incidence by \(D^{O_{d_0}(1)}\), independent of the number of minors. If the generic projection to \(Z\) is empty, each irreducible component of the permitted constructible locus has a single \(Z\)-value; nonempty open pieces don't create additional components. This proves the claim with no arithmetic-specialization or coefficient-height premise.

When this generic absence holds for any one coordinate, the exceptional actual heads cost \(M^{o(1)}D^{O_{d_0}(1)} n\). At all other actual heads, the physical integer points \((j,k)\) lie on components of degree \(e>d_0\) and coordinate height \(O(M)\). Apply the uniform [Binyamini–Cluckers–Novikov, Theorem 1](https://arxiv.org/html/2302.04209v2) rational-plane-curve estimate \(O(e^2 M^{2/e}\log^{O(1)}M)\). A geometric component not defined over \(\mathbb Q\) has at most \(e^2\) rational points: more would force its degree-\(e\) evaluation kernel one-dimensional by Bézout, making its defining form rational. Each gap pair gives at most two true lifts on this fixed head by (3). Choose \(d_0\) so that \(2/d_0\) is comfortably below \(\varepsilon\); then sum \(\sum e^2\le(9D)^2\) at each head, and sum the at most \(n\) genuine heads. This pays \(X\) as in (1). This use of BCN is on the literal low-height **gap** coordinates, not the cubic score, and needs no degree-preserving projection of integer points from a high-height raw space.

If no coordinate had generic absence, for **each** coordinate some generic projected plane component of degree \(\le d_0\) meets \(JK\ne0\). Its preimage in the geometric generic raw fibre contains a curve component of degree at most \(3d_0\): in coordinates consisting of the two gaps and the opposite midpoint or raw head, the real equations are a cylinder over that plane component and the degree-three equation (3), a proper intersection on the open set. The chosen raw head and its mate are recovered linearly. Apply (2) to get \(\deg X\le4(3d_0)^2\). Finally the polynomial map to the score surface has degree at most three; generic two hyperplane pullbacks and Bézout give score-image degree \(\le9\deg X\). Hence an original geometrically irreducible score component above \(324 d_0^2\) cannot have any unpaid raw component. Summing over all raw components of the original supplied carrier costs only a polynomial in \(D\). This proves (1).

The estimate is in raw row units; multiplying by the true opposite dyad mass or applying the original comparable-weight convention does not add new candidate levels, heads, or prime labels. In particular, the result does not justify replacing a different row's actual chosen curve by one abstract universal equation.

[Regression](../experiments/support-walsh-uniform-carrier-degree.js) tests the fixed-degree-factor augmented rank criterion on a family with an isolated non-axis factor only at a special parameter, including forbidden axis-factor controls; and tests all four literal raw-head/plane-gap lifts on finite genuine cubic tuples. It is a verification of the algebraic bookkeeping, not a numerical proof of the Stein-factor/degree or BCN statements.
