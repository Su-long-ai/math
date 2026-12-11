# Two matched gap fields on the same cut: cross-ratio upper and an all-recut obstruction

On one actual balanced cut we can jointly pay two different matchings through their literal cross-ratio squareclass, without selecting one marginal field across partners. This still requires a field relation on the original rows. An explicit critical-height pure-cube family below shows that changing the cut or matching on a single actual octet need not supply large common kernels or a cross-ratio coincidence. Neither result closes the unrestricted scalar eighth moment.

## 1. Same balanced cut, both physical matchings

Let \(f(z)=z^3+\kappa z\) be the depressed fixed cubic, \(A\subset[-M,M]\cap\mathbb Z,\ n=|A|,\ L=M^{o(1)}\). On an actual positive-role pair \(a,b\) and negative-role pair \(x,y\), fix the unchanged exact score
\[
  c=f(a)+f(b)-f(x)-f(y)\ne0.
\]
Use both directed true matchings (all four cross gaps nonzero),
\[
  r=a-x,\quad s=b-y,\quad u=a-y,\quad v=b-x.
\]
Both have ordinary closure \(r+s=u+v\). The literal two-by-two subtraction and class relations are
\[
      rs-uv=(a-b)(x-y),\qquad
      D_1=\operatorname{sf}(rs),\quad D_2=\operatorname{sf}(uv),\quad
      H=\operatorname{sf}(D_1D_2)=[rs/(uv)] .
\]
Here \(\operatorname{sf}\) is the signed squarefree representative, and the displayed square brackets denote its squareclass. In particular \(G_0=\gcd(|D_1|,|D_2|)\mid(a-b)(x-y)\) and
\[
                    |D_1D_2|=|H|G_0^2.
\]
It is not legitimate to assert \(G_0\mid c\) from this. The separate raw gcd's within each matching do divide \(c\). Pairing two quartets at the same \(c\) gives the original eight-root equality.

