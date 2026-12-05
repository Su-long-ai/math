# Weighted maximizing law: private octets, cold native primes, and actual mixed conductor pruning

This is a compatibility step for the alternative [weighted optimizer and entropy/covariance law](original-two-sided-hereditary-and-weighted-optimum.md). It transfers several earlier physical integer arguments to that very optimizer, without replacing its weights by indicators or assuming a lower bound for individual nonzero weights. The unrestricted scalar E8 remains OPEN.

## Setup and an actual excess parameter

Let f be the fixed integral depressed cubic on an injective strict positive-tail subset of [−CM,CM]. Work on the finite original root domain. Fix a small constant kappa>0 and q=8/(5+kappa) in (1,2). Choose nonnegative weights w maximizing the scalar functional E8(w)/(sum w^q)^(8/q), normalized by sum_x w_x^q=1. Write
    K=E8(w), mu_x=w_x^q,
and assume K>=M^delta for some fixed delta>0 (an indicator counterexample supplies such a weighted optimum after choosing kappa sufficiently small). This K is the weighted optimum, NOT the old unweighted T. The genuine weighted octuple law pi has mass product_i w_(x_i)/K on the actual original scalar equation.

For every physical subset B, write w_B=w*1_B. By maximality,
    E8(w_B)<=K mu(B)^(8/q).
The full mixed product inequality and covariance/entropy law are those of the preceding note. Constants below depend on the fixed exponents. Write L=M^o(1); every assertion of a power saving chooses its subpower slack afterward.

## 1. Weighted binary divisor bound and diffuse actual root marginal

The ordinary binary divisor estimate is coefficient-compatible:
    E4(w)<=L (sum_x w_x^2)^2<=L.
Indeed for a nonzero exact score difference d there are L ordered pairs, so Cauchy bounds its squared weighted coefficient by L times the sum of w_x^2 w_y^2 over that fibre. Sum d; the zero coefficient is exactly sum w_x^2 by injectivity. Since q<2, the last sum is at most one.

Any fixed physical equality of two of the eight roots costs at most
    (sum w_x^2) integral |S_w|^6 <= L K^(1/2).
For an opposite-sign repeat this is the exact diagonal integral; for a same-sign repeat bound its doubled-frequency polynomial by its sup norm sum w_x^2 and the other six factors by |S_w|^6. Cauchy interpolates the fourth and eighth moments. A bounded union of repeats is therefore a power-small fraction of K. The actual private weighted octets carry (1-o(1))K, without any uniform-weight assumption.

At the maximum, each genuine root slot has exactly marginal mu. For fixed x its weighted mass is bounded by w_x integral |S_w|^7. Holder gives integral |S_w|^7<=E4(w)^(1/4) K^(3/4). Dividing by K,
    mu_x <= L w_x K^(-1/4).
For mu_x>0 use w_x=mu_x^(1/q), obtaining
    mu_max <= L K^(-q/[4(q-1)]).                       (1)
Thus the maximizing root probability is genuinely diffuse at a fixed polynomial scale; no dyadic extraction or assumed comparability is used. An exceptional fixed finite set of actual roots has power-small pi marginal by (1).

## 2. Weighted divisor attachment, with no singleton error

For every integer m>=2 split by the actual score residue f(x) mod m. Define
    W_m=sum_H sum_(x!=y in H) mu_x mu_y.
Every true ordered distinct pair attaches only L divisors of its nonzero exact score difference, so
    sum_m W_m<=L.                                     (2)
Let G_m be the genuine weighted nonzero chord polynomial on pairs in the same score cell. To avoid counting a highly weighted singleton twice, use an independent random two-color partition H=H0 union H1 in every cell. Then exactly, coefficient by coefficient,
    G_m=4 E_partition sum_H S_(w_H0) conjugate(S_(w_H1)).
This is an equality for weighted distinct chords, including arbitrarily unequal endpoint weights.

For any fixed partition put a_H=sqrt(mu(H0)mu(H1)). Then sum a_H<=1/2 and sum a_H^2<=W_m. Maximality and Holder bound the L4 norm of the sum of crossed chord polynomials by K^(1/4) sum a_H^(2/q). Because 2/q=(5+kappa)/4,
    (sum a_H^(2/q))^4
       <= (max a_H)^kappa (sum a_H^(5/4))^4
       <= (max a_H)^kappa (sum a_H)^3 sum a_H^2.
It follows, after averaging partitions, that
    ||G_m||_4^4 <= C K W_m.
If G_m^cold restricts to score cells with mu(H)<=tau, the same estimate has extra factor tau^kappa. Summing with (2) gives L K and L K tau^kappa respectively.

