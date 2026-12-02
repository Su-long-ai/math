# B09 checkpoint 9 — asymmetric anti-diagonal prime synchronization

**Status: PROVED local transfer into the A01 one-anchor prime-color operator.** The remaining issue is the weighted outer-pair aggregation / exact global normalization; no scalar-eighth closure is claimed.

This sharpens checkpoint 8. The complementary pair \(V'\) need not lie in the same common-neighbor fan as \(V\). It is enough that \(V\) is attached to one outer pair \(U_0\), while \(V'\) is attached to the other outer pair \(U_1\).

## 1. Exact score identities

Write \(T((x,y))=P(x)+P(y)\). For the A04-to-A02 dictionary, fix outer pair vertices \(U_0,U_1\), and let \(V_0,V_1\) be the inner pair vertices of a zero-sum covariance atom. The exact zero-sum lift gives
\[
T(U_0)-T(V_0)=t,\qquad T(U_1)-T(V_1)=-t,
\]
so
\[
T(V_0)+T(V_1)=T(U_0)+T(U_1)=:C.
\tag{1}
\]
Equivalently,
\[
T(V_1)=C-T(V_0).
\]

The two *crossed* score differences also come in an exact opposite pair:
\[
\begin{aligned}
\Gamma_0&:=T(U_0)-T(V_1)=T(V_0)-T(U_1),\\
\Gamma_1&:=T(U_1)-T(V_0)=T(V_1)-T(U_0),
\end{aligned}
\qquad
\boxed{\Gamma_0=-\Gamma_1.}
\tag{2}
\]
No congruence or centered-residue convention is involved in (1)–(2).

## 2. When the conic modulus is an A01 prime, and when it is not

For the zero-residue slice \(\delta=0\), the diagonal defects in (1) are divisible by \(p\):
\[
p\mid T(U_0)-T(V_0),\qquad p\mid T(U_1)-T(V_1).
\]
Choose the A01 first-prime selector on an oriented pair edge \((U,V)\) as a deterministic, sign-invariant function of the exact nonzero integer \(|T(U)-T(V)|\). For example, choose the least prime in the prescribed first-prime interval dividing that absolute value. Since the two diagonal defects are opposite, the selected A01 colors agree:
\[
\boxed{\pi(U_0,V_0)=\pi(U_1,V_1)=p.}
\tag{3}
\]
If there is more than one admissible first-range prime, partition by the chosen prime; the existing \(O_P(1)\) divisor bound costs only a bounded factor.

For the genuinely nonzero-level B09 conic, however,
\[
t_+=\delta+pK,\qquad t_-=-\delta-pK,\qquad \delta\ne0.
\]
Here \(p\) is a row modulus and does **not** divide either diagonal defect. Thus it must not be identified with an A01 first-prime edge color. The sign-invariant argument above synchronizes the *actual* A01 prime colors of opposite exact defects, but transporting those original colors through the A04 switch to B09's nonzero-level conic is a separate open step.

The crossed pair in (2) has its own opposite exact defects \(\Gamma_0,-\Gamma_0\). If \(\Gamma_0\ne0\) has an admissible first-range prime, that prime is shared by the two crossed edges; this is independent of the row modulus \(p\). If \(\Gamma_0=0\), both crossed differences vanish and belong to the separate zero-score branch.

## 3. Asymmetric one-anchor vector

