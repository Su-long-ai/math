# The literal native receiver also permits the actual target upper gap

This refines the [moving native-score curve receiver](https://github.com/Su-long-ai/math/blob/6e4b9e2114a6982384ea2d514aecc8526a7470c1/notes/support-native-score-curve-forecasts.md) in a different direction. At the same original live native \(p\mid t\), for each complete true \(E\), supply **two arbitrary rational functions of bounded degree**
\[
 H=A_E(r,h),\qquad V=B_E(r,h).
\]
The input \(r\) is the **actual target upper gap** and \(h\) its shared native cubic score. Then at most \(O_D(n)\) live true targets in the globally raw-injective bank can match both, and a menu of \(J\) pairs costs \(O_D(LJn^5)\) across all original nonzero \(t\), primes and source records. The menu is allowed to depend on the entire \(E\), the old \(p,t\), and the old data; it may not assign an independent function to each eventual target. These are moving rational forecasts on two target coordinates, not an arbitrary algebraic surface in \((r,h,H,V)\). The main scalar eighth remains open.

## 1. The rational forecast is cut on the genuine target surface

Use exactly the prior original convention \(E=(a,b)\), target \(F=(c,d)\), source gaps \(j,k\), target gaps \(r,s\), source sums \(X,Y\), target sums \(u,v\), with native scores \(g,h\). After imposing the additive forecast one has, on the same live terms,
\[
 s=k-\frac{k}{A_E(r,h)/(g-h)-r/(j-r)}.
 \tag{1}
\]
Thus \(s\) itself is a rational function of \((r,h)\). The target endpoint sums have the actual factorizations
\[
 3ru^2=4h-r^3-4\kappa r,\qquad
 3sv^2=4h-s^3-4\kappa s.
\]
All fibres over \((r,h)\) are bounded on the live region; the issue is to exclude a component dominating that plane. Work over the field \(K(r)\), \(K=\overline{\mathbb F}_p\), \(r\) transcendental, in the place \(h=\infty\). The characteristic exclusions are just \(p>3\). Normalize pole orders by the order of \(h\). Since \(s\) is rational, its Laurent orders in \(h^{-1}\) are integers. A putative \(V=B_E(r,h)\) must likewise have integer orders and a Laurent expansion in integer powers of \(h^{-1}\).

The vertical same-native-score formula, in the actual sign convention, is
\[
 \varphi(c,d)
 =-\frac{h(r+s)}{4rs}\left((v-u)-\frac{(s-r)^2}{v-u}\right).
 \tag{2}
\]
The horizontal is the literal cubic rational function from the previous note. For fixed finite \(r\) its normalized first correction is
\[
 \varphi(a,c)=-\frac{3j}{8(2j+r)}u^3
 \left[1+\frac{3r+2X(r-j)/(r+2j)}u+O(u^{-2})\right].
 \tag{3}
\]
The numerator of the \(1/u\) coefficient has leading coefficient 3 as a polynomial in \(r\); it is not identically zero. These formulas do not normalize by a newly sampled divisor or change the old weights.

## 2. Exhaust the leading possibilities for the actual lower gap \(s\)

**Finite nonzero \(s_0\ne-2k\).** The two horizontal factors both have pole order \(3/2\); \(u,v\) have pole order \(1/2\) and the two leading denominator coefficients in their own sums are nonzero. In (2), if \(s_0\ne\pm r\), then both the leading \(r+s\) and the leading \(v-u\) are nonzero, so the vertical also has order \(3/2\). If \(s_0=-r\), the \(r+s\) factor only changes that order by an **integer**. If \(s_0=r\) with opposite leading signs of \(u,v\), there is no degeneracy. With equal leading signs use
\[
 v^2-u^2=(s-r)\left(-\frac{4h}{3rs}-\frac{s+r}{3}\right).
\]
Then \(v-u\) has the order of \((s-r)h^{1/2}\), and the term \((s-r)^2/(v-u)\) is one integer power of \(h\) smaller. Again the only change is an integer. The identities \(s=\pm r\) throughout a component are not live: \(s=-r\) kills the displayed actual vertical numerator, and \(s=r\) with the same native score is the repeated or signed-reflected target chord. Thus on every live branch \(V\) has half-integral nonintegral order.

**Small lower gap \(s\to0\).** Say \(s\asymp h^{-m}\), \(m\ge1\). Then \(v\asymp h^{(m+1)/2}\) dominates \(u\); (2) and the literal leading horizontal both give \(\varphi(c,d)\sim-3v^3/16\sim\varphi(b,d)\). For (2) use \(h/s\sim3v^2/4\); in the horizontal, the coefficients of \(v^5,v^2\) are units as \(s\to0\) and all other coefficients have no \(s\)-poles. Thus \(V\) has pole order \(3/2\).

**Large lower gap \(s\to\infty\).** If \(s\asymp h^m\), \(m\ge1\), then \(v/s\to\rho\) with \(3\rho^2=-1\). Both scaled lower raw endpoints \((\rho\pm1)/2\) are nonzero. In the literal \(\varphi(b,d)\), the head-score factor has order \(3m\), the determinant factor \(kQ(d)-sQ(b)\) has order \(m\) since \(Q(d)=h/s\) and \(Q(b)=g/k\ne0\), and its secant denominator has order \(3m\), with leading cubic proportional to the product of the two scaled lower roots times their nonzero difference. Thus \(\varphi(b,d)\) has order \(m\). In (2) the two displayed terms of its last bracket have common scale \(s\), with nonzero leading difference \(\rho-1/\rho\). The vertical has order \(m+1\); \(V\) has order \(1/2\). This treats arbitrarily high fixed pole orders of the rational forecast and does not require any bound on the residual carry in integers.

**The true horizontal leading-denominator resonance \(s_0=-2k\).** This exception cannot simply be regarded as a generic half-integral pole. Here \(v/\sqrt h\) has nonzero leading coefficient in \(K\), and \(v/\sqrt h\) has an expansion using only integer powers of \(h^{-1}\) over \(K(r)\), after the sign is chosen. Thus \(\varphi(b,d)\) has a half-integral leading order, with its leading and first relative \(h^{-1/2}\) coefficients both in \(K(r)\), whatever the first nonzero horizontal denominator coefficient is. All factors are live. The vertical order is \(3/2\) and its normalized expansion has **no** relative \(h^{-1/2}\) term: both \(u/\sqrt h,v/\sqrt h\) and \(r,s\) use only integer powers of \(h^{-1}\), and the second displayed term in (2) is a full \(h^{-1}\) smaller. The top horizontal still has order \(3/2\) by (3). If the total order is half-integral nonintegral we are done. If it is integer, its next relative \(h^{-1/2}\) coefficient is the sum of a rational function in \(K(r)\) from the lower horizontal and the nonzero
\[
 \frac{3r+2X(r-j)/(r+2j)}{\overline{u/\sqrt h}}
 \ \in\ K(r)^\times\sqrt r
\]
from the upper horizontal. It cannot vanish because \(r\) is nonsquare in \(K(r)\). A rational \(B_E(r,h)\) would have no such term. Thus no dominating component is possible here either, including when the first lower correction happens to vanish.

This exhausts (1), and proves dimension at most one for the bounded-degree live incidence. Its degree is bounded solely by the forecast degree after clearing *live* denominators. Slice any nonconstant actual raw coordinate of each component among its at most \(n\) original allowed residues; Bezout and the old raw injection complete the \(O_D(n)\) bound. The same aggregation \(\sum_{p,t}R_{p,t}\le Ln^4\) uses the true nonzero \(t\) and no independency between primes or rows. Static weights may only decrease the count up to their original caps.

## 3. What input was allowed and what remains open

At fixed \((r,h)\), the actual upper chord is already determined up to its two native midpoint square roots; the signed raw isolation gives at most boundedly many physically realizable ones. Its true score and \(t\) then give the exact opposite score, with divisor-many lifts. Thus a completely arbitrary lookup in \((r,h)\) is not forbidden; the result specifically excludes **bounded rational complexity** as a dense explanation. A bounded-degree algebraic surface is also not interchangeable with these two rational functions. For prescribed rational \(s\), the two quadratic branches already make the true \(V\) an algebraic function of degree at most four over \(K(r,h)\) on the whole two-dimensional target chart.

Nor should one replace \((r,h)\) by the two arbitrary raw upper endpoints in this algebraic obstruction. For example for pure cubes over the function field, the tangent map sends \((x,y)\) to
\[
 \left(\frac{x(x^3-2y^3)}{x^3+y^3},
       \frac{y(y^3-2x^3)}{x^3+y^3}\right)
\]
with the very same native \(x^3-y^3\). This is the third intersection on the line of tangent direction \((y^2,x^2)\); generically it gives a different raw lower chord and two literal rational phases as functions of the two upper endpoints. No general dimension drop could hold for that differently supplied prediction merely by the present argument. This last example is a geometric obstruction, not a claim of a fixed-power excess at actual old integer heights.

[Symbolic regression](../experiments/check_support_native_gap_score_forecast_jets.py) replays the exact first horizontal numerator/denominator jets, the true \(-2k\) resonance, the absence of a vertical odd first term, and the equal- and infinite-gap limits. The physical obstruction is still to **supply** a short rational menu at this native prime on substantial unchanged scalar mass.
