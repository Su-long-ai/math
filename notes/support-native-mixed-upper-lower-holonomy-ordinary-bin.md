# Upper/lower mixed \(j,\Delta\) holonomies on an actual fixed-ordinary-carry family

**Proved with a literal target ordinary-carry menu; no global menu is inferred.** In the [nonpure old quartic holonomy proof](support-native-rainbow-nonpure-j-disc-holonomy.md), the independent squareclasses were obtained separately on each binary side. At fixed genuine target scalar carry \(t\) and target ordinary carry \(\ell\ne0\), every nonzero combination of the four positions \(([j^+],[\Delta^+],[j^-],[\Delta^-])\) has the same many-source class-fibre bound \(M^\epsilon n\) on genuine target records. Thus one may use all four squareclasses simultaneously in the original fourth-trace deletion on a supplied narrow ordinary menu, at the actual menu cost. The target ordinary carry is the total ordinary upper sum minus lower sum of the **same four actual roots**, not a new additive label manufactured from a modular coincidence.

## 1. One rational coordinate for both true binary pairs

Use \(f(x)=x^3+\kappa x\), \(\kappa\ne0\), on the usual fixed one-sign macro range (after affine normalization). Write the target record \((a,b;c,d)\), and let \(z=c+d\ne0\). Expose the first actual upper root \(a\), and fix the old exact scalar score carry \(t\) and exact ordinary carry \(\ell=a+b-c-d\). Put \(k=a-\ell,\ c_0=f(a)-f(k)-t\). Then
\[
 a+b=z+\ell,\quad b=z-k,\qquad
 f(c)+f(d)=f(a)+f(z-k)-t.
\]
The actual upper/lower square sums are
\[
 T^+(z)=a^2+(z-k)^2,\qquad
 T^-(z)=z^2-2kz+2k^2+\frac{2c_0}{3z}.                         \tag{1}
\]
The second identity follows from \(3z T^-=2(f(c)+f(d))+z^3-2\kappa z\), not from a new possible pair with the same label. Given \(z\), the other upper root is known, and the lower roots follow up to two choices from their actual sum and square sum. Thus we may count rational \(z\) on the projected tag curve; every actual root tuple still comes from the original four scores.

For source \(i\) write \(S_i^\pm,A_i^\pm\) for the actual plus/minus pair sums and square sums. For each of the two distinct shifts \(C_1=4\kappa^2,\ C_2=16\kappa^2/3\) consider the four rational branch tags
\[
 \mathcal F^\pm_{i,C}(z)
 =\big((S_i^\pm-s^\pm(z))^2+2\kappa\big)^2
          +3(A_i^\pm-T^\pm(z))^2-C,\qquad
 s^+(z)=z+\ell,\ s^-(z)=z.                                  \tag{2}
\]
These are the genuine shifted \(\Lambda_\kappa\)'s of the old numerator and discriminant: the pair of squareclass characters \((j,\Delta)\) is an invertible two-bit recombination of the two shifted tags, after fixed signs and constants. Treating \(a\) as an indeterminate, their polynomial numerators have degree at most four in \(z\) on the upper side and at most six for \(z^2\mathcal F^-_{i,C}\).

## 2. Four private big branches in every shifted norm, including across the two sides

Send the indeterminate \(a\) to infinity with \(\ell,t\) and all source moments fixed. For \(z=\lambda a\), the leading polynomial of each normalized tag is
\[
 \lambda^4+3T_0(\lambda)^2,\qquad T_0(\lambda)=\lambda^2-2\lambda+2 .
 \tag{3}
\]
For lower numerators use the additional \(\lambda^2\) factor; our four big roots are nonzero. Polynomial (3) has four distinct nonzero roots: its two quadratic factors correspond to \(T_0/\lambda^2=\pm\sqrt{-3}/3\), each has nonzero discriminant, and their common root would have to be zero. Therefore each tag has four simple Laurent branches \(z=\lambda a+O(1)\) on this scale.

Compare two tags at any such branch. On the same side, distinct source sums give leading difference at order \(a^3\) with nonzero coefficient \(-4\lambda^3(S_i^\pm-S_j^\pm)\); if these sums coincide, distinct source square sums give order \(a^2\) with nonzero coefficient \(-6T_0(\lambda)(A_i^\pm-A_j^\pm)\). For the same actual source moments and different constants \(C\), the exact tag difference is a nonzero constant. Thus distinct shifted tags on one side cannot share a big branch, assuming the corresponding actual source pairs are distinct as unordered roots (true in the original root-private family).

