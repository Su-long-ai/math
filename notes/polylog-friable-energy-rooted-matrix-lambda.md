# Rooted deep-read matrix moments with adaptive physical weights

2026-12-15 UTC · **Proved receiver allowing one entire
late-root axis. No lower on its required common band.**

Use the [quadratic axial stencil](polylog-friable-energy-deep-native-stencils.md)
on an actual early \(a,u,C,d_0\) chart, \(u=T^{1-o(1)}\).
Write \(h=a-c,\ k=a-b\), \(x_i=2k-i u C\) for
\(i=1,2,3\), and \(P(k)=\prod_i x_i\).
The deep read, including its short fixed multiplier
up to a unit constant, is \(c_k h\) with
\(c_k=8 C^2 k/P(k)\). The actual graph edge \((k,h)\)
encodes \((a,b,c,d)\). Fix the location/sign and dyadic
size \(J_0\) of the smallest \(|x_i|\), so \(k\) is
in one of \(O(1)\) true intervals of length \(O(J_0)\).
We have \(|P(k)|\gg J_0(uC)^2\),
\((x_i,x_j)\ll C\), and
\((k,P(k))=T^{o(1)}\) from the literal private \(u\).
All large choices of native precision below are
legitimate **fixed** depths once the moment order is fixed.

## 1. Full arbitrary masks on \(k\) and one late root

Let the actual graph have \(K\) row and \(H_0\) column
labels, row degree at most \(S\) and column degree at
most \(D\). After sorting by their original degree
dyads, one retained edge chart has raw inventory
\(R\) with \(KS,H_0D\ll R T^{o(1)}\); no assumption
of equal degrees in the induced chart is needed.
Fixed edge coefficients \(a_{kh}\), real or complex,
have absolute value at most one. For every \(\beta\)
let \(w_k(\beta)\) and \(z_h(\beta)\) be arbitrary,
independently chosen functions of modulus at most one.
Write
\[
  M_\beta(k,h)=a_{kh}e_M(\beta c_k h),\qquad
  S_\beta=\sum_{k,h}w_k(\beta)z_h(\beta)M_\beta(k,h).
\]
Take \(M=u^s\) large enough for the following actual
rational moment to have no wrap.

For fixed \(\ell,r\ge1\), bound \(|S_\beta|\) by
\(\sqrt{K H_0}\|M_\beta\|_{\rm op}\), and use
\(\|M_\beta\|_{\rm op}^{2\ell}\le
\operatorname{Tr}[(M_\beta^*M_\beta)^\ell]\).
The \(r\)-th power of trace expands into \(r\)
ordered alternating closed walks, each written
\[
 h_{i,0},k_{i,1},h_{i,1},\ldots,k_{i,\ell},h_{i,0}.
\]
There are \(J=r\ell\) occurrences of \(k\).
For each actual distinct \(k\) the signed total next
versus preceding column differences form
\(d_k\), with \(|d_k|\ll_J T^{1+o(1)}\).
Average over the complete actual \(\beta\bmod M\).
With \(M>T^{3J+3+o(1)}\), clearing denominators shows
that contributing walks have the exact relation
\(\sum_k c_k d_k=0\). When \(d_k\ne0\) the reduced
denominator \(B_k\) of this summand has
\[
                    B_k\gg J_0 T^{1-o(1)},                     \tag{1}
\]
because dividing out the numerator costs at most
\(|d_k|T^{o(1)}\). The numerator height is not
confused with a modular address.

Encode the ordered walks by paying \(H_0\) choices
for each starting column. The generic step has at
most \(D\) next rows and \(S\) next columns. Repeated
\(k\)-labels are chosen from the earlier actual labels
(cost \(O_J(1)\) rather than \(D\)). A singleton with
\(d_k=0\) has exactly unchanged adjacent \(h\)'s (saving
\(S\)). Every other singleton \(k\) has a large
inherited common divisor in one of the two orders:
at every prime depth of \(B_k\), some other distinct
nonzero summand has denominator valuation at least
that depth (otherwise it cannot cancel in the exact
zero sum). Hence the product of the gcds of \(B_k\)
with the lcms of earlier and later **actual full**
\(P(k')\)'s is at least \(B_k\).
Reversing all walks and their labeled block order is
an involution; in one orientation at least half of
the nonzero singletons inherit
\(G\ge\sqrt{B_k}\ge J_0 T^{-o(1)}\) from already
revealed labels.

For each such cheap \(k\), enumerate the actual
divisor \(G\) of the old lcm and distribute it over
the three real \(x_i\)'s. Since their pairwise gcds are
subpower, this imposes one progression for \(k\)
of modulus at least \(G/T^{o(1)}\). The true chart
interval length is \(O(J_0)\), so only subpower
many \(k\)'s remain. No value of the not-yet-known
\(d_k\) is used to decode it. Choice of direction,
slot types and endpoints is a bounded encoding for
fixed \(J\); ignoring the closure of each walk only
enlarges the count.

Let \(R_{\rm rep}\) count occurrences after the first
of each repeated label, \(Z\) the zero singletons,
and \(U\) the nonzero singletons.
Then \(2R_{\rm rep}+Z+U\ge J\).
The product of savings is at least
\(D^{R_{\rm rep}+U/2}S^Z\ge\min(\sqrt D,S)^J\).
Thus the trace-moment bound and operator norm give
\[
       \|S_\beta\|_{2\ell r}
       \ll T^{o(1)}\sqrt{K H_0 S D}\,
                  H_0^{1/(2\ell)}\max(D^{-1/4},S^{-1/2}).       \tag{2}
\]
No low-rank expansion or bounded variation of either
physical-axis mask is assumed. The same bound allows
the late root \(d\) instead of \(c\): reindex a column
by \(l=k+h\), and absorb the known \(c_k k\) phase
into the arbitrary early \(k\) weight.

If \(R\ge T^{5/12-\epsilon}\) on a true rooted chart,
each endpoint stock has size at most \(T^{1/3+o(1)}\),
so \(S,D\ge T^{1/12-\epsilon-o(1)}\).
Choosing fixed \(\ell,r\) sufficiently large yields a
fixed power smaller than \(R\) even on an arbitrary
common polynomial-density \(\beta\) band, by Hölder.
This includes the density loss at that band before
choosing the needed larger native precision.
It does not promise such a band from original energy.

## 2. Two independent late-root masks leave an actual intersection problem

If the test instead contains independently adaptive
weights on **both** \(h\) and \(l=k+h\), as well as on
\(k\), Cauchy in \(k\) and expansion in two late
choices differ by a true \(\delta=h-h'\).
For fixed \(a,\delta\ne0\) the remaining graph on
\((h,l)\) contains exactly the edges for which both
\((h,l)\) and \((h-\delta,l-\delta)\) are actual
original edges. Its phase is
\(e_M(\beta\delta c_{l-h})\).
The row/column weights remain separated in
\(h,l\). In the corresponding trace walk a repeated
edge label \(k=l-h\) determines the next vertex
exactly; a cheap inherited nonzero singleton label
does so as well. Its coefficient is \(\pm\delta\),
not zero. The same inverse-denominator argument
therefore pays degree dyads with both genuine
parallel-intersection degrees polynomially large.
This is an actual second graph, not a second
independent putative residue sample from the first.
The case where one parallel-intersection degree is
small but both endpoint stocks are large remains.
Existing one-axis positivity does not supply a
dense nonmagnetic matching test on that graph.
