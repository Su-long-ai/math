# Native vertical B09 first phase forgets the moment-ratio coordinate

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact no-go for a direct vertical first-phase / canonical-secant-Haar intertwiner. The unrestricted scalar eighth remains **OPEN**.

The canonical secant-Haar observable is now a genuine rational function of the exact moment secant
[
s(E,F)=rac{ho_E-ho_F}{A_E-A_F},
qquad ho=B/A.
]
The B09 transition dictionary embeds (ho) into the same physical state space. It is therefore tempting to use the literal **vertical first B09 phase** as the missing physical carrier of (ho).

On the actual native chart this is impossible: after imposing the genuine same-score condition, the vertical first phase loses (ho) completely.

## 1. Transition notation

For a physical transition
[
c=(x,y),qquad d=(z,w)
]
put
[
j=x-y,quad S=x+y,qquad
k=z-w,quad T=z+w,
]
and
[
Q_c=x^2+xy+y^2+kappa,qquad
Q_d=z^2+zw+w^2+kappa.
]
The exact chord scores are
[
V(c)=jQ_c,qquad V(d)=kQ_d.
]

Use the transition gap labels
[
A=k-j,qquad m=j+k.
	ag{1}
]

The literal first B09 phase is
[
lambda_{m B09}(c,d)
=
rac{jQ_d-kQ_c}{jQ_c}.
	ag{2}
]

## 2. Native same-score reduction

On the bank-first native prime,
[
pmid D,qquad
D=V(d)-V(c),
]
so
[
kQ_dequiv jQ_c=:S_0pmod p.
	ag{3}
]
On the clean root/score-injective chart,
[
j,k,S_0
otequiv0pmod p.
]

Therefore
[
Q_dequiv S_0/k,qquad
Q_cequiv S_0/j.
]
Substitute into the numerator of (2):
[
jQ_d-kQ_c
equiv
S_0left(rac jk-rac kjight)
=
S_0rac{j^2-k^2}{jk}.
]
Since
[
j^2-k^2=-(k-j)(k+j)=-Am,
]
we obtain
[
oxed{
lambda_{m B09}(c,d)
equiv
-rac{Am}{jk}
pmod p.
}
	ag{4}
]
Using
[
j=rac{m-A}{2},qquad
k=rac{m+A}{2},
]
this becomes
[
oxed{
lambda_{m B09}(c,d)
equiv
-rac{4Am}{m^2-A^2}
pmod p.
}
	ag{5}
]

The denominator is nonzero exactly on the root-disjoint lane (j,k
e0).

## 3. The apparent (ho)-dependence is spurious

The exact moment row associated to the transition has
[
d_{m row}=A,qquad
Q_{m row}=B=kT-jS,qquad
ho=B/A.
]
If one rewrites the numerator (jQ_d-kQ_c) in the coordinates
[
(A,m,ho,sigma),qquad
sigma=(T-S)/A,
]
one obtains an expression which visibly contains (ho). But the native score equation (3) imposes an additional algebraic relation among those coordinates. After that relation is used, the expression reduces exactly to (4)--(5).

Thus the visible (ho) term is not an independent physical degree of freedom on the native chart.

## 4. Consequence for canonical secant Haar

For two true transitions (E,F), the canonical entropy observable is
[
mathcal S_Lambda(s(E,F))
=
prod_j(s(E,F)+lambda_j),
qquad
s(E,F)=rac{ho_E-ho_F}{A_E-A_F}.
]

Equations (4)--(5) show that the **vertical native first phase** of an individual transition is a function only of
[
(A,m)
]
modulo (p). It carries no independent information about (ho).

Therefore there is no route of the form
[
oxed{
	ext{canonical secant direction in }(A,ho)
longrightarrow
	ext{vertical native first B09 phase}
}
]
without adding further physical data.

This is compatible with the independent differential-rank certificate that the full exact secant and the literal B09 holonomy are generically algebraically independent.

## 5. What remains viable

The canonical secant-Haar transfer must use a B09 component which remains genuinely pair-dependent after the native vertical simplification. The repository has already isolated precisely those candidates:

- the **horizontal** symmetric (mu)-kernels;
- non-native/crossed transition factors;
- a full (K_4)/(4	imes3) grid relation;
- or an exact connector/resultant carrier.

The vertical native factors
[
mu(c,d)=rac{4sigma}{sigma^2-1},
qquad
lambda_{m B09}(c,d)=-rac{4Am}{m^2-A^2}
]
are both local transition labels. Neither contains the missing moment-direction entropy by itself.

So any successful intertwiner must enter through the genuinely horizontal/nonseparable part of B09, not through the native vertical phase.

**Main scalar eighth estimate remains OPEN.**
