# General private induced necklaces: legal rooted-turn lift and a raw-moment word reduction

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Status:** PROVED structural reduction / replacement target. The unrestricted scalar eighth moment remains OPEN.

This note attacks the current positive branch without changing its objects.  Every
score vertex is still an actual value (P(a)) of an integer root (ain A);
every live cross mark is witnessed by an actual ordered root pair; every
off-cycle cross mark is missing from the **full** original difference support;
both shore rosters keep their original common integer translates; and the
dyadic mass is the original (R_t), with no deweighting.

The two inputs are:

1. the full-support induced-necklace extraction
   `support-induced-true-score-necklace-with-holes.md`; and
2. on the paid-(C_4) branch, the endpoint-private exact-(2k) upgrade
   `support-few-rectangles-private-long-induced-necklaces.md`.

The new point is that the latter can be interfaced, without any surrogate
roots, with the existing fixed-level natural-coordinate fibre theorem, and
that its finite-group word refinement can be chosen to retain the **actual
first two signed raw moments of the complementary witnesses**.  This gives a
more structured successor than the bare code budget.

## 1. One original necklace edge is exactly one fixed-level four-root record

After the usual fixed integral depressed-coordinate change, write

[
P_kappa(x)=x^3+kappa x .
]

Take one actual score edge of the original (Gamma_t).  Write its graph
anchors as

[
X=P_kappa(a),qquad Y=P_kappa(b),
]

and choose its genuine complementary witness

[
t-X+Y=P_kappa(u)-P_kappa(v)
e0.
]

Do **not** replace any of (a,b,u,v) by a residue representative.  Define

[
q_e=(a,b,v,u)
]

in the sign convention ((+,-,-,+)).  Then its exact signed cubic level is

[
D(q_e)
 =P_kappa(a)-P_kappa(b)-P_kappa(v)+P_kappa(u)
 =t.                                                     	ag{1}
]

Thus all (2k) edges of one original necklace lie on the **same exact
nonzero integer level** (D=t).

For this record use the genuine natural coordinates

[
Sigma_e=a+b+v+u,qquad
h_e=a-b-v+u,
]

[
Tau_e=a^2+b^2+v^2+u^2,qquad
k_e=a^2-b^2-v^2+u^2.                                   	ag{2}
]

The fixed-level feature from C02 is

[
mathcal C(e)=(Psi_e,Sigma_e,Tau_e),qquad
Psi_e=rac{h_e^4+4kappa h_e^2-4t h_e}{3}.             	ag{3}
]

On one fixed (t), a prescribed (mathcal C(e)) has at most (16)
ordered physical four-root realizations.  This is an integer-root statement
after the fixed affine coordinate change, not a finite-field code inserted
after positivity.

## 2. Every clean private turn is in the scope of the rooted turn theorem

Orient an induced necklace as in the main reduction:

[
X_iY_i,qquad X_{i+1}Y_i,qquad imod k.
]

On the paid-(C_4) long branch choose the endpoint-private witnesses supplied
by the existing extraction.  Consecutive edge records then share exactly the
intended graph anchor:

- at a left turn, the same root (a_i) occurs in the same positive role;
- at a right turn, the same root (b_i) occurs in the same negative role;

and all complementary witness roots, as well as all other anchors, are
distinct on the selected cycle.

