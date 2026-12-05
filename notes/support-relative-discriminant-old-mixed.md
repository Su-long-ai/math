# One early relative score discriminant pays at all heights, but the literal old mixed label does not supply it

Write \(L=M^{o(1)}\), \(f\) for the fixed normalized integer cubic and \(t\) for the actual signed level. Every score below is \(+f(x)\) or \(-f(x)\) of its assigned true root. Use the usual strict signed-score-isolated tail (in particular no antipodal scores on two distinct used original slots). If \(E\) is one genuine score quartet, put \(P_E(X)=\prod_{s\in E}(X-s)\). Any two rows at the same \(t\) have quadratic difference. Write
\[
 d(aX^2+bX+c)=b^2-4ac,\qquad B(A,R)=\tfrac12(d(A+R)-d(A)-d(R)).
\]
The unrestricted scalar theorem remains **OPEN**.

## 1. A true five-known receiver for just one relative label

Fix a real \(E_0\) before the target, one actual known target score \(v\), and an actual reference row \(E_1\) at this same exact \(t\). Let \(A=P_{E_1}-P_{E_0}\), with \(d(A)\ne0\). Then a prescribed exact value of
\[
 \nu(F)=d(P_{E_1}-P_F)-d(P_{E_0}-P_F)
       =d(A)+2B(A,P_{E_0}-P_F)
\]
reads all three missing target roots at cost \(L\). No height threshold \(M\le n^{2+o(1)}\), prime, or torsion hypothesis is needed. The reference can be selected using \(t,E_0\), but cannot be counted as a further *free* variable after revealing \(F\).

