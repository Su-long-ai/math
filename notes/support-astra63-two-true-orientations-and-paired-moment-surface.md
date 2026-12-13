# Two genuine secant orientations and the exact paired-moment surface

**Proved receivers and exclusions, not a source supplier or scalar bound.** The first result sharpens the [single exact test](support-astra63-exact-old-prime-receiver.md) when two different actual orientations are prescribed. The second records a physical plane/translate rigidity usable when restricted rows have raw Sidon support. It does not assert the existence of any additional row in a general near-sixth-scale score host.

## 1. Two exact orientation tests at the same old mark

Use the positive tail of the normalized \(g(x)=x^3+\kappa x\), true level \(z>0\), arbitrary old mark \(t\bmod p\), and original square mass \(W=\sum_i m_i^2\). On each source \(x\), an early joint menu of size \(J\) prescribes two different permutations \(\sigma,\tau\) and two equations
\[
              (\sigma x)\cdot y^2+A_\sigma(x)\cdot y+c_\sigma(x)=0,
 \qquad       (\tau x)\cdot y^2+A_\tau(x)\cdot y+c_\tau(x)=0 .
\]
The two affine corrections are arbitrary and separate; they can be complex (or normalize a nonzero top scalar). Then the number of marked words passing both equations from one entry is at most
\[
                          L J n^2\sqrt W
\]
on the positive-tail stock with pairwise distinct source coordinates. In particular \(T_8\ge n^{5+\delta}\) gives \(LJ(T_8/p)n^{-\delta/2}\) at typical balanced \(p\). No modular degree comparison or raw-residue cap is required. The same estimate with \(W=T_8\) holds on the corresponding unmarked true stock. Exceptional primed/duplicated roots can be kept as the separate ordinary absolute costs, not inferred from this estimate.

