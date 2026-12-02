# A07 — audit of the A04 cubic-modulus large sieve on the rich triangle family

**Status: NEGATIVE exponent audit / precise successor target.**
The A04 full residue-class sparse-moduli theorem attaches perfectly to the
pure-cube triangle moduli (G^3), but by itself it does not close any
fixed-power superlinear triangle branch at the critical scale.

This note records the exact deficit so the same attachment is not retried
without an additional bilinear input.

## 1. The A04 theorem attaches with no denominator mismatch

Let
[
mathcal Gsubset[R,2R],qquad K=|mathcal G|,
]
and use the cubic moduli
[
mathcal M={G^3:Ginmathcal G},
qquad
mathfrak Rasymp R^3.
]

For the physical root interval ([1,M]), take coefficient length
[
N=M
]
and coefficients (c_x=1_A(x)), so
[
sum|c_x|^2=n.
]

The triangle missing-root condition is exactly
[
x^3equivpm1pmod{G^3}.
]
For each (G), this is a union of only (M^{o(1)}) residue classes modulo
(G^3).  Splitting those classes and applying A04's full exact residue
projector gives
[
oxed{
sum_{Ginmathcal G} C_G^2
ll
rac{M}{R^3}
K^{1/2+o(1)}
left[
1+
left(1+rac{R^6}{M}ight)^{1/4}
ight]n.
}
	ag{1}
]

There is no primitive/imprimitive or denominator mismatch here.  The
hypothesis (Ngemathfrak R) holds on the retained A07 triangle branch
because (G^3le M).

## 2. Rich-family lower bound

On the A07 rich modulus family,
[
C_Gasymp V,
]
hence
[
oxed{
sum_{Ginmathcal G}C_G^2
asymp KV^2.
}
	ag{2}
]

Combining (1)--(2),
[
oxed{
K^{1/2}V^2
ll
rac{Mn}{R^3}
left[
1+
left(1+rac{R^6}{M}ight)^{1/4}
ight]
n^{o(1)}.
}
	ag{3}
]

This is the strongest consequence supplied by the existing A04 projector
without using the divisibility population (N_G).

## 3. Balanced critical saturation shows the deficit

Take the hardest entropy-balanced superlinear profile
[
T=n^{1+delta},
]
[
K=n^{1-delta},
qquad
N_Gasymp C_Gasymp n^delta,
	ag{4}
]
which saturates
[
KN_Gasymp KC_Gasymp n
]
and
[
KN_GC_Gasymp T.
]

At critical height
[
Masymp n^2,
]
the trivial occupancy threshold for (C_Gasymp n^delta) is
[
G^3asymp rac{M}{n^delta}
=
n^{2-delta}.
	ag{5}
]
Thus
[
rac{M}{R^3}asymp n^delta,
]
and
[
left(1+rac{R^6}{M}ight)^{1/4}
asymp
n^{(1-delta)/2}
qquad(0<delta<1).
]
Equation (1) then gives
[
oxed{
sum C_G^2
ll n^{2+o(1)}.
}
	ag{6}
]

But the rich-family lower bound is only
[
oxed{
sum C_G^2
asymp
K,n^{2delta}
=
n^{1+delta}.
}
	ag{7}
]

Therefore the current large sieve misses by
[
oxed{
n^{1-delta},
}
	ag{8}
]
exactly the modulus-family entropy (K) in the balanced model.

No fixed (0<delta<1) is contradicted.

## 4. Why the missing factor is structural

The triangle cell is
[
m_Gll M^eta N_GC_G.
]
A04's theorem sees only the residue-class population (C_G).  It does not
use the simultaneous fact that the **same modulus (G)** divides a second
physical root population of size (N_G).

The missing theorem must therefore couple the two physical sides.  A
one-sided improvement of primitive/imprimitive character bookkeeping cannot
repair (8); A04 already has the full exact projector.

The desired object is a bilinear / incidence estimate for the actual
triangle completion
[
Gmid y,
qquad
x^3equivpm1pmod{G^3},
]
together with the final fixed binary cubic sum/difference equation for the
other two roots.

A bound on (sum C_G^2) alone is below the required scale.

## 5. Successor target

Any useful external or internal theorem should exploit at least one of:

1. the simultaneous pair of congruences
   [
   Gmid y,qquad x^3equivpm1pmod{G^3};
   ]
2. the binary cubic completion attached to ((G,x,y));
3. correlation between the zero-residue and cubic-unit-root populations
   across the same sublinear modulus family.

A plain BMS cubic-modulus large sieve, even with all imprimitive
characters included, is now audited and should not be retried as a complete
closure mechanism.
