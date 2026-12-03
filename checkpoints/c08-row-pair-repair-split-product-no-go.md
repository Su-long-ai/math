# C08 checkpoint — row-pair cross terms do not physically re-pair into the C01 split-product Gram

**Status: PROVED exact scope correction and residual identity. Scalar eighth remains OPEN.**

The new fixed-row-pair theorem gives, for one exact nonzero level \(t\),
\[
\sum_{\tau,c\ne0}
\left|\mathcal N_{\tau,c}^{g,h}\right|^2
\ll
M^{o(1)}
\frac{n^{-8}}{\max(G,H)}.
\tag{1}
\]

The native total is
\[
\mathcal N_{\tau,c}
=
\sum_{g,h}\mathcal N_{\tau,c}^{g,h},
\]
so
\[
\sum_{\tau,c}|\mathcal N_{\tau,c}|^2
=
\sum_{g,h,g',h'}
\sum_{\tau,c}
\mathcal N_{\tau,c}^{g,h}
\overline{\mathcal N_{\tau,c}^{g',h'}}.
\tag{2}
\]

A tempting synthesis is to re-pair the two source records and the two target
records and invoke C01's already-proved full-frequency cross-\(\delta\) Gram
directly.

That pointwise physical re-pairing is false.

Equality of the original split-product labels on the two row-pair edges does
**not** imply equality of the split products on the re-paired
source--source and target--target differences.

The exact defect is one bilinear residual
\[
\boxed{
\mathfrak R
=
(u-\alpha)b+(v-\beta)a.
}
\tag{3}
\]

Only on the additional codimension-one condition
\[
\mathfrak R=0
\tag{4}
\]
does the physical re-pairing preserve the split product.

Therefore the C01 cross-\(\delta\) theorem can only enter after the genuine
dual-hyperbola Fourier/Mellin transform, where equality of physical product
labels is converted to equality of **dual** products.  It cannot be inserted
by a pointwise physical-state relabeling.

This identifies the exact remaining normalization task requested by the
integrator.

---

## 1. Two row-pair edges with the same native label

Write the first source three-code state as
\[
x=(C,A,B).
\]

Let the first target be
\[
y=(C+\tau,A+\alpha,B+\beta).
\]

The native product label is
\[
c=\alpha\beta\ne0.
\tag{5}
\]

Write the second source state as
\[
x'=(C+\sigma,A+u,B+v).
\]

