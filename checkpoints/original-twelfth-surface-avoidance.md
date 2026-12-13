# Supplied surfaces at critical height: the twelfth threshold

**Proved avoidance on the original physical words.** As in the
[quadric-colour transfer](original-quadric-anchor-colours.md), let \(f\)
be a fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z,\ n=|A|\),
\(M\le n^{2+o(1)}\). For any fixed signs on four slots let
\(H(X)=\sum_{i=1}^4\epsilon_i f(X_i)\), \(r_H\) its true representation
counts and \(T=\sum r_H^2=T_8(A)\). For each fixed
\(\delta>1/12\) there is a \(c>0\) depending on \(f,\delta\) such
that, if \(T\ge n^{5+\delta}\), then
\[
       \sum_H r_H\,\#\{X\in A^4:H(X)=H,\ P_H(X)=0\}
                                  \ \ll\ T n^{-c}                    \tag{1}
\]
for **any** choice of a polynomial \(P_H\) of degree at most \(n^c\)
for each actual score \(H\), not identically zero on the score
hypersurface. In particular arbitrary nonzero polynomials in any
three slots qualify. There is no coefficient-height restriction on
the input cuts. This improves the earlier \(1/9\) avoidance
threshold. It is not an unconditional bound on \(T\), and the
statement does not force the existence of any such cut.

## 1. The transfer and the mixed heads

Here and below \(L=n^{o(1)}\) absorbs divisor losses. If no sufficiently
small \(c\) works, the sequence argument of the quadric transfer
gives \(n\to\infty\), degree \(n^{o(1)}\) and retained mass \(T/L\).
Over the common original dyad \(R\asymp r_H\), the
[high ninth transfer](original-high-ninth-surface-strata.md) and
[quartic collapse](original-ninth-quartic-collapse.md) already
show that a substantial stock survives on genuine class-three
irreducible surfaces, with at least one connected ninth head.
This applies also to the given nonredundant four-slot cuts: after
eliminating the fourth variable by the monic cubic, the resultant
is nonzero by irreducibility, has degree \(O(\deg P_H+1)\), and
contains the projected stock. Likewise the resultant argument
allows any three chosen coordinates. Throughout, signs are absorbed
by the odd depressed integral cubic \(g(x)=x^3+\kappa x\).

Use \(v_i\) for the fixed order on the Fermat head section at infinity,
\(b_i\) for the Stein base degree and \(d_i\) for the geometric
generic fibre degree. At class three \(b_i d_i=3(3-v_i)\),
\(\sum v_i\le3\); thus the types are a connected ninth or triple
plane at order zero, a connected sextic or double plane at order one,
and a single plane at order two. The mixed cases are exhausted by:

* [A triple plane at any head, or exactly one connected ninth](original-cubic-triple-plane-or-one-connected-ninth.md).
* [Exactly two connected ninths](original-cubic-exactly-two-connected-ninths.md):
  the other two orders are \(1,1\) or \(2,1\) up to interchange.
* [Exactly three connected ninths](../notes/support-astra63-d3-mixed-three-connected-ninths.md):
  its order-two argument and the order-one graph, completion and
  gauge cases cover the remaining low head. It also treats the
  overlapping order-two case with two connected ninths.

These arguments use the true degree-nine, six or three curve selected
on a genuine ternary score, not an arbitrary polynomial through a few
representatives. Selection may be repeated on substantial subfamilies;
the original \(T,R\) do not change.

## 2. Four connected ninths

Here is the gluing rule needed to combine the cubic-colour proofs.
On a pair of heads put a ruler edge if the binary cubic on the
complementary two variables is nonzero modulo the pure Fermat sum.
This means a nonzero repeated mixed monomial or a nonzero difference
of pure cubic coefficients. Only these **top** rulers are needed for
the graph classification. No lower coefficient is assumed unchanged
unless its specialized drift is indeed zero.