At fixed data \((c,D_1,D_2)\), choose the matching with larger \(\mathcal D=\max(|D_1|,|D_2|)\), and inside it choose the gap with larger reduced signed squarefree coefficient magnitude. The [original one-gap field menu and raw-gap energy](https://github.com/Su-long-ai/math/blob/90759b32991e81680d6b552661e6c4f838268550/notes/support-global-quadratic-gap-field-overlap.md) put the actual selected label in a menu of at most \(L\sqrt M\,\mathcal D^{-1/4}\) names. There are just four possible physical roles; fixing any one of those gaps and pairing equal-\(c\) rows costs \(Ln^4\) globally by the same raw-gap factorization (the other true gap in that matching supplies the opposite chord). Hence for genuine row counts \(N(c;D_1,D_2)\) the direct **two-match** Cauchy estimate is
\[
       \sum_{c\ne0,D_1,D_2}
       \mathcal D^{1/4}N(c;D_1,D_2)^2\ll Ln^4\sqrt M .
       \tag{1}
\]
Each actual row chooses only one of its four gaps. Summing its disjoint field bins cannot cost more than the whole actual single-gap energy. This does not compare two separately supplied geometric stocks.

If only the joint cross-ratio class \(H\) and \(G_0\le G\) are given, the constituent ordered pair \((D_1,D_2)\) is not unique. At fixed \(H,G_0\) there are at most \(L\) signed factorizations of their fixed product \(H G_0^2\), and
\(\mathcal D^{1/4}\ge |H|^{1/8}G_0^{1/4}\).
Weighted Cauchy on the true constituent fields and \(\sum_{m\le G}m^{-1/4}\ll G^{3/4}\) give
\[
       \boxed{\ \sum_{c\ne0,H}|H|^{1/8}N(c;H,G_0\le G)^2
                           \ll Ln^4\sqrt M\,G^{3/4}.\ }       \tag{2}
\]
Both (1) and (2) are unconditional and survive nonnegative actual row weights at most one. One may use the measured reduced gap scale instead of \(M\) by dyadic splitting as in the one-field proof.

In particular under subpower \(G\), an arbitrary partial injective match at each late \(c\) between the two rows' \(H\)-labels costs \(Ln^5\) at \(M\asymp n^2\), **even if all four individual field labels differ**. Multiplication in the signed squareclass group by any postselected class \(E_c\) is one such permutation. It gains \(|E_c|^{-1/16}\) since the two Cauchy weights in (2) put \((|HH'|)^{-1/16}\) at that edge and \(|HH'|\ge |E_c|\). With unequal caps \(G,G'\), the prefactor is \((GG')^{3/8}\). Any bounded-degree relation costs its Schur bound instead of a permutation's norm one. An injective matching on the complete \((D_1,D_2)\)-tuples can also use (1) directly, without any internal gcd cap. The result prices these genuine recut-related signatures; it does not supply an injective field graph on arbitrary pairs of original rows.

## 2. An exact affine family defeats all deterministic single-octet recuts

For pure cubes consider the actual binary linear forms
\[
\begin{array}{c|rrrr}
+ & 10t-u &21t+6u &22t+8u &24t+3u\\
- & 13t+5u &31t+8u & t+5u &14t-2u .
\end{array}                                                    \tag{3}
\]
Their common sum of cubes is
\[
  34733t^3+24438t^2u+7170tu^2+754u^3,
\]
but the original signed linear defect is \(18t\). Direct substitution, not a congruence, proves the equality. The plus and minus leading cube coefficients have no nonempty proper equal subsums (the exact test checks all signed subsets), so each proper score subsum is a nonzero binary cubic. The sixteen signed crossing gap forms \(X_i-Y_j\) have nonzero leading coefficients and all 120 of their pair determinants are nonzero. For example, any two gaps \(\ell_1(t,u)=a_1t+b_1u,\ \ell_2(t,u)=a_2t+b_2u\) satisfy
\[
 \gcd(|\ell_1|,|\ell_2|)\mid |\Delta|\gcd(t,u),\qquad
 \Delta=a_1b_2-a_2b_1\ne0.
\]
This follows by eliminating \(t\) and \(u\) separately. Thus on **primitive** parameter points every two distinct crossing factors have gcd bounded by a fixed constant, not by their growing heights. Primitivity is essential to this two-variable extension; in the one-variable family \(u=1\) it is automatic.

Take \(T\le t\le2T,\ 1\le u\le \lfloor T/100\rfloor\). All eight roots are positive and distinct, each crossing gap has magnitude \(\asymp T\), and the raw signed defect does not vanish. A positive constant fraction of these integer parameter pairs is primitive: the elementary Möbius sum gives a main term \(\operatorname{area}/\zeta(2)\) with \(O(T\log T)\) error in this fixed proportional rectangle. On all but \(O(T^{2-\epsilon/2})\) pairs, **each** of the sixteen gap values has squarefree kernel exceeding \(T^{1-\epsilon}\). Indeed for a single gap there are at most
\(\sum_{d\le T^{1-\epsilon}}O(\sqrt{T/d})=O(T^{1-\epsilon/2})\) exceptional integer values, and each affine line of fixed gap value meets the parameter box in \(O(T)\) pairs. The finitely many proper nonzero homogeneous cubics have only \(O(T)\) integer zeros each in this box (finitely many real projective directions), so those too can be removed. These estimates are separate from primitivity, so the residual good population is still \(\gg T^2\).

In every balanced split of the eight original positions into two quartets, and for every matching on each quartet, the four crossing edges used are distinct. Any particular field consequently has two gap factors with only bounded mutual gcd, and the two fields have only bounded gcd with each other. On every good pair simultaneously,
\[
 |D|,|D'|\gg T^{2-2\epsilon},\qquad
 \gcd(|D|,|D'|)\ll1,\qquad
 |\operatorname{sf}(DD')|\gg T^{4-4\epsilon}.
\]
The same observation for the **eight** crossing factors in both matchings on the two quartets shows that the four matching fields have disjoint prime support outside finitely many fixed primes; the two literal cross-ratio classes have sizes \(\gg T^{4-4\epsilon}\) and bounded gcd. None of these cuts has an incidence with the previous common-kernel payment threshold. In fact the physical overlap weight \(\sqrt{\gcd(|D|,|D'|)}/|DD'|^{1/8}\) is \(O(T^{-1/2+\epsilon/2})\) in **every** such cut. Off the finitely many fixed primes the gap kernels have distinct private primes, so even a parity coupling of these four literal fields is not forced by the exact Plücker/additive relation.

To realize this on one actual alphabet at critical cardinality, partition the two-parameter region into boxes of side \(\lfloor\sqrt{T}\rfloor\) (discard the \(O(T^{3/2})\) boundary). Some box has \(\gg T\) good parameter pairs. Let \(A\) be the union of the eight lists of actual integer values of (3) in this box. Each linear form spans \(O(\sqrt T)\) integer positions, some form alone is injective in \(t\) at fixed \(u\), and \(M\asymp T\). Thus \(n\asymp\sqrt T\), \(M\asymp n^2\). The two-dimensional parameter-to-octet map is injective because already \(10t-u\) and \(21t+6u\) have nonzero determinant. There are \(\gg n^2\) true eight-private-root octets on this one critical-size alphabet, each surviving the field-separation test in all balanced recuts. One may also use \(u=1\) and greedily choose \(\asymp\sqrt T\) good large \(t\)'s with no raw root shared across different selected records. This is a real per-record and positive-count **obstruction to automatic recut supply**, not an \(n^5\) counterexample, not evidence of excess within deep same-\(c\) stars, and not an obstruction to applying a late field relation separately to an entire \(c\)-population when such a relation is otherwise proved.

## Literature and computation boundary

The [earlier original global field-overlap estimate](https://github.com/Su-long-ai/math/blob/90759b32991e81680d6b552661e6c4f838268550/notes/support-global-quadratic-gap-field-overlap.md) must use the actual matched field inputs on the chosen cut. The [original squareclass-independence theorem](https://github.com/Su-long-ai/math/blob/d57a1a139818fea9b5e6755c1995a5d806e269f5/notes/original-rational-squareclass-independence-on-the-eight-roots.md) is an excess implication; it is compatible with this explicit unconditional family. [Lai–Wu v2](https://arxiv.org/abs/2611.32210v2) gives joint ordinary/cubic moment restrictions, not a Kummer field relation from the scalar equality. The [real GitHub regression](../experiments/support-all-recuts-disparate-gap-fields.py) found (3) by imposing invariance of a binary cubic under the integral order-three change \((t,u)\mapsto(-u,t-u)\) and searching the two necessary coefficient equations by a two-sum collision. The existence and all count statements above are arithmetic proofs once the displayed small coefficients are fixed; no numerical extrapolation from the fixture is used.

## Exact GitHub Actions receipt

[Run 48870443935, job 150285161307](https://github.com/Su-long-ai/math/actions/runs/48870443935/job/150285161307) passed at test commit `56704c41b41d71ef87e1c7db6cf167fd65771d14`. It verified the full small binary identity, all 120 crossing factor determinants and 144 oriented matched recuts at each of four actual integer parameters. The two-match Pluecker and signed class bookkeeping was tested in every cut. At parameter (t=143,u=1), the smallest individual physical field magnitude was 24,969 and the largest common part among complementary matched fields was 70. The smallest two-match cross-ratio magnitude was 266,766,969 and their largest opposite-cut common part was only 7. These exact values are a finite reproduction, not substitutes for the primitive two-dimensional counting proof.
