# A03 — the natural score-row trace sheaf is imprimitive, so generic bountiful/gallant bilinear theorems do not attach

Status: PROVED attachment obstruction.

Checkpoint 24 proves that the nonzero score-row covers

C_g : P(x)-P(y)=g

are irreducible degree-three covers of the x-line with pairwise distinct
branch divisors.

That geometric distinctness is useful, but it does NOT place the natural
complete row kernel in the standard bountiful/gallant class used by the
strongest general bilinear trace-function theorems.

The reason is structural and independent of the exact cubic:

the natural row kernel is the finite pushforward of a rank-one additive
character sheaf along a degree-three finite cover.

On the geometric generic fibre, such a pushforward is an induced
rank-three representation with a basis indexed by the three sheets.
Monodromy only permutes those three lines and multiplies them by scalars.
Hence the representation is monomial / imprimitive.

Its connected geometric monodromy is contained in a diagonal torus.
It cannot have simple connected component, and it cannot be a bountiful
SL_r/Sp_r sheaf.

Therefore the generic theorems whose hypotheses require bountiful or
gallant monodromy do not apply directly to the row family, even after
checkpoint 24 verifies pairwise non-isomorphism.

## 1. The natural complete row sheaf

Fix a nonzero row g and the finite map

pi_g : C_g -> A^1_x,

where

C_g : P(x)-P(y)=g.

Let L be any rank-one l-adic sheaf on C_g obtained from the fixed
A01 phases, for example an Artin--Schreier twist of

-r phi(x)-s phi(y)-gamma P(x).

The complete row kernel in the x-variable is the trace function of

F_g = pi_{g,!} L.                                  (1)

On the open set where pi_g is etale, the geometric fibre over a generic x
consists of three points

y_1,y_2,y_3.

Hence the generic stalk is

(F_g)_x
=
L_{(x,y_1)}
oplus
L_{(x,y_2)}
oplus
L_{(x,y_3)}.                                      (2)

Each summand is one-dimensional.

## 2. Monodromy is monomial

Choose the three sheet lines in (2) as a basis.

Analytic continuation around the x-line:

- permutes the three sheets;
- acts on each rank-one L-stalk by a scalar.

Therefore every geometric monodromy matrix has exactly one nonzero entry in
each row and column after choosing the generic sheet basis.

Equivalently,

boxed:
G_geom(F_g)
is contained in
(G_m)^3 semidirect S_3.                            (3)

In particular the representation is imprimitive: the three one-dimensional
subspaces form a system of imprimitivity permuted transitively by monodromy.

This conclusion survives every fixed rank-one additive or multiplicative
twist on C_g.

## 3. The connected component is not simple

The identity component of the monomial group in (3) lies in the diagonal
torus

(G_m)^3.

Therefore

G_geom(F_g)^0

is solvable, indeed diagonalizable up to the determinant relation imposed
by the particular twist.

It is not a non-abelian simple algebraic group.

The finite quotient controlling the sheet permutation is a subgroup of S_3.
Its only nontrivial derived subgroup is at most A_3, which is cyclic of
order three, hence not quasisimple.

Thus the natural row pushforward cannot satisfy a hypothesis requiring:

- connected geometric monodromy simple; or
- a finite quasisimple core acting irreducibly.

## 4. Consequence for the two current external candidates

### Ping Xi 2022, arbitrary-set bilinear trace forms

The main general theorem there is formulated for bountiful sheaves, whose
geometric/arithmetic monodromy is of SL_r or Sp_r type with trivial
projective automorphism group.

The induced monomial sheaf F_g above is not of that type.

So checkpoint 24's branch separation does not make Xi's theorem directly
applicable.

### Fouvry--Kowalski--Michel--Sawin 2025/2026

Their general bilinear theorem is formulated for gallant sheaves: the
geometric monodromy representation is irreducible and its core is either a
simple connected algebraic group or a finite quasisimple group.

Again (3) rules this out for the natural row pushforward.

There is a second mismatch as well: their strongest below-PV estimates are
formulated for a fixed trace kernel in monomial bilinear variables, whereas
our physical row problem keeps a varying correspondence and reciprocal
1/N_g normalization.

But the monodromy obstruction already suffices to reject direct
application.

## 5. Why pairwise row non-isomorphism still matters

Checkpoint 24 is not wasted.

The row covers have distinct branch divisors, so there is no accidental
geometric identification between different g.

That is exactly the input one would want for a LARGE SIEVE FOR AN
IMPRIMITIVE FAMILY, where cancellation comes from mutual non-isomorphism of
many induced rank-three objects rather than from one sheaf having large
simple monodromy.

The theorem class required by A03 is therefore narrower and more specific:

- a family of degree-three induced/monomial trace sheaves;
- pairwise distinct branch divisors;
- arbitrary common sparse physical coefficients;
- critical support p^(1/2);
- reciprocal row normalization.

## 6. Strongest surviving external target

Do not search further under the keywords "bountiful" or "gallant" as though
our natural row sheaf might satisfy those hypotheses.

Search instead for one of:

1. a large sieve for families of induced / monomial sheaves with moving
   branch loci;
2. a bilinear estimate for cubic correspondence sums using pairwise branch
   separation rather than simple monodromy;
3. a direct finite-field spectral theorem for the normalized row
   correspondence operator.

If no such theorem exists at the critical support, the remaining route must
exploit the row normalization and physical switching structure internally.

## 7. Relation to the A01 zero-frequency obstruction

The imprimitive structure also explains why the beta=0 coherence is
persistent.

A monomial induced representation contains a natural sheet-permutation
geometry; complete-field square-root cancellation in individual twisted
directions does not automatically destroy a common row-constant mode after
restriction to the physical sparse set.

So this obstruction is consistent with A01/A09's existing spectral audit:
the missing saving is not hidden in a generic big-monodromy theorem.
