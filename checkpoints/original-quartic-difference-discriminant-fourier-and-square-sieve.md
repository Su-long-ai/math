# A true signed upper for the discriminant of the difference of the two four-root polynomials

**Main scalar moment open.** At every excess \(\delta>1/3\), this gives a matching upper and lower for each discriminant sign at an actual prime in the [double-site window](original-paired-evaluations-and-negative-quartic-difference-discriminant.md), not just a one-sided half lower. At excess \(\delta>3/5\), the square sieve further excludes almost all true octets in **any one specified separated integer square-class prediction**, even when the two full four-root shores each choose their own factors. Arbitrary raw height in the original polynomial-height regime is allowed.

Put \(P_X(z)=\prod_{j=1}^4(z-x_j)\). For an actual word \(X,Y\) of common exact scalar score \(s\), let \(d_{XY}\) be its binary cubic difference, namely the homogenization to degree three of \(P_X-P_Y\) (the leading monic quartic terms cancel). Its four coefficients are a **difference** of the vectors of four non-leading polynomial coefficients of the two actual shores. Write \(D_{XY}=\operatorname{Disc}(d_{XY})\), with value zero on the singular locus including the zero form. For typical \(p\asymp n^\alpha,\ 1-\delta<\alpha<(1+\delta)/2,\ 0<\alpha<1\), and arbitrary separate weights \(|a_s(X)|,|b_s(Y)|\le1\),
\[
 \left|\sum_{s}\sum_{X,Y:\,\text{score }s}a_s(X)\overline{b_s(Y)}
                \left(\frac{D_{XY}}p\right)\right|
       \ \le\ p^2 Z_p=o(T) .
\]
Here \(Z_p\) is the actual unweighted four-residue-multiset match count at exact scalar equality, not the ordinary raw diagonal. In the same range the singular indicator has mass \(\ll T/p+p^2 Z_p=o(T)\). It follows that the unweighted positive and negative signs each have \((1/2+o(1))T\) proper words. In particular **integer** discriminant zero is power-small even without a critical-height hypothesis. The negative sign exactly selects the genuine linear-times-irreducible-quadratic type once the power-small leading-coefficient exception is removed. The positive sign includes both split and irreducible cubics; no full three-type law is inferred.

### Finite-field transform, with the normalization made explicit

