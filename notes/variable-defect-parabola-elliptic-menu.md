# Elliptic count and global menus for matched variable-defect parabolas

Work with pure cubes and the [matched rational parabolic conics of variable ordinary defect](matched-parabola-variable-defect-directions.md) having a positive, all-distinct, line-free point in one product set \(A^4\), \(A\subset[1,M]\), \(n=|A|\). The signed relabeling there has finitely many possibilities; below it is fixed. In those slots the sign vector is \(\epsilon=(1,1,-1,-1)\), the score is \(F(x)=\sum_i\epsilon_i x_i^3\ne0\), and the matched parabola direction is \(V=(\rho,1,\rho,1)\), \(\rho\in\mathbb Q^\times\setminus\{1,-1\}\). All bounds are uniform in a moving prescribed \(\rho\) of polynomial height, with the polynomial-height exponent fixed.

**Result.** For each supplied \(\rho\) there are \(O_\eta(M^\eta)\) residual directions and hence \(O_\eta(M^\eta)\) global homothetic two-parameter charts containing all its eligible conics. If the square mean per homothetic chart is \(\ll_\eta M^\eta n^\beta\), the square mean for a globally supplied menu of \(J\) ratios is \(\ll_\eta M^\eta J n^\beta\), not \(J^2 n^\beta\). No small menu is assumed for the arbitrary-height interpolation below.

## 1. An elliptic quotient with full rational 2-torsion

