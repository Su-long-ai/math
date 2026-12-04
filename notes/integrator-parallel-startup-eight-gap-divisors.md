# Main integrator — parallel private startups carry an exact eight-gap divisor system

**Status: PROVED arithmetic bridge from the A2 top carrier to the A3 eight-divisor geometry. The unrestricted scalar eighth remains OPEN.**

Fix one rainbow three-transition cubic word
[
mathbf D=(D_0,D_1,D_2)
]
and its four distinct partial sums
[
p_0=0,qquad
p_1=D_0,qquad
p_2=D_0+D_1,qquad
p_3=D_0+D_1+D_2.
]

Take two endpoint-private witness chains with this same cubic word and initial
witness scores
[
S,qquad S+Delta,
qquad Delta
e0.
]

Write the four witness chords in chain (arepsilonin{0,1}) as
[
(u_{i,arepsilon},v_{i,arepsilon}),
qquad 0le ile3,
]
so
[
P(u_{i,arepsilon})-P(v_{i,arepsilon})
=
S+p_i+arepsilonDelta.
	ag{1}
]

Let
[
h_{i,arepsilon}
=
u_{i,arepsilon}-v_{i,arepsilon}
e0
]
be the true ordinary gap.

Then the eight ordinary gaps form a literal divisor-coordinate system with
pairwise outside-mask prime support, except at six explicit resonant values of
(Delta).  The resonant chain pairs are only (KM^{o(1)}) inside a
(K)-chain full-label class, so they are negligible whenever the parallel
carrier is genuinely broad.

---

## 1. Every ordinary gap divides its exact cubic score

After the fixed integral depression write
[
P_kappa(x)=x^3+kappa x.
]
For one true chord,
[
P_kappa(u)-P_kappa(v)
=
(u-v)(u^2+uv+v^2+kappa).
]
Hence
[
oxed{
h_{i,arepsilon}
mid
S+p_i+arepsilonDelta.
}
	ag{2}
]

No modular reduction is involved.

Equivalently, in gap/sum coordinates,
[
4(S+p_i+arepsilonDelta)
=
h_{i,arepsilon}
left(
h_{i,arepsilon}^2
+3s_{i,arepsilon}^2
+4kappa
ight),
]
where
[
s_{i,arepsilon}=u_{i,arepsilon}+v_{i,arepsilon}.
]

Thus the ordinary gap itself is a genuine characteristic-zero divisor code.

---

## 2. Pairwise gcds divide fixed score-offset differences

