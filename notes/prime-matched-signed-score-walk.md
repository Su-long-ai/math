# An exact signed walk for large scalar values: a paid shift family and an all-A prime-matching reduction

Let \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\) have fixed \(a\ne0\), and \(A\subset[1,M]\cap\mathbb Z\) have \(n\) roots. Put \(e(t)=e^{2\pi it}\), \(F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x))\), with arbitrary complex \(|u_x|\le1\). All integrals use Haar probability on the circle. No independently sampled \(A\), physical root window or rational-arc cover is assumed.

## 1. Exact conditional-product lemma

For an integer \(q\ge1\), define
\[
 C_q(A)=n^{-2}\sum_{r\bmod q}\#\{x\in A:P(x)\equiv r\bmod q\}^2.
\]
Take **actual oriented distinct-endpoint chords** \(\mathcal E\subset A\times A\), with \(m\ge1\) total and at most \(D\) incidences at each root, such that \(q\mid P(y)-P(x)\) for every \((x,y)\in\mathcal E\). Write \(g_e=P(y)-P(x)\), and let \(T_{\mathcal E}\) count the ordered quadruples \((e_1,e_2,e_3,e_4)\in\mathcal E^4\) with \(g_{e_1}+g_{e_2}=g_{e_3}+g_{e_4}\). For an absolute sufficiently small \(c_*>0\),
\[
 \left|\left\{\alpha:|F(\alpha)|\ge n(1-c_*m/(Dn))\right\}\right|
 \ll C_q(A)\,T_{\mathcal E}/m^4. \tag{1}
\]
This is global on the whole actual original superlevel and allows arbitrary weight phases. The corresponding eighth contribution is \(O(n^8C_q(A)T_{\mathcal E}/m^4)\).

On a nonempty band, unitize the weights to \(v_x\) (choose 1 for a zero), write \(z_x=v_x e(\alpha P(x))\), and \(F_0=\frac1n\sum_x z_x\). The discarded total modulus is \(n-\sum_x|u_x|\le c_*m/D\), so \(|F_0|\ge1-2c_*m/(Dn)\) on the original band. With \(\xi=F_0/|F_0|\),
\[
 \sum_x |z_x-\xi|^2=2n(1-|F_0|)\le4c_*m/D.
\]
Let \(G=\frac1m\sum_{(x,y)\in\mathcal E} z_y\overline{z_x}\). Then
\[
 1-\operatorname{Re}G
 =\frac1{2m}\sum_{\mathcal E}|z_y-z_x|^2
 \le \frac Dm\sum_x|z_x-\xi|^2\le4c_* .
\]
Thus \(|F_0|^2|G|^4\gg 1\) on the band. The spectrum of \(G\) lies in \(q\mathbb Z\). Splitting \(F_0=\sum_{r\bmod q}F_{0,r}\) by its true score residues gives
\[
 \int |F_0|^2 |G|^4
 =\sum_r\int |F_{0,r}|^2 |G|^4
 \le C_q(A)\int |G|^4
 \le C_q(A)T_{\mathcal E}/m^4.
\]
Cross terms vanish by translation invariance or exact coefficient orthogonality. The final inequality just majorizes the phases on counted genuine chords.

## 2. Genuinely scattered subclass with the fixed-ratio endpoint

Let \(h\ne0\), \(Y=\{y:y,y+h\in A\}\), \(m=|Y|\). The \(m\) shift chords have \(D\le2\). Every divisor \(q\mid |h|\) can be used in (1); for \(q=|h|\) in particular,
\[
 |\{\alpha:|F|\ge n(1-cm/n)\}|\ll_{P,\epsilon} M^\epsilon C_{|h|}(A)/m^2. \tag{2}
\]
Indeed
\[
 Q_h(X)=\frac{P(X+h)-P(X)}h
 =3aX^2+(3ah+2b)X+ah^2+bh+c,\qquad
 Q_h(y)-Q_h(z)=(y-z)(3a(y+z)+3ah+2b).
\]
Every true nonzero difference has \(O_{P,\epsilon}(M^\epsilon)\) ordered lifts: the first factor is a nonzero integer divisor, and the second fixes \(y+z\). The zero difference has at most \(2m\) lifts, since \(Q_h\) is quadratic. Their sum of squares gives \(T_{\mathcal E}\ll M^\epsilon m^2\); division by nonzero \(h\) preserves the exact constraint. This holds for negative \(h\), all fixed cubics, and nonmonotone portions of \(P\).

