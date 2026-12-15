# Raised common gcd depth and the fixed-weight barrier

2026-12-15 UTC · **Proved auxiliary construction and obstructions. The smooth-energy target remains open.**

## A genuine large common modulus can be made deeper

In an individual rich double-mark cell from the [integer receiver](polylog-friable-energy-double-cofactor.md), write the two true gaps as \(h_1=r't,\ h_2=q't\). Select primitive pairs after dividing by their actual within-lane gcds \(d_1,d_2\), chosen to be fixed on their respective subfamilies. On the sector where these gcds are subpower, this selection loses only a subpower because each is a divisor of the fixed nonzero gap. It is also possible to use the argument on any chosen sector where enough pairs of the same gcd survive; it is not a claim that all untrimmed cofactor pairs have a small gcd.

Set \(T=|t|/\gcd(|t|,d_1d_2)\). Each resulting reduced positive ratio \(v/w\) has \(|v-w|=|h_i|/d_i\), \(v\equiv w\bmod T\), and \(\gcd(vw,T)=1\). In particular these are real pair ratios, not freely chosen representatives. Assume both lanes retain at least \(X^{\eta-o(1)}\) distinct ratios of numerator and denominator at most \(X^C\), with \(T\ge X^\theta\), and that their prime palettes are disjoint. The distinctness at a fixed nonzero gap follows already from the rational ratio itself and the fixed cancelled gcd. A second random coloring of each lane's primes into numerator and denominator classes keeps at least \(X^{-o(1)}\) of its ratios in one orientation: the reduced entries have \(O(\log X/\log\log X)\) distinct prime factors in total. Between any two surviving ratios in the same lane there can be no multiplicative cancellation when multiplying their numerators and denominators.

For every fixed integer \(j\), at least \(X^{\eta j-o(1)}\) distinct products of \(j\) ratios remain in each lane. The common numerator and denominator determine every represented word up to a fixed-order divisor multiplicity \(X^{o(1)}\). All products are \(1\bmod T\). Modulo \(T^k\), their principal subgroup has order \(T^{k-1}\), even for composite \(T\). Choose
\[
 k=1+\left\lfloor\frac{\eta j\log X}{2\log T}\right\rfloor.
\]
A largest residue fibre has at least \(X^{\eta j/2-o(1)}\) distinct elements. Divide by a fixed member of that fibre. This gives equally many reduced ratios \(z\equiv1\bmod T^k\) of numerator and denominator at most \(X^{2Cj}\), in the same lane's palette. Removing the identity leaves multiplicatively independent pairs across the two lanes. If \(z_i=a_i/b_i\) is one from each lane, then
\[
 \log\gcd(a_1-b_1,a_2-b_2)\ \ge k\log T
 \ >(\eta j/2)\log X.
\]
At this scale the pair's sum of logarithmic rational heights is at most \(4Cj\log X\), so the common gcd has a fixed relative height lower bound. The many candidate points also permit avoiding any fixed union of bounded-degree plane curves: a nonvertical component has bounded fibres off finitely many coordinates, and vertical components eliminate only finitely many of the first coordinates. Neither conclusion provides a low-complexity exceptional set uniform in the changing union of prime supports.

## Why the congruence alone is not the missing arithmetic fact

For fixed \(0<\theta<C/3\), even arbitrary residue fibres can model this entire multiplicative construction. Split a positive fraction of the primes near \(y=(\log X)^{3/2}\) into each of two disjoint palettes. Squarefree products of \(\lfloor C\log X/\log y\rfloor\) such primes have cardinality \(X^{C/3-o(1)}\), lie at \(X^{C-o(1)}\), and some dyadic shell retains a subpower fraction. Choose a prime \(T\asymp X^\theta\) coprime to both palettes. In each lane a residue fibre modulo \(T\) contains at least \(X^{C/3-\theta-o(1)}\) such smooth numbers. Divide its members by one fixed member, then reduce and apply the same numerator/denominator coloring. They are independent across palettes, and the raised-depth construction applies with all these genuinely smooth ratios. But their original additive numerators differ (they are merely multiples of \(T\)). Thus a contradiction cannot follow only from smoothness, large congruence class, private palettes, and multiplicative independence. It must use the **same exact** physical gap.

