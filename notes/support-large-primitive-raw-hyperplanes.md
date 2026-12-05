# Actual fixed-level hyperplanes with large primitive normals

This pays a genuine degree-three raw surface class in the [three-slot carrier alternative](./support-raw-three-slot-hot-carrier.md), including singular surfaces. It does not assert that a hypothetical positive supplier has a large primitive normal. The integer normalization is essential: the normal is primitive, not rescaled.

Let \(f(w)=w^3+\kappa w\), \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and let \(s=(1,-1,-1,1)\) (any fixed signs work). Count original ordered rows with
\[
     \sum_{\ell=1}^4 s_\ell f(x_\ell)=t,\qquad
     \sum_{\ell=1}^4 a_\ell x_\ell=c,
\]
where \(a\in\mathbb Z^4\) is primitive, \(c\in\mathbb Z\), and every pair of physical roots is distinct up to sign. A one-sign stock with distinct roots suffices. Write \(H=\max_\ell|a_\ell|\). Pick any fixed root slot \(i\) for which one coefficient of size \(H\) remains among the other three, and put
\[
       g_i=\gcd(a_\ell:\ell\ne i)>0,\qquad
       h_i=\min(n,1+2M/g_i),\qquad B_i=1+M\sqrt{g_i/H}.
\]
Then the number of rows is
\[
              O(h_i B_i), \tag{1}
\]
and independently \(O(Ln h_i)\) for \(L=M^\varepsilon\), for every fixed \(\varepsilon>0\). For a remaining triple whose three signed coefficients \(s_\ell a_\ell\) are pairwise distinct, the stronger estimate is
\[
                   O_\varepsilon(M^\varepsilon h_i B_i^{1/3}). \tag{2}
\]
The constants are uniform in the normal, offset and exact \(t\). The real roots are never replaced by prime residues or arbitrary integral lifts of a modular row.

In particular \(H\ge M^3/n\) implies \(O(Ln)\) physical rows for every primitive normal. If one eligible remaining triple has \(g_i=1\), then \(H\ge M^2\) already suffices; under the signed coefficient condition its bound throughout the range is \(O_\varepsilon(M^\varepsilon n(1+M/\sqrt H)^{1/3})\). The estimate also pays a substantial intermediate range whenever the actual congruence reduces the number of head choices enough. A covered fixed-level shore of the genuine original product is multiplied only by its actual opposite-shore cardinality.

## 1. Physical affine-lattice count

The pinned head \(x_i\) must satisfy \(a_i x_i\equiv c\bmod g_i\). Primitivity gives \(\gcd(a_i,g_i)=1\), so there are at most \(h_i\) possible actual heads. Conditional on one, the three still-variable integer roots lie on a translate of the rank-two lattice
\[
     \Lambda_i=\{z\in\mathbb Z^3:(a_{\ell})_{\ell\ne i}\cdot z=0\},
       \qquad \det\Lambda_i=\frac{\|(a_{\ell})_{\ell\ne i}\|_2}{g_i}\asymp H/g_i .
\]
For the determinant, a primitive normal \(b\) has an integral vector \(w\) with \(b\cdot w=1\). Adjoining \(w\) to a basis of its integral kernel gives a basis of \(\mathbb Z^3\), hence the cross product of the kernel basis is \(\pm b\). In a Gauss-reduced basis \(v_1,v_2\), the spacing \(d_\perp\) between lines parallel to \(v_1\) is \(\det\Lambda_i/\|v_1\|\gg\sqrt{\det\Lambda_i}\): reduce the Euclidean projection of \(v_2\) onto \(v_1\) to at most \(\|v_1\|/2\), and use \(\|v_2\|\ge\|v_1\|\). The physical box projects to an interval of length \(O(M)\) perpendicular to \(v_1\) in the affine plane. At most \(O(B_i)\) lines meet it, even with an arbitrary translate.

If the true score cubic were constant along any one of these lines, its cubic coefficient would give
\[
                     \sum_{\ell\ne i}s_\ell v_{1,\ell}^3=0.
\]
By Fermat's last theorem for exponent three, at least one of the three slopes is zero (negative signs are absorbed into the integer slopes). Since \(v_1\ne0\), exactly two slopes are nonzero. Say they are in slots \(j,k\); then \(v_{1,k}=-(s_j/s_k)v_{1,j}\). The quadratic term of the same score polynomial forces
\[
           s_j x_{j,0}+s_k x_{k,0}=0
\]
at the base point on the line, so the same two roots are identical or opposite **all along the line**. No such line contains any admissible physical row. Otherwise the cubic equation along that line gives at most three real (hence integer) parameters. This proves (1) without assumptions on the projective surface or the irreducibility of a fixed-head section.

The divisor estimate per fixed head is also uniform: expose its own chord mate, leaving a prescribed score difference in two true roots. A nonzero difference is factored by its signed integer gap, with at most two completions per signed divisor. For a zero difference there are at most three choices of the exposed mate and \(O(n)\) complementary pairs. In particular this fallback can be applied instead if \(g_i>M\).

For the high-normal consequence, if \(g_i\le M/n\) then \(H\ge M^3/n\) gives \(B_i=O(1)\). If \(M/n<g_i\le M\), use \(h_i\ll M/g_i\), and
\[
    h_i B_i\ll M/g_i+ M^2/\sqrt{g_iH}\ll n.
\]
If \(g_i>M\), the divisor fallback applies at \(O(1)\) possible heads. All three branches concern the same fixed normal and exact level.

## 2. Lopsided refinement when the signed coefficients are distinct

Use any actual lattice point in the box as origin (if none, there is nothing to count). The two integral coordinate lengths are \(X=O(1+M/\|v_1\|)\) and \(Y=O(B_i)\) in the reduced basis, after harmless fixed enlargement and ensuring \(X,Y\ge2\). In the lattice polynomial for the score equation the homogeneous binary cubic has no rational direction of vanishing: any such direction is an integer slope, and the exponent-three argument would force a common value \(s_j a_j=s_k a_k\) among two of the remaining slots. Thus the binary cubic is irreducible over \(\mathbb Q\). The full lattice polynomial is then irreducible over \(\mathbb Q\) as well, since any proper factorization factors the top homogeneous part. It has a nonzero \(X^3\)-monomial in the first lattice coordinate, regardless of the translation. Its lattice-coordinate height ranges are \(O(M)\) since the original integer lattice has minimum length at least one.

Apply [Chow–Dietmann, *Towards van der Waerden's conjecture*, Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6). This affine lopsided Bombieri–Pila bound applies to an integer polynomial irreducible over \(\mathbb Q\) and depends only on the degree and the box exponent loss. The leading monomial gives its parameter \(T_{\rm box}\ge X^3\), so
\[
 \exp\bigl((\log X)(\log Y)/\log T_{\rm box}\bigr)\le Y^{1/3}.
\]
Since \(T_{\rm box}=M^{O(1)}\), the per-head bound is \(O_\varepsilon(M^\varepsilon B_i^{1/3})\), proving (2). Do not impose the irreducibility refinement when two signed coefficients coincide; (1) handles that case directly.

[Finite physical audit](../experiments/check_support_large_raw_hyperplane.js) checks actual distinct-root rows, both cubic types, the primitive congruence, the no-line coefficient implication and a reduced kernel basis with large normal. It is a check of the identities and normalization, not a proof of the uniform point theorem.
