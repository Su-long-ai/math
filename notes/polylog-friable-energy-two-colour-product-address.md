# Two-colour product addresses and the induced-growth obstruction

18 December 2026 UTC. **Exact arithmetic addresses and a limitation of a small-multiplicative-growth argument, not an energy saving.** Use the real cross-coprime receiver of the [S01 reduction](polylog-friable-energy-cross-coprime-reduction.md). All height and modulus conditions below are on the actual integers.

## 1. One reduced product ratio recovers the unknown physical gap

Take a labelled positive word at height at most \(H\):
\[
 k=x-x'=z-z'\ne0,\qquad \gcd(xx',zz')=1,\qquad
 h=x-z=x'-z',\qquad s=x+z'=x'+z.
\]
Here \(h\ne0\) (otherwise cross-coprimality forces all roots to be \(1\)). Write
\[
 g=(x,x'),\quad f=(z,z'),\quad
 (x,x',z,z')=(ga,gc,fb,fd),\qquad \ell=k/(gf).
\]
The two real common factors are coprime, so \(gf\mid k\). The four positive cofactors \(a,b,c,d\) are pairwise coprime. Consequently **both** displayed fractions are reduced:
\[
 U=\frac{xz}{x'z'}=\frac{ab}{cd},\qquad
 J=\frac{xz'}{x'z}=\frac{ad}{cb}.
\]
If the two shores use a fixed disjoint red/blue prime partition, either fraction alone specifies \(a,b,c,d\) in their labelled positions by factoring its numerator and denominator by colour. This need not specify \(h\) in advance. Indeed, \(a-c=f\ell\), \(b-d=g\ell\) are nonzero of the same sign and
\[
 |\ell|=(|a-c|,|b-d|),\qquad
 g=\frac{|b-d|}{|\ell|},\qquad f=\frac{|a-c|}{|\ell|}.
\]
Thus the original word and true \(h\) are determined. With no fixed colour partition, the fibre of either reduced fraction \(A/B\) has size at most \(\tau(A)\tau(B)\): split the two numerator and the two denominator positions by choosing an ordered divisor of each, then reject splits that fail the original conditions. The bound is \(H^{o(1)}\) because \(A,B\le H^2\). Neither recovery needs squarefreeness.

The identities of signed numerators are
\[
 ab-cd=\ell s,\qquad ad-cb=-\ell h.
\]
In particular neither fraction is \(1\). Reversing the order on both shores replaces both fractions by their reciprocals, fixes \(h,s\), and changes the sign of \(k\). Exchanging the two labelled shores changes the sign of \(h\) and reciprocates \(J\) but fixes \(U\); with prescribed colours it also exchanges the palettes.

This uses the rank-one recovery from two coordinate ratios, but compresses those ratios to **one** scalar (the colours unpack it). Unlike the [whole-word moments](polylog-friable-energy-whole-word-ratio-moments.md), it only needs disjoint colours between shores and allows shared primes within either shore before the reduction. The [cube-class readings](polylog-friable-energy-shared-cube-class.md) use two exact normalized scores for recovery, or a divisor/Thue fibre for one cube class. The [reciprocal address](polylog-friable-energy-reciprocal-words.md) recovers from a different, single integer numerator, while the [real determinant windows](polylog-friable-energy-real-determinant-windows.md) restrict the unnormalized integer \(-kh\). None is an assertion of the one-reduced-fraction fibre above.

For **any** true \(q\mid h\), all four roots, and hence all its cofactors, are units modulo \(q\). The crossing address satisfies \(J\equiv1\bmod q\); every Dirichlet character modulo \(q\) then takes the value \(1\). The direct address \(U\) is only necessarily a square unit modulo \(q\).

This native signal is not an energy bound. For example, with fixed colours, nonnegative word weights \(v\), and any bank \(\mathcal Q\) of ordinary moduli of polynomial height, complete character orthogonality and this injection give only
\[
 \sum_{q\in\mathcal Q}\frac1{\varphi(q)}
   \sum_{\chi\bmod q}\left|\sum_W v(W)\chi(J(W))\right|^2
 \ \le\ |\mathcal Q|\sum_W v(W)^2+H^{o(1)}\left(\sum_W v(W)\right)^2 .
\]
Interpret a rational character as zero unless both reduced entries are units. For unequal fractions the actual nonzero cross numerator has size at most \(2H^4\), so divisor-many moduli can make the fractions congruent. The same argument with the literal equal-word term removed still has the full quadratic off-diagonal budget. It does not control the distribution on the position-dependent family \(q\mid h(W)\). Nor is a short menu of such fractions forced: counting the two apparent smooth entries through \(H^2\) allows an exponent \(4/3\) at a polynomial-scale height.

