# True conservative companion denominators: prime support and power-class rank

Use the actual fixed-gap star of [f4432434 §5](https://github.com/Su-long-ai/math/blob/f4432434/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#a-single-postselected-polynomial-size-common-denominator-cannot-clear-a-deep-true-star), its genuine fixed row, old prime and real selected angles, private columns and within-\(L\) positive column weights. Write \(Y\) for its physical column set of size at least \(n^{1+\delta}/L\), and \(v>0\) for the exact reduced denominator of a column's canonical shift. Each specified \(v\) has at most \(Ln\) genuine columns by the same fixed-gap factorization. Also \(v\mid3A_0h\) for its genuine raw sum difference \(h\ne0\), so \(v\le X=C_fM=n^{2+o(1)}\) at critical height. This is the shift denominator, not the denominator of its cubic score.

## 1. One common denominator needs superlogarithmic prime support

Fix \(1<u<2/(2-\delta)\), and take \(1-1/u<\epsilon<\delta/2\). Suppose a postselected common \(D\) has at most \((\log n)^u\) distinct prime divisors above \((\log n)^u\). Include all smaller primes in its allowed support \(S\), of size \(O((\log n)^u)\). For every choice of \(S\), the positive integers up to \(X\) supported there number at most
\[
   X^\epsilon\prod_{\ell\in S}(1-\ell^{-\epsilon})^{-1}
       \le X^\epsilon\exp(O_\epsilon(|S|^{1-\epsilon}))
       =n^{2\epsilon+o(1)}.
\]
The middle bound follows by ordering the allowed primes and using \(\ell_j\ge j+1\). Each denominator dividing \(D\) is among these, so the normalized actual column weight cleared by \(D\) is at most \(n^{2\epsilon-\delta+o(1)}\), with no precondition on its own height or its prime exponents. Thus a \(D\) clearing a nonnegligible subpower share of the original physical star must have \(\gg(\log n)^u\) distinct prime factors **above** \((\log n)^u\), and \(\log D\gg(\log n)^u\log\log n\).

This exponent threshold is sharp for the abstract support-plus-height count: the products of \(j=\lfloor(2-o(1))\log n/(u\log\log n)\rfloor\) different primes in a dyadic window of size \((\log n)^u\) are all divisors of one squarefree integer and \(\le n^2\); their binomial count is \(n^{2(1-1/u)+o(1)}\). This is **not** a claim that actual companions attain that abstract bound.

## 2. Sampled private columns give a genuinely superpolynomial lcm

Let \(m=\lfloor(\log n)^u\rfloor\) and independently sample \(k=\lceil C m\rceil\) columns from the same weighted star. True privacy fails on \(O(Lk^2 n/Q)\) of these draws by the preceding companion/raw-overlap bounds, so conditioning on it costs at most a constant. For any one candidate support of at most \(m\) primes above \(m\), each draw has probability at most \(n^{2\epsilon-\delta+o(1)}\) to have its denominator supported there and on the fixed small primes. There are at most \(n^{(2+o(1))m}\) candidate supports (all their relevant primes are \(\le X\)). For sufficiently large fixed \(C\) a union bound proves the lcm of the actual \(k\) denominators contains more than \(m\) large prime factors with probability \(1-n^{-\gamma k}\) for some \(\gamma>0\).

For smaller slowly growing \(k\le c_0\log\log n\), we can lower-bound its bit length directly, with high probability, by \(\gg_\delta k\log n\). For any \(D\le n^{\delta k/4}\), factor its divisor bound at \(2^k\): above that threshold an exponent \(e\) contributes \(e+1\le2^e\le\ell^{e/k}\); the small-prime part contributes at most \((1+\log D/\log 2)^{2^k}\). Taking \(c_0\) sufficiently small gives \(\tau(D)\le n^{\delta/4+o(1)}\) uniformly, so an actual single column divides it with probability at most \(n^{-3\delta/4+o(1)}\). Union over these \(D\)'s gives \(n^{-\delta k/2+o(k)}\). Neither statement contradicts record-wise integerization for **fixed** \(k\) at height \(M^{O(k)}\).

## 3. Actual denominators span many genuine prime-power classes

Fix a prime integer \(\ell\) with \(2/\ell<\delta\), e.g. \(\ell=3\) if \(\delta>2/3\). A class in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\) has at most \(X^{1/\ell}\) positive integer representatives up to \(X\), by the unique \(\ell\)-free part. After \(j\) actual columns are named, their denominator classes span at most \(\ell^j\) such classes. Therefore the conditional probability the next independent physical column lands in this span is
\[
                              L\ell^j n^{2/\ell-\delta+o(1)}.
\]
Take \(k=\lfloor c_1\log n\rfloor\) with \(c_1\log\ell<\delta-2/\ell\) fixed. With probability \(1-n^{-\gamma}\) the true, mutually private sampled columns yield \(k\) independent classes. No independence of their prime factors was assumed: only actual weighted column sampling and the prior fibre bound.

