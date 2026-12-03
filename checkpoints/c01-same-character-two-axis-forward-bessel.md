# C01 checkpoint — same-character two-axis forward Bessel via a vertex-attached orthogonal second coordinate

**Status: PROVED arbitrary-support one-character two-axis Bessel theorem. Scalar-eighth integration remains OPEN only at the exact A03/A04 role-switch identity.**

C05 proves that for two opposite B09 crossed transitions attached to original
record vertices
\[
q,\ d
\]
the product of the two first cofactor phases has, after separable diagonal
units are removed, the exact vertex kernel
\[
\boxed{
K_\chi(q,d)
=
\chi(s_0(d)-r_0(q))\,
\chi(r_1(q)-s_1(d)),
}
\tag{1}
\]
where
\[
R(q)=(r_0(q),r_1(q)),\qquad
S(d)=(s_0(d),s_1(d))
\]
are genuine vertex-attached normalized-row coordinates.

Only one multiplicative character \(\chi\) is available.

A naive attempt to apply the one-anchor Bessel theorem to the first factor
fails because the second factor also depends on \(\chi\).

The repair is exact and simple: retain the **target vertex coordinate**
\(s_1(d)\) as an orthogonal Hilbert coordinate.  This is a partition of
physical target states, not an edge/slice copy map.

Then the second character factor is diagonal unitary inside that orthogonal
coordinate, and the first difference character supplies the same
\(n^{-1+o(1)}\) Bessel gain as in the one-axis theorem.

---

## 1. Abstract theorem

Let \(Q,D\) be physical source/target vertex sets with masses
\[
b_q\ge0,\qquad b_d\ge0.
\]

Each source has two vertex labels
\[
r_0(q),r_1(q)\in\mathbf F_p,
\]
and each target has
\[
s_0(d),s_1(d)\in\mathbf F_p.
\]

Assume only the one-coordinate target mass cap
\[
\boxed{
\alpha_0
:=
\sup_{\rho}
\sum_{d:s_0(d)=\rho}b_d
\le \alpha.
}
\tag{2}
\]

Let \(E\subseteq Q\times D\) be arbitrary physical support on which
\[
s_0(d)\ne r_0(q),
\qquad
s_1(d)\ne r_1(q).
\]

Let
\[
h_{q,d}\in\mathcal H_{s_1(d)}
\]
where
\[
\mathcal H
=
\bigoplus_{\sigma\in\mathbf F_p}\mathcal H_\sigma.
\]
Thus different \(s_1\)-values are orthogonal by construction.

Define
\[
F_q(\chi)
=
\sum_{d:(q,d)\in E}
b_d\,
\chi(s_0(d)-r_0(q))\,
\chi(r_1(q)-s_1(d))\,
h_{q,d}.
\tag{3}
\]

Then
\[
\boxed{
\frac1{p-1}\sum_\chi
\|F_q(\chi)\|_{\mathcal H}^2
\le
\alpha
\sum_{d:(q,d)\in E}
b_d\|h_{q,d}\|^2.
}
\tag{4}
\]

No degree bound on \(E\) is used.

---

## 2. Proof

Because the Hilbert space is a direct sum in the **target-attached**
coordinate \(s_1\),
\[
\|F_q(\chi)\|^2
=
\sum_{\sigma}
\left\|
\sum_{\substack{d:(q,d)\in E\\
s_1(d)=\sigma}}
b_d\,
\chi(s_0(d)-r_0(q))\,
\chi(r_1(q)-\sigma)\,
h_{q,d}
\right\|^2.
\tag{5}
\]

For fixed \(q,\sigma\), the second character factor
\[
\chi(r_1(q)-\sigma)
\]
is a common scalar unit and disappears from the norm:
\[
\|F_q(\chi)\|^2
=
\sum_{\sigma}
\left\|
\sum_{d:s_1(d)=\sigma}
b_d\chi(s_0(d)-r_0(q))h_{q,d}
\right\|^2.
\tag{6}
\]

Average over \(\chi\).  Character orthogonality in the first difference
gives
\[
\frac1{p-1}\sum_\chi\|F_q(\chi)\|^2
=
\sum_{\sigma}
\sum_{\rho\ne r_0(q)}
\left\|
\sum_{\substack{d:s_1(d)=\sigma\\
s_0(d)=\rho}}
b_d h_{q,d}
\right\|^2.
\tag{7}
\]

