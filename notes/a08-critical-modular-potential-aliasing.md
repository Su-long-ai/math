# A08: critical-height root cores can have maximal modular potential energy

Status: **PROVED physical-root obstruction to standalone modular potential
energy.**

A09's corrected multiple-character audit isolates the modular potential set
[
S_p=phi(A'_p)subsetmathbf F_p,
qquad
phi(x)=3ax^2+2bx.
]
A power saving from that route would follow from
[
E^+(S_p)le n^{3-arepsilon}.
]
The exact-integer potential energy is much smaller, but A09 correctly warns
that reduction modulo the genuine first prime can introduce many carries.

This note shows that warning is sharp already for the pure cubic at the
critical height (pasymp n^2).

## 1. Construction

Take
[
P(x)=x^3,qquad phi(x)=3x^2,
]
and a prime
[
pequiv2pmod3.
]
Put
[
n=lfloorsqrt pfloor.
]
Then
[
p=n^{2+o(1)}.
]

Let
[
Q=3(mathbf F_p^	imes)^2.
]
This set has
[
|Q|=(p-1)/2.
]

Consider all cyclic intervals of length
[
L=3n.
]
Every element of (Q) belongs to exactly (L) such intervals, so the
average intersection size is
[
rac{L|Q|}{p}
=
rac{3n(p-1)}{2p}>n
]
for all sufficiently large (p).
Hence one cyclic interval (I) contains at least (n) elements of (Q).

Choose any
[
Ssubset Qcap I,qquad |S|=n.
]
For each (sin S), choose one
[
x_sin{1,ldots,p-1}
]
with
[
3x_s^2equiv spmod p,
]
and put
[
A={x_s:sin S}.
]
Then
[
|A|=n,qquad Asubset[1,p-1],
]
so the physical ambient height is
[
oxed{Mle pasymp n^2.}
	ag{1}
]

Because (pequiv2pmod3), the cube map on (mathbf F_p) is a
permutation.  Therefore
[
oxed{xmapsto P(x)=x^3pmod p}
]
is injective on (A); this is exactly the cleaned first-prime root-score
injectivity used by A01.

Also, by construction,
[
phi(A)mod p=S.
]

## 2. Modular additive energy is maximal

Additive energy is invariant under translation.  Translate the cyclic
interval (I) to an ordinary interval of length (L=3n).
Then
[
|S+S|le2L-1<6n.
]
By Cauchy--Schwarz,
[
E_{mathbf F_p}^+(S)
ge
rac{|S|^4}{|S+S|}
>
oxed{rac{n^3}{6}.}
	ag{2}
]

Thus the modular quadratic-potential set has the **maximal possible energy
exponent**
[
oxed{E_{mathbf F_p}^+(phi(A))gg n^3.}
	ag{3}
]

There is no (n^{-arepsilon}) saving available from the potential set
alone, even at critical height and even after exact score injectivity.

## 3. The exact-integer energy remains divisor-Sidon

Now view the same roots as ordinary positive integers.
The exact potential values are
[
phi_{mathbf Z}(x)=3x^2.
]
An exact additive-energy solution is
[
x_1^2+x_2^2=x_3^2+x_4^2.
]
For each ordered pair ((x_1,x_2)), the integer
[
N=x_1^2+x_2^2le2p^2
]
has only
[
r_2(N)ll_eta p^eta
]
ordered representations as a sum of two squares.
Therefore
[
oxed{
E_{mathbf Z}^+(phi(A))
ll_eta p^eta n^2.
}
	ag{4}
]

Comparing (3) and (4), reduction modulo the first-prime scale can increase
the energy by a full factor
[
n^{1-o(1)}.
]

This is exactly the carry-alias phenomenon in A09's corrected audit.

## 4. What this refutes

The following strengthening is false:

> critical height (Masymp n^2), root-score injectivity modulo the first
> prime, and exact divisor-Sidon potential energy should force
> (E_{mathbf F_p}^+(phi(A))le n^{3-arepsilon}).

It does not.

Therefore the Shkredov--Shparlinski / Hilbert-valued character route cannot
be closed by a standalone modular energy theorem for
(phi(A'_p)).

## 5. Strongest surviving replacement

A09's proposed repair is necessary, not merely technical:

> keep the modular potential coordinate coupled to the **exact pair-score /
> switching coordinate**.

The construction above only controls the root core.  It does not create a
same-((p,t)) heavy collision family with the exact switching distribution
required by the main residual.

Hence the next A08 target is to test whether maximal modular potential
aliasing can coexist with:
- one nonzero exact scalar level;
- broad exact switching frequencies;
- the A01 row-normalized partial-permutation structure;
- broad ordinary defect;
- shared-root/common-neighbor provenance.

If not, the missing theorem should be a joint score--potential energy
statement rather than a potential-only sum-product bound.

Regression:
`experiments/a08_critical_modular_potential_aliasing.py`.
