# C08 checkpoint — pair-score elliptic pencil: bounded-degree isogeny pairs are paid off the pure-cubic lane, while the pure cubic is completely isotrivial

**Status: PROVED elliptic-route split / scope correction. Scalar eighth remains OPEN.**

C02 has reduced every power-dominant synchronized strip to two **smooth
genus-one** first-prime pair-score rows

\[
\mathcal C_\Lambda:
\qquad
X^3+Y^3+\kappa(X+Y)=\Lambda.
\]

A natural successor is to hope that the two rows are generically
non-isogenous, so any power-rich low-degree algebraic correspondence between
them is exceptional.

That idea is partly correct for \(\kappa\ne0\), but completely false for the
pure cubic \(\kappa=0\).

The pencil has an explicit \(j\)-invariant:

\[
\boxed{
j(\Lambda)
=
-\frac{4096\,\kappa^6}
{\Lambda^2(16\kappa^3+27\Lambda^2)}
}
\tag{1}
\]

on every smooth nonzero row.

Consequences:

1. if \(\kappa\ne0\), \(j\) is a nonconstant rational function of
   \(\Lambda^2\); for each fixed isomorphism class only \(O(1)\) rows occur;
2. more generally, for every fixed degree bound \(D\), row pairs linked by
   an isogeny of degree at most \(D\) form only \(O_D(p)\) ordered row pairs;
   their entire canonical zero-curl mass is therefore
   \[
   O_D(pq^2)=n^{3+o(1)},
   \]
   already at the paid baseline;
3. if \(\kappa=0\), every smooth nonzero row has
   \[
   j=0.
   \]
   In fact, on every retained prime \(p\equiv2\pmod3\), all nonzero rows are
   already \(F_p\)-isomorphic by a uniform scaling.

So a bounded-degree isogeny / nonisogeny argument can clean the
**nonpure** lane, but it cannot possibly be the universal strictness
mechanism: the pure cubic pencil is isotrivial.

The remaining pure-cubic obstruction must use the exact integer lift,
the physical root subset, the common literal \(h\), or another
non-isomorphism-invariant arithmetic label.

---

## 1. Birational Weierstrass form

Put

\[
s=X+Y,
\qquad
d=X-Y.
\]

Since

\[
X^3+Y^3
=
\frac{s^3+3sd^2}{4},
\]

the pair-score row becomes

\[
3sd^2
=
4\Lambda-s^3-4\kappa s.
\tag{2}
\]

On the nonzero-\(s\) chart set

\[
x=\frac1s,
\qquad
y=3dx.
\]

Then (2) is birational to

\[
\boxed{
y^2
=
12\Lambda x^3
-
12\kappa x^2
-
3.
}
\tag{3}
\]

For \(\Lambda\ne0\), after the harmless algebraic scaling of \(y\), use the
generalized Weierstrass equation

\[
Y^2
=
x^3
-
\frac{\kappa}{\Lambda}x^2
-
\frac1{4\Lambda}.
\tag{4}
\]

Its coefficients satisfy

\[
a_1=a_3=a_4=0,
\qquad
a_2=-\frac{\kappa}{\Lambda},
\qquad
a_6=-\frac1{4\Lambda}.
\]

Hence

\[
b_2=-\frac{4\kappa}{\Lambda},
\qquad
b_4=0,
\qquad
b_6=-\frac1{\Lambda},
\qquad
b_8=\frac{\kappa}{\Lambda^2}.
\]

Therefore

\[
c_4
=
\frac{16\kappa^2}{\Lambda^2},
\]

and

\[
\Delta
=
-\frac{16\kappa^3+27\Lambda^2}{\Lambda^4}.
\tag{5}
\]

Thus

\[
j=\frac{c_4^3}{\Delta}
=
-\frac{4096\kappa^6}
{\Lambda^2(16\kappa^3+27\Lambda^2)},
\]

which proves (1).

The missing \(\Lambda=0\) chart is exactly the already-separated singular
zero row.  Equation (5) also recovers the second singular condition

\[
16\kappa^3+27\Lambda^2=0.
\]

So the Weierstrass calculation is consistent with C02's exact singular-row
classification.

---

## 2. Equal-j row pairs for a nonpure cubic

Assume

\[
\kappa\ne0.
\]

Put

\[
z=\Lambda^2.
\]

Apart from the common nonzero constant numerator,

\[
j(\Lambda)
\propto
\frac1{z(16\kappa^3+27z)}.
\]

Therefore

\[
j(\Lambda)=j(M)
\]

is equivalent to

\[
\Lambda^2(16\kappa^3+27\Lambda^2)
=
M^2(16\kappa^3+27M^2).
\]

The difference factors exactly as

\[
\boxed{
(\Lambda^2-M^2)
\left(
16\kappa^3
+
27(\Lambda^2+M^2)
\right)
=
0.
}
\tag{6}
\]

So for one fixed smooth \(\Lambda\), there are at most four algebraic
possibilities for \(M\):

- \(M=\pm\Lambda\);
- at most two square roots of
  \[
  -\frac{16\kappa^3}{27}-\Lambda^2.
  \]

Hence the number of ordered equal-\(j\) row pairs is

\[
O(p).
\tag{7}
\]

Since one fixed ordered p-row pair contains at most \(q^2\) zero-curl
ordered column pairs, the entire equal-\(j\) sector contributes only

\[
\boxed{
O(pq^2)
=
n^{3+o(1)}.
}
\tag{8}
\]

Thus isomorphic-row carriers are globally paid on every nonpure cubic.

---

## 3. Any fixed bounded isogeny degree is also baseline-paid when \(\kappa\ne0\)

Fix a degree bound \(D\).

For each possible isogeny degree

\[
1\le N\le D,
\]

