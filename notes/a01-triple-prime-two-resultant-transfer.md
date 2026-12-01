# A01 — three first primes transfer to one two-resultant polynomial value

Status: **PROVED generic-fan transfer + maximal two-resultant support.**

This combines the A01 rich-fan prime-triple code with A04's second eliminant.

Fix three ordered outer pair vertices
\[
(U_0,U_1,U_2)
\]
and a common inner neighbor
\[
V=(y,z).
\]
Write
\[
R_i(V)=R(U_i,V)
\]
and set
\[
D_1=D_{01}=R_0-R_1,\qquad
D_2=D_{02}=R_0-R_2.
\tag{1}
\]

Assign one genuine first prime
\[
p_i(V)
\]
to each edge \((U_i,V)\).

## 1. Three anchor eliminants on the same two coordinates

A04's second-eliminant theorem, applied with anchor \(U_0\), supplies a fixed bounded-degree integer polynomial
\[
\mathcal K_0(D_1,D_2)
\]
such that, outside an \(O_P(n)\) zero-tag branch,
\[
p_0(V)\mid \mathcal K_0(D_1,D_2),
\qquad
\mathcal K_0(D_1,D_2)\ne0.
\tag{2}
\]

Apply the same theorem with anchor \(U_1\).  The two resultant differences seen from \(U_1\) are
\[
D_{10}=-D_1,
\qquad
D_{12}=R_1-R_2=D_2-D_1.
\]
Hence there is a bounded-degree polynomial
\[
\mathcal K_1^\ast(D_1,D_2)
=
\mathcal K_{102}(-D_1,D_2-D_1)
\tag{3}
\]
with
\[
p_1(V)\mid\mathcal K_1^\ast(D_1,D_2)
\tag{4}
\]
outside its \(O_P(n)\) zero-tag branch.

Likewise, from anchor \(U_2\),
\[
D_{20}=-D_2,\qquad
D_{21}=D_1-D_2,
\]
and
\[
\mathcal K_2^\ast(D_1,D_2)
=
\mathcal K_{201}(-D_2,D_1-D_2)
\tag{5}
\]
satisfies
\[
p_2(V)\mid\mathcal K_2^\ast(D_1,D_2)
\tag{6}
\]
outside \(O_P(n)\) neighbors.

Each linear change in (3),(5) is invertible, so the transformed eliminant remains a nonzero polynomial whenever the corresponding A04 outer-triple branch is generic.

## 2. One polynomial absorbs all three genuine primes

Assume the outer triple is generic for all three anchor choices.  Define
\[
\boxed{
\mathcal G_{\mathbf U}(D_1,D_2)
=
\mathcal K_0(D_1,D_2)
\mathcal K_1^\ast(D_1,D_2)
\mathcal K_2^\ast(D_1,D_2).
}
\tag{7}
\]
This is a fixed nonzero integer polynomial of bounded degree and polynomial coefficient height in \(M\).

A04 gives degree at most \(36\) in each variable for each second eliminant; after the fixed linear substitutions, a harmless bound is
\[
\deg \mathcal G_{\mathbf U}=O_P(1)
\]
(for example total degree at most \(216\) suffices).

For every common neighbor surviving the three \(O(n)\) zero-tag deletions,
\[
\boxed{
p_0(V)p_1(V)p_2(V)
\mid
\mathcal G_{\mathbf U}(D_1(V),D_2(V)).
}
\tag{8}
\]

By the A01 prime-triple theorem, all but \(n^{1+o(1)}\) common neighbors have the three primes pairwise distinct.  On that branch,
\[
p_0p_1p_2=M^{3-o(1)}.
\tag{9}
\]

Moreover the right side of (8) is nonzero.

## 3. Fixed exact \((D_1,D_2)\) has subpower many prime triples

Fix one attained exact pair
\[
(D_1,D_2).
\]
The nonzero integer
\[
\mathcal G_{\mathbf U}(D_1,D_2)
\]
has size \(M^{O_P(1)}\), because the physical roots have height \(M\), the resultant differences have polynomial height, and \(\mathcal G_{\mathbf U}\) has fixed degree and polynomial-height coefficients.

Every assigned first prime is \(M^{1-o(1)}\).  Therefore this one fixed nonzero integer has only \(O_P(1)\) (or, harmlessly, \(M^{o(1)}\)) prime divisors in the first-prime range.

Consequently the number of ordered pairwise-distinct first-prime triples satisfying (8) at one fixed exact \((D_1,D_2)\) is
\[
\boxed{M^{o(1)}.}
\tag{10}
\]

## 4. Fixed exact \((D_1,D_2)\) has subpower physical fibre

The preceding A01 rich-fan theorem proves that a fixed ordered triple
\[
(p_0,p_1,p_2)
\]
of pairwise distinct first primes has only
\[
M^{o(1)}
\]
physical common-neighbor lifts \(V\).

Combine this with (10):
\[
\boxed{
\#\{V:
(D_{01}(V),D_{02}(V))=(D_1,D_2)
\}
=
M^{o(1)}
}
\tag{11}
\]
on the generic, nonzero-eliminant, pairwise-distinct-prime branch.

This conclusion does not require a direct Bézout classification of the two resultant-difference curves.

## 5. Every generic rich triple fan has maximal two-resultant support

A rich triple fan has
\[
n^{2-o(1)}
\]
common neighbors.

Delete:

- the \(n^{1+o(1)}\) repeated-prime neighbors;
- the three \(O_P(n)\) zero-eliminant branches.

A family of
\[
n^{2-o(1)}
\]
neighbors remains.  By (11), each exact resultant-difference pair supports only subpower many of them.

Hence
\[
\boxed{
\#\{
(D_{01}(V),D_{02}(V)):
V\in\mathcal N(U_0,U_1,U_2)
\}
=
n^{2-o(1)}.
}
\tag{12}
\]

This is the maximal possible exponent, since the fan itself has only \(n^{2+o(1)}\) vertices.

Thus the genuine high branch forces a two-dimensional achieved-resultant image on every fully generic rich triple fan.

## 6. Degenerate outer-triple alternative

For one anchor, A04's theorem has an explicit alternative: the pullback of the second eliminant can vanish identically, forcing the six outer roots onto a proper bounded-degree algebraic degeneracy locus.

The same applies to each of the three anchor choices.

Therefore the global conclusion is the dichotomy:

1. **generic rich triple:** (8)--(12) hold, giving maximal two-resultant support and a product of three real first primes dividing one fixed polynomial value;
2. **degenerate rich triple:** the outer six roots lie on the union of three proper bounded-degree algebraic degeneracy loci.

If a positive fraction of the \(n^{6-o(1)}\) rich outer triples is degenerate, the successor is no longer a diffuse signed problem: it is a fixed algebraic six-root carrier to be classified/paid.

## 7. Impact on the A01 residual

On the generic branch, the same common inner pair simultaneously carries:

- an almost-injective ordered triple of genuine first primes;
- an almost-injective exact pair of achieved resultant differences;
- the divisibility
  \[
  p_0p_1p_2\mid\mathcal G_{\mathbf U}(D_{01},D_{02}).
  \]

This is a much stronger cross-prime coordinate than any one-prime score-row marker.

A viable next estimate can now work on the actual two-dimensional resultant image rather than trying to improve the already-sharp one-prime difference coloring.
