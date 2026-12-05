# A four-recut Fourier peak avoids sloped reversal-pair hyperplanes

**Scope.** Same actual ordered eight roots, old scalar roster weights, fresh measuring bank and bilateral unary viability as in the [four-recut mark](https://github.com/Su-long-ai/math/blob/4900dffa23c71cca4e95def700369836a2b94d26/notes/original-bilateral-four-root-prime-gcd.md). Besides selecting all four active additive frequencies, one can simultaneously require
\[
 \xi_1+\rho\xi_3\ne0\quad(\rho\in\mathcal A),\qquad
 \xi_2+\sigma\xi_4\ne0\quad(\sigma\in\mathcal B)
\]
for **any preassigned fixed finite sets** of nonzero rational slopes \(\mathcal A,\mathcal B\), at the same \(B/(Q^3\log Q)\) aggregate marked-peak scale. For example this keeps both sums and both differences of reversal-pair frequencies nonzero. This does not compare with a signed upper at those modes or the old conductor. The scalar theorem remains **OPEN**.

## 1. The only possibly full sloped lines after the other reversal pair is fixed

Let the first reversal pair's gaps, product and score be \(a,b,p=ab,g_1\) and \(-b,-a,p,g_3=t-g_1\). Let the other pair's corresponding data be \(c,d,p'=cd,g_2\) and \(-d,-c,p',g_4=t-g_2\). Set \(d_i=g_{i+2}-g_i\) for \(i=1,2\); these are actual scores, **not** shorthand for \(\pm t\). Put \(z=rs\) for the target moment triple \((r,s,g)\), and
\[
 U_1=(r-a)(s-b),\ V_1=(r+b)(s+a),\qquad
 U_2=(r-c)(s-d),\ V_2=(r+d)(s+c).
\]
All denominators, both \(z-p,z-p'\), and all four native values are units on the live chart. The charter has no target-root assumption: viable values are permitted from **any native target moment triple**, and actual vertices are a subset.

Fix the two forecasts \(h_2=\alpha,\ h_4=\beta\), nonzero. Their equations restrict \((r,s)\) to the bilinear plane curve
\[
 D_2=\alpha U_2-\beta V_2-d_2(z-p')=0,\qquad
 g=g_2+\alpha U_2/(z-p').                                      \tag{1}
\]
Assume the fixed source gates \(ab\,cd\,d_1d_2(a^2-b^2)(c^2-d^2)(p-p')\ne0\) and \(p'\ne-a^2,-b^2\); for the symmetric application also \(p\ne-c^2,-d^2\). They are fixed nonzero polynomials of the four actual source roots. Their *exact* zero cases cost \(O(Ln^5)\) at the original scalar scale: grid Schwartz–Zippel gives \(O(n^3)\) sources, followed by the actual complementary nonzero binary score and at most \(Ln^2\) level partners. The same gates exclude only \(O(1)\) primes in a polynomial measuring bank on every remaining true pair. Exclude the bounded constant and slope denominators as usual.

Fix a nonzero slope \(\rho\). If
\[
                             H_3-\rho H_1                        \tag{2}
\]
is constant along a live component \(C\) of (1), then at a finite point of \(C\cap\{rs=p'\}\) the genuine pole of \(g\) must cancel in (2). Such a point exists: on \(rs=p'\), multiply (1) by \(r\) to get
\[
             d\alpha(r-c)^2+c\beta(r+d)^2
\]
up to a unit sign. It has a finite nonzero root because \(c^2\ne d^2\) and \(\alpha\beta\ne0\), as in the [three-recut pole decoder](https://github.com/Su-long-ai/math/blob/b3cdaa6783f193bb0c5cedcd06c0eaf52621df75/notes/support-native-recut-bilinear-residue-decoder.md). None of those roots is \(c\) or \(-d\), so \(U_2,V_2\ne0\) there. If \(D_2\) splits, every surviving component is a nonzero vertical or horizontal line and meets the same hyperbola separately. Consequently (1) really gives a pole of \(g\) at the chosen point of each component, on its normalization. Since \(p\ne p'\), a pole of just one of \(H_1,H_3\) at this point cannot cancel, and their two anchor denominators cannot both vanish there by \(p'\ne-a^2,-b^2\). Hence (2) being constant forces the genuine relation \(U_1-\rho V_1=0\) at the point.

On \(rs=p'\), multiply \(U_1-\rho V_1\) by \(r\). The polynomial
\[
          -(b+\rho a)r^2+(1-\rho)(p+p')r-(a+\rho b)p'            \tag{3}
\]
is nonzero by \(a^2\ne b^2\). It gives at most two candidate points, after imposing units and both denominator gates \(U_2,V_2\ne0\). At such a point (1) forces
\[
                            \lambda=\alpha/\beta=V_2/U_2 .
\]
Thus all possible constant (2) components require a finite, source-dependent **ratio** menu \(\Lambda\) of at most two nonzero values. In particular if \(\alpha/\beta\notin\Lambda\), every prescribed affine line \(h_3-\rho h_1=\nu\) has \(O(1)\) live reachable forecasts at these fixed \(h_2,h_4\), uniformly in the intercept \(\nu\). One can bound the fibre either by bounded-degree Bézout, or by noting that the rational (2) then is nonconstant on every component. Each \((r,s)\) reads \(g\) by (1).

For each \(\lambda\in\Lambda\), all but \(O(1)\) **actual scalar choices** of \(\beta\) have the stronger property that any constant (2) must be zero. To see this, rewrite (1) as
\[
                  \beta(\lambda U_2-V_2)-d_2(z-p')=0.           \tag{4}
\]
A vertical/horizontal component on which (2) is constant has its fixed gap given by one of the at most two points from (3). Evaluating (4) on that line at its other gap zero (\(z=0\)) fixes \(\beta\) uniquely or gives no solution, since \(d_2p'\ne0\). For the remaining irreducible curve, intersect (4) with \(rs=p\). The coefficients of \(r,p/r\) in \(\lambda U_2-V_2\) cannot both be zero by \(c^2\ne d^2\). If one is zero, at most one \(\beta\) prevents a finite nonzero point, since \(d_2(p-p')\ne0\); if both are nonzero such a point always exists. The only bad points on this hyperbola for the first reversal pair are \(r=a,-b\) (where its two denominators can fail). Each again fixes at most one \(\beta\) in (4). At every other intersection \(g\) is regular from (1) and \(H_1=H_3=0\); therefore the constant (2) is zero. This gives a finite profile menu \(\Pi\) of exceptional \((\alpha,\beta)\), of bounded cardinality, and otherwise an affine sloped line with nonzero intercept has a bounded live fibre. Their roles can be exchanged using \(p\ne-c^2,-d^2\).

## 2. Paying the exact exceptional forecasts and lifting the finite menus

For any source, exact \(h_2,h_4\) in one of the finite profiles \(\Pi\) restrict a true target to a bounded-degree curve or finitely many gap triples by (1). The other potentially bad case is the two exact ratio equations
\[
 H_3=\rho H_1,\qquad H_2=\lambda H_4                         \tag{5}
\]
for one of the finite \(\lambda\)'s; we also use (5) for any fixed specified nonzero \(\lambda\). Unless on a finite exceptional set of gap pairs, the two equations solve for the same \(g\) by the respective rational functions
\[
  \frac{g_3U_1-\rho g_1V_1}{U_1-\rho V_1},\qquad
  \frac{g_2V_2-\lambda g_4U_2}{V_2-\lambda U_2}.
\]
They are different. Each displayed denominator has no cancellation with its numerator, since \(d_i\ne0\) and the corresponding \(U_i,V_i\) have no common factor. If \(\rho,\lambda\ne1\), the two bilinear denominators have different normalized constant coefficients \(p,p'\); they are not proportional. A bilinear polynomial of genuine degree two has no repeated linear factor in this characteristic, so their pole divisors are different. If exactly one ratio is one, one denominator is linear and the other a genuine bilinear, again with different pole divisors. If both are one, both denominators are multiples of \(r+s\); the two numerators, after subtracting \(t/2\), use \(U_i+V_i=2(z+p_i)+(j_i-k_i)(r-s)\). These have distinct constant coefficients after normalizing their \(z\) coefficients because \(p\ne p'\), and their nonzero scaling \(d_i/(j_i+k_i)\) cannot fix both. Thus (5) is on an actual curve (and the finite base-point fibres are vertical \(g\)-curves). This uses exactly the two compared pairs, not generic rank of a four-variable polynomial map.

A fixed complete target gap-gap-score curve of bounded degree carries \(O(Ln)\) actual partners: on the unit chart each triple reads the two midpoint squares, hence the lift to raw coordinates has bounded-degree curve components and bounded generic fibres, or directly keep the usual exact integer binary divisor bound at fixed nonzero scores. A nonconstant physical coordinate then ranges over the \(n\) actual roots with bounded intersection degree. For a fixed actual source \(t\) is known throughout. Summing over \(O(n^4)\) sources pays all exact bad pairs at \(O(Ln^5)\) for any fixed finite slope list. In particular the simultaneous two prescribed zero intercepts in the two reversal pairs are paid by (5), whether or not the second ratio is in \(\Lambda\).

For reduction at primes, \(\Lambda,\Pi\) are genuine finite algebraic menus of bounded degree and polynomial height in the old actual roots. They are constructed from the quadratic (3), by rational evaluations and the finite linear conditions in (4). This gives a uniform finite field comparison with the exact menus: use a splitting field of bounded degree for (3), clear denominators, ignore finitely many prime divisors of discriminants of its nonzero squarefree factors, leading coefficients, and the nonzero permitted-denominator norms. Degenerate factors are removed via the exact membership gates before reduction. Each finite native candidate then reduces from an algebraic one at the good primes. For any retained exact pair, a further accidental match of a fixed real ratio or profile can hold only at primes dividing a nonzero numerator norm of polynomial height. Thus the exceptional comparisons above exclude only \(O(1)\) measuring primes **per original pair**. This statement does not make those pair-specific exclusions into a unary mask. In the probabilistic bound below they are allowed with a weaker trivial estimate, and their aggregate cost is quantified.

## 3. All Fourier-subspace intersections, with exact old weights

Use the original \(Q=n^\sigma\) bank and the bilateral unary construction. Let \(b^+_{q,h}(E)\) be the original source weight multiplied by forward native viability for all four forecasts (and any original unary gates); define \(b^-_{q,h}(F)\) by reverse native viability or the original reverse unary divisor mask. These conditions depend on just one actual row, \(q,h\). Every exact true hit in the live chart survives, and the old unary divisor name bounds still hold. For marginal upper bounds one may ignore \(b^-\); forward viability alone suffices. The same physical live pair mask as in the bilateral construction stays in all sums. No pair-specific pruning of the new signed stock is required.

Take forbidden normal vectors consisting of the four coordinate vectors, and
\[
       (1,0,\rho,0)\quad(\rho\in\mathcal A),\qquad
       (0,1,0,\sigma)\quad(\sigma\in\mathcal B).
\]
Any nonempty intersection \(W\) of their dual hyperplanes has an annihilator \(W^\perp\) which is a direct sum of subspaces on the two reversal pairs \((1,3),(2,4)\). An affine forecast with the same \(W\)-projection as the true word \(H(E,F)\) ranges over the corresponding product of affine slices, of dimension \(d=4-\dim W\ge1\). On all but \(O(1)\) bank primes of each retained true pair, forward viability leaves at most \(O(q^{d-1})\) possibilities in this product:

* If \(W^\perp\) contains a coordinate direction, fix all the other \(d-1\) directions and apply the [uniform leave-one-out three-recut decoder](https://github.com/Su-long-ai/math/blob/b3cdaa6783f193bb0c5cedcd06c0eaf52621df75/notes/support-native-recut-bilinear-residue-decoder.md) to that missing coordinate.
* If just one reversal-pair sloped line varies, the other profile is fixed at its true word. Sections 1–2 give the bound outside the exact globally paid cases and the counted accidental primes. This includes zero intercept when its opposite ratio is *not* in the finite menu.
* If both reversal-pair sloped lines vary, consider the line of the second profile. When its intercept is nonzero, this profile crosses the finitely many \(\Lambda\) rays from the origin in \(O(1)\) points. Each such point can afford \(O(q)\) choices on the first line; all other \(O(q)\) profiles have \(O(1)\) choices. When its intercept is zero it is a fixed-ratio ray. If that ratio is in \(\Lambda\), only the finite profile exceptions \(\Pi\) can allow a whole viable line with **nonzero first intercept**. Two zero intercepts are exactly (5), with fixed ratios \(\rho,1/\sigma\); they have been paid globally, or occur accidentally at \(O(1)\) primes for each other pair.

For a random independent long-range integer forecast \(h\), a fixed affine slice condition of dimension \(d\) has probability \(O(q^{-(4-d)})\), and on it its viable fraction at good primes is \(O(1/q)\) by the preceding bound. This follows by counting residue grid boxes (the long range dominates \(q^2\)); no conditional independence of empirical row observations is used. The Fourier contribution of frequencies in \(W\), with the phase rotated by \(-h\), is exactly \(q^{-d}\) times the corresponding positive marginal peak. Thus its expectation is \(O(B/q^5)\) at good pair-prime instances. At the remaining \(O(1)\) primes for each pair, the trivial probability gives \(O(B/Q^4)\) after summing the total weighted bad instances over the bank. In contrast, the positive four-hit peak expectation is \(\gg B/(Q^3\log Q)\) by the old bilateral supply. Choose the integer forecasts also avoiding all exact unary zero values; conditioned on any actual hit this loses only \(O(M^4Q/H)\) by the same long-grid argument as before. The bad contribution estimates are upper bounds and can be restricted to this legal forecast event without increasing them.

Subtract all forbidden hyperplanes from full Fourier inversion by finite inclusion–exclusion. Each intersection has the nonnegative marginal contribution just bounded, so the total expected error in this subtraction is \(O_{\mathcal A,\mathcal B}(B/Q^4)\). At least one legal common forecast therefore gives
\[
 \sum_{q\sim Q}\frac1{q^4}
   \sum_{\substack{\xi_i\ne0\ (1\le i\le4)\\
          \xi_1+\rho\xi_3\ne0\ (\rho\in\mathcal A)\\
          \xi_2+\sigma\xi_4\ne0\ (\sigma\in\mathcal B)}}
    \operatorname{Re}\big(e_q(-\xi\cdot h) S_q(\xi)\big)
       \gg_{\mathcal A,\mathcal B} B/(Q^3\log Q).
\]
Here \(S_q(\xi)\) is precisely the original-weight sum on the bilateral unary masks and original live pair domain. In particular one may select a genuinely positive compatible mode at some measured \(q\), or take the sum of positive maxima over the measured bank. The mode and the prime may vary. The coexistence of these nonzero linear forms has not been converted into a signed bound at the actual old \(p\), and the fresh peak may still be explained by the zero-dimensional forecast-fibre geometry. No \(n^5\) global conclusion follows.

[Regression](../experiments/support-four-recut-sloped-forecast.js) checks the projected exact formulas, pole menus and all native forecast lines in one true four-root model across eleven usable primes and six slopes. It is not used as a proof of the curve or Fourier assertions.