At each head the ternary top gives an unchanged projective colour
modulo its score. The
[palette and four-edge calculation](original-connected-ninth-fibre-cubic-colours.md#1-genuine-stock-and-palette-bookkeeping)
gives at most \(LJ\) colours at each head on a substantial substock,
\(J=n^\eta(1+M^{1/9}n^6/(TR))\) for sufficiently small \(\eta>0\).
Each physical ruler identifies the relative scales on its two
heads, even if all four restrictions originally used different
normalizations. On a connected component of \(k\) heads the joint
list thus uses at most \(LJ^k\) candidates. Use one spanning tree
and ignore incompatible guesses. If linear or constant terms are
compared on two heads, kill a pure cube of a common surviving
variable at both. This lower-coefficient convention is possible
whether or not there is a direct ruler between those heads.

For clarity, suppose heads \(i,\ell\) belong to the **same**
component, with complementary slots \(j,k\), and that the two
rows \(A_i,A_\ell\) of mixed cubic coefficients multiplying
\(x_i,x_\ell\) by \(x_j^2,x_jx_k,x_k^2\) have rank two. Even
if there is no *direct* ruler between \(i,\ell\), their gluable
component list of size \(P\le LJ^4\) gives those rows on one
scale: each is visible in the opposite top. Choose a two-column
minor that is nonzero. At helper \(\ell\) the two corresponding
quadratic entries read \(b+A_\ell x_\ell\). Their determinant
against \(A_\ell\) is constant per level. The list rule with
one nonzero affine drift there retains at most \(LP^2J\le LJ^9\)
classes, including the guesses. Back at \(i\) the determinant
of \(b+A_i x_i\) against \(A_\ell\) now recovers \(x_i\) uniquely,
contradicting the genuine anchor multiplicity. This also justifies
all linked-minor uses on a three-head component.

Now split by component sizes:

* **4.** The preceding argument pays every rank-two disjoint
  block. If none occurs use
  [the dependent mixed tensor proof, §§1–5](../notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md)
  including the [dense shapes](original-connected-ninth-fibre-cubic-colours.md#3-dense-rank-degeneration-of-the-top-cubic).
* **3+1.** The same linked-minor argument is available inside
  the triple. Use [the isolated top ruler, §6](../notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md#6-an-isolated-top-ruler-and-three-linked-leaf-heads)
  for the other independent shapes, and the previous dependent proof
  when applicable. In this case the leaf pure weights agree and no
  two leaves have a repeated mixed cubic, by isolation.
* **2+2.** [Two binary rulers](original-disconnected-binary-cubic-rulers.md),
  including the nonzero square-free triple drifts.
* **2+1+1 or 1+1+1+1.** [Isolated heads](original-isolated-cubic-ruler-heads.md).
  The no-ruler case has all four square-free cubic coefficients
  nonzero since each complementary top still has degree three.
  With the pure gauge removed, any diagonal lower ruler is directly
  visible on its complementary heads. If none survives, the
  [multi-affine coefficient lines](original-multiaffine-ninth-fibre-line-lift.md)
  handle arbitrary lower terms; no positivity assumption on a
  reciprocal is necessary.

All multiplicative-endpoint payments here have an alternative
[direct elementary proof](original-rational-potential-walk.md)
which needs no analytic hypercontractivity theorem. In particular,
it does not require the scale at different physical levels to be
distinct. For the largest list of shapes \(LJ^{11}\), if
\(T=n^{5+\delta_T}, R=n^{1+\delta_T+w}\) then \(w\ge-o(1)\).
Before the arbitrarily small palette loss the exponent margin
against the four-edge lower is at least
\(25\delta_T-17/9+13w\) in the growing-\(J\) case, and
\(5/9+3\delta_T+2w\) otherwise. Both are positive uniformly
at the threshold; the linear-term comparisons are given in the
palette proofs. The preceding exhaustion contradicts substantial
stock. This proves (1).

## 3. Exact consequence and limit

[Three auxiliary readings](original-surface-threshold-to-auxiliary-three-readings.md)
now apply unconditionally **under the same height and excess
hypotheses**: on typical old primes \(p\asymp n^\beta\),
\(0<\beta<1+\delta\), and sufficiently small independent auxiliary
primes \(q\asymp Q=n^\gamma\), an arbitrary list of \(J_0\) triples
per actual positive source captures at most
\[
                 L(T/p)\big(Q^{-\eta'/3}+J_0 q^{-3+\eta'}\big),
                      \qquad 0<\eta'\le3/4 .
\]
The bound includes the cost of the undefined readings. The Jacobian
gives 24 isolated **field** targets at \(q\) per triple off the bad
locus. It is the cap on genuine physical lifts which prices those
targets, not a claim of 24 integer targets. There is **no** new
congruence mark at \(q\), and the result does not replace the
old balanced-prime two-reading problem by presuming three known
readings. In particular the \(n^5\) scalar assertion remains open.

[Finite checks](../experiments/original_twelfth_surface.py) cover
the order and ruler bookkeeping, palette inequalities, actual
determinant recovery and cross-cancellation in the rational walk.
The genuine fifth-scale ledger and three-reading witness are also
rerun. These computations are not proofs of surface avoidance.
