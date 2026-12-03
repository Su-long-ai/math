# C02 checkpoint 09 — the colored low-codegree branch is globally chargeable; only high-Q remains

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED interface reduction inside the legitimate C01/B09 first-prime transfer. Raw scalar eighth remains open.

Inputs:
- C01 support-refined B09/A01 joint operator;
- C04 anchor-absorption lemma;
- C04 B03-refined weighted codegree/\(C_4\) dichotomy;
- C02 checkpoint 06: the scalar endpoint level is a safe endpoint direct-sum coordinate;
- C02 checkpoint 08: one canonical B03 full label is the correct coarse projected state.

This checkpoint records that two bookkeeping losses which previously blocked the C04 route are both absent for the C02 scalar carrier:

1. the exact scalar four-sum level \(C\) is an endpoint label and is therefore free to retain;
2. the B03 physical anchor can be chosen from the already existing C01 outer endpoint and is therefore free to retain inside the Hilbert-valued one-anchor operator.

Consequently the **low-codegree** part of the fixed-anchor B03 refinement can be summed globally through the colored C01/B09 operator with no extra factor from either the number of scalar levels or the number of physical anchors.

The only nonlinear residual of this route is the genuine two-distinct-state rectangle mass \(Q\).

## 1. Keep the scalar endpoint level before applying the B09 norm

On the alternate A01/B09 pairing write the outer endpoint as
\[
\widehat{\mathbf U}
=
(\widehat U_0,\widehat U_1)
\]
and define
\[
C
=
T(\widehat U_0)+T(\widehat U_1).
\tag{1}
\]

For the C02 all-plus four-root endpoint, this is exactly its scalar four-sum level
\[
\boxed{C=w.}
\tag{2}
\]

Every physical four-root endpoint has exactly one value of \(C\). Thus the endpoint space decomposes orthogonally as
\[
\mathcal H_{\rm end}
=
\bigoplus_C \mathcal H_C.
\tag{3}
\]

This differs from the exact signed level \(t\), which is an edge label and cannot be direct-summed for free because the same endpoint can occur on many \(t\)-edges.

C01's support-restriction lemma permits the B09 partial monomial operator to be restricted to each physical \(C\)-slice before taking the norm. Hence adjoining \(C\) to the Hilbert coordinate creates no cardinality factor:
\[
\sum_C \|b^{(C)}\|_2^2
=
\|b\|_2^2.
\tag{4}
\]

## 2. The physical B03 anchor is already contained in the outer index

Fix a finite orientation convention and choose
\[
r_0=r_0(\widehat U_0)
\tag{5}
\]
to be one prescribed physical endpoint of the alternate outer pair.

Retain one coarse B03 full label
\[
\lambda=(k,m,U,V)
\tag{6}
\]
and the root \(r_0\).  At fixed \((p,t)\), the rooted B03 theorem gives
\[
\boxed{
\#\{\text{physical records with }(r_0,\lambda)\text{ fixed}\}
\le4.
}
\tag{7}
\]

The anchor \(r_0\) is not summed as a new external variable: it is a deterministic function of \(\widehat U_0\), already present in C01's outer square sum.

Therefore the C01 Hilbert-valued one-anchor estimate remains
\[
\boxed{
\sum_{p,\widehat{\mathbf U}}
\left\|
\sum_{V\in\mathcal V_p(\widehat U_0)}
b_{p,\widehat{\mathbf U},V}
\right\|_{\mathcal H'}^2
\ll
n^{1+o(1)}
\sum_r
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}} ,
}
\tag{8}
\]
where \(\mathcal H'\) now also direct-sums the scalar endpoint level \(C\), the physical anchor \(r_0\), the coarse B03 label, exact lifts/A02 codes, and all bounded B09 colors.

No factor \(\#C\) and no factor \(\#r_0\) appears.

## 3. Insert the fixed-anchor weighted codegree split globally

Inside one fixed legitimate
\[
(p,\widehat{\mathbf U},C,t,\text{bounded physical labels})
\]
slice, use the rooted B03 state
\[
\sigma=(r_0,k,m,U,V,\text{slot}).
\]
Its support size is at most
\[
\Delta=4.
\tag{9}
\]

With the original A01 row populations placed as square-root amplitudes,
\[
a_{\sigma v}
=
\frac{\widetilde a_{\sigma v}}{\sqrt{N_g}},
\qquad
0\le\widetilde a_{\sigma v}\le1,
\tag{10}
\]
the C04 weighted codegree lemma gives, for \(\Lambda\ge2\mu\),
\[
\boxed{
\sum_{v<v'}d(v,v')^2
\le
\frac{3\Lambda}{2}H+4Q.
}
\tag{11}
\]

The first term is linear in the same Hilbert mass \(H\).  By (8), summing that term over all physical anchors and all exact scalar endpoint levels incurs only the already present C01 factor
\[
n^{1+o(1)}.
\tag{12}
\]

In particular, there is no hidden extra \(n\) from anchors and no hidden factor from the number of bad scalar levels forced by C02 checkpoint 06.

The square-root amplitudes preserve the genuine cross term
\[
\frac1{N_gN_h}
\tag{13}
\]
when the codegree square is expanded.

## 4. Consequence: low-codegree is no longer a C02 frontier

Suppose the endpoint-disjoint C02 residual has already been transferred through the legitimate alternate first-prime/B09 decomposition, with its original row normalization intact.

On every rooted refined slice, either the codegree is below the threshold and is absorbed by the first term of (11), or its square mass contributes to
\[
Q
=
\sum_{v<v'}\sum_{\sigma<\tau}
a_{\sigma v}a_{\sigma v'}
a_{\tau v}a_{\tau v'}.
\tag{14}
\]

Because the low-codegree term is globally chargeable through (8), a fixed-power excess in this colored route cannot be attributed to:

- the number of scalar levels \(C\);
- the number of physical B03 anchors;
- bounded B09 phase/code slices;
- A02 code multiplicity;
- exact lift multiplicity;
- or low refined codegree.

It must enter the genuine **two-distinct-state rectangle mass**
\[
\boxed{Q.}
\tag{15}
\]

Thus the next C02/C04 object is nonlinear and explicit: two different rooted coarse B03 states simultaneously connect the same two projected vertices.

## 5. Compatibility with the single-label correction

C02 checkpoint 08 showed that one coarse B03 full label is valid because it does not determine the projected defect \(h\).  Two canonical full labels together recover \((j,j',q,q')\) and hence \(h\), so that two-label fine code may not be substituted as the shared C02 state.

Equation (14) respects this logic.  Each incidence state \(\sigma\) is still a **single** rooted coarse label.  The two states \(\sigma,\tau\) appear only after the codegree square is expanded and a genuine rectangle has already been identified.

Therefore the refined-\(C_4\) step does not erase the \(h\ne h'\) off-diagonal.

## 6. Live successor

The remaining high-value theorem is now sharply isolated:

> **Distinct-state rectangle theorem.** Bound the row-weighted endpoint-disjoint rectangle mass \(Q\) inside the legitimate C01/B09 first-prime decomposition, or reduce a supercritical \(Q\) to an A05 theta/even-cycle family with a bounded-degree B01/B03 invariant.

The existing constant-fibre results imply that a large \(Q\) must spread over many A02 exact transition codes and many distinct B03 state pairs.  The next saving must therefore occur **before absolute values**, through one of:
- B01 cofactor-phase spread;
- exact first-lift \(U\) Fourier orthogonality;
- A01 prime-color/chirp structure;
- A05 synchronized theta/even-cycle compatibility.

No scalar-eighth closure is claimed.
