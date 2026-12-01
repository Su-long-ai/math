# A09 — trace-function family audit at the exact zero-mode boundary

Status: **PROVED structural no-go / residual narrowing.**  This note audits the current trace-function candidate family against the exact A01/A02 endpoint.  It is not a literature summary: it proves that every theorem which sees only the reduction modulo the genuine first prime is blind to the remaining exact carry variable, and identifies the smallest external theorem that could still attach.

Work at one good genuine first prime (p).  Let the cleaned physical chord family be
[
mathcal C_p={c=(x,y)},
qquad
omega(c)=P(x)-P(y)inmathbf Z,
]
and let
[
g(c)=omega(c)mod p,qquad
mathcal R_G={c:g(c)=G},qquad N_G=|mathcal R_G|.
]
For a nonzero exact carry (t),
[
C_G(t)
=
#{(c,c')inmathcal R_G^2:omega(c)-omega(c')=t}.
]
A01 has reduced the normalized endpoint to
[
W_p(t)=rac1{n^2}sum_Grac{C_G(t)}{N_G}
]
and the target
[
sum_{t
e0}W_p(t)^2ll n^{-1+o(1)}.
	ag{1}
]

## 1. Finite-field row data loses the hard variable identically

If (c,c'inmathcal R_G), then
[
omega(c)-omega(c')equiv0pmod p.
]
Hence
[
oxed{C_G(t)
e0Longrightarrow pmid t.}
	ag{2}
]
Write
[
t=p,k.
]
The live information in (1) is therefore the **integer lift**
[
k=rac{omega(c)-omega(c')}{p},
	ag{3}
]
not any residue class in (mathbf F_p).

In particular, after reducing the chord scores modulo (p), every exact switching frequency occurring inside a row is the same frequency (0).  This is exactly A02's auxiliary (eta=0) obstruction in another coordinate system.

Consequently:

> any black-box estimate whose kernel and hypotheses depend only on the (mathbf F_p)-points of a score row cannot distinguish the different exact carries (pk) which make up (1).

This is an information-theoretic obstruction, not a conductor loss.

## 2. Exact Fourier expansion and where the quotient lift enters

For arbitrary physical coefficients (a_c), put
[
S_G(	heta)
=
sum_{cinmathcal R_G}a_c e(	hetaomega(c)).
]
The row constraint has the exact finite Fourier expansion
[
S_G(	heta)
=
rac1psum_{umod p}e_p(-uG)
sum_{cinmathcal C_p}
a_c e(	hetaomega(c))e_p(uomega(c)).
	ag{4}
]
Thus the modular row family can indeed be completed in the row parameter (G).

But if (omega(c)=G+pk(c)) on (mathcal R_G), then
[
S_G(	heta)
=
e(	heta G)
sum_{cinmathcal R_G}a_c e(p	heta k(c)).
	ag{5}
]
The common finite-field phase (e(	heta G)) disappears from (|S_G|^2).  All variance is carried by the lifted integers (k(c)).

The genuine projection is
[
R_p(	heta)
=
rac1{n^2}sum_Grac{|S_G(	heta)|^2}{N_G}.
	ag{6}
]
The reciprocal (1/N_G) is the exact orthogonal-projection normalization; it cannot be replaced by independent row coefficients without changing the problem.

Equations (5)--(6) show that the final theorem has to be simultaneously

1. finite-field in the row parameter (G);
2. Archimedean/exact in the lift (k(c));
3. common-coefficient across the rows;
4. compatible with the reciprocal (1/N_G) normalization.

A purely (mathbf F_p) trace-function theorem misses item 2.

## 3. Audit of the current external trace-function candidates

### Fouvry--Kowalski--Michel--Sawin, bilinear forms with trace functions

Their current bilinear theorem treats a **fixed** bounded-conductor trace function (K) in sums of the form
[
sum_{m,n}alpha_meta_n K(m^b n^c),
]
with arbitrary coefficient sequences in the stated Type-II ranges.

This is strong enough to tolerate sparse coefficient supports, so sparsity of the physical root set is not the obstruction.

The mismatch is structural:

- our row parameter (G) changes the algebraic row itself;
- the hard variable is the integer lift (k) in (3), invisible modulo (p);
- the physical normalization couples the same chord vector to all rows through (1/N_G);
- no fixed kernel (K(m^bn^c)) represents (6).

Therefore this theorem cannot be inserted at the current endpoint without first proving a new hybrid family reduction.

### Xi, bilinear forms over arbitrary sets

The arbitrary-set refinement removes density/interval hypotheses for the two scalar coefficient supports, but still acts on one fixed trace kernel.  It does not restore the missing exact lift (k) and therefore has the same zero-frequency obstruction.

### Perret-Gentil, large sieve for trace functions

The large sieve is a Frobenius/compatible-system sieve over finite-field trace data.  It can separate algebraically nonisomorphic finite-field trace functions, but it also sees only the mod-(p) row geometry.  Equation (2) collapses every hard carry to the same modular frequency before that sieve is applied.

### Full algebraic spectral-graph theorems

A complete degree-bounded algebraic connection set may have square-root Fourier spectrum.  Our physical row (mathcal R_G), however, is an arbitrary selected subset of that connection set.  Deleting connection elements is **not** an operator compression and can destroy the complete-sum cancellation.  The hereditary statement that survives arbitrary deletion is precisely the mutual-Sidon fourth-moment theorem already proved on main:
[
sum_d r_{G,H}(d)^2ll N_GN_H.
]
So a full-curve spectral theorem does not improve the live endpoint either.

## 4. Main's mutual-Sidon theorem verifies geometry but cannot recover the lift

Main now proves for every pair of nonzero score rows
[
D_H=D_G+dLongrightarrow d=0, H=pm G
]
and the hereditary energy bound
[
sum_d r_{G,H}(d)^2ll N_GN_H.
	ag{7}
]
This is exactly the kind of nontranslation hypothesis required by many trace-family arguments.

However (7) concerns derivative-potential displacements in (mathbf F_p^2), whereas (1) is an exact integer carry covariance.  Since (2) identifies all those exact carries modulo (p), no amount of further finite-field nonisomorphism alone can separate them.

This explains why the current pairwise positive energies are already optimal while the point evaluation remains open.

## 5. Exact smallest viable external interface

The medium/small rows are the only surviving sector:
[
2le N_G<n^{1-o(1)}.
	ag{8}
]
A theorem at the exact needed scale is the hybrid family variance
[
oxed{
int_{mathbb T}
left|
sum_{G {m in} (8)}
rac{|S_G(	heta)|^2-N_G}{N_G}
ight|^2d	heta
ll n^{3+o(1)}.
}
	ag{9}
]
After the global (n^{-4}) normalization, (9) is precisely (n^{-1+o(1)}).

Equivalently, in exact carry form it is
[
oxed{
sum_{t
e0}
left|
sum_{G {m in} (8)}
rac{C_G(t)}{N_G}
ight|^2
ll n^{3+o(1)}.
}
	ag{10}
]

Unlike a generic reformulation, (9)--(10) specify the four indispensable hypotheses of any useful imported theorem:

- a family of algebraically distinct rows;
- one common physical coefficient vector;
- exact/Archimedean lift sensitivity;
- reciprocal row normalization.

Any external result missing one of these four features is rejected before exponent bookkeeping.

## 6. Consequence for the search program

The following candidate classes are now **closed as direct attachments**:

- fixed trace-function Type-II theorems;
- arbitrary-set fixed-trace bilinear theorems;
- pure finite-field trace-function large sieves;
- complete algebraic spectral-graph bounds.

The next external search is therefore restricted to **hybrid finite-field/Archimedean large sieves or family trace estimates with additive real twists**, and to results that preserve a common coefficient vector.

If no such theorem exists at the critical (pasymp n^2), A09 should stop importing finite-field black boxes and instead adapt the proof of a trace-family theorem directly to the lifted score-row family (5).
