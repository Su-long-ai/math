# C01 checkpoint — native four-state square decomposes into affine dual-hyperbola offset slices

**Status: PROVED exact cross-row-pair typing. The old cross-delta Gram is exactly the zero-offset slice; the nonzero affine-offset slices are the remaining synthesis problem. Scalar eighth remains OPEN.**

The current integrator asks whether the off-diagonal original-row-pair terms
in
\[
\mathcal N_{\tau,c}
=
\sum_{g,h}\mathcal N_{\tau,c}^{g,h}
\]
are already the C01 full-frequency cross-\(\delta\) Gram.

They are not in general.

There is, however, an exact decomposition which identifies the overlap
precisely.

Write the three native A01 code coordinates of one physical conditional
state \(q\) as
\[
z(q)=(C_q,A_q,B_q).
\]

On the live nonzero product branch, one term in the squared native
difference energy consists of four physical states
\[
(q,r;q',r')
\]
satisfying
\[
C_r-C_q=C_{r'}-C_{q'}=\tau,
\tag{1}
\]
and
\[
(A_r-A_q)(B_r-B_q)
=
(A_{r'}-A_{q'})(B_{r'}-B_{q'})
\ne0.
\tag{2}
\]

Equation (2) determines a unique
\[
\lambda\in\mathbf F_p^\times
\]
such that
\[
A_r-A_q
=
\lambda(A_{r'}-A_{q'}),
\tag{3}
\]
\[
B_r-B_q
=
\lambda^{-1}(B_{r'}-B_{q'}).
\tag{4}
\]

