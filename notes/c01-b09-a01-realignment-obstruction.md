# C01 — B09/A01 realignment obstruction and the exact four-cycle successor

**Status: PROVED functional-analytic obstruction + exact operator reduction.**  
Branch: `research/c01-global-endpoint-sum`  
Issue: #22

This checkpoint starts from B09 checkpoint 12 on
`research/aux-b09-anchored-conic-incidence`: phase-slice resummation is
lossless, and the remaining issue is to combine the A01 first-prime
class-square with the crossed B09 partial-unitary/Bessel structure.

The first conclusion here is negative but sharp:

> a partial monomial unitary in the B09/A02 matricization need not remain a
> contraction after the alternate A01 pairing.  The change of pairing is a
> tensor realignment, and realignment can enlarge operator norm by a full
> polynomial factor.

Therefore no proof that uses only "B09 is unitary" plus the size of an A01
prime class can close C01.  A genuinely arithmetic bound on the realigned
support/codegrees is required.

## 1. Lifted atom space: the prime label itself is not the commutator

Let (mathcal R) be any fixed generic endpoint-disjoint physical atom
family after all deterministic B09 slice labels and bounded-fibre colors
have been added.  On the lifted Hilbert space
[
mathcal H_{m atom}=ell^2(mathcal R),
]
the original first-prime label is a diagonal function of the physical atom.
For a first prime (p), let
[
(P_p f)(r)=1_{{p(r)=p}}f(r).
]

All B09 character/phase multipliers are also diagonal on the physical atom,
and the sign/lift map is only a permutation of the refined phase labels.
Consequently the literal support projection (P_p) commutes on
(mathcal H_{m atom}) with these lifted phase multipliers.

So the open step in checkpoint 12 is **not** caused by the prime label being
destroyed by the B09 phase.  The loss appears when the same atom is pushed
to two different endpoint matricizations:

* the B09/A02 outer--inner pairing used by the monomial-unitary Bessel bound;
* the alternate A01 pairing
  [
  (widehat U_0,widehat U_1)mid(widehat V_0,widehat V_1)
  ]
  from B09 checkpoint 11, where the genuine first prime is visible.

Pushforward coalesces many atoms into one endpoint coordinate.  Coalescence
and tensor realignment are the actual obstruction.

## 2. A sharp abstract counterexample

Let (dge2), and consider the four-index tensor
[
T_{ab,cd}=1_{{a=c}}1_{{b=d}},
qquad a,b,c,din[d].
]

In the B09-style matricization ((a,b)mid(c,d)), this is the identity
matrix (I_{d^2}), hence
[
|T|_{mathrm{op}}=1.
]

Now realign the same tensor as
[
R_{(a,c),(b,d)}:=T_{ab,cd}.
]
Only rows with (a=c) and columns with (b=d) survive, and on those
(d) rows and (d) columns every entry equals (1).  Thus the nonzero
block of (R) is exactly the all-ones matrix (J_d), so
[
oxed{|R|_{mathrm{op}}=d.}
]

Hence a perfect permutation/monomial-unitary tensor in one pairing can be a
maximally coherent rank-one block in the crossed pairing.  This remains
true with arbitrary unit-modulus row/column phases.

This refutes the following possible C01 shortcut:

> "the B09 partial permutation has norm one, therefore after the alternate
> A01 pairing one may insert the first-prime class-square without any new
> arithmetic input."

The statement is false even before any number-theoretic restrictions are
added.

## 3. Exact realigned operator for the physical C01 atom

For one refined physical family, define the alternate-pairing matrix
[
mathcal K(X,Y)
=
sum_{substack{rinmathcal R\
A(r)=X, B(r)=Y}}
omega_r,
]
where
[
X=(widehat U_0,widehat U_1),qquad
Y=(widehat V_0,widehat V_1),
]
and (omega_r) contains

* the B09 unit-modulus phase multiplier;
* the exact lift/code color;
* the original row factor, split in any fixed symmetric convention,
  e.g. (1/sqrt{N_{g(r)}N_{h(r)}}) on each endpoint side.

