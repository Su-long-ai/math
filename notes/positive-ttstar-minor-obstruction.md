# A genuine sparse-level obstruction to positive ambient Tomas–Stein minor-arc absorption

## Statement and purpose

Let K_{w,M}(alpha)=sum_{x in Z} w(x/M)e(alpha x^3), with any fixed bounded nonnegative cutoff supported on [-C,C] and >=1 on [0,1]. The sharp [1,M] cutoff is allowed separately. Fix, for example, 0<delta<1/4, and along large primes p choose primes t about p^delta (Bertrand), excluding 2,3,p. Write M=p^2. There exist positive unweighted A subset [1,M] with n=|A| about p and levels V about p/t (in particular n^(3/4)<<V<<n) such that for the **entire actual** E={alpha:|sum_{x in A}e(alpha x^3)|>=V},

    integral_{alpha,beta in E; alpha-beta not in U} |K_{w,M}(alpha-beta)| d alpha d beta
       >> (p/t)|E|^2.                                                  (A)

Here U is precisely the union of two previously payable measured-frequency sets:
(i) reduced a/u with u<=R=M^(5/4), radii R/(u M^3);
(ii) D_3(u)<=M, radii 1/(M^2 D_3(u)), D_3 as in the companion note.
At the same time (V^2/n)|E|^2 is of order (p/t^2)|E|^2. Thus a putative universal minor part bound small enough to absorb into the Tomas–Stein threshold fails by a POWER, even on the exact high level of a genuinely positive critical set. No claim is made that its total eighth moment exceeds n^5; this construction specifically obstructs the ambient *absolute* kernel argument. It does not rule out signed kernels, hereditary extremal-set information or subtracting dilute resonant subsets.

Henriot and Hughes, Math. Ann. (2018), Theorem 4.1 and Proposition 4.5, arXiv:1610.03984, https://arxiv.org/pdf/1610.03984 ; https://doi.org/10.1007/s00208-018-1650-7 . For cubes the truncated estimate requires V>M^(3/8+eps)||1_A||_2=M^(3/8+eps)sqrt(n). At n~sqrt(M) that is M^(5/8+eps)>n. In their absolute Tomas–Stein kernel form the diagonal scale is V^2/||1_A||_2^2; the threshold is not V^2 alone. Our proof tests the required improvement on the sparse scale. The divisor fourth moment pays |F_A|<=n^(3/4) because its fourth power there is <=n^3; (A) lies strictly in the remaining amplitude interval.

## 1. Full superlevel set of an actual unweighted input

Put H=pt, q=H^3, m=floor(M/H), C0={H,2H,...,mH}. Its exponential sum is f_m(q alpha), where f_m(b)=sum_{1<=r<=m} e(b r^3). Add a subset of [1,M] outside C0, by choosing each root independently with probability 1/p. There is a deterministic realization with the number of padding roots between p/2 and 2p and with

    sup_alpha |sum_{x in padding} e(alpha x^3) - p^-1 sum_{x not in C0,1<=x<=M} e(alpha x^3)|
           << sqrt(p log M).

For completeness apply the standard Bernstein bound for bounded independent centered real variables (and separately imaginary parts) at each point of an M^-6 net; their total variance at any point is <=M/p=p. The probability of exceeding a sufficiently large fixed multiple of sqrt(p log M) on the net is o(1) by union bound. The derivative in absolute value is at most 2pi M^4, so passing to the circle adds o(1). The cardinality conclusion follows by the same concentration at zero. Equivalently this tail bound follows by the elementary exponential moment estimate E(exp(s(X-EX)))<=exp(O(s^2 Var X)) for |X-EX|<=1, |s|<=1/2, followed by Markov.

Let F=F_A and K_0(alpha)=sum_{1<=x<=M}e(alpha x^3). Put d=m/log(M)^2, and define B={|K_0|>p d/4}. Since sqrt(p log M)+m/p=o(d), outside B one has |F-f_m(q alpha)|<=d. Hua's classical eighth moment on the full interval, equivalently Hughes–Wooley's Theorem 4.1 with the full set, gives

    |B| <<_eps M^eps M^5 /(p d)^8 << p^(-6+eps)t^8

with logs absorbed. See https://doi.org/10.1093/imrn/rnab113 (Hughes and Wooley, "Discrete Restriction for (x,x^3) and Related Topics"); author PDF https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf . No arbitrary-set cubic eighth conjecture is used here.

