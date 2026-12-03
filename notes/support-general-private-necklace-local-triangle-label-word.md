# General private necklaces: the local six-root triangle labels form an exact zero-sum word with (n^{3+o(1)}) fixed-word fibre

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact true-root word reduction. The unrestricted code budget remains OPEN only on the broad/additively-rich local-label sector.

This note imports the role-separated local triangle moment label from the
current private-(C_4) branch at **every** transition of a genuine private
long necklace.

The resulting two-dimensional labels close exactly around the cycle.  More
importantly, a fixed complete label word has only
[
M^{o(1)}n^3
]
physical realizations, independent of the necklace length.

This matches the (n^3) prefactor in the desired code budget
[
mathcal I_ell(U)
ll
M^{o(1)}n^3(U/n)^{2ell-2}.
]
Thus all remaining difficulty is transferred to the additive size of the
true local-label word family.

No root is replaced by a residue or surrogate.  Every missing corner and
both translated rosters remain physical filters.

## 1. Actual witness and shore chord states

Work after the fixed integral depression
[
P(x)=x^3+kappa x.
]

Write the ordered complementary witness on cycle edge (j) as the actual
chord state
[
e_j=(v_j,u_j),
]
so
[
d_j=P(u_j)-P(v_j)
e0.
]
Attach the raw moment tag
[
J_j=u_j-v_j,qquad
Q_j=u_j^2-v_j^2,qquad
C_j=u_j^3-v_j^3,
	ag{1}
]
hence
[
d_j=C_j+kappa J_j.
	ag{2}
]

Use the usual cycle order
[
d_{2i}=t-X_i+Y_i,
qquad
d_{2i+1}=t-X_{i+1}+Y_i.
	ag{3}
]
Therefore
[
d_{2i+1}-d_{2i}
=
X_i-X_{i+1}
=
P(a_i)-P(a_{i+1}),
	ag{4}
]
while
[
d_{2i+2}-d_{2i+1}
=
Y_{i+1}-Y_i
=
P(b_{i+1})-P(b_i).
	ag{5}
]

Define the physical shore chord at transition (j) by
[
g_{2i}:=(a_{i+1},a_i),
qquad
g_{2i+1}:=(b_i,b_{i+1}).
	ag{6}
]
With the convention that a chord state ((x,y)) has score (P(y)-P(x)),
(4)--(6) say exactly
[
oxed{
d_{j+1}=d_j+d(g_j)
}
	ag{7}
]
for every (jinmathbf Z/(2ell)mathbf Z).

On the endpoint-private long branch, the six integer roots in
[
(e_j,e_{j+1},g_j)
]
are pairwise distinct.

## 2. The true local two-dimensional moment label

For the score-additive physical triangle
[
e_j,quad e_{j+1},quad g_j
]
define
[
oxed{
alpha_j
:=
J_{j+1}-J_j-J(g_j),
}
	ag{8}
]
[
oxed{
eta_j
:=
Q_{j+1}-Q_j-Q(g_j).
}
	ag{9}
]
Put
[
lambda_j:=(alpha_j,eta_j)inmathbf Z^2.
	ag{10}
]

By the exact score equation (7),
[
0
=
d_{j+1}-d_j-d(g_j).
]
Using (d=C+kappa J),
[
oxed{
C_{j+1}-C_j-C(g_j)
=
-kappaalpha_j.
}
	ag{11}
]

Thus the six actual roots in one turn have the fixed signed
degree-((1,2,3)) moment vector
[
oxed{
(alpha_j,eta_j,-kappaalpha_j).
}
	ag{12}
]

This is exactly the role-separated local triangle label already proved
divisor-thin in the private-(C_4) work.

## 3. The local-label word closes exactly

The witness tags telescope:
[
sum_{j=0}^{2ell-1}(J_{j+1}-J_j)=0,
qquad
sum_{j=0}^{2ell-1}(Q_{j+1}-Q_j)=0.
	ag{13}
]

The physical shore chords close separately on the two true rosters.  From
(6),
[
sum_i J(g_{2i})
=
sum_i(a_i-a_{i+1})
=
0,
	ag{14}
]
and
[
sum_i J(g_{2i+1})
=
sum_i(b_{i+1}-b_i)
=
0.
	ag{15}
]
The same telescoping holds for the quadratic coordinates:
[
sum_iQ(g_{2i})=0,
qquad
sum_iQ(g_{2i+1})=0.
	ag{16}
]

Subtracting (14)--(16) from (13) gives the exact integer closure
[
oxed{
sum_{j=0}^{2ell-1}lambda_j=(0,0).
}
	ag{17}
]

