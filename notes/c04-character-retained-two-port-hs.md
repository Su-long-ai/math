# C04 checkpoint 34 — character-retained two-port HS bound bypasses chord realignment and color summation

**Issue:** #25  
**Branch:** `research/c04-codegree-transfer`  
**Status:** PROVED abstract-to-physical two-port character theorem. Scalar eighth remains OPEN only at the signed lower-bound transfer into this Hilbert–Schmidt object.

## 0. Purpose

C03 checkpoint 35 correctly warns that a common-boundary graph theta is not automatically an ordinary chord-transition (S_4) rectangle. C04 checkpoint 33, however, proves a stronger closing theorem directly for a genuine two-port common-boundary word:

- fix three decorated crossed transitions;
- keep the original exact nonzero level;
- keep the common graph boundary;
- prescribe the one physical B09 multiplicative holonomy;
- then the fourth decorated transition has only (M^{o(1)}) possibilities.

The key consequence is that no graph-to-chord rectangle realignment is needed on the one-character branch. One can keep the exact two-port factorization
[
M=XDY
]
and insert the physical B09 character directly into the two ports before taking the Hilbert–Schmidt square.

This also removes the separate “sum over affine edge colors ((z,eta))” issue: checkpoint 33 never fixes those colors, so the closing fibre is uniform across their full union.

## 1. Character-retained two-port operator

Work at one fixed original first prime and one fixed original exact nonzero scalar level (t_0).

Let (mathcal E) be the full retained set of decorated physical crossed transitions that occur in the two-port construction. A transition (einmathcal E) carries:

- its actual source/target physical chords;
- original-row provenance;
- exact crossed level and A02/B03 labels;
- any deterministic affine color ((z,eta));
- the genuine B09 quotient phase
  [
  
u(e)=lambda(e)/mu(e)inmathbf F_p^	imes;
  ]
- a nonnegative majorant weight (w(e)).

Assume only
[
0le w(e)le eta,
qquad
sum_{einmathcal E}w(e)=mu.
	ag{1}
]

No color is frozen.

For a center record (r), a left boundary root (a), and a physical character (chi), define
[
L_{r,chi}(a)
=
sum_{substack{s: mathrm{port}(s)=1\ a(r,s)=a}}
epsilon_1(r,s),w(e_1(r,s)),chi(
u(e_1(r,s))),
	ag{2}
]
and similarly
[
R_{r,chi}(b)
=
sum_{substack{u: mathrm{port}(u)=2\ b(r,u)=b}}
epsilon_2(r,u),w(e_2(r,u)),chi(
u(e_2(r,u))).
	ag{3}
]
Here (|epsilon_i|le1) absorbs all remaining unit physical phases.

Refine by the exact C02 cross-code exactly as in the integrator two-port identity:
[
L_{r,chi,sigma}(a),qquad R_{r,chi,sigma}(b).
]

Let (D) be the same diagonal sign operator,
[
D(r,0)=+1,qquad D(r,sigma)=-1.
]

Define
[
X_chi(a,(r,0))=L_{r,chi}(a),
qquad
X_chi(a,(r,sigma))=L_{r,chi,sigma}(a),
]
and analogously (Y_chi). Then
[
oxed{
M_chi=X_chi D Y_chi
}
	ag{4}
]
is the exact character-retained two-port boundary operator.

The full center record remains an intermediate Hilbert coordinate. No prefix flattening is used.

## 2. Expansion of the HS square

Expand
[
|M_chi|_{HS}^2
=
sum_{a,b}|M_chi(a,b)|^2.
]

Every monomial is a genuine ordered pair of two-port walks with the same ordered graph boundary ((a,b)). Equivalently it is a four-transition common-boundary word
[
(e_1,e_2,e_3,e_4)
]
of exactly the type used in checkpoint 33.

The character factor has the form
[
chi!left(

u(e_1)^{arepsilon_1}

u(e_2)^{arepsilon_2}

u(e_3)^{arepsilon_3}

u(e_4)^{arepsilon_4}
ight),
	ag{5}
]
with fixed orientation signs (arepsilon_iin{pm1}). Reversal gauges already proved in the paired-B09 audit only multiply (5) by row-diagonal units and do not create a second character.

The cross-code sign from (D) and all unit phases have modulus at most one, so after character averaging we may bound absolutely.

## 3. Orthogonality selects exactly the checkpoint-33 holonomy

Average over the full physical Mellin family:
[
rac1{p-1}sum_chi |M_chi|_{HS}^2.
]

Multiplicative character orthogonality kills every four-word except those satisfying
[
oxed{
H_
u(e_1,e_2,e_3,e_4)
:=
prod_{i=1}^4 
u(e_i)^{arepsilon_i}
=1.
}
	ag{6}
]

Thus
[
rac1{p-1}sum_chi |M_chi|_{HS}^2
le
sum_{substack{
(e_1,e_2,e_3,e_4) mathrm{common boundary}\
H_
u=1
}}
prod_{i=1}^4 w(e_i).
	ag{7}
]

