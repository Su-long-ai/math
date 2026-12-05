# Slicing at both ends of one physical chord: a variable-degree surface with a missing boundary line costs only \(D^2n\)

The earlier [bounded-degree, polynomial-coefficient quadric and missing-axis theorem](original-every-quadric-gap-gap-score-surface.md) already proved the fixed-degree axis criterion. The improvement here is uniformity for **growing** degree with only quadratic cost and **no coefficient-height condition**, as required for the sampled interpolant; this is not a second discovery of the fixed-degree cut.

This is an **arithmetic positive receiver on the original four-root rosters**, with no height assumption on the supplied surface. It addresses the alias obstruction in an attempted fixed horizontal-phase supplier; it is not an assertion that an arbitrary modular alias admits such a surface. The unrestricted eighth moment stays OPEN.

Let \(f(x)=x^3+\kappa x\) on the usual positive strict injective tail \(A\), \(|A|=n,\ |x|\le M,\ M\le n^{O(1)}\). At fixed exact \(t\ne0\) use the original directed chords
\[
 j=x-y,\qquad k=u-v,\qquad g=f(x)-f(y),\qquad g-t=f(u)-f(v).
\]
Take true nonzero gaps, scores and private roots. In particular \(j\mid g,\ k\mid g-t\); a fixed nonzero chord score of polynomial height has \(L=M^{o(1)}\) actual ordered chord lifts by divisor factorization. For fixed \(j,x\), the score is
\[
 g=G_x(j),\quad G_z(J)=f(z)-f(z-J)=J^3-3zJ^2+(3z^2+\kappa)J .
\]
The **other** genuine endpoint of the *same* chord gives \(G_{-y}(j)=g\) as well; no restriction of \(A\) to negative integers is being made.

**Theorem.** Let \(F(J,K,G)\) be a nonzero polynomial of degree \(D\ge1\) (arbitrary real coefficients). If **at least one** of the restrictions
\[
                 F(J,0,t),\qquad F(0,K,0)
\]
is not identically zero, then
\[
  \#\{(x,y,u,v)\text{ as above}:F(j,k,g)=0\}
                  \ll_{\epsilon} M^\epsilon D^2 n .                    \tag{1}
\]
More precisely this applies separately to all irreducible components missing either one of these two lines, with the same total-degree budget. Thus a rich irreducible surface remaining after this test must contain **both** entire distinguished lines, not merely intersect the axes at one point. This last condition is necessary, not sufficient.

**Proof.** Exchanging the two actual chords sends \((j,k,g,t)\) to \((k,j,g-t,-t)\). It suffices that \(F(J,0,t)\not\equiv0\). For either signed head \(z=x\) or \(z=-y\), set \(B_z(J,K)=F(J,K,G_z(J))\), of degree \(\le3D\). If \(B_z\equiv0\), then \(G-G_z(J)\) divides \(F\) in \(\mathbb C[J,K,G]\). The polynomials \(G_z(J)\) are distinct for distinct \(z\), by their quadratic coefficient, so there are at most \(D\) such heads. Also exclude the heads \(z\) at which some root \(r\) of \(F(J,0,t)\) satisfies \(G_z(r)=t\): \(r=0\) is impossible and for every other \(r\) this is a nonconstant quadratic in \(z\), giving at most \(2D\) exceptional signed heads. For each exceptional true endpoint \(x\) there are \(Ln\) complete rows: choose the other endpoint \(y\) of that chord, compute \(g-t\ne0\), and use the divisor bound. The same count holds with \(y\) fixed instead. All these exceptions cost \(LDn\). Separately, an entire plane \(K=k_0\) in \(F=0\) has one of at most \(D\) possible \(k_0\)'s; for each such physical gap choose \(u\in A\), determine \(v=u-k_0\) then the exact nonzero \(g\), and pay \(L\) choices for \(x,y\). Remove those planes at \(LDn\).