This is a genuine two-coordinate zero-sum law on the true six-root
transition labels.  It is not a modular word and not the old one-coordinate
score coboundary.

## 4. Fixed first label: only (M^{o(1)}n^3) physical starting triangles

Fix one exact label
[
lambda=(alpha,eta).
]
A role-separated physical triangle ((e,f,g)) with
[
d_f=d_e+d_g
]
and local label (lambda) has six actual roots solving
[
sum_{r=1}^{3}x_r-sum_{r=4}^{6}x_r=alpha,
]
[
sum_{r=1}^{3}x_r^2-sum_{r=4}^{6}x_r^2=eta,
]
[
sum_{r=1}^{3}x_r^3-sum_{r=4}^{6}x_r^3=-kappaalpha.
	ag{18}
]

The critical degree-three sixth-moment / Vinogradov mean-value bound gives
uniformly
[
oxed{
N_{m tri}(alpha,eta)
ll
M^{o(1)}n^3.
}
	ag{19}
]
The role sets, six-distinctness, endpoint privacy and original hard-dyad
conditions only thin this family.

Thus after fixing (lambda_0), the first transition
[
(e_0,e_1,g_0)
]
has only (M^{o(1)}n^3) choices.

## 5. Every later fixed label has only subpower continuation from the current witness edge

Now fix the complete current witness state
[
e_j
]
and the exact next local label
[
lambda_j=(alpha_j,eta_j).
]

The two unknown chord states
[
e_{j+1},quad g_j
]
then satisfy, by (8)--(11),
[
J_{j+1}-J(g_j)=J_j+alpha_j,
]
[
Q_{j+1}-Q(g_j)=Q_j+eta_j,
]
[
C_{j+1}-C(g_j)=C_j-kappaalpha_j.
	ag{20}
]

Viewed as one ordered four-root record, the four unknown roots therefore have
fixed ordinary, quadratic and cubic defects.

On the role-separated private branch the standard four-root resultant
identity is nonzero.  Divisor enumeration followed by the lower moments
fixing the common translation gives
[
oxed{
#{(e_{j+1},g_j)	ext{ completing fixed }e_j,lambda_j}
ll
M^{o(1)}.
}
	ag{21}
]

This is precisely the fixed-source/fixed-local-label completion theorem from
the current (C_4) triangle analysis.

## 6. A fixed complete local-label word has only (M^{o(1)}n^3) necklaces

Fix
[
oldsymbollambda
=
(lambda_0,ldots,lambda_{2ell-1})
]
with
[
sum_jlambda_j=0.
	ag{22}
]

Choose the first triangle
[
(e_0,e_1,g_0)
]
using (19): (M^{o(1)}n^3) choices.

Then apply (21) successively for
[
j=1,ldots,2ell-2.
]
For fixed (ell), the accumulated multiplicity is still (M^{o(1)}).
This determines
[
e_0,ldots,e_{2ell-1},
qquad
g_0,ldots,g_{2ell-2}.
]

The final transition back to (e_0) is only a closure test.  Indeed
(lambda_{2ell-1}), (e_{2ell-1}), and (e_0) determine the raw
ordinary/quadratic tag of (g_{2ell-1}); if it is not one genuine ordered
root pair with the required score and roles, the candidate is rejected.
It introduces no new polynomial factor.

The shore chords (g_j) must also stitch into the two cyclic root rosters,
and all off-cycle corners must be missing from the complete original
difference support.  These are again filters.

Finally the witness score stream (d_j) reconstructs the normalized code
exactly, as in the existing witness-word theorem.

Therefore
[
oxed{
#{	ext{private normalized necklaces with fixed }
oldsymbollambda}
ll
M^{o(1)}n^3.
}
	ag{23}
]

This bound is independent of (ell) in the exponent of (n).

## 7. Exact zero-sum label budget

For any exact label set
[
mathcal Lsubsetmathbf Z^2
]
define
[
Z_{2ell}(mathcal L)
=
#left{
(lambda_0,ldots,lambda_{2ell-1})inmathcal L^{2ell}:
sum_jlambda_j=0
ight}.
	ag{24}
]

By (23),
[
oxed{
mathcal I_{ell,mathcal L}^{m priv}(U)
ll
M^{o(1)}n^3 Z_{2ell}(mathcal L).
}
	ag{25}
]

Consequently the exact requested code budget is proved on every sector for
which
[
oxed{
Z_{2ell}(mathcal L)
ll
M^{o(1)}(U/n)^{2ell-2}.
}
	ag{26}
]

