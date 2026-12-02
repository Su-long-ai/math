# B10 checkpoint 03 — Vieta branches on one physical cycle

**Status:** exact modular branch-stitching criterion proved. It rules out nontrivial mixed-orientation holonomy away from reflection fixed-point vertices. It does not close the exact-lift or scalar-eighth problem.

## 1. One-edge correspondence

For
\[
P(X)=aX^3+bX^2+cX+d,\qquad p\nmid3a,
\]
depress by \(u=X+b/(3a)\). Up to an irrelevant constant and scalar, the cubic is
\[
f(u)=u^3+\kappa u.
\]
For one actual edge, write the companion chord as \(w\to w+r\), and the graph chord as \(y\to x=y+\alpha r\), with \(r,\alpha\ne0\bmod p\). The equality
\[
f(y+\alpha r)-f(y)=f(w+r)-f(w)
\]
is the quadratic
\[
3\alpha y^2+3\alpha^2ry+
(\alpha^3-1)r^2+\kappa(\alpha-1)-3w^2-3wr=0.
\]
The two roots have sum \(-\alpha r\), so the alternate branch is
\[
(x,y)\mapsto(-y,-x)
\]
in depressed coordinates, or
\[
(x,y)\mapsto(\sigma(y),\sigma(x)),\qquad
\sigma(X)=-X-\frac{2b}{3a}\pmod p
\]
in the original coordinate. Its fixed point is
\[
\xi=-\frac b{3a}\pmod p.
\]
This reflection is independent of the edge anchor, radius, and \(\alpha\).

## 2. Actual-cycle gluing criterion

Take one actual cycle \(x_1,\ldots,x_\ell\), and choose one of the two branches on each edge. Adjacent edges with the same branch glue at \(x_i\) (original branch) or \(\sigma(x_i)\) (reflected branch). If the branch changes at \(x_i\), the two endpoints can agree only when
\[
x_i=\sigma(x_i)\iff x_i\equiv\xi\pmod p.
\]
Thus all branch transitions lie in
\[
E_\xi=\{i:x_i\equiv\xi\pmod p\}.
\]
If \(Z=|E_\xi|\), the cyclic transition set must be an even subset of \(E_\xi\), and every such subset gives two branch words. Therefore the number of globally stitchable branch words is exactly
\[
2\quad(Z=0),\qquad 2^Z\quad(Z\ge1).
\]
Away from fixed-point vertices, only the all-original and all-reflected reversed cycles survive. There is no mixed-orientation holonomy.

If \(A\subset[1,M]\), then
\[
Z\le\min\!\left(\ell,\left\lfloor\frac{M-1}{p}\right\rfloor+1\right).
\]
For A05's bounded \(\ell=O_\delta(1)\), the number of modular branch patterns is \(O_\delta(1)\). The reflected modular branch still needs an exact positive-lift check: replacing \(\sigma(x)\) by its representative in \(A\) changes the integer cubic carries and may change exact \(t,T\).

## 3. Regression

The B10 script checks:
- 1,000 random conic polynomials over \(\mathbf F_{10007}\), verifying the Vieta root symmetry;
- all cycle lengths \(3\le\ell\le8\) and all \(0\le Z\le\ell\), verifying the exact branch-word count.

The regression is finite support for the algebraic proof, not a substitute for it.

## 4. Exact remaining interface

The modular branch composition is now classified. The next B04 test is the exact-lift obstruction: for each reflected endpoint use the actual positive representative in \(A\), retain its exact cubic carry, and test whether the common \((p,t,T)\) survives around the same cycle. If it does not, move to a non-cocyclic cycle label such as the exact mixed resultant or the cofactor determinant. The A08 affine matching remains the mandatory negative control: its \(\chi_2(W_\square)\) and \(\chi_2(\Omega/g)\) phases are both constant, while its exact mixed-resultant differences vary.

No unrestricted scalar-eighth proof, no signed cancellation theorem, and no workstream closure is claimed.
