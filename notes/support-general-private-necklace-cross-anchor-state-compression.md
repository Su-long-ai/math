# General private necklaces: cross-anchor state compression removes the (n^ell) roster factor

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact true-root compression theorem. The unrestricted necklace budget remains OPEN.

This note strengthens the cyclic hole-derivative compression.  The key
identity is that the missing-corner word is not only a derived score word:
it is the translate of a genuine cross-anchor difference word carried by the
two actual root rosters.

As a consequence, after an exact derivative word is fixed, the two complete
root rosters cost only (M^{o(1)}n^2), not (n^ell).

All statements below retain the original hard scalar, true integer roots,
full-support holes, both translated rosters and the original cubic difference
multiplicity.

## 1. The missing corner is (t) minus a genuine cross-anchor difference

Use the original private induced-necklace notation
[
X_i=P(a_i),qquad Y_i=P(b_i),qquad iinmathbf Z/ellmathbf Z,
]
and
[
H_i=X_{i+1}-X_i,qquad
G_i=Y_i-Y_{i-1}.
	ag{1}
]

For (ellge3), the off-cycle corner at turn (i) is
[
eta_i
=
t-X_{i+1}+Y_{i-1}.
	ag{2}
]
It is nonzero and absent from the full original nonzero difference support:
[
eta_i
e0,qquad eta_i
otin V.
	ag{3}
]

Now define the genuine cross-anchor score difference
[
oxed{
s_i:=X_{i+1}-Y_{i-1}
=P(a_{i+1})-P(b_{i-1}).
}
	ag{4}
]
Then
[
oxed{eta_i=t-s_i.}
	ag{5}
]

The vertex-preparation in the original induced-cycle extraction forbids
(X=Y) for **every** retained cross pair of the two selected shores, not only
for cycle edges.  Hence
[
s_i
e0.
	ag{6}
]
Therefore (s_iin V), and the usual nonzero cubic difference divisor bound
applies:
[
r(s_i)le L=M^{o(1)}.
	ag{7}
]

Thus every missing corner is the translate by the same original scalar (t)
of a genuine, nonzero, divisor-thin cross-anchor difference.

## 2. The hole derivative is exactly the increment of the cross-anchor state

The cyclic hole derivative from the previous checkpoint is
[
delta_i:=eta_i-eta_{i+1}.
	ag{8}
]
Using (5),
[
oxed{
delta_i=s_{i+1}-s_i.
}
	ag{9}
]

Equivalently, from (1),
[
s_{i+1}-s_i
=
(X_{i+2}-Y_i)-(X_{i+1}-Y_{i-1})
=
H_{i+1}-G_i,
	ag{10}
]
recovering the previous formula.

Hence the exact zero-sum identity
[
sum_idelta_i=0
	ag{11}
]
is literally the closure of the genuine state cycle
[
s_0	o s_1	ocdots	o s_{ell-1}	o s_0.
]

No modular reduction or auxiliary coordinate is involved.

## 3. One initial state and the derivative word determine all cross-anchor differences

Fix an exact derivative word
[
oldsymboldelta=(delta_0,ldots,delta_{ell-1}),
qquad
sum_idelta_i=0.
	ag{12}
]
Once (s_0) is chosen,
[
oxed{
s_i=s_0+sum_{j=0}^{i-1}delta_j
}
	ag{13}
]
for every (i).

All (s_i) must be nonzero elements of (V).  Thus the number of possible
initial states is at most
[
|V|le n^2.
	ag{14}
]
The simultaneous conditions (s_iin V) for every (i) may substantially
reduce this number; (14) is only the unconditional price.

## 4. The cross-anchor representations partition the two root rosters

For each (i), an actual realization of (s_i) is an ordered root pair
[
(a_{i+1},b_{i-1})
]
satisfying
[
P(a_{i+1})-P(b_{i-1})=s_i.
	ag{15}
]
There are exactly
[
r(s_i)le L
	ag{16}
]
such ordered pairs.

As (i) runs through (mathbf Z/ellmathbf Z),

- the first coordinates (a_{i+1}) run through every (a_j) exactly once;
- the second coordinates (b_{i-1}) run through every (b_j) exactly once.

Therefore the (ell) cross-anchor pairs in (15) contain the **entire two
root rosters**, with no omitted root and no duplicated roster slot.

Consequently, for fixed numerical state word
[
(s_0,ldots,s_{ell-1}),
]
the number of possible actual ordered pairs of root rosters is at most
[
oxed{
prod_{i=0}^{ell-1}r(s_i)
le
L^ell
=
M^{o(1)}
}
	ag{17}
]
for fixed (ell).

This is the main gain: the previous (n^ell) roster price was not intrinsic
once the true cross-anchor state (4) is retained.

## 5. One represented center then determines the normalized necklace code

Once both actual root rosters are known, all
[
h_i=X_i-X_0,qquad
g_i=Y_i-Y_0
	ag{18}
]
are fixed.

Choose
[
z=t-X_0+Y_0.
	ag{19}
]
Because (z) is an actual cycle mark,
[
zin V,
qquad
#{z}le n^2.
	ag{20}
]
Then every cross mark is
[
c_{ij}=z-h_i+g_j,
	ag{21}
]
so the complete normalized code is fixed.

