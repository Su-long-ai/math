# A rational doubled section yields substantial order on the genuine native binary quartics

**Proved.** For the actual old \(q\mid h\) binary edge of a fixed depressed cubic, a canonically doubled point is rational over \(\mathbf F_q\) even when \(-3\) is nonsquare. It is a non-prime-to-\(q\)-torsion section over the ordinary target-sum line, except for a bounded, explicitly deletable menu of source sums. Consequently at fixed actual source and old \(q\) there are only \(O(B^3D)\) genuine target records whose doubled point has order at most \(B<q\). This gives a genuine polynomial-order supplier on all four old colored edges on the same positive graph used in the signed trace, without assuming pure cubes, constant \(j\), or a rough prime progression. It does not assign a common fixed curve to the varying \(j\)'s, nor a character lower for those new points.

## 1. An actual rational point on a model of the old quartic Jacobian

At the actual marked \(q\), fix a true upper source pair and write its sum, square sum and cube-polynomial score as
\[
 S=x+u,\qquad A=x^2+u^2,\qquad C=f(x)+f(u),\qquad f(X)=X^3+\kappa X.
\]
Signed score privacy gives \(C\ne0\) in \(\mathbf F_q\), so \(S\ne0\). For a target of that same score write \(s=a+b\) and
\[
 L=S-s,\quad U=A-\frac{s^2-2\kappa+2C/s}{3},\quad
 \Lambda_\kappa=(L^2+2\kappa)^2+3U^2 .
\]
A marked live edge has \(s\ne0\) and \(L\ne0\) modulo \(q\): otherwise either its score is zero or the two same-score unordered pairs have the same sum and hence are identical, contrary to raw residue privacy. As in the [native \(j,\Delta\) lift](support-native-rainbow-nonpure-j-disc-holonomy.md), the binary quartic has the genuine point \((L,3U)\) and is
\[
 y^2=-3l^4-12\kappa l^2+36K,\qquad 12K=\Lambda_\kappa-4\kappa^2
\]
at the old \(q\). Exclude the two smoothness failures \(\Lambda_\kappa=0,4\kappa^2\) by the previously proved \(O(D)\) per-source, per-\(q\) cut.

Complete its square over \(A_0^2=-3\):
\[
 y^2-(A_0l^2-6\kappa/A_0)^2=3\Lambda_\kappa .
\]
The standard explicit even-quartic transform \(X=2A_0(y+A_0l^2-6\kappa/A_0),\ Z=2A_0 lX\) gives the model
\[
 E_s:\quad Z^2=X^3+24\kappa X^2+36\Lambda_\kappa X .
\]
Its pointed Jacobian agrees over the base with the [previous short Weierstrass model](support-native-rainbow-nonpure-j-disc-holonomy.md): substituting \(X_{\rm short}=9X+72\kappa\), \(Z_{\rm short}=27Z\) checks the isomorphism. For the marked quartet's particular point, \(X=-6L^2-12\kappa+6A_0U\), \(Z=2A_0LX\). Conjugating \(A_0\) changes \(X\) to \(36\Lambda_\kappa/X\) and \(Z\) to \(-36\Lambda_\kappa Z/X^2\), exactly addition of \(T_2=(0,0)\) on this model. Thus the doubled point is rational in the original field, with direct duplication formula
\[
 Q(s)=2P=\left(
    \frac{9U^2}{L^2},\
    -\frac{9U(2L^4+4\kappa L^2+3U^2)}{L^3}
 \right)\in E_s(\mathbf F_q).
\]
The formula as a rational function also makes sense over \(\mathbf Q\) with \(\Lambda_\kappa=12(K+hL/3)+4\kappa^2\). Reversing the two binary pairs negates both \(L,U\) at the same \(\Lambda_\kappa\), leaving this doubled point unchanged. There is no arbitrary choice of a generator or of a root in the original finite field.

## 2. Why the section has no prime-to-characteristic torsion

Regard \(s\) as a variable over \(\overline{\mathbf F}_q\) with the actual source \(S,A,C\) fixed. The function \(U(s)\) has a pole at \(0\) since \(C\ne0\), so the elliptic family is generically smooth and \(Q\) is not identically \(O\) or 2-torsion (its \(Z\)-coordinate is nonzero by that pole and \(S\ne0\)). The zeros of \(U\) arise from
\[
 s^3-(3A+2\kappa)s+2C
  =(s-S)(s^2+Ss-2C/S).
\]
Consider the two roots \(s_1,s_2\) of the rightmost quadratic. They are nonzero. At such a root with \(s\ne S\), \(Q(s)=T_2\). Its curve is smooth unless \(L^2=-2\kappa\) or \(L^2=-4\kappa\), by substituting \(U=0\) in the two bad values of \(\Lambda_\kappa\). If neither root supplies the desired good specialization, both are of the form \(S+\beta\) for \(\beta\in\{0,\pm\sqrt{-2\kappa},\pm2\sqrt{-\kappa}\}\). Their sum is \(-S\), so \(3S=-(\beta_1+\beta_2)\). This exceptional menu is bounded and depends only on \(\kappa\), not on the source score \(C\). It is cut out by the fixed nonzero polynomial
\[
 g(X)=\prod_{\beta,\beta'}(3X+\beta+\beta')\in \mathbf Z[X],
\]
using the indicated five-element list with multiplicities; Galois invariance and integrality give the integer coefficients. In the pure case this condition is even simpler (only \(S=0\)).

