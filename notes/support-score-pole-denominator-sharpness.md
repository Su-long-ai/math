# A critical-height sharpness family for the score-pole denominator alone

The \(M^{o(1)}n^2\) denominator-only receiver in [the genuine score-pole construction](https://github.com/Su-long-ai/math/blob/6aeef79efed9e8c552dc7220071d3c530a440ce1/notes/support-integer-three-axis-and-score-poles.md#3-one-reciprocal-score-label-larger-private-denominator-packets) cannot be improved to \(n^{2-\epsilon}\) uniformly for pure cubes using just its hypotheses. There are genuine growing sets with \(M\asymp n^2\), all eight roots distinct, all sixteen reciprocal directions on both shores having independent over-height prime products, and \(n^{2-o(1)}\) true records sharing **one reduced denominator**. This is not a counterexample to the unrestricted scalar eighth-moment conjecture or to any result that also deletes equal cubic score classes: all four chord scores here belong to one exact rational cubeclass. It gives no common large \(D\)-roster excess.

## 1. An explicit primitive conic carrier for the four scale integers

Take \(f(X)=X^3\). On \(A^3-B^3=C^3-E^3\) impose \(B-E=3(A-C)\). Writing \(h=A-C\), divide out the component \(h=0\). The residual conic is
\[
 3C^2-9E^2+3Ch-27Eh-26h^2=0,
\]
with point \((C,E,h)=(9,1,3)\). Use homogeneous parameters \((u,v)\) and put \(T=v^2-3u^2\), \(R=33u-21v\). The four homogeneous quadratic forms are
\[
 A=12T+vR,\qquad B=10T+uR,\qquad C=9T+vR,\qquad E=T+uR .
\]
Direct expansion verifies the cubic identity. Multiply all four by \(-1\) when taking their physical values: on a fixed small real cone around \(u/v=7/11\), \(R/T\) is small, \(T<0\), and the flipped values are positive, separated and comparable to \(H^2\) for parameters \(\asymp H\). Denote the flipped values (or forms, where clear) by the same four capital letters. Let \(\Delta=A^3-B^3\), \(t_0=A^3-C^3\), \(s_0=A^3+E^3\).

The literal score-pole forms for \(R\) and the reversed \(T\)-shore are respectively
\[
       F_c=A^3+c\Delta,\qquad G_c=-E^3+c\Delta .
\]
Use the sixteen directions \(c\in\{2,3,\ldots,9,-3,-4,\ldots,-10\}\), a list invariant under \(c\mapsto-c-1\). These 32 binary sextics are all irreducible over \(\mathbb Q\), pairwise coprime, and individually coprime to \(\Delta\). The finite certificates use the unflipped quadratic coefficient vectors \(({-36},33,{-9})\), \((3,{-21},10)\), \(({-27},33,{-12})\), \((30,{-21},1)\) in ascending degree at \(u=1\). Global sign does not affect any certificate. For the four forms \(F_c,G_c,F_{-c-1},G_{-c-1}\) the respective irreducibility primes are
\[
\begin{array}{c|rrrr}
c&F_c&G_c&F_{-c-1}&G_{-c-1}\\\hline
2&31&37&37&31\\
3&31&19&19&31\\
4&43&31&31&43\\
5&7&7&7&7\\
6&19&19&19&19\\
7&37&37&37&37\\
8&7&7&7&7\\
9&43&37&37&43
\end{array}
\]
The [regression](https://github.com/Su-long-ai/math/blob/b161f3f47b93308446f806853c768d14ba399a0e/experiments/support-score-pole-denominator-sharpness.js) checks each degree-six reduction by the Frobenius tests \(X^{p^6}=X\bmod F\) and gcd with \(X^{p^d}-X\) for \(d=2,3\), checks all pairwise gcd's and gcd with \(\Delta\) in degree-preserving reduction modulo 1009, and verifies the source identity identically. This also certifies the nonzero resultants over \(\mathbb Z\) and that no two binary forms have a common root at infinity. The cone can be shrunk or moved within the same positive region to avoid every zero of this finite list and make each \(F_c,G_c\) comparable to \(H^6\) in absolute value.

## 2. All pole radicals nearly as large as their sextic values

Fix that cone and a rectangular subbox of side comparable to \(H\) within it. There are \(\gg H^2\) coprime integer parameter pairs therein (Möbius inversion, or the positive density of primitive lattice points). Start with a fixed integer \(B_1\) exceeding all primes of bad reduction of any sextic and all primes dividing the fixed pairwise resultants, the resultants against \(\Delta\), and the direction differences. The large-square tail of [H. A. Helfgott, *On the square-free sieve*, published Proposition 4.31, equation (4.24)](https://www.impan.pl/shop/publication/transaction/download/product/83119#page=46) says that for a fixed irreducible integral binary sextic the number of primitive parameter pairs in the height-\(H\) box for which \(p^2\mid F(u,v)\) for some prime \(p>H^{1/2}\) is \(o(H^2)\). All 32 forms are fixed, irreducible of degree six; take the union. This uses the large-square bound on primitive pairs, not a square-free asymptotic whose local factor may vanish.

For \(B_1<p\le H^{1/2}\), primitive \(u,v\) with \(p^2\mid F(u,v)\) have \(u\) a unit at \(p\) (the leading coefficient in \(v\) is a unit). Each of at most six simple roots of \(F(1,V)\bmod p\) lifts to one root modulo \(p^2\). For each fixed \(u\), this leaves \(O(H/p^2+1)\) choices of \(v\), so the union costs \(O(H^2/B_1+H^{3/2})\). Increase fixed \(B_1\) to make this a sufficiently small fraction of the physical cone's primitive population, including all forms. For the finite primes \(p\le B_1\), cap their valuations at a large fixed integer, losing as small a fraction as desired: modulo fixed \(p^k\) the density of a nonzero polynomial vanishing tends to zero as \(k\to\infty\), since its zero set has Haar measure zero by Fubini. It follows that there exist primitive pairs at every sufficiently large scale for which, simultaneously in all 32 slots, the full divisor supported on \(p>B_1\) is squarefree and has size \(\asymp H^6\). These 32 products are pairwise coprime and avoid \(\Delta\) by the fixed resultants. They also avoid \(t_0,s_0\) by the same and mirrored pole identities.

## 3. The true common denominator at \(M\asymp n^2\)

Freeze one such \((u,v)\) and its four positive scales. Form the original root set
\[
 {\cal A}=\bigcup_{B'\in\{A,B,C,E\}}B'\{1,\ldots,N\},\qquad N=\lfloor H^2\rfloor .
\]
Then \(n\asymp N\) and \(M=\max{\cal A}\asymp H^2N\asymp n^2\). Each ordered \(x>y\) in \([1,N]\) gives
\[
      (Ax,Ay,Bx,By;\ Cx,Cy,Ex,Ey)
\]
with exact recut displacement \(D=\Delta K\) and \(K=x^3-y^3\). All displacement/score axes are the corresponding base axes times \(K\). This yields genuine scalar solutions. Remove the \(O(N)\) pairs causing physical equality of two roots (finitely many genuine linear equations in \(x,y\)). The true response satisfies \(W=K W_0\), where \(W_0\) is the exact response built from the base scores \(A^3,B^3;C^3,E^3\). Let \(Q=\mathrm{den}(W_0)\). It has polynomial height in \(H\), because the number of directions is fixed; every above-\(B_1\) private prime of every base pole divides \(Q\). For this reason \(\gcd(K,Q)=1\) both preserves the common reduced denominator \(Q\) and preserves the same 32 pole packets after multiplication by \(K\), even when all prime divisors of \(D\) are excluded.

To see there are \(N^{2-o(1)}\) such choices, let \(B_2=\log H/\sqrt{\log\log H}\) and \(P=\prod_{p\le B_2,\ p\mid Q}p=H^{o(1)}\). Restrict \(x,y\) to separated real intervals inside \([1,N]\) with \(x>y\), and \(x\equiv1,y\equiv0\bmod P\); this already rules out all small divisors of \(Q\) in \(K\). For each \(p\mid Q,\ p>B_2\), fix \(y\). The cubic \(x^3-y^3\bmod p\) has at most three roots, so at most \(O(1/p+P/N)\) of the remaining \(x\)'s fail at that prime. The sum over these primes is \(o(1)\), since there are \(O(\log H/\log B_2)\) and
\[
 \sum_{p>B_2,\ p\mid Q}p^{-1}\ll(\log H)/(B_2\log B_2)=o(1).
\]
The term \(P/N\) times their number is also \(o(1)\). Therefore a fixed positive proportion of the \(N^{2-o(1)}\) pairs after the small progression condition survive, and the \(O(N)\) raw collisions are negligible. The selected base radicals, of sizes \(\asymp H^6\asymp n^3\), are each coprime to all literal axes and to all differently located pole values after excluding \(D\). Each shore's product is \(\asymp H^{96}\), much larger than the required rational reconstruction threshold \(O(M^6)\).

Thus one denominator still supports \(n^{2-o(1)}\) true original octuples under the strong private-denominator condition, while the full exact scalar \(W\) can distinguish the scaling via its numerator. The exact finite check takes parameter \((u,v)=(22,35)\), four scales \((3039,2468,2358,425)\), verifies full valuations at each private prime, and finds 83 distinct genuine octuples with the same reduced denominator amongst \(x,y\le40\). All scores are positive or negative as dictated by the chosen actual chord orientation, not abstract field points. The **cubeclass** exception remains essential: the four scores are respectively \(K A^3,K B^3,K C^3,K E^3\). A theorem on the cubic-class-independent part of the true original stock could still improve the denominator-only receiver, and this construction does not price the global menu.