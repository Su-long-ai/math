# Root-conductor large sieve for scalar cubics on thin rational arcs

**Status:** proved partial estimate, not an unrestricted eighth moment. All sets below may be arbitrary. Constants may depend on the fixed cubic, epsilon, and the fixed exponent K in Q<=M^K. Define e(t)=exp(2 pi i t), F_u(t)=sum_{x in A} u_x e(tP(x)), A subset [1,M] integers, n=|A|>=1, |u_x|<=1. Z/q primitive numerators are denoted by a star; q=1 has the single residue 0. Let

    V_P(Q) = sum_{q<=Q} sum_{a(q)}* |F_u(a/q)|^8.

For any fixed integer cubic P with nonzero leading coefficient,

    V_P(Q) << M^eps [B_P(M,n) + Q^2 n^7],
    B_P(M,n) = M^2 n^6  if P' has two distinct complex roots,
               M^3 n^5  if P' has a double root.                         (1)

Use M>=2. No monotonicity, distribution, density, or special sign condition on u is required. For 0<w<=1/2, integration on the union of arcs ||alpha-a/q||<=w costs at most twice w times the RHS: apply (1) to u_x e(beta P(x)) and integrate beta in [-w,w], allowing overlap. In particular the union of *all* q<=M^(3/2)/n with w=M^-3 satisfies the requested eighth-moment target M^eps n^5, including at n about sqrt(M). For separable derivative, the wider w is permitted if w times each displayed term is at most n^5. This does not control arbitrary real frequencies.

## 1. Local nonsingular sampling lemma

