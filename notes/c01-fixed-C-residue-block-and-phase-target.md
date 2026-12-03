# C01 checkpoint 02 — fixed-score anti-diagonal turns the A01 prime graph into residue blocks

**Status: PROVED exact reduction; large residue blocks remain a genuine obstruction.**

This follows the realignment checkpoint and uses the exact alternate pairing from
B09 checkpoint 11 together with the positive cubic pair-score fibre theorem from
B09 checkpoint 8.

## 1. One scalar coordinate parametrizes each side of a fixed anti-diagonal

For one alternate-pairing atom write
[
X=(widehat U_0,widehat U_1),qquad
Y=(widehat V_0,widehat V_1),
]
and
[
C=T(widehat U_0)+T(widehat U_1)
 =T(widehat V_0)+T(widehat V_1).
]

Put
[
a(X)=T(widehat U_0),qquad
b(Y)=T(widehat V_0).
]
Then automatically
[
T(widehat U_1)=C-a(X),qquad
T(widehat V_1)=C-b(Y).
]

The two exact alternate levels are therefore
[
oxed{t(X,Y)=a(X)-b(Y),qquad -t(X,Y).}
	ag{1}
]

Thus, after fixing the outer score sum (C), the exact carry is a rank-one
difference of one scalar label on the outer vertex and one scalar label on the
inner vertex.

## 2. Exact score multiplicities are subpower

Let
[

u(m)=#{(x,y)in A^2:T(x,y)=m}.
]
B09 checkpoint 8 proves
[
|
u|_inftyle M^{o(1)}
	ag{2}
]
uniformly, including the exceptional depressed level.

Hence for fixed (C) and fixed exact (a),
[
#{X:a(X)=a}
=

u(a)
u(C-a)
le M^{o(1)}.
	ag{3}
]
The same holds for fixed exact (b) on the inner side.

Therefore the fixed-(C) alternate graph is, up to subpower vertex
multiplicity, a graph on the exact scalar labels (a,b).

## 3. The genuine first-prime condition is exactly a residue-block condition

On the checkpoint-11 alternate pairing, the original first prime (p) is
a genuine A01 color because
[
pmid t(X,Y)
e0.
]
Using (1),
[
oxed{a(X)equiv b(Y)pmod p,qquad a(X)
e b(Y).}
	ag{4}
]

Consequently, **before** the crossed B09 phase/code restrictions are used,
the fixed-((C,p)) A01 support is a union of complete residue blocks:
outer and inner vertices whose first scalar scores have the same residue
modulo (p) are all compatible with the prime-color condition, except for
the exact zero-carry diagonal.

This is the arithmetic version of the identity-block realignment
obstruction from checkpoint 01.  The prime projection alone can be highly
coherent; no abstract projection estimate can improve it.

## 4. Every alternate rectangle has an exact additive carry identity

Take a (K_{2,2}) rectangle with outer vertices (X_1,X_2) and inner
vertices (Y_1,Y_2) inside one fixed (C).  Write
[
a_i=a(X_i),qquad b_j=b(Y_j),qquad
t_{ij}=a_i-b_j.
]
Then
[
oxed{t_{11}-t_{12}-t_{21}+t_{22}=0.}
	ag{5}
]

If all four edges carry the same first prime (p), then
[
a_1equiv a_2equiv b_1equiv b_2pmod p
	ag{6}
]
and every (t_{ij}) is a nonzero multiple of (p).

Thus the realigned (S_4) / four-cycle obstruction is not an arbitrary
graph pattern: it is an exact additive rectangle of four physical carries
on one pair-score anti-diagonal.

This is the right point at which to insert B01/B03 lift information or the
B09 crossed phase.  The residue condition by itself supplies no saving.

## 5. Why exact pair-score divisor bounds do not kill the block

Equation (3) controls multiplicity of one **exact** score value, but a
single residue class modulo (p) may contain many distinct exact scores.
Checkpoint 11's one-anchor estimate permits
[
n^{1+o(1)}
]
neighbors in one genuine first-prime class.  This is sharp at the level
needed by the current argument: A08/B08 already show linear-scale marked
families.

Therefore replacing the residue block by a fixed-exact-score fibre is an
invalid shortcut.  Any closure must use variation of the B09/A02/B03
labels across the many exact lifts
[
a=r+pell_a,qquad b=r+pell_b.
]

## 6. The B09 fixture

For
[
P(x)=x^3+x,quad p=13,
]
B09 checkpoint 11 uses
[
widehat U_0=(1,12),quad
widehat V_0=(2,11),quad
widehat U_1=(8,5),quad
widehat V_1=(10,3).
]
The exact scores are
[
a=1742,quad b=1352,quad
C=2392,
]
so
[
a-b=390=30p,qquad aequiv bequiv0pmod{13}.
]
The second pair scores are (650) and (1040), whose difference is
(-390), exactly as (1) requires.

## 7. Exact successor

Inside one fixed ((C,p,r)) residue block, define the realigned matrix
[
K_r(X,Y)
=
1_{{a(X)equiv b(Y)equiv rpmod p}}
,Xi_{m B09}(X,Y)
,W_{m row}(X,Y),
]
where (Xi_{m B09}) retains the crossed phase/A02 code data and
(W_{m row}) retains the original (1/(N_gN_h)) normalization.

The next C01 target is now precise:

> prove that the B09 crossed phase/code prevents a supercritical
> (S_4)-mass inside a residue block, unless the four carries in (5)
> fall into a B01/B03 repeated-lift structure or an already-paid
> shared-root/degenerate carrier.

Equivalently, count the endpoint-disjoint rectangles
[
(a_1-b_1, a_1-b_2, a_2-b_1, a_2-b_2)
]
with all four differences divisible by (p), while retaining the exact
B09 phase lines and A02 code values.

This is strictly smaller than the old “sum every phase slice” problem and
interfaces directly with C04's weighted (C_4) successor.
