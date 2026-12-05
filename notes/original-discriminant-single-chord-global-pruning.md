# Single-chord global pruning of discriminant-supported conductors

Continuation of [the one-eligible-endpoint global cut](original-one-endpoint-effective-conductor-global-cut.md). This addresses the ramified exception even when a modulus occurs on only one original opposite-sign chord. The unrestricted scalar E8 remains OPEN.

Use the actual hereditary A and notation T=K n^(5+kappa)>=n^(5+delta), M<=n^C, and f(x)=x^3+k*x. Define the actual score discriminant polynomial
    J(x)=27 f(x)^2+4k^3=(3x^2+k)^2(3x^2+4k).
Delete the O_k(1) actual roots with J(x)=0. Their total collision contribution is at most L T^(3/4) E4(A)^(1/4) by Holder on the seven remaining slots (or direct interpolation of the seventh absolute moment), hence at most L T n^(-3/4) when T>=n^5. We do not assume that the surviving hereditary property is inherited by a new optimizing set; the rest of the estimates use the original A and simply ignore these finitely many roots in marked chord polynomials.

For any positive modulus m>=2 let
    B_m={x in A: J(x)!=0, m|J(x)}, b_m=|B_m|.
Every actual x contributes to at most L of these sets by the ordinary divisor bound. Hence
    sum_m b_m <= L n.                                   (1)
This is a **linear**, not quadratic, total membership budget, and holds for composites, prime powers, and small moduli. It concerns the true integer discriminant, not just a modular root count.

If m|f(x)-f(y) and m|J(x), then m|J(y). Thus any live score chord carrying a full discriminant-supported modulus has both endpoints in B_m. We may overcount by all the off-diagonal ordered chords of B_m, ignoring the extra score coincidence. Let U_m=|S_Bm|^2-b_m (nonnegative Fourier coefficients).

## 1. All cold discriminant moduli are removable with one chord

For a fixed sigma>0, call m cold when b_m<=n^(1-sigma). By the hereditary bound and injectivity,
    ||U_m||_4 <= 2 E8(B_m)^(1/4)
              <= 2 K^(1/4) b_m^((5+kappa)/4).
Consequently by Minkowski and (1),
    ||sum_(m cold) U_m||_4
       <= 2 K^(1/4) n^((1-sigma)(1+kappa)/4) sum_m b_m
       <= L T^(1/4) n^(-sigma(1+kappa)/4).
Pairing this positive-coefficient majorant with the other three unrestricted actual chord polynomials and Holder bounds the **original** octets with even one such marked chord by
    L T n^(-sigma(1+kappa)/4).
There is no common-divisor assumption on a second chord, no free assignment of a pair label after conditioning, and no sum over a normalized law per m. The unweighted original count dominates any retained nonnegative row-product weights <=1.

The remaining hot discriminant modulus list
    H_J={m:b_m>n^(1-sigma)}
has size <=L n^sigma by (1), stronger than the n^(2sigma) hot score-cell list from the paired-divisor theorem. Thus any discriminant-supported conductor that survives on a single chord must come from a very short **genuinely global** list, on a fixed-power excess. The list is computable from A alone.

In particular if p divides f(x)-f(y) and f'(x), then p divides J(x), hence both endpoints are in B_p. This is valid at all primes including 2,3, because the factorization is an exact integer identity. The same conclusion applies to the full gcd of a score divisor with J(x), not just its prime names. It does not imply that a general composite score divisor m divides J(x) merely because gcd(m,f'(x))>1.

## 2. All high-compression discriminant rows are removable regardless of menu size

Suppose a family of B_m can be covered by <=L actual affine residue classes of normalized index span <=D. Then on each class C of size s the coefficient-uniform cubic layer estimate is
    E8(C) <= L (1+D) s^4.
One can obtain this directly by the ordinary-defect foliation and fixed-sum cubic identity in [large-prime-chord-cut](https://github.com/Su-long-ai/math/blob/main/notes/large-prime-chord-cut.md); the transformed polynomial f(r+qz) has polynomial-height integral coefficients. Alternatively the peer's sumset refinement of Hughes--Wooley gives the same estimate, once its coefficient uniformity is justified by that elementary divisor identity. Minkowski across the actual residue classes gives E8(B_m)<=L(1+D)b_m^4 (using a disjoint partition, not duplicated roots).

For any such family, whether hot or cold, (1) therefore gives
    ||sum U_m||_4 <= L (1+D)^(1/4) n.
If D<=n^(1+eta) with eta<delta, the one-mark original mass is
    <= L T^(3/4) n^((5+eta)/4)
    <= L T n^(-(delta-eta)/4).
The total number of moduli is not charged: the linear endpoint-membership budget pays it.

Concrete prime case. For all primes p avoiding the fixed finite coefficient exceptions, B_p is covered by at most six actual raw residue classes (indeed at most four for k!=0, by the displayed factorization). Each such class has span <=O(1+M/p). Thus **all** original octets having a score chord divisible by a prime p>=M/n^(1+eta) at which either endpoint is critical are power-small for eta<delta, regardless of the number of eligible primes or the other endpoint's regularity. For k=0 the same assertion holds, with B_p just the zero raw class for p!=3. Fixed exceptional primes can be treated by their literal polynomial reduction; the high cutoff tends to infinity in the sparse regime where it is used.

Concrete composite case, k!=0. Restrict to m coprime to 6k. At every p^e||m the two quadratic factors in J are disjoint mod p, with simple roots: a common root would imply p|3k and a repeated root implies p|6k. Thus each eligible local row is specified either by a root of 3x^2+k modulo p^ceil(e/2), or by a root of 3x^2+4k modulo p^e. There are at most four such rows, and their raw moduli are at least p^ceil(e/2). CRT gives at most 4^omega(m)=L actual residue rows of modulus >=sqrt(m), possibly different moduli on different rows. Therefore D<=O(1+M/sqrt(m)). All discriminant-supported composite m coprime to 6k with m>=(M/n^(1+eta))^2 are removed on a single original chord by the preceding argument, with no smoothness hypothesis. For k=0, J=27x^6, and away from p=3 the corresponding raw modulus is product p^ceil(e/6)>=m^(1/6); the same statement uses the sixth power threshold. No assertion for a ramified composite whose whole modulus does not divide J is inferred.

## 3. Combine the actual hot lists, without changing the pair measure

Choose eta<delta-kappa and small sigma as in the previous one-eligible-endpoint theorem. Let H be the genuine global hot score-cell modulus set of that theorem. For primes
    p >= max(sqrt(M/n^eta), M/n^(1+eta)),
a single score chord with p in H is power-small in the original count:
* if at least one endpoint is regular, its effective precision is p^2>=M/n^eta, so use the short-list one-endpoint estimate;
* if a critical endpoint occurs, the discriminant high-compression estimate above applies even without H.

The critical case can actually use its smaller H_J list below the high-compression cutoff, provided that the remaining row geometry is paid separately. On the intersection of the original good stocks, **every score-prime of this high range is outside H** and cannot occur on two disjoint opposite-sign chords (by the existing hereditary paired pruning). This is a global restriction on actual prime names and critical endpoint exceptions. It narrows the large-prime support branch of the [full-word receiver](original-full-word-reversal-support-receiver.md) but still does not price the individual cold names. A prime appearing on one opposite-sign edge is not obliged to occur on another, and the product of small primes may remain large. No unrestricted scalar closure is claimed.

**Next:** exploit the hot-free private support structure in an incidence or entropy bound. Do not replace the original joint law with an independently sampled prime, and do not assert that a short menu for ramified names also bounds the number of regular cold names.
