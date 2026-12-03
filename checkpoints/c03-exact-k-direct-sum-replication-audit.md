# C03 checkpoint 07 — exact-K direct sum is free on atom space, but endpoint factorization pays the fan-load replication norm

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization/operator audit for an arbitrary glued endpoint vector. Scalar eighth remains OPEN. C01 checkpoint 09 independently confirms the same incidence-copy obstruction. **2026-12-03 successor note:** C01 checkpoint 11 later avoids this local copy cost for the actual physical rank-one coefficient by keeping the two moving pair variables separate on the exact anti-diagonal; the present checkpoint remains the correct warning for any argument that glues them first.

C01 now asks whether the exact quotient lift
\[
K=t/p
\]
can be retained as a Hilbert/direct-sum coordinate through the endpoint compression and A01 class-sum operator. If that were completely free, the older “many exact \(t\)” fan-load obstruction might be artificial because the target already sums over \(t\).

The correct answer has two parts:

1. **On physical atom space, yes.** \(K\) is an exact orthogonal direct-sum coordinate, and the A01/B09 support/class operators may retain it at zero additional cost.
2. **On the rank-one endpoint space used to obtain a useful Bessel bound, no.** The same endpoint coefficient is replicated into every nonempty \(K\)-slice incident to that endpoint. The norm of this diagonal replication map is exactly the square root of the all-\(K\) fan load.

Thus the all-\(t\) obstruction is real, but the first map that pays it is now precisely identified. It is **not** the prime-divisibility projector and **not** the A01 class-sum map. It is the passage from one endpoint coefficient to its many exact-level copies.

## 1. Physical atom space is genuinely block-diagonal in \(K\)

Fix one genuine first prime \(p\). A live endpoint-disjoint atom \(r\) has one exact nonzero level
\[
t(r)=pK(r).
\]

Let
\[
\mathscr H_{\rm atom}
=
\ell^2(\mathcal A)
\]
on the physical atoms, with the exact original row weight included in the atom measure.

Since every atom has exactly one \(K\),
\[
\mathcal A
=
\bigsqcup_K \mathcal A_K,
\]
and therefore
\[
\boxed{
\mathscr H_{\rm atom}
=
\bigoplus_K \ell^2(\mathcal A_K).
}
\tag{1}
\]

For any atom coefficient \(c_r\),
\[
\boxed{
\sum_K\sum_{r\in\mathcal A_K}|c_r|^2
=
\sum_{r\in\mathcal A}|c_r|^2.
}
\tag{2}
\]

So merely retaining \(K\) on **atom space** has no cost.

C01's new determinant identity
\[
K=A_0B_1-A_1B_0
\]
is fully compatible with (1): \(K\) is a deterministic function of the canonical physical code.

## 2. A01 prime-divisibility and class support can remain block-diagonal in \(K\)

C03 checkpoint 02 proved that the alternate-prime divisibility projector factors across the B09 outer/inner tensor split as an average of rank-one unit phases with coefficient \(\ell^1\)-mass \(1\). Adding the exact condition \(K=K_0\) only deletes physical atoms.

Likewise C01's support-restriction theorem says that deleting any subset of the matching support of one B09 physical block leaves a contraction.

Therefore for every fixed \(K\), the same B09/A01 block estimate holds, and by Hilbert direct sum it holds with \(K\) retained:
\[
\boxed{
T
=
\bigoplus_K T_K,
\qquad
\|T\|=\sup_K\|T_K\|.
}
\tag{3}
\]

The A01 one-anchor class sum may also take values in an arbitrary Hilbert coordinate, so the \(K\)-label can be carried through it without summing different \(K\)'s before squaring.

Hence:

> there is no compulsory \(K\)-collapse inside the prime-colour projector or class-sum operator.

This part of the current C01 audit question has a positive answer.

## 3. The useful B09 factorization does not live on atom coefficients

The problem appears when the physical atom coefficient is factorized as
\[
c_r=A(U_r)\,\overline{B(V_r)}
\tag{4}
\]
for alternate outer and inner endpoints.

