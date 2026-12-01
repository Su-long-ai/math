# A05 — retaining the unsigned-square shift gives the missing square-root character norm

**Status.** This is a proved harmonic refinement of A01's fixed-switch
operator. It supplies exactly one factor \(\sqrt p\) of improvement when the
natural shift \(\Delta\Tau\) is retained. Aggregation over many shifts and one
explicit quadratic-character zero-sum branch remain OPEN.

Work on the pure-cubic normalized same-\((p,t)\) first-prime cell. Use A01's
modular three-code
\[
(C,\mathcal A,\mathcal B)\in\mathbf F_p^3,
\]
with
\[
\mathcal A=3Q_U,\qquad
\mathcal B=3Q_V
\]
for the outer and inner pair square sums.

For two records put
\[
\tau=\Delta C,\qquad
a=\Delta\mathcal A,\qquad
b=\Delta\mathcal B.
\]
A02's natural unsigned square moment satisfies
\[
\boxed{
a+b=3\,\Delta\Tau
\pmod p.
}
\tag{1}
\]

Let \(\chi\) be a nonprincipal multiplicative character modulo \(p\),
extended by zero at \(0\).

## 1. The fixed-switch, fixed-square-shift model operator

For fixed
\[
\tau,s\in\mathbf F_p
\]
define
\[
(\mathcal J_{\tau,s,\chi}f)(C,\mathcal A,\mathcal B)
=
\sum_{\substack{a,b\in\mathbf F_p\\a+b=s}}
\chi(a)\chi(b)
f(C+\tau,\mathcal A+a,\mathcal B+b).
\tag{2}
\]

On the additive Fourier character
\[
e_p(\gamma C+r\mathcal A+q\mathcal B),
\]
the eigenvalue is
\[
e_p(\gamma\tau+qs)
J_{\chi,s}(r-q),
\tag{3}
\]
where
\[
J_{\chi,s}(\xi)
=
\sum_{a\in\mathbf F_p}
\chi(a)\chi(s-a)e_p(\xi a).
\tag{4}
\]

### Nonzero sum line

If
\[
s\ne0,
\]
the polynomial \(a(s-a)\) has two distinct zeros. The standard Weil bound
for a multiplicative character, with an additive twist, gives
\[
\boxed{
|J_{\chi,s}(\xi)|\le C\sqrt p
}
\tag{5}
\]
uniformly in every nonprincipal \(\chi\) and every \(\xi\).

At \(\xi=0\), this is the classical Jacobi sum; the same bound holds
(including the quadratic character, where the value is in fact bounded).

Therefore
\[
\boxed{
\|\mathcal J_{\tau,s,\chi}\|_{\ell^2(\mathbf F_p^3)\to\ell^2(\mathbf F_p^3)}
\ll\sqrt p
\qquad(s\ne0).
}
\tag{6}
\]

This should be compared with A01's fixed-switch operator without the
\(a+b=s\) restriction, whose norm is exactly \(p\).

So retaining \(\Delta\Tau\) gains a full square root.

## 2. The only character-theoretic exceptional line

If
\[
s=0,
\]
then
\[
J_{\chi,0}(\xi)
=
\chi(-1)
\sum_{a\ne0}\chi^2(a)e_p(\xi a).
\tag{7}
\]

If \(\chi^2\) is nonprincipal, this is again a Gauss sum and
\[
|J_{\chi,0}(\xi)|\le\sqrt p.
\]

If \(\chi\) is the quadratic character, then \(\chi^2=1\) on
\(\mathbf F_p^\times\). In that case
\[
J_{\chi,0}(0)=\chi(-1)(p-1),
\]
while for \(\xi\ne0\) it is bounded.

Hence the unique large model block is
\[
\boxed{
\chi=\chi_2,\qquad
s=0,\qquad
r=q.
}
\tag{8}
\]

For the pure cubic, (1) identifies this as
\[
\boxed{
p\mid\Delta\Tau.
}
\tag{9}
\]

Thus the former all-switch zero-\(C\)-frequency obstruction has been
narrowed to an explicit **square-sum-neutral quadratic-character mode**.

