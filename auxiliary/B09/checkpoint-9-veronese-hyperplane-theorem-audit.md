# B09 checkpoint 9 — Veronese hyperplane lift and 2024/2026 theorem audit

Date: 2026-12-02  
Owner: B09 / anchored conic incidence  
Target branch: `research/aux-b09-anchored-conic-incidence`  
Status: **exact lift proved and independently checked; two newer incidence theorem families audited; neither gives a saving at the critical sparse-root scale.** No scalar-eighth closure is claimed.

## 1. Exact Veronese lift of the anchored conic

Work with the depressed cubic
\[
P(X)=X^3+\kappa X+c_0
\]
over \(\mathbb F_p\), with \(p>3\). The anchored conic from checkpoint 1 is
\[
G_{Z,Y}(W,\alpha)
=\alpha^3(Z-W)^2+3\alpha^2Y(Z-W)
+\alpha(3Y^2+\kappa)-(Z^2+W^2+ZW+\kappa).
\tag{1}
\]
For \(\alpha\ne0\), expand and divide by \(3\alpha^2\):
\[
\frac{G_{Z,Y}(W,\alpha)}{3\alpha^2}
=ZY+a_1Z^2+a_2Y^2+a_3Z+a_4Y+a_0,
\tag{2}
\]
where
\[
\begin{aligned}
a_1&=\frac{\alpha^3-1}{3\alpha^2},&
a_2&=\alpha^{-1},\\
a_3&=-\frac{(2\alpha^3+1)W}{3\alpha^2},&
a_4&=-W,\\
a_0&=\frac{(\alpha^3-1)W^2+(\alpha-1)\kappa}{3\alpha^2}.
\end{aligned}
\tag{3}
\]

Define the five-coordinate Veronese lift
\[
\iota(Z,Y)=(Z^2,Y^2,Z,Y,ZY)\in\mathbb F_p^5.
\]
Then (1) is exactly the hyperplane-graph incidence
\[
x_5+a_1x_1+a_2x_2+a_3x_3+a_4x_4+a_0=0.
\tag{4}
\]
No root coordinate, anchor, or slope is discarded. The parameter map \((W,\alpha)\mapsto(a_1,a_2,a_3,a_4,a_0)\) is injective on \(\alpha\ne0\), because
\[
a_2=\alpha^{-1},\qquad a_4=-W.
\]
Thus for \(|A|=n\), the lifted point set has size \(n^2\) (when residues are distinct) and the full nonzero-slope family has exactly \(n(p-1)\) distinct graph varieties before the usual exceptional-cell deletions.

A useful two-parameter description of the coefficient surface is obtained by putting \(u=\alpha^{-1}\), \(v=-W\):
\[
(a_1,a_2,a_3,a_4,a_0)
=
\left(
\frac{u^{-1}-u^2}{3},
u,
\frac{v(2u^{-1}+u^2)}{3},
v,
\frac{v^2(1-u^3)}{3u}+\frac{\kappa u(1-u)}{3}
\right).
\tag{5}
\]
Here \(u\in\mathbb F_p^\times\) and \(v\in -A\). This is a two-dimensional coefficient surface, not a generic family of all hyperplanes.

## 2. Kong–Tamo point-variety theorem: exact match, wrong exponent

Source: Xiangliang Kong and Itzhak Tamo, *A point-variety incidence theorem over finite fields, and its applications*, arXiv:2408.10977, Theorem 1.2:
https://arxiv.org/abs/2408.10977

Their variety family (equation (5)) consists of graphs
\[
x_{n+i}=h_i(x_1,\ldots,x_n)
+\sum_{j=1}^n a_{i,j}x_j^{b_{i,j}}+a_{i,n+1},
\]
where the \(h_i\) are fixed and \(\gcd(b_{i,j},p-1)=1\). Taking \(n=4,d=1\), \(h_1=0\), and all \(b_{1,j}=1\), (4) is exactly a member of this family. So this is a valid application, not merely a resemblance.

