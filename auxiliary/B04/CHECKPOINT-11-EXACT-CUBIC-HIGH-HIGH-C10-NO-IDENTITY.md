# B04 checkpoint 11 — exact all-branch no-identity proof on the critical-height high-high C10

**Status: exact rational no-identity result on B08's high-high bipartite C10.** This is a stronger physical test than the previous low-height six-cycle controls: all ten edges have both switch heights above \(\sqrt p/4\), the cycle has 30 distinct physical roots, and it lies in one exact \((p,t,T,\eta)\) cell. The exact cubic lift has 59,049 leading-branch tuples; an auxiliary-prime gcd certificate proves that the only tuple with total multiplier \(M=1\) is the all-\(\mu=1\) tuple, and its exact \(W^{-2}\) coefficient is nonzero.

This remains a finite witness. It is not a growing family or an aggregate saving, and the ordinary A05 \(h\)-color repeats on three consecutive edges.

## 1. Exact high-high physical cycle and common selectors

Take \(P(X)=X^3+X\), \(p=20231\), \(t=40462=2p\). The ten native records \((D,C,A,B)\), in cycle order, are:
\[
\begin{aligned}
&(117,165,151,80),\\
&(400,165,771,803),\\
&(400,549,497,277),\\
&(743,549,752,875),\\
&(743,784,517,405),\\
&(633,784,1367,1325),\\
&(633,669,364,134),\\
&(947,669,1097,1232),\\
&(947,890,368,579),\\
&(117,890,972,599).
\end{aligned}
\]
Every edge has exact score \(t\), \((g_0,h_0)=(1,2)\), primitive entries that are \(p\)-units, borrow \(\eta=0\), and lifted shift \((0,2)\). Thus the common exact selector is
\[
(p,t,g_0,h_0,T,\eta)=(20231,40462,1,2,20231,0).
\]
The ten graph endpoints, twenty companion roots and all thirty physical roots are pairwise distinct.

The two projective switch-height lists from B08's exact height definition are
\[
H_1=(71,85,59,73,112,107,115,82,81,127),
\]
\[
H_2=(37,54,123,73,114,59,112,83,83,112).
\]
Hence
\[
\min H_1=59,\qquad \min H_2=37,\qquad
16H_1^2,16H_2^2\ge p
\]
on every edge. This is a genuine critical-height high-high C10, not merely the power-high family.

The five B04 colors \((g,\rho,\Omega/g,\beta,\ell)\) are individually rainbow, and the exact integer \(\Omega\) is rainbow. The A05 labels \(A,B,C,R,\Omega,N\) are also individually rainbow. The remaining A05 color is
\[
h=(23,203,71,71,71,-109,194,143,-154,-400),
\]
so \(h=71\) repeats on edges 3, 4 and 5. This C10 is not a fully A05-rainbow cycle.

## 2. Exact rational cubic lift

