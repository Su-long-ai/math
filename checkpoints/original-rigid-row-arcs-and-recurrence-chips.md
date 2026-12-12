# Rigid-row short arcs and multiplicative recurrence chips

**Conditional obstruction on the actual near-six rows; the unrestricted scalar moment remains open.**
Use the hypotheses and notation of [the proven second-digit lift](original-rigid-second-digit-lifts-and-cube-exclusion.md), in particular one good row and one color, \(x=r+pt\), \(u=t\bmod p\), and the implication
\[
 \Delta t=0\bmod p,\quad |\Delta t^2|_p\le R
 \ \Longrightarrow\ 
 \Delta t=0,\quad \Delta t^2=0\bmod p,\quad\Delta f(x)=0.             \tag{1}
\]
Here each comparison uses two equal-length lists, repetitions allowed, and \(R<p/2\) is the positive radius from that result. The signed sums \(\Delta t^2,\Delta j^2\) mean differences of second moments, not squares of the differences. Set \(A=[X^3]f\) and \(B_r=3Ar+[X^2]f\), both nonzero modulo the good prime \(p\). This note gives tests of supplied structure in the same true row, not a reason why any host must have it.

## 1. Short quadratic-metric arcs

Take \(d\ne0\bmod p\), \(u_0\in\mathbb F_p\) and a modular progression \(u_0+d[1,L]\) with
\[
                    \ell L^2 |d^2|_p\ \le R,                                \tag{2}
\]
where \(\ell\ge3\) is the list-length cap in (1). Let \(J\) be its actual hit indices in this one color and \(V=|J|\). The hits are distinct, since (2) forces \(L<p\). For any equal-length comparison of indices with \(\Delta j=0\) **over the integers**, \(\Delta t=0\bmod p\) and
\(\Delta t^2=d^2\Delta j^2\bmod p\), of least residue at most \(R\). Thus (1) implies \(\Delta j^2=0\bmod p\), which is \(\Delta j^2=0\) over the integers by (2). For three-fold sums, the two integer moments then have support at most \(3L\), there being only so many first moments. The weighted critical quadratic Vinogradov bound gives energy \(O_\epsilon(L^\epsilon V^3)\); Cauchy forces support \(\gg_\epsilon V^3/L^\epsilon\). In particular
\[
                              V\ll_\epsilon L^{1/3+\epsilon}.                 \tag{3}
\]
The quadratic and cubic critical weighted bounds used here and below follow directly from the moment-curve decoupling theorem (use indicator coefficients and period averaging, as in §4 of the rigid-lift checkpoint). No finite-field version of the critical weighted estimate is being assumed.

## 2. A preselected stride bank and all the true mixed moments

After selecting \(p\) but **before** reading \(r\), specify an arbitrary list \(\mathcal D\subset\mathbb F_p^\times\) of strides and a uniform length cap \(L_0\ge1\). Let \(Z=1+H+L_0\), where \(H=1+M/p^2\) as in the base result. If
\[
 \mathcal E:=|\mathcal D|\bigl(L_0^4 Z+L_0^2 Z^3\bigr)=o(p),                 \tag{4}
\]
with \(\ell\ge6\), then removing at most \(O_{f,\ell}(\mathcal E)\) extra residues \(r\), uniformly in the start \(u_0\), gives
\[
                              V\ll_\epsilon L^{1/6+\epsilon}                 \tag{5}
\]
for every \(L\le L_0,\ d\in\mathcal D\) meeting (2). More precisely, for a true hit write
\[
              t=\underline u_0+\underline d\,j+p v,\qquad
              x=x_0+p(\underline d\,j+p v),\qquad x_0=r+p\underline u_0 .
\]
Use \(0\le\underline u_0<p\) and \(|\underline d|\le p/2\) as integer representatives. Here \(v\) is a **true** integer, \(|v|\ll Z\), not a free receiver. In every same-\(\sum j\) comparison of at most \(\ell\) hits all mixed moments \(j^a v^b\), \(1\le a+b\le3\), agree over the integers.

Indeed (1) and (2) first give \(\Delta v=\Delta j^2=\Delta f=0\). Expand the last equality as a polynomial at \(x_0\) and divide by \(p^3\). The leading residual congruence, after canceling the unit \(\underline d\), is
\[
                  2B_r\Delta(jv)+A d^2\Delta j^3=0\bmod p .
\]
For every \(d\in\mathcal D\), exclude roots \(r\) of this polynomial for every nonzero integer pair in the universal ranges \(O_\ell(L_0 Z)\) and \(O_\ell(L_0^3)\). If the coefficient of \(B_r\) is nonzero, there is at most one root; if it is zero, the nonzero constant has no root. Each box magnitude is \(o(p)\) by (4); thus the count is \(O_\ell(|\mathcal D| L_0^4 Z)\). Both moments now agree in the integers. Already this proves (5) by applying the weighted cubic Vinogradov bound to six-fold tuples; their three-moment support is at most \(6L\).

