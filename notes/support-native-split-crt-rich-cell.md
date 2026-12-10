# A physically dense two-shore cell at the same two native cubic factors

**Strongest form:** the [full two-factor refinement](#stronger-the-full-two-factor-crt-cell-has-no-other-possible-lag-at-all) has both effective native divisors of size \(n^3\), product beyond the whole physical lag range, and a root-private rectangle of size \(n^{1/4-o(1)}\) per shore.

This is a **pointwise obstruction**, not an aggregate counterexample to the sparse cubic eighth moment. The native two-modulus split, the actual lag, the two actual pivots, all six raw leaves, and every entry of the rectangle below are from the same true integer equality set.

Fix \(0<\eta<1\). There are positive integer alphabets \(A\subset[1,M]\) of size \(n\asymp \sqrt M\) with \(T_8(A)=n^{5+o(1)}\) and two distinct positive roots \(b,b'\in A\) with the following property. A single nonzero actual native four-root lag \(t\), also with \(t'=t+b'^3-b^3\ne0\), has coprime odd-valuation marks \(q_1,q_2\) on \(t,t'\) (excluding the entire support of \(c=b'^3-b^3\)). Each mark contains a physical squarefree divisor \(\gg n^{1+\eta}\) prime to the derivatives at all eight used raw slots, including the two pivots. For each of the two natural shores there is a list of \(m\ge n^{(1-\eta)/4-o(1)}\) distinct residue triples; the list is injective even after projecting to **either** genuine factor, and all its actual raw triples can be taken jointly root-private. Every edge of the full \(m\times m\) rectangle is a genuine original octet on the same \(b,b',t,q_1,q_2\), with eight distinct positive roots.

Consequently the rectangular complete mask has counting \(\ell^2\)-operator norm \(m\) and requires \(m\) partial bijections to cover. This is true at the very moduli depending on the physical lag and pivots, not in a synthetic finite field. The statement even holds with the full odd kernels in place of their designated divisors, since projection to each designated divisor was already injective. It directly bars a universal subpower maximum-support or pointwise low-label conclusion from native split + effective derivative + true sixths alone. The constructed rectangle's mass is only \(m^2\), so this does not bar aggregation using many different coupled levels, nor does it assert that the entire alphabet's endpoint mass lies in the rectangle.

## The native split

Write \(U=2^j\). For a positive integer \(w\), set
\[
\begin{split}
a&=36w^2-28w+6,\qquad d=3w^2+7w-3,\\
b_0&=30w^2-20w+4,\qquad b'_0=27w^2-25w+5.
\end{split}
\]
The identity \(a^3+d^3=b_0^3+(b'_0)^3\) is [the Ramanujan quadratic taxicab identity](https://link.springer.com/article/10.1007/s40993-016-0058-2) at homogeneous arguments \((-2w+1,w)\); it can also be checked by expansion. For large \(w\) all four values are positive and pairwise distinct. Put \(b=U^4b_0,\ b'=U^4 b'_0\) and
\[
 t=U^{12}(b_0^3-a^3),\qquad t'=U^{12}((b'_0)^3-a^3),\qquad c=t'-t.
\]
The designated factors are
\[
 d_1=(3w-1)(w-1)=|b_0-a|/2,\qquad
 d_2=9w^2-3w+1=|b'_0-a|.
\]
Let \(S=\{2,3,5,7,13\}\) and restrict to \(w\equiv0\bmod\prod_{p\in S}p\). Choose \(w\) so \(3w-1,w-1,d_2\) are squarefree. The factors are all prime to \(S\). As shown next, \(d_1,d_2\) are then coprime and squarefree, and every prime of \(d_i\) divides exactly once its selected lag and does not divide \(c\) or any of \(a,d,b_0,b'_0\).

For explicit coprimality, if \(p\mid d_1d_2\), then \(p\nmid w\). In the dehomogenized variable \(T=(-2w+1)/w\), a root of \(d_1\) has \(T=1\) or \(-1\). The respective values of \((A,D,B,C)\) of the four unhomogenized forms are \((6,-3,6,-3)\) and \((14,7,14,7)\), so the other lag, both scale multipliers, and the residual quadratic cofactor of the designated lag are nonzero away from \(S\). The two linear factors of \(d_1\) share only primes dividing 2. At a root of \(d_2\), \(T^2+T+7=0\), and \((A,D,B,C)\) reduce to \((-38-10T,26-2T,-22-8T,-38-10T)\). The norms of \(A,D,B\) in this quadratic algebra are \(1764,756,756\), and \(B^3-A^3\) reduces to \(864(-3+25T)\), with the last factor of norm \(4459=7^3\cdot13\). This verifies the same claims for \(d_2\), including exclusion of common support with the other lag.

To see that these \(w\) exist in every sufficiently large dyad, a direct squarefree sieve suffices. At a fixed cutoff \(R\), finitely many odd-square exclusions on the progression give density
\[
 \frac{1}{\prod_{p\in S}p}\prod_{\substack{p\le R\\p\notin S}}
 \left(1-\frac{\rho(p^2)}{p^2}\right),
 \qquad \rho(p^2)\le4.
\]
The limiting product is positive. For \(R<p\le X^{2/3}\), the number of \(w\in[X,2X]\) hit by a square is \(O(X/R+X^{2/3})\). The linears cannot have a bigger square divisor. For a larger prime square in \(d_2\), write \(d_2=mp^2\), so \(m\ll X^{2/3}\) and
\[
 (18w-3)^2-m(6p)^2=-27.
\]
For nonsquare \(m\), the algebraic integer \(18w-3+6p\sqrt m\) has norm \(-27\). Its principal ideal is one of an absolute bounded number dividing \((27)\); in each ideal the unit multiples in this polynomial archimedean window number \(O(\log X)\), uniformly over the real quadratic fields. This follows from the absolute gap above 1 for positive real quadratic units and the nonzero fixed product of conjugates. For \(m\) a square simply factor the difference of squares. Thus the large-prime tail has \(O(X^{2/3}\log X)\) exceptions. Choose \(R\) fixed and sufficiently large; the prescribed dyadic squarefree stock has positive density.

## The same exact \(t\) gives the complete two-shore cell

Take \(k=2(1+\eta)/(1-\eta)>2\) and choose the above \(w\asymp U^k\). For integer \(h\in[U/20,U/10]\) put
\[
 p_h=9h^4,\quad v_h=U^4+9Uh^3,\quad r_h=3U^3h+9h^4.
\]
The Mahler identity \(p_h^3+v_h^3-r_h^3=U^{12}\) follows by expansion. For left shore use triples \((ar_h,ap_h,av_h)\), and for right shore \((dr_j,dp_j,dv_j)\). Read the first coordinate positively and the last two negatively:
\[
 b^3+(ar_h)^3-(ap_h)^3-(av_h)^3=t,\qquad
 (b')^3+(dr_j)^3-(dp_j)^3-(dv_j)^3=-t.
\]
Swapping the two positive pivots makes the left lag literally \(t'\). No score shift or modulus is assigned before checking this identity.

Each \(p\mid d_1d_2\) is prime to \(2\cdot3\,Uad\), and for the derivative \(3x^2\) none of the roots from one parameter is bad except when
\[
             h\,(U^3+9h^3)\,(U^3+3h^3)\equiv0\bmod p.
\]
There are at most seven prohibited classes. Full inclusion-exclusion and CRT in \(h\) leave \(U^{1-o(1)}\) choices, since the product of the local densities is \(\ge(1-7/11)^{\omega(d_1d_2)}=U^{-o(1)}\) and the sum of the residue errors is \(\le8^{\omega(d_1d_2)}=U^{o(1)}\). Neither the large product nor the size of an individual prime requires truncation. Each coordinate is strictly increasing in \(h\), and within each triple \(p_h<r_h<v_h\). Fixing any physical root rules out only boundedly many parameters per shore; the same applies to both pivots. Hence choose two lists of common size \(m=U^{1-o(1)}\) whose raw triples are jointly root-private and avoid the pivots. For either \(i\), every coordinate is injective in the selected parameters modulo \(d_i\) within each shore: the multiplier \(a\) or \(d\) is a unit, while the unmultiplied coordinate span is \(O(U^4)<d_i\). This proves the full-cell statement for quotient labels under the two separate native moduli and under their product.

Finally put \(N=8U^2w\), \(M=N^2\), and add the \(N\)-root core \(N[1,N]\). All constructed roots lie in \([1,M]\). The total count \(n=N+O(U)\) satisfies \(d_i\gg w^2\asymp n^{1+\eta}\), \(m=n^{(1-\eta)/4-o(1)}\), and \(q_1q_2\ge d_1d_2>2M\) for sufficiently large \(U\). Thus the actual six input leaves modulo the product are singletons. Modulo either individual mark, each used leaf also meets the usual derivative-reduced horizontal-level sixth criterion, since its effective modulus is \(\ge d_i\) and its raw index width is \(O(1+M/q_i)\ll d_i\). For the endpoint moment, core dilation does not change its energy; Cauchy on its \(O(N^3)\) rescaled fourfold sums gives \(\gg N^5\), and classical cubic Hua gives \(\ll_\epsilon N^{5+\epsilon}\). The \(O(U)\) extra roots contribute at most \(O(U^7)\) alone by fixing seven coordinates, so Minkowski proves the upper for the complete actual alphabet. The core just calibrates the ambient endpoint and plays no part in constructing the rectangle.


## Stronger: the full two-factor CRT cell has no other possible lag at all

Both **entire** dehomogenized selected lags factor into distinct linear or quadratic polynomials:
\[
\begin{aligned}
 B^3-A^3
   &= -8(T-1)(T+1)(T^2-T+1)(19T^2-11T+19),\\
 C^3-A^3
   &= -(T^2+T+7)(7T^2+T+1)(13T^2-23T+13).
\end{aligned}
\]
These are direct polynomial identities. Homogenize at \((T_{\rm num},T_{\rm den})=(-2w+1,w)\). All seven resulting univariate factors are separable and pairwise coprime over \(\mathbb Q\). Their quadratic factors have discriminants \(-3,-1323,-27,-27,-147\) before the substitution, and no factor coincides with a factor of \(A,D,B,C\) (the discriminants of those four quadratics are \(-80,85,-80,85\)). Let \(S_*\) be a finite fixed set containing the small primes, all their nonzero pairwise resultants, the resultants with the four root multipliers, their discriminant primes and relevant leading coefficients. It is enough to include the prime divisors of these integers, not the integers themselves.

Fix \(w\equiv0\) modulo sufficiently high fixed powers of the primes of \(S_*\): the seven specialized constant coefficients are nonzero, so their valuations at these primes are then fixed. Sieve for squarefreeness of **each** factor away from \(S_*\). The same proof above applies: finitely many small-square exclusions have positive limiting product; the medium primes contribute \(O(X/R+X^{2/3})\); for each quadratic \(g(w)=a_2w^2+a_1w+a_0\) and a larger \(p^2\mid g(w)\), the norm equation is now
\[
       (2a_2w+a_1)^2 - 4 a_2 m p^2
             = a_1^2-4a_2a_0,\qquad m=g(w)/p^2\ll X^{2/3}.
\]
All these quadratics have positive leading coefficients. The finitely many norms are nonzero fixed integers, so the argument is unchanged.

The good-prime part of **each complete lag** is consequently squarefree, coprime to the other lag and the pivot shift, prime to all four multipliers, and \(\asymp w^6\). These are genuine first-valuation divisors on the selected lags themselves. Use them as the designated divisors in the same Mahler parameter sieve; again \(U^{1-o(1)}\) parameters on each shore remain. The same injection and disjointness proofs apply.

This time choose \(w\asymp K U^2\) with a sufficiently large fixed \(K\). For \(N=8U^2w,\ M=N^2,\ n=N+O(U)\), the two designated divisors are each \(\asymp n^3\), while their product, \(\gg w^{12}\), exceeds \(4M^3\) by the choice of \(K\). Thus the set of integers in the entire genuine \(2+2\) lag range \([-2M^3,2M^3]\) satisfying \(\tilde t\equiv0\bmod q_1,\ \tilde t\equiv-c\bmod q_2\) is **exactly \(\{t\}\)**, even when the full native marks are used. The complete bilateral cell still contains a root-private rectangle with \(m=n^{1/4-o(1)}\) labels per shore, without any competing lag from the padding or other completions. Alternatively \(w\asymp U^{2(3+\xi)/(3-\xi)}\), \(0<\xi<3\), gives separate effective marks \(\gg n^{3+\xi}\) and \(m=n^{(3-\xi)/12-o(1)}\) with the same exact-lag conclusion. This shows that even unique decoding of the integer lag from the combined CRT name, above the entire physical lag range, cannot give low support inside that lag. It does not estimate the aggregate mass in many such cells.


## The exact cell can occupy a fixed fraction of the entire proper pivot stock

The preceding adversarial cell need not be chosen from a much larger stock of eight-distinct completions at its two pivots. For every \(\varepsilon>0\) the same construction can make it a fixed positive fraction of that complete proper pivot stock, still with no CRT aliases, and with \(m\ge n^{9/40-\varepsilon}\) labels per shore.

Use the full-factor construction and keep \(w\asymp K U^2\). Choose a fixed auxiliary prime \(R\) and generic residue tuple \((w_0,h_A,h_D)\) modulo \(R\); restrict to \(U=2^j\equiv1\bmod R\), \(w\equiv w_0\bmod R\), and the two Mahler parameter lists respectively to \(h\equiv h_A,h_D\bmod R\). The \(w\) squarefree sieve works in this further fixed progression (choose \(R\) outside the previous fixed primes). Choose the core scale \(N\) divisible by \(R\) and within \(R\) of \(8U^2w\), so its scores are all zero modulo \(R\). There are exactly seven available free residue types: the six Mahler types and the core. The prescribed pivots cannot reoccur in any eight-distinct completion.

Here is why a generic residue tuple exists. With \(U=1\), view \(w,H,J\) as formal variables, and list all finitely many two-positive/four-negative profiles in those seven types. A profile contributes a polynomial identity
\[
 B(w)^3+C(w)^3+
  A(w)^3\sum_{\nu\in\{r,p,v\}}m_{A,\nu}\nu_H^3+
  D(w)^3\sum_{\nu\in\{r,p,v\}}m_{D,\nu}\nu_J^3=0
\]
only if on each family the three coefficients are \((s,-s,-s)\), because \(r_H^3=p_H^3+v_H^3-1\) and \(p_H^3,v_H^3\) are independent modulo constants. Then \(B^3+C^3=A^3+D^3\) and nonproportionality of \(A^3,D^3\) force \(s=1\) on each family. The \(\ell^1\) sum of these six nonzero coefficients is already six, so each of the six actual slots must be used once and no core slot is allowed. All other signed profiles define nonzero polynomials. Likewise the nine score types including the pivots can be made nonzero except for the core and mutually distinct, and the native factors may be required to be nonzero. Avoid the finitely many zeros over a sufficiently large fixed prime, by the elementary polynomial zero bound; coefficients cannot all reduce to zero once the prime is sufficiently large. For example the separate finite regression exhibits a palette at \(R=10007\) with \((w_0,h_A,h_D)=(11,17,31)\) and exactly one allowed unordered profile.

Choose each parameter interval to be \([U^\alpha,2U^\alpha]\) with fixed \(0<\alpha<9/10\). The previous full inclusion-exclusion works equally in each fixed residue progression (the native factors can be chosen prime to \(R\)), giving \(U^{\alpha-o(1)}\) allowed elements on each side. Put precisely \(m=U^{\alpha-o(1)}\) of each into \(A\), in addition to the core and pivots. The six type classes are all distinct, so the lists are automatically jointly root-private.

In any actual eight-distinct completion with these two positive pivots, the finite residue check requires the unique six-type profile. Thus its literal equality is
\[
 a^3\Delta_A+d^3\Delta_D=0,\qquad
 \Delta_A=r_i^3-p_j^3-v_k^3+U^{12},\qquad
 \Delta_D=r_{i'}^3-p_{j'}^3-v_{k'}^3+U^{12}.
\]
Both defects are \(O(U^{12})\). Also \(\gcd(a,d)\) divides their fixed nonzero polynomial resultant, so their two reduced cubes are both \(\gg w^6\). With \(K\) sufficiently large this forces \(\Delta_A=\Delta_D=0\). The first equality is \(p_i^3-p_j^3=v_k^3-v_i^3\), by Mahler. The whole span of the \(p_h^3\) terms is \(O(U^{12\alpha})\), while any two different \(v_h^3\) terms have separation \(\gg U^{9+2\alpha}\) by the mean value theorem. Consequently \(k=i\) and then \(j=i\); on the other shore likewise. Thus there are at most \(2!4!\,m^2\) proper pivot completions including all slot permutations, while the particular exact lag \(t\) contains the original rectangle of \(m^2\) completions. Taking \(\alpha\) close to \(9/10\) gives the asserted exponent.

In particular the normalized high/high character sum of the **full proper pivot** Fourier transform differs from the exact-cell mass \(H\) by \(o(H)\): in either factor, deleting characters of order \(\le q n^{-\rho}\) changes its exact divisor indicator pointwise by \(\le\tau(q)n^{-\rho}\), and the entire proper pivot mass is \(\le48H\). Every contribution to \(H\) has precisely the same exact lag, while it contains power-many independent true residue labels on both shores. This is not a bound or example for the all-pivots aggregate, and it makes no assertion about the repeated-root diagonal in an unfiltered pivot stock.
