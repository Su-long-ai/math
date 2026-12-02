# A collective large-prime sieve for branch aliases without exact rational lifts

This cuts a genuine high-density local sector with the **original** two
prime marks. It does not show that the remaining rational-lift sector,
or even the sector with no shared branch, is small. It uses neither an
independently selected prime for each pair nor a pre-existing bounded
profile menu.

Take a fixed canonical native \((p,t)\) cell as in the
[original weighted circle transfer](support-native-cycle-weighted-ot-occupancy.md):
\(t\ne0,\ p\mid t\); \(E\ge n^{1+\gamma}\) actual oriented simple
graph edges on the same physical root set of cardinality \(n\);
one selected edge per native score row, so all their true first
chords \(a_e\) are distinct; both true chord scores on each edge
are nonzero. Assume \(M=n^{O(1)}\) and fixed
\(\gamma>0\). Before the independent \(q\) is considered retain
the usual smooth, leading-unit and distinct-physical-direction
switch gates. At the actual \(q\) retain whole-\(q\) physical
and cubic-score injectivity on the contributing roots. A pack
of eligible edges may depend arbitrarily on \(q\). A marked
ordered pair has its original nonzero \(a_e-a_f\), the genuine
\(q\mid a_e-a_f\), the same companion \(q\)-colour \(a_e-t\),
and the original four pads. The \(q\)-bank is in a range
\(q\ge n^c\) for a fixed \(c>0\) (in the local transfer,
\(q\asymp n^{1+\mu}\)). We use the same regularized physical
simple graph, not one extra row or different \(p\)-colour per
root lift.

## 1. The lift distinction and conclusion

Let \(B_e(Z)\in\mathbb Z[Z]\) be a primitive, nonzero,
polynomial-height finite branch polynomial of the true
edge (clearing fixed rational normalizations). In the
nonpure case use the literal physical source \(Z=W\);
take its source discriminant, of degree at most six.
In the pure case use \(Z=W^3\), away from \(0,\infty\).
Use the degree at most two polynomial obtained by multiplying
\[
 \operatorname{disc}_v(Dv^3+3Cv^2+3v-t/Z)
\]
by \(Z^2\), where \(v=(\alpha-1)h/W,\ C=A_1/(\alpha-1)^2\),
\(D=A_2/(\alpha-1)^3\). The finite physical branch values
away from zero correspond to these cube-orbits; no fixed
branch at \(Z=0\) or pole branch enters the sieve. We use the same
good leading/denominator reduction gates for these polynomials:
their modulo-\(q\) roots include the tested good modular finite
branches. A nonzero constant branch polynomial contributes no
marked aliases. Off the original good-prime mask nothing is
inferred. The degree and height of all rational factors are
controlled by the fixed degree of \(B_e\).

A shared branch \(\zeta\in\overline{\mathbb F_q}\) is **rational-lifted**
on an edge if it is the reduction of an exact rational root of
that edge's \(B_e\). This is a condition on the exact edge, not
on membership of \(\zeta\) in \(\mathbb F_q\) alone. In the pure
case it means rationality of the finite exact **cube** branch value,
not rationality of a chosen physical cube root.

**Claim.** For \(\eta=\gamma/20\), up to lowering fixed
exponents to absorb subpowers, the number of original marked
triples \((e,f,q)\) with some shared good finite branch
**not rational-lifted on one prescribed side** is
\(O(E^2 n^{-\eta})\) for that side. Thus any locally dominant
shared-branch sector can be restricted to pairs where each
common branch lifts to an exact rational label on both sides.
No matching of whole short contours or independence assumption
on their incidence labels is used.

## 2. Many actual q labels through a short reference roster

Fix the tested side to be the target \(f\). Let \(B_f^*(Z)\)
be the primitive factor product obtained by removing all its exact
rational factors. If a common branch is not rational-lifted on \(f\),
it is a root of \(B_f^*\bmod q\). Conversely a new merger of a rational
and nonrational reduction can only enlarge the following upper
if we count *all* shared roots of the nonrational factor reduction.
We prove the larger bound. Remove no physical data from the partner:
each counted triple still uses the same original \(f,e,q\).
Both original orientations are handled separately.