The full joint step is a bound for this **realigned** matrix (or its direct
sum over the deterministic phase/code labels).  B09 checkpoint 12 already
shows that direct-summing the labels creates no cardinality loss.

Thus the remaining question is not the number of ((delta,S)) slices:
it is the operator norm of (mathcal K) in the alternate A01
matricization.

## 4. Schatten-4 identity: the missing quantity is a weighted four-cycle energy

For every finite matrix (mathcal K),
[
|mathcal K|_{m op}^4
le
|mathcal K|_{S_4}^4
=
operatorname{tr}igl((mathcal Kmathcal K^*)^2igr).
]
Expanding gives the exact identity
[
oxed{
|mathcal K|_{S_4}^4
=
sum_{X,X'}
left|
sum_Y
mathcal K(X,Y)overline{mathcal K(X',Y)}
ight|^2.
}
	ag{1}
]

Expanding once more,
[
|mathcal K|_{S_4}^4
=
sum_{X,X'}sum_{Y,Y'}
mathcal K(X,Y)overline{mathcal K(X',Y)}
overline{mathcal K(X,Y')}mathcal K(X',Y').
	ag{2}
]

For a (0/1) support this is exactly the number of ordered four-cycles in
the alternate-pairing bipartite graph, with diagonal/backtracking terms
included.  With the physical B09 phases and row factors it is the
corresponding signed/weighted four-cycle energy.

Therefore a sufficient joint-operator route is:

> bound the row-normalized four-cycle energy (1) of the alternate
> prime-preserving pairing at the exponent required by the A01 covariance.

This is precisely the arithmetic information absent from the abstract
B09 unitary theorem.  It is also the natural interface to C04's
projected-fiber codegree work.

## 5. Why this is strictly sharper than a degree/Schur bound

Checkpoint 11 gives, for one fixed outer A01 anchor and one first prime,
at most (n^{1+o(1)}) admissible first-prime neighbors, with only
(M^{o(1)}) complementary-score choices after the anti-diagonal is fixed.
Thus an absolute-value Schur estimate only sees degree
[
Dle n^{1+o(1)}.
]
It gives
[
|mathcal K|_{m op}le n^{1+o(1)}
]
(up to the retained row weights), which is exactly the kind of bound that
the realignment example shows can be sharp without extra arithmetic.

To improve this, one must show that two different alternate outer vertices
cannot share a large coherent set of inner vertices, or that the B09 phases
cancel on such common-neighbor sets.  In other words, the missing saving is
a **codegree/four-cycle** saving, not another one-vertex degree bound.

## 6. Physical successor

For the actual C01 atom define
[
mathfrak c(X,X')
=
sum_Y
mathcal K(X,Y)overline{mathcal K(X',Y)}.
]
The next target is to split:

1. (X=X'): diagonal terms, paid by the already-known endpoint energy and
   exact row normalization;
2. (X
e X'), shared physical endpoint: paid by A05's shared-root
   covariance theorem and must not be counted again;
3. (X
e X'), endpoint-disjoint: the true residual.

On the last sector, insert the A02 exact code and B09 phase coordinates
before absolute values and prove either

[
sum_{X
e X'}|mathfrak c(X,X')|^2
le 	ext{target scale},
]

or a stronger dyadic codegree estimate implying it.

The identity-tensor counterexample proves that some arithmetic hypothesis
of exactly this kind is necessary.

## 7. Impact

**CLAIM.** Phase-slice multiplicity is not the remaining issue, and the
literal first-prime label is not lost on the lifted atom space.  The
unresolved operation is tensor realignment/coalescence between the B09/A02
pairing and the alternate A01 pairing.

**OBSTRUCTION.** A monomial unitary can realign to an operator of norm
(d).  Hence no generic Hilbert-space argument can combine checkpoint 11
and checkpoint 12.

**SUCCESSOR.** Bound the row-normalized alternate-pairing weighted
four-cycle/codegree energy, using the exact A02 code, B09 phase labels,
endpoint-disjointness, and existing A05 shared-root payment.