Outside that menu there is a smooth geometric place where \(Q\) reduces to \(T_2\), hence \(2Q\) reduces to the identity, but \(2Q\) is not the identity over the function field. The good-reduction formal group kernel has no nonzero prime-to-\(q\) torsion: multiplication by an integer prime to \(q\) has unit linear coefficient in the local parameter and cannot kill a nonzero point of positive valuation. For this standard input see [Silverman, *Arithmetic of Elliptic Curves*, IV.3.2 and VII.3.1](https://www.pdmi.ras.ru/~lowdimma/BSD/Silverman-Arithmetic_of_EC.pdf). Work over the completed local field at the geometric place. This proves \(Q\) has no prime-to-\(q\) torsion on the function field. There is no need to make a claim about possible \(q\)-primary torsion.

## 3. Count small orders on the actual score row, and remove them with original weights

Take \(d<q\). After the fixed short-Weierstrass translation, the classical division polynomial \(\psi_d\) of this family is nonzero on the rational section, by the preceding result. The coefficients of the short equation and both coordinates of \(Q(s)\) are rational functions of uniformly bounded degree in \(s\). The division polynomial has weighted degree \(d^2-1\) in \(X,Z,a,b\), with weights \(2,3,4,6\) respectively (from the standard division recurrences). Thus after polynomial denominator clearing the numerator is a nonzero polynomial of degree \(O(d^2)\), uniformly in the physical source and \(q\). See [Sutherland, MIT 18.783, Lecture 5, §5.5 and Theorem 5.21](https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec05.pdf) for the standard division-polynomial/torsion relation. On the live smooth locus all denominators needed by this \(s\)-description are units, so any \(s\) with \([d]Q(s)=O\) is a root of that numerator. Summing over \(d\le B<q\) gives \(O(B^3)\) possible target sums with order at most \(B\). Each target sum and its true score \(C\) provide at most two ordered target residue pairs, and the old global raw-injective \(q\)-mask recovers the pair of actual roots. The other true pair has fixed exact score from the original \(t\), with its old number \(D=M^{o(1)}\) of divisor lifts. This is the promised \(O(B^3D)\) bound for actual targets at a fixed real source and marked \(q\).

For the exceptional source menu, a true integer source with \(g(S)\ne0\) has only \(O(1)\) eligible root-scale prime divisors of this fixed polynomial-height integer, on the polynomial-height case. At a given such old prime the usual raw \(q\)-masked target degree is \(O(nD)\); this uses the same exact \(t\) and upper score, not formal completions. Exact \(g(S)=0\) has only a bounded menu of source sums; the real source pair is \(O(n)\) at such sums and its other exact score gives \(D\) possibilities on a fixed-\(t\) cell. Delete those exceptional vertices, and charge all temporarily bad old \(q\)-edges to their respective endpoints. On dense old \(N_t\ge n^{1+\eta}\) cells the combined loss is power-small. Use both true binary sides by a fixed union bound.

Now take \(B=n^\beta\) with \(3\beta<\eta\); the degree across all original \(q\)'s is at most \(n^{1+3\beta+o(1)}\) per actual old source. Trim the low-order edges **before** the same target-only signed test, keep all original weights and use the usual independent \(4\theta<\eta\) reserve to remove repeated actual roots or repeated \(q\)'s. Thus on each of the four old edges both upper and lower rational group points have order \(>n^\beta\) at their own true prime. The order cut is genuinely on the same integer record graph. It uses no extra small-prime averaging, no bound \(q\equiv1\bmod3\), no fixed \(j\), and no asserted family of full-order points.

For the associated exact rational curves with good reduction at these old primes, these doubled physical points are also nontorsion over \(\mathbf Q\) once \(n^\beta\) exceeds the fixed rational torsion bound: reduction cannot increase the order of a rational torsion point. This gives an actual positive-rank statement for the broad exact \(j\) carrier, not a uniform rank assertion for all binary quartics.

**Regression.** [BigInt checks](../experiments/check_support_rainbow_nonpure_rational_section_orders.js) run on the existing actual nonpure \(X^3-X\) private rainbow with primes \((1093,3691,877,1229)\). The doubled-point orders are \((279,1823,147,98)\) on the upper side and \((564,910,222,312)\) on the lower side. The script also tests a good \(U=0\) specialization over \(\mathbf F_{101}\) and explicit doubling in the fields where \(\sqrt{-3}\) is present.

**Limits.** This attaches high-order group points on varying genuine old curves. It is not the pure rough-prime \(\beta<1/4\) palette result, not a globally fixed group, and not a signed upper/lower for any new group characters. The unrestricted eighth-moment bound remains open.