Take two distinct coordinates
[
(i,arepsilon)
e(j,arepsilon').
]
Any common divisor
[
gmid h_{i,arepsilon},
qquad
gmid h_{j,arepsilon'}
]
divides the corresponding two exact scores in (2). Therefore
[
oxed{
g
mid
(p_j-p_i)+(arepsilon'-arepsilon)Delta.
}
	ag{3}
]

This difference is independent of the varying base score (S).

So for one fixed (Delta), every pairwise gcd of the eight ordinary-gap
coordinates is supported on a fixed finite set of primes.

---

## 3. The only score-collision resonances are six explicit (Delta)'s

Because the four (p_i)'s are distinct, two offsets
[
p_i+arepsilonDelta,
qquad
p_j+arepsilon'Delta
]
can coincide only when
[
arepsilon
earepsilon'
]
and
[
oxed{
Delta=pm(p_i-p_j).
}
	ag{4}
]

Thus there are at most
[
2inom42=12
]
oriented resonant values, only six up to sign.

On every nonresonant pair, all eight exact score offsets are distinct.

Define
[
oxed{
mathfrak M_Delta
=
prod_{substack{(i,arepsilon)<(j,arepsilon')}}
left|
(p_j-p_i)+(arepsilon'-arepsilon)Delta
ight|.
}
	ag{5}
]

For nonresonant (Delta),
[
mathfrak M_Delta
e0.
]
It has polynomial height because the cubic scores have polynomial height and
there are only (28) factors.

Equation (3) gives
[
oxed{
gcd(h_{i,arepsilon},h_{j,arepsilon'})
mid
mathfrak M_Delta
qquad
((i,arepsilon)
e(j,arepsilon')).
}
	ag{6}
]

---

## 4. Outside the mask, prime support is private across all eight gaps

Let (ell) be a prime with
[
ell
midmathfrak M_Delta.
]
If (ell) divided two distinct ordinary gaps, (3) would force
(ellmidmathfrak M_Delta), contradiction.

Hence
[
oxed{
ell
midmathfrak M_Delta,quad
ellmid h_{i,arepsilon}
Longrightarrow
ell
mid h_{j,arepsilon'}
	ext{ for every }(j,arepsilon')
e(i,arepsilon).
}
	ag{7}
]

So every outside-mask prime is a genuinely private divisor coordinate of the
whole (2	imes4) parallel ladder.

This is the direct analogue, on the A2 parallel-chain carrier, of the
eight-divisor outside-mask separation in the C01/A3 heavy-derivative carrier.

---

## 5. Resonant parallel pairs are subpower per first chain

Let a full-label class contain (K) canonical chains.

Fix one chain with initial witness score (S) and one prescribed nonzero
resonance
[
Delta_0=pm(p_i-p_j).
]
A resonant partner must have initial score
[
S+Delta_0.
]

The parallel-chain checkpoint proves that one fixed initial score supports only
[
M^{o(1)}
]
selected exact full-label chains.

Therefore, for one resonance,
[
#{(mathcal C,mathcal C'):
d_0(mathcal C')-d_0(mathcal C)=Delta_0}
le
KM^{o(1)}.
	ag{8}
]

Summing the finite resonance menu,
[
oxed{
#{	ext{resonant ordered chain pairs}}
le
KM^{o(1)}.
}
	ag{9}
]

The root-conflicting pairs already cost
[
KnM^{o(1)}.
]

Hence on a top-dyad high-support class (Kgg nM^{o(1)}), a
(1-o(1)) fraction of the (K^2) ordered chain pairs are simultaneously

* root-disjoint;
* nonzero-level;
* nonresonant in (4);
* genuine S4 ladder pairs;
* equipped with the eight-gap private-prime structure (7).

---

## 6. Fixed-(Delta) rich subfamilies enter the A3 carrier ledger

If one nonresonant displacement (Delta) is used by a large subfamily of
parallel pairs, then (mathfrak M_Delta) is one fixed polynomial-height
integer across that whole subfamily.

The eight ordinary gaps are bounded by (O(M)).  Integers of size (O(M))
whose prime support is contained in the fixed prime set of
(mathfrak M_Delta) form an (M^{o(1)}) set.

Consequently, on a rich fixed-(Delta) family, any coordinate which varies
over a polynomial-size set must repeatedly acquire primes outside
(mathfrak M_Delta), and every such prime is private by (7).

This does not by itself give the full valuation-rank theorem of the A3
eight-divisor base-score carrier: here the base set has not yet been proved to
have the same small-difference property.  But it rules out treating the eight
ordinary gaps as one bounded common divisor pool.

---

## 7. What this adds to the parallel S4 ladder

Every generic top parallel pair now carries simultaneously

1. a true checkerboard S4 rectangle;
2. exact zero raw ((J,Q,d)) curl;
3. nonlinear literal B09 holonomy;
4. two inherited full-support holes on each constituent startup;
5. eight exact ordinary-gap divisor coordinates with pairwise disjoint
   outside-mask prime support.

Thus a future power-rich principal-holonomy or exact-carrier escape must be
compatible with **both** the nonlinear S4 phase and the eight-way
characteristic-zero divisor separation.

A carrier depending only on one shared multiplicative gap factor cannot
explain a generic rich family.

---

## 8. Guardrail

The mask (mathfrak M_Delta) depends on the actual parallel displacement
(Delta).

Therefore one may not union its prime support over all (Delta) for free.
The private-prime conclusion is strongest after a fixed-(Delta) fibre has
been selected, or inside an operator that retains (Delta) as an honest
state coordinate.

No claim is made that one (Delta) automatically carries a polynomial
fraction of all (K^2) pairs.

**Main scalar theorem remains OPEN.**