These classes remain independent over \(\mathbb Q(\zeta_\ell)\), since a rational product becoming an \(\ell\)th power there gives its \((\ell-1)\)st power as an \(\ell\)th power by norm, forcing its original rational class trivial. Thus the actual Kummer degree over that fixed field is \(\ell^k=n^{\Omega(1)}\). It does not give any fixed lower density of prescribed splitting profiles in an available fresh bank at those growing degrees. All claims concern canonical companion denominators, not a universal impossibility for non-companion integer constructions or an unconditional original eighth-moment bound.


## 4. Large mutually private denominator parts and exact dissociation

This is stronger than just a fresh prime at each step. Fix \(0<\varepsilon<\delta\) and sample up to \(k\le(\log n)^a\) true columns, with small fixed \(a>0\) specified below. For a column \(i\), let \(S_i\) be the prime set of **all the other** \(v_j\)'s, also including the finitely many primes \(\le8\) or dividing the fixed leading coefficient \(A_0\). Let \(V_i\) be the full factor of \(v_i\) supported outside \(S_i\). Given all other columns, \(|S_i|\ll k\log n\), and \(V_i\le n^{\delta-\varepsilon}\) would force \(v_i\) to be the product of at most one of \(n^{\delta-\varepsilon}\) such integers and an \(S_i\)-supported integer up to \(X=C_fM\). With \(0<2\eta<\varepsilon\) and \((1+a)(1-\eta)<1\), the Rankin product of §1 with exponent \(\eta\) bounds the latter choices by \(n^{2\eta+o(1)}\). The true fibre bound therefore makes this conditional bad probability at most \(n^{-\varepsilon+2\eta+o(1)}\). Union over the \(k\) positions and the small true privacy cut gives, with power-high probability, **every**
\[
                            V_i>n^{\delta-\varepsilon}.
\]
These \(V_i\) are mutually coprime, so the common lcm is at least \(n^{k(\delta-\varepsilon)}\). This also supplies an ordinary private prime \(\ell_i>8\) for each of the true companion groups, not just a prime new relative to earlier sampled columns.