For each remaining signed head, consider the plane curve \(B_z=0\). Its integer data \((j,k)\) have height \(O(M)\); each such point reads the first chord using \(z\) and \(j\), and the second gap and score leave at most two lifts by the quadratic midpoint formula. Components of degree \(h\ge h_0(\epsilon)\) account for \(O_\epsilon(D^2 M^{\epsilon/2})\) points per head, by the uniform \(O(h^2 H^{2/h}(\log H)^{O(1)})\) theorem of [Binyamini, Cluckers and Novikov, Theorem 1](https://arxiv.org/html/2302.04209v2#S1.SS1). The polynomial curve is in the actual **gap** plane of height \(O(M)\), not a cubic-score box. The bound has no coefficient height factor. To apply the rational-curve formulation to a complex absolutely irreducible component, either it contains at most \(h^2\) rational points, or the degree-\(h\) monomial evaluation matrix on those points has a one-dimensional kernel by Bézout and hence the component is defined over \(\mathbb Q\). Summation uses \(\sum h^2\le(3D)^2\).

The components \(C(J,K)=0\) of degree \(h<h_0\) may also be assumed to contain \(>h^2\) true integer points. In this case the same kernel, by bounded-degree minors in their coordinates, gives a primitive integral equation of height \(M^{O_{h_0}(1)}\), **even if the parent surface has arbitrarily large coefficients or degree**. Vertical components \(J=j_0\) cost \(L\) per head by the fixed actual first chord and its opposite nonzero score. For a nonhorizontal, nonvertical component, \(C(J,0)\) is not the zero polynomial (otherwise the component would be \(K=0\), which is dead). Every true point satisfies \(k\mid C(j,0)\) and \(k\mid G_z(j)-t\). These two univariate polynomials are coprime over \(\mathbb Q\): a common root would also annul \(F(J,0,t)\), contrary to the signed-head exception already paid. Their nonzero integral resultant has height \(M^{O_{h_0}(1)}\). It has \(L\) signed divisors \(k\); for each such \(k\), \(C(J,k)\not\equiv0\) since the component is not horizontal, so there are at most \(h\) true \(j\)'s. This pays all these components at both signed heads within (1).

It remains to handle an integrality trap: if a component is a horizontal line \(K=k\), the preceding univariate root count in \(j\) is unavailable. One cannot assert that this \(k\) is globally fixed: it might depend on \(z\). If at either of its signed heads a physical row lies on any of the already paid components, it is done. Otherwise it is horizontal for **both** of its genuine signed heads. Given its first actual head \(x\), the nonzero polynomial \(B_x\) has at most \(3D\) horizontal lines, hence at most \(3D\) eligible \(k\)'s. At any such \(k\), the two-variable polynomial \(F(J,k,G)\) is nonzero because the global plane exceptions were removed. The horizontal condition at \(-y\) now says \(G-G_{-y}(J)\) divides this polynomial identically. There are at most \(D\) possible \(-y\)'s, again by distinctness in the quadratic coefficient. The resulting actual \(j,g,k\) leave at most two physical second chords. This costs \(O(D^2 n)\) and completes the proof. Polylogs and the several divisor bounds are absorbed by taking a smaller internal \(\epsilon\).

**Relevance.** For a per-roster degree \(D\) surface satisfying the condition, pairs with one row on it cost at most \(M^\epsilon D^2 n\) times the *actual* number of opposite rows at that level. For example if \(U\ge n^{1+\delta}\) and \(D\le n^{c}\) with \(2c\) well inside \(\delta\), the surface cannot carry a near-full proportion of that roster. This sharpens a sampled-inverse search for the free-\(\lambda\) cell in the genuine isotropic test for
\[
 H=(g-g')(jk-j'k')/((j-j')(k-k')) .
\]
At a small fresh prime the three simultaneous aliases \(j=j',k=k',g=g'\bmod q\) match **all** isotropic slopes, unlike a genuine nonzero incidence that determines its slope. If such data are certified to lie on a moderate-degree carrier as above, its components missing either axis are paid by (1). The assertion does not itself manufacture such a carrier, exclude one containing both lines, or justify applying a surface found for one prime independently at every other prime. In particular it does not prove an unrestricted prescribed-\(H\) positive supplier.

[Exact regression](../experiments/original-two-chord-surface-boundaries.js) checks 491,384 true private nonzero rows at \(\kappa=3\). On its \(t=-2016\) roster, a surface containing one *entire* distinguished line but not the other has 12 true hits: one is horizontal at both signed heads and eleven at just one. This is a test of the two-head divisor bookkeeping, not an estimate extrapolated from a finite set.