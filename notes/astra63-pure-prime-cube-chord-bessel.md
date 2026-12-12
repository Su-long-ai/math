# Off-diagonal cubic Haar dilation at deep prime powers

**PROVED — global single-chord bound for pure cubics at every depth and arbitrary cubics at even depths, not a fourth-root alias bound or the unrestricted scalar eighth moment.** All roots and all equalities here are actual integers. In contrast to an additive shift by a physical numerator \(j/p^3\), the dilation in (2) is the real map \(\theta\mapsto p^3\theta\).

## 1. A square-summable inventory of divided nonzero chords

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(r(d)=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\), and set \(r(0)=0\) in this note. For any bank of distinct primes \(\mathcal P\),
\[
 \sum_{s\ne0}\biggl(\sum_{p\in\mathcal P}r(p^ks)\biggr)^2
     \ \ll_\epsilon M^\epsilon n^2.                                      \tag{1}
\]
The bank can be chosen after the alphabet. No short interval, density, dyadic scale, or sign condition is used. In fact (1) holds with \(p^k\) for **every fixed \(k\ge2\)** for pure cubics, and for every fixed even \(k\ge2\) for any fixed cubic, with the corresponding nonzero chord count \(r\). The earlier [prime-square bound](../checkpoints/original-cubic-intensity-prime-square-bessel.md) covered general \(f\) at \(k=2\). A fixed affine transformation and common score scaling reduce the integer cubic to depressed form \(h(x)=x^3+b x\), \(b\in\mathbb Z\), as in that note. Here and below \(L\) may denote different \(O_{\epsilon,k,f}(M^\epsilon)\) factors, with a smaller input epsilon used before finitely many multiplications.

**Elementary accounting.** For every nonzero \(d\), \(r(d)\ll_\epsilon M^\epsilon\) (when nonempty): choose the signed divisor \(t=x-y\mid d\), then \((x-y)(x^2+xy+y^2+b)=d\) leaves a quadratic in \(y\). Without \(A\) the same uniform bound applies to roots in this box or to any representations of a fixed \(d\) of polynomial magnitude. The total mass \(\sum_{s\ne0}\sum_p r(p^ks)\le Ln^2\) since any actual nonzero score difference has only divisor-many contributing primes. For fixed \(s\), primes \(p\mid 6s\) contribute at most \(L\) pointwise, since there are divisor-many such primes and \(r(p^ks)\le L\). Their full contribution to (1) is therefore at most \(Ln^2\). We take \(p\nmid6s\) from now on.

Write \(t_{\rm raw}=x-y=p^j t\), \(t\mid s\), \(p\nmid t\), \(0\le j\le k\), and \(u=x+y\). The exact split for the depressed cubic is
\[
 3u^2=4(s/t)p^{k-j}-t^2p^{2j}-4b.
\]