The crude support bound
[
Z_{2ell}(mathcal L)le|mathcal L|^{2ell-1}
]
already pays whenever, with (d=U/n),
[
oxed{
|mathcal L|
le
d^{(2ell-2)/(2ell-1)}.
}
	ag{27}
]

For long fixed (ell), the threshold is essentially the natural degree
scale (d), with no extra power of (n).

## 8. Adaptive prefix menus

The same sequential proof gives a prefix-measurable version.

After the already exposed physical data at step (j), suppose the exact next
local label belongs to a genuine menu of size (K_j).  The final label is
forced by (17).  Then
[
oxed{
mathcal I_{ell,mathrm{menus}}^{m priv}(U)
ll
M^{o(1)}n^3
prod_{j=0}^{2ell-2}K_j.
}
	ag{28}
]

Thus any mechanism producing roughly (d)-sized exact local-label menus at
all but one transition is already at the desired long-necklace scale.

A congruence class without its integer lift width paid is not an exact menu.

## 9. Rooted proper books force local-label breadth

Fix one physical shore chord (g), hence its exact nonzero score.

For a fixed local label (lambda=(alpha,eta)), equations (20) form one
four-root full-moment fibre.  Therefore there are only
[
M^{o(1)}
]
actual adjacent witness-pair transitions over this anchor and label.

In particular the rooted proper-book marks over that anchor satisfy
[
oxed{
B_g
ll
M^{o(1)}
#operatorname{supp}_g(lambda).
}
	ag{29}
]

Hence the high-book residual from the two-roster pruning is automatically
broad in the **same** exact labels used in (25).

At the top hard scale, where all but possibly one turn on each shore have
(B_ggg n^{3/2-o(1)}), those turns carry at least
(n^{3/2-o(1)}) distinct local moment labels.

So the remaining problem is not hidden finite multiplicity.  It is a real
broad-label additive/spectral problem.

## 10. Relation to the earlier full transition word

The full transition word
[
L_j
=
(Delta J_j,Delta Q_j,Delta d_j)
]
from the previous checkpoint has subpower fixed-word fibre.

The present local label subtracts the **actual physical shore chord**:
[
lambda_j
=
(Delta J_j-J(g_j), Delta Q_j-Q(g_j)).
	ag{30}
]

This subtraction is exactly what changes the startup cost.

A fixed (L)-word still leaves the physical shore roots to be recovered
through its first transitions.  A fixed (lambda)-word can instead start
with one six-root Vinogradov triangle at cost (n^{3+o(1)}), after which all
later roots are propagated by divisor-thin fixed-source completions.

That is why the natural prefactor in (25) is the desired (n^3).


## 11. Bare Fourier in the local label is a gauge, not a saving

The exact closure (17) must not be counted as an independent spectral phase.

For a Fourier variable \((\theta_1,\theta_2)\), the character on one local
label factors as
\[
e(\theta\cdot\lambda_j)
=
e\!\left(\theta\cdot(J_{j+1},Q_{j+1})\right)
e\!\left(-\theta\cdot(J_j,Q_j)\right)
e\!\left(-\theta\cdot(J(g_j),Q(g_j))\right).
\]
Around a closed physical necklace the witness factors telescope, and the
shore-chord factors telescope separately on the true (X)- and (Y)-root
rosters.  Their product is identically one.

Thus a naked Fourier projector onto
\[
\sum_j\lambda_j=0
\]
is a two-sided diagonal gauge.  It cannot create cancellation on the physical
closed-word trace.

The fixed-word and short-menu bounds above remain genuine: they use
divisor-thin label fibres before summing the words.  On the broad-label
branch, however, the next gain must come from nontrivial distribution of the
label-resolved sparse operators, a nonlinear carrier, the missing corners, or
a true multi-center coupling—not from the zero-sum character by itself.

## 12. Current residual and successor

The original target has now been reduced to an exact statement about the
two-dimensional local moment-label word.

A counterexample must carry a power-large family of true labels
[
lambda_j=(alpha_j,eta_j)
]
which simultaneously:

1. is additively rich enough that its cyclic zero-sum count exceeds
   (d^{2ell-2});
2. is broad at essentially every high rooted turn on both true rosters;
3. arises from the same physical witness chain, not independent six-root
   triangles;
4. retains all genuine full-support missing corners;
5. retains the original hard scalar weights.

The highest-value successor is therefore no longer a generic necklace
count.  It is:

> prove a power saving for the zero-sum convolution of the **physical local
> triangle-label measures**, or show that any super-target additive
> concentration forces a bounded-degree characteristic-zero carrier /
> private (C_4) / switched scalar configuration already paid elsewhere.

This is a direct replacement theorem for the desired code budget, with the
correct (n^3) startup scale.
