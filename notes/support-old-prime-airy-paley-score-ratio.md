# One exact physical score ratio with a literal old-prime Airy–Paley upper

A positive ratio with an exact original eight-root receiver can be chosen to have a \(\sqrt q\) mixed operator on **the same unary labels and same physical Cartesian stock**. This addresses compatibility of the label and operator, not the remaining global name price. In fact the complete-operator upper alone has a precise positive co-binning obstruction, as proved below. No unrestricted eighth-moment bound is claimed.

Use the [full physical recut and central old-prime argument](https://github.com/Su-long-ai/math/blob/ed66c65e4c2659fc56a578d5336b17c2ce650540/notes/support-centered-score-ratio-old-prime.md). The original scores are \((a,b;c,e)\), \(D=a-b=c-e>0\), \(t=a-c=b-e\), \(s=a+e=b+c\). The physical row \(R\) has scores \((a,b)\), and \(T=\theta(S)\) obtained from the other physical row has scores \((-e,-c)\); both displacements are \(D\). Only nonzero exact directed scores are used. Standard exact nonzero cubic score fibres are denoted by \(L=M^{o(1)}\).

## 1. A fixed positive large-base ratio with an exact receiver

Take a common positive integer \(B_0\) exceeding a sufficiently large fixed power of \(M\), for example a power of four between \((2M)^{40}\) and \(4(2M)^{40}\) after increasing the absolute constants for the fixed cubic normalization. Set \(G(x)=B_0+x^2\), and use these two unary variables for the same genuine row:
\[
        Y_D(g)=D G(g)G(g-D),\qquad Z_D(g)=Dg(g-D).
\]
Both are invariant under \(g\mapsto D-g\); \(Y_D\) is positive. The additive difference \(Z_D(g_R)-Z_D(g_T)=Dts\) is literal, from [the integer three-axis receiver](https://github.com/Su-long-ai/math/blob/6aeef79efed9e8c552dc7220071d3c530a440ce1/notes/support-integer-three-axis-and-score-poles.md).

The true positive multiplicative ratio is
\[
           \rho=Y_D(g_R)/Y_D(g_T)
                =F_R(B_0)/F_T(B_0),\qquad
 F_R(Z)=(Z+a^2)(Z+b^2),\quad F_T(Z)=(Z+c^2)(Z+e^2).
\]
Exclude any exact cross-shore equality of absolute scores: fixing all four real roots of \(R\) determines \(D,a,b\), and any equality fixes one of the two opposite exact scores with at most two signs; the other score then follows from its displacement, at divisor cost. Thus the whole exclusion costs \(Ln^4\), and includes \(\rho=1\). In particular \(F_R,F_T\) are monic and coprime as polynomials, though their integer evaluations may share divisors.

Here there is an elementary **denominator-side and numerator-side** exact read. Write \(\rho=A/B\) reduced positive and \(d=\gcd(F_R(B_0),F_T(B_0))\). Prime by prime,
\[
 d\mid\prod_{u\in\{a,b\},\,v\in\{c,e\}}\gcd(B_0+u^2,B_0+v^2)
   \mid \prod_{u,v}(u^2-v^2)
   = t^2s^2(t^2-D^2)(s^2-D^2)
\]
up to the overall sign. For the first divisibility use \(\min(\sum a_i,\sum b_j)\le\sum_{i,j}\min(a_i,b_j)\); the displayed product is nonzero by the deletion. Thus \(d\ll_P M^{24}\). Since \(F_T(B_0)=B_0^2(1+O_P(M^6/B_0))\), the nearest integer to \(B_0^2/B\) is \(d\) (error \(O_P(M^{30}/B_0)<1/2\)); identically \(B_0^2/A\) reads the same \(d\). From \(dB=F_T(B_0)\) read the two smaller coefficients by base-\(B_0\) digits, both lying in \([0,B_0)\); \(dA\) gives \(F_R\). Thus the exact ratio reads all four score magnitudes, only bounded sign/order possibilities, hence \(D\) and all genuine eight roots up to \(L\). The reduced denominator alone reads one shore's score magnitudes, then its exact score signs and \(D\) at bounded cost; its whole original preimage is at most \(Ln^2\) by selecting one actual chord from the unknown shore and reading the exact other score. No over-height pole packet is needed for this denominator-only statement.

An optional intrinsic pole statement follows directly. Exclude the within-shore \(a^2=b^2\) or \(c^2=e^2\) branches at global cost \(Ln^4\): for \(D>0\) they require opposite scores, so the first chord determines the second score and \(D\); select one opposite chord and finish. For each of the four literal factors \(B_0+u^2\), freeze the other physical shore to know \(D\). Put in a forbidden integer \(K\) all its two factors, and fixed \(2D(4B_0+D^2)\). If the outside-\(K\) odd radical of this factor is at most \(H_0\), there are \(O(LH_0)\) possible squareclasses \(b\) and \(B_0+u^2=b v^2\) is a nonzero norm in the fixed squareclass model, giving \(L\) possible true scores. Thus all four factors have \(>H_0=n^{1+\delta-\epsilon}\) outside-\(K\) odd radicals on all but \(Ln^4(1+H_0)\) original records. The four genuine products are pairwise coprime: for the same shore a common \(q\nmid2D\) would force \(q\mid 4B_0+D^2\); opposite-shore poles were explicitly excluded. They survive in the indicated numerator/denominator at their original valuations; \(q\mid t\) or \(q\mid s\) would also make an opposite pole congruent because of the corresponding sign/pairing identities. The primes avoid \(D,t,s\) and, if \(B_0\) is a power of four, every such odd prime satisfies \(q\equiv1\bmod4\) from \(u^2\equiv-B_0\bmod q\). This is a genuine per-record source, not a count of different factor supports.

## 2. Exact mixed kernel on the same labels

Let \(q>3\) be prime, with \(\chi\) any multiplicative character (extended by zero at zero, including the principal one), and \(\xi\in\mathbb F_q\). Consider the literal row phase
\[
              e_q(\xi Z_D(g))\,\chi(Y_D(g)).
\]
At least one of \(\xi,\chi\) is nonprincipal. On the unit chart its paired product across \(R,T\) is exactly \(e_q(\xi Dts)\chi(\rho)\). It has no surrogate of \(G\), no normalization of the actual score used as an input, and no altered Cartesian product.

For numerical score variables \(x,y\in\mathbb F_q\), the full matrix is
\[
 K(x,y)=e_q\big(\xi(x-y)xy\big)
            \chi\big((x-y)G(x)G(y)\big).
\]
The identity \(3(x-y)xy=x^3-y^3-(x-y)^3\) gives diagonal contractions \(\chi(G(x))e_q(\xi x^3/3)\), \(\chi(G(y))e_q(-\xi y^3/3)\), and convolution in the actual difference by \(\chi(z)e_q(-\xi z^3/3)\). Consequently
\[
                          \|K\|_{\rm op}\le3\sqrt q .
\]
In the pure nonprincipal character case the constant is \(1\), by the exact Gauss multipliers. If \(\xi\ne0\), the Fourier multipliers are the complete hybrid sums with a cubic polynomial additive part and the one linear multiplicative factor \(z\). For \(\chi\ne1\), [Cochrane–Pinner, *Using Stepanov's method for exponential sums involving rational functions*, Theorem 1.1 and (1.3)](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf) applies: \(q>3\) makes the pole order three prime to characteristic, and \(z\) is not a nontrivial power. The bound is \(3\sqrt q\); for principal \(\chi\) omit zero from the pure cubic bound \(2\sqrt q\), charging at most one. A pure additive phase from \(1+D(2g-D)^2=1+D^3+4Z_D(g)\) is covered after the same-level constants cancel. Multiplicative \(\chi(1+D(2g-D)^2)\) itself is **not** identified with the factored multiplicative label here.

## 3. Exact folded old-prime mixed moment, including factored physical weights

Let \(p\ne q\) be the literal old prime for \(p\mid t\). Let \(C_1(x),C_2(y)\) denote the true nonnegative chord weights on the two individual chord positions, identical on the two compared shores. They can include any genuinely factored mask, not arbitrary pair-dependent conditioning. Put \(U_i(d)=\sum_x C_i(x)C_i(x-d)\). The original moment with this phase is
\[
 {\cal S}_{p,q}(\xi,\chi)
 = \sum_{D,\gamma\bmod p}
       \left|\sum_{\substack{x-y=D\\x\equiv\gamma\bmod p}}
           C_1(x)C_2(y)K(x,y)\right|^2 .
\]
Here the unreflected \(R,S\) first scores share \(\gamma\), exactly \(p\mid t\). If using \(\theta(S)\), the opposite bin is \(D-\gamma\) but **both** phases are exactly centre-invariant, so the same multiset enters the positive norm. To keep precisely \(D>0\) or delete any set of whole cells, the left side only decreases. No edge-dependent mask or exclusion is absorbed by this observation.

For each \(\gamma,\eta\bmod p\), define
\[
       v_{i,\alpha,\gamma}(r)
       = \sum_{\substack{x\equiv \gamma\bmod p\\x\equiv r\bmod q}}
                         C_i(x)e(\alpha x).
\]
As \(\eta=\gamma-D\bmod p\) is already determined on each exact level, orthogonality in the real Fourier variable gives the exact expression
\[
 {\cal S}_{p,q}(\xi,\chi)=
   \int_0^1 \sum_{\gamma,\eta}
   \left|\sum_{r,s}v_{1,\alpha,\gamma}(r)\overline{v_{2,\alpha,\eta}(s)}K(r,s)\right|^2d\alpha .
\]
The complete matrix bound and one more exact orthogonality therefore give
\[
 {\cal S}_{p,q}(\xi,\chi)
       \le 9q\int_0^1
          \left(\sum_\gamma\|v_{1,\alpha,\gamma}\|_2^2\right)
          \left(\sum_\eta\|v_{2,\alpha,\eta}\|_2^2\right)d\alpha
       = 9q\sum_{\substack{d'\in\mathbb Z\\pq\mid d'}}U_1(d')U_2(d').
\]
Every prime and level on both sides is literal. In particular the zero \(d'\) term is there, whether or not the original open pairs had nonzero \(D,t\). On the original unweighted chord dictionary this term alone has size \(O(Lq n^4)\). At fixed prime \(q\) and a finite fixed number of CRT components one can tensor the same connected Fourier multipliers, with the product of their bounds; this is not free pricing of a record-dependent product.

**What this upper cannot do by itself.** The same weighted original principal mass is
\[
          {\cal B}_p=\sum_{p\mid d'} U_1(d')U_2(d'),
\]
by changing from the within-row score difference \(D\) to the cross-row score difference \(t\). Thus the folded upper controls a *known* divided corpus, but necessarily
\[
       q\sum_{pq\mid d'}U_1(d')U_2(d')\ \ge {\cal B}_p .
\]
To see this directly, in every real \(D,\gamma\bmod p\) bin partition the first score additionally modulo \(q\) and apply Cauchy. Therefore even perfect aligned phase on all true old-\(p\) mass would not contradict the complete-operator estimate. This obstruction holds also for correctly factored score masks. One needs extra cancellation using the genuine cubic inputs, or a different corpus/cut not paid by this Cauchy inequality. Simply calling a nonprincipal coherent lower larger does not fix the scale.

The [same old-\(p\) positive ratio supplier](https://github.com/Su-long-ai/math/blob/ed66c65e4c2659fc56a578d5336b17c2ce650540/notes/support-centered-score-ratio-old-prime.md#2-positive-extraction-on-exactly-the-old-pmid-t-stock) also applies unchanged to this **same** \(Y_D\): it is an invariant polynomial-height positive integer on each true bin, the exact equality fibres cost \(L\) there by polynomial equality of the two \(F\)'s, and \(Y_D(g_R)^k-Y_D(g_T)^k\ne0\) has bounded name attachment for fixed \(k\). The ratio \(1\bmod q\) is deleted via the nonzero exact \(Y_D(g_R)-Y_D(g_T)\), not by misidentifying it with \(Dts\); both sets of \(O_{P,C_*}(1)\) names can be deleted. This is simultaneous genuine prime supply and a same-variable exact mixed operator/receiver, not a name-free price.

The [regression](https://github.com/Su-long-ai/math/blob/439ab9a16bef94ce0babcbd9d8206748118ab74b/experiments/support-old-prime-airy-paley-score-ratio.js) checks all modes at six finite primes, exact multiplier factorization, the old-\(p\) real Parseval normalization on actual cube chords, and one positive eight-root \(p=107\) exact ratio plus its polynomial-specialization uniqueness. The character estimates come from the proof, not from numerical norms.