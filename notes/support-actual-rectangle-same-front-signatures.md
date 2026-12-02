# Same-front small-prime mixing under the original positive weights

This strengthens the [two-original-triple test](support-actual-rectangle-small-prime-signatures.md) in a different direction: one common list of fresh tests gives near-uniform signatures **conditional on fixing the entire actual first triple**, for almost every weighted first triple in almost every retained cell. No extra test root is inserted. This is useful for the actual common-hub B10 splice, but it does not by itself transfer score-ratio mixing to the raw switched gap products.

## 1. Keep the original cell, including the same first literal triple

Use the genuine cell and weights of the preceding note, with the same two real three-root populations \(F,G\), the fixed real score data \(S,L\) and first-subtotal anchor, and the same \(W_0\) bound on the sum of weights of one physical row-pair over its literal marks. Let \(n^{5+\delta}\) be the scale of the hypothetical surplus, and take small fixed \(h>0\). Retain the cells already proved sufficient there:
\[
 F,G\ge n^{\delta-h},\qquad W\ge W_0 FGn^{-h}.
\]
Let \(w(U,V)\) denote the actual original pair weight after marginalizing the literal marks only for this new test. For each genuine first triple set \(W_U=\sum_V w(U,V)\). The triples with \(W_U<W_0G n^{-2h}\) account for at most \(n^{-h}W\). Delete these. Under the retained weight, a random first triple has density \(O(n^h)/F\) against uniform first triples, and, given that same first triple, the actual conditional back law satisfies
\[
                  \mathbb P(V\mid U)\le O(n^{2h})/G.
\]
Thus the experiment \(U\), then two independent \(V,V'\) **conditional on this same \(U\)** has density at most \(O(n^{5h})\) against the actual ambient \(F\times G\times G\). The back laws can and will be non-Cartesian. This step is not obtainable by simply conditioning the older unconditional two-triple result.

Put \(X=n^{(\delta-2h)/2}\) and choose a common fresh bank \(\mathcal P\) of \(K=X n^{o(1)}\) odd primes in a fixed-width interval of that scale, disjoint from the already selected original marks as in the preceding interface. For distinct primes \(\ell,\ell'\) let \(m=\ell\ell'\). Write \(F_m,G_m\) for the actual residue histograms of the two free physical endpoints' cubic scores \(f(y),f(z)\). Put \(Z_F(m)=\|F_m\|_2^2/F^2\) and \(Z_G(m)=\|G_m\|_2^2/G^2\). The literal equality terms have subpower multiplicities when a free endpoint is pinned; for every nonzero true score difference there are \(O(1)\) pairs of bank primes whose product divides it. Consequently, with one uniform ordered distinct pair of bank primes,
\[
             \mathbb E_m Z_F(m),\ \mathbb E_m Z_G(m)
                      \le n^{-\delta+2h+o(1)} .
\]
This remains true when \(F\) or \(G\) is much larger than \(X^2\); the term \(1/K^2\) is retained.

## 2. A conditional CRT Gram estimate

Let \(s_\ell(U,V)\) be the true Legendre sign of \((f(z)-f(y))/(S-f(y))\) at \(\ell\), with a zero value before filling at ramified/zero entries. It may be multiplied by arbitrary one-sided signs and a prior sign forecast whose bit matrix on the actual two shores has \(\mathbb F_2\)-rank \(\le R\), as in the parent test. For fixed \((\ell,\ell')\) define the **conditional** average
\[
 A_m=\mathbb E_U\big|\mathbb E_V
                     s_\ell(U,V)s_{\ell'}(U,V)\big|^2 ,
\]
initially on the true ambient product. CRT identifies the Jacobi matrix in the difference of score residues with a tensor product of two Paley matrices, of operator norm \(\sqrt m\) by their exact pair correlations.

For the rank forecasts, partition literal first triples by their two codes, at most \(2^{2R}\) groups. Within one group its modified signed back histogram \(G_{\mathrm{code},m}\) has pointwise absolute value at most \(G_m\); the remaining first signs disappear upon squaring. Bound the group's weighted sum over first residues by its maximal first histogram times the ordinary CRT matrix \(\ell^2\) norm. The sum of the maxima of the positive first histograms is \(\le 2^R\|F_m\|_2\): Cauchy over codes and \(\sum_{\mathrm{code}}\|F_{\mathrm{code},m}\|_2^2\le\|F_m\|_2^2\). Therefore
\[
                   A_m\le\min(1,\ 2^R m\,Z_G(m)\sqrt{Z_F(m)}).
\]
There is no goodness assumption individually at all CRT grids. Using \(\min(1,u)\le u^{2/3}\) and Hölder gives
\[
 \mathbb E_m A_m
 \ll 2^{2R/3}X^{4/3}
       (\mathbb E_m Z_G)^{2/3}(\mathbb E_m Z_F)^{1/3}
 \le 2^{2R/3}n^{-\delta/3+2h/3+o(1)} .                    \tag{1}
\]
This avoids gaining only an exponent from chopping off the worst moduli by a separate Markov bound. It does not reach the unconditional \(\delta/2\) exponent for the differently frozen problem.

## 3. One actual list works with the weighted conditional laws

For two actual back draws above the same first \(U\), put \(\rho_U=K^{-1}\sum_\ell s_\ell(U,V)s_\ell(U,V')\). On the ambient product its mean square is bounded by \(1/K+\mathbb E_m A_m\). Transfer this *nonnegative* bound to the conditional actual selected laws by the domination in §1. For genuine retained records the two tested scores are both nonzero integers of polynomial height, so the zero tests occupy only \(O(1)\) of the large bank primes per real record. Temporarily replace a zero by \(+1\) **on the actual retained set only**; this changes \(\rho_U\) by \(O(1/K)\), and its mean square is at most
\[
                2^{2R/3} n^{-\delta/3+17h/3+o(1)}.         \tag{2}
\]
No actual zero is changed inside the CRT spectral estimate (1).

Draw one common \(k\)-tuple of primes independently in the bank, used for all cells and first triples. The conditional back draws above an actual first \(U\) agree on their filled signatures with probability \(((1+\rho_U)/2)^k\). Split at \(|\rho_U|\le n^{-h}\); use (2) and Markov on its complement. If \(\pi_U\) is the genuine conditional law of the \(k\) signatures (with temporary fills), then, averaging over actual weighted \(U\) and original retained cells,
\[
 \mathbb E_{\rm probes}\mathbb E_U\left[2^k\sum_\gamma\pi_U(\gamma)^2-1\right]
 \ll k n^{-h}
       +2^{k+2R/3}n^{-\delta/3+23h/3+o(1)}.
\]
In particular whenever \(k+2R/3\le(\delta/3-\xi)\log_2 n\) with fixed \(\xi>0\), choose \(h\ll \xi\) and obtain \(O(n^{-c})\). One list then makes all but a power-small portion of the **original weighted first triples** have conditional chi-square distance to uniform power-small. Repeated primes have probability \(O(k^2/K)\); actual zero occurrences have average weight \(O(k/K)\); choose the same list good for these ordinary losses. For almost all retained firsts discard the actual zero responses, not their signed completions; their small conditional mass increases the remaining squared norm by at most \((1-o(1))^{-2}\). In particular on this same genuine retained marginal one has \(\sum_\gamma\pi_U(\gamma)^2\le(1+o(1))2^{-k}\) after real nonzero testing. This is a *weighted conditional* conclusion, not an assertion for all fixed \(U\)'s that might be chosen after seeing a rare span.

## 4. Exact B10 parent interface and the extra-column budget

After transposing a positive genuine rectangle, write its first row as \(a,c\), its second as \(b_i,v_i\), so the tested ratio is the actual \(c/a\). Fix one actual top \(a,b_i\) and a shared physical hub at the **tail** of \(c=f(z)-f(h)\). In this orientation the same physical \(b_i\) fixes the public \(c\)-anchor of the parent test, and \(S=a+f(h)\). Its whole first triple is \((a\text{-endpoints},h)\), now fixed across all moving backs \((z,x_i,y_i)\) of this actual top/hub. This is the desired literal compatibility. An opposite hub role may be put in this form by reversing the signed chord orientations on that positive branch; the claim only concerns branches on which the original weighted exposure and labels are actually carried along.

With no sign forecast, the product of two back signatures at this common \(U\) is exactly the probe signature of the true raw score class \(\operatorname{sf}(c c')\), since \(a^2\) disappears. For a prescribed \(J\)-class relative score menu at this \(U\), its mass in two independent genuine conditional back draws is at most \(J\sum_\gamma\pi_U(\gamma)^2\), by Cauchy under signature translation. Menus may now depend on \(U\) and the chosen probes; not on the private later back. A probability \(J2^{-k}(1+o(1))\) follows on the good weighted fronts. An arbitrary menu adapted to the base back instead costs at most \((1+o(1))\sqrt{J\,2^{-k}}\) by single-back Cauchy.

A fixed extra true column \(b_2\) may be substantially thinner than this *parent* back law. If a particular genuine qualified subfan has conditional mass \(\sigma\), then its two-back relative-score menu is bounded by \(J2^{-k}(1+o(1))/\sigma^2\) on reconditioning; this cost must be checked, not presumed. Alternatively, suppose each original back has at most \(B\) compatible extra-column assignments in the link count (or weighted \(B\), e.g. a separately proved \(2U_{\rm lev} M^{o(1)}\) for the dyadic level height), and every excluded linked path has compatible true competitors of parent conditional back mass \(\ge\Lambda\), with the same extra column. Summing over all these assignments before freezing one gives bad linked mass at most \(B/\Lambda\) times the genuine parent same-front pair bound. This follows by dropping the compatibility requirement on the after-assignment competitor and then dividing by the actual supplied competitor mass; for base-adaptive class menus use the single-back variant. One may replace \(\Lambda\) by \(L/G\) only if the actual \(L\) counterparts have this nominal mass in the kept positive law. Neither this observation nor the conditional test automatically supplies that lower counterpart mass.

Finally, the B10 switched **physical** gap class is \(\operatorname{sf}((x_i-x_i')(y_i'-y_i))\), not \(\operatorname{sf}(c c')\). A true smooth gcd divisor of those two gaps divides \(c-c'\), but it controls the score ratio at its own dividing primes, not at general fixed fresh probes. A fixed-height actual integer has at most \(O(1)\) prime factors from a polynomial-size testing band. The new result does not assert any class-menu conversion between these two scores/gaps or that the arithmetic factor creates a suitable budget after freezing \(b_2\). That is still needed for the unrestricted B10 or main proof.

There is a literal obstruction to replacing the last distinction by an implication even for a finite common list of tests. In the [actual unmarked pure-cube fan](support-b10-fan-squareclass-large-gcd-inverse.md#6-a-fixed-cubic-genuinely-private-raw-fan-in-which-all-switched-classes-are-small), \(c(s)=13500^3-18^3s^{12}\) while all switched classes in column two equal \(-1\). For each one of any fixed list of good primes at which the one-variable polynomial \(c(s)\) attains both Legendre signs, choose one residue for each sign. CRT lets \(s\) attain every desired probe word among genuine private rows in a sufficiently large narrow relative interval. One may simultaneously impose one fixed smooth progression for \(s\) prime to the tests; its modulus then divides both true switch gaps. The regression verifies both signs at three explicit primes and all eight CRT words along that line family. This example is not admissible at the original large vertical marks and is not an excess family, but rules out a purely local inference from the two different coordinates.

[Independent exact regression](../experiments/check_support_actual_rectangle_same_front_signatures.js) uses the same literal root records as the original test, on four nonconstant weighted fronts, and checks the conditional Gram identity, signed CRT upper, and raw-score versus switched-gap distinction separately.
