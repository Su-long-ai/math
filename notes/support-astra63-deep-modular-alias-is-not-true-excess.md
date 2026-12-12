# A polynomially oversized deep-grid alias on almost purely permutation truth

**PROVED counterexample to a single prime-cube modular replacement, not a counterexample to the real fifth-moment bound.** All letters are actual positive integers. Fix any \(0<\kappa<1/4\) and take inert primes \(p\equiv2\pmod3\). There exists \(A\subset[1,p^2]\) with \(|A|=p\), one physical root per raw residue mod \(p\), \(\gcd(A)=1\), and \(\max A\asymp p^2\), satisfying
\[
 T_{\rm true}=24p^4+o(p^4),\qquad
 T_{p^3}=\#\{\text{ordered octets with true score difference divisible by }p^3\}
                 \gg p^{5+\kappa},                 \tag{1}
\]
for \(f(x)=x^3\). In particular the excess in \(T_{p^3}\) is almost all *nonzero actual* integer score differences. On this very same alphabet, the actual correlation at \(d=1/p^3\) has \(H(d)/T_{\rm true}\to1\); for all nonzero shifts of heights \(p,p^2\), and for their translates by \(d\), the same exact \(H/T_{\rm true}\) tends uniformly to \(1/6\). That \(1/6\) is the leading folded true permutation term, not actual cancellation of the entire correlation. This is different from the earlier true fifth-scale endpoint which has enough true proper stock to make shallow normalized \(H\) tend to zero.

## 1. Physical candidates in a shrinking arc

