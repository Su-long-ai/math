# C03 checkpoint 77 — genuine multilevel shared-character S4 does not directly act on the critical two-edge path carrier

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED operator-placement scope correction. Scalar eighth remains OPEN at genuine path-label collision.

C02 now supplies two strong ingredients:

1. critical saturation gives a huge weighted family of genuine root-private
   multi-level B04 length-two paths;
2. the genuine multilevel shared-character / weighted-voltage matrix has
   target-scale character-averaged \(S_4\):
   \[
   \frac1{p(p-1)}
   \sum_{\chi,\xi}
   \|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
   \ll
   n^{-2+o(1)}\mu^2.
   \]

They are not yet the same operator.

The critical path obtained from one outer-disjoint covariance wedge has two
native B04 edges
\[
e_1=(c_1,d_1),
\qquad
e_2=(c_2,d_2),
\]
with a common physical graph root but generally
\[
c_1\ne c_2,
\qquad
d_1\ne d_2.
\]

By contrast, the \(S_4\) theorem expands a source-target **rectangle**
\[
\boxed{
(c_1,d_1),\quad
(c_1,d_2),\quad
(c_2,d_1),\quad
(c_2,d_2)
}
\tag{1}
\]
and its orthogonality imposes equality of the relative voltage and quotient
phase across the two target chords.

The critical path carrier supplies only the diagonal pair
\[
(c_1,d_1),\quad(c_2,d_2).
\]

The two cross edges
\[
(c_1,d_2),\quad(c_2,d_1)
\]
are not automatically atoms of the original covariance/path operator with
the required coefficients.

Therefore the target-scale rectangle theorem cannot be inserted into the
critical path lower merely because both use the same B04 edge formulas.

## 1. Exact chord dictionary for the role-switched path

In C02 checkpoint 22 one crossed edge is written in native B04 order as
\[
(D,C,A,B)=(x,u,v,y).
\]

The source-target chord notation used by the genuine voltage theorem is
\[
c=(A,B)=(v,y),
\qquad
d=(C,D)=(u,x).
\tag{2}
\]

For the two arms of one role-switched wedge:
\[
e_s=(x,u_*,v_*,y_1),
\qquad
e_u=(x,z_*,w_*,y_2),
\]
hence
\[
c_1=(v_*,y_1),
\qquad
d_1=(u_*,x),
\]
\[
c_2=(w_*,y_2),
\qquad
d_2=(z_*,x).
\tag{3}
\]

The graph path condition is the shared root
\[
x\in d_1\cap d_2.
\]

It is not equality
\[
d_1=d_2.
\]

## 2. What the genuine fourth trace actually compares

For fixed source chords \(c_1,c_2\), theorem 45 defines
\[
\mathcal W_{12}(d)
=
\mathcal W(c_1,d)-\mathcal W(c_2,d),
\]
and the physical quotient holonomy
\[
\mathcal F_{c_1,c_2}(d).
\]

A fourth-trace collision chooses two target chords \(d_1,d_2\) and requires
\[
\mathcal W_{12}(d_1)
=
\mathcal W_{12}(d_2),
\tag{4}
\]
\[
\mathcal F_{c_1,c_2}(d_1)
=
\mathcal F_{c_1,c_2}(d_2).
\tag{5}
\]

Expanding (4) uses all four edge values
\[
\mathcal W(c_1,d_1),\
\mathcal W(c_2,d_1),\
\mathcal W(c_1,d_2),\
\mathcal W(c_2,d_2).
\tag{6}
\]

The critical path label, on the other hand, contains only
\[
-\mathcal W(c_1,d_1)
+
\mathcal W(c_2,d_2)
\tag{7}
\]
with the orientation signs of the length-two path.

Equations (4) and (7) are different physical constraints.

## 3. The missing cross edges cannot be synthesized for free

Algebraically one can form the four-root B04 expressions corresponding to
\[
(c_1,d_2),\qquad(c_2,d_1).
\]

That does not imply those cross edges belong to the original retained
operator support with nonzero physical coefficients.

The scalar lower came from actual covariance wedges and the deterministic
role-switch
\[
(s,q,u)\mapsto(e_s,e_u).
\]

It supplies coefficients only on the selected two edges.

Adding the cross edges would replace the true path support by its Cartesian
completion.  This is exactly the kind of support enlargement that previous
C03/C08 audits prohibit when a signed trace theorem is being used.

Thus:
\[
\boxed{
\text{algebraically valid B04 edge}
\ne
\text{available scalar operator atom}.
}
\tag{8}
\]

## 4. Why the path mass still matters

C02's critical transfer proves a large true weighted path mass
\[
\mathcal P_{\rm good}
\ge
\frac{n^{6-2\varepsilon-o(1)}}{G^2H^2}.
\tag{9}
\]

Every path carries genuine physical labels:

- its two exact crossed levels;
- its multilevel all-unity voltage
  \[
  \mathcal V_{\rm path}
  =
  -t_1\frac{r_1}{h_1}
  +
  t_2\frac{r_2}{h_2};
  \]
- its two B09 quotient-phase data;
- exact turn / B03 code;
- original row provenance.

These are real path labels.

The next theorem must control collisions of **these path labels directly**,
rather than complete the support to a source-target rectangle.

## 5. Correct safe use of theorem 45

The genuine shared-character \(S_4\) theorem remains valid and valuable in
either of two situations:

1. a later proof step genuinely produces the full source-target rectangle
   (1) with the four physical coefficients retained;
2. a path-to-rectangle intertwiner is proved whose analysis/synthesis norm
   is \(M^{o(1)}\) with the original weights.

Neither statement is currently available for the critical path carrier.

Therefore theorem 45 should remain on the existing zero-voltage/ladder
branch where its matrix support is genuinely present.

## 6. Exact path-label successor

For the critical root-private path family, define the exact physical
two-edge state
\[
\Lambda(\pi)
=
\left(
t_1,t_2,\,
\mathcal V_{\rm path},\,
\nu_{\rm path},\,
\text{turn code}
\right),
\tag{10}
\]
where \(\nu_{\rm path}\) is the genuine multiplicative relative B09 label
for the two selected path edges.

The highest-value next theorem is:
\[
\boxed{
\text{one prescribed }\Lambda
\Longrightarrow
M^{o(1)}
\text{ physical root-private paths}
}
\tag{11}
\]
or, failing pointwise fibre,
a weighted collision estimate at the path level.

C01/C03 full-correspondence and level-free unit-germ rigidity already give
very strong refinements of (10).  The remaining task is to connect those
exact full-series states to the **existing** physical pair
\[
(\mathcal V_{\rm path},\nu_{\rm path})
\]
without treating the full-series color as a new frequency.

## 7. Verdict

**PROVED:** theorem 45 and the critical path lower are not yet directly
composable.

**FORBIDDEN shortcut:** add the two missing cross edges and invoke the
rectangle fourth trace.

**LIVE target:** direct collision/energy of the genuine two-edge path label.
