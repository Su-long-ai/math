# A04: cubic-core moduli have near-minimal shifted additive energy

Status: **PROVED / direct A09 sparse-moduli interface.**

The cube-powerful quotient sector produces natural moduli
[
m=r^3
]
which divide the genuine physical pair-score differences.

This note shows that, after dyadic localization, these moduli satisfy the
strongest additive-energy input one could reasonably ask for in the
Baker--Munsch--Shparlinski sparse-moduli large sieve:

[
oxed{
E^+(mathcal M), E_*^+(mathcal M)
ll
|mathcal M|^{2+o(1)}.
}
]

Unlike the old resultant-modulus attempt, there is now also an exact
denominator bridge:
[
r^3mid T(U)-T(V).
]

So the remaining large-sieve attachment problem is no longer a mismatch of
arithmetic labels.  It is specifically the zero/imprimitive-character and
row-normalization projection.

## 1. One outer row has many distinct cubic cores

Work on a near-full cube-powerful sector with
[
mathcal E(k)le n^sigma.
]
Write
[
|k|=r^3c,
qquad
cle n^{6sigma+o(1)}.
]

Fix one outer pair (U).  For one fixed core (r), the possible quotient
values are
[
k=pm c r^3
]
with at most
[
n^{6sigma+o(1)}
]
choices of the integer (c).

For every fixed quotient value, the unconditional physical fibre is
[
n^{5/3+o(1)}.
]
Therefore
[
oxed{
#{V:r_U(V)=r}
ll
n^{5/3+6sigma+o(1)}.
}
	ag{1}
]

If this row has
[
n^{2-o(1)}
]
physical neighbours in the cube-powerful sector, then
[
oxed{
|{r_U(V)}|
ge
n^{1/3-6sigma-o(1)}.
}
	ag{2}
]

Thus every dominant cube-powerful row carries polynomially many distinct
natural cubic moduli.

## 2. Dyadic localization preserves the exponent

All quotient/core variables have polynomial height, so the (r)'s occupy
only
[
O(log n)
=
n^{o(1)}
]
dyadic ranges.

Hence some range
[
Rle r<2R
]
contains a set
[
mathcal R
]
of distinct cores with
[
oxed{
K:=|mathcal R|
ge
n^{1/3-6sigma-o(1)}.
}
	ag{3}
]

The cube moduli
[
mathcal M={r^3:rinmathcal R}
]
lie in
[
[R^3,8R^3].
]
Splitting this fixed factor-(8) range into (O(1)) factor-(2) ranges
retains a subset of the same exponent.  Thus A09's arbitrary dyadic-set
large sieve applies without a regular-growth assumption.

## 3. Fixed sum of two positive cubes is divisor-thin

Let
[
S>0.
]
For positive integers (x,y),
[
x^3+y^3
=
(x+y)(x^2-xy+y^2).
]

Put
[
d=x+y.
]
Then
[
dmid S
]
and
[
S=d(d^2-3xy).
]
Therefore
[
xy=rac{d^2-S/d}{3}.
]
Once the divisor (dmid S) is chosen, the unordered pair
({x,y}) is determined by its sum and product, up to at most two ordered
solutions.

Hence
[
oxed{
#{(x,y)inmathbf Z_{>0}^2:x^3+y^3=S}
le
2	au(S)
=
S^{o(1)}.
}
	ag{4}
]

For all polynomial-height (S) occurring here this is (n^{o(1)}).

## 4. Zero-shift additive energy of the cube moduli

Let
[

u(S)
=
#{(r_1,r_2)inmathcal R^2:r_1^3+r_2^3=S}.
]
By (4),
[
|
u|_inftyle n^{o(1)}.
]
Also
[
sum_S
u(S)=K^2.
]
Therefore
[
oxed{
E^+(mathcal M)
=
sum_S
u(S)^2
le
n^{o(1)}K^2.
}
	ag{5}
]

This is the near-minimal additive-energy scale.