Indeed \(P_F=(X-v)(X^3-sX^2+kX-\ell)\), \(s=t-v\), where \(k,\ell\) are the second and third symmetric functions of the missing scores. Both coefficients of the relative linear functional on \(k,\ell\) can vanish only if \(A\) is proportional to \((X-v)^2\): for \(A=aX^2+bX+c\) these constraints are \(2av+b=0\) and \(bv+2c=0\). This contradicts \(d(A)\ne0\). If the coefficient of \(\ell\) vanishes, \(k\) is fixed and the three scores have fixed sum and square sum. The positive binary norm for these two constraints in the [absolute-discriminant note](support-score-recut-resultant-norm.md#2-an-unconditional-count-when-the-quadratic-has-a-repeated-root) has only \(L\) solutions. Otherwise the known relative label fixes \(\ell-rk\), where
\[
 r=\frac{-bv-2c}{2av+b}.
\]
For the actual missing scores \(z_1,z_2,z_3\), this fixes
\[
      \prod_{i=1}^3(z_i-r)=\ell-rk+r^2s-r^3.                 \tag{1}
\]
The rational \(r\) has polynomial height. Multiplying each factor by its reduced denominator makes the fixed nonzero product a real nonzero integer of polynomial height, giving only divisor-many ordered triples. If the fixed product is zero, one real missing score equals \(r\); the other two have fixed signed cubic sum. On the strict-private chart the sum is nonzero (the zero case has antipodal scores and is inadmissible), so the usual integer cubic two-root divisor bound applies. Each fixed score reads at most three actual roots. The proof works under the weaker pointwise condition that \(A\) is not a multiple of \((X-v)^2\); a nonzero constant \(A\), for instance, is admissible.

Thus an early \(J\)-menu per \((E_0,v)\), with a reference genuinely chosen at no multiplicity before the other three roots, costs \(LJn^5\) summed on the original octets; bounded individual original weights only reduce the count. On any level roster larger than the uniform \(Ln\) threshold, for any fixed \(E_0\) at that level a true \(E_1\) with \(d(A)\ne0\) exists: the actual repeated-discriminant sector and the equal-\(e_2\) sector cost only \(Ln\) targets per \(E_0\). The thin levels already cost \(Ln^5\) on summing the squares of actual roster counts. This is a choice of early reference, not a supply of its relative label.

The nondegenerate fractional linear map \(v\mapsto r\) in (1) is an involution (its defining matrix squares to \(d(A)I\)). Thus the center is **not generally a known signed score**. For a fixed finite palette of early scores given \(E_0,E_1\), forcing \(r\) to lie on the palette pins \(v\) to only boundedly many actual values; the binary-complement bound for a fixed true \(v\) then pays \(Ln\) per \(E_0\), \(Ln^5\) globally for an \(O(1)\) palette. The unshifted crossing-port valuation lattice does not certify additive restrictions, or (1)'s shifted factorization at an unnamed generic center. The interesting remaining gate is a forecast of (1) at the original five-root prefix, not attaching a new prime or a new independent target stock.

## 2. An exact old \(H,Q\) collision does not even fix the relative residue

For \(f(x)=x^3-3x\) define
\[
 C_h(u)=6hu^2-2,\quad B_h(u)=u(C_h(u)-1),\qquad
 R_{a,h}(u)=(a,B_h(u)-h,C_h(u),B_h(u)+h)
\]
in signs \((+,-,-,+)\). Since \(f(C_h)+2=6hB_h^2\) and \(f(B_h+h)-f(B_h-h)=6hB_h^2+2f(h)\), the actual exact level is \(f(a)+2f(h)+2\). Take
\[
 (E_0,E_1)=\bigl(R_{11k,4k}(81),R_{11k,4k}(94)\bigr),\quad
 (F_0,F_1)=\bigl(R_{k,9k}(105),R_{k,9k}(110)\bigr),\quad k=30.
\]
Both families have precisely the same \(t=1459k^3-57k+2=39391292\). The genuine old prime is \(p=167\equiv2\bmod 3\), dividing that exact \(t\). The **same physical input** set consists of the 14 distinct original raw roots and 19. All 15 actual raw roots and their scores are strictly isolated even up to sign at \(p\). Each cross edge has eight distinct actual roots; same-shore rows may share their actual first anchor.

Use precisely the [old CP50 mixed record label](https://github.com/Su-long-ai/math/blob/e162d9e60311bc3babcf4ee2c53e2817f876aefa/notes/support-native-fixed-carry-literal-two-port-fibres.md#1-literal-record-phases-and-residue-model), with source forward chords \((x,y),(u,v)\), target forward chords \((A,V),(W,B)\), and the **oppositely oriented lower port**. In the above ordering these forward chords occupy slots \((0,1),(3,2)\). All four native checkerboards are live on all four pairs. The exact modular calculation gives
\[
\begin{array}{c|cc}
 &F_0&F_1\\\hline
 E_0&(35,87)&(35,87)\\
 E_1&(62,107)&(62,107).
\end{array}
\]
Here \(Q\) is the actual \((G/D)(V_f/U_f)\theta_1\theta_2\); the regression also evaluates its two original opposed \(\theta\)'s directly as a sign check. The native forward first-port score colors of \(E_0,E_1,F_0,F_1\) are respectively \(57,90,51,43\), with exact same-input bank counts \(2,4,4,4\). Thus the usual original inverse-score-row weights are unchanged between \(F_0,F_1\), for either \(E_i\) (and the common outer normalization is unchanged). The same genuine fifth known raw root is \(k\), with no alias. Nevertheless \(\nu(F_0)=79\bmod167\) and \(\nu(F_1)=30\bmod167\), so neither the exact label nor even its measured relative discriminant residue is determined by these two old label pairs. This does not refute an \(O(1)\)-menu **receiver**, nor is it a collision at fixed target alternate positive-pair score \(C\); \(C\) is extra data in the fixed-\(C\) theorem. It refutes exact label descent and any attempt to make it an identity using only the old pair, the two source references, the visible score, and these weights.

## 3. Scale-growing true absence of a bounded relative menu from coherent phases or recut transport

Use the same two physical families for a growing \(k\). There are arbitrarily large primes \(p\equiv2\bmod3\) with a root of \(T(k)=1459k^3-57k+2\). For a finite previously named list of such primes \(p>2\), choose \(k\equiv0\bmod p\) for all of them, \(k\equiv0\bmod4\), and \(k\equiv2\bmod3\). Then the arbitrarily large positive integer \(T(k)/2\) is odd and \(2\bmod3\) and avoids the entire named list. Some new \(p>2\) has \(p\equiv2\bmod3\) and divides \(T(k)\). Replace \(k\) by the same residue in \([p,2p)\). This does not select a different prime depending on a missing target.

The 257 actual gates (raw and score isolation, all native checkerboard factors in all four views, and \(H\ne0\)) are nonzero as bivariate polynomials in source/target parameters modulo the irreducible cubic \(T\bmod19\); see the exact regression. Irreducibility in characteristic zero follows because leading degree 3 is preserved at 19. For each gate, some coefficient thus has gcd 1 with \(T\) in \(\mathbb{Q}[k]\); a fixed Bézout identity gives the finite bad primes. At any remaining \(p\) in the construction, a gate is a nonzero polynomial in the two parameters. Outside \(O(1)\) source residues, each gate excludes only \(O(1)\) target residues. In the range \(p^{1/3}\le u,v\le 2p^{1/3}\), all raw roots are positive and \(O(p^2)\). Greedily choosing a sufficiently small constant fraction of source parameters and then target parameters gives \(\gg p^{1/3}\) on each side, with every cross pair live. Indeed unary residue conflicts have bounded degree: every nonconstant raw/score coordinate polynomial has degree at most 9 and nonzero leading coefficient for good \(p\); the two fixed heads are explicitly protected. A positive small choice of source density also leaves the required targets after paying the \(O(1)\) target deletions per source parameter. Pad with fresh raw and signed-score residues, avoiding \(O(1)\) raw residues for each added root, to achieve \(n\asymp p\), \(M\asymp n^2\). No padding root supplies an extra witness in the argument.

Fix the early left three references \(E_0,E_1,E_2\) in this **one** level. They can be chosen with linearly independent differences \(A_i=P_{E_i}-P_{E_0}\), \(i=1,2\): the two moving cubic coefficients of the three unfixed scores in each family have exact polynomial degrees 18 and 24, so a fixed affine line has at most 24 parameters. Write \(a_0=f(k)\), \(a_1=f(11k)\) for the two fixed score anchors. The two bands of quadratic differences are \(R(a_0)=0\) and \(A(a_1)=0\). The Lorentz pairing matrix between the bases \(X(X-a_j),X-a_j\) has determinant \(2(a_0-a_1)^2\ne0\). Consequently every nonzero real linear combination of the two actual relative discriminants is a nonconstant polynomial of degree at most 24 in the true target parameter. **Every exact value of every such projection** has at most 24 completions in this genuine two-roster family, even after fixing the physical fifth root. In particular no bounded joint exact menu follows from either a constant number of bounded-order native multiplicative phase buckets or constant-width additive phase arcs on these old \(H,Q\)'s: prescribing only that the records fall in *some* common bucket for each reference costs a bounded number of cells by pigeonhole, yet leaves a growing number of true exact labels. This is a cardinal statement (with equal or comparable weights also a relative-mass statement); it does not assert coherence in a prescribed large-order field-value cell. The finite exact \(H,Q\) collision of §2 is the latter kind of non-descent for two records, not a macroscopic mass result.

Finally the [actual 16-corner alternating identity](support-score-recut-resultant-norm.md#4-an-exact-four-axis-joint-variation-on-the-same-eight-integers) is compatible with these facts. The paired exchange in subset \(S\) has exact subtotal \(t_S=t-\sum_{i\in S}(u_i+v_i)\) on the same octet. Except \(S=\varnothing\) and the full set, each condition \(t_S=0\bmod p\) either is excluded by isolation of the two fixed head scores (only or all but that slot exchanged), or is an honest bounded-degree equation in the missing parameter. In fact every nonempty proper subset sum of the three moving scores is nonconstant: up to subtracting their constant total it is the negative of a singleton of degree 6 or 9. Removing \(O(1)\) more target parameters per reference/source retains the same scale and makes \(p\nmid t_S\) for all 14 intermediate exchanges. The two remaining old-prime cuts have identical discriminant (whole-shore reversal), so the original divisor mark cannot be reused as independent supervision on the 16-corner decoder. The four conventional native views at the unaltered \(\pm t\) are different operations; they remain live throughout.

These families are regular original integer rows at a real old prime and critical height, not a formal score model. They do not provide scalar fixed-power excess or rule out an extra early forecast theorem derived from that excess. In particular their constant within-row raw gap is a structural specialization, not the full conditional 112-port valuation framework. That framework gives multiplicative independence for actual unshifted ports; it does not make A02/CP50 phases compute an additive score coefficient. A discriminating next source would have to produce a short menu for (1) on the same original five-prefix weights (uniformly for an early reference), or control the aggregate signed correlation for this **moving rational shift**. Neither the 16-corner coefficient nor the unchanged mixed phase and unshifted port saturation already do so.

[Runnable exact gate and fixture regression](../experiments/check_support_relative_discriminant_old_mixed.py).

## 4. The true calibrated panels still have no thin linear carrier in two relative labels

This is a conditional-on-excess obstruction on the actual stock, in addition to the unconditional fixtures. Use the [same physical \(2+3+3\) calibrated panel theorem](https://github.com/Su-long-ai/math/commit/9fd12f1b0f7055a75fb5cd11e6a8dc67367070f6), including its equation (3), not independent recolorings. Split the old four-shores so each consists of one actual outer head and its original signed triple. Fix a center; let \(u\) be its left outer signed score, \(v\) the right outer signed score, \(E_0\) its true left row, and \(U,V\) the left/right roster sizes, both at least \(n^\beta\) on the theorem's original thick stock. Changing the recorded right triple keeps the full exact \(t\), the left true quartet and the right head \(v\) unchanged. A fixed noncentral right column \(F_j\) has the original marginal \(V^{-1}\) before calibrated choices.

There are two real references \(E_1,E_2\) **within the very same left true roster and preserving \(u,t\)** such that the differences \(P_{E_i}-P_{E_0}\) are independent. Indeed, divide a left quartic by \(X-u\) to see its missing-three coefficients \((k,\ell)\); every affine line in this plane has only \(L\) true triples by the sum/square-sum or factored-product proof of §1. For a line whose caller gives no height bound, two distinct actual coefficient points on it supply polynomial-height coefficients; a line with at most one distinct point needs no height estimate. Polynomial-to-roots multiplicity is bounded within a fixed signed chart. Thus the rich roster cannot lie in any line through \(E_0\). No new draw is multiplied into the original center weight.

Under the strict slot isolation \(u\ne v\), so by the nondegenerate cross pairing of §3 the two relative discriminants of \(F_j\) are an affine isomorphism of the two true coefficients \(k,\ell\) on the right. Therefore **every** affine line in the \((\nu_1,\nu_2)\) plane costs at most \(L\) actual variants of \(F_j\). The fixed-center conditional probability that \(F_j\) lands on any such line is at most \(L/V\) in the original panel normalization. This bound is for actual equalities of rational/integer labels, not field lines modulo the measuring prime.

There are only polynomially many relevant line tests for all centers and all true reference choices: the label coordinates have polynomial height, a line with two distinct possible coordinates is determined by their pair, and add the singleton tests for other lines. In equation (3) of the cited theorem choose the allowed bounded amplitude to be the indicator of such a test, or this indicator times any bounded old-phase amplitude from a fixed polynomial-size family chosen before the calibration offsets. That theorem handles this family simultaneously with every allowed full color pattern. For every retained physical center and every such pattern, its probability is \((1+o(1))d^{-D}\), and the relative-line probability **conditioned on the pattern** is
\[
             O\!\left(\frac{L}{V}+n^{-\tau}\right).
\]
Here \(\tau>0\) is the saving in that theorem (decreasing it when needed to handle this additional polynomial-size amplitude family). The estimate is uniform even if the line or references are finally chosen after the offsets. A union of \(J\) such lines costs \(O(J(L/V+n^{-\tau}))\). If one also conditions on a predetermined old-phase mask of baseline relative mass \(\rho\gg n^{-\tau}\), include the mask as an amplitude in the same application of (3); the displayed bound is then divided by \(\rho\). There is no claim for rarer masks or an amplitude chosen from an unrestricted post-offset family. Center weights and the fixed roster normalization remain exactly those of the original positive experiment until the theorem's specified losses.

This rules out a deterministic short line menu forced merely by the existing compatible color supply, even on the **hypothetical-excess** true panels. It does not move a measured lower from the replacement column to the original center, nor identify its centered shifted color with an older signed phase.

A particular all-integer direction is also worth distinguishing. Formally reflect a known row's scores in \(t/4\), preserving the sum \(t\) but not asserting a new physical row. The quadratic difference in centered coordinates is purely linear: relative \(d\), when this linear coefficient is nonzero, becomes a multiple of the target centered \(e_3\) plus a known constant. For scores \(z_i\) at the actual level \(t\),
\[
 8\,e_3(z_i-t/4)=\prod_{j=2}^4 \bigl(2(z_1+z_j)-t\bigr).
\]
Thus fixing this one coefficient and \(t\ne0\) already costs \(L\) per full quartet, without exposing any target head: if the product is nonzero factor it and solve the three paired sums; if zero, one pair and its complement each have nonzero exact signed sum \(t/2\), and both cost \(L\). At an old \(p\mid t\) the three factors reduce to two actual chord scores and the actual same-sign pair score (with the obvious signs/orientation). Their product is not the square of the old crossing head ratio. A measured **short exact** menu for this coefficient would have a larger budget than §1, but neither the color result nor old \(H,Q\) supplies it.
