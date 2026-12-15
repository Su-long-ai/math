# A top-prime logarithmic contraction criterion

2026-12-15 UTC. **Exact reduction and paid side sectors.**
The remaining positive same-gap covariance is not bounded
here; the genuine energy target remains open.

Take fixed \(\beta<3/4\) sufficiently close to \(3/4\);
freeze \(y=(\log X)^{3/2}\), write \(L=\log X\), and select
a genuine extremizing polynomial height \(T\) for
\(E^+(\mathcal S(T;y))/T^\beta\), as in the
[primitive envelope](polylog-friable-energy-primitive-envelope.md).
Write \(E=E^+(\mathcal S(T;y))\), so
\(E^+(\mathcal S(Z;y))\le E(Z/T)^\beta\) for \(Z\le T\).
All \(L^{o(1)}\) factors below genuinely are logarithmic-scale
losses, not informal replacements of \(T^{o(1)}\).
Power-scale exceptional root stocks will be paid separately.

## 1. Retain the same true word using one top-prime factor

Fix \(b_0<4/3\) close enough that
\(\alpha_0=1-1/b_0<\beta/3\).
The roots whose actual part from primes \(>L^{b_0}\) is at
most \(T^\rho\), for small fixed \(\rho>0\), cost
\[
    T^{\alpha_0+\rho(1/3-\alpha_0)+o(1)}
\]
by the two genuine frozen-cutoff smooth counts and summing
over the actual high part. This exponent is \(<\beta/3\)
for sufficiently small \(\rho\). Their \(L^4\) contribution
is therefore \(o(E^{1/4})\) by the cubic support bound.
The same is true for roots with a polynomial-sized square
divisor at a sufficiently small fixed exponent, by the
square-factor payment in the primitive envelope.
Each root left over has \(\gg L/\log L\) distinct actual
prime factors above \(L^{b_0}\).

There are \(O(\log L)\) ordinary dyadic prime bands
\(B\subset[Y,2Y]\cap(L^{b_0},y]\). Put \(Y=L^{b+o(1)}\).
Assign each true root to a band containing
\(k\gg L/(\log L)^2=L^{1-o(1)}\) of its actual prime
divisors. If \(\mathcal S_j\) is one such root class and
\(F_V(\theta)=\sum_{n\in\mathcal S(V;y)}e(n\theta)\) at
\(V=T/Y\), the genuine coefficient inequality is
\[
 k\,{\bf1}_{\mathcal S_j}(n)
       \le \sum_{p\in B} {\bf1}_{p\mid n,\, n/p\in\mathcal S(V;y)}.
\]
Thus \(\|F_{\mathcal S_j}\|_4\le k^{-1}\|\sum_{p\in B}F_V(p\theta)\|_4\).
Only the positive \(L^4\) coefficient comparison is used;
there is no pointwise Fourier absolute-value majorant.
Minkowski over the true classes costs only \(L^{o(1)}\).

