# Short Bohr radii, logarithmic address rank, and one less log-log in the scalar bound

**Proved here; the requested exponent five is still OPEN.** Let \(f\) be any fixed integral cubic, \(M\ge3\), \(A\subset[-M,M]\cap\mathbb Z\), \(1\le n=|A|\), \(L=\log(3M)\). For the actual unweighted scalar moment, with no density or structure assumption,
\[
 \boxed{\quad T_8(A)\ll_f n^6 L^2
                 \exp\!\left(-c_f\frac{\log(3n)}{\log L}\right).\quad}       \tag{1}
\]
In particular if \(n\ge M^\eta\) for any fixed \(\eta>0\), it is \(n^{6-c/\log\log(3n)}\) or smaller for all sufficiently large \(n\) (with a suitably reduced \(c>0\)). This improves the [two-log-log bound](original-cubic-image-fourth-and-global-eighth-saving.md), **not** to a fixed power. The argument uses the actual moment ratio, not coverage by a hypothesized list of secant parameters.

The substantive inverse change is to track **rank separately from covering loss**. We use [Raghavan, arXiv:2512.11217v2](https://arxiv.org/pdf/2512.11217v2), especially §§3–4, the two-variable entropy minimization, sum fibres, and the small and large Bohr sets. In the integer case we choose a smaller radius, retain a long stretch of unwrapped dilations and pack translates in maximal-determinant coordinates there. This gives rank \(O(\log(3K))\) while leaving the covering and size factors at \(\exp(O(\log(3K)\log\log(3K)))\). It is not a polynomial covering theorem. We give all the details of the variant, including the entropy arguments to specify the permitted dilation range; no priority claim is made about the rank estimate.

## 1. Separated-rank integer cover

Let \(B\) be a nonempty finite set of integers, \(|B+B|\le K |B|\), \(D=\log(3K)\). There exists a convex progression \(P=\pi(\Gamma\cap C)\) of **rank \(r\ll D\)**, with \(\pi(\Gamma)\subset\mathbb Z\), satisfying
\[
 |P|\le |B|\exp(O(D\log(2D))),\qquad
 B\ \subset\ \bigcup_{i\le \exp(O(D\log(2D)))} (b_i+P).                 \tag{2}
\]
Here \(C\) is a symmetric convex body about zero, \(\Gamma\) a full lattice on its real span, and \(\pi\) a linear form. We can enlarge \(K\) to an absolute constant if it was smaller, so all estimates with a sufficiently large \(D\) cause only absolute changes.

### 1.1. The entropy calculation at a longer, but still polynomial, scale

Write \(jX\) for the **sum of \(j\) independent copies** of the random variable \(X\), never a scalar dilate. All sums and differences in entropic Ruzsa distances are formed using independent copies. Write
\[
 d(X,Y)=H(X-Y)-\tfrac12 H(X)-\tfrac12 H(Y)
\]
in natural entropy units. This is nonnegative and is at least \(\frac12|H(X)-H(Y)|\), since the difference has entropy at least that of either summand by conditioning. For independent \(V,W,Z\),
\[
 H(V+W+Z)-H(W+Z)\le H(V+W)-H(W)
\]
by data processing on \(V\to V+W\to V+W+Z\). In particular the increments \(H(jX)-H((j-1)X)\) decrease. Taking \(V,Z\) copies of \(X\) and \(W=-Y\), and removing an independent \(-Y\) from the three-term sum to lower-bound its entropy, gives
\[
                  H(2X)-H(X)\le 2 d(X,Y).                       \tag{3}
\]

Let \(U\) be uniform on \(B\). Ruzsa's inequality \(|B-B|\le |B+B|^2/|B|\) follows by selecting a representation \(b-c\) of each difference and mapping \((b-c,a)\) injectively to \((b+a,c+a)\) for \(a\in B\). Thus \(d(U,U)\le 2\log K\). Put \(\lambda=1/(1000\log D)\). On the compact product of the probability simplices on \(B\) choose \(X,Y\) minimizing
\[
            d(X,Y)+\lambda[ d(X,U)+d(Y,U)].
\]
By comparison with \((U,U)\), \(k=d(X,Y)\ll D\) and \(d(X,U)\ll D\log D\).

We claim for integers \(1\le j\le D^{12}\) that
\[
              D_j:=d(jX,jY)\le k(1+50\lambda\log j)\le 2k .      \tag{4}
\]
The case \(j=1\) is immediate. Let \(j\ge2\); let \(R,T\) be the independent \(j\)-fold sums of the \(X\) and \(Y\) copies, and write \(X_R,Y_T\) for the conditional laws of the first copies given the corresponding sums. Then
\[
          D_j+\mathbb E\, d(X_R,Y_T)\le D_1+D_{j-1}.             \tag{5}
\]
Indeed the difference of the first copies and that of the remaining sums are independent. Their joint entropy equals the entropy of \(R-T\) plus the conditional entropy of the first difference given \(R-T\), which can only decrease if given \(R,T\). For each shore separately the corresponding chain rule is an equality.

By conditioning on \(R\) and then dropping this conditioning in the difference with an independent \(U\),
\[
 \mathbb E\,d(X_R,U)-d(X,U)
       \le\tfrac12\big(H(jX)-H((j-1)X)\big).
\]
Put \(a=\lfloor j/2\rfloor\ge j/3\). The last increment is at most the average of the increments from \(a+1\) through \(2a\), hence by (3) is at most \(2D_a/a\le 12k/j\) by the induction hypothesis. The same applies to \(Y_T\). On averaging the minimality inequality and using (5) we have
\[
                   D_j\le D_{j-1}+12\lambda k/j .
\]
This proves (4) since \(\log(j/(j-1))\ge1/j\) and \(50\cdot12/1000<1\). By (3) and dyadic summation, for \(1\le j\le D^{12}/2\) we get
\[
                    H(jX)-H(X)\ll D\log(2j).                     \tag{6}
\]
In fact each dyadic increment costs at most \(4k\). This argument includes \(k=0\).

### 1.2. Small and large radii with many no-wrap sums

Set
\[
 \ell=\lceil D^3\rceil,\qquad \epsilon=D^{-2},\qquad
 m=\lceil D^6\rceil,\qquad N=\lfloor D^{3/2}\rfloor,\qquad Y_0=\ell X .
\]
In particular \(m\ell\le D^{12}/2\) for large \(D\). Write \(e(t)=\exp(2\pi i t)\) and let
\[
 \Delta=\{\theta\in\mathbb R/\mathbb Z:
      |\mathbb E e(\theta Y_0)|^2\ge1-\epsilon^2/2\},\qquad
 B_\delta=\{z\in\mathbb Z:|e(z\theta)-1|\le\delta\ \forall\theta\in\Delta\}.
\]
Take \(P=B_{4\epsilon}\). We show
\[
 S-S\subset P,\qquad |S|\ge |B|\exp(-O(D\log D))
 \quad\hbox{for some }S\subset B,\qquad
 |NP|\le |B_{1/2}|\le |B|\exp(O(D\log D)).                       \tag{7}
\]
Here \(NP\) denotes an \(N\)-fold sumset.

By monotone increments and (6), \(H(Y_0+X)-H(Y_0)\ll D\log D/\ell<1/16\). This is the average over \(x\) of the KL divergence of the law of \(Y_0+x\) from the law of \(Y_0+X\). Thus the set \(S\) where that divergence is at most \(1/8\) has \(X\)-probability at least \(1/2\); by Pinsker each corresponding law is at \(\ell^1\) distance at most \(1/2\) from the mixture. Any two such laws have overlap (sum of pointwise minima) at least \(1/2\). For \(\theta\in\Delta\) choose unit \(\omega\) so that
\(\mathbb E|e(\theta Y_0)-\omega|^2=2(1-|\mathbb E e(\theta Y_0)|)\le\epsilon^2\).
Comparing the two translates on their overlap by the squared triangle inequality gives
\(\frac12|e(\theta x)-e(\theta x')|^2\le4\epsilon^2\),
so \(S-S\subset P\). Also \(H(U)-H(X)\le 2d(X,U)\). If \(p=\mathbb P(X\in S)\ge1/2\), the chain rule gives
\(H(X)\le\log 2+p\log|S|+(1-p)\log|B|\).
This proves the lower bound for \(|S|\).

To see the upper bound, write \(\phi(\theta)=\mathbb E e(\theta Y_0)\), \(\psi(\theta)=\mathbb E e(\theta U)\). By Parseval, Jensen applied to collision probability, (6) and the entropy bound for \(X\) on \(B\),
\[
 \int |\phi|^{2m}|\psi|^2
 \ge \exp(-H(m\ell X+U))
 \ge |B|^{-1}\exp(-O(D\log D)).
\]
For the second inequality use
\(H(m\ell X+U)-H(X+U)\le H(m\ell X)-H(X)\)
by data processing, and \(H(X+U)\le\log|B+B|\). Outside \(\Delta\) the integral is at most
\(\exp(-m\epsilon^2/2)/|B|\), less than half this lower bound since \(m\epsilon^2\ge D^2\). For any nonempty finite \(V\subset B_{1/2}\), the Fourier transform of its uniform probability has absolute value at least \(1/2\) on \(\Delta\). Multiplying the integrand by the squared modulus of this transform leaves at least \(1/8\) of the lower bound, yet the integral is at most \(1/|V|\) by Parseval. This proves the bound for \(B_{1/2}\), and \(NP\subset B_{1/2}\) since \(4N\epsilon\le1/2\) for sufficiently large \(D\).

### 1.3. Use the whole dilation range before counting dimensions

For \(t\in P\) let \(v_t=(\langle t\theta\rangle)_{\theta\in\Delta}\), where brackets denote the representative in \([-1/2,1/2)\). Then
\[
          \|v_t\|_\infty\le \beta=\arcsin(2\epsilon)/\pi,\quad N\beta<1/2.
\]
Take \(V\) the finite-dimensional real span of these vectors and \(\Gamma\) their integer span. Because \(Y_0\) has finite support, \(\Delta\) contains an interval about zero. At a common sufficiently small positive \(\theta_0\in\Delta\), all \(v_t(\theta_0)=t\theta_0\), since \(P\) is finite. Thus \(\pi(v)=v(\theta_0)/\theta_0\) recovers \(t\), and is integral on \(\Gamma\). Every \(v\in\Gamma\) has
\(v(\theta)\equiv\pi(v)\theta\bmod1\)
coordinatewise. In particular \(\Gamma\) is discrete: if \(v\) is sufficiently small in sup norm then \(\pi(v)=0\), hence all its coordinates are small integers, hence zero. This proves that \(\Gamma\) is a full lattice on \(V\) and
\[
        P=\pi(\Gamma\cap C), \qquad C=\{v\in V:\|v\|_\infty\le\beta\}.
\]
We do not require injectivity of \(\pi\) on the whole lattice. On sums of at most \(N\) of the \(v_t\), however, there is **no wrap** and \(\pi\) is injective by the coordinatewise congruences. Thus the number of distinct such vector sums equals \(|NP|\), using \(0\in P\).

Write \(r=\dim V\), the case \(r=0\) being immediate. Pick a basis \(w_1,\ldots,w_r\) from the \(v_t\) of largest absolute determinant in any fixed coordinates. All \(v_t\) have coordinates in \([-1,1]^r\) in this basis, by replacing one basis vector at a time. Thus all the sets
\[
 \{v_t:t\in P\}+3\sum_{i=1}^r a_i w_i,\qquad
 a_i\in\mathbb Z_{\ge0},\quad 3\sum_i a_i\le N-1
\]
are disjoint from one another, and are subsets of the same no-wrap sumset. First take binary coefficients on \(\min(r,\lfloor(N-1)/3\rfloor)\) coordinates. By (7), \(\log(|NP|/|P|)=O(D\log D)\), whereas \(N\gg D^{3/2}\). It follows that \(r\ll D\log D\). Now take **all** coordinates independently up to \(\lfloor(N-1)/(3r)\rfloor\). This gives
\[
        r\log\big(1+\lfloor(N-1)/(3r)\rfloor\big)\ll D\log D .
\]
The first rank bound makes the logarithm \(\gg\log D\), giving \(r\ll D\). Finally, a maximal disjoint family of translates \(b+S,\ b\in B\), has at most \(K|B|/|S|\) members and the corresponding \(b+S-S\) cover \(B\). This proves (2).

## 2. Actual cubic scores in a small-doubling integer host

If \(f(X)\subset t+B\) for \(X\subset[-M,M]\cap\mathbb Z\), then
\[
           |X|\le |B|^{1/3}\exp\!\big(O_f(\log(3K)\log L)\big).          \tag{8}
\]
Indeed if \(D\ge L\) the assertion is trivial. Otherwise \(\log(2D)\ll\log L\). On each translate in (2), use [the direct address-lattice estimate (1)](original-physical-dual-sieve-near-log-rank.md) of \(|P|^{1/3}\exp(O_f((r+1)\log L))\) for the number of **roots**, counting repeated scores with their actual multiplicities. The rank is \(O(D)\), not \(O(D\log D)\). Summing over the cover proves (8). We did not need to construct an inexpensive missing modulus for every chart of rank \(o(\log M)\).

For example, a host of size \(n^{2+o(1)}\) containing the scores of \(n^{1-o(1)}\) roots at polynomial height must have doubling at least \(\exp(c_f\log n/\log L)\) for large \(n\). Conversely a host of doubling \(\exp(o(\log n/\log L))\) carrying that many roots needs size \(n^{3-o(1)}\). The quantifiers on the host matter here: this is not an unconditional assertion that an arbitrary dominant band has such a doubling bound.

## 3. Back to the full, unrestricted scalar moment

Write \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(t_j=\int_{\mathbb T}|F/n|^j\), \(\rho=t_{32}/t_8\), \(s=\log(3/\rho)\). As in [§3 of the previous scalar proof](original-cubic-image-fourth-and-global-eighth-saving.md#3-an-inverse-inequality-at-the-true-moment-ratio), the probability of an actual integer four-against-four difference has maximum \(t_8\), and its Fourier transform has fourth integral \(\rho t_8\). Truncate at \(\rho t_8/16\), apply polynomial Balog–Szemerédi–Gowers and fix seven actual roots. The result is an integer host \(B\) of size at most \(16/(\rho t_8)\), doubling \(\rho^{-O(1)}\) up to absolute factors, containing a translate or reflection of the scores of \(\gg n\rho^{O(1)}\) true roots. Therefore (8) gives, for every such \(A\),
\[
                    t_8\le n^{-3}\exp(O_f(s\log L)).                     \tag{9}
\]
In particular \(s=o(\log n/\log L)\) suffices for \(T_8\le n^{5+o(1)}\).

By [the general cubic-image broadcast](original-cubic-image-fourth-and-global-eighth-saving.md#2-a-fourth-moment-with-arbitrary-weights), \(t_4\le U=C_f L^2/n^2\) where \(C_f\ge1\) may be chosen sufficiently large. Put \(u=\log(U/t_8)\ge0\). Hölder gives \(t_8^7\le t_4^6 t_{32}\), so \(\rho\ge e^{-6u}\). Substituting into (9) yields
\[
                   \log n\le u+C'_f(1+u)\log L .
\]
Rearranging and substituting into \(T_8=n^8U e^{-u}\) proves (1).

**Boundary and next falsifiable test.** For \(f(x)=x^3,\ A=[n]\), the true four-score sums occupy at most \(4n^3\) integers, so \(T_8\ge n^5/4\). Dilating all roots preserves this count. No claim of a fixed-power saving over \(n^6\) follows from (1). For that intermediate milestone at \(M\asymp n^2\), it would suffice to exclude true \(n^{1-o(1)}\)-root sets \(X\) with \(|k f(X)|\le n^{2+o(1)}\) for every fixed positive integer \(k\), using the same extracted host and the ordinary Plünnecke inequality. This last exclusion is **not proved**. The covering exponent in (2) and the rank-dependent address cost in (8) are separate obstructions; removing just one log-log loss does not solve the middle-amplitude stock.
