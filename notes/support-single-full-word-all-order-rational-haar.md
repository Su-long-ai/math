# One complete literal word: rational Haar estimates uniform in the order

This is an arithmetic corollary of [the grouped true-target fan proof](support-single-full-word-rational-haar-fans.md), retaining its exact original word, all live masks and both original vertex weights. It changes **only** the supply of primes at which two target-head groups have different head-factor valuations. It does not claim that a fixed native character at a prime dividing the true level behaves like rational Haar.

Let the ambient height be \(M\le n^C\), let \(b\ge n^{1+\eta}\) be the comparable-weight actual nonzero-\(t\) roster size, and allow constants depending on \(C,\eta,f\). Write \(L=M^{o(1)}\) in the usual divisor sense (a bound by \(O_\epsilon(M^\epsilon)\) for each \(\epsilon>0\)). Independently assign a uniform \(m\)-th root of unity to each rational prime, and to \(-1\) independently assign a uniform sign if \(m\) is even (otherwise assign \(1\)). Extend multiplicatively to \(\mathbb Q^\times\). Then the normalized weighted fourth Schatten average for **one** complete original \(V\), with any static pair matrix of moduli at most one, is \(O(n^{-c})\) for some \(c=c(C,\eta,f)>0\), **uniformly for all integers \(m\ge2\)**. This includes an additional static old additive phase or old multiplicative phase in the pair matrix. Haar on the independent prime circles, and either sign convention at \(-1\), has the same bound. The bound may be weakened by decreasing \(c\) to absorb the divisor losses; it is not asserted at \(b\) of order \(n\).

## 1. Fixed true fan, and the missing different residues in the value group

