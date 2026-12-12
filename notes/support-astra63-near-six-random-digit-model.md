# A true noncubic near-six model with near-unit width and the ordinary quotient Gram

**Model obstruction, not a cubic counterexample.** This extends the [binary digit obstruction](https://github.com/Su-long-ai/math/blob/eb56504e/notes/original-digital-cube-convex-occupancy-obstruction.md) to a growing alphabet reaching sixth scale, and adds true angular and denominator checks. It does **not** meet the newer cubic occupancy bound for all ranks \(o(\log n)\): its own box gives an explicit violation, described below.

For every fixed upper exponent \(C_1>0\) on the bank's denominators, there are integer score sets \(S\) of unbounded size \(n\) and polynomial height (with a fixed exponent depending on \(C_1\)) with the following joint properties:

* \(T_4(S)=(2+o(1))n^2,\quad T_8(S)=n^{6-o(1)}\), with genuine integer equalities; every fixed \(kS-\ell S\) has size at most \(n^{2+o(1)}\).
* The actual scalar high band at the \(n^{1-o(1)}\) scale has measure \(n^{-2+o(1)}\) and carries \(n^{6-o(1)}\) true eighth weight. Nevertheless for every sufficiently small **fixed** \(u>0\), \(|\{|F|\ge(1-u)n\}|\le n^{-3+o(1)}\). The latter bound also holds with arbitrary fixed weights \(|w_s|\le1\).
* The ordinary-prime quotient Gram on all nonzero true score differences with prime labels \(q\le n^{C_1}\), even retaining all \(q\mid(s-s')\), is \(n^{2+o(1)}\). This is stronger than asking for such an upper on any selected positive-weight subbank of these score differences. There are no assigned raw roots.
* The preceding \(Q\)-adic convex occupancy test is stronger than cubic at ranks \(R=o(\log n/\log\log n)\), for arbitrary convex shape and nonproper integer readings; its constants here are independent of \(R\). This is strictly a statement about these older ranks.

## 1. Genuine embedding, thinning and count

Let \(r\to\infty,\ L=r\), and use a prime \(Q\asymp L^4\). Put \(B_0=L^r\), \(n_0=\sqrt{B_0}\), and let
\[
  t_i=Q^i+Q^r U_i,\qquad 0\le i<r,\qquad
  B=\{\textstyle\sum_i a_i t_i:\ 0\le a_i<L\}.
\]
The independent integers \(U_i\) are uniform on \([W,2W]\), with \(W=\lceil n_0^{20+4C_1}\rceil\). These are true positive integer strides. The \(Q\)-adic prefix survives exactly modulo \(Q^r\). Reading each digit successively shows that the map from digit words to \(B\) is injective, and all bounded-fold integer equalities are coordinatewise, since \(O(L)<Q\) and one can inspect the first nonzero digit difference. Thus \(|B|=B_0\), the height is polynomial in \(n_0\), and \(|kB-\ell B|\le ((k+\ell)L)^r=B_0 n_0^{o(1)}\) for all fixed positive folds.

Fix one choice of strides enjoying the following two further properties, possible by a union bound. For every nonzero integer vector \(c\) among the specified choices below, \(\sum_i c_i t_i\ne0\). In fact conditional on every \(U_i\) except one with \(c_i\ne0\), at most one value of the remaining \(U_i\) gives zero. Include:
1. all \(c\) with \(\max |c_i|\le 20 L\sqrt r\), a total \(n_0^{3+o(1)}\);
2. all nonzero \(q'v-qv'\) with \(q,q'\) primes \(\le 2n_0^{C_1}\), \(|v_i|,|v_i'|<L\), at most \(n_0^{4+2C_1+o(1)}\) choices.

Now thin **whole physical labels** of \(B\) by independent Bernoulli probability \(\rho=B_0^{-1/2}\). With probability \(1-o(1)\), \(n=(1+o(1))n_0\). The true deterministic fourth moment of \(B\) is \(((2L^3+L)/3)^r\), by counting the equal two-sums per digit. The expectation of surviving nonpermutation \(2+2\) relations on four distinct labels is at most \(\rho^4((2L^3+L)/3)^r=o(n_0^2)\). Among three distinct labels there are at most \(O(B_0^2)\) such original relations (the repeated label and one opposite label determine the remaining one exactly), giving expectation \(O(\rho^3 B_0^2)=O(n_0)\). There are none on one or two distinct labels. Markov gives the asserted fourth count, with the exact \(2n^2-n\) permutation contribution. Cauchy in the true \(4S\) gives
\[
       T_8(S)\ge n^8/|4S|\ge n^{6-o(1)},\qquad
       T_8(S)\le n^4T_4(S)\le(2+o(1))n^6.
\]

Two additional simultaneous thinning properties will be used. First, uniformly in real \(\theta\),
\[
        |F_S(\theta)-\rho F_B(\theta)|\ll \sqrt{n_0}\log n_0 .         \tag{1}
\]
At a fixed \(\theta\) this is Bernstein for the real and imaginary independent bounded centered sums, with total variance \(\le n_0\) and failure probability \(\exp(-c\log^2 n_0)\) at a sufficiently large constant cutoff. Take a polynomial mesh fine enough that the deterministic derivative bound \(2\pi\sum_{b\in B}|b|\) fills the gaps, then use a union bound. Second, for every nonzero physical score difference \(d\), its number \(R(d)\) of oriented representations in \(S-S\) is \(O(\log n)\). For a positive fixed \(d\), the graph of edges \(\{x,x+d\}\) in \(B\) is a disjoint union of paths, decomposable into two matchings. On each matching, the edge-retention variables are independent of mean \(\rho^2\) and total expectation at most one. Chernoff and a union bound over polynomially many positive differences give the assertion; use symmetry for negative differences.

## 2. Narrow true near-unit spectrum, with wide subpower-deficit bands

For the full \(B\),
\[
       \frac{|F_B(\theta)|}{B_0}=
       \prod_{i<r}|D_L(t_i\theta)|,\qquad
       D_L(z)=L^{-1}\sum_{a=0}^{L-1} e(a z).
\]
If this product is at least \(1-u\) for sufficiently small fixed \(u>0\), each factor is at least \(0.9\). The sine formula then gives \(\|t_i\theta\|_{\mathbb T}\ll L^{-1}\), and
\(1-|D_L(t_i\theta)|^2\gg L^2\|t_i\theta\|_{\mathbb T}^2\): expand the square and retain the pairs with difference between \(L/4\) and \(L/2\), using \(1-\cos(2\pi x)\gg x^2\) on \([-1/3,1/3]\). Summing deficits and comparing with minus the logarithm of the product gives
\[
                      \sum_{i<r} L^2\|t_i\theta\|_{\mathbb T}^2=O(u).
\]
In the **independent coordinate space** \(\mathbb T^r\) this region is covered by \(C^r\) cubes of width \(O(1/(L\sqrt r))\): use the grid of that mesh and count integer cubes meeting the Euclidean ball of radius \(O(\sqrt r)\) in grid units, by volume. We estimate their **physical one-angle pullbacks**, not their coordinate volumes by assertion.

For each one-coordinate interval of that width, a suitably shifted and rescaled Fejér kernel \(C K^{-1}F_K\), \(K\asymp L\sqrt r\) with a small fixed implied frequency constant, is nonnegative, is at least one on the interval, and has constant coefficient \(O((L\sqrt r)^{-1})\). The no-short-dependence property of the chosen true strides makes
\(\int_{\mathbb T}\prod_i P_i(t_i\theta)\,d\theta=\prod_i\widehat P_i(0)\)
for those polynomials. This follows by expanding the finite Fourier products; the only zero physical frequency is the coefficient vector zero. The physical pullback measure is therefore \(\ll (C/(L\sqrt r))^r=n_0^{-3+o(1)}\) after summing the \(C^r\) cubes, because \(L=r\). By (1) this proves the same bound on the fixed near-unit spectrum of the actual thinned set \(S\), with a slightly larger fixed deficit used for the full \(B\).

For any fixed complex weights \(|w_s|\le1\), two near-unit angles \(\theta,\theta_0\) each have
\(\frac1n\sum_s |w_s e(s\theta)-\omega_\theta|^2\le 2u\)
for an appropriate unit \(\omega_\theta\). The squared triangle inequality applied after multiplication by \(e(s(\theta-\theta_0))\) shows
\(|F_S(\theta-\theta_0)|\ge (1-4u)n\). If the weighted near-unit set is nonempty, translate it by any one of its actual angles. It lies inside the already bounded ordinary near-unit set at deficit \(4u\). This is an absolute width bound, not a claim that the weight vectors or selected directions are independent.

On the other hand define \(E=\{|F_S|\ge n e^{-2r}\}\). Outside \(E\) the true eighth weight is at most
\(n^4e^{-8r}T_4(S)\ll n^6e^{-8r}\), negligible compared with the explicit lower \(n^8/|4B|\gg n^6 4^{-r}\). Thus its eighth weight is \(n^{6-o(1)}\); using \(|F_S|\le n\) gives \(|E|\ge n^{-2-o(1)}\). The fourth moment gives \(|E|\ll n^{-2}e^{8r}\). Hence \(E\) has width \(n^{-2+o(1)}\) at the genuine \(n^{1-o(1)}\) amplitude scale despite the much smaller fixed near-unit width.

## 3. Arithmetic upper guards met, and the strong occupancy guard not met

For the first-power quotient Gram, keep every tag \((d,q)\), \(d\in S-S\setminus\{0\}\) a true score difference, \(q\le n^{C_1}\) prime dividing \(d\), with physical weight \(R(d)\), and write \(z=d/q\). If two tags give the same \(z\), their natural difference coefficient vectors \(v,v'\) satisfy \(q'v=qv'\) by the random-stride no-dependence property. For distinct primes \(q,q'\) this is impossible if either exceeds \(L\), since that prime would divide every coordinate of one of the nonzero vectors of absolute coordinates \(<L\). Thus each nonzero \(z\) receives at most \(O(L)\) tags, and its total weight is \(n^{o(1)}\). The total of all tagged weights is \(n^{2+o(1)}\), since the true differences of polynomial height have \(O(\log n)\) possible distinct prime marks and the unmarked weight sum is at most \(n^2\). The second moment of quotient weights is consequently \(n^{2+o(1)}\). This is an upper on a physically honest score ledger, not a native cubic lower, and it also bounds all its pruned or weight-decreased subledgers.

For the earlier convex occupancy, let \(W_0=|\pi(\Gamma\cap C)|\) for any symmetric convex body \(C\) of rank \(R\) with address lattice \(\Gamma\) and linear integer reading \(\pi\) on it. Given actual addressed scores from \(S\) in one translate of this set, count their branching digit levels \(m\) modulo powers of \(Q\). There are at most \(L^m\) leaves. On each branching level \(j\) a genuine address difference \(v_j\in2C\cap\Gamma\) has reading divisible by \(Q^j\) but not \(Q^{j+1}\); this uses the unaltered digits \(t_i\bmod Q^r\), including for the shifted randomized embedding. The \(Q^m\) sums \(\sum a_j v_j,\ 0\le a_j<Q\), have distinct readings, because \(Q\) is prime and the first different coefficient times the leading digit is nonzero modulo \(Q\). These sums are all in \(2Qm C\). Volume packing by translates of \(C/2\), then subtracting one representative in each translate, gives
\[
     \#\{\text{addressed scores}\}\le
           W_0^{\log_Q L}\exp\!\big(O((R+1)\log(Qr))\big).
\]
Since \(\log_Q L\le1/4\), this beats the cube-root bound up to subpowers at \(R=o(\log n/\log\log n)\). However \(B\) itself is the actual rank \(r\) box with \(|B|=n^{2+o(1)}\) and \(r=o(\log n)\); it contains all \(n\) scores of \(S\). It therefore violates the [newer full sublog-rank cubic occupancy theorem](original-all-sublog-rank-and-fixed-near-unit-width.md), which would allow only \(n^{2/3+o(1)}\) on this box. This explicit distinction is why the model bars an inference from fixed near-unit width, ordinary quotient Gram, earlier occupancy and near-six folds alone, but **not** an inference that uses the full-strength cubic geometry.

[Finite checks](../experiments/astra63_near_six_random_digit_model.py) verify the true shifted digit moment identities, retained prefix, nonzero quotient coincidences, and exact constant-term identity for a finite product of Fejér polynomials. They do not establish probability or asymptotic bounds. The unrestricted eighth moment remains open.
