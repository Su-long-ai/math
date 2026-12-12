# Pure-cubic off-diagonal Haar dilation at the native prime cube

**PROVED — global pure-cubic single-chord bound, not a fourth-root alias bound or the unrestricted scalar eighth moment.** All roots and all equalities here are actual integers. In contrast to an additive shift by a physical numerator \(j/p^3\), the dilation in (2) is the real map \(\theta\mapsto p^3\theta\).

## 1. A square-summable inventory of divided nonzero chords

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(r(d)=\#\{(x,y)\in A^2:x^3-y^3=d\}\), and set \(r(0)=0\) in this note. For any bank of distinct primes \(\mathcal P\),
\[
 \sum_{s\ne0}\biggl(\sum_{p\in\mathcal P}r(p^3s)\biggr)^2
     \ \ll_\epsilon M^\epsilon n^2.                                      \tag{1}
\]
The bank can be chosen after the alphabet. No short interval, density, dyadic scale, or sign condition is used. In fact for every fixed exponent \(k\ge2\) with \(k\equiv0,2\pmod3\), (1) holds with \(p^k\), and an implied constant depending on \(k\). Here and below \(L\) may denote different \(O_{\epsilon,k}(M^\epsilon)\) factors, with a smaller input epsilon used before finitely many multiplications.

**Elementary accounting.** For every nonzero \(d\), \(r(d)\ll_\epsilon M^\epsilon\) (when nonempty): choose the signed divisor \(t=x-y\mid d\), then \((x-y)(x^2+xy+y^2)=d\) leaves a quadratic in \(y\). Without \(A\) the same uniform bound applies to roots in this box or to any representations of a fixed \(d\) of polynomial magnitude. The total mass \(\sum_{s\ne0}\sum_p r(p^ks)\le Ln^2\) since any actual nonzero score difference has only divisor-many contributing primes. For fixed \(s\), primes \(p\mid 6s\) contribute at most \(L\) pointwise, since there are divisor-many such primes and \(r(p^ks)\le L\). Their full contribution to (1) is therefore at most \(Ln^2\). We take \(p\nmid6s\) from now on.

Write \(x=p^j a,\ y=p^j b\), where \(j=\min(v_p(x),v_p(y))\), allowing \(v_p(0)=+\infty\). Then \(k=3j+e\), \(e\ge0\), and \(a^3-b^3=p^es\). The number of possible \(j\) is bounded in \(k\), and \(e\) is either \(0\) or at least \(2\) for the stated exponents.

**Residual exponent \(e\ge2\), raw gap divisible by \(p\).** Write \(t=a-b\ne0\). If \(p\mid t\), then \(a\equiv b\not\equiv0\bmod p\) and \(a^2+ab+b^2\equiv3a^2\not\equiv0\bmod p\), so \(t=p^e t_0\) with \(t_0\mid s\). For each fixed signed \(t_0\), the independent equation \(a^2+ab+b^2=s/t_0>0\) has at most \(L\) integer pairs: it is the norm of \(a-\omega b\) in the Euclidean Eisenstein ring, where \(\omega^2+\omega+1=0\), and factorization and its six units give a divisor bound. Each pair leaves at most one prime \(p\) from \(t=p^e t_0\). This case includes primitive pairs with a deep raw gap; it is **not** correct to infer \(p\mid x,y\) from \(p\mid x-y\).

**Residual exponent \(e\ge2\), raw gap prime to \(p\).** Now \(t\mid s\), and
\[
 N(a-\omega b)=p^e(s/t),\qquad p\nmid s/t.
\]
An inert \(p\) cannot occur: positive norm valuation at an inert prime requires this rational prime to divide \(a-\omega b\) in the ring, hence both integer coordinates. A split \(p\) cannot divide both prime orientations for the same reason. Ramified \(3\) was removed. For either split orientation we can therefore write
\[
 a-\omega b=\gamma(z+w\omega)^e,\qquad
 N(z+w\omega)=p,\quad N(\gamma)=s/t.
\]
There are at most \(L\) choices for \(\gamma\), including its possible unit. The functional \(\ell(u+v\omega)=u+v\) forces
\[
 \ell\bigl(\gamma(z+w\omega)^e\bigr)=t.                                    \tag{*}
\]
The binary form here is integer and, over \(\mathbb C\), is a sum of two nonzero \(e\)-th powers of independent linear forms with nonzero scalar coefficients. Indeed \(\ell(\alpha)=c\alpha+\overline c\,\overline\alpha\) for a fixed nonzero \(c\), by the conjugate embeddings. Thus it has \(e\) distinct projective roots. Also \(z,w\) are coprime because their norm is a rational prime.

For \(e\ge3\) use the coefficient-uniform upper bound \(O_e(C_e^{\omega(|t|)})\) for primitive solutions of a squarefree binary form of degree \(e\) at nonzero \(t\). This form of the theorem, **including reducible squarefree forms**, follows from [Evertse, 1983 thesis, Theorem 6.4(i)](https://pub.math.leidenuniv.nl/~evertsejh/jhethesis.pdf#page=88) with \(K=\mathbb Q\). If a root is at infinity, a unimodular substitution moves it off infinity; primitivity and the right-hand side are unchanged. Any one or two excluded coordinate directions cost \(O_e(1)\). See also [Evertse's published work on Thue–Mahler](https://link.springer.com/article/10.1007/BF01388644). An upper depending on the variable coefficients \(\gamma\) would not suffice. The classical divisor bound gives \(C_e^{\omega(|t|)}\le L\).

For \(e=2\) we give a separate justification below for the uniform squarefree quadratic bound in the needed polynomial box; here only size \(O_k(M^{O_k(1)})\) and nonzero right side are used. In both cases this supplies at most \(L\) actual possibilities for \(z,w\) and therefore \(p,a,b\) at fixed \(s\) after the \(L\) choices of \(t,\gamma\). The entire mass of the two \(e\ge2\) cases above is still bounded by \(Ln^2\); multiplying by the pointwise cap gives (1) for these cases.

**Residual exponent zero.** Here \(j=k/3\ge1\), \(a^3-b^3=s\), and there are at most \(L\) ordered reduced pairs \((a,b)\) for this \(s\). Define \(I_{a,b}=\#\{p:p^j a,p^j b\in A\}\), restricted to the actual bank and primitive conditions if desired. For nonzero reduced vertices consider the bipartite graph with edges \((p,a)\) when \(p^j a\in A\); its edge count is at most \(Ln\) by divisors of nonzero raw roots. Now \(\sum_{a,b\ne0}I_{a,b}^2\le (Ln)^2\): each ordered rectangle, with degeneracies permitted, is specified by its two ordered opposite edges. If a single coordinate is zero, \(\sum_{a\ne0}I_{a,0}^2\) (or \(I_{0,b}\)) is bounded by the same squared edge count. Both zero never occurs. Thus \(\sum_{s\ne0}(\sum_{a^3-b^3=s}I_{a,b})^2\le L\sum_{a\ne b} I_{a,b}^2\le Ln^2\). This last part is inherently an averaged bound: a fixed normalized chord can arise at many primes through actual scaled roots present in \(A\).

**Quadratic box bound used for \(e=2\).** For an integer binary quadratic \(G(z,w)=Az^2+Bzw+Cw^2\) of nonzero discriminant \(D=B^2-4AC\), with coefficients, \(z,w\), and nonzero \(t\) all of polynomial height, first apply a bounded unimodular substitution so that \(A\ne0\). Then \((2Az+Bw)^2-Dw^2=4At\ne0\). If \(D\) is a rational square, exact factorization bounds the solutions by divisors of \(4At\). Otherwise let \(D=d u^2\) with \(d\) squarefree. The element \(\eta=(2Az+Bw)+u w\sqrt d\) is an algebraic integer in the quadratic field of discriminant of polynomial height, and has norm \(4At\ne0\). There are divisor-many ideals of this norm (splitting degrees are at most two), uniformly in \(d\). Each principal ideal's possible generators differ by units. In imaginary quadratic fields there are at most six; in a real quadratic field the larger absolute embedding of any generator of the free unit group is at least \((1+\sqrt5)/2\) (degree two, norm \(\pm1\), integral trace). Both absolute embeddings of \(\eta\) are at most a fixed power of \(M\) and, by their nonzero integer product, each is also at least the reciprocal power. Thus only \(O_k(\log M)\) generators of each ideal occur in the box, without any class number or regulator constant. The map from \((z,w)\) to \(\eta\) is injective. This proves the needed \(L\) bound.

## 2. Real Fourier consequences and explicit boundary

Let \(Z(\theta)=|\sum_{x\in A}e(\theta x^3)|^2-n=\sum_{d\ne0}r(d)e(d\theta)\). For any complex \(c_p\), and separately for arbitrary true pair masks of absolute value \(\le1\) or phases chosen per prime in each \(Z_p\) in place of \(Z\),
\[
 \int_0^1\left|\sum_{p\in\mathcal P}c_p Z_p(p^k\theta)\right|^2d\theta
     \le L n^2\sum_{p\in\mathcal P}|c_p|^2.                               \tag{2}
\]
Indeed the diagonal is \(\sum_{d\ne0}r(d)^2\le Ln^2\). For \(p\ne q\), \(p^kd=q^kd'\) implies \(d=q^ks,d'=p^ks\). All absolute off-diagonal entries summed are bounded by (1). Equivalently, for
\[
 Y_p(\theta)=\sum_{s\ne0} r(p^ks)e(s\theta)
           =\frac1{p^k}\sum_{a\bmod p^k}Z\bigl((\theta+a)/p^k\bigr)
\]
one also has \(\|\sum_p |c_p|Y_p\|_2^2\le Ln^2\sum_p|c_p|^2\). This follows by coefficientwise domination from the full bank bound (1) and \(\max_p|c_p|\le(\sum|c_p|^2)^{1/2}\); again the coefficients may carry arbitrary values of modulus at most their original counts. The same method applies after a fixed rational affine root change for a cubic with vanishing depressed linear term, since clearing denominators scales all the physical score differences by one common constant before taking orthogonality in (2). This does not apply to a general nonzero depressed linear term.

As one direct tail consequence, for any \(V,K\) with \(KV^2>|\mathcal P|n\), the set of angles where at least \(K\) of the actual dilates satisfy \(|F(p^k\theta)|\ge V\) has measure at most
\[
 \frac{Ln^2|\mathcal P|}{(KV^2-|\mathcal P|n)^2}.
\]
Indeed the sum of the centered functions is at least the denominator's positive square root on this set, by nonnegativity of all \(|F|^2\)'s before centering. This is not a pointwise independence statement about peak indicators.

**Unpaid.** A physical shift \(d+j/p^3\) is an additive translation, not this dilation. Parseval of the positive pooled lag law on the additive grid uses \(p^3\mid(\ell-\ell')\), which for genuinely different chords consists of four raw roots, not one chord. The argument above does not control that alias, or the unshared signed octet stock, or supply a high inventory of independent winners. The excluded exponents \(k\equiv1\pmod3\) leave possible residual \(e=1\), where (*) is linear and the same proof has no pointwise cap. Additive alias on the original true lag stock remains the next separate test.

**Finite check in Actions.** The companion regression constructs prime-to-gap split, divisible-gap primitive, residual-zero shared scale, bad-prime, signed and zero-endpoint fixtures. It independently compares actual divided differences and normalized boxes with exact integer Fourier overlaps. It checks identities and classifications, not the asymptotic theorem.
