# A04: p-adic valuation tournament for three cube-free prime-cube rows

Status: **PROVED (exact local lemma).**

This is a local refinement of the cube-free-slope split in
`a04-cube-free-slope-affine-target.md`.

## 1. Exact valuation formula

On a fixed rich outer triple, write
[
X_i=T_i-S=d_i p_i r_i^3,qquad d_i=arepsilon_i c_i,
]
where each (c_i) is cube-free and (p_iasymp n^2) is a genuine first
prime.  Fix a prime (ell) dividing (c_0c_1c_2).  Since
(c_ile n^{6sigma+o(1)}) and (r_i<p_iasymp n^2), we have
(ell<p_i) for large (n), so (ell
mid p_i).

Put
[
e_i=v_ell(c_i)in{0,1,2},qquad
a_i=v_ell(r_i),qquad
w_i=e_i+3a_i.
]
Then
[
v_ell(X_i)=w_i,qquad w_iequiv e_ipmod3.
	ag{1}
]

For the fixed outer score differences
[
D_{ij}=T_i-T_j=X_i-X_j,
]
if (e_i
e e_j), then (w_i
e w_j), so there is no cancellation in the
(ell)-adic leading term:
[
oxed{
v_ell(D_{ij})=min(w_i,w_j)
qquad(e_i
e e_j).
}
	ag{2}
]
If (e_i=e_j), the only general conclusion is
[
v_ell(D_{ij})gemin(w_i,w_j),
]
with equality unless the leading units cancel.

## 2. Three distinct coefficient valuations force a rigid triangle

Suppose
[
{e_0,e_1,e_2}={0,1,2}.
]
Then (w_0,w_1,w_2) are pairwise distinct.  Let (m) be the unique index
with the smallest (w_m).  Applying (2) to all three pairs gives
[
oxed{
v_ell(D_{m i})=v_ell(D_{m j})=w_m
<
v_ell(D_{ij}),
}
	ag{3}
]
where ({i,j,m}={0,1,2}).

Thus the three fixed outer differences must have a valuation pattern in
which:
- exactly two edges attain the minimum;
- those two edges meet at one common vertex (m);
- the opposite edge has strictly larger valuation.

The common minimum also determines the corresponding quotient-core
valuation exactly:
[
oxed{
v_ell(r_m)=rac{min_{i<j}v_ell(D_{ij})-e_m}{3}.
}
	ag{4}
]
If the right side is not a nonnegative integer, the coefficient pattern
is impossible on this outer triple.

This gives a cheap exact rejection test for a substantial part of the
unequal-cube-free branch.  It uses the **same** fixed prime (ell) in all
three row equations; treating the three rows independently would miss the
triangle condition.

## 3. Two equal coefficient valuations

If, for example, (e_0=e_1
e e_2), then the edges (02) and (12) are
non-cancelling:
[
v_ell(D_{02})=min(w_0,w_2),qquad
v_ell(D_{12})=min(w_1,w_2).
]
The remaining edge (01) may have extra cancellation.

Consequently:
- if (v_ell(D_{02})
e v_ell(D_{12})), the smaller of (w_0,w_1)
  is identified and its (r_i)-valuation is fixed;
- if the two valuations agree, either (w_2) is below both, or the two
  equal-coefficient rows are both above it; the (01) valuation then
  separates the tie/cancellation subcases.

The same statement holds after permuting the indices.

## 4. Why this is useful

The outer score differences (D_{01},D_{02},D_{12}) are fixed before the
inner pair (V) is chosen.  Hence the valuation pattern in (3) is a
property of the outer triple, not a choice that can vary from one common
neighbour to another.

For a prime (ell) at which the three cube-free coefficient exponents
are (0,1,2), a rich fan can exist only if the outer score-difference
triangle has the prescribed strict valuation pattern.  Once it does, one
of the three quotient cores has a fixed (ell)-adic valuation.

This supplies a new outer-triple filter and a local invariant for the
unequal-cube-free branch.  It does **not** by itself give a power saving:
a single small (ell) only imposes a constant-density condition.  The
next step is to combine the valuation patterns over the prime support of
(c_0c_1c_2), and either:
1. accumulate a large modulus on one fixed outer difference, or
2. reduce to the pairwise-coprime coefficient pattern, where the
   non-cube slopes must be attacked by a different incidence argument.

The equal-coefficient (pm1)-slope branch is untouched by this lemma and
remains a separate shifted/reflected prime-cube problem.
