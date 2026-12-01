# Deterministic dispersed digit comb: the actual eighth with bounded carries

Unlike a parameter average, this holds for **each input**, with arbitrary entries removed from the comb and arbitrary weights of modulus <=1. Let P(x)=ax³+bx²+cx+e be fixed, a!=0, and
     
    A ⊂ {dj+u: 1<=j<=J, 1<=u<=H<d},   n=|A|,   M>=dJ+H.

Positive digits can be replaced by a bounded number of sign/zero classes separately, provided the exceptional class is explicitly estimated. For the stated comb put

    Z0=1+H³/d,   Z1=1+J H²/d,   Z2=1+J² H/d.

Then for **every specified** base d and pattern A the scalar eighth is

    E8(P(A)) <<_(P,eps) M^eps n⁴ J Z2 (Z0 Z1)^(2/3).                (1)

For pure cubes one can also use the swapped bound
     
    E8(A³) <<_eps M^eps n⁴ H Z0 (Z1 Z2)^(2/3).                     (2)

For all fixed cubics (2) holds on the good low digits with P'(u)(3au+b)!=0, with the finitely many remaining low-digit classes treated by their ordinary individual progression bounds. The positive high digits j automatically avoid the relevant degeneracy in (1). Neither theorem assumes independent digit choices, random centers, or approximate frequency separation.

At M asymptotic to n² take J,H asymptotic to n^alpha and d asymptotic to n^(2−alpha). For 1/2<=alpha<=17/31 the actual eighth is at most M^eps n⁵ by (1); at alpha=1/2 its upper bound is M^eps n^(9/2), below the fifth scale. Indeed at alpha>=1/2 the excess above exponent 4 on the right of (1) is alpha+(7/3)(4alpha−2), reaching 1 at 17/31. The critical comb has n^(34/31) available sites, so a shape can be genuinely sparse in this bounding box, with no assumption of small ordinary doubling. The admissible class includes patterns with no fixed positive proportion in any physical short window of width n^(3/2), by spreading the occupied sites among separated high digits throughout the macroscopic shell (e.g. take the top half of the allowed j and comparable occupancy per row). This is an actual deterministic multiple-cluster result and not just a statement that most choices of their relative locations work. It is not asserted for a comb with an arbitrary added macroscopic low-digit offset, a fixed arbitrary input with no such representation, or every rank-two progression.

### Integer carries and genuine weighted row constraints

Use indicators to majorize bounded complex weights in positive even-moment counts. For any honest four-against-four solution let Delta denote its signed sum in the eight slots. Direct expansion is
     
    P(dj+u)=P(u)+d jP'(u)+d²j²(3au+b)+d³ a j³.

There are unique integers k0,k1,k2 with
     
    Delta P(u)=d k0,
    Delta jP'(u)=d k1−k0,
    Delta j²(3au+b)=d k2−k1,
    a Delta j³=−k2.                                                (3)

At most O_P(Z_i) k_i individually occur: bound the polynomials on the stated digit box, and absorb the inherited carry from the preceding stage using H<d,J>=1. For an inhomogeneous nonzero target one would have to account for its nonzero base digits; (1) uses actual equality of the two four-sums.

