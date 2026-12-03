# C01 checkpoint 01 — inner realignment is Schur-safe; the remaining loss is outer-anchor coherence

**CLAIM.** On the generic endpoint-disjoint B09/A01 atom, after the alternate A01 pairing of B09 checkpoint 11, the *inner* change of flattening can be performed with only (M^{o(1)}) operator loss once the two alternate outer pair vertices are fixed. Thus checkpoint 12's phase-slice issue is not an inner realignment obstruction. The surviving obstruction is the coherent aggregation over the varying alternate outer anchors. A monomial-unitary statement in the crossed B09 flattening alone cannot control that aggregation.

This note does **not** close the scalar eighth.

## 1. Setup

Write
[
T(a,b)=P(a)+P(b).
]
For one generic eight-root covariance atom use checkpoint 11's alternate A01 matching
[
widehat U_0=(x,y'),qquad widehat V_0=(y,x'),
]
[
widehat U_1=(u',v),qquad widehat V_1=(v',u).
]
The exact levels are
[
T(widehat U_0)-T(widehat V_0)=t,qquad
T(widehat U_1)-T(widehat V_1)=-t,
]
hence
[
oxed{
T(widehat V_0)+T(widehat V_1)
=
T(widehat U_0)+T(widehat U_1)
=:C.
}
	ag{1}
]

The original first prime (pmid t) is a genuine A01 color on both alternate edges. The crossed B09 conic data, exact lifts, phase sums, A02 code branch, and original (1/(N_gN_h)) are retained as atom labels/weights.

Let
[
X=A^2
]
be the pair-vertex set. Fix the two alternate outer pair vertices
[
O=(widehat U_0,widehat U_1),
]
so (C) in (1) is fixed.

