# Logarithmic exact twist rank on genuine joint-code cubes, invisible at both native primes

**A direct input to the concentrated C01 terminal branch.** On its *same* joint-small-doubling set of outer records, one can fix any bounded number of genuine score/label cube directions and find logarithmically many translated copies whose literal upper/lower **score ratios** are all independent modulo rational squares and simultaneously modulo rational cubes. Yet all their pairwise normalized ratios reduce to \(1\) at the *same two original primes*. This rules out a bounded-rank characteristic-zero twist code and blocks an unjustified independence heuristic at the native primes. It does not preclude a physically realized modular subgroup or establish a scalar eighth-moment upper.

## 1. Physical input and one fixed system of directions

Use [main C01 joint BSG](https://github.com/Su-long-ai/math/commit/064beae4085d8a005dabed2cef37047d9b93de50), [C04 synchronized strip](https://github.com/Su-long-ai/math/commit/f17d7665329bbc9d45569c1d06314592a58fc713), and the fixed-order joint cube count of [the rational-carrier tests](support-true-joint-score-label-bsg-cube-and-carrier-tests.md). There is a real set \(X\) of \(K^{1-o(1)}\) physical outer records, with at most \(K^{1+o(1)}\) distinct joint differences in \(\mathbb Z\times\mathbb F_q^+\times\mathbb F_q^\times\). The integer coordinate \(S\) is the actual upper binary score and is one-to-one on the book. The lower score is \(S-h\) for the same true record, \(h\ne0\). Upper scores share a single residue at the fixed first prime \(p\); the \(q\)-columns \(S\bmod q\) are distinct, and \(q\mid h\). All score heights are polynomial in \(M\); here the terminal size has \(K\ge M^{\kappa}\) for some fixed \(\kappa>0\), or else read every negligible \(K^{o(1)}\) below as the explicitly needed \(M^{o(1)}\) loss. Both primes are good and greater than 3. This is not a statement about a different prime tuple chosen by a new bias.

Fix \(r\ge1\) independently of \(M\), \(v=2^r\). The actual group cubes \((x,d_1,\ldots,d_r)\) with \(x+\sum_{j\in I}d_j\in X\) for every \(I\subseteq[r]\) number \(K^{r+1-o(1)}\). Group addition includes multiplication in the multiplicative component of the physical one-port label. Write \(u_j\) for the **integer** coordinate of \(d_j\) and \(b_I=\sum_{j\in I}u_j\). We may enforce that the \(2v\) integers \(\{b_I,b_I-h\}\) are distinct. A forbidden equality is \(\sum_j e_j u_j\in\{0,h,-h\}\) with some \(e_j=\pm1\); the other possibility \(h=0\) is already excluded. Fix \(x\) and the other \(r-1\) *group* directions. The remaining integer \(u_j\) is prescribed, and \(x+d_j\in X\) is uniquely determined by its integer score. Thus at most \(K^{r+o(1)}\) cubes fail each of finitely many tests. There are at most \(K^{r+o(1)}\) full direction tuples. Fix one with \(K^{1-o(1)}\) distinct actual bases. This keeps the *same* additive and multiplicative modular-label directions, not just the same list of integer differences.

Choose a single integer offset \(c\in\{0,1,2\}\) so that both \(S+c,\ S-h+c\) are units at \(p\); two forbidden residues suffice. Use \(c=0\) whenever the original upper/lower score residues are already units. Delete bases with a nonunit at \(q\) or an exact zero in any slot. Only \(O_r(1)\) bases are lost: each required \(q\)-column occurs at most once in the book and \(q\mid h\). At every retained physical vertex form the rational number
\[
 R(s)=\frac{s+c}{s-h+c}.
\]
For \(c=0\) this uses the original two raw scores themselves. The optional unit shift does not change any roots, \(h\), labels, or native divisibilities, but its shifted numerator is **not** generally itself a binary cubic score.

## 2. All nonmonomial product fibres cost divisors and one binary equation

For either \(\ell=2\) or \(3\), take a nonzero vector \(e=(e_I)\in\mathbb F_\ell^v\). For every prescribed rational class \(\lambda\bmod\mathbb Q^{\times\ell}\),
\[
 \#\{s\text{ an available integer base}:
      [\prod_I R(s+b_I)^{e_I}]_\ell=\lambda\}\le M^{o(1)}
 \tag{1}
\]
uniformly in \(\lambda,s\)-book and direction tuple (constants may depend on fixed \(r,\kappa\)). In fact this applies to **all polynomial-height integers** \(s\) with the displayed nonzero factors.

