# C01 checkpoint — affine-offset slices are constant-degree, but their synthesis is sharply non-orthogonal

**Status: PROVED fixed-slice theorem + sharp replication no-go. Scalar eighth remains OPEN at the signed cross-offset synthesis.**

The native four-state square has now been decomposed into affine
dual-hyperbola offsets
\[
(\lambda,\eta_C,\eta_A,\eta_B).
\]

This checkpoint records the strongest positive statement available at that
level and proves that it cannot be summed for free.

For one fixed
\[
\lambda\in\mathbf F_p^\times
\]
and one fixed affine offset
\[
\eta=(\eta_C,\eta_A,\eta_B),
\]
the physical relation
\[
C_q-C_{q'}=\eta_C,
\]
\[
A_q-\lambda A_{q'}=\eta_A,
\]
\[
B_q-\lambda^{-1}B_{q'}=\eta_B
\tag{1}
\]
has absolute degree at most \(36M^{o(1)}\) on both sides.

Hence, with the genuine state weights
\[
b_q=\frac1{n^2N_{g(q)}}\le n^{-2},
\]
the fixed-slice weighted operator satisfies
\[
\boxed{
\|K_{\lambda,\eta}\|_{2\to2}
\le
36M^{o(1)}n^{-2}.
}
\tag{2}
\]

This is stronger than the old homogeneous cross-delta target on one slice.

However the family
\[
\{K_{\lambda,\eta}\}_\eta
\]
cannot be direct-summed on the vertex Hilbert space.  Even degree-one
translation slices can sum to a norm-one all-ones operator.

Therefore another fixed-offset fibre theorem cannot close the native
variance.  The missing theorem must use an already-physical signed
coordinate before the \(\eta\)-copies are scalarized.

---

## 1. Fixed affine offset determines the complete target code

Let
\[
z(q)=(C_q,A_q,B_q).
\]

Fix \(q,\lambda,\eta\).  Equation (1) forces
\[
\boxed{
C_{q'}=C_q-\eta_C,
}
\tag{3}
\]
\[
\boxed{
A_{q'}=\lambda^{-1}(A_q-\eta_A),
}
\tag{4}
\]
\[
\boxed{
B_{q'}=\lambda(B_q-\eta_B).
}
\tag{5}
\]

Thus the entire three-code value \(z(q')\) is prescribed.

A01's three-code fibre theorem gives
\[
\boxed{
\#\{q':z(q')=z_0\}\le36M^{o(1)}.
}
\tag{6}
\]

Hence the forward degree of the relation (1) is at most
\(36M^{o(1)}\).

Solve (1) in the opposite direction:
\[
C_q=C_{q'}+\eta_C,
\]
\[
A_q=\eta_A+\lambda A_{q'},
\]
\[
B_q=\eta_B+\lambda^{-1}B_{q'}.
\]

The same theorem gives the reverse degree bound.

Therefore
\[
\boxed{
\deg_\pm\mathcal G_{\lambda,\eta}
\le36M^{o(1)}.
}
\tag{7}
\]

This is row-global: no original row, alternate score plane, exact row
difference, or physical root role is fixed.

---

## 2. Weighted fixed-slice operator

Let
\[
K_{\lambda,\eta}(q,q')
=
1_{\{(q,q')\in\mathcal G_{\lambda,\eta}\}}
u_{q,q'}
\sqrt{b_qb_{q'}},
\qquad
|u_{q,q'}|\le1.
\tag{8}
\]

Since
\[
b_q\le n^{-2},
\]
every entry has modulus at most
\[
n^{-2}.
\]

By (7),
\[
\sup_q\sum_{q'}|K_{\lambda,\eta}(q,q')|
\le
36M^{o(1)}n^{-2},
\]
and the same bound holds for column sums.

Schur gives (2).

Thus a **prescribed** affine dual-hyperbola offset is completely harmless.

---

## 3. Why eta-synthesis is not free

For fixed \(\lambda\), every ordered pair of code points
\[
(z,z')
\]
belongs to exactly one offset
\[
\eta=z-D_\lambda z',
\qquad
D_\lambda(C,A,B)=(C,\lambda A,\lambda^{-1}B).
\tag{9}
\]

This partitions **edges**, not vertices.

One physical state \(q\) can participate in many different offsets as the
partner \(q'\) varies.

Therefore the map
\[
f(q)
\longmapsto
\bigl(f(q)\bigr)_{\eta\in\mathcal E(q)}
\]
is an endpoint-to-edge copy map.

Bounded degree after \(\eta\) is fixed says nothing about its norm.

---

## 4. Sharp translation model

The failure is already exact in a finite model.

Let
\[
X=\mathbf Z/N\mathbf Z
\]
and, for each shift
\[
\eta\in X,
\]
define
\[
K_\eta(i,j)
=
\frac1N\,1_{\{i-j=\eta\}}.
\tag{10}
\]

Every \(K_\eta\) is a weighted permutation:
\[
\boxed{\|K_\eta\|=1/N.}
\tag{11}
\]

Its support degree is exactly one in both directions.

Nevertheless
\[
\sum_{\eta\in X}K_\eta
=
\frac1N\mathbf1\mathbf1^*,
\]
so
\[
\boxed{
\left\|\sum_\eta K_\eta\right\|=1.
}
\tag{12}
\]

Thus summing \(N\) constant-degree slices can lose the entire factor \(N\).

The model has exactly the same logical structure as (9): every ordered
vertex pair carries one translation offset, but one vertex is copied across
all shifts.

Hence (2) cannot be converted into a global native bound by triangle
inequality, Schur on each slice, or edge-colour direct sum.

---

## 5. The offset variable is already the original Fourier variable

The affine offsets are not missing combinatorial labels.

For fixed \(\lambda\),
\[
\eta_C=C_q-C_{q'},
\]
\[
\eta_A=A_q-\lambda A_{q'},
\]
\[
\eta_B=B_q-\lambda^{-1}B_{q'}.
\]

Additive Fourier transform in
\[
\eta=(\eta_C,\eta_A,\eta_B)
\]
is precisely the existing A01
\[
(\gamma,r,s)
\]
frequency transform, with the \(A,B\) frequencies scaled by \(\lambda\).

Thus introducing a fresh Fourier projector in \(\eta\) would merely rewrite
the original native quartic; it supplies no new saving.

Similarly, summing \(\lambda\) is the original Mellin/dual-hyperbola
synthesis.

So the residual cannot be solved by "adding orthogonality in the affine
offset": that orthogonality is already exactly what defines the problem.

---

## 6. Where a genuinely new signed coordinate can enter

The original row normalization carries one additional physical coordinate
not present in the coarse three-code difference:

the genuine cofactor/Jacobi phase attached to each physical record.

C01 proves that at one potential point the incidence
\[
g\longleftrightarrow\lambda_{\rm cof}
\]
has bounded degree, and C05 proves the two-sided Bessel transfer
\[
\|\mathcal A_G\|
\le
M^{o(1)}G^{-1/2}.
\]

This coordinate is vertex-attached, so it may be retained before the
affine-offset edges are formed.

By contrast, the paired B09 quotient phase is an edge kernel and must remain
inside the middle operator.

Therefore the only legitimate next factorization has the form
\[
\boxed{
\mathcal T_{G,H}
=
\mathcal A_G^*
\,
\mathcal K^{\rm paired}_{G,H}
\,
\mathcal A_H,
}
\tag{13}
\]
where:

- \(\mathcal A_G,\mathcal A_H\) are the existing row-to-cofactor vertex
  Bessel maps;
- \(\mathcal K^{\rm paired}\) contains the native affine-offset relation
  together with the **nonseparable paired B09/cofactor edge phase**;
- no \(\eta\)- or \(\lambda\)-edge copy map is inserted between them.

C05's normalization theorem says the target is
\[
\boxed{
\|\mathcal K^{\rm paired}_{G,H}\|
\le
M^{o(1)}\sqrt{GH}.
}
\tag{14}
\]

---

## 7. Consequence for C01 owner routing

The following routes are now exhausted:

- another fixed-\((\tau,c)\) fibre;
- another fixed affine-offset fibre;
- direct summation of original rows;
- direct summation of \(\eta\);
- a new Fourier transform in the difference code.

All of them are sharp or circular.

The remaining owner task is singular:

> prove an actual norm decrease for the native affine-offset operator after
> the legitimate vertex row-to-cofactor transfer, using the already-physical
> nonseparable paired B09/cofactor phase.

If that phase becomes a pure vertex gauge after the transfer, record the
exact unavoidable replication model instead; otherwise its C4 holonomy is
the needed signed saving.

No global STATUS/HANDOFF edit is made.