## 5. Every nonzero shifted energy is also near-minimal

For a fixed nonzero integer (h), consider
[
r_1^3+r_2^3-r_3^3-r_4^3=h.
]
Fix
[
(r_3,r_4)inmathcal R^2.
]
Then
[
r_1^3+r_2^3
=
h+r_3^3+r_4^3
]
is one fixed integer.

If it is nonpositive there are no positive solutions.  If it is positive,
(4) gives at most (n^{o(1)}) possible ordered pairs
((r_1,r_2)).

Summing over the (K^2) choices of ((r_3,r_4)),
[
oxed{
E_*^+(mathcal M)
:=
max_{h
e0}
#{
m_1+m_2-m_3-m_4=h
}
le
n^{o(1)}K^2.
}
	ag{6}
]

Thus both energy inputs in A09's dyadic BMS adaptation are optimal up to
subpower factors.

## 6. Sparse-moduli large sieve obtained immediately

A09 proved for an arbitrary dyadic modulus set
[
mathcal Msubset[mathfrak R,2mathfrak R]
]
and coefficient interval of length (Ngemathfrak R):
[
sum_{minmathcal M}
sum_{amod m}^{*}
left|
sum_{jin I}c_j e(aj/m)
ight|^2
]
[
ll
Nleft(
E^+(mathcal M)^{1/4}
+
(1+mathfrak R^2/N)^{1/4}
E_*^+(mathcal M)^{1/4}
ight)
sum|c_j|^2.
]

Using (5)--(6),
[
oxed{
ll
N,K^{1/2+o(1)}
left[
1+
(1+mathfrak R^2/N)^{1/4}
ight]
sum|c_j|^2.
}
	ag{7}
]

Here
[
mathfrak Rasymp R^3.
]

Thus the primitive additive-character family over the achieved cubic-core
moduli has square-root sparse-modulus loss.

## 7. Exact physical denominator bridge

For the original edge,
[
T(U)-T(V)=p,k.
]
In the cube-powerful sector
[
k=pm c r^3.
]
Therefore
[
oxed{
r^3mid T(U)-T(V).
}
	ag{8}
]

So the congruence projector onto the physical neighbour set really uses
additive phases with denominator (r^3):
[
1_{r^3mid T(U)-T(V)}
=
rac1{r^3}
sum_{amod r^3}
eleft(
rac{a(T(U)-T(V))}{r^3}
ight).
	ag{9}
]

This is the denominator bridge that was missing for A09's earlier attempt
to use achieved resultants as sparse moduli.

## 8. Exact remaining attachment problem

Equation (7) controls the **primitive** Farey characters.

The exact congruence projector (9), however, includes

- the zero additive character;
- imprimitive characters which reduce to proper divisors of (r^3);
- and, in the A01 endpoint, reciprocal score-row normalization before the
  final exact-carry projection.

So the remaining obstruction is no longer

> “the available sparse modulus is not the physical denominator.”

That problem is solved in Sector B.

The new precise question is:

> Can the primitive square-root sparse-moduli bound be combined with the
> zero/imprimitive pieces of (9) and A01's (1/N_g) row projection without
> losing the full power?

This is a much closer BMS/A09 interface than the resultant-modulus route.

## 9. Strategic consequence

The A04 final split can now be described analytically.

### Effective-pitch expanded sector

The exact quotient itself has strong relative CRT expansion.

### Cube-powerful sector

Each row supplies a dyadic family of at least
[
n^{1/3-6sigma-o(1)}
]
distinct physical moduli (r^3) with
[
E^+,E_*^+
le
|mathcal M|^{2+o(1)},
]
and the congruence denominator is genuinely (r^3).

Thus the cube-powerful sector is no longer merely a p-adic exceptional
case; it has an explicit sparse-moduli large-sieve structure.  The only
remaining loss is the same exact zero-mode / row-projection phenomenon
already isolated by A01/A09.
