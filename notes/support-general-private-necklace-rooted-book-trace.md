# General (2\ell) private necklaces as a rooted-proper-book trace

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED exact encoding and target-scale residual. The general code budget remains OPEN.

This note continues only on the branch where the existing locally-sparse
argument has already produced exact-length, full-ambient induced necklaces
with endpoint-private **true integer** witnesses.  No abstract edge
multiplicity is substituted for an integer lift.

The point is a general-(\ell) version of the rooted proper-book pruning that
appears in the current (C_4) work.  It gives an exact weighted-cycle
formulation of the remaining long-necklace count.

## 1. Original private necklace data

Work after the fixed integral depressed-coordinate change, with

[
P(x)=x^3+\kappa x
]

for notation.  One true length-(2\ell) induced necklace at scalar (t\ne0)
has graph anchors

[
X_i=P(a_i),\qquad Y_i=P(b_i),\qquad i\in\mathbf Z/\ell\mathbf Z,
]

and the two true cycle edges through (Y_i) have actual complementary
witnesses

[
d_i:=t-X_i+Y_i=P(u_i)-P(v_i),                            \tag{1}
]

[
d_i-H_i:=t-X_{i+1}+Y_i
          =P(u_i')-P(v_i'),                              \tag{2}
]

where

[
H_i:=X_{i+1}-X_i=P(a_{i+1})-P(a_i)\ne0.                 \tag{3}
]

On the private long branch all roots

[
a_i,b_i,u_i,v_i,u_i',v_i'
]

are the original integer roots and can be chosen with the required
endpoint-private disjointness.  In particular, for each fixed (i), the six
roots

[
a_i,a_{i+1},u_i,v_i,u_i',v_i'
]

are pairwise distinct.

All off-cycle entries remain absent from the **full** original nonzero
difference support.  The two score rosters still have their original common
integer translates.  Neither property is used to enlarge the count below.

## 2. Rooted proper books on actual consecutive anchor pairs

