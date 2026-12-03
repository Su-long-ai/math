# Deep-square five-root coverage barrier: current rich intersections do not force scalar C4 transfer

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** quantitative no-go for obtaining the double-square five-root supplier by graph density alone. It does not rule out a new scalar-coupled operator.

The terminal in \`five-root-deep-square-supplier.md\` is decisive once one
target quartet carries positive/negative perfect matchings modulo two fixed
prime squares \(q^2,s^2\) with \(q^2s^2>M\).  The current common-depth-two
inverse does produce a dense genuine root intersection for two such primes.
This note records why that intersection, by itself, is below the threshold
needed to manufacture the required target quartet in the small-excess
regime.

## 1. Parameters from the existing common-depth-two inverse

Use the notation of
\`notes/depth-two-hexagon-mixed-cell-incidence.md\`:
\[
 M\asymp n^2,\qquad Q=n^b,\qquad b={1\over2}+\beta,
\]
and a hypothetical excess
\[
 T\ge n^{5+\delta}.
\]
Let the small first-prime scale be \(P=n^a\), and put
\[
 \varepsilon=\delta-a-2\beta>0.
\]

After dyadicization, the existing theorem gives \(R\) genuine square
primes with
\[
 N\le |U_q(K)|<2N,\qquad
 RN^2\gg n^{2+\varepsilon-o(1)},\qquad R\le Q.               \tag{1}
\]
Hence
\[
 N\gg n^{\,1+\varepsilon/2-b/2-o(1)}
   = n^{\,3/4+\delta/2-a/2-3\beta/2-o(1)}.                  \tag{2}
\]

The heavy-cell threshold may be taken as
\[
 K=n^\kappa,\qquad
 \kappa<
 {2+\delta-a-3b\over2}
 = {1\over4}+{\delta-a-3\beta\over2}.                       \tag{3}
\]

For one pair \(q\ne s\) supplied by Cauchy, the actual root intersection
graph has left vertices equal to occupied \(q^2\)-cells, right vertices
equal to occupied \(s^2\)-cells, and one graph edge for each actual root
in the intersection.  It is simple because \(q^2s^2>M\).  The existing
proof yields
\[
 E\gg {N^2\over n},\qquad
 V_L,V_R\ll {N\over K}.                                     \tag{4}
\]
At the upper edge of the permitted \(\kappa\)-range,
\[
 {N\over K}=n^{1/2+o(1)},                                   \tag{5}
\]
while
\[
 E=n^{\,1/2+\theta+o(1)},\qquad
 \theta<\delta-a-3\beta.                                    \tag{6}
\]
Equivalently the average degree is \(n^{\theta+o(1)}\), exactly as
recorded in the source note.

## 2. C4 threshold

A double-square target quartet is a \(K_{2,2}\) in this cell graph:
four actual roots occupying two \(q^2\)-rows and two \(s^2\)-columns.
Its opposite bipartition gives two positive/negative perfect matchings,
one modulo each square modulus.

For a bipartite graph with \(V\) vertices on each side, the
Kővári--Sós--Turán scale for forcing a \(C_4\) is
\[
                    E\gg V^{3/2}.                          \tag{7}
\]
Here \(V=n^{1/2+o(1)}\), so (7) is
\[
                    E\gg n^{3/4+o(1)}.                     \tag{8}
\]
Combining with (6), the current lower crosses this threshold only when
\[
                    \boxed{\delta-a-3\beta>1/4}             \tag{9}
\]
with fixed margin.

Therefore, in the arbitrarily small excess regime relevant to the final
\(n^{5+o(1)}\) theorem, the existing rich-intersection estimates do not
even force one \(C_4\).  They force bounded even cycles by high minimum
degree, but those cycles may have length \(>4\).

This is not merely a weakness of a particular Cauchy presentation:
\(C_4\)-free bipartite graphs can have order \(V^{3/2}\) edges, so a
density statement below (7) cannot logically imply a rectangle without
additional arithmetic structure.

## 3. Endpoint richness also does not force a second matching on an old scored edge

Section 5 of the common-depth-two theorem proves something stronger than
global intersection density at individual old hexagons: on each of two
heavy contacts, at least one endpoint can carry
\[
                  D=n^{\varepsilon-\xi}
\]
fresh rich square-prime labels, for any fixed \(0<\xi<\varepsilon\).

This still does not give a second square matching on that old contact.
There are
\[
                  \asymp Q=n^{1/2+\beta}
\]
available square-prime labels.  Since \(D\ll Q\) throughout the intended
small-excess parameter range, two endpoints may have disjoint rich-prime
sets while each has \(D\) labels.  The current theorem only chooses which
endpoint is rich separately for each heavy contact; it gives no positive
codegree
\[
  |\mathcal P(x)\cap\mathcal P(y)|
\]
for the two endpoints of an already scored pair.

Hence “both endpoints are rich in many square primes” would itself not be
enough unless the same prime is shown to occur on both endpoints.  The
actual theorem is weaker still: only one endpoint per heavy contact is
guaranteed rich.

This is the exact combinatorial gap between a fresh \(s^2\)-contact
attached to a vertex and an \(s^2\)-matching of an existing scalar edge.

## 4. Even an unconditioned cell C4 would not yet transfer the scalar eighth

Suppose one somehow obtains a \(C_4\) in the \(q^2/s^2\) root-intersection
graph.  It gives four actual roots with exact ordinary alternating sum zero,
because \(q^2s^2>M\).  Its cubic alternating sum
\[
             \ell=P(x_1)+P(x_2)-P(y_1)-P(y_2)              \tag{10}
\]
is some exact integer, and on a common injective sign piece the existing
note shows a four-distinct **zero** cubic score is impossible.

Thus a cell rectangle naturally gives one nonzero scalar quartet.
The eighth moment, however, needs a second actual quartet at the same
nonzero scalar \(\ell\), or a coupling showing that this rectangle is the
target half of an already counted source/target collision.  The present
root-intersection extraction forgets the original scalar hexagon once it
passes to rich root sets.

So even above the raw \(C_4\) density threshold, one still needs a
**scalar-coupled C4 transfer**, not just an unweighted rectangle count.

The five-root terminal then applies immediately: if the C4 is already the
target half of a same-\(\ell\) collision, the two square matchings force
its ordinary defect to zero, and the factorization
\[
        \ell=3(b+c)(a-b)(a-c)
\]
gives the subpower completion count.

## 5. Consequence for successor design

A successful deep-square supplier proof must add one of two genuinely new
inputs.

### A. Scalar-preserving square codegree

Keep an original scored source/target object throughout the rich-prime
extraction and prove that one target positive/negative pair has positive
codegree in the square-prime label incidence.  Two such compatible pairs
would provide the same \(s^2\)-matching on the old target.

### B. A scalar-coupled C4 operator

Construct the \(q^2/s^2\) cell graph with weights remembering the exact
nonzero scalar level, and prove a fourth-moment / rectangle lower in that
weighted graph.  Ordinary graph density alone is insufficient at small
\(\delta\).

What should not be attempted is to derive the supplier merely by picking a
short ordinary cycle in the existing rich intersection, attaching
independent fresh square contacts to separate vertices, or invoking an
unweighted \(C_4\) theorem below the threshold (9).

The missing property is not raw modulus depth -- \(q^2s^2>M\) already has
that -- but **same-target scalar-coupled matching coverage**.