Mark two actual vertex-disjoint opposite-sign chords that have a common nonzero score divisor m, with one of the two score cells cold. Their true signed four-block total l is divisible by m. At l!=0, divisor-Cauchy on the coefficient of G_m^cold G_m, then Parseval and Cauchy over m, give total squared marked four-block coefficient <=L K tau^(kappa/2). At l=0 the original full weighted four-block coefficient is E4(w)<=L; charge all original zero-l octets by L, not by summing their possibly many divisor witnesses. Pair with the unrestricted other block by Cauchy. The complete original weighted marked mass, including the finite choices of re-pairing, is
    <= L K tau^(kappa/4)+L.                           (3)
The argument never divides by a conditioned row mass.

Choose tau=M^(-sigma) with sigma>0 small enough that mu_max=o(tau) by (1). For a cell with mu(H)>tau,
    sum_(x!=y in H) mu_x mu_y
       =mu(H)^2-sum_(x in H) mu_x^2
       >= mu(H)(mu(H)-mu_max)>=tau^2/2.
Thus the genuine global list of hot moduli has size <=L tau^(-2). Outside a power-small fraction of the original weighted octets, any shared divisor of two disjoint opposite-score edges belongs to this list. This is the full weighted analogue of the hereditary paired-divisor cut, including the potential singleton problem.

## 3. Actual compressed rows with arbitrary optimizer weights

Suppose a physical set C has the coefficient-uniform indicator bound
    E8(1_B)<=L D |B|^5 for every B subset C.
This implies the weighted estimate
    E8(w_C)<=C_kappa L D mu(C)^(8/q).                  (4)
To see it, list the nonincreasing weights b_1>=...>=b_s>=0 on C and use the exact layer decomposition
    w_C=sum_(j=1)^s (b_j-b_(j+1)) 1_(first j roots),
where b_(s+1)=0. Minkowski and summation by parts give
    ||S_(w_C)||_8
       <=(L D)^(1/8) sum_j b_j (j^(5/8)-(j-1)^(5/8)).
Apply Holder with q and its conjugate q'=8/(3-kappa). The second sequence is bounded by a constant times j^(-3/8), and its q'-power is summable since 3q'/8>1. Thus there is no loss depending on the minimum nonzero weight. The same proof for an indicator fourth-power bound E8(1_B)<=L D |B|^4 gives
    E8(w_C) <= L D (sum_(x in C) w_x^2)^4,             (5)
where the borderline j^(-1/2) summation costs only powers of log(2M), absorbed in L.

Use the actual effective precision Q_m(x) in [one-endpoint-effective-conductor-global-cut](original-one-endpoint-effective-conductor-global-cut.md), whose compressed CRT row proof gives D=O(1+M/Q) on the eligible subset of each score cell. For a threshold Q>=M/M^eta with 0<=eta<delta, let lambda=L M^eta/K, a fixed power-small ratio. Equations (4) and maximality show that any subset of the eligible part of a score cell has weighted eighth moment at most lambda K mu(subset)^(8/q).

Let F_m count genuine weighted chords whose first endpoint alone is eligible, and whose score difference is divisible by m. The same random partition proof uses C intersect H0 for its source and H1 for its target (C is the eligible part of H). Each true eligible distinct chord has probability 1/4 of inclusion. Only the source L8 norm uses the lambda gain. Thus
    sum_m ||F_m||_4^4 <= L K lambda^(1/2).
The exact nonzero-l attachment with G_m now gives marked mass <=L K lambda^(1/8)+L if two disjoint opposite-score chords share m and even one of the four endpoints is eligible. If m is chosen from a global menu of size J, one marked chord alone costs at most L K J^(3/4) lambda^(1/8) by Holder over m and the three other actual chord polynomials. In particular the genuine weighted hot modulus list from section 2 is affordable by choosing sigma sufficiently small compared with delta-eta. This extends the new one-endpoint theorem to the actual optimizing weights.

The discriminant single-chord theorem transfers too. For J_f(x)=27f(x)^2+4k^3!=0, define B_m={x:m|J_f(x)}. Then sum_m mu(B_m)<=L (unary divisor incidence). For cold discriminant sets mu(B_m)<=tau, maximality bounds the sum of their actual nonzero chord L4 norms by L K^(1/4) tau^(2/q-1). Their weighted one-mark original mass is therefore power-small, and the remaining global list has size <=L tau^(-1). If the sets have the compressed fourth-power indicator estimate of the earlier discriminant note, apply (5) and sum:
    sum_m || |S_(w_Bm)|^2-sum_(x in B_m)w_x^2 ||_4
       <= L D^(1/4) mu_max^(2/q-1).
This uses sum w_x^2 on B_m <=mu_max^(2/q-1) mu(B_m), and the linear membership budget. It is power-small compared with K^(1/4) whenever D mu_max^(1+kappa) <= K M^(-c). This is an exact weighted version of the high-compression discriminant cut, not a uniform-weight n substituted for the optimizer.

