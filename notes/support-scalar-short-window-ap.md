# A scalar short-window AP bound for true normalized cubic chords

**New restricted estimate, not a bound for the unrestricted scalar eighth.**
Fix an integral cubic \(P(z)=az^3+bz^2+cz+e\) with \(a\ne0\). For fixed \(0<c_*<C_*\), let
\[
 c_* n\le p,X\le C_* n,\qquad 1\le y<x\le M\le C_*n^2,\qquad
 (h,k)=\left((x-y)/p,(P(x)-P(y))/p\right),\quad p\mid x-y .
\]
Here \(p\) can be any positive integer; in applications it is the actual stride prime. We count actual chords, with any further subset restrictions permitted. The auxiliary variable \(n\) is a scale parameter and need not be the number of roots for the local theorem.

Let \(D\ge5\) be an integer, and fix \(\sigma,\ell>0\) with
\[
              D^2\sigma+(D+1)\ell<D-4.                       \tag{1}
\]
In one horizontal window \([X,X+H]\) with \(1\le H\le n^\sigma\), let the true scores also lie in any supplied progression \(k=A_0+d i\), \(0\le i<L\le n^\ell\), \(d\in\mathbb Z_{>0}\). Then
\[
 \boxed{\quad
 \#\{\text{actual chords}\}\le
       \Delta(n)(1+\sqrt L),\qquad
 \Delta(n)=\exp\!\left(C\frac{\log(3n)}{\log\log(10n)}\right).
 \quad}                                                     \tag{2}
\]
Moreover, except for at most \(\Delta(n)\) exact horizontal columns (which may depend on the window and the AP), the count is at most \(\Delta(n)(1+L^{1/3})\). Constants depend only on \(P,c_*,C_*,D,\sigma,\ell\), in particular on the strict margin in (1); they are independent of the starting score, step, sparsity or location of the root set, and the prime factorization of the step. The same result counts distinct scalar scores. All heights below are \(n^{O(1)}\) with constants depending on those fixed parameters. In particular, for equal exponents \(H,L\le n^\beta\) one may take any \(\beta<5/91\) by \(D=9\). Nothing here asserts that a prime-stride inverse supplies any AP at all.

## 1. Two elementary facts

Each chord satisfies \(h\mid k\). For fixed \(h>0\) the frequency is a genuine degree-two polynomial in \(y\), with leading coefficient \(3ah\), so \((h,k)\) has at most two ordered lifts. A special form of the chord identity used below is
\[
 (3a(x+y)+2b)^2
  = 12a(k/h)-3a^2p^2h^2-(12ac-4b^2).                     \tag{3}
\]

Here is a uniform counting fact about a rational polynomial \(R(z)=F(z)/q\) of fixed degree \(s\ge1\), with \(F\in\mathbb Z[z]\), \(q>0\), and nonzero leading coefficient \(A\). Suppose all coefficients and \(q\) have polynomial height in \(n\). The number of integers \(z\) with \(R(z)\) integral in any interval of length \(L\) is at most \(\Delta(n)(1+L^{1/s})\). Indeed, the real preimage is the union of at most \(s\) intervals. If one component has length \(w\), evaluating an \(s\)-fold finite difference along \(s+1\) equally spaced points gives \(|A|s!(w/s)^s\le 2^s qL\). At each \(\pi^e\Vert q\), write \(v=v_\pi(A)\). For \(e>v\) the equation \(F(z)=0\bmod\pi^e\) lies in at most \(s\) classes modulo \(\pi^{\lceil(e-v)/s\rceil}\): otherwise use \(s+1\) solutions distinct at that reduced pitch in the Lagrange formula for \(A\). Every denominator then has \(\pi\)-valuation at most \(s(\lceil(e-v)/s\rceil-1)<e-v\), contradicting the valuation of \(A\). Take pitch one when \(e\le v\). CRT gives at most \(s^{\omega(q)}\le\Delta(n)\) lanes of pitch at least \((q/\gcd(q,A))^{1/s}\), which cancels the real width since \(\gcd(q,A)\le |A|\). The bound also works when \(L=1\). Applied to \(R(y)=(k(h,y)-A_0)/d\), it proves (2) on any one fixed exact column. With at most one distinct score the point bound is immediate in each column, and globally either that score is nonzero (so \(h\mid k\) costs \(\Delta(n)\)) or zero. For a fixed cubic and \(x>y\ge1\), the latter has only boundedly many lifts: \(P\) is eventually strictly monotone and any \(P(y)\) from the bounded initial segment has at most three preimages. We may henceforth assume at least two distinct actual scores.