This finite-field input is classical: [Taniguchi–Thorne, *Orbital exponential sums for prehomogeneous vector spaces*, Corollaries 10–11, pp. 8–9](https://thornef.github.io/gauss-ff-submit.pdf#page=9) give the normalized transforms of singular binary cubics and the quadratic character of their discriminant. They use the nondegenerate dual-space pairing, an invertible change of dual variables from the coefficient dot product. Multiplying their normalization by \(p^4\) gives the **unnormalized** Fourier multiplier bound \(p^2\) for the discriminant sign, and at most \(p^2\) for the centered singular indicator, for primes \(p>3\). The zero-mode mean of the sign is zero; the singular density is \(p^{-1}+p^{-2}-p^{-3}\).

For a direct check, let \(r(d)\) count the projective rational roots, and let \(v(t)\) be the projective evaluation vector of the four binary cubic coefficients. The vectors \(v(t)\) form a twisted cubic. For \(d\ne0\), the sign is \(1-2r+r(r-1)+{\bf1}_{\rm singular}\), by listing the separable types and the repeated-root cases. Each nonzero singular binary cubic has one rational repeated root \(t\), where the value and the first local derivative vanish. Taking the additive Fourier transform of these subspace indicators gives at a dual point \(\xi\)
\[
 p^4{\bf1}_{\xi=0}-2p^3 N_{\rm point}(\xi)
       +p^2\{N_{\rm sec}(\xi)+N_{\rm tan}(\xi)-1\}.
\]
Here \(N_{\rm sec}\) counts **ordered distinct** rational endpoint pairs of secants containing \(\xi\), and \(N_{\rm tan}\) counts rational tangents containing it; use the local chart at infinity. The correction \(-p^2\) includes the zero cubic. At \(\xi=0\) the three counts are \(p+1,p(p+1),p+1\), giving zero. At a projective point of the twisted cubic they are \(1,2p,1\), again giving zero. Else a dual point lies on at most one rational tangent or unordered rational secant, by the ordinary/confluent Vandermonde determinant (distinct secants with a shared endpoint can meet only there). This proves the sign multiplier bound directly. For the singular indicator, the nonzero frequencies give \(p^2 N_{\rm tan}(\xi)-p\), also bounded in magnitude by \(p^2\). Counting the corresponding true coefficient labels in each score layer and applying convolution Plancherel gives the displayed upper; the sum of their squared multiplicities is exactly \(Z_p\). The multiplicative extension-field lower in the linked note is an independent consistency check, not an assumption.

### An actual two-prime square sieve, including arbitrary independent quartet gauges

If \(\delta>3/5\), choose a single prime dyad \(P=n^\alpha\) with \(1-\delta+\epsilon<\alpha<(1+\delta)/4-\epsilon\). For almost every ordered pair of **distinct** primes \(p,q\) from it, apply the same Fourier method on the product of their two coefficient spaces. The unnormalized multiplier norm of the product character is \(p^2q^2\). On the jointly trimmed raw alphabet the matching energy is \(Z_{p,q}\), where the raw matching permutations at \(p\) and \(q\) may be different. The [different-matchings six-head argument](original-paired-evaluations-and-negative-quartic-difference-discriminant.md#several-distinct-primes-including-opposite-genuine-signs-on-the-same-original-words) gives \(p^2 q^2 Z_{p,q}=o(T)\) there, and the deleted original words have \(o(T)\) mass on average. Independent dyad draws followed by excluding the negligible event \(p=q\) give the same trimming argument as disjoint dyads. Thus every product-sign sum has average absolute value \(o(T)\), uniformly in bounded separate gauges that may depend on both primes and on \(s\). All errors can be made power-small for fixed strict margins by trimming at \(n^\kappa n/m\) with \(\kappa\) a sufficiently small fixed fraction of the margins and averaging the discarded actual words before Markov.

In particular, prescribe any two nonzero integer features \(A_s(X),B_s(Y)\), each of at most polynomial height and allowed to use all four true roots of its own shore. The number of original proper words with
\[
             D_{XY}=A_s(X)B_s(Y)z^2\ne0,\qquad z\in\mathbb Q
\]
is \(o(T)\), with a power margin under the stated hypotheses. Indeed for any such word the bank mean of \(\chi_p(D_{XY}A_s(X)B_s(Y))\) is \(1-o(1)\): only \(O(1)\) actual bank primes divide that nonzero integer. Sum the **square** of the bank mean over every true word; it is nonnegative. The equal-prime terms cost \(O(T/|\Pi|)\); at distinct primes absorb the factors' two symbols into the two independent shore gauges in the preceding tensor bound. This proves the claim. The same proof handles the untwisted square class, or a single target depending only on the true score. The exact zero case is already paid by the one-prime singular upper. No assertion is made when the proposed factor may depend jointly on both shores or when the target is allowed to switch between many templates without paying their count.

**What is absent.** None of these signed estimates controls the constant function on generic nonsingular words. To close the unrestricted scalar moment one would still need an unconditional small family of predictions on the excess itself, another matching upper on that generic population, or a strict saving for the real matched self below the stated range.

## The full three-way splitting law follows from the *actual* cubic-score graph

On the full coefficient space the root-count kernel has exceptional Fourier values of size \(p^3\) on the twisted cubic. Taking its full ambient Fourier supremum would lose a prime factor. The two actual quartets at scalar score \(s\) do **not** occupy that full space. Write \(P_X=Z^4+aZ^3+bZ^2+cZ+d\) and \(f(x)=A x^3+B x^2+C x+D_0\). Newton's identities give, at this fixed true \(s\) and \(p\nmid 6A\),
\[
 c=ab-a^3/3+(B/(3A))a^2-(2B/(3A))b-(C/(3A))a-(s-4D_0)/(3A).
\]
Thus the labels lie on the three-dimensional graph with free finite-field coordinates \(a,b,d\). A genuine population on this graph may have arbitrary nonuniform weights.

For finite \(t\) define the evaluation \(h_t=P_X(t)\); at infinity use \(h_\infty=a\), since the quartic monic term cancels. On this graph each evaluation is uniformly distributed on the *whole unweighted graph*, hence has \(p^2\) points per residue. Form the unit vectors \(v_{t,j}=p^{-3/2}e_p(jh_t)\), \(j\ne0\), on the graph. For two finite sites, their inner product vanishes unless their frequencies agree, by the independent coordinate \(d\). At equal nonzero frequency and unequal sites the \(b\)-sum then vanishes unless
\[
              a=2B/(3A)-t-u.
\]
Only one \(a\) remains, giving inner-product modulus \(1/p\). The infinity vectors are orthogonal to all finite-site vectors, again by \(d\), and orthonormal among themselves. The Gram matrix of the finite-site vectors splits into blocks of size \(p\), one per frequency, diagonal \(1\) and off-diagonal modulus \(1/p\). Its operator norm is below \(2\) by its row sums. Consequently the centered root-count kernel
\[
 \sum_{t\in\mathbb P^1(\mathbb F_p)}
     \big({\bf1}_{h_t(X)=h_t(Y)}-1/p\big)
      = p^2\sum_{t,j\ne0} v_{t,j}v_{t,j}^*
\]
has operator norm at most \(2p^2\) **on the true fixed-score graph**. This is an upper for arbitrary separated gauges after folding actual quartet multiplicities. It does not assume the original raw alphabet is the full field. At the zero difference the projective root count is \(p+1\); its exceptional contribution to a type expansion costs \(O(pZ_p)\).

Combining the centered root-count, sign and singular-indicator estimates now gives the full original law: at typical primes in the \(\delta>1/3\) window, the three genuine nondegenerate types \((111),(12),(3)\) occupy, respectively,
\[
                         (1/6+o(1))T,\quad(1/2+o(1))T,\quad(1/3+o(1))T .
\]
Indeed on the separable types the root counts are \(3,1,0\) and the signs \(+,-,+\). The same identities work against arbitrary bounded independent whole-shore gauges, with the corresponding fraction times their original gauge mass and additive error \(o(T)\). At singular nonzero cubics the root count is bounded; alternatively each indicator may be expressed using root count, sign and the singular strata, with an extra \(O(p)\) at the zero difference. The exact cut-kernel norm for those corrections is \(O(p^2)\): single triple roots are a subset whose indicator transform has nonzero-frequency absolute size \(O(p^2)\) (sum the \(p-1\) multiples on each point of the twisted cubic; any dual hyperplane contains at most three unless its defining cubic is zero). The zero-point correction is at most \(O(p)\). The mean coefficients on the full field versus the three fractions differ by \(O(1/p)\); equivalently use centered kernels and account for their \(O(1/p)\) constants. For a single prime it also suffices to delete all singular words using the foregoing positive bound. Forms of lesser affine degree are power-small on averaging \(p\) as in the double-site proof.

For any fixed \(k\) in the prior product window, tensor these centered operators on the product of the *same original score's* graphs, folding the actual histogram into that product (it need not factor). Each nonempty subset \(I\) of the primes costs at most \(O_k(\prod_{i\in I}p_i^2)Z_I\) on the trimmed alphabet in the expansion, plus the vanishing constant errors. The different-permutation self proof pays this for every \(I\). Thus the prescribed **three-way types themselves**, not just the signs, have product probabilities up to \(o(T)\) on the same genuine words. All statements are for fixed \(k\); no high-dimensional limit is inferred.

In particular at \(\delta>3/5\), on almost all the true mass the polynomial \(P_X-P_Y\) is **irreducible with Galois group \(S_3\) over \(\mathbb Q\)**. To see irreducibility, over two typical distinct primes of the same bank square the centered bank mean of the modular irreducible-type indicator. Its diagonal costs \(O(T/|\Pi|)\), and the product law makes the mean square \(o(T)\). A true degree-three reducible integer polynomial cannot reduce to an irreducible cubic away from the finitely many bank primes dividing its nonzero leading coefficient; the bounded-height exceptional primes and affine degree drop are already accounted for. Such a word would have a centered mean separated from zero by \(1/3-o(1)\), so its total stock is \(o(T)\). The integer square-class sieve excludes square discriminants on the rest. For irreducible cubics in characteristic zero these two pieces give \(S_3\). This is an aggregate restriction on any alleged excess, not an upper on generic \(S_3\) words.

## Absolute no-trimming square/reducibility bound from the two actual matchings

The relative sieve above can be made quantitative without deleting any physical roots, even on a badly loaded pair of prime banks. In the polynomial-height regime, for arbitrary \(A\) and \(T=T_8(A)\) the cardinality of each of
* the original words whose binary cubic difference is zero or reducible over \(\mathbb Q\), and
* those with nonzero discriminant in any prescribed product of two separate true-quartet square classes as above,

is
\[
 \ll L\min\!\left(T,\ n^{28/9}T^{4/9}\right)\ \ll L n^{52/9}.
\]
This is an absolute improvement over the general \(Ln^6\) bound for these concrete arithmetic subfamilies. The second alternative is power-small relative to \(T\) precisely once \(T>n^{28/5+\epsilon}\); it is not the target \(Ln^5\).

Take \(n^{o(1)}\ll P\ll n^{1/2-\epsilon_0}\) at polynomial scale and retain a positive proportion bank of primes with \(K_p=\sum_{a\bmod p}|A_a|^2\le L n^2/P\). For any two distinct retained primes \(p,q\asymp P\), write \(B_{ab}\) for the number of original raw roots simultaneously in \(a\bmod p,b\bmod q\); \(K_{pq}=\|B\|_{\mathrm F}^2\) may be atypically large. Then
\[
                  Z_{p,q}\le L\{n^4+K_p K_{pq}^2\}.
\]
Fix the two possibly different matching permutations as before. All exact-zero score differences on the \(p\)-matching cost \(Ln^4\). Otherwise remove the endpoints of a \(p\)-edge of nonzero exact score difference; the original equation will read that pair with at most \(L\) choices. The six remaining raw vertices carry a perfect matching of three \(p\)-edges and either two or three \(q\)-edges. The graph is a union of alternating cycles and at most one alternating path; in the latter case both endpoints have a \(p\)-edge only. A cycle using \(j\) pairs has weighted count \(\operatorname{tr}((B^\top B)^j)\le K_{pq}^j\), including coincident \(p,q\)-edges. A path using \(j\) pairs has count \(\mathbf1^\top(B^\top B)^j\mathbf1\le K_{pq}^{j-1}\|B\mathbf1\|^2=K_{pq}^{j-1}K_p\). The all-cycles case costs \(K_{pq}^3\le K_pK_{pq}^2\) as well. This gives the displayed estimate for every such actual prime pair, with no independence or maximum-class assumption.

Conditionally on any retained \(p\), for distinct \(q\) in the bank independent prime divisors of each true nonzero \(p\)-matched difference give \(\mathbb E_qK_{pq}\le n+L K_p/P\le L n^2/P^2\). The relevant two-prime signed sum is bounded both by \(O(T)\) and by \(O((pq)^2 Z_{p,q})\), for sign kernels or for centered irreducible-type kernels on the actual scalar graph. For the latter, an explicit exact formula is \( {\bf1}_{(3)}=2/3-r/3+K/3-{\bf1}_{\rm triple\ nonzero}/3+(p-1){\bf1}_0/3\), where \(K\) is the discriminant sign; the centered triple-root kernel has multiplier \(O(p)\) by the three-intersections hyperplane calculation. One can therefore center by a constant \(1/3+O(1/p)\) and keep operator norm \(O(p^2)\), uniformly in the genuine integer \(s\). The differing dual pairing for the finite-field sign has no effect on that norm. Using \(\min(T,z^2)\le\sqrt T\,z\) on the \(K_{pq}^2\) term and then the first-moment bound just obtained, adding the equal-prime sieve diagonal, costs at most
\[
        L\{n^4P^4+n^3\sqrt{T/P}+T/P\}.
\]
For the square branch use the nonnegative squared mean of the two-symbol gauges; for the reducible branch use the squared centered irreducible-type mean as above. An affine leading-coefficient drop cannot create an irreducible binary cubic. Choose \(P=(T/n^2)^{1/9}\), in the admissible range since \(n^4\ll T\ll Ln^6\); this proves the claim.

### A field may be chosen separately by each actual four-root shore

The same absolute \(L n^{28/9}T^{4/9}\) bound also excludes any **prescribed cubic field per actual source quartet**. Let each \(X\) choose its own separable irreducible cubic polynomial over \(\mathbb Q\) with an integral model of polynomial height; the choice may use its true scalar level as well. Count proper words for which \(d_{XY}\) defines a cubic field *isomorphic* to this prediction. For each prime use the comparison test
\[
  \sum_{\tau\in\{(111),(12),(3)\}}
      {\bf1}_{\,\text{predicted type at }p=\tau}(X)\,
      ({\bf1}_{\,\text{actual type at }p=\tau}-\mu_{\tau,p}),
\]
where the three centering constants are their nominal fractions plus \(O(1/p)\), as in the graph-kernel proof. The coefficient is a true source-only mask. On a matching word the test is bounded below by \(1/2-o(1)\) on average over the bank: at primes not dividing the leading coefficients or discriminants of either model, the splitting type is intrinsic to the same étale cubic algebra (the power-basis order is maximal locally at a prime not dividing its discriminant). Only \(O(1)\) of these polynomial-size primes are exceptional per record. Square the average as before; after expansion each two-prime term is one of at most nine centered tensor kernels with bounded separated gauges. The preceding **untrimmed** sieve gives the stated bound. It applies equally to a target-quartet prediction. A library of \(J\) such prescriptions costs \(J\); no common field or global list of all cubic fields is assumed.

More generally the argument excludes any one prime-by-prime type forecast which agrees on a fraction uniformly exceeding its nominal chance on every counted word, provided its type indicators have bounded decompositions into products of two separate shore masks at each prime. Knowing an unrestricted joint invariant of \(X,Y\), or picking the winner after seeing the word on both shores, is outside this statement.

**Independent implementation checks.** The [actual paired-prime run](https://github.com/Su-long-ai/math/actions/runs/48819438103) includes distinct primes with genuinely different raw matching permutations, original proper mixed signs and a true integer singular cubic difference. The [complete finite-field transform and actual fixed-score-frame run](https://github.com/Su-long-ai/math/actions/runs/48820522811) checks both pure and nonpure input: at \(p=5,7\) the unnormalized sign norms are \(25,49\) and the centered singular norms \(20,42\), respectively; the finite-site cross inner products attain precisely their permitted \(1/p\). These are regressions of identities and real records, not numerical evidence for an asymptotic exponent.

## A complete graph of genuine quartet differences can have independent \(S_3\) fields

The separate-gauge bound also applies when the gauges are manufactured by other **actual** quartets on the same score, not just by preselected external polynomials. The following gives joint arithmetic independence on real data. Sample the common original score \(s\) with probability \(r(s)^2/T\). Independently and uniformly select \(v\) genuine ordered quartets at that same \(s\), and let \(E\) be any fixed simple graph on these vertices, with \(m\) edges. If \(T\ge n^{5+\delta}\), \(\delta>3/5\), one can take
\[
              m \le \big((5\delta-3)/9-\epsilon\big)\log_2 n,\qquad v=O(\log n).
\]
With probability \(1-o(1)\) the raw roots of all the selected quartets are mutually distinct, and the edge cubics \(P_{X_i}-P_{X_j}\) have **joint splitting-field Galois group \(S_3^m\) over \(\mathbb Q\)**. One may in particular take a complete graph on order \(\sqrt{\log n}\) independent true quartets sharing the same scalar score. This probability uses the original octet-weighted score distribution, not a count assigning weight \(r(s)^v\) to each score. No impossibility of this structure has been proved.

Here is why the exponentially many square-class relations remain payable in this window. For any nonempty subset of edges, fix one of those edges \(ij\). In the two-prime mean square for the product of all its discriminant symbols, condition on every actual quartet other than \(X_i,X_j\). The factors on all other edges incident to \(i\) or to \(j\) are now **separate bounded gauges** on those two true vertices. Factors on disjoint edges are constants. There is no second edge between the same two vertices. Thus for each genuine \(s\) the remaining signed sum is bounded by \(O((pq)^2Z_{s,pq})\), or by its trivial \(r(s)^2\) bound, regardless of the fixed values of the other quartets. After undoing the conditional sampling at \(s\) and weighting by \(r(s)^2/T\), the untrimmed two-prime sieve above gives an error probability \(L n^{28/9}T^{-5/9}\), uniformly in the chosen subset. A product of \(m\) nonzero actual discriminants has at most \(O(m)\) primes in the polynomial-size bank dividing it, since the factors have polynomial height. Hence if that product is a rational square then its squared mean is \(1-o(1)\), uniformly for these \(m\). Summing over \(2^m-1\) subsets gives \(o(1)\) by the stated margin. Each individual edge's reducibility probability is at most the same bound; zero discriminants of binary cubics in characteristic zero belong to the reducible/zero branch. Ordinary improper or overlapping raw heads in any pair of sampled quartets cost \(O(v^2 L n^5/T)=o(1)\) by the true two-vertex marginal.

Finally, irreducible cubics whose discriminant square classes in \(\mathbb Q^*/\mathbb Q^{*2}\) are linearly independent have linearly disjoint normal \(S_3\) splitting fields. Inductively the quadratic subfields of the preceding product extension are given by products of its independent sign characters. Any nontrivial Galois intersection with the next normal \(S_3\) extension would contain its unique quadratic subfield (the only proper nontrivial normal quotient is of order two), contrary to this independence. This establishes the claimed full product, not merely pairwise nonisomorphism.