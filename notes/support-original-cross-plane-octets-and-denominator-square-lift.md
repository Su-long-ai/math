# Two genuine opposing quartets in one line-plane: original cross-plane bounds

Take a positive integer raw alphabet \(A\subset[1,M]\), \(|A|=n\), and \(f(x)=x^3+\kappa x\) with \(\kappa\in\mathbb Z\) fixed. Separate a fixed finite initial range if needed so \(f\) is positive on the alphabet. An original octet means two **actual** ordered quartets \(z,z'\) of the same exact score \(H\); each raw coordinate remains in \(A\). In this note both quartets belong to the **same rational affine two-plane** containing a line of the score-\(H\) hypersurface. It is not sufficient that the two true quartets are on two different planes of an envelope. The plane and line may be chosen separately after seeing both entire physical quartets, and there is no supplied plane menu.

* **Pure cubes, all such lines and all heights:** the total of these original cross-plane octets is \(M^{o(1)}n^5\).
* **Any fixed \(\kappa\), two-active lines:** the total is
  \[
                   \ll L n^5\big(1+(M/n^2)^{1/4}\big),\qquad L=M^{o(1)}.
  \]
  In particular at the critical height \(M\ll n^2\), it is \(Ln^5\) unconditionally. This uses neither an elliptic rank bound nor a bound on the height of line coefficients.
* **Any fixed \(\kappa\), parallel true chord:** if the true difference \(z-z'\) is parallel to the line (or even just satisfies \(\sum_i(z_i-z'_i)^3=0\)), the total is \(Ln^4\).