## 2. An auxiliary polynomial from the integer slopes

Shift the AP index to the first actually occupied index and shorten the AP if needed. Then \(|A_0|,d\ll n^5\) since \(k=(P(x)-P(y))/p\), and \(0\le i<L\) still. Write
\[
 g_0=\gcd(|A_0|,d),\qquad A_1=A_0/g_0,\qquad d_1=d/g_0 .
\]
Partition by \(g=\gcd(h,g_0)\), with at most \(\Delta(n)\) choices. For \(g>H\) there is at most one \(h\) in the window. For \(g\le H\) put \(h=g(h_0+u)\) with \(h_0=\lceil X/g\rceil\) and \(0\le u\le H/g\). Then \(h_0\asymp n/g\), and
\[
             h_0+u\mid A_1+d_1 i,\qquad
             \gcd(h_0+u,d_1)=1.                           \tag{4}
\]
Indeed \(\gcd(h/g,g_0/g)=1\), and \((A_1,d_1)=1\).

We seek a nonzero \(F(u,i)=F_0(u)+iF_1(u)\) with \(\deg F_j\le D\), integer coefficients and
\[
                   d_1F_0(-h_0)-A_1F_1(-h_0)=0.           \tag{5}
\]
Put \(X_0=n/g\) and use the **upper bounds** \(W_0=2n^\sigma/g\), \(L_0=2n^\ell\); in the \(g\le H\) case \(W_0\ge2\). For the coefficient of \(u^r i^j\), consider integers between \(0\) and \(\lfloor c_0X_0/(W_0^r L_0^j)\rfloor\), \(0\le r\le D,\ j=0,1\), with \(c_0>0\) a sufficiently small fixed constant. All these bounds grow by a power, since (1) implies \(D\sigma+\ell<1\) and for \(g=n^\gamma,\ 0\le\gamma\le\sigma\),
\(1-\gamma-r(\sigma-\gamma)-j\ell\) is positive. For completeness the \(r=0\) minimum is \(1-\sigma-\ell>0\); for \(r\ge1\) the minimum is at \(\gamma=0\).
The logarithm to base \(n\) of the number of candidate arrays is at least
\[
 2(D+1)(1-\gamma)-D(D+1)(\sigma-\gamma)-(D+1)\ell-o(1).
\]
Their integral images under the map on the left of (5) range over at most \(O(n^5 X_0(1+(h_0/W_0)^D))\) values, with exponent \(D+6-D\sigma-\gamma+o(1)\). The difference in exponents is
\[
 D-4-D^2\sigma-(D+1)\ell+(D^2-D-1)\gamma-o(1)>0.
\]
Subtract two arrays with the same image. Their difference is a nonzero \(F\) as in (5); by the choice of \(c_0\) it satisfies \(|F(u,i)|<h_0+u\) throughout the actual box. By (4) and (5), \(h_0+u\mid F(u,i)\), hence every actual point obeys \(F(u,i)=0\).

The polynomial \(F_1\) cannot vanish identically. Otherwise \(F_0(-h_0)=0\); a nonzero \(F_0\) with its initial zero coefficients removed has a nonzero constant coefficient divisible by \(h_0\), impossible because every coefficient is smaller than \(h_0\) in absolute value. There are at most \(D\) exceptional columns with \(F_1(u)=0\). On other columns \(i=-F_0(u)/F_1(u)\). Cancel their common polynomial factor and use coprime integral numerator and denominator (allowing a constant scaling to be absorbed into the denominator). These have polynomial height: bounded-degree rational gcd and exact division can be carried out by bounded-size rational linear systems over the original coefficients. A nonconstant denominator on an integral value divides the nonzero resultant of the numerator and denominator. There are divisor-many possible nonzero signed denominator values, each with at most \(D\) preimages. Put these in the exceptional column set.

