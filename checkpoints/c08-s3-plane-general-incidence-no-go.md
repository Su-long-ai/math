# C08 checkpoint — general Cartesian-product incidence theorems do not pay the irreducible S3 plane branch

**Status: VERIFIED NO-GO for the obvious external-incidence shortcut. Scalar eighth remains OPEN.**

The current C08 Young/BSG branch leaves a critical-size low-doubling subset of the genuine three-code support
[
(C,A,B)in mathbf F_p^3,
]
with affine rank at least two.  The nonvertical affine-plane analysis has already removed every rational source--target pair-sum component; the remaining plane correspondence is an irreducible cubic with geometric (S_3) monodromy.

A tempting successor is to invoke a general Elekes--Szabó / algebraic Zarankiewicz theorem and conclude that the surviving correspondence cannot contain a critical Cartesian family.  At the actual project scales this does **not** work.

## 1. Real/complex Elekes--Szabó is not typed to the modular physical relation

Raz--Sharir--de Zeeuw prove Cartesian-product bounds for **exact algebraic equalities over (mathbb C)** (and related real versions), e.g. the four-dimensional theorem gives (O(N^{8/3})) zeros in (A	imes B	imes C	imes D) unless the defining polynomial has special group form.

The present C08 plane state is different:

- the relation is first imposed in (mathbf F_p);
- the physical roots are integers but the source--target plane relation is only a residue relation modulo the selected first prime;
- no bounded integer lift of the plane equation is currently retained in the BSG state;
- the critical branch explicitly permits many different exact integer carries above the same modular code.

Therefore a complex/real Cartesian-product theorem cannot be applied by simply viewing the integer roots as complex numbers.  Doing so would replace a modular congruence by an exact equality and discard the live carry variable.

References:
- Raz--Sharir--de Zeeuw, *The Elekes--Szabó Theorem in four dimensions*, arXiv:1607.03600.
- Raz--Sharir--de Zeeuw, *Polynomials vanishing on Cartesian products*, arXiv:1504.05012.

## 2. The available prime-field algebraic Zarankiewicz scale is also insufficient

A recent prime-field algebraic Zarankiewicz theorem gives, for a bounded-complexity (K_{k,k})-free graph on vertex classes of sizes (m,nsubset mathbf F_p^2),
[
|E|ll (mn)^{2/3}+m+n+rac{mn}{p}.
]

In the present plane branch the natural left/right vertices are physical ordered root pairs.  Their cardinalities are at most
[
m,nasymp |A|^2asymp p
]
at the critical first-prime scale (p=|A|^{2+o(1)}).

Substitution gives only
[
|E|ll p^{4/3}+p,
]
which is weaker than the elementary bounded-target-fibre estimate
[
|E|ll p.
]

Indeed the three-code plane already has (O_P(1)) target pairs for every fixed source pair, so the generic Zarankiewicz theorem cannot improve the critical (p)-sized algebraic matching that remains.

Reference:
- Le Quang-Ham, *A planar algebraic Zarankiewicz theorem over prime fields*, arXiv:2609.33327.

## 3. Why S3 monodromy alone is not an incidence saving

The existing C08 monodromy checkpoint proves that the unpaid nonvertical plane has no rational or cyclic cubic branch.  This is a genuine structural theorem, but it does not bound an arbitrary sparse induced matching on the physical root-pair set.

For one fixed source pair:

1. the plane fixes the target potential;
2. common score + target potential leave only (O_P(1)) target pairs;
3. hence the plane graph has bounded degree on both physical pair shores.

A bounded-degree algebraic graph may still contain (asymp p) edges between two (p)-sized shores.  Full (S_3) monodromy rules out a global rational section over the function field; it does **not** by itself rule out a large finite matching selected by an adversarial (A).

Thus the implication
[
S_3	ext{ monodromy}+	ext{bounded degree}
Longrightarrow p^{1-delta}	ext{ physical edges}
]
is currently **UNPROVED and cannot be supplied by the generic incidence theorems above**.

## 4. Correct successor

The plane branch needs an input that sees more than the unweighted modular graph.  At least one of the following must be retained:

1. the original row / exact-carry provenance;
2. the genuine A03 Mellin character (chi(W_square));
3. a typed B09/voltage observable that modulates the positive bounded-degree matching;
4. an integer-lift relation strong enough to replace the modular plane by an exact low-height algebraic equation.

Equivalently, the next theorem must be a **weighted/signed physical correspondence estimate**, not another generic algebraic point count.

This also explains why the current fixed-character middle-operator problem and the three-code BSG plane problem are two views of the same missing ingredient: both require cancellation or arithmetic rigidity across a positive algebraic matching after local fibres have already been made constant.

## 5. Verifier ledger

- rational plane components: **PROVED/PAID** by existing C08 checkpoints;
- irreducible plane has geometric (S_3): **PROVED**;
- complex/real Elekes--Szabó closes the modular branch: **FALSE / type mismatch**;
- prime-field algebraic Zarankiewicz improves the critical matching scale: **FALSE at (m,nasymp p)**;
- (S_3) monodromy alone gives a power saving for arbitrary physical (A): **OPEN**;
- required successor: **signed/weighted or integer-lifted correspondence estimate**.

No global `STATUS.md` or `HANDOFF.md` edit is made.
