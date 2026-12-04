# Adversarial verifier v3 — explicit exact reference witness repairs cyclic-selector properness

**Status:** proved the missing properness witness for the cyclic-integrability selector family.

The previous verifier checkpoint identified a logical gap:

\[
\text{cyclic-integrable parameter locus is Zariski closed}
\]

does not by itself imply that the locus is proper, hence does not by itself produce a nonzero selector polynomial.

This note closes that gap with one exact characteristic-zero reference pair.

The repair uses an already-proved necessary condition for any all-cell two-reference principal neighbour:

\[
\boxed{
\mathfrak h(\mathcal C^{(1)})
=
\mathfrak h(\mathcal C^{(2)}),
}
\tag{1}
\]

where

\[
\mathfrak h(\mathcal C)
=
\prod_j
\varphi(c_j,c_{j+1})^{(-1)^j}
\]

is the exact alternating one-chain B09 invariant.

We construct two legal root-private reference chains with the **same exact cubic increment word** but unequal rational \(\mathfrak h\).

Therefore their all-cell common-principal family is empty already in characteristic zero.

Consequently the cyclic-integrable parameter locus is a proper algebraic subset, and the elimination selector ideal is nonzero.

---

## 1. Pure-cube exact reference chains

Take

\[
P(x)=x^3.
\]

Define the six-chord chain

\[
\boxed{
\mathcal C_1=
\bigl(
(162,8),
(164,24),
(168,42),
(176,66),
(194,104),
(202,118)
\bigr).
}
\tag{2}
\]

Define the translated chain

\[
\boxed{
\mathcal C_2=
\bigl(
(172,18),
(174,34),
(178,52),
(186,76),
(204,114),
(212,128)
\bigr).
}
\tag{3}
\]

Thus every chord of \(\mathcal C_2\) is obtained from the corresponding chord of \(\mathcal C_1\) by adding

\[
a=10
\]

to both endpoints.

All \(24\) displayed physical roots are positive and pairwise distinct.

Hence both chains lie on the strict positive one-sign injective physical chart and are jointly root-private.

---

## 2. Why the two chains have exactly the same cubic increment word

For one chord \((x,y)\),

\[
P(x+a)-P(y+a)-P(x)+P(y)
=
3a(x-y)(x+y+a).
\tag{4}
\]

The six chords in \(\mathcal C_1\) were chosen so that

\[
\boxed{
(x-y)(x+y+10)=27720
}
\tag{5}
\]

at every position.

Indeed their ordinary gaps are

\[
154,\ 140,\ 126,\ 110,\ 90,\ 84,
\]

and the corresponding values of \(x+y+10\) are

\[
180,\ 198,\ 220,\ 252,\ 308,\ 330,
\]

whose products are all \(27720\).

Therefore the corresponding cubic chord scores satisfy

\[
\boxed{
d_j^{(2)}-d_j^{(1)}
=
3\cdot10\cdot27720
=
831600
}
\tag{6}
\]

for every \(j\).

The exact score sequence of \(\mathcal C_1\) is

\[
4251016,\ 
4397120,\ 
4667544,\ 
5164280,\ 
6176520,\ 
6599376.
\]

Hence its cyclic increment word is

\[
\boxed{
\mathbf D=
(
146104,\ 
270424,\ 
496736,\ 
1012240,\ 
422856,\ 
-2348360
).
}
\tag{7}
\]

The entries are all nonzero and sum to zero.

Because of (6), \(\mathcal C_2\) has exactly the same increment word (7).

So this witness lies on the genuine same-\(\mathbf D\) reference parameter space used by the cyclic selector theorem.

---

## 3. Exact clean B09 invariant

For two chords

\[
c=(x,y),
\qquad
d=(z,w),
\]

put, for the pure cube,

\[
Q(u,v)=u^2+uv+v^2
\]

and use the exact gauge-free B09 kernel

\[
\boxed{
\varphi(c,d)
=
\frac{
\bigl((x-y)Q(z,w)-(z-w)Q(x,y)\bigr)
\bigl(z^3-x^3\bigr)
}{
(z-x)Q(w,y)-(w-y)Q(z,x)
}.
}
\tag{8}
\]

On both chains every cyclic adjacent \(\varphi\)-value is defined and nonzero.

Therefore

\[
\mathfrak h(\mathcal C)
=
\varphi(c_0,c_1)
\varphi(c_1,c_2)^{-1}
\varphi(c_2,c_3)
\varphi(c_3,c_4)^{-1}
\varphi(c_4,c_5)
\varphi(c_5,c_0)^{-1}
\tag{9}
\]