For an ordered pair of distinct actual roots ((a',a)), put

[
H=P(a')-P(a)\ne0.
]

Define the rooted proper book

[
\mathcal B(a',a)
]

to be the set of integer marks (d) for which there are four roots
(u,v,u',v'\in A) such that

[
d=P(u)-P(v),\qquad d-H=P(u')-P(v'),                     \tag{4}
]

and

[
a',a,u,v,u',v'
]

are pairwise distinct.  Let

[
B_{a',a}:=|\mathcal B(a',a)|.                           \tag{5}
]

This counts marks, not representation tuples.  The usual nonzero binary
cubic divisor bound makes the number of witness lifts of one fixed pair of
marks subpower, but no such multiplicity is needed for the elementary
encoding below.

Equations (1)--(3) and endpoint privacy give the exact membership

[
oxed{d_i\in\mathcal B(a_{i+1},a_i)}
                                                               \tag{6}
]

for every column of every retained private necklace.

Reversal only swaps the two represented marks, so

[
B_{a',a}=B_{a,a'}                                        \tag{7}
]

after the same properness convention.  Thus (B=(B_{a',a})) is a symmetric
nonnegative matrix on the actual root set (A), with zero diagonal.

## 3. One root roster plus one rooted-book mark per column determines the code

Normalize the code exactly as in the original induced-necklace reduction:

[
h_i=X_i-X_0,qquad g_i=Y_i-Y_0,qquad h_0=g_0=0,
]

[
z=t-X_0+Y_0.
]

Choose the orientation so that (d_i) in (1) is the edge (X_iY_i).
Then

[
d_i=z-h_i+g_i.                                           \tag{8}
]

In particular

[
z=d_0                                                     \tag{9}
]

and, once the root roster (a_0,\ldots,a_{\ell-1}) and the marks
(d_0,\ldots,d_{\ell-1}) are known,

[
h_i=P(a_i)-P(a_0),                                       \tag{10}
]

[
g_i=d_i-d_0+h_i.                                         \tag{11}
]

Hence the entire normalized necklace code

[
(z;h_1,\ldots,h_{\ell-1};g_1,\ldots,g_{\ell-1})
]

is recovered.

To avoid any multiplicity ambiguity, assign to every code that possesses
such a private lift the lexicographically first admissible ordered
(X)-root roster and then the lexicographically first admissible private
witnesses for its cycle edges.  Equations (6), (9)--(11) make this an
injection into

[
(a_0,\ldots,a_{\ell-1};d_0,\ldots,d_{\ell-1})
]

with

[
d_i\in\mathcal B(a_{i+1},a_i).
]

Therefore

[
oxed{
\mathcal I^{\rm priv}_\ell(U)
\ \le\ C_\ell
\sum_{a_0,\ldots,a_{\ell-1}\in A}
\prod_{i=0}^{\ell-1}B_{a_{i+1},a_i}
}
                                                               \tag{12}
]

where (a_\ell=a_0), and allowing repeated roots on the right only enlarges
the sum.

Equivalently,

[
oxed{
\mathcal I^{\rm priv}_\ell(U)
\ \le\ C_\ell\,\operatorname{tr}(B^\ell).
}
                                                               \tag{13}
]

This is the promised rooted-book trace formulation.  The matrix itself is
independent of the dyad; the dyad enters through which private codes are
being counted.

For (\ell=2), (13) is exactly

[
\sum_{a\ne b}B_{a,b}^2,
]

the rooted-book square that underlies the current short (C_4) pruning.

## 4. A target-scale geometric-product pruning for every (\ell)

There is a sharper statement before summing the full trace.  Fix

[
K_\ell(U):=n^{3-\ell}(U/n)^{2\ell-2}.                  \tag{14}
]

Call a private code **book-light** when its canonical (X)-root lift obeys

[
\prod_{i=0}^{\ell-1}B_{a_{i+1},a_i}
\le K_\ell(U).                                          \tag{15}
]

For each fixed ordered (X)-root roster, the number of possible code
tuples is at most the product in (15), by (6) and (9)--(11).  There are at
most (n^\ell) ordered root rosters.  Consequently

[
\boxed{
\#\{\text{book-light private codes}\}
\le
C_\ell n^\ell K_\ell(U)
=
C_\ell n^3(U/n)^{2\ell-2}.
}
                                                               \tag{16}
]

Thus the exact requested scale is already paid on the book-light sector,
without using a modular prime, a signed operator, or any loss of the
off-cycle holes.

Every genuinely unclosed private code may therefore be assumed to satisfy

[
oxed{
\prod_{i=0}^{\ell-1}B_{a_{i+1},a_i}
>
n^{3-\ell}(U/n)^{2\ell-2}.
}
                                                               \tag{17}
]

In particular at least one consecutive rooted pair has

[
oxed{
B_{a_{i+1},a_i}
>
n^{3/\ell-1}(U/n)^{2-2/\ell}.
}
                                                               \tag{18}
]

More invariantly, the geometric mean of the (\ell) actual rooted books
exceeds the right side of (18).

For (\ell=2), symmetry (7) turns (17) into

[
B_{a_1,a_0}>
\sqrt n\,(U/n)=U/\sqrt n,                              \tag{19}
]

exactly the short-rectangle rooted proper-book threshold.  Thus (16)--(18)
are not a new normalization; they are the literal general-(2\ell)
extension of the accepted (C_4) pruning.

## 5. The opposite shore gives a second high cyclic product

The same argument can be run with the (Y)-root roster, and this is not
redundant bookkeeping.  Put

[
G_i:=Y_i-Y_{i-1}=P(b_i)-P(b_{i-1}).
]

At the represented edge (X_iY_i) write

[
e_i:=t-X_i+Y_i.
]

The other cycle edge through the same (X_i) is (X_iY_{i-1}), with mark

[
e_i-G_i=t-X_i+Y_{i-1}.
]

Endpoint privacy therefore gives the second genuine rooted-book membership

[
oxed{e_iinmathcal B(b_i,b_{i-1}).}                   	ag{20}
]

Now the (Y)-root roster fixes every (g_i=Y_i-Y_0), while

[
e_i=z-h_i+g_i,qquad z=e_0,
]

so

[
h_i=z+g_i-e_i.                                           	ag{21}
]

Thus one canonical (Y)-root roster plus one rooted-book mark per row also
determines the whole normalized code.  Repeating the proof of (16), the
codes whose canonical (Y)-book product is at most (K_ell(U)) again cost
at most the target scale.

After paying the union of the two target-sized light sectors, every
genuinely unresolved private code may therefore be assumed to satisfy
**simultaneously**

[
oxed{
prod_i B_{a_{i+1},a_i}>K_ell(U),qquad
prod_i B_{b_i,b_{i-1}}>K_ell(U).
}                                                        	ag{22}
]

So an escaping long necklace is high-book on both actual translated
rosters, not merely on one chosen shore.

## 6. Why the same argument must not be applied to the shore roster itself

A tempting but false strengthening would put the other (X)-roster
differences into the **proper** book of one fixed (X)-secant.  The natural
representations share graph-anchor roots.  For example, with

[
H=P(a_1)-P(a_0),\qquad
d=P(a_j)-P(a_0),
]

one has

[
d-H=P(a_j)-P(a_1),
]

but the three differences use only the three roots
(a_0,a_1,a_j).  They are precisely the improper star faces removed from
the rooted proper-book definition.

Hence the (n^\ell) root-roster factor in (12) is real at this stage.
Silently replacing it by more proper-book choices would destroy the
six-root condition and would also erase the distinction exposed by the
noncubic Sidon control.

The cross-column marks (d_i), in contrast, use the two endpoint-private
complementary witness pairs and therefore satisfy (6) genuinely.

## 7. Interpretation as a six-root collision matrix

Membership (d\in\mathcal B(a',a)) gives the exact six-root identity

[
P(a')-P(a)
=
P(u)-P(v)-P(u')+P(v').                                   \tag{23}
]

Thus (B) is a rooted, support-level matrix of proper six-root cubic
collisions.  The long-necklace residual is no longer an arbitrary induced
graph count: it is supported on root cycles whose product of these genuine
six-root collision degrees is large.

There is also an exact domination by the **original scalar weights**.
Let (r(v)) be the original ordered nonzero cubic-difference
multiplicity.  Grouping the definition of (R_H) by the score difference
(d=X-Y) gives

[
R_H=sum_d r(d),r(H-d)
    =sum_d r(d),r(d-H),                                	ag{24}
]

using (r(-v)=r(v)).  Every mark in (mathcal B(a',a)), with
(H=P(a')-P(a)), contributes at least one to one summand on the right.
Therefore

[
oxed{B_{a',a}le R_{P(a')-P(a)}.}                      	ag{25}
]

This is important: the high-book reduction has not introduced a new weight.
The remaining sector from (22) automatically satisfies the two original
weight cascades

[
oxed{
prod_i R_{P(a_{i+1})-P(a_i)}>K_ell(U),qquad
prod_i R_{P(b_i)-P(b_{i-1})}>K_ell(U).
}                                                        	ag{26}
]

All these secants are genuine nonzero differences from the original integer
root set.  No assertion is made that their (R)-values lie in the original
(U)-dyad, or that an old divisor prime survives when the scalar is
switched.

For later summation one also has the honest global ledgers

[
sum_{a
e b}R_{P(a)-P(b)}
 =sum_{H
e0}r(H)R_H
 le Lsum_HR_Hle L n^4,                                	ag{27}
]

and

[
sum_{a
e b}R_{P(a)-P(b)}^2
 le Lsum_HR_H^2.                                       	ag{28}
]

The first is unconditional; the second deliberately leaves the unresolved
scalar energy visible rather than hiding it in a new norm.

This identifies two precise successors.

## 8. Successors

### Successor A — a Schatten / weighted-cycle estimate

Prove directly, on the part of (B) actually used by the hard dyad, a bound
of the form

[
\operatorname{tr}(B^\ell)
\ll M^{o(1)}n^3(U/n)^{2\ell-2}.                         \tag{21}
]

It is enough to prove a compatible Hilbert--Schmidt/operator pair and use
the symmetric matrix structure.  Any such estimate has to exploit the cubic
six-root identity (20); a purely Sidon/support argument cannot work.

### Successor B — high-book switching

Use the residual (17), not merely one high edge, to show that a positive
share of codes has several compatible proper alternatives around the same
actual root cycle.  A successful switch must keep the original translated
rosters and must either create a paid short private rectangle or move to
other genuine positive scalar levels whose original (R_\tau) weights can
be summed.

The current (C_4) three-level hollow switch is exactly the (\ell=2)
model of this mechanism.

## 9. Scope

Everything above is an upper or reduction for the already-extracted private
long-necklace branch.  It does **not** prove (21), and it does not pay the
separate short-(C_4) residual.

What it does prove is that the general-(2\ell) problem can be handed to a
single concrete arithmetic object:

[
oxed{
B_{a',a}
=
\#\{\text{proper difference marks completing the actual root pair }
(a',a)\}.
}
]

The target-scale part of the code space with small cyclic product of these
degrees is finished by (16); only the high cyclic-product rooted-book sector
remains.
