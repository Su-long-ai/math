# C01 — support-refined B09 contraction and Hilbert-valued A01 color composition

**CLAIM: PROVED joint operator lemma.**  
**IMPACT:** this closes the operator-order obstruction isolated in B09 checkpoint 12. The B09 phase-line/Bessel operator does not have to commute with the alternate A01 first-prime projection: one may refine the physical support by the A01 color/anchor labels first, because every B09 color class remains a partial monomial unitary after arbitrary support restriction. The scalar eighth is **not yet claimed closed**; after this lemma the remaining C01 obstruction is a row-weighted fan-load / scalarization bound, not phase-slice multiplicity and not a projection-commutator problem.

Parent: Issue #22.  
Branch: `research/c01-global-endpoint-sum`.

---

## 1. Inputs already proved elsewhere

On the generic endpoint-disjoint eight-root covariance atom, B09 checkpoints 11–12 give:

1. the alternate A01 pairing
   [
   widehat U_0=(x,y'),quad widehat V_0=(y,x'),qquad
   widehat U_1=(u',v),quad widehat V_1=(v',u),
   ]
   with exact levels
   [
   T(widehat U_0)-T(widehat V_0)=pK,qquad
   T(widehat U_1)-T(widehat V_1)=-pK;
   ]
2. the exact anti-diagonal
   [
   T(widehat U_0)+T(widehat U_1)
   =
   T(widehat V_0)+T(widehat V_1);
   ]
3. the original first prime (p) is therefore a genuine A01 color on both alternate edges;
4. on every fixed B09 phase/code slice, after the bounded-fibre coloring, the crossed phase map is a partial monomial unitary, hence an (ell^2) contraction;
5. summing the ((delta,S)), graph-color, A02-code, and lift-sign slices costs only the already existing bounded representation multiplicity;
6. the original (1/(N_gN_h)) belongs to the physical atom and must be retained.

Checkpoint 12 correctly warns that one cannot first replace the B09 bilinear form by a positive endpoint energy and only afterwards substitute the A01 signed class-square estimate.

The next lemma shows that this warning can be avoided by refining the B09 operator **before** taking its norm.

---

## 2. Restriction lemma for the B09 partial permutation

Consider one of the B09 colored tensor blocks. Abstractly its phase kernel is a partial monomial unitary
[
U:H_{m in}	o H_{m out},
qquad
|U|_{2	o2}le1,
	ag{1}
]
whose nonzero matrix entries are unit-modulus phases and whose support is a matching between the input and output phase coordinates.

Let (E) be **any** subset of the physical records in that block. It may be defined using labels that are not part of the B09 phase coordinates, including

- the alternate A01 anchor (widehat U_0);
- the alternate inner pair (widehat V_0);
- the exact complementary pair score;
- the original first prime (p);
- the original rows (g,h);
- the exact lift (K);
- the A02 code values;
- any endpoint feature already retained by the generic cleanup.

Restrict the matrix of (U) to those matching edges corresponding to (E). The resulting matrix (U_E) is still a partial monomial matrix: deleting matching edges cannot create a repeated nonzero entry in a row or column. Therefore
[
oxed{|U_E|_{2	o2}le1.}
	ag{2}
]

This is the key point. No commutator estimate is required. The alternate A01 color projection may be inserted first as a support restriction.

The same statement holds for the tensor product block in B09 §8, for each of the finitely many A02/graph-color classes, and hence for their orthogonal direct sum. Cauchy–Schwarz across the bounded color classes gives the same no-loss constant already present in B09.

---

## 3. Refinement by the alternate A01 one-anchor labels

Fix the alternate outer four-root configuration
[
widehat{mathbf U}=(widehat U_0,widehat U_1)
]
and its exact score sum
[
C=T(widehat U_0)+T(widehat U_1).
]