No source in this proof supplies the same plane on an arbitrary power share of the unrestricted population. The true single-line ellipse envelope can cover the whole level individually, as shown [previously](./support-nonparabolic-conic-envelope-obstruction-and-paid-raw-readouts.md); here the two real rows must share the same plane, which is the counting gain. [Hughes–Wooley](https://arxiv.org/pdf/1911.12262) and [Lai–Wu](https://arxiv.org/pdf/2611.32210) give related discrete restriction and chord-divisor results for *additional linear conservation on the original cubic scores*. Neither enforces this common-plane incidence; the arithmetic below uses a different denominator square tied to the actual opposing pair sums.

## 1. Small diagonal and singular branches, and the true \(Ln^4\) gap-cube branch

In a positive raw range the score is strictly convex on any nonconstant line. Consequently no same-score affine real line contains a positive point: in a neighbourhood of such a point the second derivative of the constant score along the line would be positive. A rational plane containing a line and a true positive point has cubic of exact degree three: with line direction \(D\) and actual point \(z\), the \(yw^2\) coefficient in plane coordinates along \(D\) and \(z-C\) is \(3\sum z_iD_i^2>0\). If its line plus residual plane cut has two distinct actual positive points, the residual conic cannot be degenerate: real line components contain none, and a conjugate pair of lines at most their unique real intersection. Thus it is absolutely irreducible, and the unique linear factor of the rational restriction is itself rational. The proof below therefore applies even if the hypothesis only gives a rational plane and a real affine line, with identical rows charged separately. A rational line can also be replaced by a line of rational direction if a plane is not initially known rational: two distinct true points and the direction span a rational plane unless parallel, which is already paid in the next paragraph.

Write \(d_i=z_i-z'_i\), \(m_i=z_i+z'_i>0\). Whenever \(\sum d_i^3=0\), exact score equality gives
\[
                   3\sum_i d_i m_i^2+4\kappa\sum_i d_i=0 .
\]
If all gaps are nonzero, select a same-sign pair of them as the last two slots (bounded choices). Fix the other two **entire physical cross pairs**, \(n^4\) choices. The remaining gap pair has a fixed nonzero sum of cubes, hence \(L\) choices by the binary cube factorization. Each such same-sign pair of coefficients on the remaining actual positive midpoints gives a definite nondegenerate binary quadratic equation, with nonzero right side if there is a real positive solution. It has \(L\) actual integer completions by the uniform quadratic norm bound. Exactly three nonzero gaps would violate FLT3. For two opposite gaps the equation makes their positive midpoints equal, giving the permutation diagonal; zero gaps are literal equality. This proves \(Ln^4\), including the parallel-chord case, and uses actual physical tuples throughout.

A useful fixed-line bound for later use is the following. For any one named score-\(H\) line and a fixed actual \(z\), there is only one plane spanned by it and \(z\). If the residual conic is nonsingular and nonparabolic it has \(L\) actual integer points, by a binary quadratic norm. For uniformity in arbitrarily high line coefficients, if there are at most two actual points the claim is immediate; otherwise three actual points are noncollinear by strict convexity and recover the rational plane with polynomial height. The binary norm bound on that plane is the one in [the initial plane note, §1](./support-positive-quartet-hadamard-plane-forecast-and-sharp-parabola.md). Thus a line menu of \(J\) per first true row costs at most \(LJ\) second rows, not \(LnJ\). A singular residual can never give two distinct positive points. For two-active lines, the full parabolic union is already \(Ln^5\) for every \(\kappa\) by the [two-active classification](./support-positive-quartet-hadamard-plane-forecast-and-sharp-parabola.md#5-unmarked-global-charge-for-the-entire-two-active-parabolic-family), where the Euler rigidity recovers the center in half-integers. For pure cubes the unconditional bound for all rational parabolas holds [over all lines](./support-pure-cubic-all-unmarked-parabolic-slices.md).

## 2. Pure same-plane theorem over all lines and heights

A four-active rational line belongs to the already proved pure \(L\)-line catalogue at fixed \(H\). For each line the preceding fixed-plane bound gives \(L m_H\) pairs of physical rows in the same nonsingular nonparabolic plane, with no extra \(n\). The parabolic and diagonal terms have already been paid.

For a two-active rational line permute it to \((w,-w,C,D)\). Project an actual row to its three coordinates \((s,b,c)=(z_1+z_2,z_3,z_4)\). Its same-plane opposite row projects to \((t,b',c')\); both and the image of the line \((0,C,D)\) are collinear. If \(s=t>0\) their projections must coincide, since a line with first coordinate fixed \(s>0\) cannot meet the hyperplane of first coordinate zero. When projections coincide the equal score of the active pair with fixed positive sum determines its two entries up to order, so these octets are diagonal and cost \(O(n^4)\). For \(s\ne t\) there is exactly one projected intercept,
\[
                 C=b+\frac{s}{s-t}(b'-b),\qquad
                 D=c+\frac{s}{s-t}(c'-c).                              \tag{3}
\]
These rational coordinates have polynomial height, generated by the **two actual** opposing physical rows. In the pure case \(C^3+D^3=H\), so the [pure bounded-height twist estimate](./support-paired-direction-parabolic-envelope-and-twist-rank.md#3-pure-cubic-intercept-catalogue-without-predictions) gives \(L\) possible such lines for this \(H\). This is the height step for the unbounded two-active line family; it would not be valid if only one of the two physical rows were required to lie on the plane. Summing the paired-row line bound over \(H\), with \(\sum_Hm_H=n^4\), proves the pure assertion.

## 3. Two-active nonpure lines: an original square-lifted denominator bound

Keep the genuine notation (3), fix one true active root \(a=z_1\), and write \(\delta=(b'-b,c'-c)\). If \(\delta_1+\delta_2=0\), the inactive raw pair sums agree. There are \(O(n^3)\) choices for the four inactive true roots, since any three determine the fourth. For each such choice the active original cubic pair difference is fixed. Its four-root count is at most \(L n^2\): the positive binary score representation is \(L\) by factorization, and Cauchy–Schwarz bounds an additive translate of its squared multiplicities by its zero-translate norm \(L n^2\). Thus this case costs \(Ln^5\) without geometry. We may assume \(\delta_1+\delta_2\ne0\), so \(g=\gcd(|\delta_1|,|\delta_2|)>0,\ e_i=\delta_i/g\) are primitive and \(E_3=e_1^3+e_2^3\ne0\).

Put \(w=s-t\ne0\), \(u=\gcd(s,|w|),\ S=s/u>0,\ W=w/u\), with \(\gcd(S,W)=1\). Let \(g_0=\gcd(g,|W|)\), \(q=|W|/g_0\), \(h=g/g_0\). Then \(\gcd(h,q)=1\), and \(k=\operatorname{sgn}(W) hS\) is coprime to \(q\). The true intercepts are \(C=b+e_1 k/q,\ D=c+e_2 k/q\), of simultaneous reduced denominator exactly \(q\), using primitiveness of \((e_1,e_2)\). Define
\[
 E_2=3(be_1^2+ce_2^2)>0,\qquad E_1=(3b^2+\kappa)e_1+(3c^2+\kappa)e_2.
\]
At the actual line score, \(f(C)+f(D)-f(b)-f(c)=f(a)+f(s-a)\) is an integer. Multiplying by \(q^3\) and using \(k\) a unit modulo it first gives \(q\mid E_3\) and then
\[
              (E_3/q)k^2+E_2 k+E_1 q\equiv0\pmod {q^2}.           \tag{4}
\]

**Which primes are good is determined by the whole first quartet, before choosing the second.** Let \(q_\mathrm{g}\) consist of the exact prime powers of \(q\) on primes not dividing \(3(b^3+c^3)\), and \(q_\mathrm{b}=q/q_\mathrm{g}\). If \(p\mid q_\mathrm{g}\), then \(e_1,e_2\) are both units since \(p\mid E_3\) and they are primitive. If \(be_1^2+ce_2^2\equiv0\pmod p\), cubing this identity and using \(e_1^6=e_2^6\pmod p\) gives \(b^3+c^3\equiv0\), contradiction. Hence \(E_2\) is a unit. Modulo \(p\), the nonzero \(k\) in (4) now forces \(E_3/q\) to be a unit and is the unique nonzero root \(k=-E_2/(E_3/q)\). Its derivative is \(-E_2\), also a unit. Hensel lifting gives at most one unit class for \(k\) modulo \(p^{2v_p(q)}\). By CRT there is at most one class modulo \(q_\mathrm{g}^2\), and since \(\gcd(h,q)=1\), likewise at most one class for the true \(S\). The square here is the gain over just knowing a denominator divides a true raw sum gap.

**Small good part, counted after only the first true row.** For \(q_\mathrm{g}\le P\), there are \(O(P)\) choices of its integer size. The remaining \(q_\mathrm{b}\le 2M\) has prime factors in the fixed first-row integer \(3(b^3+c^3)\), so there are \(L\) choices. The elementary smooth-divisor bound used here is uniform when the fixed integer is polynomially bounded: if it has \(r\ll\log M/\log\log M\) distinct prime factors, split small and large primes, or equivalently use \(\sum_{p\mid v}p^{-\eta}=O_\eta((\log M)^{1-\eta})\) to see by Rankin's trick that its supported integers up to \(2M\) number \(M^{o(1)}\). For each true \(q\), write \(C=P_1/q,D=P_2/q\); multiplying the exact level score by \(q^3\) gives
\[
 H q^3=(P_1+P_2)(P_1^2-P_1P_2+P_2^2+\kappa q^2)\ne0.
\]
The divisor list determines \(L\) possible numerator pairs. Thus per first quartets there is a line menu of \(LP\) before reading any second root. Each such line permits \(L\) second rows in the same nonsingular nonparabolic slice, and the full cost is \(L P n^4\). In particular even a complete prescribed denominator menu of size at most \(n\), including all actual \(q\le n\), is paid at the original \(Ln^5\) scale.

**Large good part, counted with exactly five true roots.** Fix \(a,b,c,b',c'\) (\(n^5\) choices). Then \(q\mid E_3\) gives \(L\) choices for \(q\), \(g_0\mid g\) gives \(L\) choices for the modulus factor, and the sign of \(W\) is a constant choice. Fix them, and put \(\lambda=\operatorname{sgn}(W)h/q\). Formula (4) leaves one residue of \(S\bmod q_\mathrm{g}^2\). In a dyadic interval \(R\le S<2R\), there are \(O(1+R/q_\mathrm{g}^2)\) such integers. For each \(S\), its centers and line score are specified, and \(f(s-a)\) determines at most three genuine values of \(s\). Alternatively \(s=uS\le2M\) gives at most \(2M/R\) choices of \(u\). For each fixed positive integer \(u\), divide the exact score identity by \(S>0\):
\[
 (u^3-E_3\lambda^3)S^2+(-3au^2-E_2\lambda^2)S
         +((3a^2+\kappa)u-E_1\lambda)=0.                           \tag{5}
\]
The linear coefficient is strictly negative since \(a>0,E_2>0\), so this is never a polynomial identity and has at most two genuine choices of \(S\). Taking the better bound per dyad gives \(O(1+\sqrt M/q_\mathrm{g})\), with logarithm absorbed into \(L\). Finally \(s,t\) together with the inactive roots specify the right active pair's sum and score, giving at most two orders of that pair. For \(q_\mathrm{g}>P\) the total is \(Ln^5(1+\sqrt M/P)\).

Combining the two cases gives
\[
                   L\big(Pn^4+n^5(1+\sqrt M/P)\big).
\]
Choose \(P=\max(1,\sqrt{n\sqrt M})\); the result is \(Ln^5(1+(M/n^2)^{1/4})\), which is \(Ln^5\) at \(M\ll n^2\). There is no preselected rational line, no arithmetic-progression assumption on either true root shore, and no split/nonsplit restriction in these counts.

## 4. Why this is not all original conservation

Common-plane membership is an exact additional relation between the two original shores: in §3 the true raw projections must be collinear with the **same** level line. One score level may place each row in a smooth ellipse over a prescribed line, while using different planes for nearly every row. The same-physical-stock plane-type examples and the full one-shore ellipse envelope in [the preceding note](./support-nonparabolic-conic-envelope-obstruction-and-paid-raw-readouts.md) give explicit warnings against mistaking independent plane choices for this relation. The unmarked nonpure four-active line catalogue at arbitrary \(H\), and the provision of any common-plane relation on a substantial fraction of general octets, remain open.

## 5. Arbitrary prescribed gap-cube readings and two independent swap forecasts

There is no special arithmetic of zero needed in the gap-cube receiver. In any true matching between the two original shores write \(d_i=x_i-y_i\), \(m_i=x_i+y_i\), and
\[
                             J=\sum_{i=1}^4 d_i^3.
\]
Every octet satisfies the exact identity \(J+3\sum_i d_i m_i^2+4\kappa\sum_i d_i=0\). If two complementary gaps have the same nonzero sign, even with the **other two entire original cross pairs revealed**, the adversary may then nominate a prescribed integer \(J\). The two complementary cubes have a known nonzero sum, hence \(L\) possible gap pairs; the two true positive midpoints again satisfy the definite binary norm, at most \(L\) possibilities per gap pair. Thus one may nominate any bounded-height \(Q\)-element list after the four revealed actual roots and count \(L Q n^4\) octets. Each prescribed \(J\) across the entire inventory costs \(Ln^4\). Indeed, if there are no two gaps with the same nonzero sign, there are at most two nonzero gaps. Choose the unchanged original roots, then the active true one- or two-root scores agree. The one-root equality is injective on the positive wing, while the binary-equality contribution is at most \(Ln^2\) on its four active raw slots, giving \(Ln^4\) in total. The fixed choice of complementary sign pair can be replaced by a bounded union of all choices. Arbitrary post-hoc \(J\) on the remaining four roots is not covered.

For two matchings differing only by exchanging the opposite roots \(y_j,y_l\) paired with \(x_i,x_k\), their exact difference factors:
\[
 \Delta J=-3(x_i-x_k)(y_j-y_l)(x_i+x_k-y_j-y_l).                     \tag{6}
\]
A prescribed nonzero difference now costs only \(Ln^3\) true octets, even without separately knowing either \(J\): divisor-factorization fixes the three factors, and one actual root in that block fixes the other three. The remaining two-versus-two score difference is prescribed and costs \(Ln^2\) by the binary-score translate Cauchy–Schwarz bound used above. Hence the fee for an unmarked global menu of \(J_0\) nonzero differences is \(L J_0 n^3\). A zero difference means either one of the obvious same-shore raw repetitions, or the actual pair-sum equality \(x_i+x_k=y_j+y_l\); the first cases cost \(Ln^5\) by \(O(n^3)\) repeated shore quartets and \(m_H\le Ln^2\), and the pair-sum equality costs \(Ln^5\) by fixing three real roots in its block and using the remaining cubic difference cap.

If the entire first quartet \(x\) has already been revealed, a prescribed nonzero \(\Delta J\) gives \(L\) second quartets: the known nonzero \(x_i-x_k\) fixes the product of the two factors involving the second shore, so \(y_j,y_l\) are specified up to a divisor list, and the rest are a true binary exact score. This permits \(O(n)\) proposed nonzero differences from each whole actual first quartet without exceeding \(Ln^5\).

Two **disjoint** swaps, each specified by its nonzero difference in a fixed menu, give a stronger joint price. For fixed difference labels their two four-slot blocks are each recovered up to a common actual translation, after \(L\) divisor choices. Choose one actual root in the first block. In the second block the cubic terms in the common translation cancel (two roots on each side), and the quadratic coefficient is three times the nonzero raw-sum imbalance in (6). The exact true octet score equality determines that translation up to two, so the total is only \(Ln\) per specified pair of nonzero differences. In particular any \(O(n^4)\) prescribed pairs of such labels already meet the global \(Ln^5\) target. This is a menu receiver, not a theorem that the original joint labels have cardinal \(O(n^4)\). A putative unrestricted excess must avoid the prescribed small menus and the diagonal cases and consequently have genuinely dispersed labels; no argument here prevents those dispersed labels.

## 6. Exact GitHub tests on true positive original stocks

[GitHub Actions 48631964693, job 149457987255](https://github.com/Su-long-ai/math/actions/runs/48631964693/job/149457987255) passed at [script revision 9ab7a608](https://github.com/Su-long-ai/math/blob/9ab7a60841d7a64dd0542cd3247cf6554ec3eb6f/experiments/support-positive-hadamard-plane-forecast-and-sharp-parabola.py).

* Three **monotone-positive nonpure** fixtures have eight distinct original roots, \(\kappa>0,H>0\), one exact common elliptic plane and genuine affine two-active intercept denominators \(q=5,11,17\). The true shared line centers are \((4257/5,-3007/5)\), \((20891/11,-14236/11)\) and \((48724/17,-33985/17)\). In each case the simultaneous reduced denominator is genuinely \(q\), it is good on the actual first inactive stock, and the exact condition (4) has its unique unit class modulo \(q^2=25,121,289\) respectively. The same run also checks three independent positive-root, nonmonotone examples with negative \(H\); those are arithmetic fixtures only, not used as positive-wing theorem examples.
* On two actual private positive quartets of the same raw total and cubic score, all 24 matchings each for \(\kappa=0,-7,13\) (72 cases) satisfy the exact gap-cube/midpoint conservation. The 432 transposition edges satisfy (6), all are nonzero in this fixture, and 216 exact common-translation block identities verify the simultaneous-forecast score polynomial.
* This particular genuine pair has **24 distinct and nonzero actual \(J\)'s** on the pure score (and the same \(J\)'s on the fixed-linear scores with unchanged raw total). Thus no matching need have a vanishing gap-cube reading even when the two genuine quartets do share a rational plane containing a line. Scaling the two pure quartets by any positive integer preserves all these differences at cubic scale; it does not produce an eighth-moment excess or contradict a small data-dependent forecast on other inventories.

## 7. All-recut obstruction to a universally supplied common rational line

The common-plane hypothesis is not automatic from true original conservation, even if *all* opposite matchings and all rational lines may be chosen after seeing both quartets. The following is an exact certificate for one physical **pure** pair, not a density claim.

Use rational normalization \(H=35\). For any \(c^3+d^3=35\) set
\[
 u=\frac{c^2+d^2-2w^2}{c+d},\qquad \mathbf z(c,d,w)=(u+w,u-w,c-u,d-u).
\]
This is the earlier line-times-parabola parametrization. The first row uses \((c,d,w)=(2,3,13/10)\), thus \(X=(806,156,19,269)/250\). For the second row take the rational centers from the tenth multiple of \((84,-252)\) on \(Y^2=X^3-529200\), by \(s=420/X,\ c-d=sY/1260,\ c+d=s\), and take \(w=11/10\). Both rows are positive with all eight coordinates distinct, both have exact cube score 35, and their true raw totals differ. Clear the common positive denominator to get genuine original integer roots without affecting rational line incidence. Both individual rows still admit their own rational parabolic plane and their non-torsion-level ellipse presentations.

For each ordering \(Y\) of the second row, let \(d=Y-X\). All 24 true cube-gap sums \(A=\sum d_i^3\) are nonzero in this certificate. The affine third secant point is the exact rational
\[
          P=X+\frac{3\sum_i X_i^2d_i}{A}\,d
\]
at score 35, distinct from the two positive endpoints. If a rational plane contains the two true rows and any score line, that line intersects the projective chord at \(P\) (the two positive endpoints cannot lie on any real score line, by strict convexity, and there are exactly three distinct intersections). Thus it suffices to exclude any rational line through \(P\), separately for each pairing.

For each of the 24 \(\mathrm{perm}(Y)\) in natural tuple permutation order the following prime is an obstruction:
\[
 19,19,19,11,19,11,\ 19,19,19,11,19,11,\ 
 11,29,11,29,19,19,\ 11,17,11,19,17,19.
\]
At the indicated prime \(p\) the rational affine coordinates \(P\) are integral and the reduced cubic level is smooth. The exact enumerator chooses an index \(i\) with \(P_i\ne0\), solves the linear tangent equation for \(D_i\), and enumerates the remaining free projective triple. None solves all
\[
            \sum P_i^2D_i=0,\qquad
            \sum P_iD_i^2=0,\qquad \sum D_i^3=0 .
\]
These are precisely the equations for the direction of a line through the affine point on the projective cubic. Properness of the Grassmannian means a rational line through \(P\) would specialize to a line through its reduced point, so a single such prime excludes it over \(\mathbb Q\). Coordinate symmetry lets one fix the first row's ordering without loss, hence all across-shore matchings are excluded. The [exact GitHub certificate](https://github.com/Su-long-ai/math/actions/runs/48632318589/job/149459253193) is reproducible from [the source at 787cad3e](https://github.com/Su-long-ai/math/blob/787cad3e5524b09ca09d6f881c0a49b8486bbce7/experiments/support-positive-hadamard-plane-forecast-and-sharp-parabola.py). This is a counterexample to an automatic common-rational-plane supplier, not an obstruction to forcing one on a positive fraction of a hypothetical exact eighth-moment excess.
