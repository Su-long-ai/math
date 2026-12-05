# Two-sided hereditary concentration and the weighted optimum's actual covariance law

This note records an excess-sensitive global constraint, rather than another local decoder. It uses only positivity, Hölder and optimization. It does not assert a closed scalar eighth-moment proof.

## 1. Lower moment for every subset of a hereditary maximizing set

Work with the original indicator extremizer A, n=|A|, T=E8(A)=K n^(5+kappa) and E8(C)<=K |C|^(5+kappa) for every C subset A, as in [hereditary-scalar-gcd-pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md). For B subset A, b=|B|, nonnegative Fourier coefficients and the actual union of the eight slot events give
    T-E8(A\B) <= 8 E8(B)^(1/8) T^(7/8).
Indeed bound the octuple count with a specified slot in B by the integral of the corresponding one S_B or conjugate(S_B) and seven unrestricted factors, then apply Holder; no independence of the eight slots is assumed.

Maximality also gives
    T-E8(A\B) >= T[1-(1-b/n)^(5+kappa)] >= T b/n.
Thus for **every** B, not just those selected from a positive stock,
    E8(B) >= T ([1-(1-b/n)^(5+kappa)]/8)^8
          >= 8^(-8) T (b/n)^8.                         (1)
In particular the original energy marginal of any root set B has mass at least b/(8n): by symmetry of the eight roles, the union count is at most eight times the one-slot marginal count. This is a lower mass statement; the hereditary upper supplies the complementary
    Pr(original root slot in B) <= (E8(B)/T)^(1/8)
                               <= (b/n)^((5+kappa)/8).
Both hold on the actual unweighted energy law, not on an independently chosen uniform row law.

### Uniform large-cell exclusion and covers

If a genuine residue cell or compressed CRT row union B has a coefficient-uniform estimate E8(B)<=L D b^5, combine with (1) to obtain
    b/n <= L (D n^5/T)^(1/3).
Hence on T>=n^(5+delta) any effective score cell with precision Q>=M/n^eta has
    b <= L n^(1-(delta-eta)/3)
for eta<delta, by the actual ternary divisor argument of [one-endpoint-effective-conductor-global-cut](original-one-endpoint-effective-conductor-global-cut.md). This cap is uniform over all actual cells and all moduli of polynomial height, not just the average over a prime bank. It does not improve the small-cell cutoff to a fully uniform density n/p.

Likewise a raw affine cell of index span D with E8(B)<=L(1+D)b^4 satisfies
    b <= L n^((3-delta)/4) (1+D)^(1/4).
