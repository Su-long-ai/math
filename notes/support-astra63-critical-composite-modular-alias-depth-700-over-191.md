# Exact rational denominator recycling extends the critical modular alias depth to \(700/191\)

**Proved for pure cubes.** The [earlier physical critical-height construction](support-astra63-critical-composite-modular-alias-depth-227-over-62.md) extends from depth \(227/62\) to \(700/191=3.66492\ldots\). In precise terms, for every fixed \(\kappa<700/191\) sufficiently close to that boundary, choose inert primes \(p,\ell\) with \(\ell\asymp p^{\kappa-3}\) and \(q=p^3\ell\). One obtains \(|A|\asymp p\) actual unit roots in \((p^2/2,p^2]\) in distinct nonzero raw classes mod \(p\) with
\[
             D_8^{\rm proper}(q)\gg p^{5+c_\kappa},
                 \qquad T_8(A)\ll p^{5-c'_\kappa}
\]
for positive constants. This is a genuine composite-modulus obstruction at critical height, **not** a \(p^4\) superscale alias or a counterexample to the required integer upper bound. The new step uses the exact integer equality to couple all remaining rational target labels before purchasing any three individual reads. It no longer pays their denominator options independently.

The score arc, mark count, independent lift selection, proper-slot reduction, and all-bad-three count are as in the preceding note. Use its symbols \(\delta=4-\kappa\), \(\gamma<\delta\), \(s=1-\gamma\), \(W\asymp p^{\kappa-s}\), and take \(\varepsilon>\delta-\gamma\) to make the three-root slope threshold \(p^{s-\varepsilon}=o(\ell)\). Use the same fourth-read three gates (\(\eta,\alpha,\omega\)) and fifth-read angular gate \(O(p^\omega)\). Below every selected true root is still in \([1,p^2]\) and a unit, so a score known modulo \(p^3\) names at most one actual root.

## 1. A denominator lemma for sums which really are rational integers

If reduced fractions \(a_i/d_i\) with positive \(d_i\le D\) have signed sum an integer, each prime's highest positive valuation among the \(d_i\) is attained at least twice. Otherwise the term of unique largest denominator valuation has unique smallest negative valuation in the sum; the sum cannot be an integer. Consequently **each positive prime-valuation layer** is present in at least two denominators.

For five fractions there exist three indices whose denominators have lcm at most \(D^{9/4}\). Indeed choose a uniform three-subset of the five. A layer appearing in precisely two denominators is hit with probability \(9/10\), and a layer appearing in \(r\ge3\) denominators is hit with probability at most one. Thus the expected log-lcm is at most \(9/20\) times the log-product of all five denominators, at most \((9/4)\log D\). The analogous four-fraction result says that two indices have lcm at most \(D^{5/3}\): a layer appearing twice is hit by a random pair with probability \(5/6\), and a layer appearing at least three times costs at most one. These are deliberately **adaptive** choices of which slots to read. Their positions cost only a bounded factor. After enumerating the small lcm, its named divisors have at most \(p^{o(1)}\) possibilities on all scales here. The unread last two true roots can then be paid by the exact nonzero two-cube divisor bound; their denominator options do not need enumerating at all.

## 2. Recycling all five denominators when the fourth reads fail

Keep a real good triple, with two anchor scores and third ratio \(t\). If all five remaining candidate fourth roots fail the strong gates, each is of one of the following types from the preceding proof:
- a rank-one short-vector failure of the angular gate or a short unit-vector failure of the seed-minimum gate;
- a small affine congruence \(c_0+c_1 t+c_2 u_i=0\bmod q\) with \(c_2\ne0\). This includes the rank-two angular failure and the affine exclusion gate itself.

Take \(\eta=2s-\alpha\). For the first type the short-vector radius is \(O(p^\alpha)\) in both cases: the rank-one angular calculation gives \(O(p^{2s-\eta})\). All unit projections onto \(L_t\) within this radius lie on one fixed rational line, since any two independent vectors have a nonzero bivector divisible by \(q\), whereas \(p^{2\alpha}=o(q)\). If there is any first-type target, this line has a unique primitive \(L_t\)-generator \((r_0,z_0)\) up to sign with unit \(r_0\), determined just by the good triple and the radius. Its norm is at least \(p^{s-\varepsilon}\). A target of that type then has, after multiplying the ratio by \(r_0\), a representation \(z/k\bmod q\) with \(|z|\ll p^\alpha\) and \(0<|k|\ll p^{\alpha-s+\varepsilon}\). Indeed the projection of the relevant short vector is \(k(r_0,z_0)\).

A target of the second type, multiplied by \(r_0\), is represented by \((-c_0r_0-c_1z_0)/c_2\bmod q\). Set
\[
             D_0=\max(\alpha-s+\varepsilon,\ s-\eta,\ \kappa-2s-\omega).
\]
Thus all denominators, after reduction and a common fixed constant factor in the bounds, have height \(O(p^{D_0})\), and all numerator heights are \(O(p^{\alpha+D_0})\). For a **fixed reduced denominator**, a first-type numerator still has at most \(O(p^\alpha)\) possibilities. A second-type numerator has at most \(O(p^{3D_0})\) possibilities (enumerate its three old coefficients; reduction cannot increase this count), which is \(O(p^\alpha)\) because \(3D_0<\alpha\) in the final parameters. If instead every remaining target is of second type, the original menu \(O(p^{3D_0})\) per target is already enough, without this fixed line.

With the fixed line, the two anchor scores and seed score, in these normalized coordinates, are \(0,r_0,z_0\), all integers. The five remaining fractional labels therefore have signed sum equal to a named integer modulo \(q\). All denominators above are smaller than both \(p\) and \(\ell\), so they are units modulo \(q\); clearing them gives a discrepancy \(O(p^{\alpha+5D_0})=o(q)\). This is an **exact rational integer sum**, not a congruence. Apply the five-fraction denominator lemma. Select its three targets and enumerate their denominators through an lcm of size \(p^{(9/4)D_0}\), then read their numerators (at most \(p^{3\alpha}\) choices) and recover the last two ordinary roots by the true binary divisor bound. In the all-normal case the direct cost \(p^{9D_0}\) is smaller. Thus this component of the expected selected exact proper moment costs at most
\[
                    p^{3-5\gamma+\varepsilon+3\alpha+(9/4)D_0+o(1)}.       \tag{1}
\]
The \(p^6\) real three-root seed cost, the good three-hit probability and the untouched independent lift factor are as in the preceding note.

## 3. Recycling the four denominators when the fifth reads fail

Given a strong four-root seed, every bad fifth target lies in the rank-one menu proved previously. In particular there is a single rank-one pattern among the short unit vectors of the three-dimensional seed projection at radius \(O(p^{R_1})\), where \(R_1=\kappa-s-\omega\). It is single and determined by the seed: two independent projected vectors would have a nonzero bivector divisible by \(q\), contradicting \(p^{2R_1}=o(q)\). Its primitive generator \((r_1,z_1,z_2)\) has unit \(r_1\) and norm at least \(p^\alpha\). Multiplying each of the four remaining exact ratios by \(r_1\), each has a rational representative of numerator height \(O(p^{R_1})\) and denominator height \(O(p^\nu)\), \(\nu=R_1-\alpha>0\). In this representation both anchors and both extra seed scores have integer normalized labels. As \(p^{R_1+4\nu}=o(q)\), these normalizations again give an exact rational signed sum to an integer for the four targets, not just a residual congruence. The denominators are coprime to \(q\).

Read the two targets whose lcm is at most \(p^{5\nu/3}\), then apply the genuine last-two binary divisor bound. The four-root angular hit rate and independent lift factor now give exponent
\[
               4-4\gamma+\eta+2R_1+(5/3)(R_1-\alpha).                   \tag{2}
\]
No modular collision has been substituted for an exact one.

## 4. Joint parameters

At \(\gamma_*=64/191\) and \(\delta=\gamma_*\), take limiting values \(s=127/191\), \(\alpha=375/382\), \(\eta=133/382\), \(\omega=384/191\), \(D_0=62/191\), \(R_1=189/191\), \(\nu=3/382\), and \(\varepsilon=0\). All gate inequalities requiring slack hold there: in particular \(3D_0<\alpha\), \(D_0<1-\delta\), \(\kappa>2R_1\), \(\alpha+5D_0<\kappa\), and \(R_1+4\nu<\kappa\). The affine gate is the largest contribution to \(D_0\).

For \(\delta>\gamma_*\) sufficiently close set \(\gamma=(\delta+\gamma_*)/2\), \(g=\gamma-\gamma_*\), and
\[
 \varepsilon=2g,\qquad \alpha=\frac92-\frac{21}{2}\gamma+2g,\qquad
 \eta=2s-\alpha,\qquad \omega=\kappa+7\gamma-4-g .
\]
The other cases from the preceding theorem still apply: the all-one-\(\ell\)-class and all-bad-three cases have a strict margin below five, and a good fifth hit has expected exponent \(5-g\). With \(D_0=2-5\gamma+g\), expression (1) is \(5-(75/2)g\). With \(R_1=3-6\gamma+g\), (2) is \(5-(5/3)g\). Taking a fixed smaller loss for the divisor factors leaves a strict power saving in the ordinary exact moment. The same positive-probability raw-fibre selection yields the modular proper lower \(p^{5+\delta-\gamma}\) by the earlier arc proof, independently of these sharper exact arithmetic labels.


## 5. Literal critical-height regression, separately from the asymptotic exponent

[GitHub Actions run 48991206201/job 150685948356](https://github.com/Su-long-ai/math/actions/runs/48991206201/job/150685948356) passed on [source 03a21865](https://github.com/Su-long-ai/math/blob/03a21865fde62e82d0ebd05dbd5b6b889613e82a/experiments/astra63_fourth_digit_physical_alias_test.cpp). A sampled unit rotation and offset select only actual roots \(x>p^2/2\), at most one per nonzero raw residue mod \(p\); the same exact roots are reused in each reported count. The program samples phases and restricts to fibres with at least two available genuine lifts, then draws a genuine representative. Every counted octet has eight distinct roots.

| \(p\) | \(\ell\) | Selected / eligible | Exact proper | Mod \(p^3\ell\) proper | Mod \(p^3\) proper |
|---:|---:|---:|---:|---:|---:|
| 53 | 11 | 38 / 38 | 0 | 6,928,128 | 13,350,528 |
| 101 | 17 | 82 / 82 | 8,064 | 761,560,704 | 1,396,260,864 |
| 149 | 23 | 120 / 124 | 44,928 | 5,146,979,328 | 10,241,702,784 |
| 197 | 29 | 120 / 173 | 10,368 | 2,228,212,224 | 4,430,098,944 |

The last two rows cap the retained roots at 120 to use compact exact disjointness masks. The modular proper count is respectively \(0.198,0.325,0.352,0.371\) times \(n^8/W\) in these four finite runs. The finite separations do not measure an asymptotic exponent; the proof above controls that exponent and the continuous parameter range near its endpoint.
