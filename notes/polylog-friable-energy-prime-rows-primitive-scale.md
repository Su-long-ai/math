# Common primitive scale in the two distinct missing-prime difference rows

18 December 2026 UTC. **Two paid sectors of a genuine auxiliary difference count, not an upper bound for the general singleton term.** The input is the nonzero cross-term left by the [full-prime-kernel reduction](polylog-friable-energy-full-prime-kernel.md).

Freeze \(y\le C(\log V)^{3/2}\), actual old palette \(B\), the bank \(J\) of absent primes under consideration (or take \(J\setminus B\)), and \(2/3<\lambda<3/4\). When \(p\ne q\) are missing, the positive whole-circle bound on the angular quadratic pairing involves the mixed difference sequence \(R_{p,q,H}(h)=r_{pA_B(H/p)-qA_B(H/q)}(h)\). Its squared norm is exactly
\[
 \sum_h R_{p,q,H}(h)^2
   =\sum_{d\in\mathbb Z} r_{A_B(H/p)}(qd)\,r_{A_B(H/q)}(pd).
\]
Here \(r_A(h)=\#\{(x,x')\in A^2:x-x'=h\}\), and \(p,q\) being distinct primes is what recovers the common integer \(d\) on equating two differences. The term \(d=0\) is separate. The following estimates concern only true \(d\ne0\), which is never assumed smooth.

## The common scale exactly factors out

In a term write \(x-x'=qd,\ z-z'=pd\) with \(x,x'\le H/p\) and \(z,z'\le H/q\), all from the same real old stock. The common gcd \(G=(x,x',z,z')\) belongs to the old smooth palette and is prime to \(pq\), so \(G\mid d\). Divide all roots, the common difference quotient, and \(H\) by \(G\). With the same frozen cutoff, the height-weighted total through \(V\) is exactly the sum of the common-gcd-one totals through \(V/G\), each multiplied by \(G^{-\lambda}\) (an empty reduced height range contributes zero). The original Mellin fourth moment has the same common-scale convolution. Any height sector used here is imposed **after** removing \(G\).

In this primitive chart put \(r=(x,x')\) and \(s=(z,z')\). Then \(r,s\) are coprime old smooth numbers and divide \(d\), so \(d=rsk\) for an actual nonzero integer \(k\). Put \(x=ru,\ x'=ru',\ z=sv,\ z'=sv'\), and \(U=\max(u,u')\), \(W=\max(v,v')\). The two actual equations are
\[
 u-u'=q s k,\qquad v-v'=p r k,\qquad
 r U\le H/p,\quad s W\le H/q.
\]
In particular the signs must agree. Given the four primitive roots, \(|k|\) is the gcd of \(|u-u'|/q\) and \(|v-v'|/p\), and both \(r,s\) are recovered uniquely. If no common sign or indicated divisibility is possible, there is no word.

## Paid primitive height sectors

For fixed margins, either of
\[
 U\le H^{\kappa_1},\ W\le H^{\kappa_2},\quad
                      \kappa_1+\kappa_2<3\lambda/2,
 \qquad\text{or}\qquad
 \min(U,W)\le H^\kappa,\quad \kappa<3\lambda-2
\]
gives absolute height-weighted mass \(\exp(o(L))\) after summing all \(p,q,G\), \(L=\log V\). The limiting thresholds at \(\lambda=3/4\) are \(9/8\) for the sum and \(1/4\) for one short primitive pair.

For the first bound, choose the four genuine primitive roots and use the unique recovery above. Rankin at a fixed \(a>1/3\) gives \(\zeta_y(a)^4 H^{2a(\kappa_1+\kappa_2)}\). For the second, say \(U\) is short, choose \(u,u'\) in one dyadic \(U\)-bin, choose \(s\) as a positive divisor of \(|u-u'|/q\), and recover the signed \(k\). Then choose \(r\le H/(pU)\) and \(v\le H/(qs)\) from the true smooth stock; \(v'\) is forced. The bound per bin is
\[
 O_\nu\!\left(\zeta_y(a)^4 (pq)^{-a} H^{2a+\nu} U^a\right),
\]
since the divisor factor is \(O_\nu(H^\nu)\) for any fixed \(\nu>0\) and \(s^{-a}\le1\). The same count with the roles exchanged handles a short \(W\).

Choose \(a>1/3\) and \(\nu>0\) small after fixing the strict margins, absorbing the dyadic sum into the margin. Each resulting power of the reduced height \(H\) is strictly below \(\lambda\), so its \(H^{-\lambda}dH/H\) integral is uniformly bounded independently of \(V/G\), with the displayed frozen Euler factors kept explicit. The bank menu costs at most \(y^2\), \(\log\zeta_y(a)=o(L)\) and \(\sum_G G^{-\lambda}\le\zeta_y(\lambda)=\exp(o(L))\). Thus this is a uniform absolute estimate, including all reduced low heights; it is not a claim of a relative power using a local smooth cutoff. In the log-growth argument it is below any fixed logarithmic budget once the denominator is above a sufficiently large \(\exp(o(L))\) threshold; before that first crossing the logarithmic growth is already \(o(L)\).

For a genuine long difference \(|d|\ge H^{1-\epsilon}/(pq)\) in the primitive chart, \(UW\le H^2/(pqrs)=H^2|k|/(pq|d|)\). Thus the same two-height bound pays the small common primitive quotient \(|k|\le H^{3\lambda/2-1-\epsilon-\delta}\) for fixed \(\delta>0\). Its near-critical threshold without the length slack is \(1/8\).

## No deterministic support exclusion in the remaining large-height region

For a literal check take \(H=192000,\ y=42,\ p=23,\ q=29,\ d=122\), with all primes up to \(42\) except \(p,q\) in the old palette. The pairs
\[
 (x,x')=(6859,3321)=(19^3,3^4\cdot41),\qquad
 (z,z')=(5831,3025)=(7^3\cdot17,5^2\cdot11^2)
\]
obey the two exact differences and the actual short heights \(H/p,H/q\). They are primitive and their four supports are pairwise disjoint; the common quotient contains the rough prime \(61\). This is only a check against automatic incompatibility of supports or primitive rulers, not an asymptotic counterexample or an estimate for the high primitive sector. When both primitive heights are large, the counting arguments above do not provide the necessary logarithmic average.