Let
\[
\mathcal N_0(U_0)=\{V:\ (U_0,V)\text{ has a retained first-prime mark}\},
\]
\[
\mathcal N_1(U_1)=\{V':\ (U_1,V')\text{ has a retained first-prime mark}\}.
\]
For fixed \(U_0,U_1\), put \(C=T(U_0)+T(U_1)\), and for arbitrary complex physical coefficients \(c(V,V')\) define
\[
\boxed{
b_V^{U_0,U_1}
=
\sum_{\substack{V'\in\mathcal N_1(U_1)\\T(V')=C-T(V)}}
c(V,V'),
\qquad V\in\mathcal N_0(U_0).
}
\tag{4}
\]
The positive cubic two-sum fibre lemma from checkpoint 8 gives
\[
\#\{V'\in A^2:T(V')=C-T(V)\}\le M^{o(1)}
\]
uniformly in \(V\), including the exceptional depressed level. Thus, if \(|c(V,V')|\le M^{o(1)}\),
\[
\|b^{U_0,U_1}\|_\infty\le M^{o(1)},\qquad
\sum_{V\in\mathcal N_0(U_0)}|b_V^{U_0,U_1}|^2\le n^{2+o(1)}.
\tag{5}
\]

For a fixed outer anchor \(U_0\), the actual A01 first-prime class
\[
\mathcal N_{0,q}(U_0)=\{V\in\mathcal N_0(U_0):\pi(U_0,V)=q\}
\]
has size at most \(n^{1+o(1)}\), by the same cubic-residue fibre argument used in A01's one-anchor large sieve. Cauchy on each class gives
\[
\boxed{
\sum_q\left|
\sum_{V\in\mathcal N_{0,q}(U_0)}
b_V^{U_0,U_1}
\right|^2
\le n^{1+o(1)}
\sum_V|b_V^{U_0,U_1}|^2
\le n^{3+o(1)}.
}
\tag{6}
\]

Crucially, \(V'\) is allowed to lie in the *different* one-anchor neighborhood \(\mathcal N_1(U_1)\). It need not lie in \(\mathcal N_0(U_0)\), nor in a common-neighbor fan. On the \(\delta=0\) slice, (3) makes the class prime \(q\) equal to the B09 modulus \(p\). On the \(\delta\ne0\) conic slice, (6) is an A01-color estimate only; it bounds the B09 sum only after the missing A04-to-A01 prime-transport map is supplied.

The original row factor \(1/(N_gN_h)\), all physical endpoint coefficients, and the B09 phase/lift multipliers may be included in \(c(V,V')\). They are not replaced by crossed-row populations.

## 4. Direct-sum form and the exact remaining normalization

The estimate is uniform in the fixed outer pair. If \(a_{U_0,U_1}\) denotes its outer physical coefficient, summing (6) in direct sum gives
\[
\boxed{
\sum_{U_0,U_1}\sum_q
\left|
\sum_{V\in\mathcal N_{0,q}(U_0)}
a_{U_0,U_1}b_V^{U_0,U_1}
\right|^2
\le
n^{3+o(1)}
\sum_{U_0,U_1}|a_{U_0,U_1}|^2.
}
\tag{7}
\]
This is the precise global linearization of the *A01 prime-color part*. It avoids selecting one common fan and does not lose the original \(1/(N_gN_h)\) factors. It is not yet the full B09 nonzero-level transfer, because the A04-to-A01 prime transport is still needed when \(\delta\ne0\).

For the B09 factorization,
\[
a_{U_0,U_1}=\mathsf B_\theta(U_0)\mathsf B_\theta(U_1),\qquad
\mathsf B_\theta(x,y)=w_xw_y e(\theta T(x,y)),
\]
so
\[
\sum_{U_0,U_1}|a_{U_0,U_1}|^2
=
\left(\sum_{U\in A^2}|\mathsf B_\theta(U)|^2\right)^2
=
\left(\sum_{x\in A}|w_x|^2\right)^4.
\tag{8}
\]
Thus the remaining normalization check is explicit rather than hidden: the main Fourier normalization must be inserted into (8), together with the exact outer/inner Bessel endpoint weights. If the normalized coefficient vector has \(\sum_x|w_x|^2=1\), (7) is at the required \(n^{3+o(1)}\) scale. Otherwise the factor in (8) must be combined with the existing outer \(n^{-4}\) and the B09 endpoint-energy estimate; it cannot be silently discarded.

**What is now closed:** the exact zero-sum anti-diagonal identity, the asymmetric one-anchor A01 vector, and sign-invariant prime synchronization on the \(\delta=0\) first-prime slice.

**What remains open:** transport the original A01 prime marks through the A04 switch on the genuinely nonzero-level \(\delta\ne0\) B09 conic; audit the global outer-pair normalization; and sum the endpoint energies with the original row weights. No unrestricted scalar-eighth bound is claimed.