For each residue \(r\), work with actual roots \(x=r+pt\), \(0\le t<p\), and impose the **true** arc condition
\[
 \left\| x^3/p^3\right\|\le \nu,\qquad \nu=p^{-\kappa}.
\]
For \(r\ne0\) the count of \(t\) in any fixed interval \(J\subset[0,p-1]\) of length comparable to \(p\), subject to this condition, is
\[
 2\nu |J|+O(\sqrt p(\log p)^2).                      \tag{2}
\]
Indeed the true expansion on the circle is \(3rt^2/p+3r^2t/p^2+r^3/p^3\) (the omitted \(t^3\) is integral). For any \(1\le |k|<p\), the complete quadratic Gauss magnitude is \(\sqrt p\) after completing an arbitrary real linear twist and the interval indicator in Fourier on the \(t\)-residues. The \(\ell^1\) norm of that completion is \(O(\log p)\) uniformly: a geometric sum gives \(O(\min(|J|,1/\|\beta-a/p\|)/p)\) for each completed coefficient, and there are \(O(1)\) grid points at each distance-band of width \(1/p\); the nearest grid point costs at most 1. Apply standard Selberg trigonometric majorants/minorants for the true arc with degree \(K=\lfloor\sqrt p\rfloor\); the normalized constant discrepancy is \(O(1/K)\), other coefficients have sum \(O(\log K)\). See [Vaaler, Bull. AMS 12 (1985)](https://doi.org/10.1090/S0273-0979-1985-15349-2) for the standard interval approximation. This proves (2). Symmetric arcs use one actual short interval on the circle, not arbitrary labels assigned after an octet.

There is also a uniformly twisted bound in the **full** \(t\) residue domain. If \(p\nmid b\), then
\[
 \left|\sum_{t\in[0,p-1]} \mathbf1_{\{\|x^3/p^3\|\le\nu\}}\,
                        e_{p^2}(b x^3)\right|
     \ll \sqrt p(\log p)^2 .                       \tag{3}
\]
The extra twist is a constant times \(e_p(3b r^2t)\). The constant Fourier harmonic of the arc now sums to zero because \(b,r\ne0\bmod p\); the others use the same quadratic argument. For complex weights, compare with the Selberg majorant by paying the *unweighted* difference between the majorant and minorant; the latter is \(O(\sqrt p(\log p)^2)\) by the same completion and the \(O(1/K)\) mean. This explains why cancellation of the zero harmonic may legitimately be transferred to a sharp window.

Take \(x_0=p,x_1=1\) as fixed roots (already in the arc). For residue \(r=2\), choose from admissible \(t\in[\lceil p/2\rceil,p-1]\) (guarantees the height); all other unfixed residues use the full admissible domain. Independently choose one root uniformly in each allowed set. Each random atom is \(O(p^{-(1-\kappa)})\), and every root lies in the initial arc by construction.

## 2. Expected true offdiagonal is smaller than the real diagonal

For the random subalphabet without \(x_0,x_1\), split the actual signed eight slots into parts sharing a raw root. Let \(k\le8\) be the number of distinct roots and \(\ell\) the number of nonzero net coefficient parts. For a nonpermutation octet, \(\ell\ge3\): one is impossible, and two coefficients have opposite equal magnitudes, so positive cubes would require equal roots. Also \(k\le4+\ell/2\). In the whole physical interval \(M=p^2\), the number of such octets is \(O(M^{k-\ell})\) times the \(\ell\)-th full interval absolute moment. This follows by Hölder for the \(\ell\) actual nonzero signed coefficients, and the invariance of Haar measure under multiplication by a nonzero integer, then freeing the \(k-\ell\) inactive roots.

For \(\ell\ge4\), interpolate the actual cubic full \(T_4\ll M^{2+\epsilon}\) and \(T_8\ll M^{5+\epsilon}\) to get the bound \(M^{2+3(\ell-4)/4+\epsilon}=M^{3\ell/4-1+\epsilon}\). Multiplying the ambient bound by the \(k\) independent atoms at \(M=p^2\) gives exponent
\[
 2k-\ell/2-2-(1-\kappa)k
       \le 2+\kappa k\le 2+8\kappa .
\]
At \(\ell=3\), fixing two active roots determines the last and an optional inactive choice; a stronger direct signed-pair divisor bound counts the other two once the first is fixed, \(O(M^{1+\epsilon})\) overall. To see this for nonunit coefficients in the three-root case, use interpolation from the \(L^2,L^4\) full moments instead, which gives \(M^{3/2+\epsilon}\) without needing any factorization. Then \(k\le5\) gives exponent \(2(k-3)+3-(1-\kappa)k\le2+5\kappa\). Thus the whole expected genuine nonpermutation count is \(p^{2+8\kappa+o(1)}=o(p^4)\). The exact permutation contribution on \(v\) distinct roots is \(24v^4-72v^3+82v^2-33v\); adding the fixed two roots changes the \(L^8\) norm of the exponential sum by at most 2 and therefore changes the \(24p^4+o(p^4)\) leading statement by \(o(p^4)\). This also bounds true nonpermutation octets involving the pinned roots. The selection can require any strictly smaller fixed-power saving than \(2-8\kappa\) on the off-diagonal random subalphabet by Markov, though the full-pin estimate here only needs \(o(p^4)\).

Modulo \(p^3\), every physical score lies in the short centered arc of length \(2\nu p^3+O(1)\), so four-score sums occupy \(O(\nu p^3)\) residues. Cauchy on \(\sum_s r_4(s)=p^4\) gives \(T_{p^3}\gg p^8/(\nu p^3)=p^{5+\kappa}\). This is not an approximation to the true exact equation. It is a real same-input excess on the *wrong* test.

## 3. Shallow Fourier and the exact permutation self term

For \(b\not\equiv0\bmod p\), \(F(b/p)=0\) in the pure inert case, because the complete actual raw residue system is used and cubing permutes it. At every unit \(b\bmod p^2\), (2)--(3) give an expectation \(O(p^{1/2+\kappa}(\log p)^2)\) for \(\left|{\mathbb E}F(b/p^2)\right|\), where the two fixed residues and the one restricted half-domain cost at most 3. Hoeffding in real and imaginary parts plus a union bound over at most \(p^2\) frequencies makes \(\sup |F(b/p^2)|=o(p)\) with probability tending to one. This event can be intersected with the true-moment success probability tending to one. A translation of any shallow test by \(d=1/p^3\) changes \(F\) by \(O(\nu p)\), since all roots lie on the single physical arc. Likewise \(F(d)=p+O(\nu p)\).

The exact original-word decomposition, uniformly over real \(\omega\), is
\[
 H(\omega)=4p^4+16p^2|F(\omega)|^2+4|F(\omega)|^4+o(p^4).       \tag{4}
\]
To count the true permutation terms, start with four ordered **distinct** positive roots and put any permutation of them in the four negative slots. The two shifted negative slots can take exactly the original two shifted positives (four orders, phase 1); take exactly one original shifted positive (four choices of interchange times four orders, giving the \(|F|^2\) term when summed over distinct roots); or take neither (four orders, giving \(|F|^4\)). For the latter two counts, replacing the sum on distinct roots by the unrestricted sums makes \(O(p^3)\) error, since the omitted terms have unit modulus; the same is true of all actual permutation contributions with repeated roots. The same actual nonpermutation stock adds at most its \(o(p^4)\) count, independent of \(\omega\). Equation (4) proves the asserted true correlation ratios, and also gives near-central winners at integer multiples \(k/p^3\) with \(|k|=o(p^\kappa)\). It makes explicit why subtracting that self term is distinct from proving a true nonpermutation upper.

The same construction works for any fixed integer cubic at \(n=p-O_f(1)\): omit the at most one residue where the quadratic coefficient \((3a_3r+a_2)/p\) vanishes and the at most two where the shallow derivative vanishes (pinning 1 is harmless), choose one real high root, and use the ordinary complete cubic bound \(O_f(\sqrt p)\) instead of exact cancellation at depth one. For the expected octet bound, \(f\) is injective outside finitely many positive roots, which may be removed from the random alphabet; the full \(T_4,T_8\) bounds for any fixed cubic are [Hughes--Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=10). The symmetric arc handles negative score residues. This general variant is not needed for the strict \(n=p\) pure fixture.

**Implication:** a regular unit-Jacobian decoder, strict raw lift cap one, exact physical central \(H\), shallow detuning after its genuine self term, and a super-fifth modular moment at \(p^3\) can all coexist while essentially *no* real off-diagonal moment is present. Any modular replacement proof must explicitly account for nonzero integer aliases or supply an independent real read; it cannot infer actual excess from this modular information. The proof does not claim a large actual proper native book in this diagonal-scale example, nor a contradiction with a theorem assuming such a true book. It is not a counterexample to the unrestricted \(n^5\) target.
