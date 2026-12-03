# Two true-row erasures from a first native gap moment and the fixed-E7 sum

**Proved local decoder on the same true four-place source.** The original fixed-E7 circuits can be equipped with just four additional first moments, one signed raw-gap sum **modulo its own native prime** for each column. Given the other actual rows in such a signed circuit and the signs of two missing rows, all eight missing endpoints of each row have at most \(4^4\) joint possibilities under the original raw mask. This uses the elliptic sum, not two ordinary moments per column. It is independent of slopes' rational height and does not require \(\prod p_i>2M^2\). The additional key costs \(n^4\) on top of the old \(n^{16}\), so this constant-size decoder does **not** meet the entropy budget for an upper on the original participating population.

## The actual finite-field map

Work at a designated good inert \(p>7\) for one column, with the same shared nonzero scale \(C\bmod p\) for all its true records. Give each column the fixed orientation in which its cubic score is marked: if the old application signs that score, exchange the two actual endpoints in that column. For a retained oriented chord put \(h=x-y\), \(s=x+y\). From \(x^3-y^3\equiv7C^3\pmod p\) one has the actual normalized point
\[
 V=(84 C/h,\,252s/h)\in E_7(\mathbf F_p),\qquad
 E_7:\ Y^2=X^3-432\cdot7^2 .
\]
Here \(p\nmid h\), \(V\ne O\), and \(h=84C/X(V)\) and \(s=Y(V)h/252\) give its original ordered roots modulo \(p\). The original one-root-per-raw-residue mask, only needed within each fixed slot at that slot's native \(p\), recovers the true integer roots from these residues. No such inverse is being asserted at a nonnative prime.

Let the two missing original points be \(V,V'\), with fixed signs \(\varepsilon,\varepsilon'\in\{\pm1\}\), and suppose that the other exposed rows give the signed sum \(T=\varepsilon V+\varepsilon' V'\) and signed gap sum \(H=\varepsilon h+\varepsilon'h'\) in this one native reduction. Set \(P=\varepsilon V,\ Q=\varepsilon' V'=T-P\). Negating a point keeps its \(X\)-coordinate, so they solve
\[
 \boxed{\quad \varepsilon/X(P)+\varepsilon'/X(T-P)=H/(84C).\quad}
\]
The two poles of \(1/X\) on the geometric curve are simple, at \(\mathcal Z=\{(0,\sqrt{-432\cdot7^2}),(0,-\sqrt{-432\cdot7^2})\}\); \(X\) is a uniformizer at either because \(Y\ne0\). These two points are opposite nonzero 3-torsion points, as follows either from their horizontal flex tangents or from the plane cubic group law. Consequently the pole sets of the two terms are \(\mathcal Z\) and \(T+\mathcal Z\). If \(T\ne O\) they cannot be equal: a translation fixing the set would either fix a point (identity translation), or interchange the two points and have both order 2 and order dividing 3. At least one noncancelling pole remains. The rational map is therefore nonconstant with pole degree at most four; any fixed finite value has at most four geometric preimages.

For \(T=O\), the map becomes \((\varepsilon+\varepsilon')/X(P)\), still nonconstant if \(\varepsilon=\varepsilon'\). In the opposite-sign case the equation \(T=O\) already forces \(V=V'\) at this column's native prime. The shared scale and raw mask then give the same actual ordered chord, impossible for the distinguished private pair of records. In all allowable cases there are at most four \(P\), with \(Q\) then unique, and hence at most four pairs of original ordered chords. Apply this to the four columns of the **same** two records, at their respective native places. Additional original exact-score, geometric or short-ordinary constraints can only reduce the count.

## Same-source extraction and exact expense

Keep the previously established \(n^{4-o(1)}\) genuinely rich cells on the one scale \(C\), and the mutually root/class-private pool of size at least \(n^\tau\) at each, with its optional one-root-per-raw-residue masks. In [the original circuit argument](support-projected-fixed-curve-four-place-private-common-denominator-circuits.md), replace the per-record vector by
\[
 \widetilde{\bf V}(R)=
 \left(\left(V_j(R)\bmod p_i\right)_{1\le i,j\le4},
       \left(h_j(R)\bmod p_j\right)_{1\le j\le4}\right)
 \in \prod_{i=1}^4 E_7(\mathbf F_{p_i})^4
       \times\prod_{j=1}^4(\mathbf F_{p_j},+).
\]
The four gap coordinates are literal integer differences of the same marked actual roots. They are neither new axes of the original hypothesis nor fresh congruences conditioned independently on the true population. The group size is \(O(n^{20})\); choosing a fixed \(k>21/\tau\) and comparing \(k\)-set sums gives the same packing of \(\gg n^\tau\) bounded-size disjoint signed circuits in every one of those cells. The signs are simultaneous across all twenty coordinates. All four characteristic-zero sums remain nonzero by private Kummer eigenspaces, with the same denominator-gcd conclusion as before. Two missing signed rows decode as in the first section, since the exposed complement fixes \(T,H\) for each native place.

The exponent cost is material. In a pool of size \(Z\), a key of range \(n^{B+o(1)}\) only gives \(\gg Z^{2k}/n^{B+o(1)}\) ordered collisions by Cauchy. An \(r\)-erasure constant upper would give \(O_k(Z^{2k-r})\) (once identical sets are harmless), so this comparison needs \(r\log_n Z>B\) for a contradiction. Here \(r=2,B=20\) on the full four-place key, far outside that inequality. Appending arbitrary higher power sums can force further finite erasures, but their growing cost does not solve this missing budget. No bound on the outer sum over true partial contours has been obtained.

The [one-column growing obstruction](support-fixed-e7-two-erasure-one-column-barrier.md) contains many pairs with the same old sum \(T\), but it deliberately does not prescribe this first native gap sum. The [regression](../experiments/check_support_fixed_e7_native_first_gap_two_erasure.py) exhausts the local group/first-gap decoding, signs and identity cases at eight good inert primes (including examples attaining four), and checks that three truly different pairs from the growing-obstruction fixture share the old vector but have three different new gap residues \(0,10,16\) at their native prime \(23\). These checks are not a source of four-column contours; those still depend on the proved conditional supply.