the \(j\)-invariants of \(N\)-isogenous elliptic curves satisfy the classical
modular-polynomial relation

\[
\Phi_N(j_1,j_2)=0.
\tag{9}
\]

For fixed smooth \(\Lambda\), substitute

\[
j_1=j(\Lambda),
\qquad
j_2=j(M).
\]

When \(\kappa\ne0\), \(j(M)\) is a nonconstant rational function of
\(M^2\).  The polynomial

\[
\Phi_N(j(\Lambda),Y)
\]

is nonzero and has degree depending only on \(N\).  Therefore after clearing
the fixed denominators, (9) has only

\[
O_N(1)
\]

solutions \(M\) over the algebraic closure.

Summing over \(\Lambda\) and over \(N\le D\),

\[
\boxed{
\#\{
(\Lambda,M):
\mathcal C_\Lambda,\mathcal C_M
\text{ linked by an isogeny of degree }\le D
\}
=
O_D(p).
}
\tag{10}
\]

Hence their full canonical zero-curl contribution is

\[
\boxed{
O_D(pq^2)=n^{3+o(1)}.
}
\tag{11}
\]

So on a nonpure cubic, any surviving **fixed bounded-degree isogeny-type**
extremizer can be deleted before the heavy-strip inverse.

This does not pay arbitrary higher-genus correspondences or isogenies whose
degree grows with \(n\).  The statement is exactly bounded-degree.

---

## 4. Pure cubic: the elliptic pencil is isotrivial

Now take

\[
\kappa=0.
\]

For every nonzero row

\[
\mathcal C_\Lambda:
\qquad
X^3+Y^3=\Lambda,
\]

equation (1) gives

\[
\boxed{j(\Lambda)=0.}
\tag{12}
\]

So every smooth nonzero row is a cubic twist of the same CM elliptic curve.

On the retained prime class

\[
p\equiv2\pmod3
\]

the cube map on \(\mathbf F_p^\times\) is bijective.

Given two nonzero rows \(\Lambda,M\), let

\[
\rho^3=M/\Lambda
\]

with the unique \(\rho\in\mathbf F_p^\times\).

Then

\[
\boxed{
(X,Y)
\longmapsto
(\rho X,\rho Y)
}
\tag{13}
\]

is an \(F_p\)-isomorphism

\[
\mathcal C_\Lambda
\overset{\sim}{\longrightarrow}
\mathcal C_M,
\]

because

\[
(\rho X)^3+(\rho Y)^3
=
\rho^3\Lambda
=
M.
\]

Thus the pure-cubic pair-score rows are not merely isogenous: on the
root-scale prime class used throughout the B09/A01 analysis, all nonzero
rows are literally isomorphic over the residue field.

This gives a sharp route-killer:

\[
\boxed{
\text{row nonisogeny / varying }j
\text{ cannot supply the pure-cubic synchronized-strip strictness.}
}
\tag{14}
\]

---

## 5. Why the pure-cubic isomorphism does not itself build a physical extremizer

The map (13) acts on the full residue curve.

The physical root set \(A\) is adversarial and need not be closed under
multiplication by \(\rho\).

Moreover the canonical strip retains:

- one common literal integer level \(h\);
- fixed p-row pair;
- q-column / CRT lift;
- global root privacy;
- the actual two-port word labels.

Those data are not invariant under an arbitrary modular scaling of one
elliptic row.

So (13) is not a scalar counterexample.

Its role is negative and precise: **elliptic geometry alone cannot separate
the two pure-cubic rows**.  Any proof of strictness must use the physical
subset or exact-lift arithmetic beyond the abstract elliptic curves.

---

## 6. Consequence for the current carry/BSG frontier

C02's newest stability theorem leaves a dense low-doubling q-column core
plus an otherwise formally arbitrary common horizontal CRT carry profile.

The pair-score-row classification now splits the physical realization
problem:

### Nonpure cubic \(\kappa\ne0\)

After deleting the \(n^{3+o(1)}\) bounded-degree isogeny sector, a
power-dominant heavy strip cannot be explained by any fixed bounded-degree
isogeny between its two elliptic p-rows.

A surviving algebraic carrier must be:

- higher-genus;
- an isogeny/correspondence of growing degree;
- or a genuinely exact integer/CRT relation not visible in the row curves
  alone.

### Pure cubic \(\kappa=0\)

Every nonzero row is already in the same \(j=0\) isomorphism class.

No bounded-degree nonisogeny argument is available at all.

The successor must exploit:

- exact integer pair-score lifts;
- root-set non-invariance under the row-scaling isomorphism;
- common \(h\);
- or the existing CM/cube-class machinery.

This is the harder and more honest lane.

---

## 7. Regression

The standard-library regression

experiments/c08_pair_score_elliptic_j_invariant.py

checks:

1. the equal-\(j\) factorization (6) over exact integers for a nonpure
   parameter;
2. pure-cubic row scaling on \(p=11,23,59\);
3. that every nonzero point on one Fermat row maps to the target row.

Expected terminal line:

pair_score_elliptic_j_invariant=PASS

---

## 8. Verifier ledger

- smooth nonexceptional p-score rows are genus one: **PROVED by C02**;
- explicit row \(j\)-invariant: **PROVED here**;
- bounded-degree isogeny-type row pairs for \(\kappa\ne0\):
  **GLOBAL BASELINE / PAID**;
- pure-cubic rows generically non-isogenous:
  **FALSE**;
- pure-cubic nonzero rows on \(p\equiv2\pmod3\):
  **ALL \(F_p\)-ISOMORPHIC**;
- universal strictness from elliptic-row nonisogeny:
  **FALSE**;
- remaining hard lane:
  **physical exact-lift / root-subset arithmetic, especially pure cubic**.

No global STATUS / HANDOFF edit is made.
