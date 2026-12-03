# C02 checkpoint — bounded-degree isogenous pair-score rows are baseline outside the pure-cubic branch

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED elliptic isogeny sparsity for the non-pure depressed cubic. Scalar eighth remains OPEN; the pure-cubic branch is explicitly exceptional.

Continue the smooth-row reduction from
\`c02-pair-score-row-elliptic-classification.md\`
and
\`c02-singular-pair-score-rows-baseline-paid.md\`.

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
a smooth pair-score row is
\[
\mathcal C_\Lambda:
\qquad
X^3+Y^3+\kappa(X+Y)=\Lambda.
\]

Assume
\[
\boxed{\kappa\ne0.}
\]

Then the geometric \(j\)-invariant of \(\mathcal C_\Lambda\) is
\[
\boxed{
j(\Lambda)
=
-\frac{4096\,\kappa^6}
{\Lambda^2(16\kappa^3+27\Lambda^2)}.
}
\tag{1}
\]

Consequently the map
\[
\Lambda\longmapsto j(\Lambda)
\]
has absolute bounded fibres.

More strongly, for every fixed degree bound \(D\), one row has only
\[
\boxed{O_D(1)}
\tag{2}
\]
other smooth rows which are connected to it by an isogeny of degree at most
\(D\) over the algebraic closure.

Therefore, in one canonical \((p,q)\) CRT matrix, all ordered p-row pairs
admitting a bounded-degree elliptic isogeny number only
\[
O_D(p).
\]
Each row pair supports at most \(q^2\) zero-curl rectangles, so the entire
bounded-isogeny sector is
\[
\boxed{
O_D(pq^2)=n^{3+o(1)}.
}
\tag{3}
\]

It is negligible against the canonical
\[
n^{3+\delta-o(1)}
\]
fixed-power excess.

Hence for every fixed non-pure cubic, all sufficiently large canonical
primes may be restricted to heavy strips whose two p-score elliptic curves
are **not connected by any bounded-degree isogeny**.

This is a carrier payment only for **actual bounded-degree isogeny /
graph-type genus-one relations**.  It must not be applied to an arbitrary
bounded-degree correspondence in the product of the two elliptic rows.

A general fixed-bidegree curve
[
Gammasubset E_1	imes E_2
]
may have finite projections to both non-isogenous elliptic curves while its
normalization has genus (>1).  Thus the valid use of this checkpoint
requires an extra condition such as:

- one projection has degree one / the relation is graph-type;
- the normalization has genus one;
- the relation is a coset of an elliptic subgroup;
- or the physical equations otherwise produce a genuine isogeny.

Main's native-Mellin fibre-product bridge supplies exactly such a legal
split: its live components have projection degrees at most six; genus zero
is impossible; and a genus-one component yields a row isogeny of degree at
most (36), so that branch is paid here.  The genus-(ge2) component is
not paid by this theorem.

The pure cubic
\[
\kappa=0
\]
is a genuine exception: every smooth nonzero row has \(j=0\).  On the
retained inert prime pool the cube map is bijective, so the rows are cubic
twists of the same Fermat curve and are geometrically isomorphic (indeed
isomorphic after the available cube scaling).  Thus no row-isogeny sparsity
can be claimed there.

The remaining global problem splits cleanly:

1. **non-pure cubic:** prove high whole-book relative-label energy forces a
   bounded-degree row correspondence; then (3) closes it;
2. **pure cubic:** use the extra \(\mu_3\)/homogeneity structure rather than
   an isogeny-count argument.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.

---

## 1. Quartic model of the pair-score row

Put
\[
s=X+Y,\qquad d=X-Y.
\]
Then
\[
X^3+Y^3
=
\frac{s^3+3sd^2}{4}.
\]

Equation
\[
X^3+Y^3+\kappa(X+Y)=\Lambda
\]
becomes
\[
s^3+3sd^2+4\kappa s-4\Lambda=0.
\]

Set
\[
Y_1=3sd.
\]
Then
\[
\boxed{
Y_1^2
=
-3s^4-12\kappa s^2+12\Lambda s.
}
\tag{4}
\]

This is a binary quartic model of the same genus-one curve on the smooth
rows.

For
\[
f(s)=as^4+bs^3+cs^2+ds+e
\]
use the standard invariants
\[
I=12ae-3bd+c^2,
\]
\[
J=72ace+9bcd-27ad^2-27b^2e-2c^3.
\]

Here
\[
a=-3,\quad b=0,\quad c=-12\kappa,\quad d=12\Lambda,\quad e=0,
\]
so
\[
\boxed{I=144\kappa^2}
\tag{5}
\]
and
\[
\boxed{
J=432(8\kappa^3+27\Lambda^2).
}
\tag{6}
\]

Also
\[
\boxed{
4I^3-J^2
=
-5038848\,
\Lambda^2(16\kappa^3+27\Lambda^2).
}
\tag{7}
\]

The zeros in (7) are exactly the singular rows already isolated in the
preceding checkpoint.

---

## 2. j-invariant

For a binary quartic, with
\[
\Delta_{\rm quartic}=(4I^3-J^2)/27,
\]
the associated elliptic curve has
\[
j
=
\frac{256 I^3}{\Delta_{\rm quartic}}
=
\frac{6912 I^3}{4I^3-J^2}.
\]

Insert (5)--(7):
\[
\boxed{
j(\Lambda)
=
-\frac{4096\kappa^6}
{\Lambda^2(16\kappa^3+27\Lambda^2)}.
}
\tag{8}
\]

When \(\kappa=0\), this gives \(j=0\) on every smooth nonzero row, exactly
the pure-cubic exception.

Assume below \(\kappa\ne0\).

---

## 3. Isomorphism fibres are bounded

If two smooth rows have equal \(j\)-invariant, (8) gives
\[
\Lambda_1^2
(16\kappa^3+27\Lambda_1^2)
=
\Lambda_2^2
(16\kappa^3+27\Lambda_2^2).
\]

Factor:
\[
\boxed{
(\Lambda_1^2-\Lambda_2^2)
\bigl(
16\kappa^3+27(\Lambda_1^2+\Lambda_2^2)
\bigr)
=0.
}
\tag{9}
\]

Thus for one fixed \(\Lambda_1\), there are only \(O(1)\) possible
\(\Lambda_2\).

So one geometric isomorphism class contains only \(O(1)\) p-score rows.

---

## 4. Bounded-degree isogeny fibres are bounded

Fix
\[
1\le m\le D
\]
with \(D\) independent of \(p\).

For sufficiently large \(p>D\), a degree-\(m\) cyclic isogeny between two
elliptic curves forces their \(j\)-invariants to satisfy the classical
modular polynomial
\[
\Phi_m(j_1,j_2)=0.
\tag{10}
\]

For fixed \(j_1\), equation (10) has
\[
O_m(1)
\]
possible values of \(j_2\).

Equation (8) is a rational map of bounded degree in \(\Lambda_2\), so each
such \(j_2\) lifts to only \(O(1)\) row parameters.

Hence one fixed row has
\[
O_m(1)
\]
degree-\(m\) isogenous row partners.

Summing
\[
m\le D
\]
gives (2).

A general nonconstant **morphism between smooth genus-one curves** is a
translation composed with an isogeny.

This does **not** extend automatically to an arbitrary bounded-degree
correspondence with generically finite projections.  Such a correspondence
may have normalization of genus (>1), and maps from its Jacobian to both
elliptic rows do not imply a homomorphism between the two rows.

Therefore the conclusion of this section applies only when the carrier has
been shown independently to be graph-type / genus one / elliptic-subgroup
type, or otherwise to induce a genuine bounded-degree isogeny.

---

## 5. Canonical rectangle payment

There are \(p\) p-score rows.

By (2), the total number of ordered row pairs linked by a degree-\(\le D\)
isogeny is
\[
O_D(p).
\tag{11}
\]

For one fixed row pair, the one-pair-per-cell CRT matrix has at most \(q\)
common columns.  Therefore it supports at most
\[
q^2
\]
ordered zero-curl column pairs, even before imposing the exact vertical
level.

Hence
\[
\boxed{
R_{\le D\text{-isog}}
\ll_D
p q^2.
}
\tag{12}
\]

At
\[
p,q\asymp n,
\]
\[
R_{\le D\text{-isog}}
\ll_D
n^{3+o(1)}.
\]

This proves (3).

---

## 6. Pure cubic exception

When
\[
\kappa=0,
\]
the row equation is
\[
X^3+Y^3=\Lambda.
\]

For every nonzero \(\Lambda\), choose a cube root
\[
u^3=\Lambda.
\]
On the retained prime pool
\[
p\equiv2\pmod3,
\]
the cube map on \(\mathbf F_p^\times\) is bijective, so \(u\in\mathbf F_p\).

Scaling
\[
X=uX',\qquad Y=uY'
\]
identifies the row with
\[
X'^3+Y'^3=1.
\]

Thus all smooth nonzero rows are already isomorphic over the residue field.
No analogue of (11) is possible.

This is not a defect of the argument; it is the genuine homogeneous
symmetry of the pure cubic.

---

## 7. Updated live target

The non-pure cubic branch is now sharply reduced:

\[
\boxed{
\text{power-heavy synchronized strip}
\Longrightarrow
\text{two smooth elliptic p-rows with no bounded-degree isogeny.}
}
\]

Therefore the safe whole-book target is:

> Young-critical companion-aware word energy forces either
> (i) a graph-type / genus-one bounded-degree carrier, or
> (ii) a bounded-degree higher-genus carrier that must be handled by a
> separate arithmetic argument.

Case (i) is paid immediately by (12).  Case (ii) is not covered by this
checkpoint.

For the already-integrated native-Mellin ratio fibre, main proves precisely
this split: the fibre product has projection degrees at most six, genus zero
is impossible, and genus one gives a degree-(le36) row isogeny.  Hence
only its genus-(ge2) branch remains on the non-pure cubic side.

For the pure cubic, the correct replacement must use the common Fermat
homogeneity / \(\mu_3\) structure, not row-isogeny sparsity.