The original scalar itself is recovered from
[
t=z+X_0-Y_0.
	ag{22}
]
Hence the hard condition (R_tasymp U), all full-support holes, endpoint
privacy and both translated rosters remain filters on the constructed code;
they do not introduce an additional counting factor.

## 6. Fixed derivative word: (M^{o(1)}n^4) codes

Combining (14), (17) and (20), for every fixed exact zero-sum derivative word
(oldsymboldelta),
[
oxed{
#{	ext{private normalized codes with derivative word }
oldsymboldelta}
ll
M^{o(1)}n^4.
}
	ag{23}
]

This replaces the earlier unconditional bound (n^{ell+2}) on a fixed
derivative word.

The gain is (n^{ell-2}) for every (ellge3).

## 7. Adaptive exact-menu theorem

Expose the first (ell-1) exact derivative values in cyclic order.  Suppose
the (i)-th value lies in a genuinely supplied exact integer menu of size
at most (K_i), allowed to depend on all previously exposed physical data.
The last derivative is forced by the exact zero-sum identity.

Then
[
oxed{
mathcal I_{ell,mathrm{menus}}^{m priv}(U)
ll
M^{o(1)}
n^4
prod_{i=0}^{ell-2}K_i.
}
	ag{24}
]

For one global exact derivative set
[
mathcal Dsubsetmathbf Z,
]
let
[
Z_ell(mathcal D)
=
#{(delta_0,ldots,delta_{ell-1})inmathcal D^ell:
delta_0+cdots+delta_{ell-1}=0}.
	ag{25}
]
Then
[
oxed{
mathcal I_{ell,mathcal D}^{m priv}(U)
ll
M^{o(1)}n^4 Z_ell(mathcal D).
}
	ag{26}
]

Using only
[
Z_ell(mathcal D)le|mathcal D|^{ell-1},
	ag{27}
]
we get
[
oxed{
mathcal I_{ell,mathcal D}^{m priv}(U)
ll
M^{o(1)}n^4|mathcal D|^{ell-1}.
}
	ag{28}
]

## 8. Corrected uniform-menu threshold

Write
[
d:=U/n.
	ag{29}
]
The desired target is
[
M^{o(1)}n^3d^{2ell-2}.
	ag{30}
]
Comparing with (28), the entire exact derivative-menu sector is paid whenever
[
n^4|mathcal D|^{ell-1}
le
n^3d^{2ell-2},
]
that is,
[
oxed{
|mathcal D|
le
d^2,n^{-1/(ell-1)}
=
left(rac Unight)^2n^{-1/(ell-1)}.
}
	ag{31}
]

This strictly strengthens the previous length-independent threshold
(d^2/n) for every (ellge3).

Examples at the top scale (Uasymp n^2):

- (ell=3): every exact derivative support of size
  (O(n^{3/2})) is paid;
- (ell=4): size (O(n^{5/3})) is paid;
- in general the threshold approaches (n^2) as (ell) grows.

The sharper additive formulation from (26) says that the actual surviving
condition is
[
oxed{
Z_ell(mathcal D)
>
M^{-o(1)},rac{d^{2ell-2}}n
}
	ag{32}
]
rather than mere support breadth.

## 9. An exact state-correlation refinement

For one fixed derivative word define the partial sums
[
p_0=0,qquad
p_i=sum_{j=0}^{i-1}delta_j.
	ag{33}
]
The actual number of root-roster realizations before the (z)-choice is
bounded more precisely by
[
oxed{
sum_sprod_{i=0}^{ell-1}r(s+p_i).
}
	ag{34}
]
Every factor is a **true nonzero cubic-difference multiplicity** on the
private carrier.

Thus (23) may be sharpened to
[
oxed{
#{	ext{codes with }oldsymboldelta}
le
n^2
sum_sprod_i r(s+p_i).
}
	ag{35}
]

For any two distinct partial sums (p_i,p_j), using (rle L) on the
remaining (ell-2) nonzero factors gives
[
sum_sprod_i r(s+p_i)
le
L^{ell-2}
R_{p_i-p_j}.
	ag{36}
]
Therefore
[
oxed{
#{	ext{codes with }oldsymboldelta}
ll
M^{o(1)}
n^2
min_{i
e j}R_{p_i-p_j},
}
	ag{37}
]
whenever the relevant partial sums are distinct.  Repeated partial sums can
be collapsed or treated separately.

This reconnects the derivative compression directly to the original scalar
high-(R) clique language: a large fixed derivative-word family forces
large original scalar weight on differences of its partial sums.

## 10. Scope and successor

This theorem is only for the long private branch (ellge3).  It uses the
global cross-pair inequality (X_i
e Y_j) inherited from the original
vertex preparation; without it, the zero difference fibre would require a
separate treatment.

The theorem does **not** count the remaining broad/additively rich derivative
sector.  It does, however, shrink that sector substantially.

The highest-value successor is now:

> combine the exact state correlation (34)--(37) with the simultaneous
> two-shore high rooted-book products and the genuine holes
> (t-s_i
otin V).  A super-budget family must have many exact zero-sum
> derivative words whose partial-sum state sets are simultaneously
> high-(R) and avoid the translated support (t-V).

This is a much smaller object than the original (2ell)-necklace count.