For \(d=1\), their theorem gives
\[
\left|I(\mathcal P,\mathcal V)
-\frac{|\mathcal P||\mathcal V|}{p}\right|
\le p^{n/2}\left(1-\frac1p\right)
\sqrt{|\mathcal P||\mathcal V|}.
\tag{6}
\]
At the critical scale \(p\asymp n^2\),
\[
|\mathcal P|=n^2,\qquad |\mathcal V|=n(p-1),
\]
so the error in (6) is
\[
\asymp p^2\sqrt{n^3p}
\asymp p^{13/4}
\asymp n^{13/2}.
\tag{7}
\]
The main term is only \(\asymp n^3\). Meanwhile, for every nonzero-gap point with \(Z\ne W\), (1) is a cubic in \(\alpha\) with nonzero leading coefficient \((Z-W)^2\), so the direct point-degree bound is already
\[
I(\mathcal P,\mathcal V)\le 3n^3.
\tag{8}
\]
Thus the theorem's error is larger than the elementary bound by a factor \(p^{7/4}=n^{7/2}\). It gives no useful improvement.

The four input functions \(Z^2,Y^2,Z,Y\) are linearly independent modulo constants on \(A\times A\) as soon as \(|A|\ge3\): a polynomial of bidegree at most \((2,2)\) with only these five terms cannot vanish on the full grid unless all coefficients vanish. Hence the obvious fixed-linear-coordinate reduction from \(n=4\) to \(n\le3\) is unavailable. A nonlinear re-encoding would have to preserve the special graph-family hypothesis, not just the incidence equation.

Most importantly, (6) is an unweighted residue-field estimate. It does not retain the exact integer quotient, least-prime label, or original \(1/(N_gN_h)\) row normalization. Even a hypothetical better unweighted bound would still face checkpoint 1's sharp \(\gg n^3\) modular construction.

## 3. Arala–Chow 2026 polynomial-graph theorem: density and shape both fail

Source: Nuno Arala and Sam Chow, *Incidence geometry and polynomial expansion over finite fields*, published online 23 February 2026, DOI 10.1017/prm.2026.10130:
https://doi.org/10.1017/prm.2026.10130

Their Theorem 1.3 treats curves
\[
\{(x,y):F(a,x)+b+y=0\},
\]
where \(F(a,x)\) is symmetric and non-diagonal of degree below the characteristic. Its incidence asymptotic requires both the point set and curve family to have size \(\gg p^2\), with error \(O_{\deg F}(p^{5/6}\sqrt{|\mathcal P||\mathcal Q|})\).

Our natural sizes are
\[
|\mathcal P|\asymp n^2\asymp p,
\qquad
|\mathcal Q|\asymp np\asymp p^{3/2},
\]
so neither density hypothesis is met. There is also a shape obstruction. In the coefficient parameters \((u,v)\) from (5), the incidence curve for a fixed physical point \((Z,Y)\) is obtained by substituting (5) into (2); after clearing denominators it is generically quadratic in \(v\), with the non-rational square-root branch already isolated in checkpoint 3. It is not a fixed polynomial graph \(y=-F(a,x)-b\) in one common coordinate chart. The theorem's older general polynomial-graph estimate likewise has an error too large at \((|\mathcal P|,|\mathcal Q|)=(p,p^{3/2})\).

Decision: record this as a genuinely new theorem audit, but do not claim an attachment.

## 4. New active target

The exact incidence is now pinned down as a weighted hyperplane problem between:

- the sparse Veronese set \(\mathcal P_A=\{(Z^2,Y^2,Z,Y,ZY):Z,Y\in A_p\}\);
- the two-dimensional coefficient surface (5), restricted by \(v\in-A\);
- weights that must retain the exact quotient lift and least-prime provenance.

The next useful theorem is therefore not another generic point-conic or point-variety bound. It must be a **restricted weighted incidence/spectral estimate on this specific Veronese set and coefficient surface**, with the exact carry and \(1/(N_gN_h)\) weights attached. Alternatively, it must lift the incidence to an integer/p-adic statement where \(t/p\) and its least-prime label remain visible.

Do not restart the uncolored conic, generic Cartesian-grid, or arbitrary polynomial-graph routes.

## 5. Regression

Added `check_veronese_conic_lift` to `auxiliary/B09/test_conic_regression.py`. For \(p=101\), \(A=\{1,2,4,7,9\}\), and \(\kappa=2\), it checks:

- all \(5(p-1)=500\) coefficient vectors are distinct;
- the two-parameter graph formula (5) agrees with (3);
- the exact identity (2) on all \(500\cdot25=12{,}500\) point/variety pairs.

An independent exact arithmetic execution of the same check returned 500 distinct coefficient vectors, 12,500 identity checks, and 155 incidences. The repository regression was added in commit `cf3df89224fa2614572beb0dc922fc717b25df7f`; it has not yet been run by the owner-branch CI.

