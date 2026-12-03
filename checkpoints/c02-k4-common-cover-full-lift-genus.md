# C02 checkpoint — k=4 common-cover full lift has no unpaid genus-one lane

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED for the characteristic-zero/native-Mellin bounded-degree carrier lane. Scalar eighth remains OPEN on higher-genus / finite-field-only broad-code carriers.

This continues:

- `c02-native-mellin-base-genus-branch-overlap.md`;
- the scope correction separating quotient genus from full physical carrier genus;
- `c02-native-mellin-full-lift-genus-lower.md`;
- the non-pure row (j)-invariant/isogeny payment;
- the pure-cubic rational-isogeny payment.

The connected (kle3) quotient branch was already shown to have full physical genus at least (3). The only place where a full genus-one carrier could still have hidden was the reducible (k=4) common-cover branch.

That lane is now closed.

## Claim

Let (Dsimeq mathbf P^1) be one graph/common-cover component of the (k=4) quotient fibre. Pull the two physical pair-score rows back to (D). Each is a smooth double cover

[
E_+	o D,qquad E_-	o D
]

branched at four simple points.

Let (B_+,B_-subset D(overline{mathbf Q})) be the two branch sets and put

[
r=|B_+cap B_-|.
]

Then exactly one of the following holds.

1. **Distinct quadratic extensions.**  
   The two quadratic function-field extensions of (overline{mathbf Q}(D)) are distinct. Their compositum is a connected biquadratic degree-four cover (C	o D), and

   [
   oxed{g(C)=5-r.}
   ]

   Since distinct quadratic extensions cannot have identical branch divisors, (rle3), hence

   [
   oxed{g(C)ge2.}
   ]

2. **Coincident quadratic extension.**  
   The two branch divisors agree, hence over (overline{mathbf Q}) the quadratic extensions coincide. The full fibre product is reducible and its normalizations are genus-one graph components. In particular (E_+) and (E_-) are geometrically isomorphic.

   - for (kappa
e0), the already-proved bounded fibres of
     [
     j(Lambda)=
     -rac{4096kappa^6}
     {Lambda^2(16kappa^3+27Lambda^2)}
     ]
     put these row pairs in the existing baseline isomorphism sector;
   - for (kappa=0), the pure-cubic rational isomorphism/isogeny lane is already paid by the fixed nonzero exact-(h) divisor argument and the all-rational-isogenies checkpoint.

Therefore:

[
oxed{
	ext{every unpaid characteristic-zero }k=4	ext{ full carrier has genus }ge2.
}
]

Combined with the (kle3) full-lift theorem, there is **no unpaid genus-one native-Mellin carrier left**.

This is deliberately not a claim that genus (ge2) alone gives enough integer-point saving.

---

## 1. Two physical lifts over the common quotient graph

On a (k=4) common-cover graph component, the pair-potential quotient relation has a rational graph normalization

[
Dsimeqmathbf P^1.
]

The physical pair-score row is a quadratic cover of the pair-sum coordinate. After transporting the minus-side coordinate through the graph isomorphism, both physical rows become quadratic extensions of the same rational function field

[
K=overline{mathbf Q}(D).
]

Write

[
K(E_+)=K(sqrt{f_+}),qquad
K(E_-)=K(sqrt{f_-}).
]

Because the rows are smooth genus-one curves, each squareclass has exactly four simple branch points on (D). Denote the corresponding branch sets by (B_+) and (B_-).

---

## 2. Distinct extensions give a biquadratic genus formula

Assume

[
K(sqrt{f_+})
e K(sqrt{f_-}).
]

Then their compositum

[
L=K(sqrt{f_+},sqrt{f_-})
]

has degree (4) and Galois group (V_4).

A point of (D) is ramified in (L/K) iff it lies in

[
B_+cup B_-.
]

At every such point the inertia group has order (2). Hence above one ramified base point there are two points of (C), each with ramification index (2), so its total contribution to the Riemann-Hurwitz ramification sum is

