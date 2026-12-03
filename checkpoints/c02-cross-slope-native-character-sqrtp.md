# C02 checkpoint — distinct potential-line slopes give a multiplicative-convolution native-character block of square-root norm

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED complete cross-slope operator theorem. Scalar eighth remains OPEN at aggregation across many slopes / physical support.

The native A01 character kernel on the natural potential plane is
\[
\chi\!\bigl((A_1-A_0)(B_1-B_0)\bigr)
\]
up to a fixed scalar unit.

The parallel-line analysis isolates a coherent zero mode when two line
families have the same slope.  The remaining cross-slope block has a much
cleaner exact form than a generic bivariate character matrix.

Let
\[
L_0:\quad B=\rho_0 A+b_0,
\qquad
L_1:\quad B=\rho_1 A+b_1,
\]
with
\[
\rho_0,\rho_1\in\mathbf F_p^\times,
\qquad
\rho_0\ne\rho_1.
\]
Parameterize source and target points by
\[
(A_0,B_0)=(u,\rho_0u+b_0),
\]
\[
(A_1,B_1)=(v,\rho_1v+b_1).
\]

For any nonprincipal multiplicative character \(\chi\), extended by
\(\chi(0)=0\), define
\[
\boxed{
K_{\rho_0,\rho_1,\beta}(u,v)
=
\chi\!\left(
(v-u)(\rho_1v-\rho_0u+\beta)
\right),
}
\tag{1}
\]
where
\[
\beta=b_1-b_0.
\]

Then
\[
\boxed{
\|K_{\rho_0,\rho_1,\beta}\|_{\ell^2(\mathbf F_p)\to\ell^2(\mathbf F_p)}
\ll \sqrt p,
}
\tag{2}
\]
with an absolute constant independent of
\[
p,\rho_0,\rho_1,\beta,\chi.
\]

The proof is exact:

1. because \(\rho_1-\rho_0\ne0\), one common translation of \(u,v\) removes
   \(\beta\);
2. after scaling the second linear factor and putting
   \[
   r=\rho_0/\rho_1\ne0,1,
   \]
   the restriction to \(u,v\ne0\) is, up to a diagonal row unitary,
   \[
   \kappa_r(v/u),
   \qquad
   \kappa_r(t)=\chi((t-1)(t-r));
   \]
3. hence the block is multiplicative convolution on
   \(\mathbf F_p^\times\);
4. every Mellin eigenvalue is a bounded-degree Kummer character sum
   \[
   \sum_{t\ne0}
   \chi(t-1)\chi(t-r)\overline{\eta(t)},
   \]
   uniformly \(O(\sqrt p)\);
5. the deleted zero row and zero column each have \(\ell^2\)-norm
   \(O(\sqrt p)\).

Thus every **individual distinct-slope block** already has the missing
square-root operator scale before any B09 replacement or second character is
introduced.

The surviving issue is now strictly global:

> can polynomially many distinct line-slope blocks add coherently enough to
> recover the full \(p\)-norm of the tensor-Paley potential kernel on the
> actual physical support?

A pairwise block estimate alone does not answer that question; a
Cotlar--Stein / slope-energy / physical-support theorem is still needed.

---

## 1. Remove the line-intercept difference

Write
\[
\delta=\rho_1-\rho_0\ne0.
\]

Choose
\[
s=-\beta/\delta
\]
and make the simultaneous translation
\[
u=U+s,
\qquad
v=V+s.
\]

Then
\[
v-u=V-U
\]
and
\[
\rho_1v-\rho_0u+\beta
=
\rho_1V-\rho_0U.
\]

Translations are permutation unitaries on
\[
\ell^2(\mathbf F_p),
\]
so the operator norm is unchanged.

Therefore it is enough to study
\[
K(U,V)
=
\chi\!\left(
(V-U)(\rho_1V-\rho_0U)
\right).
\tag{3}
\]

Factor the nonzero scalar \(\rho_1\):
\[
K(U,V)
=
\chi(\rho_1)
\chi\!\left(
(V-U)(V-rU)
\right),
\qquad
r=\rho_0/\rho_1.
\tag{4}
\]

The scalar \(\chi(\rho_1)\) is harmless.

---

## 2. Nonzero coordinates give multiplicative convolution

Restrict first to
\[
U,V\in G:=\mathbf F_p^\times.
\]

Put
\[
t=V/U.
\]

Then
\[
(V-U)(V-rU)
=
U^2(t-1)(t-r).
\]

Thus
\[
K(U,V)
=
\chi^2(U)
\,
\boxed{
\kappa_r(V/U),
}
\tag{5}
\]
where
\[
\boxed{
\kappa_r(t)
=
\chi((t-1)(t-r)).
}
\tag{6}
\]

