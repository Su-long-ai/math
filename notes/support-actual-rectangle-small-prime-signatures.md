# Mixing on the original two three-root families: shared small-prime tests of the actual score ratio

**New all-density inverse, on the eight original slots.** Fix a putative scalar counterexample of size `T=n^(5+delta+o(1))`, `M<=n^C`, in the [original positively extracted weighted two-colour rectangle](support-weighted-two-colour-trace.md). The original marked large p divides a-b!=0, the original switched q divides a-c!=0, where the four actual chord scores satisfy a-b=c-d. Neither original prime is relabelled. For any fixed xi>0 and
```
        k+R <= (delta/2-xi) log_2 n
```
with k,R nonnegative integers and k>=1, one can choose k common **additional test primes**, of size `X=n^(delta/2+o(1))`, so the k signs of the literal score ratio b/a are jointly near-uniform on almost all of the original weighted mass in the reslicing below. No extra off-record root is tested. More strongly each prime's Legendre sign may be multiplied by a prescribed sign-valued forecast whose bit matrix on the two true three-root families has F2-rank at most R. Forecasts can vary with test prime and public cell. This robustness is for a family specified before choosing the k-probe sample; the chosen primes need not work simultaneously for all postselection predictions.

Precisely, one such prime list makes all but an n^-c fraction (by original weighted mass) of the resliced cells have total-variation distance at most n^-c from uniform on the 2^k signatures, for a c>0 depending on the fixed margins. The law in each such cell uses its ACTUAL weights, not a Cartesian replacement. Samples for which some test is ramified/zero can be discarded at the same cost. The original p is a deliberate exception: b/a=1 mod p wherever a is a unit. This theorem cannot be applied to that divisor-selected prime. It requires neither native-arc conditions nor spectral amplitude beyond the stated two-colour supplier. An arbitrary independent test bank of the same polynomial cardinality/scale can be used.

### 1. Exact original front and back, and a loss that can actually be paid

Use depressed cubic f on the standard fixed monotone injective tail. Write the ordered true roots as
```
 a=f(x1)-f(x2),    c=f(c1)-f(c2),
 b=f(z)-f(y),     d=f(v)-f(w).
```
A cell fixes the literal c1,c2 and `S=f(x1)-f(x2)+f(y)`, so `L=S-c` is fixed. The actual two triples in the original record are
```
 U=(x1,x2,y): f(x1)-f(x2)+f(y)=S,
 V=(z,v,w):   f(z)-f(v)+f(w)=L.
```
In particular `a=S-f(y), b=f(z)-f(y), d=f(z)-L`; and `t=S-f(z), u=L-f(y)`. Native and switched divisibility can involve both shores but the number of formal labels per qualifying physical pair is bounded, since the *two actual* t,u are nonzero integers of polynomial height. Restrict each shore to nonzero own literal chord a,d. Denote the two ambient counts by F,G. A fixed y or z has <=M^o(1) true choices of the other two roots by the nonzero binary score divisor bound. Denote the positive weight of cell by W, using the four ORIGINAL reciprocal pads and external n^-4. A single physical pair, summed over its possible original marks, has weight at most O(W0), `W0=P²Q²/n^12`.

Even if frozen/generic/retained conditions are not Cartesian, their full true ambient product is: summing F G over the cells counts actual scalar equalities, hence is at most T. Also sum F and sum G are each at most n^5: a literal pair c1,c2 and one triple determine the remaining scalar cell. Thus the cells with F or G<n^(delta-h) cost at most W0 n^(5+delta-h+o(1)), and cells with W<W0 F G n^-h cost <=W0 T n^-h. The original lower is W0 T n^-o(1). Both omissions are power-negligible for any sufficiently small fixed h>0. In each remaining cell the law of the actual selected weighted physical pair (with labels marginalized only for the new probe statistic) is bounded pointwise by O(n^h) times the uniform law on its full TRUE product. This does not assert its independence, and only transfers rare events, not arbitrary signed cancellation. Quantities defined from the individual original marks may be retained in additional prepartitions if their cost has been accounted for; no dependence of a single-shore forecast on private information from the opposite shore is permitted.

### 2. Two fresh primes test the true in-record cross difference

Take a disjoint testing bank of K=X n^o(1) odd primes in a fixed width interval at X=n^(delta/2). For distinct tests l,l', put m=ll'. Over all ordered distinct pairs of bank primes a true unequal integer score difference on either shore is divisible by only O(1) of these products (polynomial height, prime sizes). For F_m(r)=# true fronts with f(y)=r mod m, and similarly G_m for f(z),
```
     E_m sum_r F_m(r)^2 <= M^o(1) F + O(F²/K²),
     E_m sum_r G_m(r)^2 <= M^o(1) G + O(G²/K²).
```
The first term accounts for the literal repeated endpoints across different triples; it is not a distinctness claim modulo either prime.

