# C01 checkpoint — fixed-target exact-translation determinant lifting is still short by a factor two

**Status: PROVED exponent audit / route warning after C04 checkpoint 83. Scalar eighth remains OPEN.**

C04 checkpoint 83 fixes both physical outer target records on the terminal repeated-translation star. It also allows the same native q-shift, literal exact translation T_*, CRT wrap, and lift jump to be fixed while polynomially many partner center pairs remain.

This removes the previous moving-target typing problem, but it does not make the modular fixed-target equations automatically lift to a characteristic-zero bounded-degree carrier.

Even in the most optimistic generic-rank situation, the standard equal-box p/q determinant method is still exactly a factor two short at the critical root height.

---

## 1. Exact partner-pair ambient variety

Fix the literal nonzero q-native vertical level h. For one center record, the exact physical root space is the three-dimensional cubic hypersurface V_h in A^4 used in the earlier determinant audit.

A partner center pair f=(r,r') therefore starts on V_h x V_h, of dimension 6.

On the repeated-translation branch impose the genuine characteristic-zero equation

  S(r') - S(r) = T_* != 0,

where S is the literal upper binary pair score.

The score map is nonconstant on the live center variety. In particular the already-proved generic rank theorem for (C,Z,Q) implies that its residue score coordinate C has nonzero differential on a Zariski-open set. Hence the exact score-difference equation is a genuine hypersurface condition on the live product.

So the exact repeated-T partner-pair space has generic dimension

  d = 5.

This already gives the exact arithmetic dimension which checkpoint 83 is trying to exploit.

---

## 2. Best possible q-side codimension after both targets are fixed

Checkpoint 83 fixes one physical partner-side outer pair (s_*,u_*).

For a partner pair f, the two absolute one-port labels

  ell_f(s_*),  rho_f(u_*)

each lie in G_q = F_q x F_q^x and hence contribute at most two scalar residue equations.

Thus, even granting complete generic independence, fixing both labels supplies at most

  c_q = 4

independent q-adic normal directions inside the five-dimensional exact-T ambient space.

Equivalently, the best possible q-reduction is generically a curve.

If the four label equations have smaller rank on a component, the determinant budget only gets worse.

---

## 3. The fixed p-row pair gives only one further independent normal direction

Every center record in the synchronized strip lies between the same two physical p-score rows. Because the literal vertical level h is already fixed, the two shores of one record do not give two independent p equations.

More importantly, on the repeated-T branch the two partner records satisfy

  S(r') - S(r) = T_*

and both belong to the same p-row. Therefore p divides T_* on this branch.

Once the p-row residue of r is fixed, the p-row residue of r' follows from the exact T_* equation. Counting a second p normal direction would double-charge the same exact translation.

Hence the p-side contributes at most

  c_p = 1.

So even in the optimistic transversal case

  c_q + c_p = 5 = d.

All geometric normal directions are accounted for, but only modulo root-scale primes.

---

## 4. Degree-E determinant budget in dimension five

Let P_E be the restrictions to the five-dimensional exact-T variety of integer polynomials of degree at most E, and let N(E)=dim P_E.

For a fixed-degree d-dimensional variety, the sum of total degrees in a graded monomial basis has leading term

  S_arch(E) = (d/(d+1) + o(1)) E N(E).

Here d=5, so

  S_arch(E) = (5/6 + o(1)) E N(E).

Thus an evaluation determinant on integer root coordinates of height B has Hadamard scale

  |Delta_E| <= B^((5/6+o(1)) E N(E)).

For a smooth codimension-c congruence subvariety, the optimistic ideal-order filtration gives

  S_c(E) = (c/(d+1) + o(1)) E N(E).

Therefore

  S_q(E) <= (4/6+o(1)) E N(E),

  S_p(E) <= (1/6+o(1)) E N(E).

The combined ideal-order budget is at most

  (5/6+o(1)) E N(E).

---

## 5. Root-scale primes lose the same factor two

At the scalar critical height, physical roots have

  B ~ M = n^(2+o(1)),

while the two native primes satisfy

  p,q ~ n = B^(1/2+o(1)).

Therefore the B-exponent supplied by the best possible product of the p- and q-divisibilities is only

  (1/2) * (5/6) E N(E)
  = (5/12+o(1)) E N(E).

The Hadamard exponent is

  (5/6+o(1)) E N(E).

Hence

  modular divisibility / required archimedean size = 1/2.

Increasing E does not change the ratio.

This is exactly the same factor-two obstruction as in the older one-center (Z,Q) determinant audit. Fixing the exact translation and both target records changes the ambient dimension and the codimensions, but not the critical ratio.

---

## 6. Consequence for the absolute-shift frontier

Checkpoint 83 makes the fixed-target algebraic calculation type-correct, but the following shortcut is still invalid:

  fixed T_* + fixed p-row + fixed ell_f(s_*) + fixed rho_f(u_*)
  => automatic exact bounded-degree carrier.

At q alone, fixed tau plus the two absolute port labels leave at least the expected one-dimensional residue fibre. The literal T_* and lift jump are precisely the extra arithmetic information that must be used beyond first-order residue geometry.

A successful source-recovery theorem therefore has to exhibit one of:

1. a deeper q- or p-adic digit supplied by the fixed lift jump;
2. an anisotropic normal box whose archimedean determinant exponent is strictly smaller;
3. an exact polynomial relation implied by T_*, beta_*, d_* and the fixed targets, reducing the characteristic-zero ambient dimension before modular filtering;
4. a direct integer/resultant argument on the fixed-target family, bypassing modular-to-exact determinant lifting.

Merely recomputing a finite-field Jacobian for the four absolute one-port label coordinates cannot supply this missing factor.


No global STATUS.md or HANDOFF.md edit is made.