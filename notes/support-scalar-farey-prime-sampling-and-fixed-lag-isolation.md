# Actual scalar Farey sampling and fresh-prime isolation of old exact-lag rosters

Scope: positive scalar eighth-moment source and its existing exact-lag Fourier projection. There is no substitution of a fresh approximation denominator for an old divisor of a lag, and no claim of a literal H′/V nonprincipal lower. All denominator banks and numerator congruences below are fixed before integrating or sampling the scalar frequency.

## 1. A weighted spacing identity

Write e(u)=exp(2πiu). For finitely many complex coefficients \(a_t\), supported on integer \(|t|\le H_0\), let \(P(\theta)=\sum_t a_t e(t\theta)\), \(B=\sum_t|a_t|^2\), \(S=\sum_t|a_t|\). All heights, including \(H_0,H,D\) below, are polynomial in the ambient \(M\), and \(L=M^{o(1)}\) can include a fixed logarithm. Neither the coefficient size nor positivity of \(a_t\) is needed.

Fix any collection \(\mathcal Q\subset[1,H]\) and common shift \(\gamma\). Take the circular intervals of radius \(c/(qH)\), \(0<c\le1/2\), about \(a/q+\gamma\) for \(q\in\mathcal Q,\ 0\le a<q,\ (a,q)=1\). They overlap only at endpoints: distinct reduced fractions at denominators \(q,r\) have circular distance at least \(1/(qr)\), and \(c(q+r)/H\le1\). Their union \(I\) satisfies
\[
 \int_I |P(\theta)|^2\,d\theta=|I|B+O(cLS^2/H).                 \tag{1}
\]
Indeed, for a nonzero Fourier difference \(k\), the \(q\) contribution is
\[
  e(k\gamma)c_q(k)\int_{-c/(qH)}^{c/(qH)}e(k\eta)\,d\eta,
  \qquad c_q(k)=\sum_{d\mid(q,k)}d\mu(q/d).
\]
The absolute sum over \(q\le H\) is bounded by
\[
 \frac{2c}{H}\sum_{d\mid |k|}\sum_{j\le H/d}\frac1j
 \ll \frac{c\,\tau(|k|)\log(2H)}{H}.
\]
Expanding \(|P|^2\) gives (1); the diagonal is exactly \(B\) times the actual union length.

For the original scalar \(F(\theta)=\sum_{x\in A}u_xe(f(x)\theta)\), set \(P=|F|^4\). We have \(B=T_u\), \(S\le(\sum |u_x|)^4\). For unit weights, \(S=n^4\) exactly, and \(T=\int|F|^8\). Thus the error is \(O(cLn^8/H)\) on the unchanged eighth moment. There is no zero-lag deletion and no new moment normalization.

For \(H\ge n^3\), this error is \(O(Ln^5)\). In particular, under \(T\ge n^{5+\delta}\), primes \(q\in[H/2,H]\) supply an actual \( \asymp_c T/\log H\) mass on their disjoint arcs, by the prime number theorem and the displayed error. The integral of the nonnegative eighth power, not a count with an artificial congruence cut, is what is sampled. Conversely denominators \(q\le\varepsilon H\) have total length \(O(c\varepsilon)\) and take only \(O(c\varepsilon T+Ln^5)\) in (1). One may use radii \(1/(qH)\) for this upper bound by integrating with multiplicity (without claiming disjointness for \(c=1\)); combined with Dirichlet's approximation lemma, this pays the small-denominator part of a Dirichlet cover. When \(M\asymp n^2\), \(H\asymp M^{3/2}\) is the usual precision \(O(M^{-3})\) for the top denominator band.

## 2. Genuine numerator residues, including a \(q\)-dependent target residue

Now take a prime sub-bank \(\mathcal Q\subset[H/2,H]\), \(D<H/2\), and at every \(q\) retain actual integers \(1\le a<q\) with \(a\equiv a_q\pmod D\). The residue \(a_q\) may vary arbitrarily with \(q\). With the same arc radii and common shift, (1) still holds, now for this genuine restricted union; its length is whatever the retained fractions give. For the entire prime band and \(D=o(H)\) the length is \(\asymp c/(D\log H)\). In particular the stated positivity survives \(D\le n^{\delta-\eta}\) at \(H\asymp n^3\) if \(\delta>\eta>0\).

