# Exact score relation forecasts on the original eight physical roots

**Unrestricted \(E_8\) open.** This is a receiver for a supplied second exact real score equation, particularly the short-relation alternative in the [fresh-prime progression test](https://github.com/Su-long-ai/math/blob/b4260ba2/checkpoints/original-fresh-prime-progression-test-on-true-octets.md). Such an equation is not supplied by a large Fourier coefficient or by a single modular fit. No new integer slot, resampling of the two shores, or switching of the positive count is used in the receiver.

Let \(f\) be a fixed integral cubic on a sufficiently far positive tail, with all true scores on the tail positive and injective. In an affine translate clearing the depression denominator we can subtract the fixed constant score and apply the sign and alias restriction to the resulting centered score; (1) is balanced and any supplied affine RHS adjusts by that fixed shift. The binary sum resonance at twice the constant score cannot occur on this tail. Write \(n=|A|\) and \(L=M^{o(1)}\). Original records have eight ordered real roots \(x_i\in A\), signs \(\epsilon_i\in\{\pm1\}\) with four of each, and
\[
                           \sum_i\epsilon_i f(x_i)=0.              \tag{1}
\]
The claims below concern the actual all-distinct-root part of this measure. Equivalently, on a signed reorientation one must remove equal-absolute-score aliases in the relevant binary receivers. Bounded root/record weights at most one can be retained. A scalar comparison for a genuinely normalized weight requires its own normalization; none is being substituted here.

## 1. An arbitrary fixed second balanced relation

Let \(h\in\mathbb Q^8\) satisfy \(\sum_i h_i=0\) and \(h\notin\mathbb Q\epsilon\). Impose \(h\cdot f(x)=0\) on the original records. With \(F(\alpha)=\sum_{x\in A}e(\alpha f(x))\) and \(T=\int|F|^8\), their count is
\[
                              \ll L(n^4+n^3T^{1/4}).               \tag{2}
\]
All coefficient magnitudes are allowed in this part; clear denominators before applying orthogonality. The scalar binary divisor bound gives \(\int|F|^4\ll Ln^2\), and \(\int|F|^2=n\). In particular \(T\ll Ln^6\) by the trivial pointwise bound.

Put \(v_i=(\epsilon_i,h_i)\) and \(m_i=h_i/\epsilon_i\). If no slope \(m_i\) occurs more than four times, pair the eight indices into four pairs of linearly independent vectors. Indeed, order indices by slope, then pair the first four with the last four in that order; a slope block of size at most four cannot contain two indices that far apart. Two-dimensional orthogonality followed by four-fold Hölder gives (2)'s \(Ln^4\) term: for each independent pair \((i,j)\) the torus homomorphism
\[
   (\alpha,\beta)\longmapsto (v_i\cdot(\alpha,\beta),v_j\cdot(\alpha,\beta))
\]
is surjective and preserves normalized Haar, even if the integer determinant is not a unit. Its paired fourth integral is \((\int|F|^4)^2\).

If \(8-r\) indices share one slope with \(r\le3\), subtract the common slope times (1) from the new relation. For \(r=1\), balance rules out a one-slot residual. For \(r=2\), balance makes its coefficients opposite and forces two scores equal, excluded here. For \(r=3\), the residual on the three other roots contains only nonzero coefficients. Its count is at most \(\int |F|^3\ll Ln^{3/2}\), by three-fold Hölder and invariance under every nonzero integer frequency rescaling. After these three literal roots are known, the five remaining signed scores have one prescribed sum, with count at most \(\int |F|^5\ll Ln^{3/2}T^{1/4}\), by absolute Fourier orthogonality and interpolation. This gives (2). In particular a common predeclared \(J\)-line menu costs \(LJ(n^4+n^3T^{1/4})\); on \(T\ge n^{5+\delta}\) it is negligible for \(J\le n^{3(1+\delta)/4-\eta}\), fixed \(\eta>0\).

There is also an adaptive general-cubic version: expose any **two designated raw roots** then choose the balanced coefficient line (the prescribed RHS in the original eight-slot equation is still zero). For every fixed two-prefix the remaining six columns with maximum slope multiplicity at most four fit into four groups of at most two independent columns. Sort by slope and assign cyclically to the four groups; no slope block or group has a conflict. Hölder as above gives \((\int |F|^4)^{6/4}\ll Ln^3\) per prefix. If five of the six share one slope, subtract that slope times (1). The lone other score is fixed by the prefix, then the remaining five cost \(Ln^{3/2}T^{1/4}\ll Ln^3\). If all six share one slope, the second residual is supported on the known two roots and balance forces their scores equal, or the relation is proportional to (1). Thus the adaptive two-root count is \(Ln^5\); a \(J\)-menu per prefix multiplies by \(J\). Choosing the coefficients after seeing the later roots is not allowed by this conclusion.

## 2. Pure cubic: any genuine forecast after up to five visible roots

Now suppose \(f(x)=x^3\) (equally, a fixed affine scaling of a translated pure cube, with the stated signed-score alias restriction). Expose any \(k\le5\) designated actual root slots. Before reading the other \(m=8-k\ge3\) roots, choose an arbitrary affine hyperplane on their exact score vector:
\[
                    \sum_{i=1}^m h_i y_i^3=D.                     \tag{3}
\]
It must be nonproportional to their signed-sum plane already prescribed by (1); the coefficients and intercept may be arbitrary functions of the exposed real roots. On this branch the true original octet count is
\[
                                   \ll L n^5.                     \tag{4}
\]
There is no height assumption on the forecast itself. For a nonempty true target fibre take the affine span of its integer score tuples. Its direction space has codimension at least two, since it lies in the given two independent planes. It is rational and has generators of height \(O_f(M^3)\). By fixed-dimensional minors its annihilator has an integer basis of polynomial height. Choose any member independent of the sum plane and read its RHS from one point. This is only an upper-bound device for the same observed fibre; it does not make a new source forecast or authorize advice after reading the unknowns. We can thus run the proof assuming all coefficients are rational of polynomial height.

For completeness the only uniform arithmetic input is the following elementary use of the [Bombieri–Schmidt primitive Thue bound](https://doi.org/10.1007/BF01405092), with its published [correction](https://doi.org/10.1007/BF01389050). If \(A\in\mathbb Q^\times,\ B\in\mathbb Q^\times\) have polynomial height, then
\[
                               u^3=A v^3+B                         \tag{5}
\]
has \(L\) genuine integer pairs at height \(\le M^{O(1)}\). Clear reduced denominators; if \(A\) is not a rational cube, the resulting two-term homogeneous cubic form is irreducible. On dividing a solution by \(g=\gcd(u,v)\), \(g^3\) must divide the prescribed nonzero integral value. There are \(L\) choices of \(g\), and for each the uniform primitive Thue bound \(C_3\,3^{\omega(N)}\) is \(L\), where \(N\) is its nonzero remaining RHS of polynomial height. If \(A=(a/b)^3\) in lowest terms, factor
\[
   (bu-av)(b^2u^2+abuv+a^2v^2)=b^3B.
\]
The right side is integral whenever there is a solution. Each divisor of \(b^3B\ne0\) determines \(bu-av\), and substitution leaves a quadratic in \(v\) with leading coefficient \(3a^2\ne0\). This also proves (5) for the split sign. No bound is claimed when \(B=0\), where a true proportional ray can grow.

At a fixed prefix put \(v_i=(\epsilon_i,h_i)\in\mathbb Q^2\), with first coordinate \(\pm1\), now just for the \(m\) remaining positions. Choose two independent columns \(v_1,v_2\), and a third free position 3. Fix the other \(m-3\) actual roots; the remaining vector equation is
\[
                 v_1y_1^3+v_2y_2^3+v_3y_3^3=c.
\]
The two solved scores are
\[
                     y_1^3= A y_3^3+B,\qquad
                     y_2^3= A' y_3^3+B'.
\]
Not both slopes vanish. If both are nonzero and either intercept is nonzero, (5) gives \(L\) choices and the other score then gives at most one actual root. If just one slope is nonzero, it is \(\pm1\), since \(v_3\) is parallel to one of the independent columns and their first entries are \(\pm1\). Its zero intercept forces an equal-absolute-score alias, excluded; its nonzero intercept uses (5). Finally if both slopes are nonzero and both intercepts zero, then \(c=0\) as a vector. At \(m\ge4\) the first coordinate of this condition is one signed score equation on the \(m-3\) extra fixed actual roots, so there are \(O(n^{m-4})\) such fixings, choosing all but one, and \(O(n)\) free-root choices in each. Thus each prefix costs \(L n^{m-3}\).

For \(m=3\), the exceptional \(c=0\) forces the signed score sum of the five known roots to vanish. The count of these real prefixes is \(\ll\int|F|^5\ll Ln^3\), regardless of their signs; each has \(O(n)\) possible completions because \(v_1,v_2\) are independent and the final third root can be exposed. This entire exception is \(Ln^4\). All other five-prefix fibres cost \(L\). Summing proves (4). Any \(J\)-menu per visible tuple multiplies the bound by \(J\). The true visible-sum-zero exception may be paid once for a whole menu; no original modular or phase count is replaced by it.

## 3. Nonpure literal signed-score specializations

The same after-up-to-five proof works for a general fixed cubic if among the remaining slots there are three columns containing two independent ones and a third which gives one solved coefficient equal to \(\pm1\). This happens if any slope repeats while at least one other slope occurs; choose the repeated pair as positions 1 and 3 and an independent position 2. It also happens if there are three distinct slopes in arithmetic progression: order them with \(m_3=2m_2-m_1\), so
\[
                  A=-\frac{\epsilon_3}{\epsilon_1}
                               \frac{m_2-m_3}{m_2-m_1}=\pm1 .
\]
For every choice of other actual roots, that particular relation has nonzero intercept on the alias-free branch. The original exact binary scalar divisor bound for \(f(y_1)\mp f(y_3)=B\ne0\) gives \(L\) possible pairs; the remaining score reads at most one root. Thus no general binary nonhomogeneous cubic equation is assumed. These slope conditions are linear equalities on \(h\); if the forecast was real, they can be included in the rationalization linear system above, retaining the required independent or distinct inequalities by choosing a bounded integer combination of a rational basis outside finitely many proper subspaces.

For all distinct non-arithmetic-progression slopes with \(\kappa\ne0\), replacing (5) by \(f(u)=A f(v)+B\) for a general rational \(A\) is not a homogeneous Thue argument: it is ordinarily an affine genus-one curve with moving coefficients. No uniform \(L\)-receiver is asserted here. A relation made vacuous after exposing all five roots also does not qualify. This result is a price for an actual exact nonvacuous forecast before the remaining roots, not a price for arbitrary data-dependent small-relation vectors after all eight roots or any prime-conditioned list that has not been supplied.
