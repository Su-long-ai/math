# Parallel private necklaces: fixed-score B09 ratio fibres and the cyclic integrable escape

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED generic fixed-score bounded-fibre theorem for the modular rank-one B09 factors, and a strengthened all-cell two-reference dichotomy. The only remaining principal escape is a two-dimensional cyclic integrable modular component.

This continues
`support-parallel-necklace-cyclic-rank-one-b09-escape.md`.

The corrected one-cell B09 inverse leaves a dimension-two modular rank-one
correspondence
[
U(a)V(b)=kappa
]
inside one fixed transition score.  The issue is that a chain of such
correspondences can in principle remain two-dimensional.

The new point is that the one-chord functions (U,V) are not merely
nonconstant on the chord plane.  On the bank-first one-sign clean carrier,
the pair
[
(	ext{exact chord score mod }p, U)
]
is generically finite of bounded degree.  The same holds for (V).

Thus, after fixing the common score-translation parameter, a rank-one escape
has only bounded continuation at each step.  Closing the cycle leaves at most
a one-dimensional family unless the composed correspondence has a genuine
two-dimensional fixed component.

No characteristic-zero lift is asserted.

## 1. Center-gap coordinates for one chord

Work over a good field of characteristic (p>3) and write
[
P(X)=X^3+kappa X.
]

For an oriented chord
[
c=(x,y)
]
put
[
j=x-y,qquad s=rac{x+y}{2}.
	ag{1}
]
Then
[
x=s+rac j2,qquad y=s-rac j2,
]
and its cubic score is
[
oxed{
d(c)
=
rac j4left(j^2+4kappa+12s^2ight).
}
	ag{2}
]

On the clean B09 chart (j
e0).

Take a fixed reference chord with coordinates ((j,s)) and a variable chord
with coordinates ((k,t)).

The antisymmetric kernel
[
arphi(c,d)=d(c)	heta(c,d)
]
has the exact form
[
arphi_{j,s}(k,t)
=
rac{A,B,C}{8D},
	ag{3}
]
where
[
A=j-k+2s-2t,
	ag{4}
]
[
B=
j^2k-jk^2-4jkappa-12jt^2+4kkappa+12ks^2,
	ag{5}
]
[
egin{aligned}
C={}&j^2+jk+4js+2jt+k^2+2ks+4kt\
&+4kappa+4s^2+4st+4t^2,
end{aligned}
	ag{6}
]
and
[
egin{aligned}
D={}&-j^3-4jkappa+4js^2-8jst-8jt^2\
&+k^3+4kkappa+8ks^2+8kst-4kt^2.
end{aligned}
	ag{7}
]

Equation (3) is obtained by expanding the literal B09 denominator
[
mu(c,d)
=
rac{(z-x)Q(w,y)-(w-y)Q(z,x)}
{(z-x)Q(z,x)}
]
and the determinant numerator
[
jQ(z,w)-kQ(x,y).
]
All factors whose vanishing defines the standard deleted B09 charts remain
deleted below.

## 2. Two references and the rank-one ratio

Fix two distinct clean reference chords
[
c_1=(j_1,s_1),qquad c_2=(j_2,s_2).
	ag{8}
]

Define
[
oxed{
U(k,t)
=
rac{arphi_{j_1,s_1}(k,t)}
{arphi_{j_2,s_2}(k,t)}.
}
	ag{9}
]

Let
[
D_{m ch}(k,t)
=
rac k4(k^2+4kappa+12t^2)
	ag{10}
]
be the variable chord score.

Consider the rational Jacobian
[
mathcal J
=
det
rac{partial(D_{m ch},U)}
{partial(k,t)}.
	ag{11}
]

After clearing the standard denominators, (mathcal J) has bounded degree
depending only on the cubic.

## 3. The Jacobian is not identically zero for distinct one-sign references

It is enough to inspect the cleared numerator at (t=0).

As a polynomial in the variable gap (k), its highest coefficient is
[
oxed{
-8j_1j_2(s_1-s_2)
}
	ag{12}
]
at degree (14).

Hence
[
s_1
e s_2
quadLongrightarrowquad
mathcal J
otequiv0.
	ag{13}
]

If
[
s_1=s_2=s,
]
the degree-(13) coefficient is
[
oxed{
8j_1j_2s(j_1-j_2).
}
	ag{14}
]