For each native edge put
\[
\alpha=\frac{A-B}{C-D},\quad
L=\frac{B-D}{C-D},\quad
A_1=2\alpha L+\alpha^2-1,\quad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
\[
W=3D,\qquad \Delta=3(C-D).
\]
The exact integer score equation is equivalent to
\[
\boxed{
A_2\Delta^3+3A_1W\Delta^2+
3(\alpha-1)(W^2+3)\Delta=27t.
}
\tag{1}
\]
This is a rational \((3,3)\) correspondence in \((W,W+\Delta)\). It retains the nonzero exact \(t\), unlike the reduced quadratic conic obtained after division modulo \(p\).

The three leading multipliers on edge \(i\) are the simple roots of
\[
f_i(\mu)=(\mu-1)
\frac{A_{2,i}\mu^2+(-2A_{2,i}+3A_{1,i})\mu+
A_{2,i}-3A_{1,i}+3(\alpha_i-1)}{A_{2,i}}.
\tag{2}
\]
For all ten edges, \(A_{2,i}\ne0\), the quadratic discriminant is nonzero, and \(Q_i(1)=3(\alpha_i-1)\ne0\). Thus each edge has exactly three simple leading branches, one of which is \(\mu=1\).

The true traversal alternates native-forward/native-backward, beginning forward. Therefore
\[
M=\frac{\mu_1\mu_3\mu_5\mu_7\mu_9}
{\mu_2\mu_4\mu_6\mu_8\mu_{10}}.
\tag{3}
\]
There are \(3^{10}=59049\) possible leading-branch tuples.

## 3. Degree-243 product-polynomial gcd: exact rational conclusion from good reduction

Define
\[
\mathcal P_{\rm odd}(z)=
\prod_{\substack{f_i(\mu_i)=0\\i=1,3,5,7,9}}
(z-\mu_1\mu_3\mu_5\mu_7\mu_9),
\]
and similarly
\[
\mathcal P_{\rm even}(z)=
\prod_{\substack{f_i(\mu_i)=0\\i=2,4,6,8,10}}
(z-\mu_2\mu_4\mu_6\mu_8\mu_{10}).
\]
Each is monic of degree \(3^5=243\). Both contain the factor \(z-1\).

A standard-library exact modular-resultant regression computes their reductions over three auxiliary primes \(q\), distinct from the physical selector prime \(p\). For each \(q\), all rational coefficients of every monic \(f_i\) are \(q\)-integral; the degree-243 product polynomials are then computed by exact resultants at \(z=0,\ldots,243\) and interpolation over \(\mathbf F_q\).

| Auxiliary prime \(q\) | \(\gcd(\overline{\mathcal P}_{\rm odd},\overline{\mathcal P}_{\rm even})\) | \(\overline{\mathcal P}'_{\rm odd}(1)\) | \(\overline{\mathcal P}'_{\rm even}(1)\) |
|---:|---|---:|---:|
| 1013 | \(z-1\) | 877 | 361 |
| 1031 | \(z-1\) | 811 | 575 |
| 1039 | \(z-1\) | 345 | 797 |

This is an exact characteristic-zero gcd conclusion, not a heuristic modular observation. For any one of these good primes, the two exact product polynomials are monic and lie in \(\mathbf Z_{(q)}[z]\), because iterated resultants are polynomial expressions with integer coefficients in the monic edge-polynomial coefficients. Their monic gcd over \(\mathbf Q\), being a monic factor of a monic \(\mathbf Z_{(q)}\)-polynomial, also lies in \(\mathbf Z_{(q)}[z]\) since that local ring is integrally closed. Therefore reduction preserves the degree of the rational gcd. Since the modular gcd has degree one and \(z-1\) is already an exact common factor,
\[
\boxed{\gcd_{\mathbf Q[z]}(\mathcal P_{\rm odd},\mathcal P_{\rm even})=z-1.}
\tag{4}
\]

The nonzero derivative values in the table show that \(z=1\) is a simple root of each product polynomial. Since every \(f_i\) has simple roots and its unique root equal to 1 is \(\mu_i=1\), exactly one five-tuple on each side has product 1: the all-ones tuple. Consequently the **only** one of all 59,049 leading-branch tuples with \(M=1\) is
\[
\boxed{\mu_1=\mu_2=\cdots=\mu_{10}=1.}
\]

## 4. The unique unit-multiplier branch is nonidentity

On the extra \(\mu=1\) branch of edge \(i\), the exact cubic relation gives
\[
W'=W+\frac{\delta_i}{W^2}+O(W^{-3}),
\qquad \delta_i=\frac{9t}{\alpha_i-1}.
\]
The inverse native edge changes the sign of this coefficient. Because the traversal begins forward and then alternates, the first possible nontrivial coefficient of the ten-edge composite is
\[
\Delta_{-2}=\delta_1-\delta_2+\delta_3-\delta_4+
\delta_5-\delta_6+\delta_7-\delta_8+\delta_9-\delta_{10}.
\]
Exact rational arithmetic gives
\[
\boxed{
\Delta_{-2}=\frac{528230386923288152787}{100241253312200}\ne0.
}
\tag{5}
\]
Thus the only possible \(M=1\) branch is also nonidentity. Combining (4) and (5), the exact ten-cycle composite has **no identity component over \(\mathbf Q\)**.

At the actual finite physical cycle, the selected return derivative is independently
\[
\boxed{
\frac{745879374553684677864682161097661588052829239655442494167050213966666813}
{713633404906717813028924186148511488935155207974581172182485026060068375}
\ne1.
}
\]

## 5. Exact fixed-cycle intersection bound

Each of the ten edge correspondences has bidegree \((3,3)\). The coefficient of \(h_1\cdots h_{10}\) in
\[
3^{10}(h_1+h_2)(h_2+h_3)\cdots(h_{10}+h_1)
\]
is \(2\cdot3^{10}\), because \(C_{10}\) has two perfect matchings. Since the composite has no identity component, the projective fixed-cycle locus is zero-dimensional, and the number of geometric closed cycles for this fixed ordered shape tuple is at most
\[
\boxed{2\cdot3^{10}=118098}
\]
counted with multiplicity.

## 6. Scope and next target

This is an exact all-branch no-identity theorem on one critical-height high-high C10. It is materially stronger than the previous low-height C4/C6 examples, but it is not a full A05-rainbow cycle because \(h=71\) repeats three times. It is also only one finite cycle: no positive-proportion family, root-private cycle packing, aggregate \(1/N_g\)-weighted saving, or scalar-eighth closure is proved.

Next: search the same exact high-high selector bank for a C10 (or another bounded even cycle) with all seven A05 colors \(h,A,B,C,R,\Omega,N\) rainbow, then apply the exact cubic leading-branch criterion. In parallel, use B03's four-coordinate path-code avoidance to vary a short middle-edge jet inside a high-high A05 path family; do not infer nonflatness of arbitrary long cycles, since the finite-jet voltage obstruction remains valid.

Durable regression:
- auxiliary/B04/experiments/b04_exact_cubic_high_high_c10_no_identity.py

Reference:
- auxiliary/B08/checkpoint-08-bipartite-high-high-c10.md
- auxiliary/B08/bipartite_high_high_c10.py