Across the two sides, setting the order-\(a^3\) difference to zero would require
\[
 \lambda^3\big[(S_i^+-\ell)-S_j^-\big]
     +3\ell T_0(\lambda)(1/\lambda-1)=0.                     \tag{4}
\]
Indeed \(T^--T^+=-2\ell a+\ell^2+2c_0/(3z)\), whose order-\(a\) coefficient is \(2\ell(1/\lambda-1)\). Dividing (4) by \(\lambda^3\) and using \(c_\lambda=T_0(\lambda)/\lambda^2=\pm\sqrt{-3}/3\), with \(2(1-\lambda)/\lambda^2=c_\lambda-1\), yields
\[
                (S_i^+-\ell)-S_j^-=\ell/2\ \pm\ell\sqrt{-3}/2 .
\]
This is nonreal for every nonzero real \(\ell\), contrary to the literal real source sums. This calculation genuinely compares upper and lower on the **same** target \(z\), not two unrelated root curves.

Consequently each shifted tag has a simple root of its numerator which is not shared with any other shifted tag or with the denominator \(z\), over the algebraic closure of \(\mathbb Q(a)\). In each tag choose an irreducible factor over \(\overline{\mathbb Q}(a)\) containing such a private big root. It cannot divide any other tag, its own complementary factor, or the denominator. Their nonzero resultants, factor discriminants and leading coefficients allow exclusion of only \(O_k(1)\) values of the exposed actual root \(a\) (all degrees are bounded for fixed number of sources). There is **no need to assume** all small lower branches are distinct. After any other actual \(a\), every selected shifted factor still has a private odd zero. This proves geometric independence of the full \(4k\)-slot binary squareclasses at once on the same physical ordinary-carry curve.

## 3. Counting genuine target vertices and the original trace payment

Take any nonzero fixed choice of the four squareclass channels for each of the \(k\) source neighbors. Fix the prescribed relative-squareclass values for neighbor \(i\) against one baseline neighbor. The resulting \(k-1\) square-root equations on \(z\) have independent Kummer divisors: for each nonbaseline source, one private odd zero from a selected channel occurs only in its relative equation. If the coefficients vary across neighbors, require each one used in a relative equation to be nonzero on that neighbor. This proves geometric integrality and degree \(2^{k-1}\) over \(z\). This works for any product of the two upper and the two lower true classes, not only the product of all four.

Each actual rational solution has \(z\) and all Kummer coordinates of height \(M^{O_k(1)}\), with exponent linear in \(k\) after using one fixed-degree tag chart: every relative radicand and its assigned class has polynomial height with per-equation exponent bounded, so a selected primitive linear combination of all square roots has height \(O_k(M^{Ck})\). Constants representing the classes are taken from actual assignments or polynomial-height data; an impossible class causes no count. A bounded-characteristic-zero primitive linear combination realizes a plane curve of degree at least \(2^{k-1}\) and bounded degree for fixed \(k\); at most one \(z\)-coordinate is read from each such plane point. Apply [Binyamini–Cluckers–Kato, Theorem 1](https://arxiv.org/abs/2401.03982) to get \(M^\epsilon\) possible \(z\)'s for each good \(a\), once \(k\) is fixed sufficiently large for the desired \(\epsilon\). Every \(z\) has the bounded physical completion from (1). The \(O_k(1)\) exceptional \(a\)'s cost at most \(O_k(n)\) targets by exposing the other actual upper root and completing the exact lower sum and score. Thus the uniform target count is \(nM^\epsilon\) at fixed literal \((t,\ell)\).

For a supplied actual ordinary-carry menu of size \(L\), the total cost in the same many-source test is \(L nM^\epsilon\); this is an actual menu, not a quotient-symbol or difference-window label. The original positive trace Hölder bound consequently takes the same form as in the [separate-side holonomy cut](support-native-rainbow-nonpure-j-disc-holonomy.md), with \(L n\) replacing \(n\); at equal source/target scale \(N\) the exceptional four-square estimate is \(N^4(L n M^\epsilon/N)^{1/(k-1)}\) before the same inherited weight multipliers. A finite union over the fifteen nonzero combined channels is allowed. At \(\ell=0\), nonzero exact \(t\) gives \(t=3 S(a-c)(a-d)\) with \(S=a+b=c+d\), hence only divisor-many true rows at fixed \(t\); this entire row sector costs \(M^\epsilon n^4\) when paired. The usual zero score case is treated separately.

**Limit.** Neither the near-zero difference projection nor the old transverse residue mark forces \(L\) subcritical. If \(L n\) is comparable to \(N\), this test alone proves no power gain. It also makes no phase identification with old \(H,Q\) and never substitutes new crossed reciprocal-row weights.

[Exact actual-row regression](../experiments/verify_support_mixed_binary_holonomy_ordinary_bin.js) starts with four earlier genuine nonpure private rows, all at the same exact \(t=1999800,\ell=198\), and recomputes all twelve shifted norm polynomials on a real target chart. The simultaneous degree/squarefree/disjoint specialization checks in the regression are finite controls; the valuation proof above establishes the general result.
