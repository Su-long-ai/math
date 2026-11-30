# Resultant-diagonal contribution to the eighth collision energy

> **Historical intermediate bound.** The stronger [fixed-resultant shape argument](fixed-resultant-shapes.md) closes the entire nonzero equal-resultant diagonal at \(O_\eta(M^\eta|A|^4)\), including \(|A|<M^{1/2}\), for any fixed integral cubic. The lower-density gap mentioned below is no longer open. This has no implication for the separate #5737 modular square-sieve diagonal.

This note turns the Bombieri--Pila fixed-\((\ell,R)\) bound into a direct partial estimate for the eight-variable collision energy.

## Setup

For an ordered four-point block
\[
z=(a,b;c,d)\in A^4,
\]
write
\[
\ell(z)=a^3+b^3-c^3-d^3
\]
and
\[
R(z)=(a-c)(a-d)(b-c)(b-d).
\]

Restrict to the nondegenerate local class inherited from the Goldbach residual, in particular
\[
(a-c)(a-d)(b-c)(b-d)\ne0.
\]

Let
\[
m(\ell,R)
=
\#\{z\in Q:\ell(z)=\ell,\ R(z)=R\},
\]
where \(Q\subseteq A^4\) is any such admissible local block class.

The previously proved fixed-resultant estimate gives, on the nonzero cubic branch,
\[
\boxed{
m(\ell,R)\ll_\eta M^{1/2+\eta}.
}
\tag{1}
\]

## Equal-resultant diagonal

Split an eight-variable collision into two four-point blocks \(z,z'\). Equality of the total cubic sums implies
\[
\ell(z)=\ell(z')
\]
after reversing the orientation of the second block if necessary.

The contribution from pairs with the additional condition
\[
R(z)=R(z')
\]
is therefore bounded by
\[
T_{\mathrm{diag},R}
\le
\sum_{\ell,R}m(\ell,R)^2.
\]

Using (1),
\[
\sum_{\ell,R}m(\ell,R)^2
\le
\left(\max_{\ell,R}m(\ell,R)\right)
\sum_{\ell,R}m(\ell,R).
\]

Since every local block is counted once,
\[
\sum_{\ell,R}m(\ell,R)=|Q|\le |A|^4.
\]

Hence
\[
\boxed{
T_{\mathrm{diag},R}
\ll_\eta M^{1/2+\eta}|A|^4.
}
\tag{2}
\]

In particular, whenever
\[
|A|\ge M^{1/2},
\]
we obtain
\[
\boxed{
T_{\mathrm{diag},R}
\ll_\eta M^\eta |A|^5.
}
\tag{3}
\]

Thus the equal-resultant diagonal is already at the desired Goldbach scale throughout the upper half of the middle-density regime.

## Remaining work

This does not close the whole residual. Two pieces remain:

1. the resultant off-diagonal \(R(z)\ne R(z')\);
2. the equal-resultant diagonal when \(|A|<M^{1/2}\).

Still, (2) is useful because it gives a completely intrinsic diagonal decomposition; it does not depend on recovering the private square-sieve variables \(u,v\).

## Extra factorization on a fixed ordinary-defect slice

If two blocks have the same cubic defect \(\ell\) and the same ordinary defect \(h\), the resultant identity gives
\[
h^4+3q^2-4h\ell=12R,
\qquad
h^4+3q'^2-4h\ell=12R'.
\]
Subtracting,
\[
3(q^2-q'^2)=12(R-R'),
\]
hence
\[
\boxed{
(q-q')(q+q')=4(R-R').
}
\tag{4}
\]

Therefore on a fixed \(h\)-slice, the resultant off-diagonal again has a divisor-factorization structure. This may be useful when combining the already-proved fixed-\(h\) estimate with a second-moment argument across \(h\).
