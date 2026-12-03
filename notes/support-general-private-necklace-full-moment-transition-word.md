# General private necklaces: the full ((1,2,3))-moment transition word has subpower fixed-word fibres

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact true-root encoding and a new prefix-recovery interface. The unrestricted code budget remains OPEN.

The long private necklace carries a stronger cyclic word than the score-level
hole derivative.  Put the complete ordinary/quadratic/cubic tag on each
selected complementary witness pair.  Consecutive tag differences are
four-root full-moment labels, and endpoint privacy makes every nonzero such
label divisor-thin.

The result is:

> a fixed complete transition word supports only (M^{o(1)}) normalized
> private codes.

Moreover the first two transition labels already recover the original scalar
and the first physical root on each shore up to (M^{o(1)}).  This gives a
type-correct interface from a raw-label word to the original almost-regular
hard graph.

## 1. Complete witness tags

Write the ordered complementary witness stream as
[
d_j=P(u_j)-P(v_j),qquad jinmathbf Z/(2ell)mathbf Z.
	ag{1}
]
On the endpoint-private branch all (4ell) witness roots are distinct.

Define
[
oxed{
Xi_j=(J_j,Q_j,C_j)
:=
(u_j-v_j, u_j^2-v_j^2, P(u_j)-P(v_j)).
}
	ag{2}
]
Thus (C_j=d_j).

Since (d_j
e0), we have (u_j
e v_j), hence
[
J_j
e0.
	ag{3}
]
The first two coordinates already recover the ordered witness pair:
[
u_j=rac12left(rac{Q_j}{J_j}+J_jight),qquad
v_j=rac12left(rac{Q_j}{J_j}-J_jight).
	ag{4}
]
So (Xi_j) is an injective tag on the actual ordered witness pairs.

## 2. Full transition labels and exact closure

Define
[
oxed{
L_j:=Xi_{j+1}-Xi_j
=(A_j,B_j,D_j).
}
	ag{5}
]
Cyclically,
[
oxed{
sum_{j=0}^{2ell-1}L_j=0
}
	ag{6}
]
as an exact identity in (mathbf Z^3).

The cubic coordinate alternates between the two physical shore secants:
[
D_{2i}
=
d_{2i+1}-d_{2i}
=
-H_i,
qquad
H_i=X_{i+1}-X_i,
	ag{7}
]
and
[
D_{2i+1}
=
d_{2i+2}-d_{2i+1}
=
G_{i+1},
qquad
G_{i+1}=Y_{i+1}-Y_i.
	ag{8}
]
Thus every (D_j) is nonzero on the true necklace.

In particular every (L_j
e0): if (L_j=0), then the injectivity in (4)
would give the same ordered witness pair on two adjacent cycle edges, contrary
to global witness privacy; equivalently their cubic scores would coincide,
contradicting (7) or (8).

## 3. Fixed nonzero full transition label has (M^{o(1)}) true lifts

Fix
[
L=(A,B,D)
e0.
	ag{9}
]
A realization
[
Xi(u',v')-Xi(u,v)=L
	ag{10}
]
is the four-root moment system
[
u'+v-u-v'=A,
	ag{11}
]
[
u'^2+v^2-u^2-v'^2=B,
	ag{12}
]
[
P(u')+P(v)-P(u)-P(v')=D.
	ag{13}
]

After the fixed integral affine depression
[
P(X)=c_3X^3+c_2X^2+c_1X+c_0,qquad c_3
e0,
]
(11)--(13) fix the corresponding pure cubic subtotal as well.

Because the private witness stream has four distinct roots here, the standard
four-root identity gives
[
A^4+3B^2-4A C
=
12(u'-u)(u'-v')(v-u)(v-v')

e0,
	ag{14}
]
after the harmless fixed linear change that replaces the (P)-subtotal by
the pure cubic subtotal (C).

The four nonzero integer factors on the right have only (M^{o(1)})
possibilities.  They determine the four roots up to common translation.
If (A
e0), the fixed quadratic subtotal determines that translation;
if (A=0), then (B
e0) on the private nontrivial branch and the fixed
cubic subtotal determines it.  This is exactly the divisor argument already
used for full moment labels elsewhere in the repository.

Hence
[
oxed{
#{(u,v,u',v')in A^4:
Xi(u',v')-Xi(u,v)=L, 	ext{four roots distinct}}
ll M^{o(1)}.
}
	ag{15}
]

No modular prime, residue model or surrogate root occurs.

## 4. A fixed complete transition word determines the whole witness stream

Fix an exact word
[
mathbf L=(L_0,ldots,L_{2ell-1}),
qquad
sum_jL_j=0,
	ag{16}
]
with (L_0
e0).

By (15), there are only (M^{o(1)}) possibilities for the first ordered
pair
[
(Xi_0,Xi_1)
]
realizing (L_0).

Once (Xi_1) is known,
[
Xi_2=Xi_1+L_1
]
is fixed, then (Xi_3), and so on.  The tag injectivity (4) recovers every
actual witness root pair.  The final closure is only a filter.

The ordered score stream
[
d_j=C_j
]
then reconstructs the complete normalized necklace code:
[
z=d_0,
	ag{17}
]
[
h_{i+1}-h_i=d_{2i}-d_{2i+1},
	ag{18}
]
[
g_{i+1}-g_i=d_{2i+2}-d_{2i+1},
	ag{19}
]
with (h_0=g_0=0).

