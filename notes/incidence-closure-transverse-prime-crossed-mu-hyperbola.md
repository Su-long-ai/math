# Transverse native prime forces a fixed crossed-source-mu hyperbola

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact same-rectangle finite-field splice + aggregation guardrail. The unrestricted scalar eighth remains **OPEN**.

The short-C4 residual has been reduced to broad exact connector-score support together with broad crossed source-(mu) support. The global two-native theorem supplies a transverse native prime on exactly the same eight-root B09 rectangle, but positive retention on the restricted hollow-C4 edge set remains open.

This note identifies the exact geometric payoff if that second prime is retained.

## 1. Exact crossed-source identity

For the matching-0 source roots
[
a_0,a_1,a_2,a_3
]
put
[
h=P_kappa(a_1)-P_kappa(a_0),
qquad
d_{23}=P_kappa(a_3)-P_kappa(a_2).
]
Define
[
M_1=mu((a_0,a_2),(a_1,a_3)),
qquad
M_2=mu((a_0,a_3),(a_1,a_2)).
]

The exact crossed-source inversion identities are
[
M_1-M_2
=
-2,rac{a_2-a_3}{a_0-a_1},
]
[
M_1+M_2
=
2,rac{Q_kappa(a_2,a_3)}
        {Q_kappa(a_0,a_1)}.
]
Multiplying and using
[
P_kappa(x)-P_kappa(y)
=
(x-y)Q_kappa(x,y)
]
gives the characteristic-zero rational identity
[
oxed{
M_1^2-M_2^2
=
-4,rac{d_{23}}{h}.
}
	ag{1}
]

No native-prime assumption is used in (1).

## 2. First transverse B09 rectangle

For the root-disjoint pairing (E_{02}sim E_{13}), the exact horizontal increment is already known to be
[
Delta_1=d_{23}-h.
	ag{2}
]

Suppose a genuine transverse prime (q) survives on this same physical edge:
[
qmidDelta_1,
]
with the eight roots of the B09 rectangle globally root/score-injective modulo (q).

The source connector roots (a_0,a_1) are among these eight roots, so score injectivity gives
[
h=P(a_1)-P(a_0)
otequiv0pmod q.
]
Likewise (d_{23}
otequiv0pmod q).

Hence (1) may be reduced modulo (q). From (2),
[
d_{23}equiv hpmod q,
]
and therefore
[
oxed{
M_1^2-M_2^2equiv-4pmod q.
}
	ag{3}
]

Thus the source-(mu) point lies on the fixed degree-two curve
[
oxed{
mathcal H_-:quad X^2-Y^2=-4.
}
	ag{4}
]

## 3. Second transverse rectangle

For the other root-disjoint pairing (E_{03}sim E_{12}),
[
Delta_2=-(h+d_{23}).
]
If the genuine transverse native prime satisfies
[
qmidDelta_2
]
on the corresponding clean eight-root rectangle, then
[
d_{23}equiv-hpmod q.
]
Again (h) is a unit, so (1) gives
[
oxed{
M_1^2-M_2^2equiv+4pmod q.
}
	ag{5}
]
The source-(mu) point lies on
[
oxed{
mathcal H_+:quad X^2-Y^2=4.
}
	ag{6}
]

Thus the two genuine transverse directions give exactly two fixed hyperbolas, independent of the final C4 edge.

## 4. Physical fibre at the transverse prime

The crossed-source inversion does not require (qmid t_0). It only requires the source connector denominator
[
(a_0-a_1)Q_kappa(a_0,a_1)
]
to be a unit modulo (q), which follows from root/score injectivity and (h
otequiv0pmod q).

Therefore, for fixed exact (h), fixed (q), and fixed pair ((M_1,M_2)inmathbf F_q^2), the same physical argument as on the bank-first prime gives only (L=M^{o(1)}) complete hollow-C4 lifts after the exact switch (t_0) is restored.

Each hyperbola has (O(q)) field points. Hence
[
oxed{
#{C:
t_0,h,q	ext{ fixed and }qmidDelta_i(C)}
le Lq.
}
	ag{7}
]

This is the desired one-dimensional source-(mu) cut at one fixed transverse prime.

## 5. Why (7) alone is not yet a global closure

The transverse prime is record-dependent. A root-scale bank contains (asymp n/log n) possible (q)'s, while (qasymp n). Summing (7) naively over both
[
Hle n^2
]
exact (h)-values and all bank primes gives
[
L,H,n^2,
]
which in the worst case is (Ln^4).

Equivalently, every physical C4 attaches to only (L) root-scale divisors of the nonzero integer
[
d_{23}-h
quad	ext{or}quad
d_{23}+h,
]
but bounded attachment prevents overcounting; it does not itself create a power saving.

So one must **not** replace the still-open marked-completion theorem by the statement “every marked edge lies on a conic modulo its own q”. The moving field name can restore the lost dimension after summation.

## 6. Exact strengthened marked-completion target

The new identity sharpens the remaining finite-field task.

It is enough to prove one of:

1. **rich fixed-q retention:** a fixed-power portion of the restricted hollow-C4 mass is carried by (q)'s for which the same hyperbola contains a power-rich physical population, allowing the existing separated-bank/cross-prime incidence machinery to charge the (q)-sum;

2. **multi-q exactification:** the same physical source-(mu) point receives enough independent transverse primes on the same sign branch that
   [
   M_1^2-M_2^2=pm4
   ]
   exactifies in characteristic zero;

3. **prefix-predicted q:** after a lawful shorter physical prefix, the possible transverse prime names have subpower aggregate complexity, so (7) can be summed without restoring (n);

4. **same-q second equation:** together with (3) or (5), the same measuring prime supplies another independent physical relation, leaving bounded physical fibres directly.

This is strictly sharper than seeking an arbitrary second-prime C4 theorem.

## 7. Relation to the earlier one-curve criterion

The earlier source-(mu) criterion showed:

> at fixed ((p,t_0,h)), one bounded-degree curve in ((M_1,M_2)) would close the whole hard short branch.

Equations (4) and (6) provide exactly such a curve, but at a **moving transverse prime (q)** rather than the already-fixed bank-first prime (p).

The entire residual is therefore concentrated in one issue:

[
oxed{
	ext{transport the fixed hyperbola constraint from a moving transverse }q
	ext{ into an aggregatable same-carrier payment.}
}
	ag{8}
]

The geometry itself is no longer missing.

**Main scalar eighth estimate remains OPEN.**
