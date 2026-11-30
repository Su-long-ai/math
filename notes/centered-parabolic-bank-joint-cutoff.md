# A joint real-frequency cutoff for centered modular parabolic banks

This is a bound for the **sum of all nonzero modular modes**
on the actual high scalar spectrum, not an estimate for the remaining
zero mode and not a solution of the unrestricted eighth-moment problem.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), and let \(P\)
be a fixed integer cubic. Write \(e(z)=e^{2\pi iz}\), and set
\[
 F(\beta)=\sum_{x\in A}e(\beta P(x)),\quad
 U(\alpha,\beta)=\sum_{x\in A}e(\alpha x+\beta P(x)).
\]
For \(\Phi(t)=c_2t^2+c_1t+c_0\) and a nonzero integer \(h\) put
\[
 V(\alpha,\beta)=\sum_{u,v\in A}
 e\!\left(\alpha\Phi(P(u)+P(v))+\beta(P(u)+P(v))\right),\qquad
 W_\alpha=|U(h\alpha,\beta)|^4|V(\alpha,\beta)|^2.
\]
In particular \(W_0=|F|^8\).
All integer coefficients including \(h,c_2\) may have any prescribed
polynomial height \(M^C\), with \(h c_2\ne0\).

For every fixed \(\epsilon>0\) there is a set \(\mathcal P\) containing
all but \(O_{P,C,\epsilon}(n^{1-\epsilon}+1)\) of the primes \(p\in[n,2n]\)
such that, uniformly in \(\lambda>0\),
\[
 \frac1{|\mathcal P|}
 \sum_{p\in\mathcal P}\ \sum_{a=1}^{p-1}
 \int_{\{|F|\ge\lambda\}} W_{a/p}(\beta)\,d\beta
 \ll_{P,C,\epsilon} M^{O(\epsilon)}\frac{n^8}{\lambda^4}.
 \tag{1}
\]
The sum in \(a\) is **not** normalized by \(p\). Thus at
\(\lambda=n^{3/4}\), all centered modes together have at most
\(M^{O(\epsilon)}n^5\) mass on the true high spectrum. For
\(|F|<n^{3/4}\), the zero mode itself contributes at most
\(n^3E_4(A)\ll_{P,\epsilon}M^\epsilon n^5\).
Consequently, if \(T=\int|F|^8\ge n^{5+\delta}\) for fixed \(\delta>0\),
choosing a sufficiently small \(\epsilon\) makes the sum of all
centered modes on that spectrum negligible compared with \(T\)
after averaging over \(p\). Bounding those modes cannot by itself
bound the remaining zero mode. Exact modular orthogonality still
contains its \(T/p\) contribution.

## Proof

For primes \(p\in[n,2n]\) define \(b_r=|\{x\in A:P(x)\equiv r\bmod p\}|\)
and \(B_p=\sum_r b_r^2\). The exact-equal scores occur in \(O_P(n)\)
ordered pairs, since the polynomial has bounded degree. For each
of the other \(O(n^2)\) pairs the nonzero difference has height
\(O_P(M^3)\) and only \(O_P(1)\) prime divisors in this range.
Therefore all but \(O_{P,\epsilon}(n^{1-\epsilon})\) primes have
\(B_p\ll_P n^{1+\epsilon}\). Also exclude primes dividing \(2c_2h\);
their number is \(O_C(1)\). The remaining family has
\(|\mathcal P|\gg n/\log n\).

For \(a\ne0\bmod p\), write
\[
 z_r=\sum_{\substack{x\in A\\P(x)\equiv r\bmod p}}e(\beta P(x)),\qquad
 V(a/p,\beta)=\sum_{r,s\bmod p} z_r z_s e_p(a\Phi(r+s)).
\]
The matrix \(e_p(a\Phi(r+s))\) factors, up to a global unit, as
a row unitary diagonal, the Fourier matrix \(e_p(2ac_2rs)\), and
a column unitary diagonal. Orthogonality gives its operator norm
exactly \(\sqrt p\). Thus
\[
 |V(a/p,\beta)|^2\le p\Bigl(\sum_r|z_r|^2\Bigr)^2
 \le p B_p^2\ll n^{3+2\epsilon}.
 \tag{2}
\]
The bilinear form here need not have conjugates: Cauchy–Schwarz
with the conjugated first input gives the same operator inequality.
In particular the estimate is uniform in the real \(\beta\).

