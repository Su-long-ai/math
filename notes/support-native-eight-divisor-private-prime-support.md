# Private new prime support in the genuine eight-divisor heavy derivative family

Status: proved exact arithmetic refinement of the aligned eight-divisor P0, conditional only on its actual small score-difference set. Excludes fixed-sum menus and a class of characteristic-zero carriers on a near-full sample. A modular derivative identity at the native prime alone does not meet the exact carrier premise; scalar eighth remains open.

The input is the genuine same-book aligned family of main [911d8732](https://github.com/Su-long-ai/math/commit/911d8732), with a fixed \(h,U,V\), \(q\mid h\) and four distinct upper \(q\)-columns. Work over a fixed integral cubic \(P\) and height parameter \(M\). The \(K^{1-o(1)}\) physical base records have injective exact upper pair score \(S\). Their canonical lift/column code has difference set of size \(K^{1+o(1)}\); the exact score is affine in that code. Consequently the set \(\mathcal S\) of exact base scores obeys \(|\mathcal S-\mathcal S|\le K^{1+o(1)}\).

Write \(c_i=r-\epsilon h\) for the eight fixed distinct offsets, where \(r\in\{0,U,V,U+V\}\), \(\epsilon\in\{0,1\}\). For each base and each offset let \(\sigma_i\ne0\) be its actual transformed binary root sum, and \(D_i\) the actual transformed root gap. In the common depressed-cubic normalization
\[
 \Lambda(T)=A T+B_0,\qquad
 4\Lambda(S+c_i)
   =\sigma_i^3+4\kappa\sigma_i+3\sigma_i D_i^2.
 \tag{1}
\]
All arithmetic quantities have polynomial height, and \(|\sigma_i|\ll_P M\). The isolated zero-\(\Lambda\) values may be removed, as in the input. Put
\[
 D_* = |A|\prod_{i<j}|c_i-c_j|.
\]
The input proves that outside \(D_*\) the eight \(\sigma_i\) have disjoint prime support **within each base**. One may place any fixed polynomial-height additional product, in particular original native primes, into \(D_*\).

## 1. Exact fixed-sum bound inside the small-difference sample

For any fixed index \(i\) and fixed nonzero integer \(b\), let \(\mathcal S_i(b)\) be the bases with \(\sigma_i=b\), identified with their exact scores \(S\). Subtract (1) for two distinct scores, to get
\[
 (D_i-D_i')(D_i+D_i')
    =\frac{4A(S-S')}{3b}\ne0.
\]
For each fixed nonzero exact difference \(S-S'\), the right side is either not an integer (no representations), or a nonzero polynomial-height integer. Factoring it and allowing the finite ordered root orientations determines the two gaps and hence the two scores. There are \(M^{o(1)}\) options uniformly, by the elementary divisor bound. Thus
\[
 |\mathcal S_i(b)|(|\mathcal S_i(b)|-1)
      \le M^{o(1)}|\mathcal S-\mathcal S|,
 \qquad
 |\mathcal S_i(b)|\le K^{1/2+o(1)}M^{o(1)} .
 \tag{2}
\]
An identical bound holds for fixed \(|\sigma_i|\). The fixed index need not be the base upper pair: a fixed lower or translated upper/lower sum uses the same exact subtraction. No relative modular phase or repeated-record substitution is used.

### Strengthening on the initial native \(p\)-row when the transformed signed mask is supplied

The canonical provenance is [the doubly globally injective source](https://github.com/Su-long-ai/math/commit/cfdb17d3), [the single-real-pair matrix](support-native-crt-single-pair-matrix.md), [the synchronized strip](integrator-zero-curl-heavy-strip-inverse.md), and [the literal complete-book bridge](integrator-crt-strip-to-clean-two-port-theta.md). These steps freeze subsets/roles of that same physical array, not new roots. The raw injectivity in the initial source is stated for the variables before any nontrivial depression. If the cubic variables have already been depressed when taking the source, the signed raw mask there is exactly what is needed below. For a general integral cubic with transformed root \(X=3ax+b\), raw sign collision in \(X\) need not be the same as raw sign collision in \(x\).

For this provenance one can impose the extra signed partition \(\{\pm(3ax+b)\}\) at the **initial** first-bank sampling, without changing the proof of the polynomial lower. After removing the same bounded tail exceptions, every \(3ax+b\) has a fixed sign and distinct roots have distinct values; either signed collision for distinct roots has at most \(O_P(1)\) possible divisor primes at the bank scale. Treat this as a third partition alongside the original signed raw and signed score partitions. Keep only roots whose three class sizes are at most the same polylogarithmic threshold \(B\). The good-prime count \(G_x\) for each root is still at least half of the bank. Use three independent class draws, and the final acceptance coin with probability
\[
 b_1b_2b_3\,N/(2G_x B^3)\le1.
\]
The pooled marginal of every root is exactly \(1/(2B^3)\), so the unchanged pointwise band Jensen lower loses only a subpower. The second prime mask and simultaneous cell sampling exploit the same original retained first-stage records; their uniform survival proofs apply without change. This is a valid option for choosing the whole supplier and rerunning the downstream strip extraction, not a new mask imposed by fiat after selecting a heavy derivative.

On that supplier (or any already transformed-raw signed p-clean strip), \(\sigma_i\not\equiv0\bmod p\) for every binary pair of distinct roots. For fixed \(i\), the value of \(S+c_i\bmod p\) is fixed on its original row. By (1), \(\sigma_i\bmod p\) determines \(D_i^2\bmod p\), then the unordered residue pair \(\{(\sigma_i\pm D_i)/2\}\). Primes dividing \(6a\) are removed at the first source. Transformed raw root injectivity now gives the unique actual unordered pair and hence the unique exact \(S\). Therefore \(\sigma_i\bmod p\) is injective on base scores: for this source (2) may be replaced by \(|\mathcal S_i(b)|\le1\) for each signed \(b\) (at most 2 for fixed \(|b|\)). The support-pruning and valuation-class fibre estimates then improve from \(K^{1/2+o(1)}M^{o(1)}\) to \(M^{o(1)}\). No estimate in the main eight-divisor statement requires this optional initial refinement; on any strip supplied without the matching transformed mask, use (2).

## 2. Smooth-support pruning and simultaneous new primes

For any nonzero integer \(Q\), the number of positive \(b\le C M\) all of whose prime divisors divide \(Q\) is, for \(0<\eta<1\), at most
\[
 (CM)^\eta\prod_{\ell\mid Q}(1-\ell^{-\eta})^{-1}
 \le C_{\eta,P}M^\eta
     \exp\!\left(C_\eta(1+\log (2|Q|))^{1-\eta}\right).
 \tag{3}
\]
The first inequality is Rankin's elementary trick. For the second, order the distinct prime divisors of \(Q\); the \(j\)-th is at least \(j+1\), and their number is \(O(\log (2|Q|))\). This is uniform over the values and exponents of the primes. For polynomial-height \(Q\), take any fixed \(\eta>0\), then let \(\eta\) be arbitrarily small: the count is \(M^{o(1)}\). Combining with (2), the \(i\)-th divisor is supported on primes of a fixed polynomial-height mask at at most \(K^{1/2+o(1)}M^{o(1)}\) bases. A union bound works for any subpower menu of such masks, without multiplying their heights.

In particular each base in a near-full subfamily has a new prime at every one of its eight positions, simultaneously, relative to a pregiven polynomial-height mask containing \(D_*\). Each witness is private among the eight positions of its base.

The statement can be iterated with an explicit growing bound. Assume \(K\ge M^\delta\) for fixed \(\delta>0\) in the fixed-power branch. Put \(\eta=\min(\delta/16,1/4)\) and \(\theta=\eta/2\). After selecting \(L\le(\log M)^\theta\) bases, let \(Q\) be the product of \(D_*\), any pregiven polynomial-height mask, and all \(8L\) previously chosen divisor magnitudes. Then
\[
 \log(2|Q|)\ll_P(1+L)\log M,\qquad (1+\theta)(1-\eta)<1.
\]
The exponential factor in (3) is \(M^{o(1)}\), so the forbidden bases at this step, across all eight positions, number at most \(K^{1/2+o(1)}M^{\eta+o(1)}\ll K^{9/16+o(1)}\). This is much less than the original \(K^{1-o(1)}\) true bases. Greedily obtain \(\lfloor(\log M)^\theta\rfloor\) actual base records whose \(8L\) divisor magnitudes are multiplicatively independent in \(\mathbf Q^\times\) modulo numbers supported on \(D_*\) and the pregiven mask. For a nontrivial putative relation, choose its last participating base; in it, a nonzero exponent on any coordinate is detected by that coordinate's prime private against all earlier blocks and the seven other coordinates in the base.

This argument concerns ordinary multiplicative independence, **not** independence modulo squares/cubes: a witness prime can enter to a power divisible by 2 or 3. It also places no unpredictable new-prime congruence in the original physical labels.

There is a sharper rank statement that need not select mutually new primes block by block. For any coordinate \(i\), the rank \(r\) over \(\mathbf Q\) of the outside-mask valuation vectors across a near-full subfamily satisfies
\[
 r \gg \frac{\log K}{\log\log M}
\]
in the fixed-power branch. Indeed choose \(r\) pivot primes so these \(r\) valuations determine the vector in its (finite-support) span. Nonnegative integer valuations on \(|\sigma_i|\ll_P M\) give at most \((1+O_P(\log M))^r\) possible vectors; mask-supported factors give \(M^{o(1)}\) magnitudes per vector by (3). Then use (2). The same counting proof works for a pregiven \(r\)-dimensional subspace and shows that its incidence with one coordinate is at most \((1+O_P(\log M))^r K^{1/2+o(1)}M^{o(1)}\).

### Whole-block independence at the larger logarithmic scale

There is a stronger whole-block result, using a finite field for **valuation coefficients**, not a new congruence on the cubic roots. Let \(L\) be a prime with
\[
 \log_2(CM)<L\le 2\bigl(\lceil\log_2(CM)\rceil+1\bigr),
\]
using Bertrand's postulate and \(C\) bounding every \(|\sigma_i|/M\). Let \(w_i\) be the vector of valuations of the original \(|\sigma_i|\) at primes outside the fixed polynomial-height mask, reduced modulo \(L\). Each nonzero valuation is strictly smaller than \(L\), so no existing prime disappears on reduction.

For **every** nonzero \(\boldsymbol a\in\mathbf F_L^8\) and every finitely supported prescribed vector \(\lambda\), uniformly,
\[
 \#\left\{S:\sum_i a_i w_i(S)=\lambda\right\}
 \le K^{1/2+o(1)}M^{o(1)} .
 \tag{4}
\]
If the fibre is empty this is immediate. Otherwise fix just one true base in it. The support of \(\lambda\) lies in the union of the prime supports of the eight true divisor magnitudes at that base. This new support is carried by their polynomial-height product; one does **not** take the full height of the valuation representative of \(\lambda\), which could be much larger. At any other base in the fibre, choose a coordinate \(a_i\ne0\). Every outside-mask prime of \(\sigma_i\) contributes a nonzero coordinate to \(\lambda\): there is no contribution from another \(\sigma_j\) by the within-base disjointness, and the valuation is nonzero in \(\mathbf F_L\). Hence this \(\sigma_i\) has all its prime factors in the old mask and the one fixed witness product. Equations (2)–(3) now prove (4).

After choosing \(t\) bases, there are at most \(L^{8t+8}\) prohibited events of the form (4) for a relation involving the next block and the span of the previous \(8t\) vectors. For \(t\le \lfloor\log K/(64\log L)\rfloor\), their union excludes at most \(K^{5/8+o(1)}M^{o(1)}\) bases, much fewer than the \(K^{1-o(1)}\) available in the fixed-power branch. Thus from the **same physical sample** one can choose
\[
 t\gg\log K/\log\log M
\]
whole eight-divisor blocks so that all \(8t\) outside-mask valuation vectors are linearly independent over \(\mathbf F_L\). They are consequently independent over \(\mathbf Q\): any rational relation would give a primitive integral relation, not all coefficients divisible by \(L\), contradicting independence after reduction. This increases the earlier private-prime scale, at the cost of not assigning a fresh individual prime to every new divisor. It gives no independence in the square or cube class group. It does guarantee that no actual record is repeated between the chosen blocks: reuse would repeat at least its upper divisor, hence give equal outside-mask valuation vectors. Since the original book is root-private across distinct records, all \(16t\) original roots of the chosen blocks are pairwise distinct.

For fixed \(B\), there is also a whole-block bounded-coefficient dissociation of size \(t\gg_B\log K\). The exact fibre \(\prod_i|\sigma_i|^{a_i}=C'\), with \(\boldsymbol a\in[-B,B]^8\setminus\{0\}\), is bounded by the same proof using **exact** outside-mask valuations. Even for an arbitrarily high-height \(C'\), its outside-mask support is contained in one true witness product if the fibre is nonempty. At stage \(t\) there are at most \((2B+1)^{8t+8}\) prohibited relations, so choose \(t\le \log K/(64\log(2B+1))\) and sum (4)'s exact analogue. This only prohibits relations with coefficients in the specified box, not all relations at the larger scale. Taking \(B\ge1\) also prohibits repeated divisor magnitudes, so these larger selections still have no repeated original record and are entirely root-private across their blocks.

### Independent power classes for a fixed coefficient prime

The large-\(L\) proof has a constant-prime variant with an explicit density threshold. Fix any prime \(\ell_0\). In the analogue of (4) modulo \(\ell_0\), the same witness confines the support of the prescribed class \(\lambda\) to a polynomial-height mask. Every prime of an active \(\sigma_i\) outside this mask now has valuation **divisible by** \(\ell_0\), not necessarily zero. Indeed it is still the only active coordinate on that prime and its coefficient is nonzero in \(\mathbf F_{\ell_0}\). Therefore
\[
 |\sigma_i|=a b^{\ell_0},\qquad
 a\text{ supported on the fixed witness-augmented mask},\quad
 1\le |\sigma_i|\ll_P M .
\]
There are at most \(M^{1/\ell_0+o(1)}\) such magnitudes: first choose \(a\) using (3), then choose \(b\ll_P M^{1/\ell_0}\). It follows that each prescribed nonzero linear-combination fibre has size at most
\[
 \begin{cases}
 K^{1/2+o(1)}M^{1/\ell_0+o(1)},&\text{on the original general source},\\
 M^{1/\ell_0+o(1)},&\text{on the optional transformed-raw signed p-clean source}.
 \end{cases}
\]
If the exponent on the right is smaller than 1 by a fixed margin in units of \(\log K\), then greedily choosing \(t\ll\log K/\log\ell_0\) full blocks still excludes only a power-small part of the original \(K^{1-o(1)}\) bases. In particular, for \(K\ge M^\delta\), any fixed prime \(\ell_0>2/\delta\) suffices on the general source; \(\ell_0>1/\delta\) suffices on the optional p-clean source. The constants in \(t\gg_{\delta,\ell_0}\log K\) may depend on the positive gap. For example \(\ell_0=3\) is allowed on the p-clean source if \(K\ge M^{1/3+\eta}\) with fixed \(\eta>0\). These are conclusions about the actual positive magnitudes; discarding the mask primes only strengthens independence. They do not assert mod-2 or mod-3 independence in an arbitrary low-density strip.

In particular the chosen independent classes remain independent in
\(\mathbf Q(\zeta_{\ell_0})^\times/\mathbf Q(\zeta_{\ell_0})^{\times\ell_0}\): the degree \(\ell_0-1\) is coprime to \(\ell_0\) and the norm of a rational relation would otherwise give that relation raised to \(\ell_0-1\) already as an \(\ell_0\)-th power in \(\mathbf Q\). Kummer theory gives extension degree \(\ell_0^{8t}\) after adjoining the \(\ell_0\)-th roots of all selected magnitudes. This only rules out a common small-degree field containing these actual roots of the divisor coordinates if such a field is otherwise predicted. It neither supplies the roots as a phase observable nor forbids a rational parametrization of the original magnitudes by itself.

## 3. A private-prime test for prospective exact carriers

A consequence within each near-full original base family is that an exact monomial identity
\[
 \prod_i|\sigma_i|^{a_i}=C,\qquad a_i\in\mathbf Z,
\]
with fixed polynomial-height \(C\in\mathbf Q^\times\) and some \(a_i\ne0\), can hold at only \(K^{1/2+o(1)}M^{o(1)}\) bases. Include numerator and denominator of \(C\) in the mask and take the valuation at the private outside prime for coordinate \(i\). The estimate unions over a subpower menu of such identities, even when applied with signs. Coefficients are not allowed to depend on that base's unobserved exact score.

There is an effective score-coupled extension. Fix a polynomial \(F(S,\boldsymbol{\sigma})\in\mathbf Q[S,\sigma_1,\ldots,\sigma_8]\) of bounded degree and polynomial-height coefficients. For a position \(i\), divide away the greatest common monomial power of \(\sigma_i\) from its terms, and call the quotient \(F_i\). Set
\[
 s_i=-B_0/A-c_i .
\]
If the exact specialization
\[
 F_i(s_i,\sigma_1,\ldots,\sigma_{i-1},0,\sigma_{i+1},\ldots,\sigma_8)
\]
is a single nonzero monomial in the other coordinates (a nonzero constant is allowed), then the exact equation \(F(S,\boldsymbol{\sigma})=0\) holds at at most \(K^{1/2+o(1)}M^{o(1)}\) bases.

Indeed put the polynomial denominators, \(A\), and numerator and denominator of the specialized monomial's coefficient in the mask. At an outside prime \(\ell\mid\sigma_i\), (1) gives \(S\equiv s_i\pmod\ell\), and every other \(\sigma_j\) is an \(\ell\)-unit. Thus \(F_i(S,\boldsymbol{\sigma})\) is a unit modulo \(\ell\) and cannot vanish. Since \(\sigma_i\ne0\), \(F=0\) would imply \(F_i=0\) exactly. The bound follows from (2)–(3) for bases missing that outside prime. Again bounded-degree polynomial-height subpower menus can be unioned. The test gives no conclusion if every relevant specialization has more than one monomial or vanishes identically.

These can be used directly to reject prospective exact rational/torus lifts of the genuine heavy derivative family. They cannot be used to treat \(\ell_e(s)\) or its derivative, defined modulo the original \(q\), as though its rational formula were an exact equality: the private outside prime \(\ell\) is unrelated to that modulus. In particular this does not yet eliminate the actual fixed two-center derivative from the main theorem.
