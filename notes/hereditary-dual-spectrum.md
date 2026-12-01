# What an excess-carrying hereditary level rules out

Let a root set B, n=|B|, maximize K=E(B)/n^(5+kappa) within the original input as in the hereditary paired-divisor argument. Put s=5+kappa, with 0<kappa<1, and suppose E={V<=|F_B|<2V} has measure mu and satisfies mu V^8>=K n^s/L for a harmless L (e.g. a constant times log M after taking dyadic levels). Write g=1_E F_B/|F_B|, and use the Fourier convention z_x=integral exp(2pi i alpha P(x)) overline{g(alpha)} d alpha.

For any C subset B,

    sum_{x in C}|z_x| << K^(1/8) |C|^(s/8) mu^(7/8)
                        << L^(1/8) V mu (|C|/n)^(s/8).              (1)

Partition into four closed quadrants, assigning boundaries once; within a quadrant the sum of moduli is at most sqrt(2) times the absolute value of the sum. For each quadrant H use Holder on integral F_H overline g and the hereditary bound E(H)<=K |H|^s. Sum the four bounds. This does not assume an unproved inherited estimate for arbitrary complex Fourier weights.

Write the |z_x| in decreasing order. Bound (1) gives z_j^* << L^(1/8)(V mu/n)(j/n)^(s/8-1). Because s/8>1/2, for each C subset B, summing the square majorant over j<=|C| gives

    sum_{x in C} |z_x|^2 << L^(1/4) (V mu)^2/n (|C|/n)^((s-4)/4).    (2)

The full sum is >=(V mu)^2/n by Cauchy since sum_x z_x=integral_E |F_B|>=V mu. Thus the *signed* true-root TT* form is within a polylog of its Cauchy lower scale, and a subset of size n^(1-sigma) contributes only a polynomially small fraction. Moreover the root set on which Re(z_x)>=V mu/(2n) has size >>n/L^(1/s), by (1) and the preceding identity. This rules out a positive high level supported chiefly on n^(1-sigma) coherent roots; it is precisely the feature missing from the TT* counterfamily. It does not control the transform coefficients on ambient roots outside B.

For a second, explicitly modular consequence, partition B into cells H by P(x) mod q, for any integer q. For every beta,

    (1/q)sum_{a(q)} |F_B(alpha+beta+a/q)|^2 = sum_H |F_H(alpha+beta)|^2.

Use 1_E(theta)<=|F_B(theta)|^2/V^2, integrate over alpha in E, then apply Holder and E(H)<=K |H|^s to each H. This yields

    sup_beta (1/q) sum_{a(q)} |E intersect (E+beta+a/q)| / mu
       << L^(1/4) sum_H (|H|/n)^(s/4)
       <= L^(1/4) (max_H |H|/n)^((s-4)/4).                           (3)

In particular a leading hereditary level cannot have order-one average overlap with *every* copy of itself under denominator-q translations if no q-score cell has mass n^(1-o(1)). This applies also to thickened/shifted grids by the supremum in beta. If the scores are injective, there are at most M^eps n^(2sigma) exceptional q having a score cell >n^(1-sigma), by the divisor attachment to the actual score differences. Neither (2) nor (3) forces near-uniform random overlap ~mu; the polynomial saving in (3) can be far weaker. A wide family of rare, partially occupied lifts or cancellation across unrelated offsets is still untreated.

## The dual level itself has high additive energy near sixth-scale saturation

Write h=1_E*1_{-E}. The signed Cauchy lower (V mu)^2/n on the actual-root TT* form implies (V mu)^2/n <= integral |F_B| h. The divisor fourth-moment estimate and interpolation give

    integral |F_B| h <= M^eps n^(1/2) ||h||_{4/3}
                       <= M^eps n^(1/2) mu ||h||_2^(1/2).
    ||h||_2^2 / mu^3 >= M^(-eps) mu V^8/n^6.

Thus for a leading near-sixth-scale level the actual frequency set has near-maximal additive energy. This statement does not require a prior small-doubling set of chord values. On a finite torus it gives a corresponding small-doubling subset by Balog–Szemerédi–Gowers; on the real torus an explicit discretization or a measurable-group version is needed before invoking that combinatorial theorem. At fifth-scale excess the ratio may still be only n^(-1+delta), so the near-maximal conclusion has narrower scope.
