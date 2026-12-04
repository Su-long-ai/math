# Three-record primitive secant eliminant: repeated projector primes are genuine; common fresh divisors are still swallowed

**Branch:** `research/main-three-record-primitive-determinant-20261204`  
**Date:** 2026-12-04  
**Status:** PROVED first primitive three-record eliminant and an exact fresh-divisor no-go. The unrestricted scalar eighth moment remains **OPEN**.

This continues the P0 successor isolated in
`notes/incidence-closure-two-row-saturation-and-shared-carrier-successor.md`.
All statements are on the genuine fixed nonzero-(t) moment rows and retain
the original physical records, actual projector primes, reciprocal-row
weights, outer normalization and projection order.

For a true row (R), write
[
 d_R
e0,qquad Q_R,qquad ho_R=Q_R/d_R.
]
For an ordered pair ((R,S)), put
[
 D_{RS}=Q_Rd_S-Q_Sd_R,qquad
 C_{RS}=d_Rd_S(d_R-d_S),
]
so that on the nonvertical sector
[
 s(R,S)=rac{D_{RS}}{C_{RS}}
       =rac{ho_R-ho_S}{d_R-d_S}.
]
The genuine synchronized projector at a globally fixed label (lambda)
uses an actual prime (q) with
[
 qmid N_lambda(R,S):=D_{RS}+lambda C_{RS},
 qquad q
mid C_{RS}.
]

## 1. The first three-record eliminant

Fix a base row (E) and two companions (F,G), with
[
 C_{EF}C_{EG}
e0.
]
For two fixed projection labels (lambda,mu), define
[
 mathcal J_{lambda,mu}(E;F,G)
 =
 N_lambda(E,F)C_{EG}
 -
 N_mu(E,G)C_{EF}.
]
Expanding,
[
 mathcal J_{lambda,mu}
 =
 D_{EF}C_{EG}-D_{EG}C_{EF}
 +(lambda-mu)C_{EF}C_{EG}.
]
There is exactly one forced polynomial factor (d_E):
[
 oxed{mathcal J_{lambda,mu}=d_E,mathcal P_{lambda,mu}},
]
where
[
egin{aligned}
 mathcal P_{lambda,mu}
 ={}&
 Q_Ed_Fd_G(d_F-d_G)
 +Q_Fd_Ed_G(d_G-d_E)\
 &+Q_Gd_Ed_F(d_E-d_F)\
 &+(lambda-mu)
 d_Ed_Fd_G(d_E-d_F)(d_E-d_G).
end{aligned}
	ag{1}
]
For (lambda=mu), this is, up to sign,
[
 oxed{
 mathcal P_{lambda,lambda}
 =
 -d_Ed_Fd_G
 det
 egin{pmatrix}
 1&d_E&ho_E\
 1&d_F&ho_F\
 1&d_G&ho_G
 end{pmatrix}.
 }
	ag{2}
]

The quotient (1) is genuinely primitive with respect to the individual row
defects: it is not divisible in
(mathbb Z[d_E,d_F,d_G,Q_E,Q_F,Q_G]) by any one of
(d_E,d_F,d_G). Indeed,
[
 mathcal P_{lambda,mu}|_{d_F=0}
 =
 Q_Fd_Ed_G(d_G-d_E),
]
and the analogous specializations at (d_G=0) and (d_E=0) are generically
nonzero.

Thus the obvious factor introduced by eliminating two pairwise projector
equations can be removed without leaving a product of all three row defects.

## 2. Every repeated actual projector prime divides the primitive quotient

Suppose the same actual rational prime (q) occurs on the two incident
edges, at slots (lambda) and (mu):
[
 qmid N_lambda(E,F),qquad
 qmid N_mu(E,G).
]
The genuine projector masks give
[
 q
mid C_{EF}C_{EG},
]
and in particular (q
mid d_E).

By construction,
[
 qmidmathcal J_{lambda,mu}=d_Emathcal P_{lambda,mu},
]
hence
[
 oxed{qmidmathcal P_{lambda,mu}(E;F,G).}
	ag{3}
]