This is a two-port graph-word trace. It is **not** being identified with an ordinary chord-matrix rectangle.

## 4. Checkpoint 33 closes the fourth edge across all colors

Checkpoint 33 proves uniformly:

> once (e_1,e_2,e_3) are fixed, together with the genuine common boundary and the original exact level (t_0), prescribing the one-character holonomy value leaves only (M^{o(1)}) possibilities for the fourth decorated edge (e_4).

Crucially, that proof does **not** assume a fixed affine color ((z,eta)).

Its closing chain is
[
t_0
	o
	ext{fourth source-port subpower menu}
	o

u_4
	o
	ext{fixed graph boundary}
	o
O(1)	ext{ target companion}
	o
M^{o(1)}	ext{ original-record lifts}.
	ag{8}
]

Hence the same (M^{o(1)}) bound already ranges over every possible closing edge color and every exact auxiliary label.

Fix the first three edges in (7). Their total contribution to the closing-edge weight is therefore at most
[
M^{o(1)}eta.
]

Summing the first three edges freely gives
[
oxed{
rac1{p-1}sum_chi |M_chi|_{HS}^2
le
M^{o(1)}eta,mu^3.
}
	ag{9}
]

This is the desired character-retained two-port Hilbert–Schmidt theorem.

## 5. No ((z,eta))-aggregation loss

Suppose
[
mathcal E=igsqcup_c mathcal E_c,
qquad
c=(z,eta,ldots)
]
is any deterministic partition by affine colors or other exact edge labels.

A fixed-color argument followed by triangle inequality would risk a factor from the number of colors.

Equation (9) does not do that. The color coordinate is never summed after a per-color norm estimate; it remains part of the physical edge identity while the fourth-edge fibre theorem is applied.

Therefore
[
oxed{
	ext{different affine edge colors require no direct-sum/coherence theorem on this branch.}
}
	ag{10}
]

The earlier fixed-((z,eta)) fourth-trace theorem remains correct, but it is no longer the integration bottleneck once checkpoint 33 is used at the genuine two-port-word level.

## 6. No chord-rectangle realignment loss

C03 checkpoint 35 identifies the false step
[
	ext{graph-root common-boundary rectangle}
stackrel{	ext{false}}{Longrightarrow}
	ext{ordinary chord-transition }S_4	ext{ rectangle}.
]

Equation (9) bypasses that step completely.

The four physical transitions stay in their true two-port roles. The full center records remain in the intermediate Hilbert state. Character orthogonality is applied to the actual four-word, not to a fictitious matrix flattening.

Thus
[
oxed{
	ext{C03 checkpoint-35 realignment is unnecessary for the physical one-character branch.}
}
	ag{11}
]

## 7. Exact remaining normalization question

Equation (9) is an **upper bound** for the character-retained two-port common-boundary HS object.

It does not by itself prove that the original scalar excess has a lower bound of the same order on
[
rac1{p-1}sum_chi |M_chi|_{HS}^2.
]

The old positive amplification proves a lower bound for
[
|M_{mathrm{pos}}|_{HS}^2
]
after discarding phases. That implication cannot simply be transferred to the character-retained family.

So the remaining interface is now exactly:

[
oxed{
	ext{scalar endpoint-disjoint covariance excess}
Longrightarrow
	ext{large character-retained two-port HS mass}.
}
	ag{12}
]

No graph/chord realignment, affine-color aggregation, fourth-edge fibre, or prefix replication remains inside the upper bound.

## 8. Falsifiable successor

Return to the A03 Mellin decomposition **before** positive Cartesian amplification.

For each physical character (chi), form the row-normalized same-(t_0) covariance with its true B09 quotient phase retained. Repeat the checkpoint-12 Cauchy/wedge amplification in the Hilbert space
[
ell^2(widehat{mathbf F_p^	imes})
]
rather than after absolute values.

The precise target is an inequality of the form
[
oxed{
rac1{p-1}sum_chi
|M_chi|_{HS}^2
gtrsim
M^{-o(1)}
rac{mathcal S^4}{n^{O(1)}}
}
	ag{13}
]
with the same lower-bound exponent as the existing positive common-boundary chain, where (mathcal S) is the original row-normalized endpoint-disjoint excess on the selected hard level.

If (13) holds, combine it immediately with (9). If it fails, the failure identifies the exact character-cancellation step where positive amplification is genuinely stronger.

## 9. Verdict

**PROVED:**
- the one physical B09 character can be retained directly inside the exact two-port (XDY) Hilbert–Schmidt object;
- checkpoint 33 gives
  [
  (p-1)^{-1}sum_chi|M_chi|_{HS}^2
  le M^{o(1)}etamu^3;
  ]
- no separate ((z,eta))-color aggregation is needed;
- no graph-root to chord-(S_4) realignment is needed;
- no prefix-copy factor is introduced.

**ONLY LIVE INTERFACE:** prove or refute the character-preserving lower-bound amplification (12)–(13).