If \(m\gg n\) and \(C_{|h|}(A)\ll M^\epsilon/n\), the whole fixed-proportion high band in (2) contributes \(O(M^\epsilon n^5)\). If \(h\) is a prime of size \(\asymp M\) not dividing \(a\), the collision condition follows by the degree-three root bound over \(\mathbb F_h\), with \(O(1)\) lifts to \([1,M]\). The same applies when \(h\) is divisible by such a prime. Taking \(A=B\cup(B+h)\) with arbitrary \(B\) in the disjoint part of the range supplies \(m\ge |B|\). The set \(B\) may be dispersed over a macro interval with no assumed ordinary doubling.

There is also a fixed-fold lower bound on the actual scores \(S=P(A)\):
\[
 |3S-2S|\gg_{P,\epsilon} M^{-\epsilon}|\{P(x)\bmod |h|:x\in A\}|\,m^2. \tag{3}
\]
Indeed \(S+h(Q_h(Y)-Q_h(Y))\subset3S-2S\). The second term has at least \(M^{-\epsilon}m^2\) elements by the divisor lift bound; choose one first-bank representative per residue to obtain disjoint translates. Signs here are genuine score differences. In contrast [Hanson–Roche-Newton–Senger, Corollary 4.1](https://arxiv.org/pdf/2109.14177#page=18) obtains superquadratic growth with extra root shifts \((a+A)^3,(a'+A)^3\), which need not be in \(P(A)\). [Hanson–Roche-Newton–Rudnev, Theorem 1.3](https://arxiv.org/pdf/2005.00125) loses powers of the ordinary expansion constant, absent in (3).

### True three-bank coding

If \(X\subset A\), \(Y+h,Y\subset A\), and every \(z\in Z\) has all of \(z,z+h,z+k,z+h+k\) in \(A\), then
\[
 |4S-3S|\ge |\{P(x)\bmod|h|:x\in X\}|\;|\{Q_h(y)\bmod|k|:y\in Y\}|\;|Z|.
\]
No coprimality is needed. The sum is \(P(x)+hQ_h(y)+hkL_{h,k}(z)\), with \(L_{h,k}(z)=6az+3a(h+k)+2b\). Choose one representative per first-stage residue and one per second. Compare sums modulo \(h\), then divide by \(h\) and compare modulo \(k\), and finally use injectivity of \(L_{h,k}\). The banks may differ. The same method bounds the product six-norm with normalized bank weights by the product of maximum lift multiplicities at the residue stages divided by \(|X||Y||Z|\): apply Parseval to the product of three walks, whose convolution coefficient has at most the product of the two lift multiplicities. For the last walk the phase factor at root \(z\) is \(z_z\overline{z_{z+h}}\overline{z_{z+k}}z_{z+h+k}\); its real mean is positive near the original maximum by the same pointwise square-deficit argument with four roots replacing two.

## 3. Unconditional prime reduction (not a matching fourth estimate)

Fix \(0<c_1<c_2<1/2\). For each prime \(p\in[c_1n,c_2n]\), pair roots within each class modulo \(p\), leaving at most one unmatched per class. There are \(m\ge(n-p)/2\gg n\) real pairwise endpoint-disjoint chords with \(p\mid g_e\). Almost all such primes obey \(C_p(A)\ll_P(\log(2n))^2/n\) at \(M\asymp n^2\): pairs with \(P(x)=P(y)\) contribute at most \(3n\) to each \(n^2 C_p(A)\). Every nonzero integer difference of size \(O_P(M^3)\) is divisible by at most \(O_P(1)\) primes of size \(\asymp n\). Sum over all primes, use the prime number theorem on this fixed-ratio interval, and apply Markov to the mean \(O_P(n\log(2n))\). More generally the divisor count is \(O_P(1+\log M/\log n)\).

On the same original band \(E=\{|F|\ge(1-c)n\}\), (1) therefore holds for **every actual matching** of this type with enough edges and for every good \(p\). If \(|E|\ge n^{-3+\delta}\) critically, *all* these actual matchings have \(T_{\mathcal E}\gg n^{2+\delta}/(\log(2n))^2\). Conversely, one good prime and one actual matching with \(T_{\mathcal E}\ll M^\epsilon n^2\) pays the band. The elementary cubic difference cap does not prove this: fixing three true chords only caps the fourth by \(M^\epsilon\), leaving \(m^3\) choices. True zero-score edges are bounded by \(O_P(1)\), because for \(x\ne y\) the equality forces \(a(x^2+xy+y^2)+b(x+y)+c=0\), confining positive roots to a fixed range. A set of distinct abstract edge labels in an AP can have fourth energy \(\asymp m^3\); the actual arithmetic must enter beyond near-injectivity.

For **any fixed \(\lambda>0\)**, there is a related weighted walk avoiding the near-unit issue. Split the actual roots into occupied root residue classes \(A_r\bmod p\) and set \(m_r=|A_r|\), \(F_r=\sum_{x\in A_r}u_xe(\alpha P(x))\),
\[
 G_p=\frac1n\sum_{r:m_r>0}\frac{|F_r|^2-\sum_{x\in A_r}|u_x|^2}{m_r}.
\]
Its frequencies lie in \(p\mathbb Z\); its terms are the genuine ordered pairs with distinct endpoints and their actual phases \(u_y\bar u_x\). Weighted Cauchy gives \(G_p\ge |F|^2/n^2-p/n\) pointwise. For \(p\le\lambda^2n/2\) the conditional-product argument proves
\[
 |\{|F|\ge\lambda n\}|\ll_\lambda C_p(A)\int |G_p|^4.
\]
There are many good primes \(p\asymp_\lambda n\) by the same averaging. But the desired weighted fourth energy \(M^\epsilon n^{-2}\) is unresolved. Only \(\int|G_p|^2\ll M^\epsilon p/n^2\) follows from the genuine nonzero binary difference cap and \(\sum_{r}m_r(m_r-1)/m_r^2\le p\); true zero-score coincidences cost \(O_P(n^{-2})\). Inserting this second moment instead of the fourth yields only \(M^\epsilon n^{-2}\) with \(p\asymp_\lambda n\), not \(n^{-3}\).

These are exact signed-walk/score identities globally, not a covering by any physical or phase windows. Neither a universal fixed-ratio improvement beyond that baseline nor the unrestricted eighth or pointwise residual is claimed.

## 4. An actual arbitrary fixed-ratio family, with potentially many dispersed bases

Fix \(0<\lambda\le1\). Suppose \(A\) admits a disjoint partition into \(K\) actual subsets \(A_b\), each contained in \(N_b+h[0,L-1]\) for one common nonzero integer pitch \(h\) and possibly wholly unrelated bases \(N_b\). Different blocks need not be far apart. Set \(m_b=|A_b|>0\) and \(F_b=\sum_{x\in A_b}u_xe(\alpha P(x))\). If \(K\le\lambda^2 n/2\), then
\[
 |\{|F|\ge\lambda n\}|
 \ll_{P,\lambda,\epsilon}M^\epsilon C_{|h|}(A)\,\frac{(LK)^2}{n^4}. \tag{4}
\]
Thus \(LK\ll n\) and \(C_{|h|}(A)\ll M^\epsilon/n\) pay the original \(n^5\) bound on the whole fixed-ratio band even when \(\lambda\) is not close to 1. One example is \(K\) disjoint complete copies of \(h[0,L-1]\), arbitrary independently chosen incongruent bases in a band of length \(h\), \(L>2/\lambda^2\) fixed and \(h\asymp M/L\) a good prime. These fit in \([1,M]\) if \(h\le M/(L+1)\). Every base placement is allowed, without any parameter averaging. This leaves the general all-\(A\) problem in §3.

The weighted block walk
\[
 G=\frac1n\sum_b m_b^{-1}
       \left(|F_b|^2-\sum_{x\in A_b}|u_x|^2\right)
\]
has true coefficients in \(h\mathbb Z\) and \(G\ge |F|^2/n^2-K/n\) by Cauchy. Consequently on the whole original superlevel, \(|F/n|^2|G|^4\gg_\lambda1\). Split \(G\) by actual signed ordinary gap \(\ell h\), \(0<|\ell|\le L-1\). In a fixed signed gap bank each variable endpoint \(x\) occurs at most once, since the blocks are disjoint and the second root must equal \(x+\ell h\). Its coefficient \(w_{\ell,x}\) has magnitude at most \(1/(n m_b)\) for the corresponding block, and
\[
 \sum_{\ell,x}|w_{\ell,x}|^2\le n^{-2}\sum_b\frac{m_b(m_b-1)}{m_b^2}\le K/n^2.
\]
The factorization in §2 proves the weighted fourth bound
\(\|\sum_x w_{\ell,x}e(\alpha \ell h Q_{\ell h}(x))\|_4^4
 \ll M^\epsilon (\sum_x|w_{\ell,x}|^2)^2\):
at each nonzero true difference apply Cauchy with the subpower lift number, then sum the square weights of all pairs; at zero apply the at-most-two lifts per single score. Fourth norm triangle and Cauchy in the at most \(2(L-1)\) gap labels give \(\int|G|^4\ll M^\epsilon(LK)^2/n^4\). Now apply true residue projection as in (1) with \(F/n\).

In particular for a perfect disjoint matching with a fixed ordinary gap \(h\), the simpler direct Cauchy inequality on pair sums gives \(\operatorname{Re}(m^{-1}\sum u_y\bar u_x e(\alpha g_e))\ge2|F/n|^2-1\). Thus (2)'s same conclusion at its endpoint also holds for every \(\lambda>1/\sqrt2\) in this subclass, even with nonunit magnitudes. For partial endpoint-disjoint matching of \(m\) pairs, the analogous sufficient threshold is \(\lambda>1-(2-\sqrt2)m/n\): remove the \(n-2m\) unmatched roots by triangle and use Cauchy on the matching sum. The resulting constants may depend on the margin in these thresholds.

## 5. What any bad true matching must do, and a critical-height jet obstruction

Assume \(M\asymp n^2\), choose a good \(p\) from §3, and suppose the original near-one band has measure \(\ge n^{-3+\delta}\) for fixed \(\delta>0\). Put \(L=n^{\delta/2}\). Delete roots in root residue classes of size greater than \(L\). The sum of squared root-residue populations is at most \(n^2 C_p(A)\), since equal roots modulo \(p\) imply equal scores modulo \(p\). Thus at most \(O(n(\log n)^2/L)=o(n)\) roots are deleted. Discard also the \(O_P(1)\) roots on the nonmonotone initial range, and orient each edge toward the larger root (replace \(P\) by \(-P\) to make scores positive if needed). These deletions change neither the original band nor the original \(F\) in (1). There are still \(\gg n\) edges in every maximal within-residue matching of the remaining roots.

In each such matching, the portion of \(T_{\mathcal E}\) with two chords in the same root residue costs \(O(M^\epsilon m^2 L)\): choose the two same-residue chords in \(O(mL)\) ways, choose one other chord in \(m\) ways, and its score determines the last chord up to the true divisor cap. These terms are negligible relative to the forced \(T_{\mathcal E}\gg n^{2+\delta}/(\log n)^2\).

The portion using two equal actual ordinary lengths costs \(O(M^\epsilon m^2)\). Fix the other two chords and their target subtotal \(t\). If \(t\ne0\), the shared positive ordinary length \(h\) divides \(t\), and thus there are subpower-many choices of \(h\). For opposite-sign contributions use the quadratic factorization in §2. For same-sign contributions, completing squares converts a sum of two \(Q_h\)'s to \(s^2+s'^2=N(h,t)\), with \(s=6ax+3ah+2b\) and \(N\) at polynomial height. \(N=0\) has at most one ordered lift; \(N>0\) is divisor-bounded. If \(t=0\), the only possibility on the monotone tail is two opposite-sign chords with equal scores and the other two also score-equal, costing \(O(M^\epsilon m^2)\) by the true binary divisor cap. The pure-cube version of this length deletion is already in the earlier long-chord-bridges note. Thus fixed-ratio excess must survive four distinct root residues and four distinct ordinary gaps, simultaneously for all good \(p\) and all these matchings.

