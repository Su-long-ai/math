# C02 checkpoint 01 — effective-support tail reduction for projected scalar fibers

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED REDUCTION; scalar eighth remains open.

## 1. Exact projected-fiber notation

After the affine cubic normalization, write
\[
R(s,u)
=
\#\{(x_1,x_2,x_3,x_4)\in A^4:
\textstyle\sum_i x_i=s,\ \sum_i x_i^3=u\}.
\]
For the scalar projection \(w=u+\kappa s\), put
\[
q_w(s):=R(s,w-\kappa s),\qquad
F_w:=\sum_s q_w(s),\qquad
D_w:=\sum_s q_w(s)^2.
\]
Thus
\[
E_8^{\rm scalar}=\sum_wF_w^2,\qquad
D:=\sum_wD_w=\sum_{s,u}R(s,u)^2,
\]
and
\[
E_8^{\rm proj,off}
=
\sum_w(F_w^2-D_w).
\]

For every occupied scalar fiber define its effective transverse support
\[
m_{\rm eff}(w):=\frac{F_w^2}{D_w}.
\]
By Cauchy,
\[
1\le m_{\rm eff}(w)\le|\{s:q_w(s)>0\}|.
\]
Most importantly,
\[
\boxed{
E_8^{\rm proj,off}
=
\sum_w\bigl(m_{\rm eff}(w)-1\bigr)D_w.
}
\tag{1}
\]
This is an identity.

## 2. What Lai--Wu already pays

At the current critical scale \(M=n^{2+o(1)}\), the imported 2D cubic
restriction input gives
\[
D\ll n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750}.
\tag{2}
\]

Let \(K_0=n^\sigma\).  The contribution of fibers with
\(m_{\rm eff}(w)\le K_0\) is
\[
\sum_{m_{\rm eff}\le K_0}
(m_{\rm eff}-1)D_w
\le K_0D
\ll n^{5+o(1)}.
\tag{3}
\]
Hence all low-effective-support projected fibers are already at target
scale.  No pointwise sublinear fiber theorem is needed there.

## 3. Exact remaining tail lemma

For dyadic \(K\ge K_0\), define
\[
\mathcal W_K
=
\{w:K\le m_{\rm eff}(w)<2K\},
\qquad
D(K):=\sum_{w\in\mathcal W_K}D_w.
\]
Since \(s\) is a sum of four physical roots,
\[
m_{\rm eff}(w)\le O(M)=n^{2+o(1)},
\]
so there are only \(O(\log n)\) relevant bins.

From (1),
\[
E_8^{\rm proj,off}
\le
n^{5+o(1)}
+
2\sum_{K\ge K_0}^{\rm dyadic}K\,D(K).
\tag{4}
\]

Therefore the entire C02 target follows from
\[
\boxed{
D(K)\ll\frac{n^{5+o(1)}}K
\qquad
\text{for every dyadic }K\ge n^{1/23750}.
}
\tag{TAIL}
\]

This is strictly weaker than bounding every fiber individually.  It asks
only that the 2D diagonal mass carried by fibers with large transverse
effective support decays like \(K^{-1}\).

The known B08 linear matching controls are compatible with (TAIL): one
fiber may have \(m_{\rm eff}\asymp n\) and \(D_w\asymp n\), far below the
allowed aggregate budget \(n^5/K\asymp n^4\) at \(K\asymp n\).

## 4. Power-excess inverse consequence

Suppose for some fixed \(\delta>0\),
\[
E_8^{\rm proj,off}\ge n^{5+\delta}.
\]
After absorbing the \(O(\log n)\) dyadic count, (3)--(4) imply that some
dyadic \(K\) satisfies
\[
K D(K)\ge n^{5+\delta-o(1)}.
\tag{5}
\]
Since \(D(K)\le D\), (2) gives
\[
\boxed{
K\ge n^{\sigma+\delta-o(1)}.
}
\tag{6}
\]
Thus a fixed-power scalar excess forces a genuinely broad projected fiber;
it cannot come from effective support \(n^{\sigma+o(1)}\).

## 5. Uniform pointwise multiplicity of a 2D four-root label

There is also the elementary bound
\[
\boxed{
R(s,u)\ll_\varepsilon M^\varepsilon n.
}
\tag{7}
\]
Fix the fourth root \(d\in A\).  The remaining triple has prescribed
\[
S=s-d,\qquad V=u-d^3.
\]
For a positive triple \((a,b,c)\),
\[
S^3-V=3(a+b)(a+c)(b+c)>0.
\]
The right side has \(M^{o(1)}\) factor triples, and the three pair sums
recover \(a,b,c\).  Hence each \(d\) gives \(M^{o(1)}\) triples, proving
(7).

Consequently
\[
D_w\le M^{o(1)}nF_w.
\tag{8}
\]
This does not close (TAIL), but a bad fiber cannot hide its mass in one
giant 2D label.

## 6. Effective support means genuinely many transverse slices

Let \(S_0\) be any set of \(s\)-values carrying at least half of \(F_w\):
\[
\sum_{s\in S_0}q_w(s)\ge F_w/2.
\]
Cauchy gives
\[
F_w/2\le |S_0|^{1/2}D_w^{1/2},
\]
so
\[
\boxed{
|S_0|\ge m_{\rm eff}(w)/4.
}
\tag{9}
\]

Therefore a bad dyadic class from (5) cannot be explained by formal labels
of negligible weight.  Every half-mass core uses at least
\[
n^{1/23750+\delta-o(1)}
\]
distinct physical root-sum slices.

## 7. Equivalent signed-block form

After the usual two-pair regrouping, the same transverse coordinate is the
ordinary defect
\[
h=x_1+x_2-y_1-y_2
\]
at fixed scalar block score
\[
D=P_\kappa(x_1)+P_\kappa(x_2)
  -P_\kappa(y_1)-P_\kappa(y_2).
\]
Writing \(c_D(h)\) for the number of physical blocks in that cell,
\[
F_D=\sum_hc_D(h),\qquad
D_D=\sum_hc_D(h)^2,
\]
and (1) becomes
\[
E_8^{\rm proj,off}
=
\sum_D\left(F_D^2-D_D\right)
=
\sum_D\bigl(m_{\rm eff}(D)-1\bigr)D_D.
\]
This is the form used in checkpoint 02 for the resultant potential
difference \(J\).

## 8. Normalization / scope audit

This checkpoint is a direct raw projected-energy route.  It does **not**
identify \(E_8^{\rm proj,off}\) with A05's row-normalized covariance.

If (TAIL) is proved directly, it closes the scalar eighth upstream of the
A01/A05 row decomposition.  If A01/A05/B01/B03 structure is imported to
prove (TAIL), the original reciprocal row weights, exact first-prime
colors, exact lifts/A02 code multiplicities, finite pairing/orientation
multiplicity, and endpoint-disjoint restriction must be retained.  No such
transfer is claimed here.

## 9. Successor

Checkpoint 02 now proves that every fixed nonzero potential difference
\(J\) contributes only \(n^{4+o(1)}\).  Hence a power counterexample must
simultaneously have:

- effective transverse support at least
  \(n^{1/23750+\delta-o(1)}\) on a bad dyadic class; and
- at least \(n^{1+\delta-o(1)}\) distinct nonzero \(J\)-values globally.

The next target is the aggregate broad-\(J\) / broad-support regime, not a
pointwise fiber bound.
