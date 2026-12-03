# C01 checkpoint — all two-port algebraic exceptions occupy only O(n) physical boundaries at a fixed critical center

**Status: PROVED exceptional-boundary sparsity + generic joint-spectrum forcing. Scalar eighth remains OPEN at the global quartet placement.**

The generic two-port theorem proves that, for two fixed physical source ports,
one prescribed pair
\[
(Z,Q)
=
(\text{total B04 voltage},\ \text{B09 quotient phase})
\]
has absolute bounded walk fibre away from several algebraic exceptional
conditions.

At a fixed critical center those apparent exceptions are much smaller than
the current handoff suggests.

Fix the two source chords supplied by the critical center:
\[
c_i=(x_i,y_i),\qquad
j_i=x_i-y_i\ne0,
\qquad i=1,2.
\]

Let the ordered physical graph boundary be
\[
(a_1,a_2)\in A^2.
\]

Then all boundary pairs on which the two-port \((Z,Q)\) map can have a
positive-dimensional fibre form a set of size
\[
\boxed{O_P(n).}
\tag{1}
\]

Since one fixed boundary supports at most
\[
n^{2+o(1)}
\]
actual two-port walks, all exceptional boundaries together support at most
\[
\boxed{n^{3+o(1)}}
\tag{2}
\]
walks.

But critical matching-cover saturation gives one center with
\[
\boxed{
W_{q_*}\ge n^{4-2\varepsilon-o(1)}.
}
\tag{3}
\]

For every fixed
\[
0<\varepsilon<\frac12,
\]
(2) is negligible relative to (3).  Hence a polynomially dominant part of
the critical center lies on **generic physical boundaries**, and one generic
boundary carries
\[
\boxed{
n^{2-2\varepsilon-o(1)}
}
\tag{4}
\]
walks on which the existing joint \((Z,Q)\) map has bounded fibre.

Thus the critical branch cannot hide on the old pole/non-birational/alignment
exceptions.

---

## 1. One-port notation

Work with
\[
P_\kappa(X)=X^3+\kappa X
\]
over a good prime of characteristic \(>3\).

Fix one source chord
\[
c=(x,y),\qquad
j=x-y\ne0,
\qquad
g=P_\kappa(x)-P_\kappa(y)\ne0,
\]
and one boundary endpoint \(a\).

For target chord
\[
d(v)=(a,v),
\]
the genuine level-weighted voltage is
\[
\zeta(v)
=
\frac{(a-v)\bigl(g-P_\kappa(a)+P_\kappa(v)\bigr)}
{v-a+j}.
\tag{5}
\]

The actual B09 quotient phase has the form
\[
\nu(v)
=
\frac{P_\kappa(a)-P_\kappa(x)}{gj}\,
\frac{N(v)}{D(v)},
\tag{6}
\]
where
\[
N(v)
=
j^2Q(a,v)-g(a-v),
\tag{7}
\]
\[
D(v)
=
(a-x)Q(v,y)-(v-y)Q(a,x),
\tag{8}
\]
and
\[
Q(u,w)=u^2+uw+w^2+\kappa.
\]

Both \(N,D\) have degree at most two.

---

## 2. Pole cancellation of zeta occurs for only two boundary endpoints

Polynomial division of (5) gives
\[
\zeta(v)
=
-v^3+jv^2+\cdots
-
\frac{j\,\mathcal R(c,a)}{v-a+j},
\tag{9}
\]
with
\[
\boxed{
\mathcal R(c,a)
=
3a^2j-3aj^2-g+j^3+j\kappa.
}
\tag{10}
\]

For fixed source chord \(c\), this is a genuine quadratic polynomial in
\(a\), because
\[
j\ne0.
\]

Hence
\[
\boxed{
\#\{a:\mathcal R(c,a)=0\}\le2.
}
\tag{11}
\]

Outside those two values, \(\zeta\) has pole divisor
\[
3(\infty)+(a-j).
\tag{12}
\]

At a pole-cancellation endpoint, \(\zeta\) is a cubic polynomial.

---

## 3. The quotient phase is constant for only O(1) boundary endpoints

If
\[
P_\kappa(a)=P_\kappa(x),
\tag{13}
\]
the scalar prefactor in (6) vanishes.  For fixed \(x\), equation (13) has at
most three values of \(a\).