**A genuine obstruction to per-prime jet flatness, not an energy counterexample.** Let \(P(x)=x^3\) and \(p>3\) prime. For each \(r\in\{1,\ldots,p-1\}\) let \(d_r\in\{1,\ldots,p-1\}\) be the unique representative with \(3d_r r^2\equiv1\bmod p\). Let \(t_r\in\{0,\ldots,p-1\}\) solve
\[
 3d_r r^2+3p d_r r(2t_r+d_r)\equiv1\bmod p^2.
\]
It exists uniquely because \(3d_r r^2\equiv1\bmod p\) and \(6d_r r\) is a unit modulo \(p\). Set \(x_r=r+p t_r,\ y_r=x_r+p d_r\), and \(A=\{x_r,y_r:1\le r<p\}\). Then \(n=2(p-1)\), all roots are positive and \(\le2p^2\); the maximal within-residue matching is unique. Its scores satisfy
\[
 (y_r^3-x_r^3)/p\equiv1\bmod p^2
\]
by exact expansion. Thus the normalized score residues are fully concentrated mod \(p^2\), equivalently every chord score is \(p\bmod p^3\). Nevertheless \(C_p(A)\le6/n\) by the degree-three bound and two roots per occupied ordinary class. Length fibres have size at most two since \(d_r=d_{r'}\) forces \(r'\equiv\pm r\bmod p\); choosing one of \(\{r,-r\}\) gives a submatching with \(\gg n\) distinct lengths and every score in the same prescribed lift. This has actual \(M\asymp n^2\) and a good original-score prime. It gives no fourth-energy excess or similar behavior at many primes on a fixed \(A\), but rules out inferring one-prime jet flatness from residue collision, spacing, and matching tests alone.

This last obstruction can place the good prime on the small proportional scale used in §3, and applies to every fixed cubic outside its fixed bad primes. For a prescribed unit \(c_0\bmod p\), omit the at most three residues with \(P'(r)P''(r)=0\bmod p\). Pick the unique \(d_r\in[1,p-1]\) such that \(d_rP'(r)\equiv c_0\bmod p\). For \(j\in[0,K-1]\) put \(d_{r,j}=d_r+jp\), and choose the second digit \(t_{r,j}\) from the expansion
\[
 \frac{P(r+p t+p d_{r,j})-P(r+p t)}p
 \equiv d_{r,j}P'(r)
       +p P''(r)\big(d_{r,j}t+d_{r,j}^2/2\big)\pmod{p^2}
\]
to attain the same prescribed lift \(c_0\bmod p^2\). The coefficient of \(t\) after dividing the last digit by \(p\) is a unit. Place each family indexed by \(j\) in a disjoint physical block by adding \((1+j(K+3))p^2\) to both actual endpoints; this preserves the displayed residue because the ordinary gap already has a factor \(p\). There are \(n=2K(p-O(1))\) roots of height \(O(K^2p^2)\), \(C_p(A)\le6K/n\), and the chosen actual maximal matching is fully concentrated modulo \(p^3\). For fixed \(K\), \(p/n\) tends to \(1/(2K)\), which can be as small a positive constant as required. The quotient lengths \(d_{r,j}\) overlap across \(r\) at most twice (degree two of \(P'\)), and do not overlap across \(j\).

## 6. Intermediate amplitudes: exact sufficiency and an actual failed shortcut

Let \(V\in[n^{3/4},n]\) and \(p\asymp V^2/n\) with \(p\le V^2/(2n)\). For the same weighted within-root-residue walk \(G_p\) of §3, on \(|F|\ge V\) one has \(G_p\ge V^2/(2n^2)\). Residue projection consequently gives
\[
 \int_{\{V\le |F|\le 2V\}}|F|^8
 \ll \frac{n^{10}}{V^2} C_p(A)\int |G_p|^4.
\]
There are many good such primes with \(C_p(A)\ll(\log n)^2/p\) at critical height, by the same divisor sum (now \(p\gg\sqrt n\), so still only boundedly many such prime divisors per nonzero actual score difference). A global Gaussian-scale estimate \(\int|G_p|^4\ll M^\epsilon p^2/n^4\) would suffice, since \(p\asymp V^2/n\); the amplitudes below \(n^{3/4}\) are paid by \(V^4\int |F|^4\).

But that proposed global fourth estimate is **false** at intermediate \(p\), even for actual pure cubic roots with unit weights. For \(A=[1,n]\) and each arc \(|\alpha-a/p|\le c n^{-3}\), the phases of \(F_r(\alpha)\) within a single root residue are uniformly close to their common value at \(a/p\). Thus \(G_p\gg1\) on \(p\) disjoint arcs for \(p\le c'n<n\), giving \(\int|G_p|^4\gg p/n^3\), larger by a factor \(n/p\). The same example can be placed at critical physical span by \(A=d[1,n]\), \(d\asymp n\), \(p\nmid d\): exact phase rescaling \(\alpha\mapsto d^3\alpha\bmod1\) and permutation of the root residue classes preserve the integral. There is no claim of eighth-moment excess; the construction shows that a successful intermediate-amplitude use of this conditional walk must keep the true amplitude conditioning or a verified deletion of the large \(G_p\) portion, rather than charging a full global walk moment at Gaussian scale. For fixed \(\lambda\) and \(p\asymp_\lambda n\) the displayed obstruction is only a constant factor.