For the stated full mixed conclusion, the next exact equality is
\[
    B_{x_0}\Delta v^2+3A\underline d^{\,2}\Delta(j^2v)
       +3A p\underline d\,\Delta(jv^2)+A p^2\Delta v^3=0 .
\]
The same \(r\)-removal argument modulo \(p\) uses two ranges \(O_\ell(Z^2)\) and \(O_\ell(L_0^2 Z)\), for \(O_\ell(|\mathcal D|L_0^2 Z^3)\) removals, since \(B_{x_0}=B_r\bmod p\). The first two differences vanish exactly. Then divide by \(p\) and use \(\Delta(jv^2)=o(p)\) to force its exact vanishing, and the final \(\Delta v^3=0\) follows from the equation over the integers. The excluded set works before any start or hit is chosen. If (4) has a fixed power margin, the loss in original roots is power-small by the raw-row Cauchy bound in the base result. For fixed \(L_0\le m^C\), \(C\) constant, and a subpower stride bank, this is possible with \(\beta\) sufficiently close to one; \(d=1\) then satisfies (2) throughout. The assertion is not about all adaptive directions at this stronger exponent.

## 3. Fixed multiplicative chips

Fix a nonzero algebraic integer \(q\) that is not a root of unity, and \(h\ge1\). Let \(\mathcal R\) be the set of distinct algebraic numbers \(\sigma(q)^i\) for all conjugates and \(0\le i\le2h\), and \(\mathcal P\) the set of distinct triple products of members of \(\mathcal R\) (including the shorter products since \(1\in\mathcal R\)). Put \(N=|\mathcal P|\). All of these depend only on \(q,h\), and their monic root polynomials are integral. Let \(p\) be large enough, split enough that one conjugate root \(\bar q\) exists in \(\mathbb F_p\), and avoid primes where two distinct members of \(\mathcal R\) have the same reduction or any member vanishes. The exceptional finite list depends only on \(q,h\). Increase the cap \(\ell\) in (1) once, to at least half the sum of the absolute values of the integer coefficients of \(\prod_{\rho\in\mathcal R}(E-\rho)\).

Then \(U\) **cannot** contain all \(N\) consecutive terms \(u_j=P(\bar q^j)\) for any \(P\in\mathbb F_p[X]\) of degree exactly \(h\). Repetitions are allowed. The operator with the indicated root polynomial (where \(E\) is the forward shift) annihilates both \(P(\bar q^j)\) and its square and its coefficients sum to zero thanks to the root \(1\). Thus every instance applies (1) to the corresponding actual indices. Both the true \(t_j\) and \(f(r+pt_j)\) satisfy that same exact recurrence throughout the available block. Extend those two sequences by the recurrence to all \(j\ge0\).

Over the splitting field, the first extended sequence is a linear combination \(\sum_{\rho\in\mathcal R} c_\rho\rho^j\). The coefficients are integral at primes over \(p\), by the unit Vandermonde on the first \(|\mathcal R|\) terms. In reduction the component at \(\bar q^h\) is nonzero. Rationality of the extended sequence means all conjugates of \(q^h\) have nonzero coefficients, including one of complex modulus \(M_q^h\), where \(M_q=\max_\sigma|\sigma(q)|>1\) by Kronecker's theorem. In particular the true sequence has exponential limsup rate at least \(M_q^h\); for a finite sum of distinct exponentials this follows by ordinary Cesàro orthogonality of the top-modulus phases. Its exact cubic score sequence has exponential limsup rate at least \(M_q^{3h}\). On the other hand, the cubic score of the extended \(t\)-sequence satisfies the recurrence with roots \(\mathcal P\); the second extended sequence also satisfies it because \(\mathcal R\subset\mathcal P\). They agree for the first \(N\) terms, so they coincide identically. This contradicts the upper rate \(M_q^{2h}\) for the second sequence.

For a fixed rational \(q\ne0,\pm1\) there is a shorter elementary version: \(\mathcal R=\{1,q,\ldots,q^{2h}\}\), \(\mathcal P=\{1,q,\ldots,q^{6h}\}\), clear fixed denominators in the first recurrence. Its lift \(t_j\) is a polynomial in \(q^j\) of degree at least \(h\), by the unit Vandermonde. Its cubic cannot agree at \(6h+1\) distinct rational nodes with a polynomial of degree at most \(2h\). In particular any seven-term geometric chip of a fixed nontrivial rational ratio and nonzero initial value is excluded. The cap \(\ell\) is allowed to depend on that ratio; this is not an obstruction for all ratios chosen from \(\mathbb F_p\) after seeing \(U\).

**Limits.** These bounds need a true short arc or bounded-family recurrence in a single known rigid row. Very sparse digit sets can lack all these chips and may have no crowded short arcs. The proof supplies no chip on the original octet stock and does not prove an arbitrary-input moment bound.