Let
\[
 S(\beta)=\sum_s |U_s(\beta)|^2,\qquad
 U_s(\beta)=\sum_{\substack{x,y\in A\\x+y=s}}e(\beta(P(x)+P(y))).
\]
Then \(U(\alpha,\beta)^2=\sum_s U_s(\beta)e(\alpha s)\).
Across \(p\in\mathcal P,1\le a<p\), the points \(ha/p\bmod 1\) are
distinct reduced fractions and are \(1/(4n^2)\)-separated: multiplication
by \(h\) permutes the nonzero numerators separately for each good \(p\).
By the [Montgomery–Vaughan large sieve](https://doi.org/10.1112/S0025579300004708)
on that ordinary-frequency polynomial, for every actual \(\beta\),
\[
 \sum_{p\in\mathcal P}\sum_{a=1}^{p-1}|U(ha/p,\beta)|^4
 \ll (M+n^2) S(\beta).
 \tag{3}
\]
One can handle an arbitrary polynomial-height \(h\) without a
larger sieve interval because the change is made to the sample
points, not to the exponents \(s=x+y\).

The key step is to keep \(\beta\) until after (3). The earlier
[exact mixed ordinary-pair estimate](ordinary-pair-label-mixed-operator.md)
is
\[
 \int S(\beta)|F(\beta)|^4\,d\beta\ll_{P,\epsilon}M^\epsilon n^4 .
 \tag{4}
\]
Briefly, for \(P(x)=a_3x^3+a_2x^2+a_1x+a_0\), the same-row difference
of scores between \((x,s-x)\) and \((x',s-x')\) factors as
\[
 (3a_3s+2a_2)(x-x')(x+x'-s).
\]
A fixed nonzero score difference has divisor-size multiplicity over
all rows \(s\); for the zero score difference each nonexceptional
ordered pair has at most two partners in its row. The possible one
exceptional row \(3a_3s+2a_2=0\) contributes at most \(n^2\).
Consequently the Fourier zero coefficient of \(S\) is \(O(n^2)\)
and its nonzero coefficients are \(O(M^\epsilon)\). Apply the
fourth-moment nonzero binary difference bound to the zero term
and use total coefficient mass \(n^4\) of \(|F|^4\) for the others.
This is (4), including arbitrary actual sparsity in the root set.

Combine (2)–(3), divide by \(|\mathcal P|\), and integrate on
\(\{|F|\ge\lambda\}\). The pointwise bound after this prime average
is \(M^{O(\epsilon)}n^4 S(\beta)\), and (4) bounds its integral
by the right side of (1). In particular no assertion about individual
\(\sup_\beta |F|\), a separated twelfth moment of \(V\), or a
short-root-set assumption is used. By Markov, at most a vanishing
fraction of the good primes can make the sum of centered modes
even a fixed small power fraction of a hypothetical \(T\ge n^{5+\delta}\)
on \(\{|F|\ge n^{3/4}\}\). One should not claim such a statement
for exceptional primes or for a fixed non-prime modulus.

## True cubic example with a pointwise obstruction on a local scale

Take primes \(p=n\equiv2\bmod3\), \(d=p+1\), \(A=d\{1,\ldots,p\}\),
and \(P(x)=x^3\). Then \(M=dp\asymp n^2\).
Fix a sufficiently small absolute \(\eta>0\) and put
\[
 \Lambda=\{\beta:\|d^3\beta\|_{\mathbb T}\le\eta/n^3\}.
\]
Its measure is \(2\eta/n^3\). On it all phases in \(F\) lie in an arc
of size \(O(\eta)\), so \(|F|\asymp n\) and
\(\int_\Lambda|F|^8\asymp\eta n^5\).
Thus this is an actual fifth-scale portion, not a formal frequency
example.

For \(p\nmid h\) and \(a\ne0\bmod p\) put
\(b\equiv had\bmod p\), \(1\le b<p\). The partial sums of
\(e_p(bj)\) are \(O(p/\min(b,p-b))\) and the full \(p\)-term sum is
zero. Writing \(d^3\beta\equiv t\bmod1\) with \(|t|\le\eta/n^3\),
the total discrete variation of \(e(tj^3)\), \(1\le j\le p\),
is \(O(\eta)\). Summation by parts therefore gives
\[
 |U(ha/p,\beta)|\ll \frac{\eta p}{\min(b,p-b)}
 \qquad(\beta\in\Lambda).
\]
Moreover the \(p\) actual score residues \(d^3 j^3\bmod p\) are
permuted, so \(B_p=p\) exactly. For quadratic leading coefficient
\(p\nmid c_2\), (2) gives \(|V(a/p,\beta)|^2\le p^3\)
on the entire torus. Summing \(1/\min(b,p-b)^4\) now yields
\[
 \sum_{a=1}^{p-1}W_{a/p}(\beta)\ll \eta^4 n^7,\qquad
 W_0(\beta)\asymp n^8 \quad(\beta\in\Lambda).
\]
Even with an arbitrary integer-valued \(\Phi\), the trivial bound
\(|V|\le n^2\) gives the ratio \(O(\eta^4)\) in place of
\(O(\eta^4/n)\). A pointwise lower comparison of the genuine
high-frequency scalar contribution with the centered modular
bank is therefore false. This does not bar another argument
on the particular progression \(A\), where the scalar bound follows
by dilation and the dense interval estimate.
