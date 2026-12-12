# Genuine transitive \(2\)-axis CRT cycles at critical low-fold size

**Conditional supplier; not an unrestricted moment bound.** Let \(M=n^{2+o(1)}\), \(f\in\mathbb Z[X]\) be a fixed cubic, \(X\subset[-M,M]\cap\mathbb Z\) have size \(n\), and \(S=f(X)\) have \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Write \(L=n^{o(1)}\) for changing factors. We use the [all-grid raw and score bounds](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md), not a random CRT model. Pass to a same-sign tail of size \(\gg n\) on which \(f\) is injective and the fixed-score divisor bound for \(f(x)+f(y)\) has no exceptional central level. Kernels below are still those of the original \(X\).

Fix \(0<\alpha<\beta\) with \(\kappa=\alpha+\beta\le1\). Use any coprime moduli \(A\asymp n^\alpha,\ B\asymp n^\beta\) and write \(D=AB\). One option is \(A=p^2,\ B=q^2\) at distinct primes. For every such pair trim a genuine subalphabet of size \(\ge n/L\), with at most \(Ln/D\) actual roots in a CRT residue cell. When \(\kappa=1\) one can instead retain a simple graph (one true root per cell). Then:

* There are \(\ge n^{6-3\kappa}/L\) ordered, genuine equal-score path pairs whose eight roots are all distinct. The two paths form one alternating eight-edge closed walk, and the specified raw \(A\)-matching and raw \(B\)-matching of the two shores compose to a single 4-cycle. The four \(B\)-column labels are all distinct; the two interior \(A\)-row labels may coincide.
* For \(\kappa<1\) there are also \(\ge n^{6-3\kappa}/L\) pairs of genuine rectangles with the same **nonzero** alternating integer score, and with eight different actual roots across the two rectangles. This is the other matching topology (two 2-cycles).

At \(\kappa=1\) the rectangle statement holds for almost all pairs in the prime banks. For the path supplier, across the coprime ordinary-modulus banks there are \(\ge n^{6-2\kappa}/L\) different ordered original octets; for prime-square banks the corresponding count is \(\ge n^{6-(5/2)\kappa}/L\). Both can be genuinely super-fifth in shallow banks. They do not guarantee that either topology carries a large share of the full near-sixth moment, or give a source-only secant-parameter menu.

## 1. Real sparse graphs and exact score kernel

Use raw residues modulo \(A\) for rows and modulo \(B\) for columns. The all-grid bound gives squared ordinary row occupancies \(\ll L n^2/A\) and squared column occupancies \(\ll L n^2/B\). Trim degrees above sufficiently large subpower multiples of \(n/A,n/B\), losing \(o(n)\) roots. The all-grid bound on raw gaps divisible by \(D\) gives total ordered distinct same-cell pairs \(\ll Ln^2/D\). A further trimming step keeps cell multiplicities \(\le \mu:=Ln/D\), with a sufficiently large subpower \(L\) and \(E\ge n/L\) genuine retained edges. If \(\kappa=1\), Cauchy alternatively allows keeping one actual root in each occupied cell with \(E\ge n/L\). Graph entries represent bundles of original roots, not substitute residues; each traversal independently chooses a real edge from the bundle.

Let \(Z=4S-4S\). Its full score range is \(O_f(M^3)\). Every translate of a residue class modulo \(D\) contains at most \(L n^{2-\kappa}\) elements of \(Z\), directly by the translated all-grid estimate with \(K\asymp\max(1,M/D)\). The same applies to path and rectangle score inventories lying in smaller signed folds. No exceptional-prime projection is needed here.

## 2. Two paths with the transitive matching

