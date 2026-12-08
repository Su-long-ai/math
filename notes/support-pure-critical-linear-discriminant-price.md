# Pure critical linear-discriminant fits: a genuine single-view fifth-power cut

**Unrestricted cubic eighth moment OPEN.** The [bihead forecast cut](support-bihead-linear-discriminant-forecast-cut.md) pays noncritical linear square charts and the two-view critical branch. Here on pure cubes the *one-view* critical chart itself is paid in its natural prime range. In particular this removes that branch on the critical \(M\asymp n^2\) positive bank, without a reverse forecast. A different genuine positive prime scale gives the same local result at lower raw heights; it does not preserve a signed winner from another prime scale. A numerical or functional forecast must still actually be supplied.

## 1. The prime really comes from one of the two integer square-root factors

Use the original pure-cube matched chord, with the usual actual five inputs \((E,h)\), unknown actual mate \(z>0\), true lag \(t\ne0\), and \(p\in[P,2P]\) its true assigned prime. Write \(A\) for the known scalar such that \(t=\pm(z^3-A)\) and \(d=|t|/p\). Reflection handles an all-negative pure sector; there is no nonpure coefficient change here. We consider an early bounded-degree affine-in-label fit in \((p,d)\) whose linear discriminant chart is **critical**, hence for pure cubes has zero at \(z=0\), in the exact sense of [the critical-preimage classification](support-bihead-linear-discriminant-forecast-cut.md). There are \(J\) choices of the rule at the prefix. In the actual chart write
\[
                      z=\alpha u^2,\qquad \alpha>0\ \text{squarefree},\quad
                      u\in\mathbb Z ,
\]
including at most the two signs of \(u\). Normalizing by the rational square class is legitimate after the early chart is specified: \(z\) is a physical integer, so \(\alpha z\) a rational square means exactly \(z=\alpha u^2\). Both branches of a solved quadratic in the labels may be retained at a bounded cost.

If either label in this parameter is a nonpolynomial rational function, its integrality pays by the fixed-resultant argument. A constant \(d\) uses the [single-view numeric price](support-single-view-antilag-singular-reversal.md) under its stated gates. A constant \(p\) uses the original ordinary root dictionary if supplied. It also pays **without** that dictionary on the alternate prime range \(p>\sqrt M\) and \(p\nmid z\): here the genuine native congruence \(\alpha^3u^6\equiv A\bmod p\) is nonzero in its leading term (\(p\nmid\alpha\)); each root residue lifts at most \(O(1)\) times in the actual \(|u|\le\sqrt M\) interval, and there are at most six roots over the field. This argument is only for the critical chart and does not claim a whole-palette p-dictionary at smaller primes.

Suppose now both actual label functions are nonconstant polynomials in \(u\). Remove the early \(Z^3-A\) rational-root prefixes by [their global fifth-power cut](support-hidden-mate-rational-antilag-forecasts.md). Then every irreducible factor of \(\alpha^3u^6-A\) has degree 3 or 6, since \(z=\alpha u^2\) gives a point over a cubic root. Split into antipodal monic cubics as in the previous proof. Its two highest even subsidiary coefficients vanish, so the nonzero \(u^2\)-coefficient alternative would give a rational root (explicitly \(u=-\lambda/2\) for that coefficient \(\lambda\)); it is already paid. Hence \(A=\alpha s^2\) with \(s\in\mathbb Z\), using squarefreeness of \(\alpha\) and integrality of \(A\). The actual label polynomials are scalings of the two factors of
\[
                     z^3-A=\alpha(\alpha u^3-s)(\alpha u^3+s).
\tag{1}
\]
In particular the chosen true prime has the formula
\[
                      p=\frac{a}{B}(\alpha u^3+\epsilon s),
       \qquad \epsilon\in\{\pm1\},\quad B>0,\quad (a,B)=1
\tag{2}
\]
with the coefficient \(a/B\) determined by the early fit. The capital \(B\) in (2) is an integer denominator, not the original exact level box. Integrality gives \(B\mid\alpha u^3+\epsilon s\). If \(|a|>1\), primality forces the *numeric* \(p=|a|\), a case already paid. Thus only \(a=\pm1\) need be considered. We have not assumed that an arbitrary original lag factor is of shape (2): it is the consequence of this exact critical-linear forecast and its factorization.

## 2. The dangerous precision loss is a true square factor of \(\gcd(t,z^3)\)

Let \(g=\gcd(B,\alpha)\), \(D=B/g\) and \(V=\gcd(D,|u|^3)\). A genuine hit has \(g\mid s\); also \((\alpha/g,D)=1\). Divide the congruence in (2) by \(g\), to get the actual cubic congruence with unit leading coefficient
\[
                  u^3\equiv -\epsilon(s/g)(\alpha/g)^{-1}\pmod D .
\]
Its squarefree/cofactor pitch need not be unit: the [actual cube-tag estimate](support-single-view-antilag-singular-reversal.md) gives \(L\) classes of pitch \(\ge D/V^{2/3}\) after divisor tags. Here \(V\mid s/g\) as well as \(u^3\). Consequently the following is an **exact common modulus**:
\[
              \alpha g^2 V^2\mid \gcd(|t|,|z|^3).
\tag{3}
\]
Indeed (1) gives divisibility in the lag; \(z^3=\alpha^3u^6\) gives the other divisibility. In particular \(g^3V^2\le \gcd(|t|,|z|^3)\), since \(g\mid\alpha\).