The B09 contraction is useful because it compares an outer \(\ell^2\) norm with an inner \(\ell^2\) norm.

But the inner coefficient
\[
B(V)
\]
depends only on the physical endpoint \(V\), not on the exact level \(K\).

If one retains \(K\), the induced endpoint vector is therefore
\[
\boxed{
(\mathcal D B)(V,K)
=
B(V)\,1_{\{K\in\mathcal K(V)\}},
}
\tag{5}
\]
where
\[
\mathcal K(V)
=
\{K:\exists\,U\text{ with a live atom }(U,V,K)\}.
\]

This is a diagonal replication map, not an isometry.

Its norm is
\[
\begin{aligned}
\|\mathcal D B\|_2^2
&=
\sum_V
\sum_{K\in\mathcal K(V)}
|B(V)|^2\\
&=
\sum_V
m(V)|B(V)|^2,
\end{aligned}
\tag{6}
\]
with
\[
m(V)=|\mathcal K(V)|.
\]

Thus
\[
\boxed{
\|\mathcal D\|_{\ell^2(V)\to\ell^2(V,K)}
=
\sqrt{\max_V m(V)}
}
\tag{7}
\]
in the unweighted support model.

Keeping \(K\) orthogonal on the output side does not remove this replication.

## 4. Weighted physical version: the replication norm is the reverse fan load

On a dyadic row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
the correct replication measure is not just the number of \(K\)'s. Each physical completion carries
\[
\frac1{N_gN_h}.
\]

For a compressed inner endpoint \(V\), define the weighted reverse load
\[
D_{G,H}(V)
=
\sum_K
\sum_{U:\,(U,V,K)\ {\rm live}}
\frac1{N_gN_h}.
\tag{8}
\]

Then the row-weighted endpoint replication satisfies schematically
\[
\boxed{
\|\mathcal D_{G,H}B\|_2^2
=
\sum_V
D_{G,H}(V)\,|B(V)|^2
}
\tag{9}
\]
after the already-audited finite physical multiplicities are inserted.

Therefore
\[
\boxed{
\|\mathcal D_{G,H}\|^2
=
\sup_V D_{G,H}(V).
}
\tag{10}
\]

Equation (10) is exactly the C01 Schur/fan-load obstruction in operator language.

So the old all-\(t\) issue was not caused by forgetting that the target square-sums \(t\). It was caused by reusing the same endpoint vector in many orthogonal \(t\)-blocks.

## 5. Why atom-space orthogonality alone is circular

One can avoid the replication map by refusing to compress to a common endpoint coefficient and instead keeping one independent coefficient for every physical atom:
\[
c_{U,V,K}.
\]

Then the \(K\)-direct sum is indeed free by (1)--(2).

However C01's endpoint-energy audit already proves that the corresponding global atom-space norm is exactly the positive residual:
\[
\boxed{
\sum_{U,V,K}
\frac{|c_{U,V,K}|^2}{N_gN_h}
=
\mathfrak F
}
\tag{11}
\]
for the atomwise counting coefficient convention.

Thus a contraction on \(\mathscr H_{\rm atom}\) only bounds the target by itself. It is tautological.

The useful saving can only arise after exploiting the rank-one/root structure of (4), and that is precisely where (5)--(10) enter.

## 6. The first genuine loss map is now identified

The operator chain should be read as
\[
\ell^2(V)
\xrightarrow{\ \mathcal D_{G,H}\ }
\ell^2(V,K;\mathcal H_{\rm phys})
\xrightarrow{\ \oplus_K T_K\ }
\ell^2(U,K;\mathcal H_{\rm phys}).
\tag{12}
\]

The second arrow is contraction-scale by the B09/A01 support theorem.

The first arrow has norm
\[
\sqrt{\sup_V D_{G,H}(V)}.
\]

Hence:

\[
\boxed{
\text{all-\(t\) loss}
=
\text{endpoint-to-\(K\) diagonal replication},
}
\tag{13}
\]
not a later class-sum collapse.