Here is the needed cancellation, including the one exceptional divisor test. For \(k\ne0\), write \(r_q\) for the centered residue of \(Dk\) modulo \(q\). The numerator progression geometric sum \(S_q(k)\) satisfies
\[
  q^{-1}|S_q(k)|\ll\min\bigl(D^{-1},(1+|r_q|)^{-1}\bigr).
\]
For each integer \(r\) with \(Dk-r\ne0\), at most \(L\) of the bank primes divide \(Dk-r\); the sum of \(1/(1+|r|)\) over the range is logarithmic. If \(Dk=r_q\), necessarily \(0<|Dk|\le q/2\). The progression length \(N_q\) satisfies \(DN_q=q+O(D)\). Its geometric numerator is
\[
 |1-e(kDN_q/q)|=|1-e(k(DN_q-q)/q)|\ll |k|D/q ,
\]
as is the denominator from below. Hence \(|S_q(k)|=O(1)\) in this exceptional case. Thus \(\sum_{q\in\mathcal Q}q^{-1}|S_q(k)|\ll L\), uniformly in \(k\ne0\) and the prescribed residues \(a_q\). Insert the arc integral, or omit it for sampling at the rational centers. Explicitly, on these same selected numerators,
\[
  \sum_{q\in\mathcal Q}\frac1q\sum_{a\ {\rm retained}}
                 |P(a/q+\gamma)|^2
       = B\sum_{q\in\mathcal Q} \frac{N_q}{q}+O(LS^2).           \tag{2}
\]
The proof bounds the **sum of the absolute per-\(q\) errors** by the same \(O(LS^2)\), since the geometric sum estimate is absolute before summing \(q\). This allows an arbitrary preassigned smaller prime bank without asserting that bank has adequate size. Taking the residue \(a_q=c_0q\bmod D\) is permitted, so an actually fixed rational reduction \(a/q\equiv c_0\bmod D\) also costs the stated \(D\), not an additional CRT loss. It is not an old native frequency condition transported through any arc operator.

## 3. Same positive precharged lag family and false-lag mass

Let \(a_{\rho,t}\) be the actual nonnegative row total in any already fixed label \(\rho\) (which can include the old native prime, old chart, weight class, or prescribed unary mask, with real scalar lag \(t\)). Put
\[
 B=\sum_{\rho,t}a_{\rho,t}^2,\qquad
 D_{\rm eff}=\frac{\sum_\rho(\sum_t a_{\rho,t})^2}{B}
 \quad(B>0).
\]
The formulas apply to \(\sum_\rho|\sum_t a_{\rho,t}e(t\theta)|^2\) with \(S^2\) replaced by \(B D_{\rm eff}\). For unrestricted \(a\bmod q\), one has more directly the exact identity
\[
 \frac1q\sum_{a\bmod q}\sum_\rho |P_\rho(a/q)|^2
  = B + \sum_\rho\sum_{\substack{t\ne t'\\q\mid t-t'}}a_{\rho,t}a_{\rho,t'}.       \tag{3}
\]
The false-lag term is nonnegative. Its sum over distinct bank primes is at most \(L B D_{\rm eff}\), by the divisor bound on each nonzero exact difference, uniformly in all earlier labels. Consequently for all but \(O(LD_{\rm eff}/\epsilon)\) of the bank primes it is \(\le\epsilon B\). Discarding finitely many named primes, e.g. those equal to an earlier prime, is harmless if the comparison initially leaves enough primes. Equation (2) provides the corresponding absolute-error comparison when a numerator progression is needed; the nonnegative false-lag identity itself is only for the full \(a\bmod q\).

As a scale example, in one actual old \(p\mid t\) bin with \(p\asymp n\), take \(a_{p,t}\le R_t\), where \(R_t\) is the true four-root signed-lag histogram, and suppose \(\sum_t a_{p,t}^2\ge n^{4+\delta}\) and \(\sum_t a_{p,t}\le Ln^3\). The latter is the ordinary \(E_4\bmod p\) cap, and follows for typical such primes by the nonzero difference/divisor average plus the exact binary divisor cap; it is a hypothesis for a selected \(p\), not a consequence merely of \(p\mid t\). Here \(D_{\rm eff}\ll Ln^{2-\delta}\), so a fresh band \(q\asymp n^2\) has asymptotically negligible false-lag mass relative to \(B\) on most \(q\). The same reasoning works equally for a family of old bins with the displayed pooled \(D_{\rm eff}\). No resampling of the old rows is needed.

The completion in (3) equates **two** lags modulo \(q\); it does not force \(q\mid t\). Deliberately retaining only one numerator, a pair-dependent center, a moving \(D\) with no common modulus bound, or a nonseparable native edge mask without its own Fourier expansion is not part of this splice. In particular, good fresh alias control is not itself a comparison with a signed B09 operator, and neither (1) nor (3) improves the unrestricted scalar estimate without an additional source-specific bound on the same samples.