For each physical atom with this fixed (O), let its alternate inner pair be
[
(V,V')=(widehat V_0,widehat V_1).
]
Let (kappa_r) denote any product of:
- the B09 unit-modulus phase multipliers;
- a fixed graph-color/A02-code branch indicator;
- a symmetric split of the original row weight (1/(N_gN_h));
- orientation constants.

All such factors satisfy
[
|kappa_r|le M^{o(1)},
]
and the physical representation multiplicity of a fixed ordered eight-root atom is bounded.

Define the realigned inner kernel
[
K_O(V,V')
=
sum_{substack{r	ext{ with outer }O\
(widehat V_0,widehat V_1)=(V,V')}}
kappa_r.
	ag{2}
]

## 2. Positive cubic pair-score fibre

B09 checkpoint 8 proves uniformly for every attained integer (m)
[

u(m)
:=
#{V=(a,b)in A^2:T(V)=m}
ll_{P,arepsilon} M^arepsilon.
	ag{3}
]

By (1), for fixed (O) and fixed (V), every possible (V') must satisfy
[
T(V')=C-T(V).
]
Therefore
[
oxed{
deg_{m row}(V;operatorname{supp}K_O)
le M^{o(1)}.
}
	ag{4}
]
The same argument with (V,V') interchanged gives
[
oxed{
deg_{m col}(V';operatorname{supp}K_O)
le M^{o(1)}.
}
	ag{5}
]

The bounded A02/fixed-orientation multiplicities only change the subpower factor.

## 3. Schur contraction after alternate-pairing realignment

From (2), (4), (5),
[
sup_Vsum_{V'}|K_O(V,V')|
le M^{o(1)},
qquad
sup_{V'}sum_V|K_O(V,V')|
le M^{o(1)}.
	ag{6}
]
Hence Schur's test gives
[
oxed{
|K_O|_{ell^2(X)	oell^2(X)}
le M^{o(1)}.
}
	ag{7}
]

This remains true after:
- restricting to one genuine first-prime class;
- retaining the exact (t)-coordinate;
- retaining ((delta,S_+,S_-)) as orthogonal/direct-sum coordinates;
- retaining the exact lift (K);
- retaining any A02 fixed-outer code branch.

All of these operations only delete support or duplicate each physical atom a bounded number of times.

Therefore the inner B09-to-A01 change of flattening is safe **after both alternate outer pair vertices are frozen**.

### Hilbert-valued form

Let (mathcal H) be any Hilbert space carrying the phase-slice/lift/code labels. If (K_O(V,V')) is replaced by an operator-valued entry of norm (M^{o(1)}) with the same support degrees, the operator-valued Schur test gives the same bound
[
|K_O|_{ell^2(X;mathcal H)	oell^2(X;mathcal H)}
le M^{o(1)}.
	ag{8}
]
Thus no factor equal to the number of B09 phase slices is reintroduced.

## 4. Why a crossed partial permutation alone is insufficient

The preceding proof used the arithmetic anti-diagonal (1) and the cubic two-sum fibre (3). It cannot be replaced by the abstract statement “the crossed B09 kernel is a partial monomial unitary”.

There is a sharp finite-dimensional realignment counterexample.

Let (I={1,dots,d}) and define a matrix in the crossed flattening
[
M_{(y,u),(v,x)}
=
mathbf 1_{{x=y, v=u}}.
	ag{9}
]
This is the swap permutation on (I^2), hence
[
|M|_{m op}=1.
]

Now realign the same four-index tensor according to the alternate pairing:
rows are ((y,x)), columns are ((v,u)). Then
[
mathcal R(M)_{(y,x),(v,u)}
=
mathbf 1_{{x=y, v=u}}.
	ag{10}
]
The support is the complete (d	imes d) rectangle between the (d) diagonal row vertices ((i,i)) and the (d) diagonal column vertices ((j,j)). Hence
[
oxed{
|mathcal R(M)|_{m op}=d.
}
	ag{11}
]

So arbitrary tensor realignment can lose a full factor (d), even when the original flattening is exactly unitary.

The physical C01 family avoids this specific catastrophe only because (1) and (3) force every fixed-(O) alternate row/column degree to be (M^{o(1)}).

## 5. What remains after the inner realignment is paid

Equation (7) does **not** give the global theorem because the kernel depends on the alternate outer pair
[
O=(widehat U_0,widehat U_1).
]
Checkpoint 11's direct-sum estimate controls a square sum over fixed outer pairs. The original global endpoint covariance requires the corresponding outer-anchor family to be recombined with the original row weights.

The remaining question is therefore not:

> can one B09 phase line be realigned into the alternate A01 inner coordinates?

That is paid by (7).

The remaining question is:

> can the family ({K_O}_O) be aggregated over the actual outer anti-diagonal pairs without replacing its square-function structure by an (ell^1) sum?

The same pair-score fibre theorem gives, for fixed (C),
[
#{(widehat U_0,widehat U_1)in X^2:
T(widehat U_0)+T(widehat U_1)=C}
le n^{2+o(1)}.
	ag{12}
]
Thus a naive Cauchy aggregation over the outer anti-diagonal has a possible factor (n^{1+o(1)}) at the level of amplitudes. This is exactly the scale at which the genuine first-prime color / row-normalized square-function structure must be used; it cannot be recovered from the fixed-(O) Schur contraction.

## 6. Correct successor lemma

A useful closing statement must control the **outer-indexed operator family**, not one fixed operator. One sufficient form is a row-weighted square-function estimate of the schematic type
[
oxed{
sum_p
left|
sum_{substack{Oinmathcal O_C\
pi(O,cdot)=p}}
a_O,K_{O,p}
ight|_{mathcal S}^2
ll
n^{1+o(1)}
sum_{Oinmathcal O_C}|a_O|^2,
}
	ag{13}
]
for the Schatten/vector norm (mathcal S) that matches the A01 covariance expansion, with the original (1/(N_gN_h)) left inside (K_{O,p}).

The exact formulation must preserve:
- the exact level (t), rather than merging all multiples of (p);
- both original row populations (N_g,N_h);
- endpoint-disjointness;
- the bounded A02/code/orientation multiplicity;
- the phase/lift labels as Hilbert coordinates.

A01's one-anchor color inequality has exactly the right (n^{1+o(1)}) squared-norm scale, but checkpoint 12 correctly warns that it must be attached to this **outer family** before any positive endpoint-energy majorization.

## 7. Exponent ledger

- phase-slice count: (M^{o(1)}) / bounded overlap, already paid;
- A02 fixed-outer code multiplicity: (O(1));
- inner alternate-pair row degree at fixed (O): (M^{o(1)});
- inner realignment operator norm: (M^{o(1)});
- number of outer anti-diagonal pairs at fixed (C): (n^{2+o(1)});
- naive outer amplitude aggregation: up to (n^{1+o(1)});
- needed recovery: the genuine first-prime/row-weighted square-function saving.

## 8. IMPACT / OBSTRUCTIONS / NEXT

**IMPACT.** The “B09 partial permutation versus alternate A01 pairing” gap is now localized: the inner reshuffle is harmless on the physical anti-diagonal. The unresolved power is an outer-anchor coherence problem.

**OBSTRUCTION.** Abstract monomial unitarity is not stable under the required tensor realignment; (9)–(11) give a growing exact counterexample. Any proof that ignores the physical score anti-diagonal can lose a full power.

**NEXT.**
1. Write the outer family (K_{O,p,t}) directly from A01's conditional-edge partial permutations.
2. Keep (t) and the B09 slice labels as orthogonal Hilbert coordinates.
3. Test whether the A01 first-prime color projection acts on the outer family with the same (n^{1+o(1)}) class-square bound as on a single fan.
4. If not, identify the exact weighted outer codegree that replaces it; this is the interface to C04/C05.

No edit to global `STATUS.md` or `HANDOFF.md` is made.