Use precisely the grouping in the companion proof: the complete distinct actual target-head values \(x_1,\ldots,x_s\) and enough targets with each \(x_i\) have been fixed on the true right roster. The indices here are **head groups**, not separate sample draws in the same head group. The nuisance product \(N\ne0\) of fixed nonzero factors includes:
- all differences \(x_i-x_j\) and \(f(x_i)-f(x_j)\), all \(f'(x_i)\), and the small normalization primes;
- the required target \(\mathrm U,\mathrm N,\mathrm D\) gates, lower-curve smoothness and distinctness gates, and fixed base-row word factors in that proof.

As there, reject the finitely many exceptional target heads first at the true one-head completion cost \(Ln\), and the selected bounded packet is then clean. The absolute height of \(N\) is \(M^{O_{C,\eta,f}(1)}\). In particular \(N\) knows **no unknown source head**. For an actual proposed source head \(a\ne x_i\) put
\[
R_i(a;m)=\prod_{\substack{p\nmid N,\ p\mid (a-x_i)\\v_p(a-x_i)\not\equiv0\pmod m}}p .
\]
These squarefree divisors are pairwise coprime. If \(p\mid R_i(a;m)\), then \(a=x_i\bmod p\) and the ordinary derivative gate gives
\[
 v_p(f(a)-f(x_i))=v_p(a-x_i)\not\equiv0\pmod m,\qquad
 v_p(f(a)-f(x_j))=0\quad(j\ne i).
\]
The common unknown baseline of the literal relative word has a single \(p\)-valuation modulo \(m\). Therefore at least one of head groups \(i,j\) must compensate in the remaining factors at **every** one of its selected targets. This is the only use of parity in the original proof. Swapping roles of numerator and denominator changes a sign, not the distinction between zero and nonzero modulo \(m\). Accordingly the same fixed lower \(\mathrm D\)-intersections and CRT read out the entire source after its true head \(a\), as soon as the product of such primes exceeds the raw coordinate range. Neither the baseline's value nor its support is forecast.

## 2. Large order: fixed-support counting that is independent of \(m\)

For any fixed nonzero integer of height \(M^{O(1)}\), the number of positive integers \(\le O(M)\) all of whose prime divisors lie in its support is \(L\), uniformly for those heights. In detail, for every fixed \(0<\varepsilon<1\), Rankin at \(\varepsilon\) gives
\[
 O(M)^\varepsilon\prod_{p\mid K}(1-p^{-\varepsilon})^{-1}.
\]
The log of the product is \(O_\varepsilon(\sum_{p\mid K}p^{-\varepsilon})=o_\varepsilon(\log M)\), since there are \(O(\log M)\) primes and the \(j\)-th smallest prime is \(\ge j+1\). This remains uniform when appending a known squarefree divisor \(R\le O(M)\) to the support, with constants depending only on the fixed height exponent, not on \(m\).

If \(R_i(a;m)\le Y\), write \(\lvert a-x_i\rvert=u v^m\), by reducing each prime exponent modulo \(m\). Now \(u\le O(M)\) has all its primes in \(N R_i\), and \(v\le O(M)^{1/m}\). At fixed \(i\) there are at most \(O(LY M^{1/m})\) such \(a\), including both signs. With \(Y=n^{\eta/4}\) and an integer \(m_0>4C/\eta\), all \(m\ge m_0\) therefore have at most \(L n^{\eta/2}\) bad source heads after the bounded union over \(i\). Otherwise every head group has \(R_i>Y\); take \(s\ge2\) fixed with \(s\eta/4>C\), with slack, so their product crosses \(O(M)\). The \(O(s)\) heads exactly equal to any \(x_i\) are separate exceptional heads. All exceptional heads cost \(Ln\) true rows per head, by enumerating its actual upper mate and reading the nonzero exact complementary lower score.

## 3. Bounded orders: an elementary odd-prime version of the raw packet

It suffices for \(m<m_0\) to use a prime \(\ell\mid m\), since a rational \(m\)-th power is an \(\ell\)-th power. The quadratic case is the companion proof. For any fixed odd prime \(\ell\), if two indices have \(R_i(a;\ell),R_j(a;\ell)\le Y^{1/2}\), their product \(\le Y\) admits \(O(YL)\) choices including all ways to allocate primes between the two indices, all exponents modulo \(\ell\), and all reduced exponents on the fixed support of \(N\). This uses the divisor bound for polynomial-height integers, e.g. \((2\ell)^{\omega(NR_iR_j)}=L\); the finitely many \(\ell<m_0\) are harmless. Take \(c_i,c_j>0\) the resulting \(\ell\)-power-free parts, putting the sign into the variables, to write
\[
             c_i u^\ell-c_j v^\ell=x_j-x_i\ne0 .
\]
All variables and coefficient heights here are polynomial in \(M\), before using any norm theorem. The two terms also individually equal signed differences of size \(O(M)\).

For each fixed pair of coefficients this equation admits at most \(L\) solutions at these heights. If \(c_j/c_i\) is an \(\ell\)-th rational power, the two positive \(\ell\)-power-free integers coincide, so \(u-v\ne0\) divides the fixed nonzero difference after division by \(c_i\). At fixed \(u-v\), the remaining polynomial in \(v\) has degree \(\ell-1\) with nonzero leading coefficient. Otherwise \(\beta^\ell=c_i^{\ell-1}c_j\) defines an integral \(\beta\) of degree \(\ell\) over \(\mathbb Q\) by the prime-degree binomial irreducibility criterion, and
\[
 \mathrm{Norm}_{\mathbb Q(\beta)/\mathbb Q}(c_i u-\beta v)
       =c_i^{\ell-1}(x_j-x_i)\ne0 .
\]
The irreducibility in this positive-binomial case is elementary: if an irreducible factor of \(X^\ell-D\) has degree \(d<\ell\), the absolute value of its constant term is \(D^{d/\ell}\) by the complete list of complex roots. A rational value of that power forces \(D\) to be an \(\ell\)-th rational power because \((d,\ell)=1\). Here \(D=c_i^{\ell-1}c_j\) is not such a power.

There are divisor-many possible principal ideals of the nonzero norm element: total field degree is bounded, every possible prime ideal lies over a prime of the fixed integer norm, and its exponents are bounded by corresponding norm valuations. At each ideal any two generators counted here differ by a unit. All complex embedding absolute values of the generators are polynomially bounded above, and bounded below by inverse polynomial height, from the nonzero integer norm. Thus the logarithmic absolute values of any quotient unit lie in a box of side \(O(\log M)\). The separation of distinct log vectors, uniformly in the varying bounded-degree field, follows from Northcott in its elementary fixed-bound form: an algebraic integer of fixed degree with all conjugate absolute values \(\le e\) belongs to one finite set, by its monic polynomial coefficients. The vector zero consists only of roots of unity (or directly apply finiteness to all its powers); their number in bounded degree is uniformly bounded. The nonzero vectors in the unit logarithm image are therefore separated by a fixed positive distance. A packing argument gives polynomial-in-\(\log M\) choices at each ideal, not an estimate involving class number or regulator. Finally \(1,\beta\) are linearly independent, so the norm element uniquely recovers \(u,v\). This proves the asserted \(L\) bound.

Consequently \(O(LY)\) exceptional source heads cover every pair of small labels after a bounded union. For all other \(a\), at least \(s-1\) labels satisfy \(R_i>Y^{1/2}\); choose \(s\) so \((s-1)\eta/8>C\), with slack. Their product again crosses the height. The odd-prime argument is used only for the fixed finite collection \(\ell<m_0\), never with degrees growing with \(M\).

## 4. Same true weights and the scope of the harmonic conclusion

On each actual source-target rectangle let \(Z\) be the product of the two opposite entries' literal \(V\)'s divided by the product at the other two positions. The expected Haar multiplier is exactly the indicator of rational \(m\)-th powers. After expanding the fourth Schatten moment we may bound by this positive indicator with the original vertex weights, even when the static pair entries are complex. The same weighted grouped-fan Jensen and deterministic completion from the companion proof yield, for any base rectangle graph of density \(\rho\), \(\rho^{ks}\ll L n^{1+\eta/2}/b\), where \(k,s\) are fixed depending on the displayed parameters and \(k\) is large enough for the finite lower-curve decoder. This proves the claimed power bound uniformly. Circle Haar imposes zero valuations at all primes, a stronger condition than even valuations. The quadratic proof never used the rational sign, so either convention at \(-1\) on the circle average is allowed. At no point is a lower signed moment from the original scalar source, or equality with an old-prime character, asserted.

[Arithmetic regression](../experiments/support-single-full-word-all-order-rational-haar.js): direct large-order exponent splitting and pairwise privacy over finite integers, plus independently computed companion-matrix norm determinants at \(\ell=3,5,7\). The analytic graph argument and the original word's finite-field lower-curve gates are in the companion proof, not assumed from this arithmetic regression.