Now define the affine offset
\[
\boxed{
\eta_C=C_q-C_{q'},
\qquad
\eta_A=A_q-\lambda A_{q'},
\qquad
\eta_B=B_q-\lambda^{-1}B_{q'}.
}
\tag{5}
\]

Then (1), (3), (4) are equivalent to saying that the **same** offset is
seen on the target pair:
\[
\boxed{
C_r-C_{r'}=\eta_C,
}
\tag{6}
\]
\[
\boxed{
A_r-\lambda A_{r'}=\eta_A,
}
\tag{7}
\]
\[
\boxed{
B_r-\lambda^{-1}B_{r'}=\eta_B.
}
\tag{8}
\]

Thus the native square is an affine dual-hyperbola Gram:

> both the source pair \((q,q')\) and the target pair \((r,r')\) lie in
> the same affine graph
> \[
> (C,A,B)
> =
> (\eta_C,\eta_A,\eta_B)
> +
> (C',\lambda A',\lambda^{-1}B').
> \]

The previously proved full-frequency cross-\(\delta\) Gram is exactly the
special slice
\[
\boxed{\eta_C=\eta_A=\eta_B=0.}
\tag{9}
\]

No other affine-offset slice is literally covered by that theorem.

---

## 1. Exact derivation

Assume (1)--(4).

Subtract the two score-difference equations:
\[
(C_r-C_{r'})-(C_q-C_{q'})=0.
\]
Hence
\[
C_r-C_{r'}
=
C_q-C_{q'}
=
\eta_C.
\]

Likewise rearrange (3):
\[
A_r-\lambda A_{r'}
=
A_q-\lambda A_{q'}
=
\eta_A.
\]

Equation (4) gives
\[
B_r-\lambda^{-1}B_{r'}
=
B_q-\lambda^{-1}B_{q'}
=
\eta_B.
\]

Conversely, if (6)--(8) hold with the same \((\lambda,\eta)\), subtract the
source identities from the target identities to recover (1), (3), (4),
hence (2).

Therefore the two formulations are exactly equivalent on the nonzero
difference branch.

---

## 2. The zero-offset slice is precisely the old full-frequency Gram

If
\[
\eta=(0,0,0),
\]
then
\[
C_q=C_{q'},
\tag{10}
\]
\[
A_q=\lambda A_{q'},
\qquad
B_q=\lambda^{-1}B_{q'},
\tag{11}
\]
and the same equations hold for \(r,r'\).

In particular
\[
A_qB_q=A_{q'}B_{q'},
\qquad
A_rB_r=A_{r'}B_{r'}.
\tag{12}
\]

These are exactly the absolute pair-score / dual-hyperbola Gram equations
used by the already-integrated C01 full-frequency cross-row theorem, after
the fixed orientation convention is matched.

Thus the zero-offset contribution can be fed directly to
\[
\boxed{
\|K_{\rm cross-\delta}\|_{2\to2}
\le n^{-1+o(1)}.
}
\tag{13}
\]

This statement includes all original-row differences allowed by that
theorem; no new row Fourier variable is needed.

---

## 3. Why a general native-square term is not covered

For
\[
\eta\ne0,
\]
the source and target pairs satisfy translated, not homogeneous, Gram
relations.

A simple code-level example over any sufficiently large odd field is:
\[
q=(0,1,1),
\qquad
r=(1,3,4),
\]
\[
q'=(5,7,11),
\qquad
r'=(6,8,17).
\]

Then
\[
C_r-C_q=C_{r'}-C_{q'}=1,
\]
and
\[
(A_r-A_q)(B_r-B_q)
=
2\cdot3
=
1\cdot6
=
(A_{r'}-A_{q'})(B_{r'}-B_{q'}).
\]

The unique scaling is
\[
\lambda=2.
\]

But
\[
C_q\ne C_{q'},
\]
and neither source absolute potential coordinate is related by the
homogeneous scaling:
\[
A_q\ne2A_{q'},
\qquad
B_q\ne2^{-1}B_{q'}.
\]

So the native difference rectangle is valid while the homogeneous
full-frequency Gram relation fails.

This is an algebraic counterexample to any implication
\[
\text{same native difference label}
\Longrightarrow
\text{old cross-delta Gram}.
\]

Physicality must be supplied separately; the point here is the exact
operator typing.

---

## 4. Offset-slice formulation of the full native square

For fixed nonzero \(\lambda\) define the affine-pair measure
\[
G_{\lambda,\eta}(q,q')
=
1_{\{
C_q-C_{q'}=\eta_C,\,
A_q-\lambda A_{q'}=\eta_A,\,
B_q-\lambda^{-1}B_{q'}=\eta_B
\}}
\,a_q\overline{a_{q'}}.
\tag{14}
\]

Then every nonzero native product-difference rectangle belongs to exactly
one \((\lambda,\eta)\) slice once the ordered source pair is fixed.

The equality of difference labels is exactly the statement that the source
pair and target pair have the same \((\lambda,\eta)\).

Hence, schematically,
\[
\boxed{
\mathcal E_{\rm native}^{\ne0}
=
\sum_{\lambda\ne0}
\sum_{\eta}
\left|
\sum_{(q,q')\in\mathcal G_{\lambda,\eta}}
a_q\overline{a_{q'}}
\right|^2,
}
\tag{15}
\]
with the standing exact-\(t\), endpoint-disjoint and row-weight restrictions
carried inside \(a_q\).

Equation (15) is the affine-offset version of the difference-state
dual-hyperbola operator.

The old Gram theorem is only the term
\[
\eta=0.
\]

---

## 5. Relation to fixed-row-pair energy

The new main theorem gives, for one fixed original row pair \((g,h)\),
\[
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}^{g,h}|^2
\ll
M^{o(1)}\frac{n^{-8}}{\max(G,H)}.
\tag{16}
\]

This controls the **diagonal block**
\[
(g,h)=(g',h')
\]
of the row-pair synthesis.

Equation (13) controls the homogeneous affine-offset slice
\[
\eta=0
\]
across arbitrary row pairs.

These are transverse pieces of the full square.  Neither contains the
general contribution
\[
(g,h)\ne(g',h'),
\qquad
\eta\ne0.
\tag{17}
\]

Therefore:

\[
\boxed{
\text{fixed-row diagonal + old cross-delta Gram do not yet imply the full
native }n^{-2}\text{ energy bound.}
}
\tag{18}
\]

An additional shifted-Gram / affine-offset theorem is genuinely necessary.

---

## 6. Exact residual

The residual cross-row-pair pattern is now explicit:

\[
\boxed{
\eta\ne0,\qquad
(q,q')\text{ and }(r,r')
\text{ lie on the same translated dual-hyperbola graph.}
}
\tag{19}
\]

There are three qualitatively different subcases:

1. **score-shifted**
   \[
   \eta_C\ne0;
   \]
2. **potential-shifted**
   \[
   \eta_C=0,\quad(\eta_A,\eta_B)\ne(0,0);
   \]
3. mixed shifts.

The native character-C4 theorem and fixed-row hyperbola theorem show that
inside one original row pair these shifted slices have no local thick
component.

The remaining issue is global vertex reuse across many original rows.

---

## 7. Why bare summation in eta is forbidden

A tempting step is to apply the homogeneous cross-delta bound after
translating coordinates
\[
(C,A,B)\mapsto
(C-\eta_C,\ A-\eta_A,\ B-\eta_B).
\]

That is invalid.

The translated coordinates are not physical pair scores/potentials of a
conditional record, so the A01 fixed-\((T,\Phi)\) pair-code theorem and the
one-root degree argument used by the old Gram theorem do not survive this
formal translation.

Likewise, direct-summing \(\eta\) duplicates one physical vertex into all
of its affine differences.

This is the same endpoint-replication issue seen earlier for exact carry,
\(J\), and Mellin labels.

---

## 8. Correct successor: shifted full-frequency Gram

The next sharp theorem should be formulated directly on the physical
records:

> for fixed \(\lambda\) and one affine offset
> \[
> \eta=(\eta_C,\eta_A,\eta_B),
> \]
> bound the row-global weighted operator whose edges satisfy
> \[
> C_q-C_{q'}=\eta_C,
> \]
> \[
> A_q-\lambda A_{q'}=\eta_A,
> \]
> \[
> B_q-\lambda^{-1}B_{q'}=\eta_B.
> \]

The local fixed-row theorems suggest this graph is sparse.

Acceptance is not merely a fixed-\(\eta\) fibre.  One must either:

1. prove a row-global bound stable under the actual native
   \((\lambda,\eta)\) synthesis; or
2. identify an existing physical phase/cofactor transform that makes the
   \(\eta\)-copies orthogonal before scalarization.

This is now the exact cross-row synthesis problem.

No global STATUS/HANDOFF edit is made.
