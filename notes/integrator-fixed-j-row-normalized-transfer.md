# Integrator — fixed-J Lai–Wu saving transfers to the row-normalized prime average

**Status: PROVED transfer. The scalar eighth remains OPEN.**

This note combines C02 checkpoint 02 with the original A01 first-prime normalization. The point is that C02's fixed-potential-difference saving survives both the reciprocal row weights and the average over first primes.

Put
\[
\sigma=\frac1{23750}.
\]

For one signed four-root record \(q\), write its exact scalar level as \(t(q)\), ordinary defect as \(d(q)\), and C02 potential
\[
\Psi(q)=4R(q)-k(q)^2=\psi_{t(q)}(d(q)).
\]
For a same-level pair \((q,q')\), put
\[
J(q,q')=\Psi(q)-\Psi(q').
\]

## 1. Weighted fixed-J covariance

Fix one good first prime \(p\). For one exact level \(t\ne0\), let the retained first-prime rows be \(\mathcal R_{p,g}\) with populations \(N_{p,g}\).

Let \(\mathcal F_p(J_0)\) be the endpoint-disjoint generic portion of the positive row covariance with prescribed potential difference \(J_0\):
\[
\mathcal F_p(J_0)
=
\sum_{\substack{q,q'\\
t(q)=t(q')\ne0\\
J(q,q')=J_0}}
\frac{\mathbf 1_{\rm live,p}(q,q')}
{N_{p,g(q)}N_{p,g(q')}}.
\]
All previously paid diagonal/shared-root/degenerate pieces may be deleted; this only lowers the quantity.

Since every nonempty row has \(N_{p,g}\ge1\),
\[
\mathcal F_p(J_0)
\le
\#\{(q,q'):\mathbf 1_{\rm live,p}=1,\ t(q)=t(q'),\ J(q,q')=J_0\}.
\tag{1}
\]

## 2. Summing the first-prime marks costs only a constant

Every live \(p\)-marked record on exact level \(t\) has
\[
p\mid t.
\]
On the fixed-ratio first-prime band,
\[
p=n^{2-o(1)},
\]
whereas every nonzero cubic level has polynomial height \(n^{O(1)}\). Hence one fixed nonzero \(t\) has only
\[
O_P(1)
\]
prime divisors in the usable first-prime band.

Therefore every unmarked same-level pair \((q,q')\) can contribute to (1) for only \(O_P(1)\) values of \(p\). Summing over the usable primes,
\[
\sum_p \mathcal F_p(J_0)
\ll_P
A(J_0),
\tag{2}
\]
where \(A(J_0)\) is C02's unrestricted fixed-\(J_0\) same-score count.

C02 checkpoint 02 proves
\[
A(J_0)
\ll
n^{5-\sigma+o(1)}
\tag{3}
\]
uniformly in every exact integer \(J_0\). Consequently
\[
\boxed{
\sum_p \mathcal F_p(J_0)
\ll
n^{5-\sigma+o(1)}.
}
\tag{4}
\]

The reciprocal row weights do not weaken the theorem; they only reduce the left side.

## 3. Insert the genuine A01 normalization

For one prime,
\[
W_p(t)
=
\frac1{n^2}
\sum_g \frac{C_{p,g}(t)}{N_{p,g}}.
\]
Thus the contribution of a prescribed \(J_0\) to the squared conditional polynomial has the outer factor \(n^{-4}\mathcal F_p(J_0)\).

Let
\[
\overline V=\frac1{N_{\rm pr}}\sum_p V_p,
\qquad
N_{\rm pr}=n^{2-o(1)}
\]
be the usual first-prime average. A nonzero exact frequency belongs to only \(O_P(1)\) prime supports, so the standard bounded-overlap Parseval step gives
\[
\|\overline V\|_{2,J_0}^2
\ll
\frac{n^{-4}}{N_{\rm pr}^2}
\sum_p \mathcal F_p(J_0).
\tag{5}
\]
Using (4),
\[
\boxed{
\|\overline V\|_{2,J_0}^2
\ll
n^{-3-\sigma+o(1)}.
}
\tag{6}
\]

The fixed-ratio target is \(n^{-3+o(1)}\). Hence one exact \(J\)-slice has the full Lai–Wu power saving even after the true row normalization and prime average.

## 4. Small exact-J menus are completely paid

For any exact integer menu \(\mathcal J\), positivity gives
\[
\|\overline V\|_{2,\mathcal J}^2
\ll
|\mathcal J|\,n^{-3-\sigma+o(1)}.
\]
Therefore
\[
\boxed{
|\mathcal J|\le n^{\sigma-o(1)}
\quad\Longrightarrow\quad
\|\overline V\|_{2,\mathcal J}^2
\ll n^{-3+o(1)}.
}
\tag{7}
\]

So a fixed-ratio counterexample cannot hide inside a sub-\(n^\sigma\) menu of exact potential differences.

More quantitatively, a band carrying an extra \(n^\delta\) over target must put substantial mass on at least
\[
n^{\sigma+\delta-o(1)}
\]
different exact \(J\)-values, matching the raw C02 inverse but now in the actual A01 row-normalized prime-average setting.

## 5. Interaction with the current C01/C03/C04 frontier

The remaining small-row reverse-load box
\[
G^2H<n^{2+o(1)}
\qquad(G\ge H)
\]
must now be broad simultaneously in:
- exact carry \(t\);
- C02 potential difference \(J\);
- the rooted row incidences isolated by C03;
- and, on a high-C4 branch, the anchored B03 full labels of C04.

Thus a future canonical/charged B03 assignment may freely discard every sub-\(n^\sigma\) exact-\(J\) menu before attacking the high rectangle mass.

This is useful because C04's pair-label rigidity is strongest precisely when repeated outer-anchor reuse is forced through a controlled label menu. A genuine counterexample must instead proliferate both full labels and \(J\)-values.

## 6. Scope

This note does not sum an arbitrarily large \(J\)-support and therefore does not close the scalar eighth. It proves that the fixed-J Lai–Wu theorem is fully compatible with the original first-prime row weights and normalization; no additional weighted version of C02 is needed for a small-\(J\) menu.