Write \(S_i\) now as a score only in this paragraph, namely \(S_i^{\mathrm{score}}=c+u_0+y_i^*\) with fixed true old integer \(c,u_0\) and its actual rational companion score \(y_i^*\). At any prime of \(V_i\), the latter has denominator valuation exactly \(3\,\operatorname{ord}_{\ell}(v_i)\) by [the real score denominator calculation](https://github.com/Su-long-ai/math/blob/f4432434/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#2-actual-rational-lower-scores-on-a-conservative-vertex-have-divisor-small-fibers). All the other fixed terms are integral at that prime. Hence for any integer coefficients, even read after the entire star, a relation
\[
                        \sum_i a_i S_i^{\mathrm{score}}\in\mathbb Z
\]
requires \(V_i^3\mid a_i\) for each \(i\). In particular no nonzero vector with all \(|a_i|<n^{3(\delta-\varepsilon)}\) can give an integer here. The common-denominator integerized scores preserve the same obstruction to short linear dependence once calibrated by the original integer scale. These are companion score relations; the old integer scores are not asserted to share this dissociation.

## 5. Exact old Fourier weights and no substantial scalar eighth-moment creation

For each sampled column \(i\), its four actual new companion raw roots are \(x_{ij}+t_i\) with fixed true integers \(x_{ij}\) in that column and \(t_i=m_i/v_i\). At its private prime \(\ell_i>8\), put \(e_i=\operatorname{ord}_{\ell_i}(v_i)>0\). All four \(f(x_{ij}+t_i)\) have **the same** leading polar residue after multiplying by \(\ell_i^{3e_i}\), namely
\(A_0(m_i/(v_i/\ell_i^{e_i}))^3\bmod\ell_i\), a unit by construction. The old integer frequencies and all other companion groups are integral at \(\ell_i\).

Consequently any exact true four-plus-four equality in the rational enlargement has the **same number** of roots from group \(i\) on its two sides: apply \(\ell_i^{3e_i}\) and reduce, so that the difference of the two counts is zero modulo \(\ell_i\) and has absolute value at most four. This is a necessary group-label balance, not a claim each group's raw multiset is diagonal. With \(s\) new roots on each side, the ordered new choices on the positive side cost \((4k)^s\) and the negative groups and roots cost at most \(4^s s!\) given these groups. The old roots are then constrained to a single scalar defect at their remaining \(4-s\) versus \(4-s\) reading, bounded by \(T_{8-2s}(A)\) by absolute Fourier comparison (or zero for a nonintegral defect). Thus the combinatorial eighth moment on the rational enlargement obeys
\[
       T_8(A^\sharp)
          \le T_8(A)+O\!\left(kT_6(A)+k^2T_4(A)+k^3 n+k^4\right).
\]
The same conclusion holds after common denominator integerization in the pure case, since that scales every score by one common factor. For \(k\) polylogarithmically growing within the proved private-part range, the increment is power-small relative to the original \(T\), using \(T_4\le Ln^2\) and \(T_6\le \sqrt{T_4T_8}\). Many exactly conserved rational edges do not themselves create a substantial new scalar excess.

There is also **exact** old normalized-weight recovery rather than an estimate of nearby weights. No four-term **positive** sum using any new root can be an integer, by the same private-prime calculation with no negative slots. Thus no new representation contributes to any original integer score \(s\). Let \(D=\operatorname{lcm}(v_1,\ldots,v_k)\), and view the integer frequencies \(D^3 f(A^\sharp)\) on the circle. At the original dilated frequencies \(D^3s\), the periodic band \(E'=\{\phi:D^3\phi\bmod1\in E\}\) also has Fourier support only on \(D^3\mathbb Z\). Every term in the fourth power that uses even one genuine new root is off this frequency lattice, so its coefficient at \(D^3s\) is *exactly zero* after the band restriction. The old numerator is exactly the old band numerator on \(A\), and its representation denominator is exactly the old value. For a homogeneous pure cubic, these are the actual fixed-cubic scores on the enlarged integer alphabet scaling all rational roots by \(D\); for a general cubic this frequency statement is for the stated rational alphabet and cannot be reinterpreted as evaluating the same fixed nonhomogeneous cubic on those scaled integers. No conservation of coefficient weights at the **new** rational quartet scores is claimed.


In addition, **no noninteger new score can enter the old polynomially thick four-term active layer**. For a fixed rational score \(s\), reduction at every private \(\ell_i\) after multiplication by \(\ell_i^{3e_i}\) reads the number \(0,\ldots,4\) of roots from group \(i\) in *every* positive four-root representation; the common polar unit is invertible and \(\ell_i>8\). Thus the ordered new choices per representation are bounded by an absolute constant, independent of the polylogarithmic number of groups. If \(s\notin\mathbb Z\), at least one group occurs, so at most three old integer roots remain. At a fixed residual score the scalar triple count is \(Ln\) (or trivial bounds for fewer slots), including the exceptional binary centre. Therefore every new noninteger score has representation count \(\le Ln\), below the original active threshold \(n^{1+\delta}/L\). In particular the new exactly conserved quartet scores cannot be inserted as a replacement *active* score population just because old weights were preserved exactly. When a score is a particular two-new/two-old conservative edge, it has at most \(L\) representations except for at most 16 values per companion group whose alternative old binary residue is exactly the centre: two new slots are forced in that group, with at most 16 choices for their scores, and a fixed centre for the two old ones. This exception is not confused with an overall high-multiplicity supply.


The exact selective orthogonality also holds for the full band moment. At the integerized frequencies write \(F_0\) for the original part and \(F_i\) for the four terms from companion group \(i\). Translating \(\phi\) by \(1/\ell_i\) fixes \(F_0\), all other \(F_j\)'s, and the indicator of \(E'\), while it multiplies the four terms of \(F_i\) by the same primitive \(\ell_i\)-th root of unity. Average \(|F_0+\sum_i F_i|^8\) over these independent discrete rotations. Since \(\ell_i>8\), expanding and averaging yields pointwise the exact nonnegative sum
\[
 \sum_{h_0+\cdots+h_k=4}
   \binom{4}{h_0,\ldots,h_k}^{\!2}|F_0|^{2h_0}\prod_{i=1}^k |F_i|^{2h_i}.
\]
Integrate it over \(E'\) (or any other region invariant under the same rotations). This makes the band increment nonnegative and bounds it by the corresponding lower old band moments and powers of \(k\), using \(|F_i|\le4\). It still does not move any new noninteger score into the thick original active layer.


## Exact finite control

[GitHub Actions #48865557449/job 150267758397](https://github.com/Su-long-ai/math/actions/runs/48865557449/job/150267758397) passed the [BigInt star regression](../experiments/support-conservative-star-denominator-prime-support.mjs). The control found four actual private fixed-gap \(c=1\) pure-cubic vertices and used two unchanged rows and two canonical companion columns. The two real denominators were 61 and 31, each its own private prime, and the common clearing scale was \(D=1891\). All four crossed quartet pairs conserved equality exactly. Enumeration of all 24-root ordered quartets checked all 3,870 actual old score multiplicities identical, each new positive score outside the integer score lattice, and each exact equal score with a unique group-count label. There were 13,665 off-integer scores and their maximal represented weight was 48. The exact before/after eighth counts were 1,305,328 and 7,031,016: adding eight roots to sixteen in this tiny control is **not** the asymptotic polylogarithmic relative-size regime. These counts certify the exact group-tag mechanism and not the magnitude of the asymptotic moment increment.
