# Support — one-vertex inversion improves the actual native relative TT* upper to the isosceles scale

**Genuine relative norm upper on the good native chart, not a scalar lower.**
The [lifted point-line bound](support-native-relative-ttstar-lifted-point-line.md)
fixes both vertices of a live frame. Aggregating the reference target
as a genuine variable instead gives a split-norm isosceles configuration.
The two-sided physical relative-voltage fibre bounds each of its three
vertex lifts when the other two are fixed. At root-count normalization
with \(N\) vertices this improves the good relative fourth mass from
\(N^{-8/15}\) to \(N^{-2/3}\) without requiring another character or
an absolute-\(H\) tag. It does not reach the \(N^{-1}\) target.

## 1. Exact native inversion; the additive equation is unchanged

Fix one actual source \(q_0\), not its reference target \(d_0\).
Let \(P_x=(A_x,B_x)\) be the ordered potentials of any actual
source or target record, and write
\[
 D(P,Q)=(P_1-Q_1)(P_2-Q_2),\qquad
 I(P)=\left((P_1-A_{q_0})^{-1},(P_2-B_{q_0})^{-1}\right).
\]
The native product \(W(q,d)\) is exactly \(D(P_q,P_d)\).
On the part where both source coordinates of \(q\) differ from
those of \(q_0\), inversion is defined; both \(d,d_0\) are
automatically invertible because their original edges to
\(q_0\) are live. The exact identity
\[
 D(I(P_q),I(P_d))
     =\frac{W(q,d)}{W(q_0,q)W(q_0,d)}
\]
is merely a product of two ordinary reciprocal differences.
Consequently the one shared relative native multiplicative
condition is precisely
\[
                D(I(P_q),I(P_d))=D(I(P_q),I(P_{d_0})).       \tag{1}
\]
No condition on \(W(q_0,q)\) is added as an edge test:
this expression is a nonzero pair of potential differences
on the off-axis chart, not a new edge in the original relation.

If the two base points of the triangle are different, its base is
automatically nonisotropic. Indeed two different split-plane
points with zero norm difference share exactly one coordinate.
An apex equidistant from such points must have the same common
coordinate and would have both distances zero, contradicting the
original nonzero \(W\)'s. The case of identical ordered potentials
for \(d,d_0\) is separate below; no collapsed triangle is handed
to a nondegenerate estimate.

Keep the exact original additive condition
\[
    H(q,d)-H(q_0,d)=H(q,d_0)-H(q_0,d_0).                     \tag{2}
\]
This equality is already required by the shared additive voltage
average in the coherent fourth trace. There is no independent
choice of \(\xi\) or of one of its values at a vertex.

## 2. Three physical lifts over every ordered potential triangle

The good-potential source is as in the
[inert \(84\) fibre theorem](support-native-inert-all-potential-fibres-including-equality.md):
the native prime \(p>720\), \(p\equiv2\bmod3\); the finite
single-coordinate exceptions are deleted on both shores;
the actual fixed nonzero integer carry, lifted residue injection
and live ordered charts are retained. All cardinal and weighted
claims below refer to this genuine good portion, not a
hole-punched arbitrary signed kernel.

Fix a potential triple in (1). Let \(a,b,c\) be the sizes of its
actual classes for \(q,d_0,d\) respectively. Fixing \(q,d_0\)
leaves at most \(K=84\) actual \(d\)'s satisfying (2) in its one
good ordered potential fibre. Fixing \(q,d\) instead gives the
same result for \(d_0\), since it is the other value of the same
relative voltage. Finally, fixing \(d,d_0\) and using
\(H(d,q)=-H(q,d)\), the same equality solves for \(q\) with
the two known actual differing source records \(d,d_0\) in
the reversed test. This again has at most \(K\) lifts in its
good potential fibre. The source \(q\) is different from
\(q_0\) by its off-axis condition; the targets have different
potentials on this nondegenerate branch. Hence the real number
of lifts is at most
\[
                        K\min(ab,ac,bc).                    \tag{3}
\]
Keep the original per-record weights and let \(\beta_Q,\beta_D\)
be upper bounds for one actual source and target weight.
The mass of those lifts is at most
\(K\beta_Q\beta_D^2\min(ab,ac,bc)\).
This uses all three genuine completions; simply pushing positive
weights to potential vertices would multiply all three
multiplicities and lose the result.

## 3. Three-colour counting and the short characteristic check