This is a legal three-record divisor attachment.  It is stronger than
saying that the two edge codes happen to reuse a prime name: after removing
the forced base-row factor, the repeated name divides a polynomial involving
all three true moment records.

The height of (1) is polynomial in the physical height (and in the globally
fixed polynomial-height labels), so whenever
(mathcal P_{lambda,mu}
e0), only (M^{o(1)}) bank primes can be
attached to the same ordered triple.

## 3. The zero branch is not a new large carrier

Using (D_{RS}=C_{RS}s(R,S)),
[
 mathcal J_{lambda,mu}
 =
 C_{EF}C_{EG}
 igl(s(E,F)+lambda-s(E,G)-muigr).
]
Therefore
[
 oxed{
 mathcal P_{lambda,mu}=0
 iff
 s(E,G)=s(E,F)+lambda-mu.
 }
	ag{4}
]
For fixed (E,F,lambda,mu), the right side prescribes one exact
nonvertical affine line through the true point ((d_E,ho_E)).
The existing exact line receiver therefore leaves only
[
 oxed{M^{o(1)}}
]
physical choices for (G).

For (lambda=mu), (4) is simply collinearity of the three true moment
points, consistent with (2).

Thus the vanishing branch of the first primitive eliminant is already a
small-fibre sector; it does **not** generate the missing rich carrier by
itself.

## 4. Exact obstruction: a common fresh divisor of two companions is still tautological

The fresh-denominator program supplies primes or prime powers entering
(d_F,d_G) rather than the projector numerators.  The quotient (1) does not
yet consume such a recurrence.

Indeed every monomial of (mathcal P_{lambda,mu}) contains at least one
of (d_F,d_G), so
[
 oxed{
 mathcal P_{lambda,mu}in(d_F,d_G).
 }
	ag{5}
]
Consequently, if a prime (r) divides both (d_F) and (d_G), then
[
 rmidmathcal P_{lambda,mu}
]
for purely formal reasons, independently of all moment information.

This remains true even though (mathcal P_{lambda,mu}) has no single
universal row-defect factor.  Therefore “divide out (d_E)” is enough for
repeated **projector** primes, but not for a recurrent fresh prime shared by
the two companions.

The distinction is sharp.  If (rmid d_F) but
[
 r
mid d_Ed_G(d_G-d_E)Q_F,
]
then
[
 mathcal P_{lambda,mu}
 equiv
 Q_Fd_Ed_G(d_G-d_E)
otequiv0pmod r.
]
So a fresh prime on only one companion is not automatically a divisor of
this eliminant either.

## 5. What this resolves

The P0 request asked for the first multi-record resultant/determinant whose
primitive part is not simply swallowed by the known row factors.

For **repeated actual secant-projector names**, (1)--(4) provide exactly
such an object:

[
 oxed{
 	ext{same projector prime on }(E,F),(E,G)
 Longrightarrow
 qmidmathcal P_{lambda,mu},
 }
]
with a subpower zero branch and no individual (d_E,d_F,d_G) factor left.

This makes repeated projector-name reuse a genuine three-record arithmetic
event rather than a two-row incidence restatement.

For **common fresh denominator primes**, the same candidate fails by the
ideal obstruction (5).  This rules out one tempting but invalid splice
between the secant and fresh-denominator branches.

## 6. Highest-value successor

The next eliminant must add one physical coordinate whose reduction is not
in the ideal ((d_F,d_G)).  The natural available input is the already
retained separated transverse cubic-score mark / common-translate data.

The concrete test is:

1. retain the two projector equations on ((E,F)) and ((E,G));
2. retain one genuine transverse score equation before eliminating the
   physical chord/outer record;
3. form the smallest determinant/resultant in which the transverse row
   contributes a term surviving (d_F=d_G=0);
4. divide only genuine universal factors;
5. check whether a recurrent fresh prime or prime power now divides the
   primitive quotient non-tautologically.

If no such term survives, then the fresh-denominator route and the
projector route are algebraically transverse at three records, and the
next viable object must use a full physical (C_4)/rectangle rather than a
star.

No scalar-eighth closure is claimed here.