Write \(\ell\) for the direction of the affine residual line and normalize \(\ell_1-\ell_3=1\). By (3)–(4) of the [direction classification](matched-parabola-variable-defect-directions.md#5-what-an-actual-variable-defect-example-would-require-at-infinity),
\[
 \ell_2-\ell_4=-\rho^2,\qquad F(\ell)=0,\qquad
 \ell_1\ell_2\ell_3\ell_4\in\mathbb Q^{\times 2}.
\]
Each coordinate of the normalized \(\ell\) has polynomial height by the actual-point bounds of that note. Set \(s=\ell_1+\ell_3\), \(t=\rho(\ell_2+\ell_4)\), and \(c=(\rho^6-1)/3\). Since \(4(a^3-b^3)=(a-b)^3+3(a-b)(a+b)^2\), these conditions imply
\[
 s^2-t^2=c,\qquad w^2=(s^2-1)(t^2-\rho^6)=(s^2-1)(s^2-k),\qquad
 k=1+4c=(4\rho^6-1)/3.
\]
Indeed \((4\rho)^2\ell_1\ell_2\ell_3\ell_4=(s^2-1)(t^2-\rho^6)\); the sign of \(w\) is immaterial. Therefore \(X=s^2,\ Y=sw\) is a point on the elliptic curve
\[
 E_k:\qquad Y^2=X(X-1)(X-k).
\]
There are at most four normalized \(\ell\)'s per such point (choose the signs of \(s,t\), with a zero value contributing a singleton). The curve is smooth since \(k\ne1,0\): \(k=1\) would give \(\rho=\pm1\), while \(k=0\) would give \(\rho^6=1/4\), impossible by the 2-adic valuation of a rational sixth power.

For explicit uniformity write \(k=a/b\) in lowest terms, \(b>0\). Use the integral model \(y^2=x(x-b^2)(x-ab)\), with \(x=b^2 X,\ y=b^3Y\). Its primitive projective point coordinates have height \(\ll M^C\) for fixed \(C\): they involve a bounded number of fixed-degree rational operations on polynomial-height data, and the height of a rational square root is at most the height of its square.

The full rational 2-torsion gives the standard injective 2-descent map \(E_k(\mathbb Q)/2E_k(\mathbb Q)\hookrightarrow(\mathbb Q^\times/\mathbb Q^{\times 2})^2\), represented by the square classes of \(x\) and \(x-b^2\) at \(x\notin\{0,b^2,ab\}\). The four exceptional points, including infinity, can just be counted separately when bounding the quotient. For \(p\nmid 2ab(a-b)\), if \(v_p(x)<0\), all three factors have that same valuation, which must be even because their product is a square. If \(v_p(x)\ge0\), the three roots are distinct modulo \(p\), so at most one factor has positive valuation, again even. Both square classes are therefore supported on primes of \(2ab(a-b)\) and sign. It follows from Mordell–Weil that the rank is \(O(1+\omega(2ab(a-b)))=o(\log M)\), uniformly since this nonzero integer has polynomial height. The last estimate also follows immediately from the elementary lower bound \(j!\) for a product of \(j\) distinct primes.

Apply [Tran, *Counting rational points on smooth cubic curves*, Theorem 1](https://arxiv.org/pdf/1605.07856) to the homogenized integral model. For projective height \(B\ge3\) the bound is
\[
 \ll m^{\operatorname{rank} E_k}\bigl(B^{2/(3m^2)}+m^2\bigr)\log B
\]
for every positive integer \(m\), uniformly in the curve. At \(B\ll M^C\), take \(m\) a sufficiently large constant depending on \(C,\eta\); its rank factor is \(M^{o(1)}\). This proves \(O_\eta(M^\eta)\) directions per supplied ratio, without GRH or an assumed uniform Faltings theorem. It neither produces an admissible direction nor excludes existence.

## 2. Passing from directions to global charts and menus

Fix \(\ell\). An affine line of direction \(\ell\) at nonzero level \(F=d\) is \(L(t)=x+t\ell\) with \(\sum_i\epsilon_i\ell_i^2x_i=\sum_i\epsilon_i\ell_i x_i^2=0\). Thus \(x\) belongs to one of the two rational totally isotropic planes containing \(\ell\) for \(Q_\ell(x)=\sum_i\epsilon_i\ell_i x_i^2\): the nondegenerate binary form on the orthogonal quotient by \(\ell\) has exactly two isotropic directions since \(\det Q_\ell\) is a nonzero square. In each plane choose a fixed rational \(x_0\) off \(\ell\). Any nonzero-level line there is \(Kx_0+t\ell\), \(K\in\mathbb Q^\times\), at score \(K^3F(x_0)\); discard planes with \(F(x_0)=0\). The conic plane is uniquely \(\langle L,V_\infty\rangle\) by the direction classification, which excludes \(V_\infty=\ell_\infty\) in this branch. Dividing coordinates by \(K\) identifies the cubic plane section with the one at \(K=1\), because \(F\) is homogeneous. Thus each plane supplies at most one global homothetic family of conics, notwithstanding its varying \(K,d\).

Write \(C_\rho(d)\) for the profile of all eligible actual tuples with ratio \(\rho\), including any genuine open-path marks. Each actual tuple has only divisor-many labels: \(p\) divides a true nonzero own gap, \(q\) the true nonzero top gap, and \(m\mid d\ne0\). These losses are absorbable into arbitrary \(M^\eta\). The [general homothetic-chart budget](global-algebraic-cubic-fibre-square-mean.md#2-an-actual-homothetic-nonlinear-curve-has-the-n3-budget) gives square mean \(\ll M^\eta n^\beta\) with \(\beta=3\); any sharper single-chart budget replaces \(\beta\). Cauchy over the subpower number of global charts per supplied \(\rho\) gives the same bound for \(\sum_d C_\rho(d)^2\) after adjusting \(\eta\).

At fixed exact \(d\ne0\), the [residual-line count](matched-parabola-variable-defect-directions.md#2-small-residual-lines-and-finitely-many-conics-per-line) gives only \(O_\eta(M^\eta)\) contributing conics, and hence ratios, independent of the menu. Cauchy **at level \(d\)** then gives for a globally supplied menu \(\mathcal R\) of \(J\) ratios
\[
 \sum_d\Bigl(\sum_{\rho\in\mathcal R} C_\rho(d)\Bigr)^2
 \ll_\eta M^\eta\sum_{\rho\in\mathcal R}\sum_d C_\rho(d)^2
 \ll_\eta M^\eta Jn^\beta .                                      \tag{1}
\]
The bounds are for an actual global menu even if constructed from \(A\); they do not apply with a different growing menu at each \(d\) or each outer block unless the entire union also satisfies the cap.

Against the true scalar outer profile of energy at most \(T\), (1) gives mixed mass \(\ll_\eta M^\eta \sqrt J n^{\beta/2}\sqrt T\). The [balanced coherent forced lower](coherent-third-modulus-crt-path.md) is \(T/(P_0R_0^2)\) up to logarithms, with \(P_0=n^{1/2+\delta/8}, R_0=n^\nu,\ T\ge n^{5+\delta}, n\asymp\sqrt M\). Thus any \(J\le n^{4-\beta+3\delta/4-4\nu-\xi}\), fixed \(\xi>0\), is removable; for \(\beta=3\) this already includes \(J\le n\) when \(4\nu<3\delta/4\).

## 3. High-height span and the arbitrary-menu interpolation

Let \(H\) denote dyadic height of \(\rho=a_0/b_0\), \((a_0,b_0)=1\). There are \(O(H^2)\) possibilities in the band, so (1) gives \(O_\eta(M^\eta n^\beta H^2)\). In the [true integer parameter lanes](matched-parabola-variable-defect-directions.md#3-the-true-nonautomatic-stride-part-and-its-scope), on the other hand, the two independent quadratic leading coefficients have denominator dividing two and are in ratio \(a_0:b_0\). Twice those coefficients are a nonzero integral multiple of this primitive pair, so their larger absolute value is \(\gg H\). One actual root constraint, in \([1,M]\) or its signed copy, therefore cuts the integer parameter to at most two intervals of length \(O(\sqrt{M/H})\), by completing the square. The subpower number of actual lanes, conics and true labels then bounds the band at fixed \(d\) by \(O_\eta(M^\eta(1+\sqrt{M/H}))\), with no nonautomatic assumption.

The raw open-path \(L^1\) budget under the actual light cap \(B_p\ll n^{1+\varepsilon}/P_0\) is \(\ll M^\eta n^{4+2\varepsilon}/P_0\). Indeed the true open top gap is nonzero and divisible by \(q,m\), so across all \(q,m\) its two actual roots can be chosen in at most \(M^\eta n^2\) labelled ways. For each of \(O(P_0)\) primes \(p\), the remaining \(p\)-mates cost at most \(B_p^2\). Dropping all other conditions is an upper bound. Combine with (1), and use \(n\asymp\sqrt M\):
\[
 \sum_d C_{[H,2H)}(d)^2
 \ll_{\eta,\varepsilon}
 M^\eta n^{2\varepsilon}\min\left(n^\beta H^2,\ \frac{n^4}{P_0}(1+n/\sqrt H)\right).
 \tag{2}
\]
When \(H>M\), keep the additive \(1\): that band's second bound is \(O(M^\eta n^{4+2\varepsilon}/P_0)\). For \(H\le M\) the power bounds balance at \(H=(n^{5-\beta}/P_0)^{2/5}\); dyadic Cauchy (over \(O(\log M)\) bands by polynomial height) gives \(O(M^\eta n^{\beta+2\varepsilon}(n^{5-\beta}/P_0)^{4/5})\) overall for \(\beta\in\{2,3\}\). At \(\beta=3\) the balanced exponent is \(21/5-\delta/10+o(1)\); at \(\beta=2\) it is \(4-\delta/10+o(1)\). The [pure-cube uniform homothety estimate](uniform-matched-parabola-homothety-mean.md) supplies \(\beta=2\). Thus a homothetic budget \(O_\eta(M^\eta n^2)\) suffices to delete the entire linear ordinary-defect parabolic slice, including automatic strides, under the strict balanced coherent condition. None of this forces actual generic coherent paths onto these parabolas.