Assume now
\[
P_\kappa(a)\ne P_\kappa(x).
\]

Then \(\nu\) is constant exactly when the two quadratics \(N,D\) are
proportional.

If
\[
a=x,
\]
the denominator has degree at most one while \(N\) has leading coefficient
\[
j^2\ne0,
\]
so proportionality is impossible.

For
\[
a\ne x,
\]
equating the quadratic ratios gives two cross-coefficient equations.  They
factor as
\[
\boxed{
(a-y)j\,
\bigl(
2aj+\kappa+x^2+2xy
\bigr)
=0,
}
\tag{14}
\]
and
\[
\boxed{
(a-y)j\,
\Bigl(
a^2x-a^2y-a\kappa-2ax^2-ay^2
+\kappa x-\kappa y+x^3-2x^2y+xy^2
\Bigr)
=0.
}
\tag{15}
\]

Thus one constant-phase endpoint is
\[
a=y.
\]

If
\[
a\ne y,
\]
the remaining two equations have resultant in \(a\)
\[
\boxed{
3(\kappa+3x^2)\,j\,(\kappa+x^2+2y^2).
}
\tag{16}
\]

Since \(j\ne0\), simultaneous vanishing can occur only when the fixed source
chord lies on one of the two source exceptional conditions
\[
\kappa+3x^2=0,
\qquad
\kappa+x^2+2y^2=0.
\tag{17}
\]

Even then, (14) is linear in \(a\) with coefficient \(2j\ne0\), so it gives
at most one additional boundary endpoint.

Therefore for one fixed source chord,
\[
\boxed{
\#\{a:\nu_{c,a}\text{ is constant}\}
\le O(1).
}
\tag{18}
\]

A crude absolute bound \(5\) suffices.

---

## 4. If nu is nonconstant, the one-port map (zeta,nu) is automatically birational

Let
\[
K_{c,a}
=
\mathbf k(\zeta,\nu)
\subset
\mathbf k(v).
\]

Assume \(\nu\) is nonconstant.

Its rational degree is at most two.

### Pole-cancellation case

If
\[
\mathcal R(c,a)=0,
\]
then \(\zeta\) is a cubic polynomial. Hence
\[
[\mathbf k(v):K_{c,a}]
\]
divides both \(3\) and \(\deg\nu\in\{1,2\}\).

Therefore
\[
\boxed{
[\mathbf k(v):K_{c,a}]=1.
}
\tag{19}
\]

### Non-pole-cancellation case

If
\[
\mathcal R(c,a)\ne0,
\]
then \(\deg\zeta=4\) with pole divisor (12).

If
\[
[\mathbf k(v):K_{c,a}]=2,
\]
the separable quadratic extension has a nontrivial Möbius involution
\[
\sigma\in\operatorname{PGL}_2
\]
fixing both \(\zeta\) and \(\nu\).

Since the two poles of \(\zeta\) have different multiplicities, \(\sigma\)
must fix both
\[
\infty,\qquad a-j.
\]

Thus \(\sigma\) is affine and fixes \(a-j\).  A nontrivial involution in odd
characteristic must have linear coefficient \(-1\).

But
\[
\zeta(v)=-v^3+O(v^2)
\qquad(v\to\infty),
\]
so
\[
\zeta(\sigma(v))
=+v^3+O(v^2),
\]
contradicting
\[
\zeta\circ\sigma=\zeta.
\]

Hence the quadratic case is impossible:
\[
\boxed{
[\mathbf k(v):K_{c,a}]=1.
}
\tag{20}
\]

So the previously named single-port “non-birational locus” contributes
nothing beyond the already-classified constant-phase endpoints.

---

## 5. Positive-dimensional two-port fibres force sparse boundary alignment

Take the two fixed center ports
\[
(c_1,a_1),\qquad(c_2,a_2).
\]

Assume both quotient phases are nonconstant and both pole residues are
nonzero.  Then both single-port label maps are birational.

A positive-dimensional fibre of fixed total walk labels
\[
Z=\epsilon_1\zeta_1+\epsilon_2\zeta_2,
\]
\[
Q=\nu_1^{\epsilon_1}\nu_2^{\epsilon_2}
\]
therefore identifies the two normalized port curves by a Möbius
automorphism.

