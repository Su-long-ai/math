# C01 checkpoint — a critical low-doubling broad score plane forces a large one-dimensional low-doubling potential carrier

**Status: PROVED dimension reduction for the broad-score-plane BSG branch. Scalar eighth remains OPEN on the resulting one-dimensional cubic-cover potential set.**

C08's Young/BSG inverse shows that near-saturation of the first non-isometric
three-code map
\[
f\mapsto f*\widetilde f
\]
forces a critical-size low-doubling subset of the genuine three-code support
\[
(C,A,B).
\]

Its remaining rank-two alternatives include the pure broad score plane
\[
C=C_0.
\]

This checkpoint proves that a critical low-doubling carrier on one such plane
cannot remain genuinely two-dimensional.  It forces a large low-doubling
subset of the **one-dimensional physical pair-potential set** at that score.

More precisely, let
\[
\mathcal X\subset
\operatorname{Code}(\mathcal A)\cap\{C=C_0\}
\]
satisfy
\[
|\mathcal X|\ge n^{2-o(1)},
\qquad
|\mathcal X-\mathcal X|
\le n^{o(1)}|\mathcal X|.
\tag{1}
\]
Then there is a set
\[
Y'\subset \mathbf F_p
\]
of genuine pair-potential values with
\[
\boxed{|Y'|\ge n^{1-o(1)}}
\tag{2}
\]
and
\[
\boxed{|Y'-Y'|\le n^{o(1)}|Y'|.}
\tag{3}
\]

Every \(y\in Y'\) is realized by a physical ordered pair
\[
(u,v)\in\mathcal A^2
\]
with
\[
T(u,v)=C_0,
\qquad
\Phi(u,v)=y.
\tag{4}
\]

Thus the live broad-score-plane branch is reduced to:

> a fixed pair score \(C_0\), together with \(n^{1-o(1)}\) physical pair
> potentials of subpower additive doubling.

For \(C_0=0\) this lies in the already-paid double-zero pair-score sector.
Hence the genuinely new branch may assume
\[
\boxed{C_0\ne0.}
\tag{5}
\]

For the depressed cubic the pair-sum \(s=u+v\) and potential \(y\) then obey
a genuine cubic relation
\[
\boxed{
s^3-(3y+2\kappa)s+2C_0=0
}
\tag{6}
\]
after the standard normalization of \(\Phi\).  This is precisely the
irreducible \(S_3\)-type cubic cover appearing in C08's plane analysis.

---

## 1. Fixed score support is Cartesian in the two pair-potential coordinates

Let
\[
\mathcal P_C
=
\{U=(u,v)\in\mathcal A^2:T(U)=C\}
\]
be the physical ordered pair-score fibre and let
\[
Y_C
=
\{\Phi(U):U\in\mathcal P_C\}.
\tag{7}
\]

A conditional record in A01 alternate-pair coordinates is a pair
\[
(U,V)
\]
with
\[
T(U)=T(V)=C.
\]
Its three-code is
\[
(C,\Phi(U),\Phi(V)).
\]

Conversely, any physical ordered pairs \(U=(x,w)\), \(V=(y,z)\) with
\[
T(U)=T(V)=C
\]
satisfy
\[
P(x)+P(w)=P(y)+P(z),
\]
hence
\[
P(x)-P(y)=P(z)-P(w),
\]
so they define an original same-row conditional record, up to the finite
role/orientation conventions and the usual deletions of repeated-root or
non-live atoms.

Therefore the modular three-code support on the score plane is contained in
(and before clean deletions is the natural physical image of)
\[
\boxed{
\{C\}\times Y_C\times Y_C.
}
\tag{8}
\]

All clean-core restrictions only delete points from this Cartesian ambient
set.

---

## 2. The potential set has at most linear size

On the cleaned first-prime root core, \(P\) is injective modulo \(p\).

Fix
\[
u\in\mathcal A.
\]
The equation
\[
P(v)=C-P(u)
\]
determines at most one retained physical root \(v\).

Hence
\[
\boxed{
|\mathcal P_C|\le n
}
\tag{9}
\]
up to the harmless finite/subpower lift convention, and consequently
\[
\boxed{
|Y_C|\le n^{1+o(1)}.
}
\tag{10}
\]

The \((T,\Phi)\) pair-code theorem also gives a bounded reverse fibre
\[
\#\{U:T(U)=C,\Phi(U)=y\}=O_P(1),
\tag{11}
\]
so large subsets of \(Y_C\) represent equally large families of genuine
physical pairs.

---

## 3. A critical plane carrier is dense in a Cartesian product

Assume (1) and put
\[
Y=Y_{C_0}.
\]

From (8),
\[
\mathcal X\subset Y\times Y
\]
after dropping the fixed \(C_0\)-coordinate.

Since
\[
|\mathcal X|\ge n^{2-o(1)}
\]
and
\[
|Y|\le n^{1+o(1)},
\]
we have
\[
\boxed{
|Y|\ge n^{1-o(1)}
}
\tag{12}
\]
and the Cartesian density
\[
\delta
:=
\frac{|\mathcal X|}{|Y|^2}
\]
satisfies
\[
\boxed{\delta=n^{-o(1)}.}
\tag{13}
\]

Write
\[
K=\frac{|\mathcal X-\mathcal X|}{|\mathcal X|}
=n^{o(1)}.
\tag{14}
\]

---

## 4. Dense low-doubling subset of a Cartesian product forces high energy in each coordinate

We use a general elementary lemma.

### Lemma

Let
\[
X\subset A\times B
\]
with
\[
|X|\ge\delta|A||B|
\]
and
\[
|X-X|\le K|X|.
\]
Then
\[
\boxed{
E^+(A)\ge
\frac{\delta^3}{K}|A|^3,
\qquad
E^+(B)\ge
\frac{\delta^3}{K}|B|^3.
}
\tag{15}
\]

### Proof

Cauchy on the difference representation function gives
\[
E^+(X)
\ge
\frac{|X|^4}{|X-X|}
\ge
\frac{|X|^3}{K}.
\tag{16}
\]

Every additive-energy quadruple in \(X\) projects to an additive-energy
quadruple in \(A\).

For one fixed \(A\)-quadruple
\[
a_1-a_2=a_3-a_4
\]
there are at most
\[
|B|^3
\]
compatible choices of
\[
b_1,b_2,b_3,b_4
\]
satisfying
\[
b_1-b_2=b_3-b_4,
\]
because \(b_1,b_2,b_3\) determine \(b_4\).

Therefore
\[
E^+(X)\le E^+(A)|B|^3.
\tag{17}
\]

Using
\[
|X|\ge\delta|A||B|
\]
in (16)--(17),
\[
E^+(A)
\ge
\frac{|X|^3}{K|B|^3}
\ge
\frac{\delta^3}{K}|A|^3.
\]
The \(B\)-bound is symmetric.  \(\square\)

Apply the lemma with
\[
A=B=Y.
\]
Equations (13)--(14) give
\[
\boxed{
E^+(Y)\ge n^{-o(1)}|Y|^3.
}
\tag{18}
\]

---

## 5. One-dimensional BSG

Apply the ordinary Balog--Szemerédi--Gowers theorem to (18).

There is
\[
Y'\subset Y
\]
with
\[
|Y'|\ge n^{-o(1)}|Y|
\]
and
\[
|Y'-Y'|
\le n^{o(1)}|Y'|.
\]

Using (12),
\[
|Y'|\ge n^{1-o(1)}.
\]

This proves (2)--(3).

By (11), every \(Y'\) value lifts to only \(O_P(1)\) pair vertices, so this
is a genuine physical potential carrier rather than a large modular fibre.

---

## 6. Remove the zero-score equality model

For \(C_0=0\), both pair vertices of every score-plane record satisfy
\[
T(U)=T(V)=0.
\]

C01's double-zero pair-score checkpoint already pays the entire such
compressed-endpoint sector at the raw covariance target, even after all
Mellin scalings are allowed.

Therefore the live branch produced above may impose
\[
C_0\ne0.
\]

This matters structurally: for a pure cubic at \(C_0=0\), the physical
pairing \(v=-u\) makes the potential essentially \(u^2\), and low-doubling
potential examples can indeed be engineered.  That sharp equality mechanism
is already outside the live branch.

---

## 7. Cubic-cover form at nonzero score

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
write
\[
s=u+v,\qquad q=uv.
\]

The fixed pair score is
\[
C_0=s^3-3qs+\kappa s.
\tag{19}
\]

With the standard normalized pair potential
\[
y=\frac{s^2+2C_0/s-2\kappa}{3}
\tag{20}
\]
(the harmless fixed scalar depends on the repository's \(\Phi\)
normalization), elimination gives
\[
\boxed{
s^3-(3y+2\kappa)s+2C_0=0.
}
\tag{21}
\]

Thus the low-doubling potential set \(Y'\) lies in the image of a
degree-three physical pair-sum cover.

For \(C_0\ne0\), this is the nontrivial cubic correspondence already isolated
by C08; on the unpaid irreducible branch its geometric monodromy is \(S_3\).

---

## 8. Exact successor

The broad-score-plane BSG branch is now one-dimensional.

The next theorem needed is:

> for fixed \(C_0\ne0\), a physical potential set
> \[
> Y_C=\{\Phi(u,v):u,v\in\mathcal A,\ T(u,v)=C_0\}
> \]
> cannot contain a subset \(Y'\) with
> \[
> |Y'|\ge n^{1-o(1)},
> \qquad
> |Y'-Y'|\le n^{o(1)}|Y'|,
> \]
> unless the corresponding cubic cover (21) falls into an already-paid
> algebraic component.

This is now a one-variable small-doubling/cubic-cover expansion problem,
not a rank-two three-code Freiman problem.

A relevant external direction is character-sum cancellation on
small-doubling sets, but current black-box theorems require quantitative
doubling hypotheses stronger than the bare \(n^{o(1)}\) supplied by BSG.
They should not yet be cited as unconditional closure.

No global STATUS.md / HANDOFF.md edit is made.
