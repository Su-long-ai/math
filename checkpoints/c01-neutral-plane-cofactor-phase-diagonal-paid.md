# C01 checkpoint 25 — the cofactor-phase diagonal inside a Jacobi-neutral plane is already paid

**Status: PROVED positive mass bound. Scalar eighth remains OPEN.**

Checkpoint 24 proves that on one beta-zero Jacobi-neutral affine natural
plane
\[
k-c\Tau\equiv d\pmod p,
\]
one fixed cofactor slope
\[
a=\frac{x-y}{z-w}\pmod p
\]
supports only
\[
O(nM^{o(1)})
\]
cleaned physical records.

Since
\[
a\mapsto a-a^{-1}
\]
has fibres of size at most two, one fixed cofactor phase
\[
\lambda=a-a^{-1}
\]
has conditional record mass
\[
\boxed{
\mu_\lambda\ll n^{-1+o(1)}.
}
\tag{1}
\]

Let
\[
W_{\rm plane}=\sum_\lambda\mu_\lambda
\]
be the total conditional mass carried by the neutral plane.

Then the positive mass of **same-cofactor-phase pairs** inside that plane is
\[
\boxed{
\sum_\lambda\mu_\lambda^2
\ll
n^{-1+o(1)}W_{\rm plane}.
}
\tag{2}
\]

Thus the entire cofactor-phase diagonal of a beta-zero Jacobi-neutral plane
is already at the target scale, with no signed cancellation.

Any surviving excess on such a plane must lie in the off-diagonal
\[
\boxed{\lambda\ne\lambda'.}
\tag{3}
\]

This is the exact branch on which the paired determinant/even-trace
operator must be used.

---

## 1. Record weights

Use the original A01/A05 conditional normalization.  A cleaned physical
four-root record in row \(g\) has weight
\[
w(q)\ll \frac1{n^2N_g}\le n^{-2}.
\tag{4}
\]

All first-prime, endpoint-disjoint, role, and code restrictions only reduce
this mass.

Checkpoint 24 gives, for one fixed neutral plane and one fixed slope \(a\),
\[
\#\{q:a(q)=a\}
\ll nM^{o(1)}.
\]
Therefore
\[
\sum_{q:a(q)=a}w(q)
\ll
n^{-1+o(1)}.
\tag{5}
\]

For one phase value
\[
\lambda=a-a^{-1},
\]
there are at most two slopes \(a\), hence
\[
\boxed{
\mu_\lambda
:=
\sum_{q:\lambda(q)=\lambda}w(q)
\ll n^{-1+o(1)}.
}
\tag{6}
\]

---

## 2. Same-phase pair mass

The same-phase positive pair mass is
\[
\mathcal E_{\rm diag}
=
\sum_\lambda
\left(
\sum_{q:\lambda(q)=\lambda}w(q)
\right)^2
=
\sum_\lambda\mu_\lambda^2.
\tag{7}
\]

Use
\[
\sum_\lambda\mu_\lambda^2
\le
\left(\max_\lambda\mu_\lambda\right)
\sum_\lambda\mu_\lambda.
\]
By (6),
\[
\boxed{
\mathcal E_{\rm diag}
\ll
n^{-1+o(1)}W_{\rm plane}.
}
\tag{8}
\]

No bound on the number of phase values is needed.

---

## 3. Row-normalized form

The same argument survives the original reciprocal-row factors.

If
\[
w(q)=\frac{\widetilde w(q)}{N_{g(q)}}
\]
with
\[
\widetilde w(q)\ll n^{-2},
\]
then restricting to one dyadic row block can only decrease the maximum
single-record mass.

The geometric count from checkpoint 24 is independent of the row label.
Thus every phase cell still has total conditional mass at most
\[
n^{-1+o(1)}
\]
after the original row normalization.

Summing the dyadic blocks costs only \(n^{o(1)}\).

Therefore (8) holds in the actual row-normalized target, not only in an
unweighted model.

---

## 4. Why this is a useful split

A beta-zero Jacobi-neutral plane is dangerous because its quadratic Jacobi
factor is constant on all off-square-neutral pairs:
\[
\chi_p\!\left(
(\Delta k)^2-(\Delta\Tau)^2
\right)
=
\chi_p(c^2-1).
\]

Checkpoint 25 shows that the part where the second signed coordinate also
fails to distinguish the records,
\[
\lambda(q)=\lambda(q'),
\]
is already positively small.

Hence a surviving heavy pair must satisfy simultaneously
\[
\boxed{
\begin{aligned}
k-c\Tau&=d,\\
\lambda(q)&\ne\lambda(q').
\end{aligned}}
\tag{9}
\]

So the remaining neutral-plane obstruction is genuinely a
**cross-cofactor-phase** problem.

It is no longer legitimate to model the whole plane as one arbitrary
positive block.

---

## 5. Exact successor

Use the paired cofactor determinant/even-trace structure only on
\[
\lambda\ne\lambda'.
\]

The highest-value subclaim is now:

> for two distinct slope values \(a\ne a'\) on the same neutral plane,
> classify the common-support / paired-determinant relation between the two
> degree-\(\le4\) curves
> \[
> E_a=L_{a,c,d}=0,
> \qquad
> E_{a'}=L_{a',c,d}=0.
> \]
> Prove that a super-target cross-phase mass forces a bounded-degree
> rectangle/cycle relation rather than another matching-like family.

Because the same-phase diagonal is paid, any identity component of the
paired trace must now involve genuinely distinct slope curves.

No global STATUS.md or HANDOFF.md edit is made.