Hence the hypotheses of
`checkpoints/c02-rooted-j-natural-turn-code.md` apply literally to every
turn.  For adjacent records (e,e') put

[
lambda(e,e')
 =igl(J,DeltaSigma,DeltaTauigr)
 =igl(Psi_e-Psi_{e'},Sigma_{e'}-Sigma_e,
                    Tau_{e'}-Tau_eigr).             	ag{4}
]

For fixed (t
e0), fixed shared physical root and role, and fixed nonzero
(J,DeltaSigma,DeltaTau), the number of otherwise clean physical turns
is

[
M^{o(1)}.                                                	ag{5}
]

All original hole conditions and translated rosters merely thin this fibre.

This is useful local rigidity, but it is **not** the desired code count.
Every component of (4) is a difference of a single-edge feature, so its
signed sum around a closed necklace telescopes.  Therefore multiplying the
local fibre (5) around the cycle would be an invalid independence argument.
The noncubic Sidon control already shows why local bounded fibres plus holes
and rosters cannot by themselves recover the missing factor (n).

## 3. A legal finite-group choice that sees the actual witness moments

Now assume the short branch has been paid,

[
mathcal I_2(U)le M^{o(1)}nU^2,
]

and on one hard dyad

[
sum_{t:R_tsim U}R_t^2ge n^{5+delta}.
]

Put (d=U/n), so (dgg n^delta).  Choose one fixed

[
k>1+32/delta.
]

The existing exact-(2k) private-necklace theorem permits **any genuine edge
label** in a finite abelian group (mathcal B) of size

[
Jle n^{delta/64}
]

and retains

[
gg_k J^{-1}M^{-o(1)}d^{2k}                              	ag{6}
]

full-ambient induced, endpoint-private cycles per typical hard (t), with
alternating group word equal to the identity.

Take an odd integer modulus (q) with

[
q^2le n^{delta/64}
]

and choose the completely physical label

[
phi_e=(h_e,k_e)pmod q
 in(mathbf Z/qmathbf Z)^2.                            	ag{7}
]

No forecast, new prime divisor of (t), or synthetic endpoint is being
introduced.  Applying (6) gives

[
gg_k q^{-2}M^{-o(1)}d^{2k}                              	ag{8}
]

private induced necklaces satisfying

[
sum_{j=0}^{2k-1}(-1)^j h_{e_j}equiv0pmod q,qquad
sum_{j=0}^{2k-1}(-1)^j k_{e_j}equiv0pmod q.           	ag{9}
]

The same extraction may simultaneously keep the previously proved exact
ordinary-defect conflict conditions.

## 4. The graph anchors cancel: (9) is a condition on the real witnesses

Write the consecutive edges as

[
e_{2i}=(a_i,b_i,v_{2i},u_{2i}),qquad
e_{2i+1}=(a_{i+1},b_i,v_{2i+1},u_{2i+1}).
]

Substitute (2) into the alternating sums.  Every graph-anchor contribution
cancels identically, before reducing modulo (q).  Therefore (9) is exactly

[
oxed{
sum_j(-1)^j(u_j-v_j)equiv0pmod q
}                                                        	ag{10}
]

and

[
oxed{
sum_j(-1)^j(u_j^2-v_j^2)equiv0pmod q .
}                                                        	ag{11}
]

There is also an **exact integer cubic relation**.  Since every edge has the
same exact level (D(e_j)=t),

[
0=sum_j(-1)^jD(e_j).
]

The anchor cubic terms telescope in the same way, leaving

[
oxed{
sum_j(-1)^j
 igl(P_kappa(u_j)-P_kappa(v_j)igr)=0
}                                                        	ag{12}
]

over the integers.  Equations (10)--(12) concern the actual endpoint-private
witness roots already attached to the induced necklace.

Thus the long positive branch can be reduced to a mixed moment word:

- degree (1): genuine witness equality modulo (q);
- degree (2): genuine witness equality modulo (q);
- degree (3): genuine witness equality over (mathbf Z);

while all missing corners, both translated score rosters, and the original
(R_t)-weights remain present.

## 5. Dyadic scale and a structured replacement target

The hard dyad contains

[
gg n^{5+delta}/U^2
]

typical scalar values after the paid-(C_4) pruning.  Combining this with
(8) and the original two-secant (M^{o(1)}) lift multiplicity gives, up to
fixed-(k) and subpower factors,

[
oxed{
mathcal N^{(q)}_k(U)
 gg q^{-2} n^{3+delta}d^{2k-2},
qquad d=U/n,
}                                                        	ag{13}
]

for the corresponding distinct normalized private codes equipped with their
selected true witness streams and satisfying (10)--(12).

Consequently it is enough, on this branch, to prove the **structured**
upper

[
oxed{
mathcal N^{(q)}_k(U)
 ll M^{o(1)}q^{-2} n^3d^{2k-2}
}                                                        	ag{14}
]

for one legal (q), rather than first proving the completely undecorated
general-(ell) estimate.

There is also a coarser but potentially useful terminal.  Since
(dge n^delta) and (q^2le n^{delta/64}), (13) is at least

[
M^{-o(1)}
n^{,3+delta(2k-1)-delta/64}.
]

For the already required (k>1+32/delta) this is far above (n^5).
Therefore any uniform

[
mathcal N^{(q)}_k(U)ll M^{o(1)}n^5                    	ag{15}
]

for these mixed-moment private necklaces would already close the long branch.
The separate (C_4) branch would still have to be paid.

## 6. What remains genuinely open

A small modulus cannot simply be called an exact moment equation.  The
integer lift widths of (10) and (11) are real, and the group-size restriction
in the induced-cycle theorem prevents taking (q) at the full root or
quadratic-moment scale.  Likewise (4) cannot be counted as a new cycle
holonomy because it is a coboundary.

The next discriminating successor is therefore one of the following:

1. **mixed-moment terminal:** prove (15), or the sharper (14), using the
   private witness stream together with the full missing-corner / translated-
   roster constraints;
2. **attached-factor exactification:** use genuine factors already attached
   to the same (t) or to actual arc secants to convert enough of
   (10)--(11) from congruences to exact integer data, paying every menu and
   CRT lift;
3. **countermodel:** construct a true fixed-cubic, integer-root family that
   saturates the mixed word (10)--(12) while retaining the original hard
   (R_t) weights and full-support holes.  A value-level Sidon construction
   is not such a countermodel.

The rooted-turn theorem (5) should be kept as a local decoder inside any of
these routes, not multiplied independently around the necklace.