We give a short elementary near-one inverse for this *complete small root interval*. For any sufficiently small fixed eta>0, |f_m(b)|>=(1-eta)m implies ||b||<<eta^(1/4)/m^3 for all sufficiently large m. Choose a unit z in the direction of the mean. All but 2 sqrt(eta)m terms e(b r^3) have distance <=eta^(1/4) from z, by mean square. Write L=floor(m/8). For EVERY triple 1<=h_1,h_2,h_3<=L, there is an x with all eight roots x+sum eps_i h_i in [1,m] and good: at least m-3L candidate x, and at most 16 sqrt(eta)m disallowed by the union bound. The alternating product of the eight phases is within 8 eta^(1/4) of 1, so ||6b h_1h_2h_3||<<eta^(1/4). If ||j theta||<=u<1/4 for every 1<=j<=L then ||theta||<=u/L. Indeed the representatives in [-u,u] of successive multiples have increments of absolute value <=2u; since the first increment has magnitude <=u and 3u<1, no increment can differ from it by a nonzero integer. Applying this three times gives ||6b||<<eta^(1/4)/m^3. Finally r^3=r mod 6, so f_m(a/6)=O(1) if 6 does not divide a; changing its argument by O(eta^(1/4)/m^3) changes it by at most O(eta^(1/4)m). Thus b must be near 0 modulo one.

Fix sufficiently small eta depending only on C,w, and take V=(1-eta)m. Write E_-={|f_m(q alpha)|>=V+d}, E_+={|f_m(q alpha)|>=V-d}. We have E_- minus B subset E subset E_+ union B. Both |E_+| and |E_-| are comparable (constants depending on eta) to m^-3: the upper by the preceding inverse; the lower by the interval ||q alpha||<=c_eta/m^3 and direct alignment. In particular |B|=o(m^-3) and |E| is comparable to |E_-|. For alpha,beta in E_-, the normalized angles b=q alpha, b'=q beta satisfy ||b-b'||<<eta^(1/4)m^-3. Choose their near-zero representatives. This conclusion concerns core phases, not the locations of arbitrary high levels.

## 2. Ambient kernel on actual near-periodic differences

For theta=b-b' as above, consider K_j=K_{w,M}((j+theta)/q), j mod q. The identity c_{l^3}(x^3)/phi(l^3)=1 if l|x and 0 otherwise for prime l=p,t, followed by CRT, gives exactly

    (1/phi(q)) sum_{(j,q)=1} K_j = sum_{H|x} w(x/M)e(theta (x/H)^3).

Thus the modulus of this mean is >>_w m: each |x/H|<=C(M/H)<=2Cm, and eta was chosen so small that all the phases have positive real part >=0.9, while w is nonnegative and >=1 for the m positive multiples in [1,M]. The sharp cutoff gives the same conclusion.

Uniformly for *all real* theta the complete-grid RMS is O_w(p). Orthogonality bounds its square by a fixed constant times the number of pairs |x|,|y|<=CM with x^3=y^3 mod (pt)^3. If p does not divide x, p does not divide y and y lies in <=3 residues mod p^3, by the nonsingular cubic-fibre bound. For large p this modulus exceeds the box's diameter, giving O_C(p^2) pairs. Otherwise write x=px',y=py' with |x'|,|y'|<=Cp. When t does not divide x', there are <=3 residue classes for y' modulo t^3 and hence O_C(p(1+p/t^3)) pairs. When t divides x' both variables are multiples of pt, giving O_C((p/t+1)^2). This proves the RMS assertion with an absolute implied constant depending on the smooth cutoff.

**A uniform shifted-grid count for U.** If a rational band of radius w_u around all reduced a/u is tested against (j+theta)/q, then at most O(q u w_u+gcd(q,u)) pairs (a,j) can hit: after subtracting theta/q, the unshifted full grid differences are spaced gcd(q,u)/(qu) with this gcd as multiplicity. This works for any shift. Nominal total width sum_{u} u w_u for our U is O(p^(-1+eps)): for (i) it is O(R^2/M^3)=O(1/p); for (ii) it is O(M^(-1+eps)) by section 7 of the companion note.

For (i), sum_{u<=R}gcd(q,u)<=R tau(q)=O(R), since q=p^3t^3 has exactly 16 divisors. For (ii), write u=p^e t^f v, (v,pt)=1. Then e<=3 since D_3(p^4)>M; when e=3 only u=p^3 fits. For e<=2, bound the number of v by O_eps(M^eps M/(p^b(e)t^b(f))) using the h=1 counting estimate from section 7. Multiply by the gcd p^min(e,3)t^min(f,3) and sum. Since f=O(log M), min(f,3)-b(f)<=1 and e-b(e)<=1/2, these u contribute O(p^(5/2+eps)t) in total. The single e=3 modulus contributes p^3. Hence the fraction of all grid points in U is at most

    O_eps(p^(-1+eps)+R/q + t^-3 + p^(-1/2+eps)t^-2) = o(t^-2).

