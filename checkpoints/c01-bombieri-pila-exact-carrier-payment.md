# C01 checkpoint — uniform Bombieri–Pila payment for exact bounded-degree nonrational root curves

**Status: PROVED reusable exact-carrier payment, conditional on an actual characteristic-zero curve being supplied. Scalar eighth remains OPEN at modular-to-exact / absolute-shift lifting.**

The current absolute-shift and multicarry frontiers repeatedly end with the following conditional object:

  many physical integer root tuples lie on one bounded-degree characteristic-zero algebraic curve.

Recent checkpoints have further classified many such candidate curves by genus, but have deliberately not used a generic 'high genus implies few points' slogan.

For actual INTEGER root coordinates, a stronger uniform tool is available: the Bombieri–Pila integral-point theorem.

Bombieri–Pila (1989, Theorem 5) gives, uniformly in the coefficients, for an absolutely irreducible plane curve Gamma/Q of degree d>=2,

  # { (x,y) in Z^2 : |x|,|y| <= B, (x,y) in Gamma }
  <<_{d,eps} B^(1/d+eps).

A modern summary explicitly records that the implied constant depends only on d and eps, not on the coefficients of the curve.

This checkpoint packages the theorem in the form needed by the repository's root-coordinate carriers.

---

## 1. Exact space-curve statement

Let C be an absolutely irreducible affine curve over Q in A^N, of degree at most Delta=O(1). Assume its physical points have integral root coordinates

  x=(x_1,...,x_N) in Z^N

with

  |x_i| <= B.

Assume the normalization of the projective closure has geometric genus g.

Then there is an integer linear projection

  pi : A^N -> A^2

with coefficients O_{N,Delta}(1), chosen outside the bounded-degree bad projection locus, such that the restriction of pi to C is generically finite and birational onto its irreducible plane image Gamma.

One may choose the projection with bounded integer coefficients because the bad set of projection directions is a proper algebraic subset of bounded degree; a fixed finite integer grid depending only on N,Delta contains a good direction.

The projected integer coordinates therefore satisfy

  |pi(x)| <= O_{N,Delta}(B).

Every fibre of the linear projection on C has at most O_Delta(1) points by Bezout, including the finite exceptional locus.

Hence

  # C(Z;B)
  <<_{N,Delta} # Gamma(Z; O(B)) + O_{N,Delta}(1).

---

## 2. Plane degree and genus

Because the good projection is birational, the normalization of Gamma has the same genus g as C.

If the plane degree of Gamma is d, its geometric genus is at most

  (d-1)(d-2)/2.

Consequently:

- if g>=1, then d>=3;
- if g>=2, then d>=4.

Apply Bombieri–Pila to Gamma:

  # C(Z;B) <<_{N,Delta,eps} B^(1/d+eps).

Thus every exact bounded-degree genus>=1 carrier satisfies

  # C(Z;B) << B^(1/3+eps),

and every exact bounded-degree genus>=2 carrier satisfies

  # C(Z;B) << B^(1/4+eps).

The bounds are uniform over coefficient families of bounded degree.

---

## 3. Root-scale consequence

In the scalar problem the physical integer roots have height

  B ~ M = n^(2+o(1)).

Therefore:

### Genus at least one

  # physical points on one exact carrier
  <= n^(2/3+o(1)).

### Genus at least two

  # physical points on one exact carrier
  <= n^(1/2+o(1)).

Here the o(1) absorbs an arbitrarily small fixed Bombieri–Pila epsilon.

Thus any terminal inverse demanding n^(1-o(1)) physical records on ONE exact bounded-degree genus>=2 curve is impossible with a fixed power to spare.

More generally, the lemma pays every such carrier whenever the required occupancy exceeds M^(1/4+delta) for some fixed delta>0.

---

## 4. Application to the current genus ledger

C02 has now shown that the unpaid characteristic-zero native-Mellin carrier lanes have full normalization genus at least two after the graph/isogeny/common-cover exceptions are removed.

Once one of those lanes is genuinely realized as ONE exact Q-defined bounded-degree root-coordinate curve, the present lemma gives the uniform occupancy bound

  M^(1/4+eps),

without requiring a curve-specific Mordell/Faltings constant.

This is stronger than merely saying 'genus>=2 has finitely many rational points': the exponent and constant are uniform because the physical points are integral and Bombieri–Pila is coefficient-uniform.

The same payment applies to any constant-a_f residual curve from the CP84 absolute-base-state problem, provided that curve is first lifted to an actual Q-defined bounded-degree curve in the integer root coordinates.

---

## 5. What this does NOT solve

The theorem does not turn a finite-field correspondence into a characteristic-zero curve.

In particular it does NOT pay:

- a relation known only modulo q;
- a modular rank-drop curve with no exact lift;
- a family of many different exact curves, one for each base score, unless their number is separately controlled;
- a positive-dimensional surface or higher-dimensional carrier;
- a rational line/conic lane at the critical occupancy scale.

Those are exactly the modular-to-exact / absolute-shift interfaces still open in C01/C04.

So the correct proof order is:

  first produce ONE exact bounded-degree carrier;
  then apply this uniform integral-point payment.

Do not invoke genus alone before the exact carrier exists.

---

## 6. Reference

E. Bombieri and J. Pila, `The number of integral points on arcs and ovals`, Duke Math. J. 59 (1989), 337–357, Theorem 5.

A convenient modern statement: for an affine plane curve of degree d with integer coefficients, the number of integer points in a square of side N is O_{d,eps}(N^(1/d+eps)), with implied constant independent of the coefficients.

---

## 7. Updated successor

The exact-carrier branches should now distinguish only:

1. **lifting:** prove the absolute-shift / fixed-target modular relation gives a genuine Q-defined bounded-degree curve;
2. **multiplicity of carriers:** if many exact curves occur, control how many can be rich;
3. **rational low-degree escape:** classify line/conic components explicitly.

Once a single exact nonrational carrier is obtained, its integer occupancy has a quantitative uniform bound and need not be left as an unspecified high-genus residual.

No global STATUS.md or HANDOFF.md edit is made.