To see this, expand the product into at most \(2v\) distinct integer linear forms \(s+a\) with exponents modulo \(\ell\). There are at least two active forms: each active \(R(s+b_I)\) contributes its numerator and denominator, and none coincide. If the fibre is nonempty, rewrite \(\lambda\) using *one actual witness*. Its signed \(\ell\)-power-free integral representative has height \(M^{O_r(1)}\), even when \(\lambda\) was originally specified by a long product of earlier labels. The input-free wording in (1) does not require a giant external integer to have a small divisor function. The nonzero discriminating integer
\[
 \Delta=\prod_{a\ne b}(a-b)
\]
over distinct offsets has polynomial height. Outside primes dividing \(\Delta\lambda\), at most one form can have nonzero valuation, so the valuation of that form is a multiple of \(\ell\). Each active signed \(\ell\)-power-free part has only \(M^{o(1)}\) possibilities, uniformly including sign. Choose two distinct active forms with parts \(d_1,d_2\). Their gauges obey
\[
 d_1 x^\ell-d_2 y^\ell=a_1-a_2\ne0.
\]
All actual solutions have polynomial height. For \(\ell=3\) the uniform divisor/Thue bound follows from [Evertse Thm 6](https://ir.cwi.nl/pub/2463/2463D.pdf), after removing the cube of \(\gcd(x,y)\) from the RHS; the binary form has three distinct factors even if reducible. For \(\ell=2\) use the [uniform nonzero binary norm lemma](support-native-exact-pitch-direction-cuts.md): the ideal factorization of a fixed nonzero norm has divisor-many possibilities, and a generator in the polynomial-height box has logarithmically many unit translates in a real quadratic field; the split case is an integer divisor count. Either pair of scales determines \(s\). This proves (1). It is important that a single active *ratio* is already two distinct linear forms; the claim for a single monomial \(s+a\) would be false.

## 3. Simultaneous quadratic and cubic independence on many actual copies

Greedily choose translated cubes with these fixed full joint-code directions. After \(t\) choices, the span of all earlier \(vt\) ratio classes has at most \(\ell^{vt}\) elements modulo \(\ell\)-powers. A new cube fails to extend the \(\ell\)-rank by all \(v\) iff some nonzero \(e\) of its \(v\) positions maps into that span. By (1) there are at most
\[
 M^{o(1)}\sum_{\ell=2,3}(\ell^v-1)\ell^{vt}
\]
bad bases. We also exclude the \(O_r(t)\) bases sharing any actual outer record with a previous cube (one equality of translated integer scores fixes the new base). While \(vt\le (\log K)/(4\log3)\) the total loss is \(K^{1/4+o(1)}\), versus \(K^{1-o(1)}\) initially. Consequently there are \(t\gg_r \log K\) genuine translated copies, with all \(N=vt\gg\log K\) distinct actual ratios independent in \(\mathbb Q^\times/\mathbb Q^{\times2}\) and simultaneously in \(\mathbb Q^\times/\mathbb Q^{\times3}\). Their actual physical \((\zeta,\nu)\) values satisfy the very same fixed joint cube laws. We have not assumed those two modular coordinates are functions of the exact global twist classes.

At \(q\), every \(R(s)\) equals \(1\bmod q\), since \(q\mid h\). At \(p\), every \(R(s)\) is the *same* nonzero residue because the strip's upper scores are constant modulo \(p\). Select an actual vertex \(s_*\). The \(N-1\) ratios \(Z_s=R(s)/R(s_*)\) remain independent in both groups (subtracting one fixed basis vector), and **each is \(1\bmod p\) and \(1\bmod q\)**. The multiquadratic field obtained by adjoining their square roots has degree \(2^{N-1}\) over \(\mathbb Q\); both existing native primes split completely. Over \(\mathbb Q(\omega)\) the multicubic extension has degree \(3^{N-1}\) since a rational noncube does not become a cube in a quadratic extension; both places split completely *relative to this base*, even at an inert rational prime since the residue field of the base then already contains \(\mu_3\). This describes an actual polynomial-in-\(K\)-degree family of fields constructed from the adversarial records and their original primes. There is no independence of Frobenius at those designated primes; using Chebotarev on a fixed external field would miss the quantifier reversal.

The proof with \(\ell=2\) works for arbitrary integer-valued cubic scores on this synchronized input (indeed it only uses their exact translations and heights). The argument for \(\ell=3\) also concerns integer scores, not a claim that a non-pure score curve becomes a fixed CM elliptic twist. No contradiction follows merely from having large global twist rank: the remaining problem is to force an incompatible joint label structure on these same actual samples, or bound their original signed contribution.

A regression below uses two genuine additive translates of two four-root records under the **same** \(h,U,p,q\), sixteen distinct positive endpoints, and four genuinely independent ratios with the same local readings. It tests the arithmetic conclusion only; it does not assert a finite near-max BSG theorem, joint modular cube labels, or full \(p,q\) signed endpoint masks on those small primes.