Multiplication by
\[
\chi^2(U)
\]
on the row coordinate is a diagonal unitary.  Therefore the
\(G\times G\) block has exactly the same norm as the multiplicative
convolution operator
\[
(T_rf)(U)
=
\sum_{V\in G}
\kappa_r(V/U)f(V).
\tag{7}
\]

No assumption
\[
\chi^2\ne1
\]
is needed for this reduction.  It applies to every nonprincipal \(\chi\),
including the quadratic character.

---

## 3. Mellin diagonalization

The multiplicative characters
\[
\eta\in\widehat G
\]
diagonalize (7).

The corresponding eigenvalue is, up to conjugation convention,
\[
\boxed{
\lambda_\eta(r)
=
\sum_{t\in G}
\chi(t-1)\chi(t-r)\overline{\eta(t)}.
}
\tag{8}
\]

Because
\[
r\ne0,1,
\]
the three finite points
\[
0,\quad1,\quad r
\]
are distinct.

At
\[
t=1
\]
the rational Kummer datum in (8) has local character \(\chi\), which is
nontrivial.  Likewise at \(t=r\).

Therefore the rank-one multiplicative sheaf underlying (8) is never
geometrically trivial, for any choice of \(\eta\).  In particular no
exceptional Mellin mode can produce a main term of size \(p\).

The standard Weil/Fu--Wan bound for a fixed-degree multiplicative character
sum gives
\[
\boxed{
|\lambda_\eta(r)|
\ll\sqrt p
}
\tag{9}
\]
uniformly in
\[
r\ne0,1,\qquad
\eta,\qquad
\chi\ne1.
\]

A harmless absolute constant such as \(4\) may be used.

Hence
\[
\boxed{
\|T_r\|_{2\to2}
=
\max_\eta|\lambda_\eta(r)|
\ll\sqrt p.
}
\tag{10}
\]

By (5), the same estimate holds for the nonzero-coordinate submatrix of
(3).

---

## 4. Restore the zero row and zero column

The omitted row
\[
U=0
\]
has entries
\[
K(0,V)
=
\chi(\rho_1V^2)
=
\chi(\rho_1)\chi^2(V)
\]
for \(V\ne0\), and zero at \(V=0\).

Its Euclidean row norm is
\[
\sqrt{p-1}.
\]

Similarly the omitted column
\[
V=0
\]
has Euclidean norm
\[
\sqrt{p-1}.
\]

Adding one row and one column changes the operator by a matrix of rank at
most two and norm
\[
O(\sqrt p).
\]

Therefore
\[
\boxed{
\|K_{\rho_0,\rho_1,\beta}\|
\ll\sqrt p
}
\]
on the full \(\mathbf F_p\times\mathbf F_p\) parameter space.

This proves (2).

---

## 5. Relation to the same-slope zero mode

If
\[
\rho_0=\rho_1=\rho,
\]
the translation used in Section 1 no longer removes
\[
\beta=b_1-b_0.
\]

The kernel becomes
\[
\chi((v-u)(\rho(v-u)+\beta)),
\]
an additive convolution in
\[
v-u.
\]

For the quadratic character, its zero additive Fourier mode is exactly the
coherent rank-one line-index mode already isolated by C01:
\[
M_0(\beta)=-\chi_2(\rho)
\qquad(\beta\ne0).
\]

So the hypothesis
\[
\rho_0\ne\rho_1
\]
is not a technical convenience.  It is exactly the boundary between the
parallel-line resonance and the cross-slope square-root regime.

---

## 6. Physical consequence

Every physical restriction to subsets of the two line parameters is a
compression of the complete matrix.  Therefore (2) remains valid after:

- row restrictions;
- endpoint-disjoint deletions;
- exact-level restrictions;
- A02/B03/B09 code restrictions;
- any deterministic physical support deletion.

No incomplete-character estimate is needed after the complete operator
theorem is proved.

At the critical scale
\[
p=n^{2+o(1)},
\]
\[
\boxed{
\|K_{\rho_0,\rho_1,\beta}\|
\le
n^{1+o(1)}.
}
\tag{11}
\]

This is the expected square-root line-block scale.

---

## 7. What this does not yet close

The complete native potential-plane kernel itself is a tensor product of
two Paley operators and has norm
\[
p.
\]

Thus pairwise estimates
\[
\|K_{\rho_0,\rho_1}\|\ll\sqrt p
\]
cannot simply be summed over all
\[
O(p)
\]
line slopes.

The remaining aggregation question is now exact:

> on the actual physical line decomposition, estimate the cross-Gram
> operators between distinct slope blocks and determine whether
> Cotlar--Stein summability holds, or whether a power-large family of slopes
> can align.

If alignment is possible, its extremal geometry is the true remaining
source-synthesis obstruction.  If not, the present square-root block theorem
supplies the needed local input.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