On the actual dyadic \(z\)-shell \(Y\asymp |z|\) we have \(|(\alpha u^3)'|\asymp \alpha u^2\asymp Y\), on either fixed real sign of \(u\). The literal prime window in (2) has length \(O(PB)\) in \(\alpha u^3\). Thus the known \(D\)-pitch gives the following actual candidate count, *without naming the prime*:
\[
      \#u \ \ll L\{1+P g V^{2/3}/Y\}
        \ \le\ L\{1+P\,\gcd(|t|,|z|^3)^{1/3}/Y\}.
\tag{4}
\]
The raw derivative and the integer pitch are taken in the same actual parameter. In particular there is no factor for enumerating integers in a high square class.

On octets with pairwise raw gcds \(\le B_{\rm raw}\), the [unconditional singular reversal](support-single-view-antilag-singular-reversal.md) already pays every large true \(\gcd(|t|,|z|^3)\gg M B_{\rm raw}^3\), at cost \(Ln^5\). On the survivors (4) is \(L\{1+P M^{1/3}B_{\rm raw}/Y\}\). Give the five inputs, try the \(J\) early fits and the possible tag dyads, and complete the complementary nonzero physical score by divisors. Thus a sufficiently macroscopic \(Y\) with
\[
                         P M^{1/3}B_{\rm raw}\ll Y
\tag{5}
\]
gives the full \(Ln^5J\) global price for one critical linear fit. More generally, if the threshold in the singular reversal is chosen \(S\) instead of \(M B_{\rm raw}^3\), the bound is
\[
                L n^5 \left[ J(1+P S^{1/3}/Y_*)+
                                      1+ M B_{\rm raw}^3/S\right]
\tag{6}
\]
on raw shells \(Y\ge Y_*\), with the same admissible constant-prime branch. The factor \(1+M B_{\rm raw}^3/S\) is just the actual reverse root count per divisor of the known other endpoint's cube. One may use the smaller reverse width instead of \(M\) when its true dyads supply it.

## 3. Slots, heights, and honest prime choices

In a fixed pure least-height example the same pure polynomial on smaller absolute subsets, with one-slot Hölder, removes all \(|z|\le M n^{-c}\) occurrences at power-small cost, and the pairwise raw-gcd cutoff gives \(B_{\rm raw}\le n^{u_0}\). Thus (5) follows from \(P n^{c+u_0}\ll M^{2/3}\). On the ordinary positive low-native bank \(P\asymp n^{1+\beta}\) this applies for \(M\ge n^{3/2+\epsilon}\) with suitably small \(\beta,c,u_0\), in particular at the critical \(M\asymp n^2\). Together with the old [one-sided noncritical square-chart price](support-bihead-linear-discriminant-forecast-cut.md) at that bank, it treats this exact linear-discriminant predictor class without the reverse forecast on the high-height pure branch. No general affine-in-label discriminant is assumed linear.

There is also a separate true positive marking where (5) is available at smaller raw heights. For \(M\le n^{3/2+\epsilon}\) with \(\epsilon\) small, use \(P\asymp M^{7/12}\): it exceeds \(\sqrt M\) with a margin, \(P n^{c+u_0}\ll M^{2/3}\), and \(P\ll n\ll U\) on the diffuse \(U\)-row boxes. Match the actual first scores modulo the marked \(p\) exactly as in the positive bank extraction. This range does not permit the earlier raw-injective whole-palette dictionary. It is not needed here: the only extra unary cut is \(p\nmid\) each participating nonzero root, whose failure excludes only \(O(1)\) primes of this dyad per root. Similarly nonzero true first scores can be made native units by the same cut. To see actual positive matching, retain a constant fraction of the average unary rosters; use Cauchy in at most \(p\) true residue cells. Equal exact scores cost \(LNU\) per prime and are negligible against \(NU^2/P\). Repeated raw or previously power-small excluded octets count only \(O(1)\) times over this dyad by their nonzero integer lags. Choosing the old \(Q\) exponent last keeps any such old loss negligible; select one eligible prime per surviving edge. This is a genuine positive raw-height-adapted marking, not an independent auxiliary \(p\) appended to a selected later tuple. No signed result or dictionary-dependent spectral null at \(P>n\) is transported to this scale. The claim on this alternate bank is only the **critical** linear branch.

The missing piece remains an actual explanatory fit or a direct global scalar estimate without one. A dynamical choice of one of these prime ranges is not a proof that any useful early forecast exists. The nonpure critical branch needs separate work, notably because its square-root cubic \(u\mapsto \alpha u^3+bu\) does not give the pure monomial square in (3).

[True arithmetic regression](../experiments/check_pure_critical_linear_discriminant_prime_factor.py): 258 actual same-layer pure-cube source/target factor marks, including 74 nontrivial \(V\)'s and 54 nontrivial \(g\)'s; a separate 47,491 local identity check covers cases with simultaneous nontrivial tags. These fixtures check (1)--(4) on natural integer data and do not assume a global-excess distribution.
