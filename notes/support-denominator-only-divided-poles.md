# The denominator alone of a reciprocal-superlinear response decodes the original octet

**Scope.** This is a short supplement to [the fixed pole-sum theorem](https://github.com/Su-long-ai/math/blob/230af495eac1ea19b00866b2ceb33aa598978fe2/notes/original-single-pole-sum-eight-root-code.md). On the same original positive recut, the denominator of a slightly differently normalized rational difference, **without its numerator**, reads the eight integer roots to subpower multiplicity. Its **rational response** still admits the true short-test superlinear Fejér argument. This does not price the number of denominator integers, give their residues at the measuring primes, or prove the unrestricted eighth-moment bound.

## 1. Sole input: an exact positive integer

Keep the real score-displacement recut of the pole-sum theorem. The two ordered pairs of physical chords each have the same exact nonzero cubic-score difference \(D\). Write their primitive gap ratios \(u_i=b_i/(a_i-b_i)\) for \(i=1,2\), where \((a_i,b_i)\) are the two signed gaps divided by their positive gcd. The genuine reversal/exchange on one side, when used, has already taken place. Keep the nonzero binary-norm gates. For the same fixed integers \(c\), put \(\Psi(u)=\sum_c(u-c)^{-1}\), and use the **divided** response
\[
             Z=\frac{\Psi(u_1)-\Psi(u_2)}{D},\qquad K=\operatorname{den} Z>0 .
\]
This is not the denominator of \(D(\Psi(u_1)-\Psi(u_2))\).

Precisely as in the fixed pole-sum theorem, off \(L n^{5+\eta}\) genuine pairs each pole slot \(c\) on each shore has a private nontrivial squarefree factor of \(b_i-c(a_i-b_i)\), coprime to \(D\), all other pole slots, and its own numerator \(a_i-b_i\). Here \(L=M^{o(1)}\), \(M\le n^C\), and the fixed number of slots is chosen with \(m\eta>2C\). All these factors divide \(K\): the valuation at any such prime comes from a unique summand and cannot be canceled by dividing by \(D\). In particular the rational difference is nonzero. No new exceptional set of nonnegligible size is introduced. Each private CRT product is greater than twice the square of the true numerator/denominator height, with strict asymptotic room. Enumerate assignments of the prime support of **the integer \(K\)** to \(2m\) slots or unused. There are at most \((2m+1)^{\omega(K)}=L\) since the height is polynomial for fixed \(m\). One assignment recovers both true \(u_i\) by rational reconstruction; each assignment exposes only boundedly many candidates with the stated height bound.

For each assigned pair, compute \(\Psi(u_1)-\Psi(u_2)=A/B\) in lowest terms, with \(A\ne0,B>0\). The identities
\[
         K=\frac{B|D|}{\gcd(|A|,|D|)},\qquad
         |D|=(K/B)d,\quad d\mid |A|
\]
show that \(B\mid K\) and there are only \(L\) signed candidates for \(D\). Check the denominator identity on the candidates. For each \(D\) the two genuine \((D,u_i)\) norm receivers retain only \(L\) original root tuples. Thus \(K\), **not \(Z\)'s numerator, no level, and no visible roots**, has fibre \(L\). This implies that a stock of \(B_*\) surviving original tuples uses at least \(B_*/L\) different positive integers \(K\); it gives no upper on this alphabet. On the previous eight-root regression at \(D=44\), the unknown factor \(d\) is actually \(2\): ignoring numerator cancellation is wrong even on the model fixture.

## 2. The same divided rational response is actually testable

In the same untagged fixed-\(D\) full product, take each row label \(z=\Psi(u)/(D C_0)\) with one fixed positive integer \(C_0=M^{O(1)}\) sufficiently large that every nonzero exact difference has real absolute value less than one. On this polynomial-height roster the label is a fixed-degree nonconstant rational function in \(u\); its exact fibres cost \(L\), and loss of a denominator unit at a bank prime costs \(O_C(1)\) such primes per vertex. Include \(D\) in the unit mask. These are exactly the inputs to the [one-dimensional reciprocal Fejér supplier](https://github.com/Su-long-ai/math/blob/6a6b9a012d641903d0a8fe7d5af5be2b53b947ac/notes/support-native-reciprocal-super.md). It therefore supplies genuinely original pairs and polynomial-scale superlinear \(q\) for which \(Z/C_0\equiv h\bmod q\), with the indicated short nonzero integer tests. Apply the pair-dependent private-pole exclusion only **after** running the full-product estimate, as in the original proof. The congruence tests the rational \(Z\), not an independently sampled residue of its denominator; there is no map that recovers \(K\bmod q\) from this one rational congruence.

For comparison, there is a simpler purely positive integer separator that imposes no private-pole or small-test hypothesis: \(K_{\rm raw}=|D j_1j_2j_3j_4|\), where \(j_i\) are the four actual signed gaps of this recut. At fixed \(K_{\rm raw}\), divisor choices recover \(D\) and all gaps. Equivalently use \( |D a_1b_1a_2b_2| \) and pay the two raw scales among divisors of \(D\). The two nonzero binary norm equations again give \(L\) completions. The zero-norm exception for one shore at fixed \(D\ne0\) has \(L\) gap pairs: \(4D=J(j)-J(j')\) with \(J(w)=w^3+4\kappa w\), so \(j-j'\mid4D\) and a nonzero difference gives a genuine quadratic. On each it has at most \(O(n)\) actual head choices, so it is globally \(Ln^5\) by exposing the opposite four roots. This product separator is only a comparison: it neither provides the additive Fejér response in §2 nor an upper on its own image. A multiplicative character of this product even factorizes into row gauges at fixed \(D\), so it is not the original mixed B09 word.

## 3. One far pole suffices, with no radical threshold

For each height \(M\ge1\), choose the same single integer \(c=100(1+M)^5\) before any rows are examined. Use true reduced ratios \(u_i=b_i/d_i\), with \(d_i=a_i-b_i\ne0\) after an irrelevant common sign and \(\max(|b_i|,|d_i|)\le 4M\). Put \(L_i=b_i-cd_i\) and
\[
       Z_{\rm far}=\frac{(u_1-c)^{-1}-(u_2-c)^{-1}}{D}
                   =\frac{A_0}{D L_1L_2},\qquad A_0=d_1b_2-d_2b_1 .
\]
The distinct exact-ratio gate removes \(A_0=0\); at fixed \(D\) its true pairs cost \(L U_D\), by the nonzero-norm receiver, hence \(Ln^4\) over the original rosters. There is no large-prime hypothesis. The numerator \(|A_0|\le32M^2\) is independent of \(c\) and \(L_i\ne0\). If \(K_{\rm far}=\operatorname{den}Z_{\rm far}\), then
\[
        Q_i=\gcd(K_{\rm far},|L_i|)\ge |L_i|/|A_0|>2(4M)^2 .
\]
Indeed \(K_{\rm far}=|DL_1L_2|/g\) for \(g\mid A_0\). In general if \(a\mid b\) and \(g\mid b\), then \(a/\gcd(a,b/g)\mid g\) by prime valuations. Apply this with \(a=|L_i|\), \(b=|DL_1L_2|\). Since \(\gcd(d_i,L_i)=1\), the over-height modulus \(Q_i\) certifies \(u_i\equiv c\bmod Q_i\). Enumerate two positive divisors of the supplied **integer \(K_{\rm far}\)**. The true \(Q_1,Q_2\) may share primes; this is irrelevant because there is only one over-height congruence on each shore. Each selected divisor allows at most one rational \(u\) of the actual height. Having recovered \(u_1,u_2\), read \(D\) by the reduced-denominator calculation in §1. This variant therefore needs no density excess for exact decoding off the ordinary norm/alias gates and no random choice of pole. Its constants are still uniform polynomial-height constants in the reciprocal Fejér run of §2 on hard rosters. The large pole provably improves unique decoding, **not** the number or cost of observed short-test prime names.

### A true fifth-scale obstruction to capping the code by its magnitude

Take \(f(x)=x^3\), \(A=[1,n]\), and four disjoint, separated subintervals \(I_1<I_2<I_3<I_4\), each of length \(\asymp n\), with \(I_1\) bounded below by a fixed positive multiple of \(n\). Use the genuine fixed-\(D\) row roster of two signed chords
\[
                 (a_4,b_1),\quad (b_2,a_3),\qquad
                 a_i,b_i\in I_i \text{ for the shown slots}.
\]
Its level is \(D=f(a_4)+f(a_3)-f(b_1)-f(b_2)\asymp n^3>0\); its first gap is positive and its second negative, both \(\asymp n\). The binary norm right side \(4D-(j^3-j'^{\,3})\) is strictly positive by the displayed two-positive-term score formula, so there is no zero norm. Pre-screen each actual row for \(\gcd(j,j')\le G\) for one sufficiently large fixed \(G\): for each divisor \(s\in(G,n]\), the number of such four slots with both gaps divisible by \(s\) is \(O(n^4/s^2)\), by choosing two heads and then one mate in each residue class. Their union removes \(O(n^4/G)\), leaving \(\gg n^4\) actual rows. Cauchy over \(O(n^3)\) ordinary levels leaves \(\gg n^5\) pairs of these same true rows. Their equal-level equation is exactly one unrestricted original eighth-moment equation after regrouping the same raw roots. A reused physical endpoint across the two rows forces the matching box and reduces to a six-root cubic equation; the count removed is \(O(n\,E_6([1,n]))=O_\epsilon(n^{9/2+\epsilon})\) by Hua's scalar fourth and eighth moments and interpolation. Any exact-ratio alias costs only \(Ln^4\) as above.

Thus on a genuine \(\gg n^5\) all-private integer population the primitive code \(|D a_1 b_1 a_2 b_2|\) and the raw code \(K_{\rm raw}\) both have magnitude \(\asymp n^7\), and each has at least \(n^{5-o(1)}\) possible values by its exact divisor fibres. The far-pole denominator also has at least \(n^{5-o(1)}\) possible values by this section. This does not violate the target, which is a **cardinality** bound, not a bound on the largest integer code. It does rule out deriving a useful upper on the code just by constraining its numerical range on all genuine fifth-scale populations.

[Regression](../experiments/support_denominator_only_divided_poles.js): true roots on both shores, the nontrivial cancellation factor and abstract exact divisor reconstruction, private-CRT packets from the single denominator, and the raw product identities. The counting and Fejér statements do not come from the finite regression.