Consider genuine walks
\[
 r \ \xrightarrow{u}\ s\ \xrightarrow{v}\ r',
\]
each of four edges, with three distinct row positions \(r,s,r'\) and two distinct columns \(u,v\). Give the path the actual alternating score
\[
 d=f(x_{r,u})-f(x_{s,u})+f(x_{s,v})-f(x_{r',v}).
\]
For fixed ordered endpoints \(r,r'\), this is \(f(r)-f(r')\pmod A\) and \(0\pmod B\). Thus at most \(Ln^{2-\kappa}\) true scores occur per endpoint pair.

For the nonnegative multiplicity matrix \(C\), the count of unrestricted length-four walks is
\[
 {\bf1}^{\mathsf T}(CC^{\mathsf T})^2{\bf1}\ \ge\ E^4/(A B^2).
\]
This follows by Cauchy on the row endpoint degrees and again on column degrees. A repeated row position costs at most \(O(A^2 B^2\mu^4)\); repeated columns cost \(O(A^3B\mu^4)\). Both are power-smaller than \(n^{4-\alpha-2\beta}/L\). Hence there are at least \(n^{4-\alpha-2\beta}/L\) genuine paths. Cauchy over the at most \(A^2L n^{2-\kappa}\) endpoint-and-score bins gives \(\ge n^{6-3\kappa}/L\) ordered equal-score pairs.

To remove paths sharing a column, fix the actual first path and one of its columns used somewhere in the second. Choose the second middle row (at most \(A\) choices). Choose its two actual edges at the shared column in at most \(\mu^2\) ways. The other two unknown roots have a prescribed difference of actual scores, with at most \(L\) choices by the ordinary nonzero cubic difference divisor bound. A zero right side forces equal roots by injectivity and hence is impossible between distinct rows. There are at most \(A^3B^2\mu^4\) first paths altogether, so pairs sharing any column cost \(\ll L n^{6-2\alpha-4\beta}\), power-small by \(\beta-\alpha\). The surviving paths use four different columns with two different roots per column; all eight roots are distinct.

Follow one path and reverse the other. The four prescribed row matches and four column matches alternate around this very eight-edge walk. As bijections across its signed shores, their composition is one 4-cycle, even if the two middle row *labels* happen to agree. We have not proved that all four row labels can be made distinct; the straightforward shared-middle-row count costs \(L n^{6-3\kappa}\), not a power saving.

There are \(\gg n^\kappa\) coprime pairs of ordinary positive moduli in fixed-size dyads (the usual two-variable coprimality count by Möbius inversion applies also to these differently scaled dyads), or \(\gg n^{\kappa/2}/(\log n)^2\) pairs of prime squares. A fixed ordered tuple of eight distinct actual roots, together with the specified cycle order (only constantly many orders are possible), can occur for divisor-many moduli on either axis: every chosen modulus divides a prescribed nonzero actual raw difference. Summing and paying this multiplicity gives the two distinct-octet bounds above.

## 3. Two genuine rectangles, and the raw carry

The same graph gives \(\ge n^{4-2\kappa}/L\) actual nondegenerate ordered 4-cycles: \(\operatorname{tr}((CC^{\mathsf T})^2)\ge E^4/(A^2B^2)\) and the two repeated-vertex contributions are \(O((AB^2+A^2B)\mu^4)\). Their actual alternating scores all belong to \(Z\cap D\mathbb Z\). The global true zero-score ordered quartet count is \(\ll Ln^2\) by the binary sum divisor bound on the chosen tail. If \(\kappa<1\), zero-score rectangles are therefore power-small at each bank pair. At \(\kappa=1\), each proper zero-score quartet can enter the dyadic prime-square bank at only \(O(1)\) choices of prime for each axis (a genuine nonzero raw difference must be divisible by the prime), so they are power-small for almost all bank pairs. Cauchy over the at most \(L n^{2-\kappa}\) actual scores yields \(\ge n^{6-3\kappa}/L\) equal nonzero-score rectangle pairs. For a fixed score and a specified shared root, first choose its neighbour in the smaller degree direction, at most \(L n^{1-\beta}\) choices, then recover the remaining pair by the nonzero cubic difference divisor bound. This removes all shared-root pairs at cost \(\ll L n^{5-2\kappa-\beta}\), power-small.

The raw alternating sum of a rectangle is \(DJ\) for a genuine integer carry \(J\). Write it as the difference of two nonzero \(B\)-raw gaps. For each fixed \(J\), Cauchy bounds the number of such rectangles by
\[
 \sum_h m_{Bh}\,m_{B(h-AJ)}\ \ll L n^{2-\beta},
\]
where \(m_{Bh}\) omits the zero gap, with out-of-range indices extended by zero. This is the all-grid squared-gap bound. Thus a list of \(J_0\) fixed carry values, not adapted to each rectangle, retains at most \(LJ_0 n^{2-\beta}\) rectangles; typically \(|J|>n^{2-2\kappa+\beta-\eta}\) for any sufficiently small fixed \(\eta>0\).

For \(J=0\) and nonzero true \(d\) there is a stronger pointwise bound \(L\). Write the ordered corners as \(x,x+h,x+k,x+h+k\) with nonzero \(h=Au,\ k=Bv\). If \(a,b\) are the leading cubic and quadratic coefficients,
\[
 d/D=uv[3a(2x+h+k)+2b].
\]
The nonzero \(d/D\) gives only divisor-many signed \(u,v\); then it fixes \(x\) uniquely. For \(J\ne0\) the added quadratic in a genuine anchor prevents this simple divisor-only receiver (this carry identity was also pointed out by the analytic branch). Neither a zero-carry test nor an assumed small menu for arbitrary carries pays the compelled stock.

This checkpoint is an exact mathematical argument. No experimental verification or scalar target closure is claimed.