is a well-defined nonzero rational number.

Exact arithmetic gives

\[
\boxed{
\mathfrak h(\mathcal C_1)
=
-
\frac{
6203658322453418516432159090271598
}{
160301325284106224061989989988249265
}.
}
\tag{10}
\]

For the translated chain,

\[
\boxed{
\mathfrak h(\mathcal C_2)
=
-
\frac{
1657829010295089085924921237870094
}{
42056579469809903353322296387316895
}.
}
\tag{11}
\]

Cross multiplication gives a nonzero difference; equivalently

\[
\boxed{
\frac{\mathfrak h(\mathcal C_1)}
{\mathfrak h(\mathcal C_2)}
=
\frac{
8942958693515280620699032012599578992360083922020318764660691
}{
9109116460500384129810350772559108564128281131629669013490861
}
\ne1.
}
\tag{12}
\]

Thus

\[
\boxed{
\mathfrak h(\mathcal C_1)
\ne
\mathfrak h(\mathcal C_2).
}
\tag{13}
\]

---

## 4. Consequence for cyclic integrability

The existing alternating-holonomy theorem proves:

> if one candidate closed chain is B09-principal to both reference chains in every cell, then the two reference invariants must agree.

Our exact references violate that necessary condition.

Therefore

\[
\boxed{
\{\text{all-cell two-reference principal candidates for }
(\mathcal C_1,\mathcal C_2)\}
=
\varnothing
}
\tag{14}
\]

over characteristic zero.

In particular the cyclic closing projection does not contain a two-dimensional component for this parameter value.

Hence the universal cyclic-integrable reference locus

\[
\mathcal I_{\rm cyc}
\]

is **not** the whole same-word reference parameter space.

Therefore

\[
\boxed{
\mathcal I_{\rm cyc}
\subsetneq
\mathcal R_{\rm same-word}
}
\tag{15}
\]

is a proper Zariski-closed locus.

---

## 5. The nonzero selector family is now justified

Once properness (15) is known, effective elimination/fibre-dimension theory legitimately yields at least one nonzero parameter polynomial.

Thus the cyclic selector theorem may now state, after choosing a fixed elimination presentation,

\[
\boxed{
E_1(\mathbf R),\ldots,E_J(\mathbf R)
\in\mathbf Z[\mathbf R],
\qquad
\text{not all identically zero},
}
\tag{16}
\]

such that every sufficiently good finite-field cyclic-integrable reference point lies in their common vanishing locus.

The previous verifier objection

> “the elimination ideal might be zero because the integrable locus could be generic”

is removed by the explicit witness above.

---

## 6. Interaction with the newest native-factor saturation theorem

The logical chain is now complete at the abstract level:

\[
\boxed{
\text{proper cyclic locus}
\to
\text{nonzero selector family}
\to
\text{divide native common factors}
\to
\text{one-root resultant}.
}
\tag{17}
\]

The latest incidence theorem can therefore be applied to any concrete nonzero selector obtained from the elimination presentation.

What remains computationally open is not selector **existence** but selector **transversality**:

- a chosen \(E_\nu\) may still be generated by the native score equation in a particular root coordinate;
- one must compute the saturated residual \(E_\nu^\perp\) or its resultant.

If every nonzero selector is native-generated in every eligible root coordinate, the selector route is exhausted.

If one transverse residual exists, the one-root resultant theorem supplies the lawful bounded-root-fibre / exact-carrier dichotomy.

---

## 7. Finite-field regression

The accompanying experiment additionally reduces the same exact integer reference pair modulo

\[
p=227.
\]

All \(24\) reference roots remain distinct, every reference B09 edge remains clean, and the shared exact increment word reduces to

\[
(143,67,60,47,182,182)\pmod{227}.
\]

A complete propagation of the modular rank-one cyclic system over all nonzero chord states finds

\[
\boxed{
0
}
\]

closed candidate chains.

This finite-field count is not needed for the characteristic-zero properness proof — (13) is already enough — but it is a useful regression of the same witness.

---

## 8. Verifier verdict

**REPAIRED**

The cyclic selector family now has an explicit exact properness witness.

The earlier v3 checkpoint
\`adversarial-verifier-cyclic-selector-properness-gap.md\`
should be read as superseded by this repair.

**SURVIVING LIVE STEP**

Compute/supply one actual elimination selector and test its primitive residual against the native cubic in a physical root coordinate.

The incidence one-root resultant theorem is then ready to consume it.

The unrestricted scalar eighth remains OPEN.