For distinct chords with the same nonzero center,
[
j_1
e j_2,
]
so again
[
mathcal J
otequiv0.
	ag{15}
]

For completeness, on the center-zero slice
[
s_1=s_2=0,
]
the whole cleared (t=0) numerator factors, up to a nonzero scalar, as
[
egin{aligned}
&(-4kappa+j_1k)(-4kappa+j_2k)(4kappa+3k^2)
(j_1-j_2)(j_1-k)^2(j_2-k)^2\
&quad	imes
(4kappa+j_1^2+j_1j_2+j_2^2)
(4kappa+j_1^2+j_1k+k^2)
(4kappa+j_2^2+j_2k+k^2).
end{aligned}
	ag{16}
]

Thus even there the only additional reference relation not immediately
excluded is
[
4kappa+j_1^2+j_1j_2+j_2^2=0.
	ag{17}
]

For distinct center-zero chords, (17) is exactly equality of their cubic
scores:
[
d(c_1)-d(c_2)
=
rac{(j_1-j_2)
(4kappa+j_1^2+j_1j_2+j_2^2)}4.
	ag{18}
]

On the bank-first carrier used by the current long-necklace proof, the roots
were first restricted to one strict-sign score-injective tail.  Therefore
every physical chord has
[
s
e0.
	ag{19}
]

Consequently, for every pair of distinct clean reference chords on that
carrier,
[
oxed{
mathcal J
otequiv0.
}
	ag{20}
]

The same proof applies to the target-side ratio (V).

## 4. Generic fixed-score bounded fibre

Equation (20) says the rational map
[
(k,t)
longmapsto
(D_{m ch}(k,t),U(k,t))
	ag{21}
]
is generically finite.

Because all degrees are bounded, there is a constant (C_P) and a
bounded-size exceptional set of score residues
[
mathcal E_U(c_1,c_2)subsetmathbf F_p,
qquad
|mathcal E_U|le C_P,
	ag{22}
]
such that for every
[
S
otinmathcal E_U
]
and every supplied
[
uinmathbf F_p,
]
the clean chord solutions satisfy
[
oxed{
D_{m ch}(k,t)=S,qquad U(k,t)=u
Longrightarrow
O_P(1)
	ext{ residue chords}.
}
	ag{23}
]

Indeed, a positive-dimensional fibre of (21) is contained in the cleared
Jacobian divisor.  A whole score component can lie there for only
boundedly many score values unless the Jacobian is identically zero.
Bézout then gives the uniform bounded fibre outside those values.

The same statement holds for
[
V(k,t)
=
rac{arphi(b_1,(k,t))}{arphi(b_2,(k,t))}
	ag{24}
]
formed from two distinct target references.

## 5. Exceptional score residues already cost only O(n)

On the globally score-injective one-sign root support, a prescribed nonzero
chord-score residue
[
P(x)-P(y)equiv Spmod p
	ag{25}
]
has at most (O(n)) physical chord states:

choose (x), then the residue (P(y)) is fixed, and score injectivity gives
only boundedly many allowed (y) (in the one-sign role convention, one).

Therefore any branch on which the common exact score translation forces one
position into the bounded exceptional set (22) has only
[
O(n)
	ag{26}
]
possible local chord states.

A fixed physical chord state fixes its exact integer score and hence the
initial score of the canonical full-label chain.  The existing fixed-score
chain theorem then gives only (M^{o(1)}) canonical chains above it.

Hence
[
oxed{
	ext{exceptional fixed-score-ratio branch}
Longrightarrow
O(nM^{o(1)})	ext{ candidate chains}.
}
	ag{27}
]

So a super-(n) all-cell common-principal family may be assumed to avoid
every exceptional score residue at every position.

## 6. Local rank-one escape becomes finite continuation after the score is known

On the dimension-two escape at position (j),
[
U_j(c_j)V_j(c_{j+1})=kappa_j.
	ag{28}
]

Once the current chord (c_j) is known, the right-side value
[
V_j(c_{j+1})
=
kappa_j/U_j(c_j)
	ag{29}
]
is fixed.

The exact score of (c_{j+1}) is also fixed by the common translation:
[
d(c_{j+1})=s+p_{j+1}.
	ag{30}
]

Outside the paid exceptional score residues, (23) applied to (V_j) gives
[
oxed{
c_j, s
	ext{ fixed}
Longrightarrow
O_P(1)
	ext{ residue choices for }c_{j+1}.
}
	ag{31}
]