**A global shortcut for every singular raw-gap branch \(0<j<k\).** The two actual endpoints both satisfy \(p\mid h'(x)=3x^2+b,\ p\mid h'(y)\), since \(x\equiv y\pmod p\) and the divided chord \(x^2+xy+y^2+b\) is divisible by \(p\). Delete the \(O(1)\) actual raw roots with \(h'=0\) from this calculation: the excluded nonzero chords have total divided mass \(O(Ln)\) on the whole \(s\)-axis, so their squared \(\ell^2\) cost is at most \(Ln^2\). Otherwise put \(A_p=\{x\in A:h'(x)\ne0,\ p\mid h'(x)\}\). There are only divisor-many primes per actual root, so \(\sum_p |A_p|\le Ln\). At a fixed \(p\), let \(a_p(s)\) count this singular subclass on its actual divided labels. Then \(\|a_p\|_{\ell^2}^2\le L|A_p|^2\) by the fixed nonzero chord bound and the injectivity of \(s\mapsto p^k s\). Minkowski now gives
\[
 \left\|\sum_p a_p\right\|_{\ell^2}\le L\sum_p|A_p|\le Ln .
\]
This does **not** require any pointwise cap \(a_s\le L\) across the primes; true common root scaling in the pure cubic can violate such a cap. It covers every singular raw-gap type at once, including remaining odd exponents after a common root factor.

**Maximal raw-gap exponent \(j=k\).** The independent ellipse \((p^k t)^2+3u^2=4s/t-4b\) has at most \(L\) integer pairs for each fixed signed \(t\mid s\), by the divisor estimate in an imaginary quadratic ring; right side zero gives at most one representation, and the raw gap is nonzero. Each pair leaves at most one prime. This case includes primitive pairs with a deep raw gap; it is not correct to infer both roots share a prime from \(p\mid x-y\).

**Unit raw gap \(j=0\), any cubic at even depth.** Set \(v=p^{k/2}\). Then \(3u^2-4(s/t)v^2=-t^2-4b\). For nonzero right side the quadratic box bound below gives \(L\) solutions at fixed \(s,t\); each determines at most one prime. The excluded \(t^2=-4b\) consists of at most two fixed **actual gaps** (none when \(b=0\)). These give \(O(n)\) actual raw pairs and only divisor-many primes per nonzero chord, giving squared global cost \(Ln^2\) separately. This proves all even depths for general cubics.

**Unit raw gap \(j=0\), pure cubics at odd depth \(k\ge3\).** Write \(e=k\) and \((a,b_0)=(x,y)\). In the next display we denote \(b_0\) by \(b\) (a raw second endpoint, **not** the zero linear coefficient). Then
\[
 N(x-\omega y)=p^e(s/t),\qquad p\nmid s/t.
\]
An inert \(p\) cannot occur: positive norm valuation at an inert prime requires this rational prime to divide \(x-\omega y\) in the ring, hence both integer coordinates. A split \(p\) cannot divide both prime orientations for the same reason. Ramified \(3\) was removed. For either split orientation we can therefore write
\[
 x-\omega y=\gamma(z+w\omega)^e,\qquad
 N(z+w\omega)=p,\quad N(\gamma)=s/t.
\]
There are at most \(L\) choices for \(\gamma\), including its possible unit. The functional \(\ell(u+v\omega)=u+v\) forces
\[
 \ell\bigl(\gamma(z+w\omega)^e\bigr)=t.                                    \tag{*}
\]
The binary form here is integer and, over \(\mathbb C\), is a sum of two nonzero \(e\)-th powers of independent linear forms with nonzero scalar coefficients. Indeed \(\ell(\alpha)=c\alpha+\overline c\,\overline\alpha\) for a fixed nonzero \(c\), by the conjugate embeddings. Thus it has \(e\) distinct projective roots. Also \(z,w\) are coprime because their norm is a rational prime.

For \(e\ge3\) use the coefficient-uniform upper bound \(O_e(C_e^{\omega_{\mathbb Z}(|t|)})\) for primitive solutions of a squarefree binary form of degree \(e\) at nonzero \(t\). This form of the theorem, **including reducible squarefree forms**, follows from [Evertse, 1983 thesis, Theorem 6.4(i)](https://pub.math.leidenuniv.nl/~evertsejh/jhethesis.pdf#page=88) with \(K=\mathbb Q\). If a root is at infinity, a unimodular substitution moves it off infinity; primitivity and the right-hand side are unchanged. Any one or two excluded coordinate directions cost \(O_e(1)\). See also [Evertse's published work on Thue–Mahler](https://link.springer.com/article/10.1007/BF01388644). An upper depending on the variable coefficients \(\gamma\) would not suffice. The classical divisor bound gives \(C_e^{\omega_{\mathbb Z}(|t|)}\le L\).

This gives at most \(L\) possibilities for \(p,x,y\) at fixed \(s\) after the \(L\) choices of \(t,\gamma\). Each finite collection of pointwise-capped cases has total mass \(Ln^2\); multiply by that pointwise cap. The global singular and exceptional gap cases were already priced in \(\ell^2\). This completes (1).

**Quadratic box bound used at an even unit-gap depth.** For an integer binary quadratic \(G(z,w)=Az^2+Bzw+Cw^2\) of nonzero discriminant \(D=B^2-4AC\), with coefficients, \(z,w\), and nonzero \(t\) all of polynomial height, first apply a bounded unimodular substitution so that \(A\ne0\). Then \((2Az+Bw)^2-Dw^2=4At\ne0\). If \(D\) is a rational square, exact factorization bounds the solutions by divisors of \(4At\). Otherwise let \(D=d u^2\) with \(d\) squarefree. The element \(\eta=(2Az+Bw)+u w\sqrt d\) is an algebraic integer in the quadratic field of discriminant of polynomial height, and has norm \(4At\ne0\). There are divisor-many ideals of this norm (splitting degrees are at most two), uniformly in \(d\). Each principal ideal's possible generators differ by units. In imaginary quadratic fields there are at most six; in a real quadratic field the larger absolute embedding of any generator of the free unit group is at least \((1+\sqrt5)/2\) (degree two, norm \(\pm1\), integral trace). Both absolute embeddings of \(\eta\) are at most a fixed power of \(M\) and, by their nonzero integer product, each is also at least the reciprocal power. Thus only \(O_k(\log M)\) generators of each ideal occur in the box, without any class number or regulator constant. The map from \((z,w)\) to \(\eta\) is injective. This proves the needed \(L\) bound.

## 2. Real Fourier consequences and explicit boundary

Let \(Z(\theta)=|\sum_{x\in A}e(\theta f(x))|^2-r_0=\sum_{d\ne0}r(d)e(d\theta)\), where \(r_0\le3n\) counts exact equal scores. For any complex \(c_p\), and separately for arbitrary true pair masks of absolute value \(\le1\) or phases chosen per prime in each \(Z_p\) in place of \(Z\),
\[
 \int_0^1\left|\sum_{p\in\mathcal P}c_p Z_p(p^k\theta)\right|^2d\theta
     \le L n^2\sum_{p\in\mathcal P}|c_p|^2.                               \tag{2}
\]
Indeed the diagonal is \(\sum_{d\ne0}r(d)^2\le Ln^2\). For \(p\ne q\), \(p^kd=q^kd'\) implies \(d=q^ks,d'=p^ks\). All absolute off-diagonal entries summed are bounded by (1). Equivalently, for
\[
 Y_p(\theta)=\sum_{s\ne0} r(p^ks)e(s\theta)
           =\frac1{p^k}\sum_{a\bmod p^k}Z\bigl((\theta+a)/p^k\bigr)
\]
one also has \(\|\sum_p |c_p|Y_p\|_2^2\le Ln^2\sum_p|c_p|^2\). This follows by coefficientwise domination from the full bank bound (1) and \(\max_p|c_p|\le(\sum|c_p|^2)^{1/2}\); again the coefficients may carry arbitrary values of modulus at most their original counts. The same method applies after a fixed rational affine root change for a cubic with vanishing depressed linear term, since clearing denominators scales all the physical score differences by one common constant before taking orthogonality in (2). At odd depth this does not extend to a general nonzero depressed linear term.

Bessel duality also gives the original near-band use at these depths. If \(\Omega\subset\{|F|\ge V\}\) has measure \(\mu>0\), at most \(Ln^2/(\alpha^2\mu V^4)\) distinct primes satisfy \(|\Omega\cap[p^k]^{-1}\Omega|\ge\alpha\mu\) when \(\alpha V^2\ge2r_0\). Indeed each inner product with \(1_\Omega\) is at least \(\alpha\mu V^2/2\); apply (2) by duality. If \(\mu V^8\ge T/L\) and \(T\ge n^{5+\delta}\), this number is \(O(Ln^{1-\delta}/\alpha^2)\) as \(V\le n\). This extends the cited prime-square near-band **selection** estimate, not a supply of such overlaps or of a second physical translation.

As one direct tail consequence, for any \(V,K\) with \(KV^2>|\mathcal P|r_0\), the set of angles where at least \(K\) of the actual dilates satisfy \(|F(p^k\theta)|\ge V\) has measure at most
\[
 \frac{Ln^2|\mathcal P|}{(KV^2-|\mathcal P|r_0)^2}.
\]
Indeed the sum of the centered functions is at least the positive quantity \(KV^2-|\mathcal P|r_0\) on this set, by nonnegativity of all \(|F|^2\)'s before centering. This is not a pointwise independence statement about peak indicators.

**Unpaid.** A physical shift \(d+j/p^3\) is an additive translation, not this dilation. Parseval of the positive pooled lag law on the additive grid uses \(p^3\mid(\ell-\ell')\), which for genuinely different chords consists of four raw roots, not one chord. The argument above does not control that alias, or the unshared signed octet stock, or supply a high inventory of independent winners. For odd depth and nonzero depressed linear coefficient \(b\), only \(j=0,\ t^2+4b\ne0\) remains unpaid: the equation \(3u^2=4(s/t)p^k-t^2-4b\) is an odd-degree family of variable-coefficient curves (Mordell type at \(k=3\)), not a fixed quadratic norm or fixed Eisenstein norm. Additive alias on the original true lag stock remains the next separate test.

**Finite check in Actions.** The companion regression constructs prime-to-gap split, divisible-gap primitive, common scale, ramified nonpure derivative, exceptional Pell gap, bad-prime, signed and zero-endpoint fixtures. It independently compares actual divided differences and normalized boxes with exact integer Fourier overlaps. It checks identities and classifications, not the asymptotic theorem.