For one test the sign is chi_l((f(z)-f(y))/(S-f(y))) when defined. The reciprocal factor is an arbitrary one-sided sign at the y shore. More generally take any one-sided sign weights on each triple, and any additional forecast `(-1)^(A_l(U)·B_l(V))`, where the dot product is over R bits. Such a representation is exactly a bit matrix of F2-rank at most R. A forecast depending on public S,L,c1,c2 and the full bank is allowed, as long as it is fixed before the final test list is chosen. Different signed factors need not agree across l. Temporarily put 0 at ramified or zero entries, as for ordinary Jacobi characters. Write `b_m` for the expectation on the full product of the product of the two signed tests. The matrix chi_m(s-r) on all residues is the tensor product under CRT of two Paley matrices, each with squared operator norm l or l' from its exact quadratic correlation. Therefore its norm is sqrt(m), including zeros. Split fronts by the two forecast bit codes, at most 2^(2R) classes; on a fixed class both right-hand forecasts are one-sided. Apply the same norm to the signed residue histograms, whose absolute values are at most their true positive counts, and sum over classes by Cauchy. Since the partition splits a nonnegative histogram, the sum of their squared norms is at most the unpartitioned squared norm. Consequently
```
 |b_m| <= 2^R sqrt(m) ||F_m||2 ||G_m||2 / (FG).
```
Averaging over m and using the two genuine histograms gives
```
 E_m |b_m| <= 2^R n^o(1) X sqrt((1/F+1/K²)(1/G+1/K²))
            <= 2^R n^(-delta/2+h+o(1)).
```
One need not assume that pair-residue collisions are small *simultaneously* in every modulus or uniformly in every first-prime label.

### 3. Random probes, two genuine copies, then return to the original weights

For a physical pair D denote its signed test by s_l(D). For two independent full-product pairs let rho=K^-1 sum_l s_l(D)s_l(D'). Independence here is only a device to upper-bound the nonnegative second moment on the ambient product squared. Expansion gives
```
 E rho² = K^-2 sum_(l,l') (E_D s_l(D)s_l'(D))²
        <= 1/K + E_(l!=l') |b_(ll')| .
```
The original retained law has no zero b or a. Each such D has zeros at O(1) large test primes; change those responses to +1 for sampling. This changes rho by O(1/K) pointwise ON THE RETAINED SET. Potential identically zero cross differences in the relaxed full product were handled as zeros in the spectral bound; one does not assign them nonzero characters in that expansion. Domination from §1 for two independent retained draws now gives
```
     E_ret rho_filled² <= 2^R n^(-delta/2+3h+o(1)).
```
Draw k testing primes independently and uniformly from the full bank, the SAME test list for every cell. For two retained draws their corrected-signature agreement probability is exactly ((1+rho_filled)/2)^k. Split at |rho_filled|<=n^-h, and use Markov on its complement. If pi is the empirical law of the k-bit vector in this cell UNDER ITS ORIGINAL POSITIVE WEIGHTS, then
```
 E_probes [ 2^k sum_sigma pi(sigma)^2 - 1 ]
    <= O(k n^-h) + 2^(k+R) n^(-delta/2+5h+o(1)) = O(n^-c).
```
Take, for example, 12h<xi. The LHS is nonnegative. Cauchy bounds total variation by half the square root of this chi-square distance. Repeated test primes have probability O(k²/K), and for each retained physical atom the probability of any zero test is O(k/K); remove actual ramified occurrences in total variation after, not by magnifying them by 2^k. Average these bounds using the true W across all good cells and use Markov. This yields one common list with the assertion and preserves the original-weight interpretation across cells. In particular a list of N=o(2^k) predicted signature words in a cell captures at most N/2^k+O(n^-c) of its original weighted mass (the menu may now depend on its cell and on the chosen test list, not on the unseen entire physical pair). 

### Boundary and next cost

This is a direct replacement of the [extra-root probe](support-native-fan-common-paley-bits.md) in one sense only: tests now concern the score ratio of the **actual two original chords** with endpoints on the two variable triple shores, not an extra 'test root' appended to an eight-root equation. It makes no interchange of the new primes with p,q. Low-rank local forecasts do not compress its signatures on the excessive source. To finish one still needs an independent reason that the actual signed covariance, an eliminated class family, or an original divisor-lift constraint forces such compression on these fresh primes (or a different unconditional upper). The open global target does not follow from this inverse on its own.

[Regression at a real two-triple cell](../experiments/support_actual_rectangle_small_prime_signatures.js) checks nonfactorized original weights, exact original p/q divisibility and whole-eight roots, and the Gram/collision identity under a rank-one in-record predictor.