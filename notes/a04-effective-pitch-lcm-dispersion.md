# A04: effective-pitch sectors force stronger three-quotient LCM dispersion

Status: **PROVED.**

This combines two previous A04 theorems:

1. the low-relative-LCM counting argument on a fixed rich outer triple;
2. the effective-pitch refinement of the physical fixed-quotient fibre.

The result interpolates continuously between the unconditional
[
n^{1/9-o(1)}
]
relative-LCM expansion and the squarefree-like
[
n^{1/3-o(1)}
]
endpoint.

## 1. Effective-pitch parameter

For one nonzero quotient (k), define
[
mathcal E(k)
=
rac{Q_0(|k|)}{|k|^{1/3}},
]
where
[
Q_0(q)
=
prod_{ell^eVert q}
ell^{max(0,lceil(e-v_ell(a))/3ceil)}
]
for
[
P(X)=aX^3+cdots.
]

The fixed-quotient physical fibre theorem gives, uniformly in one fixed
outer pair (U),
[
#{V:k_U(V)=k}
ll
n^{1+o(1)}
left(
1+rac{n^{2/3}}{mathcal E(k)}
ight).
	ag{1}
]

Hence on a sector satisfying
[
mathcal E(k)ge n^sigma
]
with (0lesigmale2/3),
[
oxed{
#{V:k_U(V)=k}
ll
n^{5/3-sigma+o(1)}.
}
	ag{2}
]

For (sigmage2/3), the linear floor takes over:
[
oxed{
#{V:k_U(V)=k}
ll
n^{1+o(1)}.
}
	ag{3}
]

It is convenient to write
[
alpha(sigma)
=
maxleft(1,rac53-sigmaight).
	ag{4}
]
Then the fixed-(k) fibre is
[
n^{alpha(sigma)+o(1)}.
]

## 2. Low relative LCM still gives only (R^3) quotient values

Fix a generic rich outer triple
[
(U_0,U_1,U_2).
]
For a common inner neighbour (V), write
[
k_i=k_i(V).
]
Set
[
Q(V)
=
rac{
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
}{
min_i|k_i|
}.
]

As in
`a04-rich-fan-quotient-lcm-dispersion.md`, write
[
D=gcd(|k_0|,|k_1|,|k_2|),
qquad
h_i=|k_i|/D.
]
If
[
Q(V)le R,
]
then
[
h_ile R^3
qquad(i=0,1,2).
	ag{5}
]

The common divisor (D) divides the fixed outer score differences, so on
one fixed outer triple it has only
[
n^{o(1)}
]
possible values.

Therefore, after designating one row (i), the signed quotient (k_i)
uses at most
[
oxed{
n^{o(1)}R^3
}
	ag{6}
]
possible values throughout the low-(Q) sector.

## 3. Sector-wise low-LCM count

Fix one row index (iin{0,1,2}) and a sector in which
[
mathcal E(k_i(V))ge n^sigma.
	ag{7}
]

Combining (6) with the fixed-value fibre
[
n^{alpha(sigma)+o(1)},
]
we obtain
[
oxed{
#{V:
Q(V)le R, 
mathcal E(k_i(V))ge n^sigma
}
ll
n^{alpha(sigma)+o(1)}R^3.
}
	ag{8}
]

This is the desired sector-wise strengthening.

If the condition “at least one of the three rows has
(mathcal E(k_i)ge n^sigma)” is used instead, partition into the three
possible designated rows.  The constant factor (3) is harmless, so (8)
still holds at exponent level.

## 4. Forced relative-LCM exponent

Suppose such a sector carries
[
n^{2-o(1)}
]
common physical neighbours.

Take
[
R=n^{ho-arepsilon}
]
for fixed (arepsilon>0).  Equation (8) is power-small whenever
[
alpha(sigma)+3ho<2.
]

Therefore the largest forced exponent is
[
ho(sigma)
=
rac{2-alpha(sigma)}3.
]

Using (4),
[
oxed{
ho(sigma)
=
minleft(
rac13,,
rac19+rac{sigma}{3}
ight).
}
	ag{9}
]

Thus almost all of a near-full sector satisfies
[
oxed{
Q(V)
ge
n^{ho(sigma)-o(1)}.
}
	ag{10}
]

## 5. Important special cases

### Unconditional

Take (sigma=0).  Then
[
ho(0)=1/9,
]
recovering the previous theorem:
[
Q(V)ge n^{1/9-o(1)}.
]

### Mild cube-free expansion

If
[
mathcal E(k_i)ge n^{1/3-o(1)}
]
on one row, then
[
ho=1/9+1/9=2/9,
]
so
[
Q(V)ge n^{2/9-o(1)}.
]

### Squarefree-like endpoint

If
[
mathcal E(k_i)ge n^{2/3-o(1)},
]
the fixed quotient fibre is linear and
[
oxed{
Q(V)ge n^{1/3-o(1)}.
}
	ag{11}
]

In particular this applies when (k_i) is squarefree and
[
|k_i|ge n^{1-o(1)}.
]

## 6. Cube-powerful complement

Ignoring the finitely many primes dividing the leading coefficient, write
[
|k|=r^3s^2t
]
with (s,t) squarefree and pairwise coprime.  Then
[
mathcal E(k)asymp_P s^{1/3}t^{2/3}.
]

Therefore failure of a strong effective-pitch sector means that
[
s,t^2
]
is small.  In other words, most of the quotient is carried by genuine cube
powers rather than by its cube-free kernel.

The remaining hard complement is consequently an explicit
**cube-powerful quotient-lift sector**, not a generic large quotient.

## 7. Interface with the live zero mode

A09 identifies
[
k=t/p
]
as the exact integer lift invisible to pure finite-field row theorems.  The
present result says that this lift is not only broad: unless it is
cube-ramified, the three simultaneous row lifts on a rich fan have a
powerfully expanding CRT modulus.

So the live A01/A09 endpoint can now be split into:

1. **effective-pitch expanded quotient sector**, with relative LCM exponent
   between (1/9) and (1/3);
2. **cube-powerful quotient sector**, where the exact lift has unusually
   small cubic congruence pitch and must be attacked (p)-adically.

This is the natural A04 handoff to the two-digit polynomial-quotient
interface.
