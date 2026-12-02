# A07 — aggregate audit of the pure-cube pair-gcd cubic CRT

**Status: PROVED exponent audit / negative global conclusion.**
The pair-gcd cubic CRT gives a strong fixed-cell theorem, but summing those
cells does not by itself close a fixed-power superlinear unit level.  This
note records the exact useful region and isolates the primitive/small-gcd
hard core.

Work in one of the three perfect matchings of a pure-cube unit record.  Let
the two physical pair gcds be
[
g, h,
]
so
[
(g,h)=1.
]
The previous checkpoint proves
[
m_{epsilon;g,h}
ll
M^etaleft(1+rac{M^3}{(gh)^3}ight).
	ag{1}
]

For dyadic scales
[
Gle g<2G,qquad Hle h<2H,
]
write (T_{G,H}) for the number of unit records in this cell union.

## 1. Physical pair-gcd tail bound

Let
[
P_{ge G}
=
#{(x,y)in A^2:gcd(x,y)ge G}.
]

If (dmid x,y) and (dge G), then for fixed (x) there are at most
(M/d+1) possible physical integers (y).  Summing only over divisors
(dmid x), of which there are (M^{o(1)}), gives
[
oxed{
P_{ge G}
ll
M^eta nleft(1+rac{M}{G}ight).
}
	ag{2}
]

Once one actual pair in a perfect matching is fixed, the complementary
binary cubic score is prescribed up to the unit shift and has only
(M^{o(1)}) actual pair lifts.  Hence
[
oxed{
T_{G,H}
ll
M^eta n
left(
1+rac{M}{max(G,H)}
ight).
}
	ag{3}
]

At the critical scale (Masymp n^2), the nontrivial part is
[
T_{G,H}ll M^eta rac{n^3}{max(G,H)}.
	ag{4}
]

## 2. Summing the fixed gcd-pair CRT cells

There are at most (O(GH)) exact integer pairs ((g,h)) in the dyadic
box.  Summing (1) over those cells gives
[
oxed{
T_{G,H}
ll
M^eta
left(
GH+rac{M^3}{G^2H^2}
ight).
}
	ag{5}
]

Thus the combined dyadic bound is
[
oxed{
T_{G,H}
ll
M^eta
minleft[
nleft(1+rac{M}{max(G,H)}ight),
quad
GH+rac{M^3}{G^2H^2}
ight].
}
	ag{6}
]

No occupancy information has been discarded in deriving the first term,
and the second uses the exact cubic CRT fibre.

## 3. Critical exponent audit

Put
[
M=n^2,qquad
G=n^x,qquad
H=n^y,
]
and assume (0le xle yle2).

Ignoring the already harmless (n) term in (3), the pair-tail exponent is
[
B_1=3-y.
	ag{7}
]
The CRT-cell-sum exponent is
[
B_2
=
max{x+y, 6-2x-2y}.
	ag{8}
]

For a hypothetical bad mass
[
mge n^{1+delta},
qquad 0<delta<1,
]
the CRT sum alone would need
[
x+y<1+delta
]
and simultaneously
[
6-2x-2y<1+delta.
]
The second inequality is
[
x+y>rac{5-delta}{2}.
]
For (0<delta<1),
[
rac{5-delta}{2}>1+delta
]
whenever (delta<1), with equality only at the endpoint (delta=1).
Therefore:

[
oxed{
B_2ge1+delta
quad	ext{for every dyadic }(G,H)
	ext{ and every fixed }0<delta<1.
}
	ag{9}
]

So the fixed gcd-pair CRT theorem, even though pointwise strong, never by
itself pays an entire dyadic box at a genuine fixed-power excess below the
quadratic endpoint.

The pair-tail bound does pay the extreme region
[
3-y<1+delta,
]
namely
[
oxed{
max(G,H)>n^{2-delta+o(1)}.
}
	ag{10}
]

With a margin, a bad level can therefore delete
[
max(g,h)ge n^{2-delta+ho}
]
at (o(m)) cost for any fixed (ho>0).

## 4. Why all three matchings do not repair this by themselves

After triangle-prime support is removed, the six private edge gcds are
pairwise coprime and
[
prod_egamma_ele M^2.
]
The product of the three complementary matching products is exactly this
six-edge product.  Hence one matching product is always at most
[
M^{2/3}.
]
This is an **upper** product budget, not a lower one.  It guarantees a small
matching product rather than forcing a large cubic CRT modulus.

Therefore the three matching CRTs cannot be multiplied as independent
large-modulus gains.

## 5. Surviving hard core

For a bad unit level with mass (n^{1+delta}), after target/excess-scale
deletions one may impose:

1. no triangle gcd above the existing (M^{1/3-delta/6+o(1)}) cutoff;
2. no individual pair gcd above
   [
   n^{2-delta+o(1)};
   ]
3. the six nontriangle private gcd supports are pairwise coprime;
4. at least one perfect matching has private gcd product at most
   (M^{2/3}).

The remaining obstruction therefore genuinely includes the pairwise
primitive case (g_e=1) on all six edges.  Any closure relying only on
pair-gcd moduli is structurally incomplete.

The higher-value successor is the already-isolated coprime physical-gap
determinant
[
rR-pL=pm1,qquad (p,r)=1,
]
with reciprocal quadratic congruences and A07's near-injective
((h,p)), ((h,u)) gap codes.

## 6. Strategic rule

Use the cubic pair-gcd CRT only as a gcd-rich cleanup and exact structural
normal form.  Do not attempt another unweighted sum over ((g,h)) cells
without a genuinely new correlation input.