Let R be ANY integer polynomial of degree <=3; its coefficients need not be bounded. Let v_z be coefficients |v_z|<=1 supported on m points of an interval of length L, where length counts integer sites. Uniformly in R, for D<=M^K and L polynomial in M,

    sum_{d<=D} sum_{a(d)}* |sum_z v_z 1_{(R'(z),d)=1} e(aR(z)/d)|^8
        << M^eps m^7 (L+D^2).                                         (2)

Proof. Set H(b/s)=sum_z v_z e(bz/s), W_s(y)=sum_{z=y (s)}v_z. On Z/s take the projection J_s=product_{p|s}(1-E_p), where E_p averages all p translations by s/p. The commuting projections are simultaneously diagonal on additive characters, and J_s projects onto exactly the primitive Fourier frequencies b/s. Its counting L^1 operator norm is <=2^omega(s), so ||J_s W_s||_1<=2^omega(s)m. Parseval gives s sum_y |J_s W_s(y)|^2=sum_{b(s)}* |H(b/s)|^2.

Factor d into prime powers and CRT-factor both the kernel and its numerator. For p^e||d, e>=2, the local kernel K(y)=1_{p not dividing R'(y)}e(aR(y)/p^e) has E_p K=0 for p not dividing a: translating y by t p^(e-1) changes the phase by e(a R'(y)t/p), averaging to zero wherever the filter is active. Thus a primitive scalar phase sees only primitive ROOT frequencies at this prime power. At primes of exponent one separate its mean C_p(a)=p^-1 sum_{y:p not dividing R'(y)}e(aR(y)/p) and its mean-zero part.

More explicitly expand W_d in the tensor decomposition for each exponent-one prime and project onto primitive components at all higher powers. In any surviving term, let l be the product of the exponent-one primes where the constant root component is used, and s=d/l. Under CRT its weight is (J_s W_s)(y)/l, constant on Z/l. The term is

    U_s(a_s) prod_{p|l} C_p(a_p),
    U_s(a_s)=sum_{y(s)} (J_s W_s)(y) 1_{(R'(y),s)=1} e(a_s R(y)/s).

The harmless CRT units are absorbed in the respective primitive numerators. As a varies, these numerators vary independently. A sum over <=tau(d) components costs <=tau(d)^7 by Holder. For all primes there are <=3 nonsingular preimages of a value modulo p: if R is constant as a formal polynomial modulo p the derivative vanishes identically, otherwise use the degree bound. Each nonsingular solution has exactly one lift to any prescribed compatible value modulo p^e (expand R(y+t p^j) modulo p^(j+1)). Hence at most 3^omega(s) nonsingular preimages modulo s. Orthogonality and Cauchy-Schwarz give

    sum_{a_s(s)}* |U_s(a_s)|^2 <=3^omega(s) sum_{b(s)}* |H(b/s)|^2.
    sup_{a_s}|U_s(a_s)| <= 2^omega(s) m.

For p>3 if the filtered polynomial is nonconstant mod p, the full complete sum for a!=0 has absolute value O(p^(3/4)) uniformly (linear: zero, quadratic: sqrt(p), cubic: square its absolute value and difference in the root variable; h=0 contributes p and each h!=0 contributes a quadratic Gauss sum of modulus sqrt(p)). The identity |sum_y e((Ay^2+By)/p)|^2=p for p odd and A nonzero follows by differencing and character orthogonality. Removing the <=2 critical residues costs <=2, and an identically zero derivative gives the zero filtered sum. For p=2,3 take a larger absolute constant. Also sum_{a(p)}|C_p(a)|^2<=3 by the preimage bound and normalization. Therefore

    sum_{a(p)}* |C_p(a)|^8 <= C p^(-3/2)

by the sixth power of the a!=0 supremum times the second moment. Combining these bounds and summing d=sl<=D costs factors C^omega(d)tau(d)^7 <<_eps M^eps. Sum_l l^(-3/2)<=zeta(3/2); enlarge the remaining s sum to s<=D. The classical additive large sieve on the ROOT interval, since reduced fractions with denominator <=D are D^-2-separated on the torus, bounds sum_{s<=D,b*}|H(b/s)|^2 by O((L+D^2)sum_z |v_z|^2). This proves (2). Only external input: H.L. Montgomery and R.C. Vaughan, "The large sieve", Mathematika 20 (1973), 119-134, https://doi.org/10.1112/S0025579300004708 ; author PDF https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf . In particular no Weil bound or general finite-field restriction theorem is assumed.

## 2. Pure cubes, including the prime 3

First a unit variant of (2) holds with (R'(z),d)=1 replaced by (z,d)=1 and R(z)=z^3. For 3 not dividing d the filters coincide. For 3 dividing d, split admissible z=r+3t, r=1,2. The identity

    (r+3t)^3=r^3+9T_r(t),   T_r(t)=r^2 t+3r t^2+3t^3,
    T_r'(t)=(r+3t)^2

removes the bad derivative prime with constant loss. Put c=gcd(d,9) in {3,9}, s=d/c. The induced numerator a(9/c) modulo s is primitive and has <=c preimages. For fixed r,c the new phase polynomial and new weights are independent of s. The conditions (z,d)=1 and (T_r'(t),s)=1 coincide in this class, including if the 3-factor disappears altogether. Apply (2), allowing the whole range s<=D/c; use |sum_{r=1,2} w_r|^8<=2^7 sum |w_r|^8. This proves the unit variant uniformly, with harmless absolute constants.

For q=prod p^e define h for each nonzero x by

    v_p(h)=min(v_p(x), ceil(e/3)) for p|q, and 0 for p not dividing q.

For any h admissible for this q put g=gcd(q,h^3), d=q/g. Writing x=hz, the exact defining conditions are simply (z,d)=1: if v_p(h)<ceil(e/3) the p-adic valuation must be exact; otherwise it is saturated. The primitive scalar numerator a of q maps to a(h^3/g) mod d with multiplicity <=g and every induced numerator is primitive. Split F by h and apply Holder; <=tau(q) possible h. For fixed h and g|h^3, sum over all d<=Q/g using the unit variant with L<=M/h+1 and m=n_h=#{x in A:h|x}. Dropping the admissibility restrictions on d only enlarges the nonnegative moment after the per-(q,h) cutoff was identified exactly. This yields, up to M^eps,

    sum_h sum_{g|h^3, g<=Q} g m^7 (M/h+1+(Q/g)^2).

For x in [1,M], h<=M, h m<=M. Thus g m^6 (M/h+1)<=2h^2 M m^6<=2M^3 n^4, and Q^2 m^6/g<=Q^2 n^6. Finally tau(h^3)<<M^eps and sum_h n_h=sum_{x in A}tau(x)<<M^eps n. This proves (1) for x^3.

For roots in any interval [-C M, C M] separated by sign, the same argument holds by reflection; root zero contributes at most O(Q^2) separately. For P(x)=a x^3+b x^2+c x+d with b^2=3ac, (3ax+b)^3=27a^2 P(x)+(b^3-27a^2 d). Thus up to harmless constant scalar phases evaluate a pure cube on the distinct roots 3ax+b at rational points (a_0/q)/(27a^2) using the canonical representatives 0<=a_0<q. These points are distinct and after reduction have denominators <=27a^2 Q, so are covered by the pure-cube result. This transfers (1) to every fixed cubic with double critical point.

Sharpness of the low-Q term in its natural parameter range: take A={h,2h,...,nh}, M=hn, Q=h^3. Every q dividing h^3 gives only constant phases, and sum_{q|h^3}phi(q)=h^3. Thus V>=h^3 n^8=M^3 n^5. This only obstructs removal of the first term in ranges with Q^2 n^7=o(M^3 n^5), e.g. n>>h^3; it does not contradict the conjectured continuous bound.

## 3. Cubics with distinct critical points

Let B=P' be a fixed quadratic of nonzero discriminant. Delete its at most two integer zeros from A, at total sampling cost O(Q^2) after using |s+t|^8<=2^7(|s|^8+|t|^8). For each q and remaining x define h by

    v_p(h)=min(v_p(B(x)),ceil(e/2))   for p^e exactly dividing q,
    v_p(h)=0                          otherwise.

In particular h|B(x) and h<=C_P M^2. Use also the class x=r mod h with 0<=r<h and B(r)=0 mod h. There are O_P(C^omega(h)) such r: if B(X)=uX^2+vX+w, divisibility B(r)=0 mod p^k implies (2ur+v)^2=v^2-4uw=Delta mod p^k. For fixed nonzero Delta the number of square roots of Delta mod p^k is at most 4 p^(v_p(Delta)/2), rounded up to the next integer bound. For k<=v_p(Delta) this follows by counting multiples of p^ceil(k/2); for k>v_p(Delta) there are no solutions if the valuation is odd, and otherwise it follows by dividing off p^(2j) and bounding the number of square roots of a unit by 2 for odd p and 4 for p=2 (factor the difference of squares). The affine map r->2ur+v has kernel of size <=p^v_p(2u); primes dividing 2uDelta thus contribute fixed constants, and all other primes contribute <=2. Consequently the whole number of (h,r) cells for a single q is M^o(1).

Within an admissible cell, define g=gcd(q,h^2), d=q/g. Setting x=r+hz yields

    P(x)=P(r)+h^2 R_{h,r}(z),
    R_{h,r}(z)=(P'(r)/h)z+(3ar+b)z^2+ah z^3,
    R'_{h,r}(z)=P'(r+hz)/h.

The exact remaining cell conditions are (R'_{h,r}(z),d)=1: at nonsaturated primes v_p(h)<ceil(e/2) require exact derivative valuation, and at saturated ones no further condition occurs. The constant phase does not affect the norm. Primitive a maps to a(h^2/g) mod d with <=g preimages. Thus for fixed h,r,g after Holder over the M^o(1) cells, apply (2) over all d<=Q/g with R_{h,r} and coefficients on m=n_{h,r} points of the root interval of length L<=M/h+1. These coefficients depend on h,r, not on d. We get an upper bound

    M^eps sum_{h,r} sum_{g|h^2, g<=Q} g m^7 (M/h+1+(Q/g)^2).

If h<=M then hm<=M+h<=2M and g<=h^2, so g m^6 (M/h+1)<=2hM m^6<=4 M^2 n^5. If h>M then m<=1 and for the same expression 2Q<=2Q^2 n^6 suffices. The second part is always Q^2 m^6/g<=Q^2 n^6. Since sum_{h,r}n_{h,r}<=sum_{x in A:B(x)!=0}tau(|B(x)|)<<_P M^eps n and tau(h^2)<<M^eps, this gives (1).

## 4. Exact limitation of an offset-cover argument

The preceding estimate is uniform in translation; at every dyadic scale q about H it bounds the common-offset band of (half-)width w_H by O(M^eps w_H[B_P+H^2 n^7]). One may sum over the O(log M) admissible scales with their separate widths. Conversely, a union of such arcs has measure at most a constant times sum_H H^2 w_H, by counting reduced rationals. Consequently, if one uses ONLY this positive, absolute, uniform-offset upper bound to spend at most M^eps n^5, then its H^2 n^7 term permits a total covered measure no more than M^eps n^-2. Multiplicity, shifting a cover, or taking finer dyadic bands does not fix this two-power loss in this argument: a bound exploiting actual coefficients or offset correlations is needed. This is an obstruction to the particular budget/certificate, not a lower bound on the integral on any actual set of arcs. The complementary scalar minor arcs and the original target remain open.

## 5. Conventional, variable-width major arcs at critical density

A dyadic strengthening of the narrow-arc statement follows without any new input. In the preceding proofs g<=min(h^k,Q), k=3 in the double-root case and k=2 in the separable case. Hence, for every h, g(M/h+1)<=M Q^(1-1/k)+Q. Retaining this alternative cap gives V_P(H)<<M^eps n^7 (H^2+M H^(1-1/k)), with the fixed coefficient constants in the double-root affine reduction absorbed. Also V_P(H)<<H^2 n^8 trivially. The name "major arcs" depends on the circle method convention and cutoff. Precisely, take the following Farey arcs (no other definition is implied):

    ||alpha-a/q|| <= R/(q M^3),      q<=R.

For H<=q<2H one uses w=R/(H M^3), obtaining after taking the smaller upper and summing O(log M) dyadic bins

    integral << M^eps n^7 R M^-3 [R + M^(k/(k+1)) n^(1/(k+1))].

Indeed min(H n,M H^(-1/k)) attains its largest possible value at H=(M/n)^(k/(k+1)). It follows that the conventional arc integral costs at most M^eps n^5 when

    R <= min( M^(3/2)/n, (M/n)^((2k+3)/(k+1)) ).

In the critical n~sqrt(M) range this allows ALL q<=M with widths 1/(q M^2) for every fixed cubic. (Exponent (2k+3)/(k+1) equals 9/4 or 7/3.) These arcs have total measure at most O(M^-1) there. Section 4 concerns only uniform budget certificates and does not preclude this sharpening for smaller q.

## 6. Sharp minor-arc example and modular-test limitation

Let p be prime, M=p^2, n=p, A={p,2p,...,p^2} and P(x)=x^3. For all primitive numerators a mod p^3, F(a/p^3)=p and |F(alpha)|>=0.9p on ||alpha-a/p^3||<=c/M^3 for sufficiently small absolute c. These disjoint intervals are disjoint from the conventional major arcs of section 5 with R=M: distinct centers are separated by >=1/(qp^3), q<=p^2, while the sum of the two radii multiplied by qp^3 is <=1/p+c/p. They carry total eighth mass >>phi(p^3)M^-3 n^8 >> n^5. Adding a single root 1, thus making gcd(A)=1, preserves the conclusion by the triangle inequality. A strict power saving on the minor contribution for all sets would be false; sharp endpoint control would still suffice.

A different elementary obstruction applies to any fixed list of k>=1 modular scalar tests. For n~sqrt(M), q_j~n^3 (no assumption on relative primality), partition each [0,q_j) into L=floor((M/n)^(1/k)) intervals of at most ceil(q_j/L) residues. Pigeonhole on the L^k joint bins gives at least n roots having the vector of P(x) residues in a single cell. Take n of them as A. Fourfold sums modulo q_j have support <=4ceil(q_j/L) for every j; Cauchy-Schwarz gives eighth CONGRUENCE energy >=n^8/(4ceil(q_j/L)) >>_k n^(5+1/k) for every j. This is not an integer-energy counterexample. It rules out using the best of a bounded, preselected list of critical-size single-modulus relaxations as a universal endpoint bound.

## 7. A larger effective-denominator family, including genuinely off-Farey arcs

Let k=3 in the double-critical case and k=2 in the separable case. For q=prod p^e define

    b_k(e)=max( (e+1)/2, floor((k-1)e/k) )   (e>=1),    b_k(0)=0,
    D_k(q)=prod p^b_k(e).

Then for 1<=X<=M^K,

    sum_{D_k(q)<=X} sum_{a(q)}* |F_u(a/q)|^8
       <<_{P,K,eps} M^eps n^7 (X^2+MX).                               (7)

In particular for n comparable to sqrt(M) the eighth integral costs <<M^eps n^5 on the union

    D_k(q)<=M,     ||alpha-a/q||<=1/(M^2 D_k(q)).                      (8)

This enlargement handles the example of section 6. Indeed b_k(e)<=e so q<=M is still included at radii at least 1/(M^2 q). For k=3, D_3(t^3)=t^2 for every t, so every reduced center with cubic denominator t^3<=M^(3/2) qualifies. Since b_k(2j)<=3j/2, every square denominator t^2<=M^(4/3) qualifies as well. In the separable case D_2(q)=sqrt(q rad(q)). Nonprimitive centers reduce; D_k is monotone under divisibility. The name of any family of arcs is a convention; (8) specifies the actual set. The complement is not thereby resolved.

**Single-modulus input.** The proof of (2), before summing in d or using the large sieve, also gives for each modulus d alone a bound <<M^eps m^7(L+d). At the last step use sum_{b(s)}|H(b/s)|^2=s sum_{y(s)}|W_s(y)|^2<=(s+L)m by interval lengths and Cauchy-Schwarz, for each s|d. For cubes with the unit filter use the same r=1,2 splitting at 3. More directly, if q=t^3 the pure-cube cells have h|t, g=h^3 and d=(t/h)^3. For all t<=H the weighted sum for each h from the single-modulus estimate is at most a constant times

    h^3 sum_{j<=H/h}(M/h+1+j^3) << M H h + H h^2 + H^4/h.

Consequently all t<=H have total sampled moment <<M^eps n^7 (MH^2+H^4), already sufficient for the off-Farey example. The argument below extends this to mixed denominators at the larger radii (8).

**Proof of (7).** Work with x^3 or with a separable cubic as above, and use exactly the valuation cells of sections 2 and 3. For fixed cell (h,r), g=gcd(q,h^k), q admissible means v_p(h)<=ceil(e/k) when p^e||q and supp(h) subset supp(q). Then h|g, and with i=v_p(h),

    v_p(g/h)=min(e,ki)-i <= floor((k-1)e/k) <= b_k(e),

because i<=e/k gives (k-1)i<=(k-1)e/k while i>=e/k gives e-i<=(k-1)e/k. When p does not divide h the exponent is zero. In the pure case there is only the r=0 cell for a given h. After Holder among the divisor-bounded number of cells per q, and the single-modulus input, the contribution summed over q for each cell is at most M^eps m^7 times

    sum_{D_k(q)<=X, h admissible} (M g/h + g + q).

We used L<=M/h+1 and lift factor g, so g<=q absorbs the last +1. The following two uniform bounds finish the estimate:

    sum_{D_k(q)<=X} q                        <<_eps M^eps X^2,
    sum_{D_k(q)<=X, h admissible} (g/h)     <<_eps M^eps X.

For the first, q<=X^2 follows from b_k(e)>e/2, and for any delta>0 the series sum_q q^(1-delta)/D_k(q)^2 converges: each local exponent is <=-1-delta e and thus the Euler factor is 1+O_delta(p^(-1-delta)). For the second use q<=X^2 and sum (g/h)q^(-delta)/D_k(q) over all admissible q. At p not dividing h the nonconstant terms are bounded by sum_{e>=1}p^(-b_k(e)-delta e)<<_delta p^(-1-delta); at p dividing h they are at most sum_{e>=0}p^(-delta e)=O_delta(1) by the local inequality just proved. Hence the product is O_delta(1)^omega(h) <<_{eps,delta,P} M^eps uniformly because h has polynomial height. Choosing delta small yields the required losses. Sum over the cells by sum_{h,r}m<=M^eps n and m<=n. Deleted critical roots in the separable case contribute at most O(sum_{D_k(q)<=X}q).

For the affine reduction of a double-critical cubic, scaling a/q by 1/(27a_lead^2) gives distinct rational points of denominator dividing 27a_lead^2 q. D_k(cq) <<_c D_k(q) for fixed c: b_k(e+1)-b_k(e) is bounded by 1, also at e=0. Hence the pure-cube result implies (7). For (8), group D_k(q) in dyadic [H,2H), integrate the uniform estimate over |beta|<=1/(M^2 H) to obtain <<M^eps n^7(H+M)/M^2 <=M^eps n^5 when n~sqrt(M), summing logs. Its measure is only O(M^(-1+eps)) by the first modulus-count bound. This does not give a global major/minor dichotomy for arbitrary A.

### A distinction at the literal boundary in (8)

Set A=p[1,p], M=p^2 again. Section 7 pays the peaks whose centers have denominator p^3, but it need not pay the whole eighth mass of this A. For fixed s=7 and p!=7, take the p^3 centers (j+1/7)/p^3, 0<=j<p^3. The sum at every center is sum_{t<=p}e(t^3/7) = (p/7)(1+6cos(2pi/7))+O(7), since the six unit cubes are three copies each of +/-1. Thus |F|>>p on the disjoint radius-c M^-3 intervals around these centers. A proportion 1-o(1) of the intervals are disjoint from (8) with its literal D_3(q)<=M cutoff:

For fixed q count pairs of residues b(q) and translated centers whose separation is at most t_q=1/(M^2D_3(q))+cM^-3. Their unshifted differences lie on the circle lattice of spacing gcd(q,p^3)/(qp^3) with each attained gcd(q,p^3) times. Hence the count is O(p^3 q t_q+gcd(q,p^3)). Summing the first terms over D_3(q)<=M gives O(M^eps p), by (7)'s divisor counts sum q/D_3(q)<<M^(1+eps), sum q<<M^(2+eps). Also # {q:D_3(q)<=X}<<X M^eps by the proof of the h=1 bound. When v_p(q)=0,1,2 the gcd errors summed separately are therefore O(M^eps p^2), O(M^eps p^2), O(M^eps p^(5/2)), respectively, by multiplicativity and D_3(p)=p, D_3(p^2)=p^(3/2). If v_p(q)=3 only q=p^3 fits, and the center grids are separated by 1/(7p^3)>t_q for large p; exponents >=4 cannot fit. Total bad centers are o(p^3), establishing minor mass >>p^5. This does not obstruct enlarging the cutoff by a subpower, which admits any fixed extra denominator 7. It does forbid interpreting (8) as a universal strict-power-saving statement about its complement.

### Coordinatewise optimality of the effective height *for estimate (7)*

Suppose E is another multiplicative height of the form E(p^e)=p^b(e) with b(e)>0 independent of p, and that (7) holds with E and the displayed right side uniformly for every epsilon and all admissible M,n,X. Then b(e)>=(e+1)/2. Indeed take n=1 and M of order X. Every sampled term has absolute value 1. In particular include q=t^e with squarefree t<=Y=X^(1/b(e)); summing phi(t^e) gives >=Y^(e+1-o(1)). For example take primes t in [Y/2,Y] and use the standard Chebyshev prime count, or use positive lower density of squarefree integers in [1,Y] and phi(t)>=t^(1-o(1)). The purported right side is at most X^(2+eps), so b(e)>=(e+1)/2.

For P(x)=x^3 one further necessarily has b(e)>=floor(2e/3). Choose q=p^e, i=ceil(e/3), A=p^i[1,n], M=p^i n, X=p^b(e) and n a sufficiently large fixed power of p so M>=X. Each of the phi(q) terms has magnitude n. Comparing p^e n^8 to the purported M^eps n^7 (X^2+M X) and sending epsilon arbitrarily small forces e<=i+b(e). For the class of separable cubics the same test for P(x)=x^2(x+1), i=ceil(e/2), forces b(e)>=floor(e/2), already implied by the modulus count. Thus the exponents b_k above cannot be individually reduced for the specified all-sets sampling bound with this right side. Different input-dependent inequalities or different target exponents are not ruled out.

## 8. Pair-defect sieve on a separate, larger Farey family

For any finite set S of moduli <=M^K and Q=max S,

    sum_{q in S} sum_{a(q)}* |F_u(a/q)|^8
       << M^eps (n^6 sum_{q in S}q + Q n^8).

Indeed bound the fourth power by n^4 and expand the remaining fourth over *all* numerators. Quadruples with exact pair defect 0 cost at most M^eps n^2 for each modulus before multiplying by q: nonzero P(x)-P(y)=v has O_P(tau(|v|)) representations, since x-y divides v and for each prescribed nonzero difference one solves a nonconstant quadratic. The zero differences cost <=3n (each value has at most 3 roots); sum of the squared nonzero representation counts is <=M^eps n^2. A nonzero pair defect t has |t|<=O_P(M^3), and at most M^eps admissible moduli divide it, with weights each <=Q. Absolute coefficients are at most one. Dyadic integration therefore pays variable widths R/(q M^3) for every q<=R whenever R<=min(M^(3/2)/sqrt(n), M^3/n^3). In particular the union q<=M^(5/4), ||alpha-a/q||<=M^(5/4)/(qM^3), is paid at the sharp target for n~sqrt(M). Its nominal total measure is O(M^-1/2). This is separate from the powerful-denominator family (8); take the union of both results.

There is also an exact quadrature viewpoint: the primitive sum at all q<=Q, common offset beta, differs from (sum_{q<=Q}phi(q)) times the true continuous eighth moment by at most M^eps Q n^8. Expand the eight-root defects, separate t=0, use the bound |c_q(t)|<=gcd(q,t) for a Ramanujan sum and sum_{q<=Q}gcd(q,t)<=Q tau(|t|) for t!=0. Thus averaging Q>=n^3 rational samples up to this denominator scale recovers the continuous quantity within O(M^eps n^5), but bounding that average remains a real problem.