The epsilon can be chosen small once delta is fixed. There is no assumption about the rationality of theta. By Cauchy-Schwarz and the RMS bound, U can remove at most o(p/t) from the mean absolute value over primitive j (phi(q)/q tends to one). Therefore, uniformly for our b,b',

    (1/q) sum_{j(q): (j+theta)/q not in U} |K_j| >>_w m.            (B)

Integrating (B) over E_- twice is legitimate: condition on b=q alpha and b'=q beta. Membership in E_- only sees these normalized coordinates, and the difference of the two separate uniform lift indices is uniform j mod q. Thus the left side of (A) with E_- in place of E is >>m|E_-|^2. Removing pairs for which an endpoint belongs to B costs at most 2||K||_infty |B||E_-| <<_w M |B| |E_-|. Relative to m |E_-|^2 this is O_eps(M |B| m^2)=O_eps(p^(-2+eps)t^6)=o(1). Since E_- minus B subset E and |E| is comparable to |E_-|, (A) follows.

**The obstruction survives taking real sets rather than coefficient phases:** the padding is ordinary membership, not independent signs in F. No sampling approximation or numerical conjecture enters. Conversely its *source* is a much smaller root set C0, of size m about n/t, that coherently supplies nearly all the tested amplitude. An extremal proof could try to exclude this mechanism only **at levels carrying a fixed share of the full excess**; it need not control the ambient minor form for every arbitrary level of every arbitrary set.

## 3. The signs and the actual sparse kernel do not repair an arbitrary-level TT* test

With a smaller fixed delta, e.g. delta=1/20, the example also satisfies

    Re integral_{E x E; alpha-beta not in U} K(alpha-beta)
                overline{g(alpha)} g(beta) d alpha d beta >> m |E|^2, (C)

where g on E is the actual phase F_A/|F_A| (and zero elsewhere). This holds both for the preceding nonnegative ambient K_{w,M} and for the actual sparse kernel K=F_A. The cutoff is on a symmetric set U; in particular the signed form is real. This is not a statement about a hypothetical hereditary maximizer B: the smaller core of this actual A is *exactly* what makes its signed dual form unusually large.

Here are details to avoid mistaking the lower bound for a consequence of a lower bound on an absolute form. Set d=m/t^2, still much greater than sqrt(p log M), and retain the same V=(1-eta)m. Now |B|<<p^(-6+eps)t^24 and M |B| m^2<<p^(-2+eps)t^22=o(1). Set E0={|f_m(q alpha)|>=V}, g0=1_{E0} f_m(q alpha)/|f_m(q alpha)|. The q-periodic shell S={abs(|f_m(q alpha)|-V)<=d} has measure O_eta((d/m)m^-3). Indeed write b=m^3 times the small representative of q alpha and

    D(b)=|f_m(b/m^3)|^2/m^2
        =m^-2 sum_{u,v<=m} cos(2pi b ((u/m)^3-(v/m)^3)).

For small positive b, -D'(b) is comparable to b uniformly in m, since sin(z) is comparable to z on the given range and the pair average of ((u/m)^3-(v/m)^3)^2 is bounded above and away from zero. In this neighborhood 1-D(b) is comparable to b^2. By the near-one inverse there are no other possible near-level points; at threshold b is thus in a fixed range comparable to sqrt(eta), with either sign. The mean value theorem gives the asserted width. The phases of g0 on E0 are within O(eta^(1/4)) of 1, since all phases of its defining root sum have that property. Choose eta sufficiently small relative to the fixed support of w.

For normalized angles of E0, the signed mean over the FULL j grid, before removing U, is exactly sum_{H|x} w(x/M)e(theta (x/H)^3) by ordinary orthogonality. This sum lies in a narrow cone around the positive axis and has modulus >>m. The uniform grid RMS argument of section 2 shows removing U changes this mean by o(m) in absolute value. Multiplying by the two g0 phases thus leaves its real part >>m. Integration shows (C) with g0 in place of g. This step does not exchange a signed integral with the integral of the absolute value.

Finally outside the bad set B we have

    |g-g0| <= C (d/m) 1_{E_+} + 2 1_S.

Pairs with an endpoint in B cost O(M |B| (|E_+|+|B|))=o(m |E0|^2) in changing the signed form. For the remaining pairs, each periodic shell or phase-error integral times 1_{E_+} can be estimated using the full shifted-grid bound (1/q)sum_j |K_j|<<p. Since E_+,S are q-periodic, the cost is O(p[(d/m)|E_+|+|S|]|E_+|)=O(p(d/m)|E0|^2)=o(m |E0|^2). This proves (C) for the genuine entire E and its phases. For the sparse K=F_A, the orthogonality signed mean is exactly the sum on the m core multiples (all positive multiples of H up to M already belong to C0); the same RMS bound follows from the unchanged upper count of modular collisions. All other bounds used above persist.
