# One squarefree ring can pass ideal character and projection checks and still have saturated triples

2026-12-15 UTC · **Abstract countermodel. These are not smooth integer source sets.**

Let \(q\) be squarefree, \(p_{\min}(q)\ge(\log q)^{1+c}\) for fixed \(c>0\), and let \(0<\alpha<1\) be fixed. There exist three disjoint unit sets \(A_1,A_2,A_3\subset(\mathbb Z/q)^*\), of size \(N=q^{\alpha+o(1)}\), such that all three have simultaneous ideal-order nonprincipal multiplicative character sums and divisor residue second moments, strong direct and inverse progression packing, and nevertheless
\[
 \#\{x_1+x_2=x_3:x_i\in A_i\}\ge N^2q^{-o(1)}.
\]
In particular \(\alpha=8/9\) is the local stock exponent when \(q=X^{3/8+o(1)}\). The conclusion is a negative test for a whole one-ring proxy class, not a lower bound on real smooth roots.

## 1. One common digit map

Choose \(B=\lceil\exp(\sqrt{\log\log q})\rceil\), \(k=\lfloor\alpha\log q/\log B\rfloor\), \(D=[0,B-1]^k\cap\mathbb Z^k\), \(N=|D|\). Independently uniform \(w\in(\mathbb Z/q)^k\) and \(u_1,u_2\) produce the three translated images \(u_i+w\cdot D\), with \(u_3=u_1+u_2\). Retain their units.

Each nonzero vector in \(D-D\) has a nonzero coordinate of absolute value \(<B<p_{\min}\); its dot product is uniform modulo every divisor of \(q\). In particular the probability of any collision modulo \(q\) is at most \((2B-1)^k/q=Nq^{-1+o(1)}\). **Union over difference vectors**, not pairs, ensures injectivity even for \(\alpha>2/3\). The translates are disjoint with the same probability loss, using independently uniform differences \(u_i-u_j\) conditional on \(w\). For a fixed no-carry triple \(v_1+v_2=v_3\) in \(D\), each image is uniform and is a nonunit with probability \(\le\sum_{p\mid q}1/p=o(1)\). By Markov almost all no-carry triples survive with probability tending to one; their number is \([B(B+1)/2]^k=N^2q^{-o(1)}\). Individual set sizes are \((1-o(1))N\) similarly.

## 2. All divisors and short progressions

For each \(d\mid q\), expected projected pair collision count on each original digit role is \(N+(N^2-N)/d\). Markov and \(\tau(q)=q^{o(1)}\) give simultaneously
\[
 \sum_{r\bmod d} A_i(d,r)^2\le q^{o(1)}(N+N^2/d).
\]
Removing nonunits can only decrease this count.

Let \(m=\lfloor c_0\sqrt{\log\log q}\rfloor\) for a sufficiently small fixed \(c_0>0\). Every nonzero minor of up to \(2m\) augmented digit vectors \((1,v)\) has absolute value \(<p_{\min}(q)\) by Hadamard, so their rank over \(\mathbb Q\) is the same over each \(\mathbb F_p\), and evaluations at independent augmented addresses in any one fixed role have uniform joint values modulo all \(d\mid q\). An affine subspace of dimension \(j\) has at most \(B^j\) points of \(D\), using injective projection onto \(j\) chosen coordinates. Thus if \(s>B^m\) digits fall in a given target set of \(L\) residue classes modulo \(d\), there are \(\ge(s-B^m)^m\) ordered independent \(m\)-tuples among them, and their expectation is at most \(N^m(L/d)^m\). The same works when the target set is the reciprocal image of the unit points of a progression. For any family of at most \(O(q^4)\) such tests, taking \(s=B^m+q^{\kappa}NL/d\) (or at least \(B^m+1\)) and \(\kappa=m^{-1/2}\) gives failure probability tending to zero. This includes all cyclic arithmetic progressions of lengths \(\le d\), in all \(d\mid q\), and their reciprocal images, with bound \(q^{o(1)}(1+NL/d)\) simultaneously. A progression of nonunit step is counted by the cardinality of the target set, which is no greater than its length. Fixed unit dilations of reciprocal windows are still included.

## 3. Every nonprincipal multiplicative character

Extend a character on \((\mathbb Z/q)^*\) by zero. Its primitive conductor is \(d\mid q\). Let \(S_\chi=\sum_{v\in D}\chi(u_i+w\cdot v)\), exactly the unit-set character sum on the no-collision event.

For \(d\ge N\), expand \(\mathbb E|S_\chi|^{2m}\). For a tuple of rank \(r\) in its augmented digit forms, use the additive Gauss expansion on each \(p\mid d\). There are at most \(p^{2m-r}\) admissible frequency choices, each product has absolute value at most \(p^{-m}\), and expectation is also at most 1. Hence the product over \(p\mid d\) is at most \(d^{-\max(0,r-m)}\); principal local factors are bounded by 1. The number of rank-\(r\) tuples is at most \((2m)^{2m}N^r B^{r(2m-r)}=N^rq^{o(1)}\) by selecting spanning tuples and counting all remaining points in the span. Therefore \(\mathbb E|S_\chi|^{2m}\le N^m q^{o(1)}\). Markov and a union over at most \(q\) characters and the three roles bound all these sums by \(\sqrt N q^{o(1)}\).

For \(1<d<N\), the absolute coefficients \(W_d(a)\) of the additive Fourier expansion of the extended character depend only on its conductor: nonprincipal local Gauss coefficients at \(p\mid d\) are zero at zero and \(p^{-1/2}\) elsewhere, and the principal local unit indicator has absolute sum at most 2. In particular \(W_d(0)=0\) and \(\sum_a W_d(a)\le \sqrt d\,2^{\omega(q)}\). For nonzero \(a\), its additive conductor \(e\) is at least \(p_{\min}>B\). Normalizing the one-digit geometric sum \(D_B\) by \(B\), the average of \(|D_B(aw_j/q)|\) over \(w_j\) is \(O((\log B)/B)\) by the geometric-series estimate. Independence in \(j\) gives
\[
 \mathbb E_w\left|\frac1N\sum_{v\in D}e_q(aw\cdot v)\right|
 \le \frac{q^{o(1)}}N.
\]
The expected absolute weighted sum with \(W_d(a)\) is at most \(q^{o(1)}\sqrt d/N\). Markov over the \(q^{o(1)}\) conductors works simultaneously for all characters within a fixed conductor, without a character-union cost (and independently of the translates), for instance using multiplicative slack \(q^{(\log\log q)^{-1/3}}\). Multiplying by \(N\) proves \(|S_\chi|\le \sqrt Nq^{o(1)}\). Both character regimes, all progression tests, disjointness and the no-carry count hold simultaneously with positive probability.

## 4. What the model does and does not rule out

Even one real smooth fourth root can be retained in this **one-label** model: with odd genuine smooth \(q\asymp X^{3/8+o(1)}\), take \(x_4=q2^e\in(X/2,X]\). Represent weights \(w_j\) by even integers at most \(2q\). Choose even translates \(u_1,u_2\) in length-\(2q\) windows near \((3X/4+x_4)/2\), each uniform modulo \(q\), and put \(u_3=u_1+u_2-x_4\) in the integers. All digit images stay in \((X/2,X]\) since \(2qBk=o(X)\), and the no-carry relations are exact \(x_1+x_2=x_3+x_4\). The other three stocks are still synthetic, and this is still one native label. It establishes that a genuine label, the exact cofactor, all those one-ring projection tests, and even square-root pointwise multiplicative spectra alone cannot pay the missing correlation. It leaves the cross-native structure of one common actual smooth integer set completely open.