If the quotient is a polynomial of degree at least three, Section 1 bounds its integral indices by \(\Delta(n)(1+L^{1/3})\). For smaller degree, write the resulting \(k\) as a rational polynomial in the original \(h\), with coefficient heights \(n^{O(1)}\). If its constant term is nonzero, clearing denominators and using \(h\mid k\) shows that \(h\) divides a fixed nonzero integer of polynomial height. If the constant term is zero then \(k/h\) is affine in \(h\). By (3), completing the square in \(h\) and clearing denominators gives an equation \(U^2+A V^2=N\) with \(A>0\) integral, \(A,|N|\le n^{O(1)}\), where \(U,V\) are affine rescalings of \(3a(x+y)+2b\) and \(h\), with nonzero scale factors. If \(N<0\) no point exists, and if \(N=0\) at most one pair exists. If \(N>0\), regard \(U+V\sqrt{-A}\) as an algebraic integer in \(\mathbb Q(\sqrt{-A})\): there are at most \(\tau(N)^2\) ideals of norm \(N\) by prime ideal factorization, and at most six generators per principal ideal of that norm. Thus this branch costs at most \(\Delta(n)\) actual points. One may instead record its columns as exceptional.

Sum over the possible \(g\)'s and all exceptions, using the separate genuine quadratic bound on each exceptional column. Products of a fixed number of factors \(\Delta(n)\) can be absorbed by increasing \(C\). This proves both claims.

## 3. Sharp one-column example and the variation consequence

For the pure cube, take a prime \(p\asymp n\), a fixed \(h\asymp n\), \(J=ph\), an integer \(R=o(p)\), \(v\asymp J/R\) with \(p\nmid v\), and an integer \(c_0\asymp R\) with \(c_0v>J\) and \(c_0v-J\) even. (Choose \(v\) odd if needed.) Put \(y_0=(c_0v-J)/2\), \(y_t=y_0+vt\), \(x_t=y_t+J\) for \(1\le t\le R\). All roots have height \(O(n^2)\), and the pairs are disjoint because their \(p\)-classes are distinct. With \(k_t=(x_t^3-y_t^3)/p\),
\[
              k_t-k_0=3h v^2(t^2+c_0t).
\]
These are \(R\asymp\sqrt L\) distinct actual scores in a single AP of \(L\asymp R^2\) terms, even on a physical matching. Additional roots are unnecessary for sharpness, and not asserted to produce full eighth-moment excess. The [accompanying exact regression](../experiments/support_scalar_short_window_ap_checks.py) also tests the general cubic identity (3), normalization, and integer exponent arithmetic.

For a long AP with \(\asymp n\) indices, suppose that \(\gg n\) of them are realized by true chords in a **single fixed** \(p\asymp n\) bank, with \(c_*n\le h\le C_*n\). Choose one actual lift per occupied index and order the lifts by index. Partition the index range into consecutive blocks of length \(\lfloor n^\ell\rfloor\). In a block containing \(b_i\) chosen lifts the range of their \(h\)'s contains at least \(b_i/(\Delta(n)(1+n^{\ell/2}))\) consecutive windows of width \(n^\sigma\), up to endpoints. Internal variation of that block is at least its range. Summing disjoint block paths gives
\[
 \sum_j |h_{j+1}-h_j|
 \ \gg\ n^\sigma\left(
         \frac{n}{\Delta(n)n^{\ell/2}}-O(n^{1-\ell})\right)
 \ \gg\ n^{1+\sigma-\ell/2-o(1)} .                         \tag{6}
\]
Thus for **every fixed** \(\eta>0\), \(D=8\) and a sufficiently small fixed \(\ell>0\), with \(\sigma\) just below \(1/16\), imply variation \(\gg_\eta n^{1+1/16-\eta}\). More generally the same cover bounds the population of a given low-variation path by \(O(\Delta(n)n^{\ell/2}(1+n^{1-\ell}+\operatorname{Var}(h)/n^\sigma))\). A monotone path, or a bounded number of monotone pieces, cannot provide dense occupation of this AP: for instance choose a fixed small \(\ell\) and \(\sigma>\ell/2\) in (1). This is a fixed-power **conditional** loss on the AP/low-variation sector; no such path is forced by the inverse as currently proved.