## 3. Pull back to actual marked records

A01 proves that the physical map from marked records to
\[
(C,\mathcal A,\mathcal B)
\]
has fibre at most \(36\). Hence the incidence pushforward \(R\) obeys
\[
\|R\|^2\le36.
\]

Therefore the modular record operator with fixed
\[
(\Delta C,\Delta\Tau)\equiv(\tau,z)\pmod p
\]
and character kernel
\[
\chi(\Delta\mathcal A)\chi(\Delta\mathcal B)
\]
has
\[
\boxed{
\|H^{\rm mod}_{\tau,z,\chi}\|_{\rm op}
\ll 36\sqrt p
}
\tag{10}
\]
whenever
\[
3z\ne0\pmod p
\]
or \(\chi\) is not quadratic.

The same bound holds after restricting to one **exact integer** switching
shift
\[
\Delta C_{\mathbf Z}=\tau_0
\]
and one exact integer unsigned-square shift
\[
\Delta\Tau=z_0.
\]
Indeed partition the records by their exact pair-score sum and exact
\(\Tau\)-value. The exact-shift operator is an orthogonal direct sum of
rectangular compressions of (10), so compression cannot increase the norm.

Thus
\[
\boxed{
\|H^{\rm ex}_{\tau_0,z_0,\chi}\|_{\rm op}
\ll\sqrt p
}
\tag{11}
\]
outside the explicit exceptional line (8)--(9).

## 4. Insert the genuine first-prime conditional weights

Take the actual edge coefficients
\[
a_e=\lambda_e E_e,
\]
where \(\lambda_e\) is A01's positive conditional base weight and
\(|E_e|\le1\).

As in A01,
\[
\lambda_e\le n^{-2},
\qquad
W_p(t)=\sum_{e\in\mathcal E_{p,t}}\lambda_e.
\]
Hence
\[
\sum_e|a_e|^2
\le
n^{-2}W_p(t).
\]

For every fixed exact nonexceptional shift pair
\[
(\tau_0,z_0),
\]
(11) gives
\[
\boxed{
|C_{p,t,\tau_0,z_0}(\chi)|
\ll
\frac{\sqrt p}{n^2}\,W_p(t).
}
\tag{12}
\]

At the genuine fixed-ratio first-prime scale
\[
p=n^{2-o(1)},
\]
this is
\[
\boxed{
|C_{p,t,\tau_0,z_0}(\chi)|
\ll
n^{-1+o(1)}W_p(t).
}
\tag{13}
\]

A01's fixed-\(\tau_0\) theorem without the \(\Delta\Tau\) restriction gives
only \(W_p(t)n^{o(1)}\). Thus (13) recovers **exactly one full factor of
\(n\)**, the factor missing in the previous all-switch spectral audit.

## 5. What remains

The gain is local in the exact natural shifts. Summing (13) by absolute
values over many
\[
(\tau_0,z_0)
\]
would lose it.

The live problem has therefore split into two concrete pieces:

1. **nonexceptional shifts:** aggregate the \(n^{-1}\)-saving
   fixed-\((\Delta C,\Delta\Tau)\) operators using A02's fourth-scale shift
   orthogonality, rather than a triangle inequality;
2. **exceptional quadratic mode:**
   \[
   \chi=\chi_2,\qquad p\mid\Delta\Tau,
   \]
   which needs a separate arithmetic cut.

This is a substantially narrower target than A01's previous unrestricted
all-switch character operator.

## 6. Relation to the affine-center fibre

The companion A05 note
\`a05-affine-center-degree-six-fibre.md\` shows that after a source record,
the affine center and the two exact natural shifts
\[
(\Delta\Sigma,\Delta\Tau)
\]
leave only \(O(1)\) continuations.

Together, the two results say:

* the arithmetic centre has no hidden high-dimensional fibre once
  \(\Delta\Tau\) is retained;
* the harmonic character operator simultaneously gains the missing
  \(\sqrt p\).

So \(\Delta\Tau\) is not merely another bookkeeping label. It is the
natural variable that resolves both the algebraic and spectral losses.