Split into the finitely many permutation pairs and relabel once so that the two top rows per source are \(x,\tau x\) with \(\tau\ne1\). Pair distinct source records \(x,x'\). Their four coefficient rows have rank at least two since the coordinates of \(x\) are distinct and \(\sum x_j>0\) prevents a nontrivial proportional permutation. Rank at least four makes the common infinity equations \(Y_j^2=0\) impossible. At rank three the signed cofactor vector has both positive and negative coordinates, since it annihilates \(x\). As in [the exact single-test proof, §2](support-astra63-exact-old-prime-receiver.md), a common infinity point among the three independent quadrics and the cubic forces two equal positive and two equal negative cofactor magnitudes: the real and imaginary parts of \(\sum C_j\sqrt{C_j}=0\) must vanish separately. Thus a complementary raw-dyad-sum ratio is shared by \(x,x'\). For one fixed \(x\) there are only \(L\) possibilities for \(x'\), by a primitive ratio whose common multiplier divides \(4z\), followed by the positive definite binary norm count.

For rank two, put \(V=\operatorname{span}(x,\tau x)\). Then \(x',\tau x'\in V\). If \(\tau^2x\not\in V\), the only possible \(x'\) lies on the ray of \(x\); its true score equation fixes at most three scaling constants. If \(\tau^2x\in V\), the real two-dimensional invariant representation of the finite-order permutation \(\tau\) on \(V\) has an eigenvalue 1, because the sum functional on it is nonzero and invariant. The other eigenvalue is real and a root of unity, hence \(1\) or \(-1\). The action is semisimple, so \(\tau^2x=x\). Distinct source coordinates then force \(\tau^2=1\) as a permutation.

For a single transposition \((12)\), the true triple \((x'_1+x'_2,x'_3,x'_4)\) is proportional to the corresponding triple of \(x\). Take its positive primitive integral representative \((b_1,b_2,b_3)\), so the former is \(k(b_1,b_2,b_3)\). The identity
\[
 4z=s(s^2+3d^2+4\kappa)+4g(x'_3)+4g(x'_4),
       \qquad s=x'_1+x'_2,\ d=x'_1-x'_2
\]
shows \(k\mid4z\); then at most two choices of \(d\) remain. For a product of two disjoint transpositions, summing its two blocks makes the two raw dyad sums proportional to those of \(x\), and the same norm argument as above pays them. This proves at most \(L\) bad distinct partners per source, plus the repeated source itself.

All remaining pairs have no common \(Y_0=0\) point. At most 24 actual targets are possible: choose three independent quadrics in the rank-three case, apply Bézout to those and the true cubic, and at rank four use the degree bound \(2^4\) for the four quadrics alone. A positive-dimensional affine component of either selected intersection would meet infinity in its projective closure, so finiteness follows even with arbitrary affine coefficients. Cauchy by target incidences gives in each cell
\[
 N_i^2\le m_i\sum_{x,x'}\#\{\text{common targets passing both tests}\}
           \ll Lm_i^3 .
\]
Then \(\sum_i m_i^{3/2}\le n^2\sqrt W\). Arbitrary bounded signed weights are charged by absolute count. The proof applies to two true secant parameters via their exact nonzero-\(h\) affine residuals; a supplied menu entry containing the endpoint \(h=0\) may not be silently run through the simultaneous source-dependent reversal, which would put the other chosen equation on the wrong shore. That endpoint should instead be charged separately by the fixed tangent equation (or excluded when there is no genuine proper zero endpoint by positive-tail convexity).

## 2. Paired score surfaces with actual raw roots

Write the actual paired moments
\[
 B=\{(s,q,r)=(x+y,x^2+y^2,x^3+y^3):x,y\in A\};
 \qquad \Phi(s,q)=(3s q-s^3)/2,\quad r=\Phi(s,q).
\]
Denote \(d=x-y\). Fix any true affine plane
\(\alpha s+\beta q+\gamma r=c\). Outside the vertical case
\(\beta=\gamma=0\), it has at most \(L\) points of \(B\), except possibly the one slice \(s=s_0=-2\beta/(3\gamma)\) when \(\gamma\ne0\). If the plane makes that slice exceptional, it contains only raw pairs with that one fixed true sum on the exceptional part. This is also bounded when \(A\) is strictly Sidon (or one has a supplied maximum true pair-sum cap).

Indeed the plane gives
\[
                 (3\gamma s+2\beta)d^2
                            =4c-4\alpha s-2\beta s^2-\gamma s^3 .
\]
Although the input coefficients might be arbitrary reals, any plane containing at least three noncollinear actual integer points has a representation with polynomial-height integer coefficients by cross products. A plane containing only collinear actual points can instead be enlarged to a polynomial-height plane that contains its actual line but is not a vertical-sum plane, unless its actual line itself has constant \(s\), which is already a single-sum case. This gives the required integer coefficient reduction for a uniform bound. A nonzero cubic-division remainder on division by \(3\gamma s+2\beta\), after clearing denominators (all of polynomial height), forces \(3\gamma s+2\beta\) to divide a single nonzero fixed integer, giving \(L\) choices and at most two differences each. If it is zero, the discriminant expression is a quadratic with leading coefficient \(-1/3\), and completion to an integer positive definite binary norm gives \(L\) representations. If \(\gamma=0,\ \beta\ne0\), the same completion has leading coefficient \(-1\). If \(\beta=\gamma=0\), the entire plane fixes \(s\).

For a true difference vector \((h,k,l)\ne0\) of two points of \(B\), the common translated surface equation is
\[
                 \Phi(s+h,q+k)-\Phi(s,q)=l .
\]
If \(h=0\) and \(k\ne0\), it fixes \(s\) and is paid by the same pair-sum cap; if \(h=k=0\), it has no solutions when \(l\ne0\). For \(h\ne0\), solving for \(q\) gives
\[
                  q=s^2+(h-k/h)s+\left(2l/(3h)-k+h^2/3\right).
\]
The expression for \(d^2=2q-s^2\) is a quadratic of leading coefficient 1. Completing the square and clearing denominators makes it a difference of two integer squares with fixed polynomial-height RHS. A nonzero RHS therefore has only \(L\) solutions. If the RHS is zero, \(d^2=(s-2e)^2\) for one rational \(e\), and the input pair is \((e,s-e)\) up to ordering. To have any true roots, \(e\) must be an integer in \(A\). Coefficient comparison gives \(k=2eh+h^2\), forcing the other pair to be \((e+h,s-e)\) up to ordering (sum and square determine the pair). Thus every exceptional family has an exact shared real root and a fixed replacement \(e\mapsto e+h\); it is not a genuine disjoint four-root difference. This statement is stronger than simply reporting a degree-two translated intersection.

Finally the entire translate family of the graph of \(\Phi\) becomes planes under the single polynomial bijection
\[
                    (s,q,r)\longmapsto(s,q-s^2,r-\Phi(s,q)).
\]
Indeed \(\Phi(s-h,q-k)-\Phi(s,q)\) is a linear combination of \(s,q-s^2,1\) with coefficients depending on \((h,k)\). This equivalence includes physical lifts and the nonzero exact cubic score, not just a formal finite-field character. It does not automatically bound incidences with arbitrary long sumsets in the receiver planes (a whole line can still be shared by many planes), nor force compactness of the lower two raw readings from the scalar excess.