Suppose this enlarged mark count is \(\gg\varepsilon E^2\)
with \(\varepsilon=n^{-\eta}\).
A true pair of distinct edges has only \(O(1)\) possible such
\(q\)'s, by polynomial height of the nonzero exact \(a_e-a_f\)
and the lower bound on \(q\). Consequently there are
\(\gg\varepsilon E\) targets \(f\), each with
\(\gg\varepsilon E\) distinct true reference neighbors \(e\).
For each such \((e,f)\) assign **one** of its existing admissible
labels \(q\) for the argument; this does not change its real roots
or create a new mark. At a fixed \(q,f\), the possible reference
edges \(e\) have the same original absolute score row \(a_f\bmod q\).
On the q-clean score and simple graph supports, fixing their actual
first graph root \(X\) leaves at most one actual \(Y\), hence at
most one edge. There are at most \(n\) reference neighbors at
any one assigned label (an absolute constant would not matter).

Sample \(r=\lceil n^{3\eta}\rceil\) reference edges
independently uniformly from the true \(E\) edges, with replacement.
For any one of the dense targets, concentration (or elementary
binomial variance) gives \(\gg r\varepsilon\) hits with probability
\(1-o(1)\). The probability that some two sampled hits were
assigned the same \(q\) is \(O(r^2 n/E)=o(1)\):
if the conditional bucket sizes for that target are \(D_q\le n\),
then \(\sum_q(D_q/E)^2\le n/E\). Repeated reference edges are covered
by this same collision bound if they were hits. Averaging over
all dense targets yields a single actual roster with
\(\gg\varepsilon E\) targets, each hit by \(\gg r\varepsilon\)
**distinct original q labels**. The selection is an existential
arithmetical argument; no actual primes, root weights, or
packing order are replaced.

## 3. Interpolation and saturation of the same exact resultant

