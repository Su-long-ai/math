# C02 checkpoint — five Laurent coefficients remove the divisorial two-edge Jacobian obstruction

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact rank-cover reduction in two-edge shape space, with an exact symbolic CAS certificate for the only multivariate gcd. Scalar eighth remains OPEN.

C02's shortest-theta germ checkpoint used C01's four-coefficient map
\[
(B_1,L_1,B_2,L_2)\mapsto(c_2,c_5,c_8,c_{11})
\]
for the exact all-unity two-edge composite. Its Jacobian determinant
\[
\Delta_{11}
\]
is nonzero generically, but the remaining shortest-theta branch was placed on the single hypersurface
\[
\Delta_{11}=0.
\]

This checkpoint adds the next natural Laurent coefficient \(c_{14}\). Let
\[
\Delta_{14}
=
\det\frac{\partial(c_2,c_5,c_8,c_{14})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

Then, after removing the already-forbidden zero-companion-gap lanes
\[
B_i+1=\alpha_i=0,
\]
the two Jacobian minors have **no common divisorial factor**:
\[
\boxed{
\gcd(\Delta_{11},\Delta_{14})=1
}
\]
in the live shape coordinate ring, up to the powers of \(B_1B_2\) coming from the standard denominator chart.

Equivalently, the rank-\(<4\) locus of the five-coefficient map
\[
\boxed{
\mathcal J_{2,5}:
(B_1,L_1,B_2,L_2)
\mapsto
(c_2,c_5,c_8,c_{11},c_{14})
}
\]
has codimension at least two on the live two-edge shape space.

So the old \(\Delta_2=0\) hypersurface is not a genuine full-germ exceptional divisor. It is only the degeneracy divisor of one chosen \(4\times4\) coordinate minor. On a Zariski-open dense subset of that divisor, the alternate minor \(\Delta_{14}\) is nonzero and the exact composite germ still has a locally finite shape fibre.

This is valid for every fixed cubic, not only the pure cube.

---

## 1. Exact edge coefficients through \(W^{-14}\)

Use C01 notation
\[
B=\alpha-1,\qquad
K=9a^2t\ne0,\qquad
D_c=3ac-b^2,
\]
and
\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1.
\]

The unit branch
\[
F_{B,L}(W)
=
W+\sum_{m\ge2}d_mW^{-m}
\]
satisfies
\[
A_2\Delta^3+3A_1W\Delta^2+3B(W^2+D_c)\Delta=3K.
\]

Besides the coefficients already recorded by C01, exact recursion gives
\[
d_{12}
=
\frac{D_c^2K
\left(
90A_1^2K^2-10A_2BK^2-3B^4D_c^3
\right)}
{3B^5},
\]
\[
d_{13}
=
\frac{
5A_1D_cK^2
\left(
7A_1^2K^2-2A_2BK^2-3B^4D_c^3
\right)}
{B^7},
\]
and
\[
\boxed{
d_{14}
=
\frac K{3B^9}
\left(
42A_1^4K^4
-21A_1^2A_2BK^4
-210A_1^2B^4D_c^3K^2
+A_2^2B^2K^4
+20A_2B^5D_c^3K^2
+3B^8D_c^6
\right).
}
\tag{1}
\]

Thus \(c_{14}\) is an exact bounded-degree rational function of the two edge shapes, with denominators supported only on \(B_1B_2=0\), already excluded.

---

## 2. General cubic reduces triangularly to the pure-cube coefficient rows

Let \(c_m^{(D_c)}\) denote the Laurent coefficients of the two-edge composite for a general fixed \(D_c\), and \(c_m^{(0)}\) the pure-cube values with the same
\[
(B_1,L_1,B_2,L_2,K).
\]

Direct substitution of the exact edge recursions into the composition law gives the identities
\[
\boxed{
c_2^{(D_c)}=c_2^{(0)},
\qquad
c_5^{(D_c)}=c_5^{(0)},
}
\tag{2}
\]
\[
\boxed{
c_8^{(D_c)}
=
c_8^{(0)}-D_c^3c_2^{(0)},
}
\tag{3}
\]
\[
\boxed{
c_{11}^{(D_c)}
=
c_{11}^{(0)}-10D_c^3c_5^{(0)}.
}
\tag{4}
\]

The coefficients multiplying earlier rows depend only on the fixed cubic, not on the shape variables.

Therefore elementary row operations on the Jacobian show
\[
\boxed{
\Delta_{11}^{(D_c)}
=
\Delta_{11}^{(0)}
}
\tag{5}
\]
for every cubic.

So every irreducible divisorial factor of the original four-coefficient Jacobian is already visible in the pure-cube slice.

The second minor \(\Delta_{14}^{(D_c)}\) is a rational function whose cleared numerator is polynomial in \(D_c\), with coefficients in
\[
\mathbf Q[B_1,L_1,B_2,L_2].
\]
Any shape divisor common to \(\Delta_{11}^{(D_c)}\) and \(\Delta_{14}^{(D_c)}\) over the purely transcendental field \(\mathbf Q(D_c)\) must therefore divide the \(D_c=0\) specialization as well, because \(\Delta_{11}\) is independent of \(D_c\).

Hence it is enough to compute the gcd in the pure-cube slice.

---

## 3. Exact pure-cube gcd certificate

Set
\[
K=1,\qquad D_c=0.
\]
(The nonzero \(K\) only contributes an invertible scalar power to the rank calculation.)

After clearing denominator powers of \(B_1B_2\), exact symbolic computation gives
\[
\Delta_{11}^{(0)}
=
4(B_1+1)(B_2+1)\,H_{18},
\tag{6}
\]
where \(H_{18}\) is a primitive total-degree-18 polynomial.

For the alternate minor,
\[
\Delta_{14}^{(0)}
\]
has primitive numerator of total degree \(22\).

Exact multivariate Euclidean gcd over \(\mathbf Q\) gives
\[
\boxed{
\gcd\!\left(
\operatorname{num}\Delta_{11}^{(0)},
\operatorname{num}\Delta_{14}^{(0)}
\right)
=
(B_1+1)(B_2+1).
}
\tag{7}
\]

No factor \(H_{18}\) survives in the second minor.

The accompanying experiment recomputes:
- the unit-branch recursion through \(d_{14}\);
- the two-edge composition coefficients;
- both \(4\times4\) Jacobian determinants;
- the exact multivariate gcd (7);
- the triangular identities (2)--(4).

The calculation is exact over \(\mathbf Q\); no floating point or finite scan is used.

---

## 4. The common gcd is already outside the live chart

Recall
\[
\alpha_i=B_i+1=\frac{j_i}{r_i}.
\]
The B04 live chart has
\[
r_i\ne0,\qquad j_i\ne0.
\]
Therefore
\[
\boxed{
B_i+1=0
\Longleftrightarrow
\alpha_i=0
\Longleftrightarrow
j_i=0,
}
\]
which is already forbidden.

The other denominator factors
\[
B_i=0
\Longleftrightarrow
\alpha_i=1
\Longleftrightarrow
h_i=0
\]
are likewise outside the live simple chart.

Thus on the retained physical shape space,
\[
\boxed{
V(\Delta_{11})\cap V(\Delta_{14})
\text{ has codimension at least }2.
}
\tag{8}
\]

---

## 5. Consequence for the shortest-theta germ colour

C02 previously proved:

> if \(\Delta_{11}\ne0\), fixed source boundary + fixed exact two-edge composite germ has only \(M^{o(1)}\) physical length-two paths.

The same proof works verbatim with the alternate coordinate chart whenever
\[
\Delta_{14}\ne0,
\]
because a fixed exact germ fixes
\[
(c_2,c_5,c_8,c_{14})
\]
as well.

Hence:
\[
\boxed{
\text{fixed source boundary + fixed exact composite germ}
\Longrightarrow
M^{o(1)}
}
\tag{9}
\]
for every live path whose shape lies outside the codimension-two set
\[
\boxed{
\Delta_{11}=\Delta_{14}=0.
}
\tag{10}
\]

The reverse-boundary version is identical by inversion of the exact path germ.

Therefore the shortest-theta obstruction is strictly smaller than the previous checkpoint stated: a power-size family can fail to be automatically germ-rainbow only if most arms land on the **simultaneous two-minor rank-drop locus** (10), not on one Jacobian hypersurface.

---

## 6. What is and is not closed

**Closed**
- the old single-hypersurface \(\Delta_2=0\) frontier;
- all points of that hypersurface where the \(c_{14}\)-minor is nonzero;
- any claim that the old \(\Delta_2\) is a genuine divisorial full-germ obstruction.

**Still open**
- the simultaneous codimension-two rank-drop locus (10) after pullback to one fixed-boundary physical path-code component.

Ambient codimension two alone does not justify deleting that pullback: a special physical code component could in principle map into it. That must be checked rather than assumed.

---

## 7. Highest-value successor

There are now two sharp options.

1. Add \(c_{17}\) and compute a third independent \(4\times4\) minor. If the common rank-drop ideal becomes codimension at least three, then on the three-dimensional fixed-boundary two-edge path carrier the residual is expected to become zero-dimensional, subject only to an explicit component-containment audit.

2. Pull the pair
\[
(\Delta_{11},\Delta_{14})
\]
through the exact length-two decoder
\[
(X_1,D,Q)\mapsto(B_1,L_1,B_2,L_2)
\]
and prove that no retained irreducible decoder component is contained in both equations.

Either route is now smaller than classifying the original degree-18 hypersurface directly.

No scalar-eighth closure is claimed.