More generally let B be covered by J actual subsets C_i whose every subset obeys E8(C')<=L D |C'|^5. Partition B by first covering index and use Minkowski and Holder:
    E8(B)^(1/8) <= L D^(1/8) sum_i |B_i|^(5/8)
                 <= L D^(1/8) J^(3/8) b^(5/8).
Therefore
    b/n <= L (D J^3 n^5/T)^(1/3).
For a subcritical D J^3<=n^(delta-c), an actual global cover of these cells can contain only a power-small fraction of A; its entire one-slot original energy marginal is power-small as well by the upper bound just proved. This is a legitimate structural restriction on a hereditary counterexample, not an assumption of small doubling for the original A.

## 2. An alternative weighted optimizer (not a substitution into existing reciprocal-row estimates)

Fix q=8/(5+kappa), so 1<q<2 for the small fixed kappa of interest. On the same finite ambient root set A, consider
    F(w)=E8(w)/(sum_x w_x^q)^(8/q), w_x>=0,
where E8(w) is the genuine eight-root scalar collision count weighted by the product of the eight root weights. On the compact normalized simplex sum w^q=1 take a maximizer w. The maximum is at least the original indicator ratio K. Its support may be smaller than A and its weights need not be comparable. Denote this maximum by K_w, the root probability by mu(x)=w_x^q, and the actual weighted octuple probability by
    pi(x_1,...,x_8)=product_i w_(x_i)/K_w
on precisely the original signed scalar equality (zero elsewhere). There is no old-prime or level resampling.

For arbitrary nonnegative functions g_i on the root support, the mixed scalar integral and Holder give the exact inequality
    E_pi product_i g_i(X_i)
       <= product_i (E_mu g_i^q)^(1/q).                 (2)
Indeed the mixed integral of four S_(wg_i) and four conjugates is the nonnegative weighted count. Its absolute value is bounded by product_i E8(wg_i)^(1/8), and maximality bounds each by K_w^(1/8) ||wg_i||_q. This argument is valid for independently chosen functions on each of the eight slots. At g_i=1 equality holds.

Differentiate (2) with g_i=exp(s u_i) for arbitrary bounded real u_i. Since s may have either sign, the first derivatives agree and the second derivative at zero gives
    each X_i has marginal mu,
    Var_pi(sum_i u_i(X_i)) <= q sum_i Var_mu(u_i).      (3)
This is a simultaneous covariance constraint on the actual eight-slot distribution, not just a bound on a common tilt.

There is also the following exact entropy formulation for any distribution pi' absolutely continuous with respect to pi:
    sum_i KL(pi'_i || mu) <= q KL(pi' || pi).          (4)
To prove it take logs of (2) with g_i=exp(u_i/q), and use the variational formula for relative entropy. More explicitly, log E_pi exp((sum_i u_i)/q)<= (1/q)sum_i log E_mu exp(u_i); insert this in the variational lower bound for KL(pi'||pi) and optimize each u_i separately. By averaging (4), any auxiliary label Z sampled from the original octuple, with arbitrary extra randomization, satisfies
    sum_i I(Z;X_i) <= q I(Z;X_1,...,X_8).
This compares the genuine marginal information in the original slots with the total label information; it does not say that a joint two-root code has small entropy merely because each marginal is weak.

## 3. A genuine cross-shore mixing operator with a fixed spectral gap

In this weighted alternative, let L be the common exact four-score sum and nu its actual law under pi. Given L, the two physical four-root sides are independent and identically distributed, with the product weights conditioned on their exact sum. This is the actual factorization of the weighted scalar count, not independent sampling of an auxiliary prime.

For centered u in L2(mu) define R u(L)=E_pi[u(X_1)|L]. By within-side symmetry the same R describes each of the eight slots. Applying (3) with every u_i=u and using conditional variance gives
    Var_pi(sum_i u(X_i))
        =2 E_nu Var(sum_(i=1)^4 u(X_i)|L)+64 ||Ru||_L2(nu)^2
        >=64 ||Ru||_2^2.
Since the right side of (3) is 8q||u||_2^2, we obtain
    ||R||_(centered L2(mu)->L2(nu)) <= sqrt(q/8).       (5)
The true cross-shore conditional transition on individual roots is R^*R (on full spaces with the constants retained). In particular it is positive semidefinite, stationary for mu, and has norm <=q/8<1/4 on the centered space. For every two real root functions u,v,
    |Cov_pi(u(X_1),v(X_5))| <= (q/8) sqrt(Var_mu(u) Var_mu(v)).
Thus for every actual root partition B, the cross-shore probability of X_1 in B, X_5 outside B is at least
    (1-q/8) mu(B)(1-mu(B)).
This is a fixed spectral expansion property of the actual maximizing scalar law. It is not an asymptotic power-saving dispersion assertion.

For completeness the covariance block constraints also preserve the same-side correlations. On centered L2(mu), let C be the same-side conditional transition and D=R^*R the cross-side transition. They are self-adjoint by the true symmetries. The 8-slot covariance operator in (3) has the three invariant types
    I-C,
    I+3C+4D,
    I+3C-4D,
corresponding to within-side zero-sum coefficients, the common two-side direction, and the difference of the two sides. Each lies between 0 and qI as a quadratic form, and D>=0. In particular C>=-(q-1)I and C<=(q-1)/3 I. For the centered actual score f, the last operator annihilates f by the scalar equality, so
    Var_nu(L) = 16 ||Rf||^2 <= 2q Var_mu(f).
The last formula is a variance comparison, not a sharp count of score sums.

## 4. Scope and live interface

Sections 1 and its cover consequences hold immediately for the original hereditary indicator stock. Sections 2--3 instead use a genuinely new weighted global optimizer. These two stocks must NOT be identified. In particular the exact reciprocal-row weights, root-isolation probabilities and outer normalizations of the existing B09/CRT proofs were established on specific original indicator or dyadic products; to use (2)--(5) there, one must either reprove the needed arithmetic supply in the actual weighted law, or derive a suitable stable approximate optimizer statement on the existing stock. Dyadic extraction alone does not preserve the fixed spectral gap.

The natural successor is to combine (2) or (4) with an excess-sensitive arithmetic separator that carries sufficiently much **individual-slot** information on the true weighted octuple, or to combine (5) with an actual prime-incidence decomposition whose blocks force a violation of this expansion. Neither such separator nor that decomposition is yet supplied. A local decoder of the whole opposite row is not enough. The main scalar theorem remains OPEN.