[
2(2-1)=2.
]

The union has cardinality

[
|B_+cup B_-|
=4+4-r
=8-r.
]

Therefore

[
R=2(8-r)=16-2r.
]

For the degree-four map (C	omathbf P^1),

[
2g(C)-2
=
4(-2)+R
=
-8+16-2r
=
8-2r.
]

Thus

[
oxed{g(C)=5-r.}
]

If (r=4), the two quadratic squareclasses have the same branch divisor. Over an algebraically closed constant field their quotient has even valuation everywhere, hence is a square in (K^	imes); the extensions coincide. Therefore in the distinct-extension case

[
rle3,
]

and so

[
oxed{g(C)ge2.}
]

No generic high-genus point-count input is used here.

---

## 3. Genus one occurs only when the quadratic lifts coincide

Suppose a normalized component of the full physical fibre product over the graph has genus one.

By the preceding calculation this cannot happen in the connected biquadratic case. Hence the quadratic extensions must coincide.

Equivalently, after transporting the minus row through the quotient graph, the two physical double covers have the same squareclass. Their fibre product splits into graph/anti-graph components, each birational to the same genus-one curve.

Thus the two original pair-score rows are geometrically isomorphic.

This is exactly the structural condition needed to route the component to the already-existing row-isomorphism payments; no false generic-correspondence-to-isogeny implication is used.

---

## 4. Non-pure cubic payment

For

[
P_kappa(X)=X^3+kappa X,qquad kappa
e0,
]

the smooth pair-score row

[
E_Lambda:quad X^3+Y^3+kappa(X+Y)=Lambda
]

has

[
j(Lambda)=
-rac{4096kappa^6}
{Lambda^2(16kappa^3+27Lambda^2)}.
]

The map (Lambdamapsto j(Lambda)) has absolute bounded fibres. Hence one row has only (O(1)) geometrically isomorphic row partners.

Consequently all (k=4) graph components whose full lift splits into genus-one pieces belong to the already-paid (O(pq^2)=n^{3+o(1)}) row-isomorphism baseline sector.

At a fixed literal row difference (h), one can sharpen this further: substituting (Lambda_-=Lambda_+-h) into (j(Lambda_+)=j(Lambda_-)) gives one fixed bounded-degree equation in (Lambda_+), unless one is in an already-deleted singular/zero-level degeneration. Thus a fixed exact-(h) strip has only (O(1)) non-pure genus-one row pairs.

---

## 5. Pure cubic payment

For (kappa=0), all smooth nonzero rows have (j=0), so the preceding bounded-(j)-fibre argument is unavailable.

However the pure-cubic checkpoint already proves the stronger characteristic-zero statement: for

[
E_S: y^2=x^3-432S^2,
]

a rational isogeny (E_S	o E_T) forces the rational isomorphism lane

[
T/S=pm u^3,
]

and at fixed nonzero literal (h=S-T) that lane is divisor-bounded. Hence the rational genus-one (k=4) graph components are already paid there.

This note does **not** claim that an arbitrary finite-field-only (j=0) relation automatically lifts to that rational lane.

---

## 6. Consequence for the native-Mellin frontier

The full-carrier genus picture is now:

- connected quotient overlap (k=0,1,2,3): existing theorem gives full physical genus at least (9,7,5,3) respectively;
- reducible/common-cover (k=4):
  - distinct physical quadratic lifts give genus (5-rge2);
  - coincident lifts give genus-one graph components, but these are already in the paid row-isomorphism lane.

Therefore the characteristic-zero bounded-degree native-Mellin carrier residual may be stated cleanly as

[
oxed{
	ext{unpaid carrier}Longrightarrow 	ext{full normalization genus}ge2.
}
]

The next step must use more than the slogan “genus at least two”. It has to exploit the **explicit literal exact-(h) family** of these bounded-degree curves, or show that a power-rich family forces a repeated characteristic-zero carrier already paid by cross-prime incidence.

No global `STATUS.md` / `HANDOFF.md` edit is made.