Let its target be
\[
y'
=
(C+\sigma+\tau,\,
A+u+\alpha',\,
B+v+\beta').
\]

The second edge has the same switching label \(\tau\) and the same split
product \(c\):
\[
\boxed{
\alpha'\beta'=\alpha\beta.
}
\tag{6}
\]

Put
\[
a=\alpha'-\alpha,
\qquad
b=\beta'-\beta.
\tag{7}
\]

Then (6) is exactly
\[
\boxed{
\alpha b+\beta a+ab=0.
}
\tag{8}
\]

---

## 2. Re-pair source with source and target with target

The source--source three-code difference is
\[
x'-x=(\sigma,u,v).
\]

Its split product is
\[
\boxed{
c_{\rm src}=uv.
}
\tag{9}
\]

The target--target difference is
\[
y'-y
=
(\sigma,u+a,v+b).
\]

Its split product is
\[
\boxed{
c_{\rm tgt}
=
(u+a)(v+b).
}
\tag{10}
\]

Subtract:
\[
c_{\rm tgt}-c_{\rm src}
=
ub+va+ab.
\tag{11}
\]

Use (8):
\[
ab=-\alpha b-\beta a.
\]

Therefore
\[
\boxed{
c_{\rm tgt}-c_{\rm src}
=
(u-\alpha)b+(v-\beta)a
=
\mathfrak R.
}
\tag{12}
\]

So
\[
\boxed{
c_{\rm src}=c_{\rm tgt}
\iff
\mathfrak R=0.
}
\tag{13}
\]

The original native constraints (same \(\tau\), same \(c\)) do not force
(13).

---

## 3. Exact finite counterexample

Work over any characteristic not dividing the displayed integers; for
concreteness use
\[
p=101.
\]

Take
\[
\alpha=1,\qquad \beta=6,
\]
\[
\alpha'=2,\qquad \beta'=3.
\]

Then
\[
\alpha\beta=\alpha'\beta'=6.
\]

Thus
\[
a=1,\qquad b=-3,
\]
and indeed
\[
\alpha b+\beta a+ab
=
-3+6-3
=
0.
\]

Choose
\[
u=v=1.
\]

Then
\[
c_{\rm src}=uv=1,
\]
while
\[
c_{\rm tgt}
=
(u+a)(v+b)
=
2(-2)
=
-4
\not\equiv1\pmod{101}.
\]

Equivalently,
\[
\mathfrak R
=
(u-\alpha)b+(v-\beta)a
=
0\cdot(-3)+(-5)\cdot1
=
-5\ne0.
\]

All four edge increments
\[
\alpha,\beta,\alpha',\beta'
\]
are nonzero, and any nonzero \(\tau\) may be supplied independently.

Thus the mismatch occurs inside the fully nonzero native split-product
sector.

---

## 4. Row-difference indices do re-pair correctly

Although the product label fails pointwise, the row-index geometry has the
expected form.

If the original two row pairs are
\[
(g,h),
\qquad
(g',h'),
\]
then after re-pairing,
\[
\delta_{\rm src}=g-g',
\qquad
\delta_{\rm tgt}=h-h'.
\]

Likewise equality of the switching score shift gives
\[
C_y-C_x
=
C_{y'}-C_{x'}
\]
and hence
\[
\boxed{
C_{x'}-C_x
=
C_{y'}-C_y.
}
\tag{14}
\]

So the **linear score-difference** part re-pairs perfectly.

The obstruction is exactly the nonlinear split product.

This explains why the C01 cross-\(\delta\) architecture is relevant but
cannot be inserted before the product label is Fourier-dualized.

---

## 5. Where C01 becomes legitimate

A01's exact dual-hyperbola identity says that summing the physical product
label \(c\) converts the hyperbola kernels to
\[
\sum_{c\ne0}
K_c(r,s)\overline{K_c(r',s')}
=
p^2\,1_{rs=r's'}-(p+1).
\tag{15}
\]

Thus equality of **physical**
\[
\Delta A\,\Delta B
\]
is converted, after the existing Fourier transform, to equality of the
**dual**
\[
rs.
\]

At that stage the row-factorized Fourier kernel is
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g},
\tag{16}
\]
and the C01 full-frequency cross-\(\delta\) Gram theorem is typed in exactly
that \((\gamma,r,s)\) space.

Therefore the safe proof order is:

1. keep the native row-pair decomposition;
2. apply the already-existing \((\tau,c)\) Fourier / dual-hyperbola
   transform;
3. only then identify off-diagonal row-pair synthesis with the
   full-frequency cross-\(\delta\) Gram;
4. keep the dual-hyperbola baseline and coordinate-axis pieces on their
   existing ledgers.

A direct physical re-pairing before step 2 is invalid.

---

## 6. Exact residual index pattern

The row-pair cross term not covered by pointwise C01 re-pairing is:

\[
\boxed{
(g,h)\ne(g',h'),
\quad
\tau=\tau',
\quad
c=c',
\quad
\mathfrak R\ne0.
}
\tag{17}
\]

Equivalently, the two original edges lie on the same native
\((\tau,c)\)-cell, but their re-paired source and target differences lie on
**different** split-product fibres.

These terms disappear only after the physical product equality has been
converted to the dual-hyperbola frequency equality.

This is the first exact synthesis distinction that must be respected in
combining the new fixed-row-pair theorem with C01.

---

## 7. Consequence for the current integrator question

The new fixed-row-pair diagonal theorem and the C01 cross-\(\delta\) theorem
are compatible, but not by a blockwise physical-state identity.

The remaining verifier task is now precise:

> write the fixed-row-pair diagonal estimate in the same
> \((\gamma,r,s)\) Hilbert space as (16), expand the row-pair Gram there,
> and verify that every off-diagonal block is exactly the already-bounded
> C01 cross-\(\delta\) relation, with the \(-(p+1)\) hyperbola baseline and
> coordinate-axis terms separately paid.

If that exact frequency-side identity holds, the broad-score fixed-\(t\)
stratum can synthesize without a new projector.

If it fails, the leftover must occur in one of the baseline/axis blocks,
not in a generic physical \((\tau,c)\) re-pairing.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