Let \(M=|B|\le L^{b+o(1)}\), \(N=|\mathcal S(V;y)|\), and
\(r(d)=\#\{(x,z):x-z=d,\ x,z\in\mathcal S(V;y)\}\).
For distinct \(p,q\), using exactly the same true \(h\),
\[
    \int|F_V(p\theta)|^2 |F_V(q\theta)|^2d\theta
                       =\sum_h r(ph)r(qh).
\]
For \(p=q\) the integral is \(E^+(\mathcal S(V;y))=:E_V\).
Cauchy on the outer pairs gives the transparent budget
\[
 \Big\|\sum_{p\in B}F_V(p\theta)\Big\|_4^4
 \le M^3E_V + M^4 N^2 +
      M^4\Big\|M^{-1}\sum_{p\in B}r(p h)\Big\|_{L^2(h\ne0)}^2 .
                                                               \tag{1}
\]
The \(h=0\) term is below the target even with logarithmic
loss. The \(p=q\) term after \(k^{-4}\), relative to \(E\),
costs at most \(L^{b(3-\beta)-4+o(1)}=o(1)\). We used
\(E_V\le E Y^{-\beta}\) without any Rankin loss on this
logarithmic change of height.

## 2. Two true side sectors pay on this very covariance

**Nonunit marks.** For \(p\mid ph\), a represented pair
is either unit in both roots or both roots are divisible
by \(p\). The latter inventory is literally
\(r_{\mathcal S(V/p;y)}(h)\). The normalized \(L^2\) norm
of its sum over \(p\) is at most \(E^{1/2}Y^{-\beta+o(1)}\) by the original
extremal envelope. This last estimate alone is
sufficient: its square after the \((M/k)^4\) cost
is \(E L^{b(4-2\beta)-4+o(1)}=o(E)\).
Take the triangle at the level of the same \(h\) vector,
not a conditional comparison of different gap marginals.

**Squared prime extension.** Still among \(h\ne0\), the
incidence \(A(h,d)=1_{d=ph,\ p\in B,\ p\mid h}\) has each
row and each column degree \(O(L/\log L)\): in a row
one counts actual prime divisors of \(h\), in a column
actual prime square divisors of \(d\). Schur on this
same nonnegative map therefore gives normalized norm
at most \(L^{1-b+o(1)}E_V^{1/2}\) when \(M=L^{b+o(1)}\).
For a truncated band with smaller \(M\), use the exact
\(O(L/\log L)/M\) bound directly in (1). After
\((M/k)^4\) and \(E_V\le E Y^{-\beta}\), its square
costs at most \(E L^{b(2-\beta)-2+o(1)}=o(E)\).
Thus the residual can require \(p\nmid h\) as well
as both roots being units at their own mark \(p\).
No claim of unit filtering at the *other* mark is
made by the triangle.

## 3. Exact remaining sufficient inequality and its barrier

Let \(r_p^\circ(ph)\) count the actual unit-root pairs with
\(p\nmid h\). A sufficient estimate, on the same normalized
vectors, is
\[
 \Big\|M^{-1}\sum_{p\in B}r_p^\circ(ph)\Big\|_2^2
       \ll E_V\,L^{-\{b(4-\beta)-4\}-\epsilon}                 \tag{2}
\]
uniformly in the relevant bands, for some fixed margin
\(\epsilon>0\). If \(M\) is smaller the exact budget
uses \((M/k)^4\) and is correspondingly cheaper.
At the upper endpoint \(b=3/2,\beta=3/4\), the displayed
exponent is \(-7/8-\epsilon\). Keeping \(\beta<3/4\)
sufficiently close to that endpoint only changes the
required margin by a fixed small amount. With (2),
(1) and the positive root decomposition would give
\(\|F_{\mathcal S(T;y)}\|_4=o(E^{1/4})\), a contradiction
on the genuine extremizer. This is a real logarithmic
contraction criterion for a *fixed power* global target.

In particular, a stronger weighted-gap estimate suffices:
\[
 \sum_{d\ne0}\sum_{\substack{p\in B\\ p\parallel d}}
         [r_p^\circ(d)]^2
       \ll E_V\,L^{4-b(3-\beta)-\epsilon}.
\]
Cauchy in the same \(p,h\) inventory before averaging
gives (2) if \(M=L^{b+o(1)}\); for smaller \(M\), the
unnormalized budget in (1) again only improves.
At \(b=3/2,\beta=3/4\), this asks for an effective top
prime divisor count below \(L^{5/8}\) on the actual
energy-weighted unit gap stock. The unweighted divisor
cap \(O(L/\log L)\) is too weak. A bound only on the
unweighted pairs is also not this weighted estimate.

An exact physical interpretation explains why
independent marginal divisibility alone cannot supply
the strict margin. Two literal pairs with differences
\(ph,qh\) give a real equality after multiplying them
by \(q,p\) respectively. The two opposite root edges
of that real word share marks \(q,p\). Under a model
in which the four root prime-incidences independently
have probabilities \(a_p\), a complementary pair of
edge marks contributes
\((\sum_p a_p^2)^2\) before removing same-mark diagonals.
That removal is negligible in the flat model. If \(\sum_p a_p=k\), then
\(M^2(\sum_p a_p^2)^2/k^4\ge1\), with equality for
flat probabilities. This is a diagnostic for the
absolute pair Cauchy budget, not an assertion that
actual high-energy words follow that model. An
actual anti-correlation, or signed cancellation
avoiding that Cauchy loss, remains to be supplied.

For long individual gaps with \(h\asymp V/Y\), a further
simple local fact is available: any primitive progression
class modulo \(h\) has \(O(Y)\) integer indices, and
each top prime in the band that is coprime to \(h\)
divides at most \(O(1)\) of its members. When the
members still have \(k\) private marks outside \(h\),
its true occupancy is at most \(O(M/k)\).
This fact is local to one class; contributions from
different classes remain paired on the same \(h\)
in (2). The stronger short-AP character bounds do
not independently pay that cross-class signed norm.