Global root injectivity converts each residue choice to bounded physical
multiplicity.

Thus every local dimension-two rank-one escape is a bounded-degree
**finite correspondence after the score row is retained**.

This is exactly the information lost if the score coordinate is projected
out before the B09 correspondence is analyzed.

## 7. Open-chain propagation is finite over the first chord

Fix the exact increment word and an initial physical chord (c_0).

Its exact score fixes the common translation (s).  Repeatedly applying
(31) gives only
[
O_P(1)
	ag{32}
]
possible residue chains
[
c_0,c_1,ldots,c_{m-1}
]
on any fixed bounded length, outside the already-paid exceptional score
rows.

Therefore the all-local-rank-one candidate variety is generically finite over
the first chord plane.

## 8. Cyclic closure leaves a curve unless the composition is integrable

The last relation
[
U_{m-1}(c_{m-1})V_{m-1}(c_0)=kappa_{m-1}
	ag{33}
]
is a bounded-degree algebraic condition on the finite correspondence over
(c_0).

Eliminating the intermediate chords produces a bounded-degree algebraic
subset
[
mathcal F_psubsetmathbf A^2_{c_0}
	ag{34}
]
whose points are exactly the possible first chords of all-cell rank-one
closed candidates, apart from bounded exceptional charts.

There are two possibilities.

### Generic cyclic closure

If
[
dimmathcal F_ple1,
]
then on the root-injective carrier
[
oxed{
#{	ext{all-cell two-reference principal closed chains}}
le
nM^{o(1)}.
}
	ag{35}
]

A bounded-degree curve has (O(p)=O(n)) residue points, and every first chord
supports only boundedly many propagated chains.

### Cyclic integrable escape

If
[
dimmathcal F_p=2,
	ag{36}
]
then the composed rank-one correspondence closes identically on a
two-dimensional component of the first chord plane.

Equivalently, the local finite correspondences (28), together with the
score translations (30), possess a genuine two-dimensional cyclic fixed
component.

Call this a
[
oxed{	ext{cyclic integrable modular B09 carrier}.}
	ag{37}
]

This is the only remaining way for the all-cell two-reference common
principal population to exceed (nM^{o(1)}).

## 9. The cyclic carrier also has fixed alternating holonomy

If a candidate chain is principal in every cell to a reference chain
(mathcal C^{(1)}), the alternating global factorization gives
[
mathfrak h(mathcal C)mathfrak h(mathcal C^{(1)})=1.
	ag{38}
]

If it is simultaneously principal to (mathcal C^{(2)}), then
[
mathfrak h(mathcal C^{(1)})
=
mathfrak h(mathcal C^{(2)})
	ag{39}
]
is necessary, and every candidate satisfies
[
oxed{
mathfrak h(mathcal C)
=
mathfrak h(mathcal C^{(1)})^{-1}.
}
	ag{40}
]

Therefore the two-dimensional cyclic integrable escape is not just a fixed
point family of rank-one correspondences.  It is simultaneously contained
in one exact multiplicative holonomy class.

Using the rank-one factorization at each cell, this holonomy becomes the
vertex-local product already derived in the preceding checkpoint.

## 10. Strengthened global dichotomy

For two fixed reference canonical closed chains on the bank-first
root-injective carrier:
[
oxed{
egin{array}{ll}
	extbf{Generic:}&
#{	ext{all-cell common-principal chains}}
le nM^{o(1)};\[2mm]
	extbf{Only escape:}&
	ext{a two-dimensional cyclic integrable modular B09 carrier,}\
&	ext{avoiding all bounded exceptional score rows and}\
&	ext{lying in one fixed alternating holonomy class.}
end{array}
}
	ag{41}
]

This replaces the previous looser statement “every cell is locally
rank-one” by one global algebraic object.

## 11. Successor

The remaining carrier is sufficiently rigid for two concrete attacks.

1. **Second native prime / connector exactification.**  
   A two-dimensional component which survives a second independent good
   prime with the same exact physical score word should force a
   polynomial-height characteristic-zero selector.

2. **Holonomy versus induced-domino holes.**  
   The same physical chains lie in six simultaneous hard-hard rectangle
   directions and retain the full-support missing translates.  Test whether
   the cyclic fixed component can support those holes while keeping the
   fixed holonomy class (40).

No statement of either terminal is claimed here.  The code-budget residual
has been reduced to this single cyclic integrable modular branch.