Therefore
[
oxed{
#{	ext{private normalized codes with full transition word }mathbf L}
ll
M^{o(1)}.
}
	ag{20}
]

This is stronger than both earlier fixed-word bounds:
- score hole-derivative word: (M^{o(1)}n^4);
- ordinary/quadratic tag-difference word without the cubic coordinate:
  (M^{o(1)}n) on a nonzero shift.

## 5. Exact adaptive-menu theorem

Expose
[
L_0,ldots,L_{2ell-2}
]
in cyclic order.  The last label is forced by (6).

Suppose that after any already exposed physical data, the next **exact**
three-coordinate label belongs to a genuinely supplied menu of size
(K_j).  Then
[
oxed{
mathcal I_{ell,mathrm{menus}}^{m priv}(U)
ll
M^{o(1)}
prod_{j=0}^{2ell-2}K_j.
}
	ag{21}
]

For one global exact label set
[
mathcal Lsubsetmathbf Z^3,qquad |mathcal L|=K,
]
let
[
Z_{2ell}(mathcal L)
=
#{(L_0,ldots,L_{2ell-1})inmathcal L^{2ell}:
sum_jL_j=0}.
	ag{22}
]
Then
[
oxed{
mathcal I_{ell,mathcal L}^{m priv}(U)
ll
M^{o(1)}Z_{2ell}(mathcal L)
le
M^{o(1)}K^{2ell-1}.
}
	ag{23}
]

Writing (d=U/n), this whole sector is target-scale whenever
[
K^{2ell-1}
le
n^3d^{2ell-2},
]
i.e.
[
oxed{
K
le
n^{3/(2ell-1)}
d^{(2ell-2)/(2ell-1)}.
}
	ag{24}
]

At (Uasymp n^2), the threshold is
[
Kle n^{(2ell+1)/(2ell-1)}.
	ag{25}
]
For the chosen very long private branch this approaches the natural
(n)-scale from above.

## 6. The first two labels recover the original scalar and the physical prefix

The complete word also solves a projection-order issue.

From (L_0), the cubic coordinate gives
[
H_0=-D_0.
	ag{26}
]
The first transition lift in (15) gives the actual witness pairs on
(d_0,d_1), hence their scores (d_0,d_1).  Since (H_0
e0), the true
ordered shore score pair
[
(X_1,X_0)
]
representing (H_0) has only
[
r(H_0)le M^{o(1)}
]
possibilities.

Likewise (L_1) gives
[
G_1=D_1
	ag{27}
]
and the actual witness pair on (d_2).  The true ordered shore score pair
[
(Y_1,Y_0)
]
representing (G_1) has only (M^{o(1)}) possibilities.

Therefore the first two full transition labels determine, up to
(M^{o(1)}),

- (X_0,X_1);
- (Y_0,Y_1);
- (d_0,d_1,d_2);
- and the original scalar
  [
  oxed{
  t=d_0+X_0-Y_0.
  }
  	ag{28}
  ]

So after only two labels the continuation is already inside the genuine
original (Gamma_t), with the real hard-(U) scalar and physical anchor
vertices known.  No post-target prime or guessed base translate is needed.

## 7. Relation to rooted proper books

For an even transition,
[
L_{2i}=(A,B,-H_i),
]
the first two coordinates ((A,B)) are exactly a joint
ordinary/quadratic raw label for the two actual complementary witnesses
separated by the rooted physical shore secant (H_i).

For an odd transition,
[
L_{2i+1}=(A,B,G_{i+1}),
]
the same is true on the (Y)-shore.

The fixed ((A,B,D)) fibre bound (15) is the four-root reason that a rooted
proper book must be broad in genuine joint raw labels whenever it is broad in
marks.

Thus the unresolved long branch may be sharpened further:

> after the score-derivative compression, any surviving family must also be
> broad in the exact full transition labels (L_j); a prefix-measurable
> (O(d,n^{o(1)}))-size menu for these labels would pay the exact long code
> budget once (ell) is chosen sufficiently large.

The phrase “prefix-measurable” matters.  Graph degree alone bounds the number
of next **edges after (t) and the current physical anchor are known**; it
does not automatically bound the first two label menus.  Section 6 shows
precisely where that startup ends.

## 8. Current residual

The new raw-word theorem does not by itself produce the menus in (21).
The current surviving object can be required simultaneously to have:

1. broad/additively rich score-level hole derivatives;
2. high rooted-book products on both physical shores;
3. broad exact full transition labels
   [
   L_j=(Delta J_j,Delta Q_j,Delta d_j)
   ]
   beyond the threshold (24);
4. all full-support holes and the original hard scalar weights.

This is a smaller residual than a generic “variable-horizontal wheel”:
the horizontal and quadratic projection losses are now packaged together
with the exact cubic shore increment in one divisor-thin physical label.

**Successor.**  Bound the first-two-label support on the hard (U)-dyad, or
show that a super-target support forces a bounded-degree characteristic-zero
carrier.  Once (L_0,L_1) are fixed, all subsequent continuation lives on
one genuine (Gamma_t) and can use its actual degree/weight data.