For a first prime (p), define
[
mathcal V_p(widehat U_0)
=
{Vin A^2:
pmid T(widehat U_0)-T(V)
e0}.
	ag{3}
]
The A01 one-anchor divisor estimate gives
[
|mathcal V_p(widehat U_0)|
le n^{1+o(1)}.
	ag{4}
]

For each (Vinmathcal V_p(widehat U_0)), the anti-diagonal forces its partner into
[
T(V')=C-T(V),
	ag{5}
]
and the positive cubic two-sum fibre gives only (M^{o(1)}) physical choices for (V').

Now refine every B09 physical block by the labels
[
(p,widehat{mathbf U},V,V',g,h,K,	ext{A02 code},	ext{phase slice},	ext{B09 color}).
]
By (2), every such refinement is still a contraction.

Let (mathcal H) be the orthogonal direct sum of all residual B09 labels
[
(g,h,K,	ext{A02 code},delta,S,	ext{B09 color},V')
]
together with whatever finite orientation label is needed. For fixed
((p,widehat{mathbf U},V)), write
[
b_{p,widehat{mathbf U},V}inmathcal H
]
for the B09-transformed coefficient vector after this refinement.

Because the B09 blocks are contractions and the phase/code slices are orthogonal direct-sum coordinates before the final scalar pairing,
[
oxed{
sum_{p,widehat{mathbf U},V}
|b_{p,widehat{mathbf U},V}|_{mathcal H}^2
 ll 
sum_{	ext{physical atoms }r}
|c_r|^2,
}
	ag{6}
]
where (c_r) is the physical input coefficient under the same normalization convention. If the original row factor is split symmetrically, replace
[
|c_r|^2
quad	ext{by}quad
rac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
	ag{7}
]
No row population is replaced by a crossed-row population.

A physical nonzero exact level belongs to only (O_P(1)) admissible first-prime divisor classes in the fixed polynomial-size first-prime range, so duplicating an atom by its genuine first-prime labels changes (6) by only (n^{o(1)}).

---

## 4. Hilbert-valued one-anchor color inequality

The A01 one-anchor estimate is just Cauchy on each genuine prime class, so it remains valid for coefficients in **any** Hilbert space.

For fixed (widehat{mathbf U}),
[
egin{aligned}
sum_p
left|
sum_{Vinmathcal V_p(widehat U_0)}
b_{p,widehat{mathbf U},V}
ight|_{mathcal H}^2
&le
sum_p
|mathcal V_p(widehat U_0)|
sum_{Vinmathcal V_p(widehat U_0)}
|b_{p,widehat{mathbf U},V}|_{mathcal H}^2\
&le
n^{1+o(1)}
sum_{p,V}
|b_{p,widehat{mathbf U},V}|_{mathcal H}^2.
end{aligned}
	ag{8}
]
Direct-summing in (widehat{mathbf U}) and using (6),
[
oxed{
sum_{p,widehat{mathbf U}}
left|
sum_{Vinmathcal V_p(widehat U_0)}
b_{p,widehat{mathbf U},V}
ight|_{mathcal H}^2
 lln^{1+o(1)}
sum_r |c_r|^2.
}
	ag{9}
]
With symmetric row normalization,
[
oxed{
sum_{p,widehat{mathbf U}}
left|
sum_{Vinmathcal V_p(widehat U_0)}
b_{p,widehat{mathbf U},V}
ight|_{mathcal H}^2
 lln^{1+o(1)}
sum_r
rac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
}
	ag{10}
]

Equation (10) is the desired **joint B09–A01 operator bound**. The first-prime projection has been applied before the B09 norm is collapsed to a positive endpoint energy. The crossed B09 phases, exact lifts, A02 code values, and original row weights all remain coordinates or coefficients throughout.

---

## 5. Why checkpoint 12's operator-order gap is closed

Checkpoint 12 asked for either

1. a proof that the B09 switching operator is a contraction on the Hilbert space already decomposed by the alternate (p)-color projections; or
2. a subpower commutator bound.

Equations (2) and (10) prove alternative 1.

The reason is stronger than commutation: a B09 colored block is a matching operator. Any diagonal selection of its **physical edges** leaves a matching operator. Therefore the A01 color/anchor restriction can be imposed first even though it is defined in the alternate perfect matching of the same eight roots.

The alternate A01 re-pairing does not move roots between the two four-root tensor sides. On the B09/A02 side,
[
A=mathsf B(x,v)mathsf B(u',y'),
qquad
B=mathsf B(y,u)mathsf B(v',x'),
]
while on the alternate A01 side,
[
A=mathsf B(x,y')mathsf B(u',v),
qquad
B=mathsf B(y,x')mathsf B(v',u).
]
Each expression on a given side uses the **same four physical roots**; only their internal pairing changes. Hence the re-pairing is a coordinate permutation inside each tensor factor, not an entangling exchange of A-side and B-side roots.

---

## 6. Exponent ledger

The joint operator contributes exactly one nontrivial combinatorial factor:
[
n^{1+o(1)}
	ag{11}
]
in squared norm, coming from the one-anchor prime-class size (4).

It contributes **no** factor equal to

- the number of (delta)-levels;
- the number of (S)-values;
- the number of B09 graph colors;
- the number of A02 code values;
- the number of exact lifts (K);
- the number of first primes beyond the bounded divisor overlap;
- any crossed-row population.

Thus the old structural mismatch
[
	ext{positive Bessel endpoint energy}
quad	ext{vs.}quad
	ext{signed A01 class-square}
]
is not a genuine extra exponent loss once the physical support is refined in the correct order.

---

## 7. Remaining obstruction after the joint lemma

The scalar theorem is not declared closed here because one final normalization/scalarization issue remains:

> identify the exact physical coefficient (c_r) in (10) inside the original A01 covariance expansion and prove that its row-weighted (ell^2) mass has the target global size under one consistent normalization convention.

Equivalently, after the joint operator lemma the first live C01 quantity is
[
oxed{
mathfrak F_{m row}
:=
sum_r
rac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
}
	ag{12}
]
The required exponent for (mathfrak F_{m row}) depends on whether one uses

- unnormalised roots (u_x) and keeps the explicit outer (n^{-4}), or
- (w_x=u_x/sqrt n), in which case that (n^{-4}) is already absorbed.

Checkpoint 12 correctly forbids mixing the two conventions.

The next C01 step is therefore **not** another phase-slice count and not a commutator estimate. It is an exact row-weighted coefficient ledger proving the target bound for (12), or isolating the smallest remaining fan-load multiplicity if (12) is still too large.

A05's row-normalized shared-root and bounded-endpoint-feature lemmas already remove the repeated-root / endpoint-alias sectors at (n^{-1+o(1)}), so (12) only needs to be audited on the fully endpoint-disjoint, modularly separated generic sector.

---

## 8. Obstructions and negative controls retained

This proof does **not** assert any of the false stronger statements already ruled out:

- every projected fibre is sublinear;
- fixed direction or fixed lift is small;
- the positive B09 endpoint energy is itself bounded by the A01 class-square;
- one may count (n^{-4}) both explicitly and through (ell^2)-normalised roots;
- crossed B09 row populations may replace the original (N_g,N_h);
- B09's crossed nonzero levels are divisible by the original first prime.

The proof only uses support stability of partial monomial unitaries and the genuine alternate-pairing A01 prime classes.

---

## 9. NEXT

1. Reconstruct (c_r) from the exact A01 covariance coefficient with one normalization convention.
2. Compute (mathfrak F_{m row}) in (12) with the original (1/(N_gN_h)).
3. If the trivial endpoint-disjoint count is too large, dyadically localize the row pair ((N_g,N_h)) and isolate the first exact fan-load multiplicity that prevents the target.
4. Attack that multiplicity using the existing A05 row-normalized endpoint-feature lemma first; only then invoke B01/B03 lift spread.

No global `STATUS.md` or `HANDOFF.md` edit is made from C01.
