# Square-mean budget for global algebraic charts with varying scalar level

This is an absolute estimate for a supplied, global algebraic
chart. It explains why actual nonlinear fixed-label
constructions can obstruct a pointwise claim while their
entire natural families remain too small for the marked
eighth-moment lower. It does not assert the real residual
is covered by a small collection of global charts.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and
write \(z=(x_1,x_2,-y_1,-y_2)\) for the signed coordinates
of an actual four-root block. Let \(\mathcal P(z)\) be the
fixed scalar score polynomial (for pure cubes it is
\(\sum_i z_i^3\); signs can instead be built into
\(\mathcal P\) for a general cubic). Let \(V\subset\mathbb C^4\)
be a supplied algebraic set of bounded degree and dimension
at most \(k\), fixed across all levels. Require \(\mathcal P\)
to be nonconstant on each of its positive-dimensional
irreducible components. Count actual blocks in this chart
and let \(V_d\) be their exact scalar profile. For \(k\ge1\),
\[
       \sum_d V_d\ll n^k,\qquad
       \sup_d V_d\ll n^{k-1},\qquad
       \sum_d V_d^2\ll n^{2k-1}.
 \tag{1}
\]
The constants depend only on the bounded degrees, dimension
and ambient coordinate count, not on the coefficients.
Finitely many zero-dimensional components are harmless.
One may also intersect with arbitrary actual root or
nondegeneracy restrictions before counting. This is
different from a chart selected separately at each \(d\):
in that case the first estimate in (1) need not hold.

## 1. The Cartesian grid count

For an irreducible affine algebraic set of dimension \(k>0\),
choose one coordinate nonconstant on it. Each prescribed value
of that coordinate gives an empty slice or a hyperplane section
of dimension at most \(k-1\), with bounded total degree.
Apply induction to these sections, ending at Bezout's
zero-dimensional point count, and sum over the at most \(n\)
actual coordinate values. The resulting bound is
\(O(n^k)\) for the original actual Cartesian product. It
also works with a prescribed finite list of irreducible
components or signed copies of the root set.
Intersect the supplied chart with the additional exact
polynomial \(\mathcal P(z)=d\). Nonconstancy on each
component makes the dimension drop by at least one;
the degrees of its components are uniformly bounded
by the affine Bezout estimate. The same grid argument gives
\(O(n^{k-1})\) actual points there. Multiplying the two
counts yields the square mean in (1).

In particular for a supplied algebraic curve of varying
score it costs \(O(n)\) in square mean, and for a surface
of varying score it costs \(O(n^3)\). A global
threefold of varying score costs \(O(n^5)\).
These assertions do not apply to an entire surface
contained in one fixed nonzero-score threefold.

## 2. An actual homothetic nonlinear curve has the \(n^3\) budget

For a direct instance, let \(f_i\in\mathbb Q(t)\) be a
fixed bounded-degree chart with
\(\sum_i f_i(t)^3=d_0\ne0\), at least one nonconstant
coordinate, and consider **all** actual integral points
of every dilation \(z_i=Kf_i(t)\) with \(K\ne0\).
Exclude parameter poles. At least one ratio \(f_i/f_j\)
of two nonzero coordinate functions is nonconstant:
otherwise the tuple is projectively constant and its fixed
nonzero cube sum makes the common factor constant.
Away from the finitely many roots of the denominator or
numerator that prevent using this ratio, choosing
\(z_i,z_j\) fixes its ratio and hence fixes \(t\) up to its
degree, with \(K\) then determined. This gives \(O(n^2)\)
actual points across **all** \(K\), even without specifying
\(d\). Any finitely many excluded parameter positions
contribute at most \(O(n)\) distinct dilations each.
At a fixed \(d=K^3d_0\), \(K\) is fixed over the reals;
one nonconstant coordinate gives \(O(n)\) tuples.
Thus (1) with \(k=2\) follows also from this direct proof.
It covers the homothetic family of any one
[line-free varying-defect cubic chart](cubic-polynomial-fixed-level-varying-defect.md),
and not merely a single chosen dilation. In particular it
also covers the other, distinct polynomial chart that gives
the [line-free varying-\(q\) open-path witness](line-free-coherent-open-path-varying-q.md).
All \(q\) there are divisor tags of a true gap, so they do
not modify the square-mean exponent on that fixed-chart family.

Against the unrestricted actual outer score profile, (1)
and Cauchy give \(O(M^\eta n^{3/2}\sqrt T)\) mixed mass
per global surface, including up to divisor-many genuine
prime tags per actual tuple. For \(J\) supplied global
surface charts the \(L^2\) triangle inequality costs \(J\).
Consequently even \(J\le n^{1/2}\) such charts can be
removed from the balanced pure-cube
[coherent-third-axis forced mass](coherent-third-modulus-crt-path.md)
in its stated strict parameter range: compare the upper
\(M^\eta Jn^{3/2}\sqrt T\) with \(T/(P_0 R_0^2)\)
up to logarithms, where \(P_0=n^{1/2+\delta/8}\) and
\(R_0=n^\kappa\), \(2\kappa<3\delta/8\).
This is a global chart exclusion, not a free bound for
arbitrary independently supplied families of chart surfaces
at every prime or exact score.