Let \(d=\lceil\sqrt{12r}\rceil\). Choose a nonzero integer polynomial
\(F(a,Z)\) of degree at most \(d\) in each variable such that
\[
                       B_e(Z)\mid F(a_e,Z)\quad\hbox{in }\mathbb Q[Z]
\]
for each sampled reference. This gives at most \(6r\) homogeneous
linear equations on \((d+1)^2\ge12r\) monomials. After taking remainders
and clearing denominators, their integer entries have height
\(M^{O(d)}\): the branch polynomial degree is fixed, its coefficients
and \(a_e\) have polynomial height, and there are at most \(O(d)\)
polynomial-division steps. The elementary integer pigeonhole form
of Siegel's lemma gives a nonzero vector of height \(M^{O(d)}\)
as at least half the variables are free. For example compare the
number of integer coefficient vectors in a box of side \(L\) with
the number of their images in the coefficient matrix, using
\(L>(2(\#\text{variables})\,\text{entry bound})^2\).

For a target \(f\), each of its assigned q hits makes \(F(a_f,Z)\)
and \(B_f^*(Z)\) share a root modulo that existing \(q\), because
\(a_e\equiv a_f\) and \(B_e\bmod q\) vanishes at this same tested
branch. Integer polynomial divisibility specializes at the
retained branch leading units (equivalently normalize to monic
over \(\mathbb Z_{(q)}\)); it is not inference from approximate
complex coincidence. Thus each label divides
\[
                    R_f=\operatorname{Res}_Z(F(a_f,Z),B_f^*(Z)).
\]
This integer has height \(M^{O(d)}\) uniformly. In its bounded
branch-degree Sylvester determinant there are at most six
high-height evaluations of \(F\) in a term, and \(O(d)\) fixed-height
branch coefficients; the factorial loss is \(\exp(O(d\log d))\).
A degree-drop of \(F\) in reduction does not prevent the
divisibility. Now \(r\varepsilon\asymp n^{2\eta}\gg d\);
multiplying the distinct real prime labels forces \(R_f=0\).
If \(F(a_f,Z)\) is identically zero, there are at most \(d\) such
exact \(a_f\)'s, hence at most \(d\) such true edges on this
one-per-native-row graph. Set them aside. Otherwise there is an exact
nonrational common root of \(F(a_f,Z)\) and \(B_f^*(Z)\).

## 4. Two exact conjugates give a one-dimensional physical carrier

The exact shared branch and a different conjugate both satisfy
\(F(a_f,Z)=B_f(Z)=0\) over the coefficients in \(\mathbb Q\).
In the nonpure case they are two distinct literal source values;
in the pure case they are distinct cube-coordinates and can be
lifted to two distinct cube-orbits of physical branch values.
The [two-value decoder](support-two-finite-branch-value-decoder.md)
and [pure physical orbit check](support-pre-q-partial-branch-and-gap-cut.md)
give finitely many exact shapes for any such pair, uniformly.
Only the discriminant equations are needed for this bound,
including algebraic values. At fixed exact score \(a\) and
\(t\), a prescribed shape gives finitely many exact physical
\((W,Y,A,B)\): in \(W,Y\), equations
\(P(Y)-P(W)+a=0\) and \(H_{\alpha,L}(W,Y)-t=0\)
meet in at most nine points. The former plane cubic is absolutely
irreducible for \(a\ne0\), by testing a possible line
\(Y=mW+b\). A common component would require proportionality and
then \(A_1=A_2=\alpha-1\), a literal role collision, excluded here.

More formally, use eight affine variables
\((W,Y,A,B,a,Z_1,Z_2,U)\);
impose the score equation, the fixed level equation, the two
\(F(a,Z_i)=0\), the two raw branch discriminant equations,
and one inverse product \(U\Xi=1\). The product \(\Xi\) inverts
all old constant-degree raw leading/shape/nonalias gates,
\(a(a-t)(Z_1-Z_2)\), and one nonzero coefficient polynomial of \(F\) in
\(Z\) evaluated at \(a\). In the pure case invert \(Z_1Z_2\) as well.
The branch equations are of fixed degree in raw physical
variables: the relative length model uses the integer \(H,C,D\),
and in cube coordinates normalization denominators can be
cleared, since they are inverted. Each exact complex fibre over
an admissible \(a\) is finite, by the decoder and the two physical
cubics just used (with at most \(d\) candidate branches at any \(a\)).
This closed inverted scheme has dimension at most one.
Its physical projection closure has degree at most
\((O(1)+2d)^7\) by affine Bézout and the linear projection degree
bound. Any irreducible component of dimension one has a
nonconstant literal physical coordinate; intersect at its
at most \(n\) actual allowed values and use Bézout.
Zero-dimensional components have the same degree budget.
Thus at most \(O(n(1+d)^7+d)\) actual edges can be hit.
The extra \(+d\) covers the previously omitted coefficient-zero
scores, which are unique true edge labels.

Since \(d\ll n^{1.5\eta}\), this is
\(O(n^{1+10.5\eta})=o(\varepsilon E)\) for
\(\eta=\gamma/20\), a contradiction. The sample collision
estimate also has ample slack since \(6\eta<\gamma\).
This proves the claimed power deletion on either side. The
bound remains valid for \(E\ge n^{1+\gamma-o(1)}\) by shrinking
the exponent slightly.

## 5. Consequence and unresolved rational labels

On the canonical p-row dyadic, each original marked pair has
weight at most \((B_*/E)^2 n^{o(1)}Q^2/n^4\).
It follows that the removed sector costs
\(n^{-\eta+o(1)}\) compared with the local same-source lower
\(Q^2B_*^2/n^{4+o(1)}\) in the linked circle transfer.
This uses both old p-pads and both old q-pads unchanged.
It does not assert a global substitute for either pad or a
covering across all native \((p,t)\) cells. Nor does it assert
that the original lower is concentrated on any shared-branch
sector in the first place.

A true residue branch can be rational in the finite field but
have **no exact rational lift** at all. That distinction is what
the factor deletion and interpolation use. Remaining substantial
aliases must be explained by actual exact rational branch-point
labels on both sides, with their residue equality at the original
tied \(q\). Distinct exact rational labels may still alias at
their one actual \(q\). [Exact common branch
equality](support-exact-single-branch-and-true-modular-alias.md)
is a different, already paid case and cannot be inferred.
This does not supply a second branch or any fixed prescribed
same-role normalized gap ratio; the previous true C4 counterexample
bounds any such pointwise inference. The regression certifies that the marked sextics of that true C4 example
have no exact rational root at all: test primes 7 and 13 respectively
retain leading degree but show no root. The shared residue 1321
at the original 2441 is genuinely nonrational-lifted on both sides.
It is one finite exceptional pair; no density claim is made from it.

[Exact arithmetic regression](../experiments/check_support_collective_branch_alias_sieve.js).