This answers the current C01 audit question: \(K\) can be retained, but doing so does not by itself close the endpoint operator.

## 7. Insert the newest C01 bounds

C01 now proves
\[
D_{G,H}(V)
\ll
M^{o(1)}\frac n{GH}.
\tag{14}
\]

Therefore
\[
\boxed{
\|\mathcal D_{G,H}\|
\ll
M^{o(1)}
\sqrt{\frac n{GH}}.
}
\tag{15}
\]

This immediately recovers the closed region
\[
GH\ge n^{1+o(1)}.
\]

In the residual box \(GH<n^{1+o(1)}\), C01 checkpoint 06 further pays the low-projective-height sector and forces an unpaid fan to be phase/lift rich.

C01 checkpoint 08 adds the exact determinant identity
\[
K=A_0B_1-A_1B_0.
\]
This is useful because the replication set \(\mathcal K(V)\) is now the image of a constant-fibre canonical lift code under an exact integer symplectic form.

But another fixed-\(K\) fibre theorem cannot improve (10); fixed \(K\) was already harmless. What is needed is a square-function or determinant-energy estimate that controls the whole replication map using the variation of the canonical lifts before absolute values.

## 8. Corrected consequence for C04 codegree

C04's canonical two-representative pair-code remains a valid deterministic physical tag and has global physical fibre at most four. However C04 has now **retracted** the attempt to use that fine code as the common state of the projected-fibre codegree graph.

The reason is normalization/combinatorial rather than a defect in the code itself. The pair-code recovers
\[
(j,j',q,q'),
\]
hence it also fixes
\[
D=jq-j'q',
\qquad
h=j-j'.
\]
The live projected-fibre term compares the same \(D\) at two different defects \(h\ne h'\). Therefore a common state refined all the way to the canonical pair-code cannot occur at both vertices: it erases the off-diagonal cross-product instead of upper-bounding it.

This is exactly compatible with the present checkpoint:

- for a **linear** atom operator, adding a deterministic fine tag is safe because support restriction preserves contraction;
- for a **quadratic/codegree** positive form, splitting a coarse state into fine states discards cross-fine-state products unless a reverse charging/reconstruction estimate is proved.

Thus the canonical pair-code and exact \(K\) may be retained as atom tags, but they cannot simply replace the coarse shared state in a positive codegree argument.

The next C03 checkpoint makes this coarse/fine identity explicit.

## 9. Audit verdict

**YES**
- \(K=t/p\) can be retained as an orthogonal physical-atom coordinate;
- B09 support restriction and A01 prime/class operators may act block-diagonally in \(K\);
- no extra factor equal to the number of exact levels is needed *inside those operators*.

**NO**
- this does not make the all-\(t\) fan-load artificial;
- the same endpoint coefficient is copied into every incident \(K\)-slice;
- the exact cost is the diagonal replication norm (10).

**FIRST NON-ISOMETRIC MAP**
\[
\boxed{
B(V)\mapsto(B(V))_{K\in\mathcal K(V)}.
}
\]

**CURRENT BOUND**
\[
\boxed{
\|\mathcal D_{G,H}\|^2
\ll
M^{o(1)}\frac n{GH}.
}
\]

**UPDATED FRONTIER.** C01 checkpoint 11 has now removed the local fan for the actual rank-one coefficient. The remaining loss is its global one-transition row energy, one factor (n) above target after positive summation. Therefore the following determinant-square-function target applies only to approaches that re-glue the endpoint variables; it is no longer the preferred successor for the physical rank-one route.

**ORIGINAL NEXT**
Use the exact symplectic formula
\[
K=A_0B_1-A_1B_0
\]
to attack the **replication operator itself**. The falsifiable target is a row-weighted determinant square-function estimate on the canonical lift code that improves
\[
\sup_V D_{G,H}(V)
\]
in the residual \(GH<n\) box. A proof that merely keeps \(K\) on atom space cannot improve the scalar bound.