## 2. Exact multiplicative Sidon property on a fixed real difference

Fix the literal \(h\ne0\) and one disjoint colour partition, and use actual positive pairs \((x_i,x_i-h)\) in those colours. Put \(P_i=x_i(x_i-h)\). An integer product \(P_iP_j\) reveals
\[
 A=x_i x_j,\qquad B=(x_i-h)(x_j-h)
\]
by splitting the colours. As \(A-B=h(x_i+x_j-h)\), it also reveals \(x_i+x_j\). Thus it determines the unordered pair of witnesses, with repetition allowed. For any complex weights \(w_i\) the ordinary multiplicative energy of the \(P_i\) is exactly
\[
 2\left(\sum_i |w_i|^2\right)^2-\sum_i |w_i|^4.
\]
This is a row statement; equality of products \(P_iP_j\) alone does not specify an unknown \(h\).

One might try to use a shared-factor sector to fit these distinct products into a small true inventory. If \(a_0\mid x_i,x_j\) and \(b_0\mid x_i-h,x_j-h\), the real shortened product has height \(H^4/(a_0b_0)^2\). Even allowing unknown \(h\), each full product reveals the two colour products and leaves only divisor-many nonzero candidates for \(h\) from \(A-B\). For true factor dyads \(a_0\asymp H^{\rho_1}, b_0\asymp H^{\rho_2}\), counting the shortened smooth products and the two actual smooth factor menus therefore gives the exponent
\[
 \frac{4-2\rho_1-2\rho_2}{3}+\frac{\rho_1+\rho_2}{3}
       =\frac{4-\rho_1-\rho_2}{3}
\]
up to \(o(1)\), using the usual frozen smooth upper count \(H^{t/3+o(1)}\) through \(H^t\). This particular upper budget would need \(\rho_1+\rho_2>7/4\) to pass \(3/4\); in fact \(a_0b_0\mid k\ne0\), so \(\rho_1+\rho_2\le1+o(1)\). The need to count the menus cannot be bypassed by replacing actual colours with a different partition for each candidate product.

## 3. Maximal induced tripling also holds on shallow true layers

Every set \(D\) of actual squarefree endpoints, true squarefree short factors or shortened squarefree cofactors has
\[
 \inf_{B,C\subset\mathbb Q_{>0}}\frac{|DBC|}{\sqrt{|B||C|}}=|D|,
\]
where both multiplier sets are finite and nonempty. Prime valuations on the finite union of all primes embed \(D\) in a Boolean cube, with negative valuations of the multiplier menus allowed in the ambient lattice. Apply [Matolcsi–Ruzsa–Shakan–Zhelezov, Theorem 2.7](https://arxiv.org/html/2003.04075); singletons give equality in the infimum. A primitive pair of squarefree endpoints also has squarefree \(P_i\), and \(x\mapsto x(x-h)\) is injective on the actual positive branch. The statement therefore applies to subsets of its same-gap product stock.

There is an exact weighted counterpart. Write \(\bar\ast\) for multiplicative max convolution, and let \(F,G,K\) be nonnegative finitely supported functions on \(\mathbb Q_{>0}\), with \(F\) supported on squarefree integers. Then
\[
       \|F\bar\ast G\bar\ast K\|_1
          \ge \|F\|_1\|G\|_2\|K\|_2.
\]
In valuation coordinates, induct on the number of primes. On an output slice the norm of the pointwise maximum is at least the **maximum**, not the sum, of the candidate slice norms. Induction supplies the three slice norms; the sequence of first slice masses has at most two entries, at \(0,1\). Sum the output slices and apply the two-point inequality in [Theorem 11.1](https://arxiv.org/html/2003.04075) with conjugate exponents \(2,2\). Zero masses are harmless, and singleton auxiliary functions give equality in the normalized infimum.

Thus neither arbitrary auxiliary multiplier menus nor nonnegative dyad weights give small induced tripling on these actual squarefree layers. For example [Pálvölgyi–Zhelezov, Theorem 1.3](https://arxiv.org/html/2003.04648) bounds the squared weighted \(L^4\) constant by \(10\beta_*^{1/\epsilon}|D|^{2\epsilon}\). For \(|D|=H^{1/3+o(1)}\), this upper bound would require \(2c/\epsilon+4\epsilon/3<1/12\) to reach energy below \(H^{3/4}\), where \(c=\log \beta_*/\log H\). Even the optimized sufficient region requires \(c<1/1536\), not the actual \(c=1/3+o(1)\). This is an applicability obstruction to that theorem, not a consequence about additive energy from maximal multiplicative growth.