For point sets in a field \(F\), the general-characteristic
part of [Murphy--Petridis--Pham--Rudnev--Stevens, Theorem 4,
arXiv:2003.00510v2](https://arxiv.org/pdf/2003.00510) bounds
nondegenerate ordered isosceles triangles by \(O(|S|^{7/3})\)
when \(|S|<\mathrm{char}(F)^{4/3}\).
To apply this to our split norm, extend \(\mathbb F_p\) to its
algebraic closure and use
\[
      (x,y)\ \longmapsto\
          \left((x+y)/2,(x-y)/(2\sqrt{-1})\right).
\]
Its squared norm is \(xy\); it preserves precisely the
equal-distance and nonisotropic-base conditions at issue.
The characteristic is unchanged. This step is valid also
when \(-1\) is nonsquare in the original prime field.

For three distinct-point palettes of sizes \(m_1,m_2,m_3\),
possibly overlapping as sets, take \(s=\min m_i\). Select in
each palette an independent uniform \(s\)-element subset.
Every admitted ordered colour-specific triangle is retained
with probability \(s^3/(m_1m_2m_3)\). Apply the one-set theorem
to the union of the three subsets (size at most \(3s\));
overlaps cannot increase its cardinality. If \(3s<p^{4/3}\),
the colour-specific count is therefore
\[
                         O(m_1m_2m_3\,s^{-2/3}).              \tag{4}
\]
In the main native \(p\asymp n^2\) use, the actual record
inventories \(N_Q,N_D\le n^{2+o(1)}\) easily ensure this range.
At substantially smaller primes the bound requires the
size hypothesis, or only apply to a balanced subsample
below that threshold as described next.

Process potential classes in dyads \(a,b,c\ge1\); changing
strict inequalities to plain dyadic cap bounds only affects
absolute constants. With actual source inventory \(N_Q\),
target inventory \(N_D\), and \(N_{\min}=\min(N_Q,N_D)\),
the three palettes are bounded by
\((N_Q/a,N_D/b,N_D/c)\). The expression in (4) is
nondecreasing in each palette count (when it is the
minimum, its exponent is \(1/3\); otherwise it is \(1\)).
Thus it may be evaluated at these upper bounds whenever
the characteristic range holds for the actual applications.
If \(z=\max(a,b,c)\) then their minimum is at least
\(N_{\min}/z\). Combining with (3), and using
\(\min(ab,ac,bc)/(abc)=1/z\), the contribution of one dyad
after fixing \(q_0\) is at most
\[
      O\big(K\beta_Q\beta_D^2 N_QN_D^2\,
                            N_{\min}^{-2/3}\,z^{-1/3}\big).   \tag{5}
\]
At a fixed dyadic maximum \(z=2^j\) there are only \(O((1+j)^2)\)
choices of the three exponents. The sum of the factors
\(2^{-j/3}(1+j)^2\) converges, so (5) sums at no logarithmic
cost for this bound. Multiplying by the actual \(b_{q_0}\)
and then summing the physical reference source gives
\[
 \boxed{\displaystyle
  \mathfrak R_{\rm good}^{\rm noniso}
   \ \ll\ K B_Q\,\beta_Q\beta_D^2\,N_QN_D^2N_{\min}^{-2/3},
   \qquad B_Q=\sum_{q_0}b_{q_0}.}                             \tag{6}
\]
Here no target frame vertex was normalized or independently
reshuffled; \(d_0\) was included as one of the original actual
weighted \(d\)-vertices. In particular for comparable uniform
normalized inventories \(N\) it is \(O(KN^{-2/3})\).

**Optional prime-field refinement.** When \(p\equiv1\bmod4\),
the split norm is equivalent to the usual square-sum form
already over \(\mathbb F_p\). In that case the prime-field portion
of the same Theorem 4 directly gives triangle density at most
\(O(1/p+p^{2/3}s^{-4/3}+p^{1/4}/s)\) for balanced
\(p\le s\le c p^{4/3}\) (with a sufficiently small absolute \(c\)
for the union bound). For larger palettes one may instead
randomly take \(s\asymp p^{4/3}\) on each side, giving
density \(O(1/p)\). For \(s<p\) use the earlier \(s^{-2/3}\).
In a dyadic bucket, if the *actual* smallest palette size is
\(s\), the product of its three physical inventory fractions
is at most \(\min(1,z s/N_{\min})\). Thus after extracting the
common factor \(K B_Q\beta_Q\beta_D^2N_QN_D^2\) the bucket
density is at most \(\min(1/z,s/N_{\min})\) times the stated
triangle density. Below \(p\) this is \(O(p^{1/3}/N_{\min})\);
above \(p\) the first term is at most \(1/(zp)\), and each
error is also \(O(p^{1/3}/N_{\min})\). Dyadic summation gives,
up to logarithms, \(1/p+p^{1/3}/N_{\min}\) in place of
\(N_{\min}^{-2/3}\). This refinement has **not** been directly
imported over the split form when \(-1\) is nonsquare in
\(\mathbb F_p\); the algebraic-closure argument only proves
the general portion (6). It does not authorize changing the
prime scale of a previously chosen actual supplier.

## 4. Remaining charts and physical check

If \(d,d_0\) have identical full ordered potentials, fixing
\(q_0,q,d\) bounds the physical \(d_0\)-lifts by \(K\)
via (2); the relative mass of this case is at most
\(K\beta_D B_Q^2 B_D\). If \(q\) has both ordered potentials
identical to \(q_0\), the reversed version of the same argument
prices its class away from fully coincident vertices.
If \(q\) shares just one coordinate with \(q_0\), the
inversion chart does not apply; use the cross-axis restrictions
and explicit costs in the [lifted incidence note](support-native-relative-ttstar-lifted-point-line.md),
not the generic count (6).
Likewise the finite single-coordinate bad potential slices
and actual repeated-root or carry-diagonal exceptions must be
paid on the original source if they were not already removed.
For pure cubes in the \(p\equiv11\bmod12\) bank the excluded
zero pair-potential is absent on nonzero raw roots, if that
bank really supplies the desired carrier.

The [physical regression](../experiments/check_support_relative_native_ttstar_lifted_incidence.js)
checks the inversion equivalence on 182531 actual live native
product comparisons at \(p=47\), retaining the physical cube
scores, H orientations, true conditional records and both
row/column root charts. Its modest field only tests the exact
identities; the large-characteristic fibre theorem and
incidence estimates are invoked analytically above.

The genuine common-target source-pair rarity and a compatible
signed lower remain missing; the target \(N^{-1}\) analytic
scale and the main scalar eighth are not claimed.
