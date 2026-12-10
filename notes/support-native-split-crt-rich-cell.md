# A physically dense two-shore cell at the same two native cubic factors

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