## 4. Implications for the truly scalar projection

Let \(S\) be distinct scalar scores from a single such short horizontal window, and let a proper rank \(r\) GAP of volume \(V\) contain \(S\), with longest side \(L_{\max}\). Split into AP slices along that side, and then divide each slice into segments of at most \(n^\ell\) terms. Trimming to actual occupied indices allows every segment to use the theorem, even if the supplied GAP initially has enormous coefficients. Counting over the segments gives, with \(L_*=\min(L_{\max},\lfloor n^\ell\rfloor)\),
\[
                    |S|\ll \Delta(n)V/\sqrt{L_*}.          \tag{7}
\]
In particular a **supplied fixed-rank** carrier with \(V\) only a sufficiently small fixed power larger than \(|S|\), where \(|S|\ge n^\beta\) for fixed \(\beta>0\), can be contradicted by (7), since \(L_{\max}\ge V^{1/r}\).

There is also an **unconditional but only log-log** saving for a single such window when \(|S|\ge n^\beta\). Let \(K_-=|S-S|/|S|\). Plünnecke–Ruzsa gives \(K_+=|S+S|/|S|\le K_-^2\). Green–Ruzsa [Theorem 1.1](https://arxiv.org/pdf/math/0505198) in the torsion-free group \(\mathbb Z\) gives a proper GAP of dimension \(r\ll K_+^4\log(K_++2)\) and volume at most \(|S|\exp(O(K_+^4\log^2(K_++2)))\). If \(K_-\le(\log\log n)^{1/8-\varepsilon}\) for any fixed \(0<\varepsilon<1/8\), then \(r=o(\log\log n)\), and \(\log L_*\gg \log n/\max(1,r)\) dominates both \(\log\Delta(n)\) and the volume overhead. This contradicts (7). Hence \(K_-\ge(\log\log n)^{1/8-o(1)}\). If \(\mathcal E(S)=|S|^3/K_E\), Reiher–Schoen [Theorem 1.2](https://arxiv.org/pdf/2308.10245) supplies \(S'\subseteq S\) of size \(\gg |S|/\sqrt{K_E}\) with difference doubling \(O(K_E^4)\). Taking \(K_E\le(\log\log n)^{1/32-\varepsilon}\) would retain \(|S'|\ge n^{\beta/2}\) and contradict the previous bound. Thus
\[
        \mathcal E(S)\le |S|^3/(\log\log n)^{1/32-o(1)} .
\]
The exponent notation in these two log-log statements means that every fixed smaller exponent holds for sufficiently large \(n\), not a power of \(n\) saving. Neither Freiman at polynomial doubling nor the dyadic separation alone supplies the bounded-rank carrier required for a power saving.

## 5. Exact relation to the literature and the main obstruction

[Lai–Wu, arXiv:2611.32210v1](https://arxiv.org/html/2611.32210v1#S5), Props. 5.1, 5.5 and 5.9, use integrality of the slopes \(k/h\), a nonzero vertical-displacement divisor bound in one horizontal column, and short-window lower bounds for the **planar** vector difference set. Their exponential-sum Theorem 1.1 and Prop. 2.5 start with joint linear and cubic equalities, not scalar eightfold collisions. Our independent auxiliary polynomial above uses the same slope integrality, but counts points whose **scalar** score lies in a supplied integer progression. At no point is a scalar additive cube promoted to a planar additive cube or a projection fiber assumed bounded because its points have few lifts.

The estimate does not sum all mixed windows. Even for one owner, a scalar equality permits its four chords in four different horizontal windows. Bounding the sum by separately paying each window, or by Minkowski, can lose more than the power in (6) or the log-log in (7). The next required input is an inequality for weighted cross-window correlations on the same genuine \(p\)-bank, or a proof that an actual excess forces score-carrier rank/variation within the budget above. No change to the unrestricted target is implied.