Pole multiplicities force that automorphism to be affine.  Comparing the
cubic and quadratic terms gives the already-derived alignment
\[
\boxed{
A^3=s:=-\epsilon_1\epsilon_2,
}
\tag{21}
\]
\[
\boxed{
3Aa_1-3a_2+4j_2-4Aj_1=0.
}
\tag{22}
\]

For each physical \(a_1\) and each of the at most three cube roots \(A\),
equation (22) determines \(a_2\) uniquely.

Hence the alignment locus contains at most
\[
\boxed{3n}
\tag{23}
\]
physical ordered boundary pairs.

If one port lies on the pole-cancellation set (11), then that port has only
two possible boundary endpoints, so those boundary pairs already lie in an
\(O(n)\) family and need not be included in the alignment analysis.

Likewise a constant-phase port from (18) contributes only \(O(n)\) boundary
pairs.

Combining:
\[
\boxed{
\#\{\text{exceptional ordered physical boundaries}\}
\le O_P(n).
}
\tag{24}
\]

---

## 6. Exceptional boundaries cannot carry critical-center mass

For one fixed center and one fixed ordered boundary, each of the two ports
has at most \(n\) physical companion roots, up to standard subpower
provenance.

Therefore
\[
\boxed{
|\mathcal W_{q,\beta}|
\le
n^{2+o(1)}.
}
\tag{25}
\]

By (24), all exceptional boundaries together support at most
\[
\boxed{
n^{3+o(1)}
}
\tag{26}
\]
walks.

Critical saturation gives
\[
W_{q_*}
\ge
n^{4-2\varepsilon-o(1)}.
\]

For
\[
\varepsilon<1/2,
\]
the exceptional contribution (26) is lower order. Thus
\[
\boxed{
W_{q_*}^{\rm generic}
\ge
n^{4-2\varepsilon-o(1)}.
}
\tag{27}
\]

There are at most \(n^2\) ordered boundaries, so one **generic** boundary
\(\beta_*\) satisfies
\[
\boxed{
|\mathcal W_{q_*,\beta_*}^{\rm generic}|
\ge
n^{2-2\varepsilon-o(1)}.
}
\tag{28}
\]

On this boundary, one prescribed existing physical label pair
\[
(Z,Q)
\]
has only
\[
O_P(1)
\]
geometric walk realizations and \(M^{o(1)}\) physical realizations.

---

## 7. Legal joint-spectrum Bessel bound on the generic critical book

For arbitrary complex walk coefficients \(a_W\), push them to the existing
joint physical label:
\[
F(Z,Q)
=
\sum_{W:\operatorname{label}(W)=(Z,Q)}a_W.
\]

The bounded generic fibre gives
\[
\boxed{
\sum_{Z,Q}|F(Z,Q)|^2
\le
M^{o(1)}
\sum_W|a_W|^2.
}
\tag{29}
\]

Now use the already-existing additive voltage frequency \(\xi\) and
multiplicative quotient-phase character \(\chi\):
\[
\widehat F(\xi,\chi)
=
\sum_{Z,Q}
F(Z,Q)e_p(\xi Z)\chi(Q).
\]

Normalized Plancherel is exact:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\widehat F(\xi,\chi)|^2
=
\sum_{Z,Q}|F(Z,Q)|^2
\le
M^{o(1)}
\sum_W|a_W|^2.
}
\tag{30}
\]

Thus the generic critical fixed-center/fixed-boundary book enters the
**existing** joint \((\xi,\chi)\) spectral state with no replication loss and
no new projector.

The remaining scalar issue is the higher collision / quartet placement of
these legal joint-spectrum coordinates, not any local two-port fibre.

---

## 8. Consequence

The critical edge-uniform line now has the stronger inverse chain
\[
\boxed{
\text{critical saturation}
\Rightarrow
\text{fixed center}
\Rightarrow
\text{generic fixed boundary}
\Rightarrow
\text{bounded-fibre existing }(Z,Q)\text{ spectrum}.
}
\]

All previously listed two-port local algebraic exceptions are too sparse in
physical boundary space to carry a near-critical center.

Therefore no further local port/boundary fibre theorem is needed on this
branch.

The next theorem must use (30) **inside the true quartic/joint collision
moment**, with the original reciprocal-row weights and the native
difference-state/axis corrections retained.

No global STATUS/HANDOFF edit is made.