Let b_j be the number of occupied low digits in row j. Fix all eight actual high digits, hence k2. For each row take its true trivariate sum f_j over the occupied u, with phase vector
     
    (P(u), j P'(u), j²(3au+b)).
     
The coefficient map on (u,u²,u³) is an integral matrix with nonzero determinant for j>=1, a!=0. An integer nonsingular map of the 3-torus pushes Haar to Haar (not necessarily injective on the torus); irrelevant constant phases have modulus one. Consequently the **weighted cubic VMVT at its twelfth critical moment** gives ||f_j||_12 << M^eps sqrt(b_j), uniformly in all rows. An explicit primary formulation is [BDG, Theorem 4.1](https://arxiv.org/pdf/1512.01565) or [Wooley, §12](https://arxiv.org/pdf/1708.01220). By Hölder the product of the four positive and four conjugated row sums has L^(3/2) norm at most M^eps times the product of these square roots. Its Fourier coefficients enumerate the three lower constraints in (3). By Hausdorff--Young the l³ norm of the coefficient sequence has the same upper bound. For fixed k2 the O_P(Z0Z1) candidate pairs give distinct target frequencies, by the first two coordinates in (3). Their total contribution is at most
     
    M^eps (Z0 Z1)^(2/3) product_i sqrt(b_{j_i}).

Now sum over actual j with specified Delta j³=−k2/a. The resulting coefficient for weights w_j=sqrt(b_j) is bounded by the zero coefficient of the nonnegative integrand |sum w_j e(alpha j³)|⁸. [Hughes--Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives <<M^eps J n⁴: for each dyadic tier of w_j use the indicator bound J^(1+eps)|tier|⁴ (bounded tier coefficients are majorized in the positive count), then Minkowski and Cauchy over the O(log M) tiers, with sum w_j²=n. Summing the O_P(Z2) possible k2 finishes (1). The sharper nonzero fourth-weight joint input is not being assumed.

For (2) fix low digits u: now k0 is determined, and the three upper equations in (3) have phases in j with independent degrees 1,2,3 and nonvanishing leading coefficients P'(u),3au+b,a. The remaining O_P(Z1Z2) pairs have distinct frequency vectors by the last two equations in (3). Apply exactly the same L^12 / L^(3/2) bound. The outside scalar equation is now Delta P(u)=d k0 and uses fixed P on [H]. For pure cubes all positive u are good. In general, isolated exceptional residues can be split before this argument by Minkowski; for such a single progression the ordinary-difference-support scalar argument gives O(M^eps J n_u⁴), where n_u is its size. It can be kept separately if J is much larger than n. No height-independent constant for an arbitrarily moving cubic is inferred just from a fixed-polynomial statement: that single-progression bound follows from the divisor/ordinary-defect proof (all coefficient and endpoint sizes are polynomial in M).

**Scope versus prior results.** The [older pinned tensor theorem](pinned-cubic-tensor-root-boxes.md) counts a fixed nonzero four-block scalar fibre from a menu of moment tensors, with a bounding-box *volume* factor. Here no truth of any uniform all-input fixed-fibre bound is used; we count scalar eighth energy directly, and obtain a factor of a single side at zero carry and a two-thirds power on two genuine carries. The recent [Wooley square/cube tenth moment, §7](https://arxiv.org/html/2610.05515v1#S7) is not needed: the full *weighted* three-dimensional critical VMVT applies because all three degrees are present after the opposite digit has been frozen.

### Interleaving coprime macroscopic strides, and a larger genuinely sparse example

For pure cubes replace the physical scores by (d j+g u)³, for any positive coprime g,d with H<d and gH≲dJ. This includes physically **comparable spans** gH~dJ, even when both digit strides grow as powers. The representation is injective since d|(u−u') and |u−u'|<d. Let A0=Delta u³, A1=Delta ju², A2=Delta j²u, A3=Delta j³. Reducing the original scalar equation successively uses actual integers, yielding

    A0=d k0,   g k0+3A1=d k1,   g k1+3A2=d k2,   A3=−g k2.

The three carry bounds are unchanged: the inherited terms in k1 and k2 are dominated by their displayed leading sizes using gH≲dJ (using the bounds on absolute carry magnitudes before rounding up). Fixing j pins k2, and fixing u pins k0. The three other frequency coordinates are again injective functions of the other two carries and the three row or column polynomials have the requisite nonzero leading coefficients. Hence both (1) and (2) hold for these interleaving true cubes. Coprimality and pure homogeneity at this step are not assumed on a general cubic.

In particular take J~n^(3/7), H~n^(5/7), d~n^(11/7) so M~n². Then Z0≲n^(4/7), Z1≲n^(2/7), Z2≲1, and (1) pays the fifth scale. The available rectangular population is n^(8/7), a larger exponent than the balanced example. This works at g=1 for every fixed cubic or for pure cubes with, e.g., a coprime g~n^(9/7) so that both physical generator ranges are macroscopic. To realize such coprime integers along an explicit sequence take n=t^7, d=t^11, g=t^9+1, J=t^3,H=t^5. For the swapped example choose the orientation giving the smaller right side. The improvement is in the number of possible locations for an arbitrary selection of n distinct roots, not in a claim that all arbitrary inputs have bounded additive doubling or possess this representation.
