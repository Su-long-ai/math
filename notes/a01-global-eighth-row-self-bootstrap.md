# A01 — global-eighth self-bootstrap forces the live row scale down to (n^{delta/4})

Status: **PROVED reduction.**  The main scalar eighth remains OPEN.

This note sharpens the dyadic row localization in
`a01-dyadic-row-energy-localization.md` by feeding the **same original
scalar eighth energy** back into the row-normalized colored energy.

The point is simple but important: after one fixes a dyadic score-row size
(R), the reciprocal row weights contribute (R^{-2}), while the remaining
unweighted carry energy is literally a subenergy of the original cubic
eighth moment.  Since a nonzero carry has only (O(1)) first-range prime
divisors, there is no extra prime loss.

## 1. Setup

For one usable first prime (p), let
[
mathcal G_{p,R}
=
{g:Rle N_{p,g}<2R}
]
and
[
W_{p,R}(t)
=
rac1{n^2}
sum_{ginmathcal G_{p,R}}
rac{C_{p,g}(t)}{N_{p,g}},
qquad t
e0.
	ag{1}
]

Put
[
B_{p,R}(t)
=
sum_{ginmathcal G_{p,R}}C_{p,g}(t).
	ag{2}
]
Since (N_{p,g}ge R),
[
oxed{
W_{p,R}(t)
le
rac{B_{p,R}(t)}{n^2R}.
}
	ag{3}
]

Let (B(t)) denote the full ordered four-root multiplicity
[
B(t)
=
#{(x,y,z,w)in A^4:
P(x)-P(y)-P(z)+P(w)=t}.
	ag{4}
]
Every (p)-clean / role-split / marked family is a subfamily of the full
one, hence
[
B_{p,R}(t)le B(t).
	ag{5}
]

Moreover (C_{p,g}(t)>0) implies (pmid t).

## 2. Prime overlap is bounded

On the fixed-ratio first-prime band,
[
p=n^{2-o(1)}
]
while every nonzero scalar carry has polynomial height
[
0<|t|ll_P M^3=n^{6+o(1)}.
]
Therefore one fixed nonzero (t) is divisible by only
[
O_P(1)
	ag{6}
]
primes from the first-prime band.

Consequently
[
egin{aligned}
mathcal E_R
:=
sum_psum_{t
e0}W_{p,R}(t)^2
&le
rac1{n^4R^2}
sum_psum_{t
e0}B_{p,R}(t)^2
\
&le
rac1{n^4R^2}
sum_{t
e0}
#{p:pmid t},B(t)^2
\
&ll_P
rac1{n^4R^2}
sum_tB(t)^2.
end{aligned}
	ag{7}
]

But
[
sum_tB(t)^2
=
E_8(P,A)
	ag{8}
]
for the original scalar sign pattern, up to harmless role/distinctness
restrictions that only decrease the left side.  Thus
[
oxed{
mathcal E_R
ll_P
rac{E_8(P,A)}{n^4R^2}.
}
	ag{9}
]

This upper is independent of the binary-score divisor bound (D).

## 3. General exponent form

Suppose the full scalar eighth obeys, on the scale under discussion,
[
E_8(P,A)le n^{5+Delta+o(1)}.
	ag{10}
]
Then
[
oxed{
mathcal E_R
le
n^{1+Delta+o(1)}R^{-2}.
}
	ag{11}
]

Suppose in addition that the actual dyadic Fourier band being inverted
forces
[
mathcal E_R
ge
n^{1+delta/2-o(1)}
	ag{12}
]
on this row scale.  Comparing (11)--(12),
[
R^2
le
n^{Delta-delta/2+o(1)},
]
hence
[
oxed{
R
le
n^{Delta/2-delta/4+o(1)}.
}
	ag{13}
]

This is the useful two-exponent form: the row scale is controlled by the
gap between the global eighth exponent (Delta) and the actual band
exponent (delta).

## 4. Maximal excess band gives (Rle n^{delta/4})

For a genuine polynomial counterexample, define the global excess exponent
(delta_*>0) by
[
E_8(P,A)
=
n^{5+delta_*+o(1)}.
	ag{14}
]
A logarithmic dyadic decomposition of the Fourier amplitude contains a band
with contribution
[
n^{5+delta_*-o(1)}.
	ag{15}
]
Run the one-prime inverse on such a maximal band.  In (13) take
[
Delta=delta_*,
qquad
delta=delta_*.
]
Then every dyadic row scale carrying the forced supercritical normalized
colored energy satisfies
[
oxed{
Rle n^{delta_*/4+o(1)}.
}
	ag{16}
]

This improves the previous localization
[
Rle n^{1-delta_*/2+o(1)}
]
by a large margin when (delta_*) is small.

## 5. Heavy levels must then use superlinearly many score rows

On the same maximal band, the standard heavy trimming retains exact scalar
levels with marked multiplicity
[
m_{p,t}
ge
n^{1+delta_*/2-o(1)}
	ag{17}
]
on the power-scale colored reservoir.

Inside a row of size (N_gasymp R), exact binary-score multiplicity gives
[
C_g(t)le D N_gle n^{o(1)}R.
	ag{18}
]
Therefore an exact heavy level needs at least
[
rac{m_{p,t}}{n^{o(1)}R}
]
active score rows.  Combining (16)--(18),
[
oxed{
R_p(t)
ge
n^{1+delta_*/4-o(1)}.
}
	ag{19}
]

Thus any maximal-excess counterexample is forced into a very rigid regime:

- each live score row is tiny:
  [
  N_gle n^{delta_*/4+o(1)};
  ]
- yet each heavy exact level occupies a **superlinear** number
  [
  n^{1+delta_*/4-o(1)}
  ]
  of distinct score residues.

This is much sharper than the earlier statement that medium/small rows
remain.

## 6. Interface with the latest mutual-Sidon theorem

Latest main proves that every pair of nonzero score rows is a uniformly
mutual-Sidon family in derivative-potential space:
[
sum_d r_{G,H}(d)^2
ll_P N_GN_H.
	ag{20}
]

The self-bootstrap above shows that the only remaining covariance must come
from an enormous collection of **tiny** mutually-Sidon rows, rather than a
few medium/large curves.

Hence the next theorem should target the many-row coherence directly.  A
pairwise estimate is already at its natural scale; the needed gain must use
the simultaneous presence of (n^{1+delta/4-o(1)}) active rows on one
exact carry, or the fact that all those rows arise from the same physical
(n)-point cubic root set.

## 7. Scope

The proof uses the global eighth energy only as a self-consistency upper.
It does not assume the desired fifth-scale theorem.

If one does not choose a maximal excess band, use the general form (13).
The clean (n^{delta/4}) endpoint is reserved for a dyadic band realizing
the global excess exponent up to (o(1)).
