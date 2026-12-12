# Cubic image broadcast and a uniform subpower saving on the original scalar eighth moment

**Proved bound; original exponent-five theorem OPEN.** Let \(M\ge3\), \(f\in\mathbb Z[X]\) have degree three, and \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\ge1\). Write
\[
 F(\theta)=\sum_{x\in A}e(\theta f(x)),\quad T_j=\int_{\mathbb T}|F|^j,\quad
 L=\log(3M),\quad \ell_M=\log(3L),\quad \ell_n=\log(3\log(3n)).
\]
Then there are constants \(C_f,c_f>0\) for which
\[
 \boxed{\displaystyle T_8\le C_f L^2 n^6
       \exp\!\left(-c_f\,\frac{\log(3n)}{\ell_M\ell_n}\right).}                  \tag{1}
\]
In particular if \(n\ge M^\eta\) for a fixed \(\eta>0\) and \(n\) is sufficiently large in terms of \(\eta,f\), this gives \(n^6\exp(-c'_f\log n/(\log\log n)^2)\). It **beats every fixed power of log** there but is not a fixed-power improvement on the exponent six. No concentration, same-prime eligibility, recut, height balance, pure-cube assumption or hypothesis on the amplitude is imposed. This is not an asymptotic lower bound or a priority claim.

The proof couples two different inputs. First we adapt [Lewko, arXiv:2612.14190v1, Lemma 2.2 and §3](https://arxiv.org/pdf/2612.14190v1) on the **squares** to the images of general integral cubics, including the nonmonomial case. It gives a uniform logarithmic fourth moment instead of the maximum-divisor loss. Then we use the [direct physical dual occupancy bound](original-physical-dual-sieve-near-log-rank.md) with quantitative inverse additive theory. We give the complete bridge, since the familiar \(M^{o(1)}\) loss in the first step would swallow the entire gain in (1).

## 1. The image of an actual cubic modulo good primes

Write \(f(x)=a x^3+b x^2+c x+e_0\). For \(p>3\) not dividing \(a\), the identity
\[
 27a^2 f(x)=(3ax+b)^3+\kappa(3ax+b)+27a^2 e_0-9abc+2b^3,\qquad
 \kappa=9ac-3b^2
\]
reduces the image to that of \(g(x)=x^3+\kappa x\), up to an invertible output affine map. Take \(p\equiv1\bmod 3\) and also omit primes dividing \(\kappa\) if \(\kappa\ne0\). Denote the image of \(f\) by \(I_p\). Uniformly on these primes,
\[
 |I_p|\le 3p/4,\qquad
 \left|\sum_{t\in I_p} e_p(jt)\right|\le 2\sqrt p\qquad (p\nmid j),             \tag{2}
\]
where \(e_p(z)=e(z/p)\). It suffices to prove these for \(g\).

If \(\kappa=0\), writing \(R(t)=|\{x\bmod p:g(x)=t\}|\), we have
\(1_{\operatorname{im}g}=(R+2\mathbf1_{\{0\}})/3\). Thus the size is \((p+2)/3\), and the nonzero Fourier sums satisfy (2) by the cubic exponential sum bound (or two Gauss sums). If \(\kappa\ne0\), let \(\chi\) be the quadratic character with \(\chi(0)=0\) and let \(\Delta(t)=-4\kappa^3-27t^2\). Now
\[
                 3\cdot 1_{\operatorname{im}g}(t)=R(t)+1-\chi(\Delta(t)).     \tag{3}
\]
For distinct roots Frobenius acts on the Vandermonde by its sign, which is the character of its square. The three possible pairs \((R,\chi)\) are \((0,1),(1,-1),(3,1)\). At discriminant zero there is a double but not triple root, so Frobenius fixes both distinct roots and the pair is \((2,0)\). This checks (3) **at every value**.

The quadratic character sum at zero frequency is \(-\chi(-27)\) by completing the square (or counting the solutions of a difference of squares equal to a nonzero constant). This gives size \((2p+\chi(-27))/3\le3p/4\). For \(p\nmid j\), the unnormalized Fourier transform of \(R\) has modulus at most \(2\sqrt p\) by [Weil's polynomial bound](https://doi.org/10.1073/pnas.34.5.204). The other term has the exact expression
\[
       \sum_t\chi(\Delta(t)) e_p(jt)
          =\chi(-27)\sum_{v\in\mathbb F_p^\times}
                e_p\!\left(-4\kappa^3 v+\frac{j^2}{108v}\right).
\]
Indeed expand the character by a Gauss sum and then complete the quadratic sum in \(t\); the two Gauss sums cancel. Both parameters on the right are nonzero. [Weil's Kloosterman bound](https://doi.org/10.1073/pnas.34.5.204) again gives \(2\sqrt p\), proving (2). The affine change only permutes nonzero frequencies and changes a phase. In particular we have not treated a cubic with linear term as a multiplicative subgroup.

## 2. A fourth moment with arbitrary weights

For any trigonometric polynomial \(G\) supported on \(f([-M,M]\cap\mathbb Z)\), including arbitrary complex coefficients and repeated roots aggregated by frequency,
\[
                  \int |G|^4\ \ll_f L^2\left(\int |G|^2\right)^2.           \tag{4}
\]
Indeed multiply each Fourier coefficient by \(1_{I_p}\) on its residue, expand this periodic multiplier and move its mean to the other side. By (2)
\[
              |G(t)|\le {8\over\sqrt p}
                         \sum_{j=1}^{p-1}|G(t+j/p)|
                         \le 8\sqrt p\, A_p|G|(t),                       \tag{5}
\]
where \(A_p h=p^{-1}\sum_{j=0}^{p-1}h(t+j/p)\). This is the pointwise broadcasting step. We include the remaining square-function argument to specify the loss.

Normalize \(\|G\|_2=1\), take an integer \(D\asymp_f M^3\) strictly above the Fourier degree, and put \(K_D(t)=D^{-1}|\sum_{j=0}^{D-1} e(jt)|^2\). Then \(G=(2K_{2D}-K_D)*G\), so \(h=(2K_{2D}+K_D)*|G|\ge |G|\) has degree below \(2D\) and \(\|h\|_2\le3\). For dyadic \(\lambda\) above a fixed threshold depending only on \(f\), take the good primes \(\mathcal P_\lambda\) in
\[
                  \frac{\lambda^2}{2\cdot64^2}<p\le\frac{\lambda^2}{64^2}.
\]
The prime number theorem in the fixed progression \(1\bmod3\) gives \(\sum_{\mathcal P_\lambda}\log p\gg \lambda^2\), with a fixed finite exclusion. By (5), \(A_ph\ge8\) on \(\{|G|\ge\lambda\}\). Hence for
\[
               D_\lambda=\sum_{p\in\mathcal P_\lambda}
                        (\log p)(A_p h-\textstyle\int h)
\]
we have \(\lambda^4 |\{|G|\ge\lambda\}|\ll\|D_\lambda\|_2^2\). The prime windows are disjoint. Parseval now gives
\[
 \sum_\lambda\|D_\lambda\|_2^2
   =\sum_{0<|m|<2D}|\widehat h(m)|^2
          \sum_\lambda\left(\sum_{\substack{p\in\mathcal P_\lambda\\p\mid m}}
                       \log p\right)^2
   \le (\log(2D))^2\|h\|_2^2 .
\]
Summing dyadic layers, and adding the bounded low range, proves (4). In particular \(\int |F|^2\le3n\), since any score has at most three roots. Thus \(T_4\ll_f n^2 L^2\). No divisor maximum, Riemann hypothesis or claim of optimal fourth-moment logarithm is used.

## 3. An inverse inequality at the true moment ratio

Set \(t_j=T_j/n^j\) and \(\rho=t_{32}/t_8\in(0,1]\). For \(s=\log(3/\rho)\) we claim
\[
                    t_8 \le n^{-3}\exp\!\big(C_f s\log(2+s)\ell_M\big).       \tag{6}
\]
This is a ratio version of the [positive band argument](original-solid-high-band-constant-rank-and-true-anchors.md); it needs only **one** raw anchor and in fact no chord pruning. Write \(P\) for the probability law of \(f(X)-f(Y)\) with \(X,Y\) independent uniform on \(A\). Its Fourier transform is \(|F/n|^2\). For the probability \(Q=P^{*4}\) on actual integers, inversion and positivity give
\[
                    \|Q\|_\infty=Q(0)=t_8,\qquad
                    \|\widehat Q\|_4^4=t_{32}=\rho\, t_8 .
\]
Take \(S=\{u:Q(u)\ge\rho t_8/16\}\). Then \(|S|\le16/(\rho t_8)\), and
\(\|\widehat{Q1_{S^c}}\|_4^4\le\|Q1_{S^c}\|_1^2\|Q1_{S^c}\|_2^2\le\rho t_8/16\).
By the triangle inequality and expanding the positive energy on \(S\),
\[
          t_8^4 E_+(S)\ge\|\widehat{Q1_S}\|_4^4\ge\rho t_8/16 ,
          \quad |S|\ge(\rho/16)^{1/3}/t_8,\quad
          {|S|^3\over E_+(S)}\ll\rho^{-4}.
\]
Apply the polynomial Balog–Szemerédi–Gowers theorem, for example [Reiher–Schoen, Theorem 1.2](https://arxiv.org/abs/2308.10245) with fixed slack and the usual Ruzsa sum–difference inequality. We obtain \(B\subset S\) with \(|B|\gg \rho^{O(1)}/t_8\), \(|B+B|\ll\rho^{-O(1)}|B|\). Hence \(Q(B)\gg\rho^{O(1)}\). By fixing the other seven actual roots in this eight-fold signed convolution, one translate (allowing reflection) of \(B\) contains the scores of \(\gg n\rho^{O(1)}\) actual roots from \(A\).

By [Raghavan, arXiv:2512.11217v2, Question 1.2, Theorem 1.4 and Definition 2.6](https://arxiv.org/pdf/2512.11217v2), such an integer set is covered by at most \(\exp(O(s\log(2+s)))\) translates of a convex progression of rank \(O(s\log(2+s))\) and size at most \(\exp(O(s\log(2+s)))|B|\); the finite subgroup in the integers is zero. On a most occupied translate use [the direct lattice estimate (1)](original-physical-dual-sieve-near-log-rank.md), with its **explicit** dependence on rank, not just its little-oh corollary. Since \(|B|\le16/(\rho t_8)\), this gives
\[
                   n\le t_8^{-1/3}\exp\!\big(O_f(s\log(2+s)\ell_M)\big),
\]
which proves (6). This step uses the stated preprint theorem; for the fourth moment (4) it is unnecessary.

## 4. Combination: no assumed dominant amplitude

Choose a large fixed \(C_0(f)\) so \(t_4\le U=C_0(f)L^2/n^2\), and write \(u=\log(U/t_8)\ge0\). By Hölder, \(t_8^7\le t_4^6 t_{32}\), so \(\rho\ge\exp(-6u)\). Consequently (6) forces
\[
       \log n \le u+C_f(1+u)\log(3+u)\ell_M .
\]
In fact the left side can include \(\log(C_0 L^2)\) as well by choosing \(C_0\ge1\). Either \(u\ge\log(3n)\) already, or \(\log(3+u)\ll\ell_n\). Thus \(u\ge c_f\log(3n)/(\ell_M\ell_n)-O_f(1)\). Substituting in \(n^8 t_8=n^8 Ue^{-u}\) proves (1).

For a scale check, take \(A=[n]\), \(f=x^3\). All four-score sums lie in an interval of length \(O(n^3)\), so Cauchy gives \(\gg n^5\) actual octets. The same holds on an arbitrarily dilated copy in the pure case. This checks the fifth scale from below and uses no estimate for the moment ratio. A genuinely dispersed case \(T_8=n^{5+\delta}\), \(0<\delta<1\) fixed, is still compatible with these inequalities. They do not force a short list of true secant readings or exclude a central signed winner at that scale.
