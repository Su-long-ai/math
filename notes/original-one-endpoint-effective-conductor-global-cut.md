# One compressed endpoint suffices for the common-conductor scalar cut

**New global reduction, not unrestricted closure.** This strengthens the all-four-endpoint effective-conductor criterion in [large-common-conductor-scalar-cut](https://github.com/Su-long-ai/math/blob/main/notes/large-common-conductor-scalar-cut.md), using the actual hereditary maximization in [hereditary-scalar-gcd-pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md). No independence of the two chords or of the attaching moduli is assumed.

Let f(x)=x^3+k*x be the fixed integral depressed cubic, on the injective strictly positive tail A, n=|A|, M<=n^C. Write T=E8(A)=K n^(5+kappa), where
    E8(B)<=K |B|^(5+kappa) for every B subset A.
Assume T>=n^(5+delta), with 0<kappa<delta. All chord coefficients below count actual ordered distinct endpoints; if original admissible nonnegative weights are <=1, their marked counts are dominated by these counts. Write L=M^o(1), with slack in all fixed positive exponents. Exact zero chord / zero level sectors are paid separately.

## 1. Effective compression below full height

For a score cell f(x)=c mod m and each p^e||m use the literal compressed residue disc and precision from the cited effective-conductor note:
    j=min{h>=0: v_p(f'(x))+h>=e, v_p(3x)+2h>=e, 3h>=e},
    D=min(2j+v_p(3x),3j),
    T_p=max(j,D-v_p(f'(x))),
    Q_m(x)=product_(p^e||m) p^T_p.
These quantities and the precision are constant on the corresponding minimal residue disc. Each score cell is a union of at most 3^omega(m) global CRT rows, by that note's nearest-root/disc argument. For any contributing nonzero chord m has polynomial height. Fix 0<=eta<delta-kappa. In the score cell H_(m,c) retain the eligible subset
    C_(m,c)={x in H_(m,c): Q_m(x)>= M/n^eta}.
An arbitrary subset of C_(m,c) has the following coefficient-uniform moment estimate:
    E8(C') <= L n^eta |C'|^5.                            (1)
Indeed, split into its at most L literal CRT rows. On one such row, a fixed sum W of three cubic scores pins the actual sum S of the three roots modulo Q_m. Taylor expansion at the chosen residue centres is valid separately at each prime exactly as in the cited effective cut. Consequently there are O(1+M/Q_m)<=O(n^eta) possible S. For each, the positive-tail identity
    3(x+y)(x+z)(y+z)=S^3+k*S-W
has a nonzero right side, and three-factor signed divisors give L ordered triples. The sixth moment is at most L n^eta |row|^3; multiplying by the trivial square of the sup norm gives the eighth moment L n^eta |row|^5. Minkowski across L rows costs only another subpower factor and proves (1). This argument permits arbitrary ramification; it does not equate Q_m with m^2 when the derivative is singular. For a regular root Q_m=m^2, so m>=sqrt(M/n^eta) suffices.

Since K>=n^(delta-kappa), (1) is a uniform improvement over the hereditary bound even for a singleton. Put g=delta-kappa-eta>0. Then
    E8(C') <= L n^(-g) K |C'|^(5+kappa).                 (2)
There is no extra maximum-cell-size assumption.

## 2. One-eligible-endpoint polynomial and exact attachment

Put S_B(theta)=sum_(x in B) e(theta*f(x)). Define the actual chord polynomials
    G_m = sum_c (|S_H|^2-|H|),
    F_m = sum_c (S_C conjugate(S_H)-|C|),
where H=H_(m,c), C=C_(m,c). Ignore |H|<=1; their off-diagonal polynomials vanish. The coefficients of G_m are counts of unequal chords with m dividing their score; the coefficients of F_m are counts with the additional condition that the **first endpoint alone** is eligible. The reverse orientation is conjugate(F_m). Neither F_m nor its complex conjugate is asserted pointwise nonnegative. Their coefficients are nonnegative and all norm estimates use absolute values.

Write s_c=|H|, a_c=|C| and W_m=sum_c s_c(s_c-1). By Holder, injectivity and the L2 norm, the diagonal subtraction a_c is at most ||S_C||_8 ||S_H||_8. Thus (2) and the hereditary upper give
    ||F_m||_4 <= 2 L n^(-g/8) K^(1/4) sum_(s_c>=2) (a_c*s_c)^((5+kappa)/8)
              <= 2 L n^(-g/8) K^(1/4) sum_(s_c>=2) s_c^((5+kappa)/4).
The same without n^(-g/8) holds for G_m. Using
    (sum s_c^(5/4))^4 <= (sum s_c)^3 sum s_c^2 <= 2 n^3 W_m,
and s_c^kappa<=n^kappa, yields
    ||F_m||_4^4 <= L n^(-g/2) K n^(3+kappa) W_m,
    ||G_m||_4^4 <= L K n^(3+kappa) W_m.
Every actual distinct pair attaches only divisor-many m since f(x)-f(y)!=0, hence sum_m W_m<=L n^2. Summing gives
    sum_m ||F_m||_4^4 <= L T n^(-g/2),
    sum_m ||G_m||_4^4 <= L T.                            (3)

Mark any true scalar octet with two vertex-disjoint opposite-sign chords whose nonzero scores have a common divisor m, and **at least one of the four endpoints** has Q_m(x)>=M/n^eta. Reorient and relabel the boundedly many physical slots so that the marked two-chord block is counted by F_m G_m. This is an exact re-pairing of the scalar equality, not a new sampling law. For its nonzero signed total l, every eligible m divides l. Divisor-Cauchy, Parseval, (3) and Cauchy over moduli therefore give
    sum_(l!=0) (sum_m [e_l](F_m G_m))^2
      <= L sum_m ||F_m G_m||_2^2
      <= L T n^(-g/4).
The actual union count has coefficients at most this labelled sum. Pairing with the unrestricted opposite block by Cauchy costs at most sqrt(T). At l=0 use the ordinary true binary divisor bound to charge the complete zero-level octets by L n^4, not a free sum over all m. Hence the total original marked mass is
    <= L T n^(-g/8) + L n^4.                            (4)
For any fixed g>0 this is power-small. This removes a substantially larger sector than requiring all four endpoints to have effective precision above the full height. A single regular endpoint and m>=sqrt(M/n^eta) already suffice, even if the other three roots are ramified.

## 3. One chord, no second mark, on a short genuine global menu

Let J be any set of at most J0 actual moduli chosen using the whole A but before a measured octet. The same proof supplies a direct single-chord upper, without m|a four-block level:
    ||sum_(m in J) F_m||_4
         <= J0^(3/4) (sum_m ||F_m||_4^4)^(1/4)
         <= L J0^(3/4) T^(1/4) n^(-g/8).
Pair with the other three unrestricted chord polynomials (each ||S_A conjugate(S_A)||_4=T^(1/4)). After bounded slot choices,
    marked single-chord original mass <= L T J0^(3/4) n^(-g/8).       (5)
It is power-small whenever J0<=n^(g/6-epsilon). Thus an eligible endpoint on even one true chord is removed if its modulus belongs to a genuinely preassigned short global list. No code of the other three chords is supplied.

One important concrete list comes from the original hereditary hot-cell lemma. For fixed sigma>0 let H be the moduli for which some score cell has more than n^(1-sigma) actual roots. This is a source-independent set computed from A, and |H|<=L n^(2sigma) by the same distinct-pair divisor incidence. Choose 0<sigma<g/12 with slack. Equation (5) then deletes every octet with an eligible endpoint on a chord carrying ANY m in H, even when the actual chord is itself in a different, cold cell and no second chord has that divisor. The older paired small-cell argument remains applicable to arbitrary m outside H when two disjoint chords carry m. These two statements use the same hereditary A and original unrenormalized octet count.

## 4. Consequence for the fresh-support pricing route

On the common surviving physical mass one may simultaneously exclude:
- every shared modulus outside H on two disjoint opposite-sign chords (old hereditary cut);
- every common modulus with one eligible endpoint, irrespective of H (4);
- every single chord carrying a modulus in H with one eligible endpoint (5).

For example every regular prime p>=sqrt(M/n^eta) in H is now absent as a divisor of a surviving opposite-sign score chord, unless BOTH endpoints are critical at p. This improves the hot-name bookkeeping for the actual reduced-secant and full-word support receivers. It is not a short menu for the remaining private prime names: cold primes can occur on a single chord, and small effective conductors may survive. In particular this theorem does not discard arbitrary smooth support or supply a second independent congruence. The unrestricted E8 remains OPEN.

## Provenance

The compressed-disc construction and original two-chord divisor attachment are inherited from the cited repository notes. The new step is using a mixed eligible/full binary chord polynomial with the hereditary gain on just one endpoint, together with the weaker precision threshold and a genuinely global one-chord menu estimate. No new external theorem is needed.