For each \((\rho,\sigma)\), weighted Cauchy gives
\[
\left\|
\sum_{d:s_0=\rho,s_1=\sigma}b_d h_{q,d}
\right\|^2
\le
\left(
\sum_{d:s_0=\rho,s_1=\sigma}b_d
\right)
\left(
\sum_{d:s_0=\rho,s_1=\sigma}
b_d\|h_{q,d}\|^2
\right).
\tag{8}
\]

The first factor is at most
\[
\sum_{d:s_0=\rho}b_d
\le\alpha
\]
by (2).  Summing \(\rho,\sigma\) proves (4).

---

## 3. Nonprincipal block

Since every summand is nonnegative,
\[
\boxed{
\mathbb E_{\chi\ne\mathbf1}
\|F_q(\chi)\|^2
\le
\frac{p-1}{p-2}\,
\alpha
\sum_d b_d\|h_{q,d}\|^2.
}
\tag{9}
\]

Thus on the live nonprincipal block the same estimate holds with only a
harmless factor.

---

## 4. Genuine C01/C05 masses

For an original record vertex \(d\) in row \(h\), use
\[
b_d=\frac1{n^2N_h}
\]
times any deterministic retained physical support factor.

C01/C05's fixed normalized-row mass theorem gives
\[
\boxed{
\sup_\rho\sum_{d:s_0(d)=\rho}b_d
\le
n^{-1+o(1)}.
}
\tag{10}
\]

Therefore
\[
\boxed{
\mathbb E_{\chi\ne1}
\|F_q(\chi)\|^2
\le
n^{-1+o(1)}
\sum_d b_d\|h_{q,d}\|^2.
}
\tag{11}
\]

Summing source states with their genuine masses,
\[
\boxed{
\mathbb E_{\chi\ne1}
\sum_q b_q\|F_q(\chi)\|^2
\le
n^{-1+o(1)}
\sum_{(q,d)\in E}
b_qb_d\|h_{q,d}\|^2.
}
\tag{12}
\]

This controls arbitrary forward target-row / slice replication.

---

## 5. Why this does not use two independent characters

Equation (1) uses the **same** character in both factors.

The proof never averages the second factor independently.

Instead, the target coordinate
\[
s_1(d)
\]
is retained as a genuine orthogonal vertex coordinate.  On one \(s_1\)
block the second factor is a common unit scalar, so only the first
difference is averaged.

Thus (12) uses exactly one physical character once.

This is compatible with
\[
W_\square=-\Delta A\,\Delta B
\]
and with A01's exact principal/nonprincipal diagonalization.

---

## 6. Why retaining \(s_1\) is legal

The map
\[
d\longmapsto s_1(d)
\]
is deterministic on one original physical record vertex.

Hence
\[
\ell^2(D)
=
\bigoplus_{\sigma}
\ell^2\{d:s_1(d)=\sigma\}
\]
is an exact partition of target vertex space.

No source coefficient is copied into multiple \(s_1\) coordinates.

This is categorically different from:

- direct-summing target rows \(\delta\) as edge labels;
- direct-summing affine offsets \(\eta\);
- direct-summing exact switching frequencies \(\Delta T\).

Those are incidence-copy maps.  The \(s_1\) decomposition is vertex
attached.

---

## 7. Relation to C05 forward-copy factorization

C05's remaining bad map was
\[
\mathcal D_H:
\text{physical target vertex}
\longrightarrow
\text{many paired B09 edge slices}.
\]

Equation (12) shows that on the actual nonprincipal cofactor-character
kernel, **one does not need to realize \(\mathcal D_H\) as an orthogonal
copy map at all**.

Keep the coherent target sum, retain only the vertex-attached \(s_1\)
coordinate, and average the existing character.

The whole forward slice family is paid by the fixed-\(s_0\) physical mass
cap.

Thus the C05 star countermodel is excluded on the genuine two-opposite
phase kernel without a forward paired-code degree theorem.

---

## 8. Exact remaining typing obligation

C05 checkpoint 05 proves the physical identity (1) for the product of the
two opposite **first B09 cofactor phases**.

A01/C01's live scalar block is the native A03 character
\[
\chi(W_\square)
=
\chi(-\Delta A\,\Delta B).
\]

The only remaining integration question is now algebraic/typing:

> after the original A04 role switch on one physical covariance atom,
> is the native A03 nonprincipal character exactly the product of these
> two opposite first-phase factors, up to separable vertex units and
> already-retained bounded code phases?

If YES, (12) gives the missing forward-replication \(n^{-1+o(1)}\) gain
before any non-isometric slice synthesis.

If NO, the exact quotient between the two character arguments is the next
physical invariant to classify.

No global STATUS.md or HANDOFF edit is made.
