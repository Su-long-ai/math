# A05 — the canonical same-prime matching can be made row- and gap-rainbow

**Status.** This sharpens the canonical bad-level normal form by importing the exact first-prime row normalization from A01.  It does not close the signed cross-row problem.

Keep the maximal colored cell
[
mathcal E=mathcal R_{p_0,t_0},
qquad
|mathcal E|=mge n^{1+delta/2-o(1)}
]
from `a05-canonical-same-prime-bad-level.md`.

For one marked record write its two crossing chord gaps
[
j=x-y,qquad j'=z-w,
]
and its common first-prime score row
[
gequiv P(x)-P(y)equiv P(z)-P(w)pmod{p_0}.
]

## 1. One active row contains at most (M^{o(1)}n) records of the fixed translation

A01's exact row-normalized translation criterion defines
[
C_g(t_0)
=
#{(i,k)inmathcal R_g^2:s_i-s_k=t_0}.
]
It proves
[
C_g(t_0)le D N_g,qquad
D=M^{o(1)},qquad
N_gle n.
]
Therefore, inside the present fixed ((p_0,t_0)) cell,
[
oxed{
m_{g}:=#{rinmathcal E:g(r)=g}
ll M^eta n.
} 	ag{1}
]

Consequently the ordered record pairs with equal (g) satisfy
[
sum_gm_g^2
le
(max_gm_g)sum_gm_g
ll M^eta n m. 	ag{2}
]

## 2. One exact first or second gap also contains at most (M^{o(1)}n) records

Fix (t_0) and one exact first gap (j
e0).

Choose the first lower endpoint (yin A), giving at most (n) choices and fixing
[
x=y+j.
]
The remaining opposite chord must satisfy
[
P(z)-P(w)=P(x)-P(y)-t_0.
]
On the four-distinct branch the right side cannot be zero with (z=w); the uniform nonzero binary cubic-difference divisor theorem gives only (M^{o(1)}) ordered lifts.

Thus
[
oxed{
m_jll M^eta n.
} 	ag{3}
]
The same argument after exchanging the two chords gives
[
oxed{
m_{j'}ll M^eta n.
} 	ag{4}
]

Hence equal-(j) and equal-(j') conflict pairs each have total size
[
O(M^eta n m) 	ag{5}
]
inside the canonical cell.

## 3. Add these conflicts to the canonical extraction

The previous canonical conflict graph already had
[
O(M^eta n m)
]
ordered edges after including:

* endpoint overlap;
* equal ordinary defect;
* near / commensurable (A,B,C,R,Omega);
* cross-gap divisibility;
* corrected tangent-near pairs;
* A03 (U=0) or (V=0).

Add the three new conflict relations
[
g=g',qquad j=j_1,qquad j'=j'_1.
]
Equations (2)--(5) show that the total conflict count remains
[
O(M^eta n m).
]

Caro--Wei/Turán therefore still gives an independent family
[
mathcal Msubsetmathcal E,
qquad
oxed{
|mathcal M|
gg M^{-eta}m/n
ge n^{delta/2-o(1)}.
} 	ag{6}
]

## 4. Full rainbow normal form

For distinct records (r,r'inmathcal M), all of the following are now different:
[
oxed{
g, j, j', h=j-j', A, B, C, R, Omega.
} 	ag{7}
]

In addition the records are pairwise endpoint-disjoint and inherit all of the previously imposed separation, nondivisibility, non-tangency and A03 nonzero-code conditions.

Thus the canonical adversary cannot be explained by:

* one first-prime score row;
* one exact first chord gap;
* one exact second chord gap;
* one ordinary-defect row;
* one A07 product row;
* one resultant or determinant row.

It is genuinely cross-row in every currently available one-record coordinate.

## 5. Interface with A01

This is exactly the combinatorial shape required by A01's remaining harmonic problem.

The one-row dual-hyperbola restriction is already optimal.  The only remaining possible amplification is coherent summation over many distinct rows (g).  The family (mathcal M) shows that a fixed-power counterexample necessarily contains a physical subconfiguration with
[
n^{delta/2-o(1)}
]
different genuine rows, different gap pairs and different determinants, all tied to the same actual (p_0,t_0).

Therefore A05 no longer has a local row concentration to remove.  Its useful output to A01 is the **forced cross-row rainbow configuration** (6)--(7).