## 4. Genuine native cold stock on the SAME weighted optimum

Take a positive-density prime bank p~P=M^beta with beta>0 sufficiently small relative to delta,kappa. For each p remove score cells of original mu mass >P^(-1+eta0), where eta0>0 is small and (5+kappa)eta0<kappa/4. By (1) the singleton term mu_x is much smaller than this threshold. For each fixed physical root x,
    sum_(p in bank) (mu({y:f(y)==f(x) mod p})-mu_x) <= O_beta(1),
since each distinct y attaches only boundedly many bank prime divisors. Thus x is removed on an O(P^(-eta0) log P) fraction of the bank. Union over its eight actual slots shows
    sum_p E8(w_Ap)>=(1-o(1)) |bank| K,
where A_p is the actual cold surviving root set. This compares the unprojected exact weighted scalar counts before the native projection.

For each p use the positive function |S_(w_Ap)|^4 and project by the p translates. Exactly as in [support-native-cold-four-slot-rms](https://github.com/Su-long-ai/math/blob/1938078d2c3689b151f6098be6b812f27837f89d/notes/support-native-cold-four-slot-rms.md),
    sum_(t:p|t) B_(p,t)^2 >= E8(w_Ap)/p,
where B_(p,t) is the original weighted four-root coefficient. Sum p. The t=0 term per p is E4(w_Ap)^2<=L, so choosing beta<delta with slack leaves genuine nonzero native weight W0>>K/log P.

The actual binary raw/score affine screens can also be regenerated: for each fixed nonzero true chord, the raw and score difference can vanish at only boundedly many bank primes, and on the others its affine screen probability is bounded below by a fixed constant. Combined with the cold-root deletion, the average screened chord coefficient dominates a constant times its true w_x w_y. The full off-diagonal chord L4 norm is >=K^(1/4)-sum w_x^2 >>K^(1/4). Jensen and coefficientwise monotonicity of the fourth moment for these actual nonnegative Fourier coefficient polynomials give the same bank-averaged positive fourth moment after screening, choosing for each prime a concrete screen realization. The screen is used on both original chord positions. Project the resulting |C_p|^2, not a previously selected arbitrary pair filter. This regenerates W0>>K/log P in the actual original weighted screened products.

At fixed p,t, let b_(p,t)(c_1,...,c_4) be the retained four-root row coefficient in its actual four score residues. Square it and recut into four opposite-sign pairs of actual roots within those same residue cells. Sum t. The genuine native equation imposes c1-c2-c3+c4=0 mod p, so there are at most p^3 possible score vectors. For one vector, Holder and maximality bound its recut count by
    product_i E8(w_(A_p,c_i))^(1/4)
       <= K product_i mu(A_p,c_i)^(2/q).
Therefore, with the unchanged original row-product weights,
    sum_(t:p|t,t!=0) sum_c b_(p,t)(c)^2
       <= C K P^(-2-kappa+(5+kappa)eta0).
After summing p and dividing by W0, the average original normalized cell collision mass is O(P^(-1-3kappa/4+o(1))). Delete cells of mass greater than P^(-1-kappa/2) in their original B_(p,t) normalization, on either shore. The standard hot-atom bound discards only a power-small part of W0. Raw cells refine score cells, so the same cap holds for the true raw signatures. This is the actual weighted cold-native four-slot theorem, with its one-dimensional saving and original normalization. It does not require a uniform lower bound on nonzero w_x.

## 5. What can and cannot now be combined

The original optimizer's mixed rectangle/entropy inequality holds on the full actual weighted law pi. The marginal Q of the native-marked law above on the original octuples has density <=C_beta log P relative to pi: every genuine nonzero level has only boundedly many p~P divisors, the deterministic screen only deletes/downweights records, and W0>>K/log P. This remains true after the power-small normalized cell trimming. Thus
    KL(Q||pi)<=O_beta(log log P).
All power-small forbidden events on the full optimizing law transfer at logarithmic loss to this genuine native stock. More generally for any additional auxiliary label Z under the marked law, the variational entropy inequality applied to its conditional octuple distributions gives
    sum_i [I_Q(Z;X_i)+KL(Q_i||mu)]
       <= q [I_Q(Z;X_1,...,X_8)+KL(Q||pi)].
This is a precise compatibility statement for real labels and the original weights. It does NOT transfer the fixed covariance spectral gap as an exact constant to arbitrary conditioned bins. A successful closure must produce a label whose individual-slot information is too large compared with its actual joint entropy, or a matching positive/signed estimate on the true marked measure. The existing local decoders and native birthday lower bounds do not by themselves do so. No unrestricted main theorem or Lean closure is claimed.