The general available [Noubissie GCD theorem](https://arxiv.org/html/2611.11341v1#S1.SS2.SSS0.Thmtheorem9) gives bounded degrees but an exceptional-curve budget exponential in the size of the allowed prime set. The full set of primes up to \(y\) is too large. Counting only the places of each individual point does not give common exceptional curves; it introduces varying supports. On the other hand, if the genuine two-lane primitive ratios at balanced \(q,r=X^{1/10+o(1)}\) could be covered globally by \(X^{3/20-\epsilon}\) common bounded-degree curves, a direct count of the corresponding words would suffice. A nonvertical, nonhorizontal curve costs \(X^{3/5+o(1)}\): fix a first cofactor pair in the literal shorter stock, choose among finitely many second ratios, restore its subpower gcd multiplier, and charge compatible labels by their divisibility in the nonzero physical gaps. Vertical or horizontal components are cheaper. This is a conditional direct word bound, not a bound after multiplying by both Cauchy banks.

## A common bounded weight envelope has too little entropy for the straightforward pigeonhole

Let \(L=\log X\), \(1\le j\le L^A\), and take a fixed number of positive rational coordinates of height at most \(\exp(CjL)\). Assume a single envelope \(G_p\ge0\), \(\sum_p G_p\le K\), with
\[
 |v_p(z_i)|\log p\ \ll jL\,G_p
\]
for every coordinate of every candidate. Then the logarithm of the number of admissible rational coordinate tuples is at most
\[
 O_{A,C}\left(\frac{jL}{\log L}\log(2+K)+\sqrt L\log(jL+2)\right),
\]
with the constant also depending on the fixed number of coordinates and the comparison constant. Indeed, an active prime \(p\ge\sqrt L\) uses \(G_p\gg(\log L)/(jL)\), so at most \(O(KjL/\log L)\) high slots are available. The total absolute signed exponent sum on such coordinates is \(O(jL/\log L)\) by the height bound; signs and stars-and-bars give the first term. For \(p<\sqrt L\), each exponent is \(O(jL)\) and there are at most \(\sqrt L\) primes, giving the second term. Thus \(K=L^{o(1)}\) admits only \(\exp(o(jL))\) candidates. It cannot retain the \(\exp(cjL)\) count used above to force fixed *relative* gcd depth.

This envelope obstruction applies to the standard centered private-palette forms for the ideal \((u-1,v-1)\). At a finite place supporting exactly one of \(u,v\), take evaluation forms on monomials of total degree at most \(m\ge 2\), with a locally smallest reference monomial subtracted. When \(|u|_p<1\), the reference may be \(u^m\), and the forms at \(1,u^{m-1}\) have exact \(p\)-adic log-size spread \((m-1)|v_p(u)|\log p\). When \(|u|_p>1\), use reference 1 and forms at \(u,u^m\); interchange coordinates for the other lane. Subtracting the mean of the log-sizes leaves the maximum at least their spread divided by the fixed dimension. Normalize by \(\log Q=O(jL)\) to keep a fixed fractional deficit in the twisted-height threshold. This yields the envelope's required valuation lower bound. Padding smaller local weights to remove the spread must be paid for from the corresponding product deficit.

[Stephan, Theorem 2.1 and §3.1](https://arxiv.org/html/2611.16536v1#S2) shares intervals between differing weights at fixed forms under a common summable envelope. Its parameter \(R\) must also satisfy \(\#S_1\le R^n\), even when there are few different forms, and the lacunarity is \(\delta^{-1}\log(3R)\). The counting obstruction is for retaining an exponentially large set under one bounded envelope before pigeonholing. It does not exclude the existence of a few carefully correlated lacunary points, nor a different normalized choice of local forms using the exact gap.

## A genuine odd-shift logarithmic reading

On an odd submodulus \(T\) where a lane's primitive exact shift is \(h=bT\) with \((b,T)=1\), take \(a=(u_0+h)/u_0\) for a true denominator \(u_0\) coprime to \(T\). At each \(p\mid T\), \(v_p(a-1)=v_p(T)\). The odd-prime lifting-the-exponent formula therefore gives order \(T^{k-1}\) modulo \(T^k\), so \(a\) generates the entire principal subgroup. Let \(b(u)\) be the exponent of \((u+h)/u\) in that cyclic group. For \(p\mid T\) it satisfies the exact truncated isometry
\[
 \min(v_p(b(u)-b(v)),(k-1)v_p(T))
 =\min(v_p(u-v),(k-1)v_p(T)),\qquad
 b(u)\equiv u_0/u\pmod T\quad(k\ge2).
\]
In fact \((u+h)v/(u(v+h))-1=h(v-u)/(u(v+h))\), and the denominators are units; apply the same lifting formula. Expand at first order modulo \(T^2\) for the last equality. The subgroup and equality require the stated odd/exact-valuation sector, not every marked gap without modification. This is a genuine exact-shift strengthening of the arbitrary residue-fibre model. It gives injectivity on one cofactor lane once \(T^{k-1}\) exceeds its denominator range, **not** density or expansion for sums of the logarithmic readings.

A conditional correlated-height step uses any reference \(a\equiv1\bmod T^{k_0}\), anchors \(a^{sD}\) for \(0\le s<N\), and shorter corrections of logarithmic height at most \(B\), themselves \(1\bmod T^{k_0}\) and injective modulo \(T^k\). If the corrections' cardinality times \(N\) exceeds \(T^{k-k_0}\), two different anchors must collide. The resulting ratio is \(a^\ell c_1/c_2\equiv1\bmod T^k\) with \(D\le|\ell|\le(N-1)D\), and relative height error at most \(2B/(D h(a))\). It cannot be the rational identity when \(Dh(a)>2B\). The crude rational cardinality bound of \(O(e^{2B})\) means this entropy mechanism alone only pushes new depth by \(O(B+\log N)\). Very many nested multiplicative heights with bounded aggregate new weights therefore cannot be inferred from this step by demanding a fixed depth fraction at each level. It remains open whether the exact-shift isometry gives enough modular mixing to replace the entropy requirement by a sharper crossing.


A related effective deep-ring bound uses both genuine lanes. Suppose \(h_1=\lambda t,\ h_2=\mu t>0\), with \(\lambda,\mu\) smooth and \(u,u+h_1,v,v+h_2\) all smooth, at most \(U\); restrict to odd primes \(p>y\) dividing \(t\). Write the ratio of the products of the two same-sum pairs in the mixed sign form
\[
 z(u,v)=\frac{(u+\lambda t)v}{u(v+\mu t)} .
\]
Fix a representative \(z_0=A/B\) from the same cell and put \(C=(A-B)/t=\lambda v_0-\mu u_0\). Normalize a common \(p\)-adic logarithm by \(\log(1+t/u_*)\) for a fixed \(p\)-unit \(u_*\). Equality of normalized log readings modulo \(p^j\) means precisely
\[
 R=B\lambda v-A\mu u-Cuv=\ell p^j,\qquad
 (Cu-B\lambda)(Cv+A\mu)=-AB\lambda\mu-C\ell p^j .
\]
Here \(|R|\ll(\lambda+\mu)U^3\) and the right side of the factored identity is a \(p\)-unit. For \(C\ne0\), the divisor bound gives at most \(X^{o(1)}(1+(\lambda+\mu)U^3/p^j)\) pairs for this residue; the same proof works for powers of any odd \(y\)-rough divisor of \(t\). Taking exact rational equality, no aliases are needed and each \(z\ne1\) has only \(X^{o(1)}\) representations inside its cell. For the precise rational identity \(z=1\) the case is linear: \(\lambda v=\mu u\); since \(\lambda=r'\), \(\mu=q'\) are coprime, \(q u=r v\) and the original two same-sum pairs are swaps. At high enough depth the identity congruence also reverts to this exact equality. This gives a true mixed near-Sidon reading after the diagonal is removed. The receiver does not require a repeated nonzero product/log ratio, so the statement does not give a bound for its entire surviving paired stock.

**Next falsifiable proof test.** Find a common-system construction that exploits prescriptive equality of the integer differences, not just their congruence. In the raised-depth route, a viable variant must either construct correlated lacunary witnesses with bounded shared weights without an exponential fixed-envelope pigeonhole, or prove a new low-complexity exceptional set for these literal cofactor stocks.


## Deep mixed moments and an exact two-digit regression

For any finite set of distinct positive rationals with height bounded by a fixed power of \(X\), and any fixed moment order \(j\), its multiplicative \(j\)-energy is at most \(X^{o(1)}\) times the \(j\)-th power of its cardinality. Cover the rational set by \(X^{o(1)}\) numerator/denominator prime-sign palettes: an individual word uses only \(O(\log X/\log\log X)\) primes, so random fair signings give a cover of every word by a union bound in a polynomially bounded-height stock. Partition by an available palette. Within one palette every exact \(j\)-product factors without numerator-denominator cancellation and has at most \(X^{o(1)}\) represented words by fixed-order divisor bounds. Apply the triangle inequality to \(L^{2j}\) on the exact prime-exponent torus across palettes. Mixed moments follow by Hölder. Multiplicities at an individual ratio can be handled separately by the actual divisor inventory above (they are not presumed one).

For one or both lanes' true ratios of the form \((u+\lambda t)/u\), positive or negative multiplicative signs allowed, a comparison of two \(j\)-products has cross numerator divisible by \(t\). After this division it is \(O_j((\max|\lambda|)U^{2j-1})\). Indeed each product's numerator minus denominator telescopes by replacing one factor at a time, with a removed \(t\) and at most \(j-1\) other factors; then cross multiply the second entire denominator. Consequently an odd \(y\)-rough native \(P\mid t\) with \(P^k\) greater than this scale lifts normalized log-return equalities modulo \(P^k\) to exact rational product equality. This gives the fixed-order near-diagonal bound at these **deep** scales. For a progression of length \(J\) of distinct such readings, its \(j\)-fold sums have at most \(O_j(J)\) elements, so the subset has size \(X^{o(1)}J^{1/j}\) by Cauchy and the exact multiplicative energy bound. This does not assert useful anti-concentration in a wide fraction of the deep circle, or a small menu at the much shallower two-digit scale.

The [native signed-log GitHub Actions regression](https://github.com/Su-long-ai/math/actions/runs/49504409423/job/152402747281) checked five distinct true chord cells from the cofactor stocks at heights \(2^{10},2^{12},2^{14},2^{16},2^{18}\), with coprime marks and a genuine odd rough prime dividing the true \(t\) exactly once. It checks both lane first log digits, exact two-digit isometry on each lane's available entries, the signed mixed congruence against its literal divided numerator, and the companion integer factorization. It makes 25,600 sampled comparisons. At \(2^{18}\) the same cell has \((q,r,t,p)=(4,5,771,257)\) and 753/741 entries on its two respective lanes, all distinct in that lane's two-digit reading. This establishes finite map fidelity, **not** a small predictive two-digit menu or a power fit.
