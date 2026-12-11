# A deterministic chart supplier on a critical-height Sidon alphabet

Here there is **no input row-cover hypothesis**: the cover is constructed from the defining formula of a classical extremal raw Sidon alphabet. This does not use Sidonicity as a sufficient hypothesis for a general alphabet.

Let \(p\) be an odd prime and \(x_j=2pj+(j^2\bmod p)\), \(1\le j<p\), using the residue in \([0,p-1]\). The raw alphabet \(A=\{x_j\}\) has \(n=p-1\) and height \(M\asymp p^2\). For any fixed integral cubic \(f\), including the nonpure case, and \(|w_j|\le1\), its actual scalar eighth moment satisfies
\[
 \int\left|\sum_{1\le j<p} w_j e(\theta f(x_j))\right|^8d\theta
      \ll_\epsilon p^{6-1/64+\epsilon}.
 \tag{1}
\]
The fifth-power endpoint is still open here by this argument. The construction, not the asserted scalar-moment estimate, comes from [Erdős and Turán, 1941, pp. 212–213](https://www.renyi.hu/~p_erdos/1941-01.pdf#page=1). They prove the raw unordered pair sums distinct: equality of two pair sums first forces the two sums of the indices equal, since the residue difference is smaller than \(2p\); reduction modulo \(p\) then gives equal sums of index squares, hence the same unordered pair. Thus the raw ordered additive energy is exactly \(2n^2-n\). It has no nontrivial three-term AP. In particular every \(W\)-term raw AP contains only \(O(1+\sqrt{W})\) of its points, since different positive pair differences on that AP are distinct. A cover of cost \(O(n)\) by power-long raw arithmetic rows cannot yield this conclusion.

## Unfold the quotient without a loss in total chart capacity

Put \(L_0=\lfloor\sqrt p\rfloor,\ H=\lfloor\sqrt{L_0}\rfloor\). Split the index range into consecutive blocks of length at most \(L_0\). On a block starting at \(j_0\), elementary Dirichlet approximation gives integers \(1\le q\le H\), \(a\) with \(|2j_0 q/p-a|\le1/H\). Subdivide the block into residues \(j=j_0+r+qt\), \(0\le r<q\), and group each such fiber into consecutive chunks of at most \(H\) values of \(t\). The number of chunks on that block is \(O(q+L_0/H)=O(L_0/H)\). Throughout a single chunk the integer
\[
 b(j)=\lfloor j^2/p\rfloor-a t
\]
takes only \(O(1)\) values. Indeed the noninteger expression \(j^2/p-at\) equals a constant depending on \(j_0,r\), plus \((2j_0q/p-a)t+(j-j_0)^2/p\). The first term's variation on the chunk is at most one; the last term ranges in an interval of length at most \(L_0^2/p\le1\). Deducting the integer \(at\) commutes with flooring. Assign each index to its actual value of \(b(j)\); those indices can have holes. On each resulting chart
\[
 x_j=(j_0+r+qt)^2+2p(j_0+r+qt)-p(at+b),
\]
one fixed true quadratic polynomial of the chunk coordinate, with nonzero leading coefficient \(q^2\). Reindexing \(t\) at the start of the chunk doesn't change this coefficient. Thus \(O(p/H)\) genuine degree-six *score* charts of length \(H\asymp p^{1/4}\) cover the entire alphabet with \(O(p)\) capacity. Apply [the original fourth-measure polynomial-chart bound (2)](original-arbitrary-pitch-raw-rows-scalar-fourth-test.md). Its savings factor is \((p/H^6+H^{-1}+H^{-2})^{1/16}\ll p^{-1/64}\), proving (1). This argument uses no probabilistic qualification on the shifts, primes or samples.

## A bounded-curvature quotient digit, not just this single encoding

The same linear-capacity supplier applies to raw sequences on \(1\le j\le N\) of the form
\[
 x_j=P(j)+\sum_{\nu=1}^m c_\nu\lfloor g_\nu(j)\rfloor
\]
when the assigned raw values are distinct integers (or the permitted sparse assignment is used), \(P\) is a polynomial of fixed degree \(d\ge2\), and on the interval the real functions satisfy \(|g_\nu''|\ll 1/N\). The integer coefficients \(c_\nu\), offsets, and first derivatives need not be bounded by a constant. With block length \(\asymp \sqrt N\), choose \(H\asymp N^{1/(2m+2)}\). Simultaneous Dirichlet approximation on each block gives \(q\le H^m\) and integer \(a_\nu\) with \(|qg_\nu'(j_0)-a_\nu|\ll1/H\). There are \(O(H^m+\sqrt N/H)=O(\sqrt N/H)\) residue/chunks per block. Taylor's real remainder is uniformly bounded; on each chunk every \(\lfloor g_\nu(j)\rfloor-a_\nu t\) therefore takes \(O(1)\) values. Group by the full \(m\)-tuple of actual integer remainders. No monotonicity or intersections of contiguous level intervals are assumed. One obtains \(O_m(N/H)\) genuine raw degree-\(d\) polynomials, hence true score degree \(3d\), at linear capacity. If \(N\asymp n\) and \(3d>2m+2\), the same theorem gives a fixed-power gain over \(n^6\), as long as the physical height is polynomial in \(n\). This is a sufficient real quotient structure, not a parametrization supplied by all Sidon sets.
