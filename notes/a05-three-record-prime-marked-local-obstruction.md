# A05 — a three-record common-level matching survives the local resultant cuts and a genuine first-prime mark

**Status.** Exact finite obstruction.  This is not an asymptotic counterexample to the residual because the physical roots are not full-length at the critical ambient height.  It rules out a stronger local statement saying that three endpoint-disjoint same-level records plus a common marked prime must already trigger one of the existing pairwise resultant cleanups.

For the pure cube (P(x)=x^3), consider
[
r_1=(25,2,34,45),qquad
r_2=(37,21,35,41),qquad
r_3=(29,8,42,49),
]
in the (+--+) orientation.

All twelve physical roots are distinct, and direct evaluation gives
[
oxed{t(r_1)=t(r_2)=t(r_3)=67438.} 	ag{1}
]
Moreover
[
67438=2cdot7cdot4817,
]
and
[
4817equiv2pmod3. 	ag{2}
]
Since cubing is a permutation of (mathbb F_{4817}), all six pair-score contrasts inside each four-distinct record are nonzero modulo (p=4817).  Thus (pmid t) is a genuine common first-prime mark of exactly the algebraic type used by the one-prime heavy-mass inverse.

The lower defects are
[
(h_1,q_1)=(34,1490),qquad
(h_2,q_2)=(22,1384),qquad
(h_3,q_3)=(28,1414), 	ag{3}
]
so none is on the zero ordinary- or square-defect branch.

## Resultants

The resultants and absolute cross-gap lists are
[
R_1=-97911,qquad G_1={23,9,43,11},
]
[
R_2=3840,qquad G_2={16,2,20,6},
]
[
R_3=-78351,qquad G_3={21,13,41,7}. 	ag{4}
]

For the three unordered pairs:
[
|R_1-R_2|=101751,qquad
rac{min(|R_1|,|R_2|)}{gcd(|R_1|,|R_2|)}=1280,
]
[
|R_1-R_3|=19560,qquad
rac{min(|R_1|,|R_3|)}{gcd(|R_1|,|R_3|)}=26117,
]
[
|R_2-R_3|=82191,qquad
rac{min(|R_2|,|R_3|)}{gcd(|R_2|,|R_3|)}=1280. 	ag{5}
]
In every case the gcd is exactly (3).

Furthermore no element of (G_i) divides (|R_j|) for (i
e j).  Thus the three records pairwise survive all of the following for any threshold (Kle60):

* unequal resultants;
* (|R_i-R_j|>K);
* reduced resultant ratio (>K);
* no cross-gap of one record divides the partner resultant.

This is already a same-level matching of size three, not merely an isolated pair obstruction.

## Critical-height embedding and limitation

Take the ambient physical height
[
M=4816.
]
The displayed roots lie in ([1,M]), while the marked prime satisfies
[
p=M+1.
]
Pad the ambient input by arbitrary distinct roots to size (nasympsqrt M).  Then (pasymp n^2), so the prime is genuinely on the critical first-prime scale.

However the twelve displayed roots themselves lie below (49), far below the ambient height (M).  Their cross-gaps are not full-length, and the fixture does not satisfy the asymptotic long-chord condition inherited from the true final residual.  It therefore does **not** refute a theorem that crucially uses full physical aperture.

## Consequence

The next A05 matching theorem cannot be purely local in the data
[
(t,p,h,q,R,	ext{cross-gap divisibility})
]
of two or three records.  A valid residual theorem must use at least one genuinely global/physical input absent here, such as

* full-length chord geometry;
* polynomially many records on the common level;
* the A01 normalized Type-II row structure;
* A04 rectangle incidence among many root-pair edges.

This finite fixture is the current boundary between local exclusions and the genuinely global matching problem.
