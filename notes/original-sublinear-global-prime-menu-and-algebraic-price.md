# A sublinear *global* menu of superlinear primes and a positive-power algebraic pricing test

Previously the [one common test on three physical re-cuts](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md) had a fixed torsion exponent and a full superlinear prime bank. Here there is a **single global progression**, written before any individual record is read. Its candidate prime list has fewer than \(n^{1-c}\) entries even though every prime is larger than \(n^{1+c'}\). On it the original stock supplies \(\gg T\) **prime–record incidences** of a common, genuinely nonrational torsion type of growing prime order. We also give a nonvacuous five-root price for imposing one extra q-independent polynomial prediction on the remaining chord mate, even if its degree and bit height grow as a small power of \(n\). No hypothesis forces such a prediction on all excess, and neither result proves \(T\ll M^{o(1)}n^5\).

Use \(T>n^{5+\delta}, M\le n^C\), the same one-sign injective tail, \(L=M^{o(1)}\), same rational \(V\), and original chord scores \(a+e=b+c\) as in the cited note. All exponents below are fixed. Choose \(0<\mu<\nu<\epsilon\) with \(6\epsilon<\min(\delta,1)\) (shrinking them further is harmless). Set \(X=n^\epsilon\). Choose a prime \(P\) in \([X,2X]\) once for the entire input. Measure only
\[
     \mathcal Q_P=\{ n^{1+\mu}<q\le n^{1+\nu}:q\text{ prime},\ q=1\bmod P\}.
\]
Even listing *all integers* in the progression gives \(|\mathcal Q_P|\ll n^{1+\nu-\epsilon}\). For a suitable \(P\), on the actual original product, there are \(\gg_{\mu,\nu}T\) incidences with \(\operatorname{ord}_q(V)=P\), all eight raw endpoints distinct and individually \(f(A)\)-isolated modulo \(q\). In particular the data yield \(\gg T/P\) distinct actual records, **not** an \(n\)-independent positive proportion. There is no selected phase value besides nonidentity \(P\)-torsion, and the candidate subgroup has \(P\), not \(O(1)\), elements. The smaller global name menu has a corresponding local residue cost.

### Why one thinner progression still has genuine positive supply

Average uniformly over the \(\asymp X/\log X\) primes \(P\in[X,2X]\). In a full exact \(D\)-roster of \(U\ge n^{1+\gamma}\) true rows, \(\nu<\gamma<\delta\), use \(J_D(g)=\rho(g)/\rho(g-D)\). For \(q\in\mathcal Q_P\) the ordinary \(P\)-power Cauchy bound is \(P(U-m_q)^2/(q-1)\), where \(m_q\) counts the unusable rows. The average harmonic budget is
\[
 {\mathbb E}_P\sum_{q\in\mathcal Q_P}P/(q-1)
       =\log((1+\nu)/(1+\mu))+o(1).
\]
This follows from the [Bombieri–Vinogradov theorem, Theorem 17.1](https://kskedlaya.org/ant/chap-bombieri.html), not a prime number theorem for an arbitrarily specified power-sized modulus. In fact the average weight \(P/\#\{P\}\ll\log n\); for every \(y\) from the lower to the upper bank endpoint, \(2X<y^{1/2-c_0}\). Partial summation of the aggregated prime-count discrepancy is \(o(1)\), by taking the log-saving in Bombieri–Vinogradov sufficiently large; prime powers when passing from \(\psi\) to \(\pi\) are harmless since \(2X\ll y^{1/2-c_0}\). The mean main term uses \(P/(P-1)=1+o(1)\).

It is important that this mean may be much **smaller than one**. One must not simply subtract a worst-case \(O(1)\) vacuous primes per pair. The following losses are smaller *in the same average over \(P\)*.

* Each row has \(O_{C,f}(n)\) possible primes in the broad bank where a nonzero attached unit fails or an endpoint has a residue collision in \(f(A)\). For any one such \(q\), \(q-1\) has \(O_\epsilon(1)\) prime factors in \([X,2X]\); hence \(\mathbb E_P(P1_{P\mid q-1})=O_\epsilon(\log n)\). The change to the harmonic weighted row-product bound is \(O(U^2 n^{-\mu}\log n)\), not \(O(PU^2 n^{-\mu})\).
* Exact \(V=1\) costs \(O(LU)\) pairs per prime by the nonconstant degree-two \(J_D\) (and true binary-score lifts). Even the worst-case crude number of primes in the progression is \(O(n^{1+\nu-\epsilon})=o(U/L)\). Remove this case before counting finite prime attachments.
* For each remaining pair, the identity residue \(V=1\bmod q\) requires \(q\mid 2KDts\ne0\), hence only \(O_C(1)\) primes in the entire superlinear bank. Each such prime is in the random progression with probability \(O_\epsilon((\log n)/X)\). Their expected total across the roster is \(o(U^2)\). The same argument discards any other bounded pair-dependent prime list.
* Summing over thick rosters still gives the stated mean lower bound on a constant multiple of full \(T\); the total raw mass of thinner rosters is \(O(n^{5+\gamma})\). For nonidentity \(V\), each actual pair has at most \(O_C(P)\) possible \(q\)'s by the height of the numerator of \(V^P-1\). Thus repeated-root gates of raw cost \(O(Ln^2\sqrt T)\) lose \(o(T)\) in incidence weight since \(\epsilon<1/6\). Fixed score-zero terms were removed from the full rosters separately as in the earlier gate. Some *one* \(P\) works after summation; not claimed that it works separately for every prescribed old masked sample.

### The five-root high-order test

Write the three subordinate directed scores as \(u=b,v=c,z=-e\), so \(a=u+v+z\). Freeze the two **complete actual chords** of \(u,v\), and one actual head \(h\) of the chord with score \(z=f(h)-f(y)\), i.e. exactly five physical roots. The reduced rational function of the missing actual tail \(y\) is
\[
 R(y)=\frac{\rho(u+v+f(h)-f(y))}
             {\rho(u)\rho(v)\rho(f(h)-f(y))}=\frac{N(y)}{B(y)} .
\]
The case \(u+v=0\) gives \(V=1\); on a live mark also \(q\nmid u+v\). The linear factors before composing with the cubic are disjoint in characteristic zero since \(0<|u+v|<2K\) and \(K\pm u,K\pm v\ne0\); hence \(N,B\) of degree at most six are coprime over characteristic zero. On the eligible chart the modular function in \(z\) is nonconstant of degree at most two (include the unit chart or exclude the finitely many fixed-prefix degeneracies \(q\mid 2K, K\pm u,K\pm v, u+v\); even if a numerator and denominator cancel a root at \(u+v=\pm2K\bmod q\), the remaining function is still nonconstant). Its composition with \(f(h)-f(y)\) accordingly has at most \(6P\) possible \(y\bmod q\) in the common bucket.

After knowing exactly these five roots, \(A\), and \(P\), but **not** \(q\) or \(y\), let a rule supply up to \(X\) nonzero integer polynomials \(F(Y)\), each of degree at most \(X/3\), and log coefficient height at most \(X\log(2M)\). All incidences on which at least one such polynomial vanishes **modulo the marked prime** cost at most
\[
                      L n^5 X^4=o(T).
\]
This rules out genuine modular predictions, not only exact solutions in a small list. For a constant polynomial simply use its nonzero value as certificate; otherwise consider
\[
                G_P(Y)=\sum_{i=0}^{P-1}N(Y)^i B(Y)^{P-1-i}.
\]
The integer \(\operatorname{Res}_Y(F,G_P)\) is **always nonzero**. Every characteristic-zero root \(\alpha\) of \(F\) has degree at most \(X/3<P-1\). If \(B(\alpha)=0\), coprimality implies \(G_P(\alpha)\ne0\). Otherwise \(G_P(\alpha)=0\) would put a primitive \(P\)-th root of unity in \(\mathbb Q(\alpha)\), impossible since its degree is \(P-1\). Thus a true mark of the extra forecast names the prime from the five-root prefix: the resultant is divisible by \(q\) (also when the polynomial's contents acquire a factor \(q\)). There are \(O(X^2)\) possible bank primes per polynomial by the Sylvester determinant / Hadamard inequality: degrees \(O(X),O(P)\), log heights \(O(X\log(2M)),O(P\log(2M))\), \(P\asymp X\). Each prime allows \(O(P)\) actual tails since \(f(A)\)-isolation implies residue injection for eligible tails. The final chord's exact nonzero score has \(L\) true lifts. Sum over \(n^5\) prefixes and \(X\) polynomials. No step presumes that the forecasting coefficient functions have low degree *in the known roots*; only the output complexity and pre-prime order matter.

The [rainbow-cycle extraction](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md) also survives this change **on the priced-forecast complement**. Its total vertex ledger replaces \(O(k n^4\#q)\) by \(O(P n^4|\mathcal Q_P|)=O(n^{5+\nu})\). Declaring additional edges ineligible after the verified lower does not fabricate row products. The explicit per-cell endpoint/color argument is otherwise unchanged. This supplies a common marked stock with no successful forecast from any *one fixed family of such rules* (finite many/negligibly budgeted families may also be taken). It is not a simultaneous avoidance claim over every imaginable after-the-fact rule.

Open task: obtain a compulsory low-complexity condition on the missing tail, or global pricing on its actual complete residual set, **on this precise source**. A sole known Walsh surface on \((j,k,G)\) at fixed level need not give any polynomial in the remaining tail after the five-root reveal: the other chord gap is still free. Knowing one full chord in that surface instead may leave the surface's level unknown. Neither singly frozen workaround is a proof.

Regression: `experiments/original-high-order-five-root-resultant.py` verifies a true nonidentity order-23 record at \(q=47\). The prefix \((29,40;2,9;42)\) and the single polynomial \(Y^2+20\) form a nonzero 10,411-bit integer receipt divisible by 47. The true tail 11 makes the polynomial 141, *not* zero in the integers.
