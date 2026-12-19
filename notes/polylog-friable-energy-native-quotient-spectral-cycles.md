# A genuine native-quotient spectral cycle obstruction

**A necessary condition on a true near-extremal marked receiver.
Not an upper bound for the cycle count or for S01.** Unlike the
[product-weight mesh budget](polylog-friable-energy-thick-gap-mesh-and-factor-budget.md#2-a-log-factor-budget-for-true-smooth-meshes),
the factor argument below applies to a genuinely sparse edge law
rather than assuming a dense Cartesian submesh.

## 1. The actual sparse graph

Freeze the real squarefree old stock \(A(H)\subset[1,H]\) with
\(y\ll(\log H)^{3/2}\), let \(N=|A(H)|\), and let \(r(j)\) be its
ordered difference count. Suppose its true energy is \(H^{\beta+o(1)}\)
and a positive stock of \(H^{\beta-o(1)}\) strict words at that height
shares a **fixed actual** missing modulus \(q=H^{o(1)}\), with
\(\log q\to\infty\). Here \(\beta=.748\) is a convenient sample.
Each strict word consists of two distinct witnesses for the same
nonzero difference \(h\), and \(q\mid h\). Require their actual
maximum root to lie in \([H/2,H]\) at the chosen height.
This is a hypothesis on a real near-top height dyad, not a
replacement of a height-integrated input by an unsampled dyad.
One may retain a high missing-label restriction on \(h\) from
the outset, but it is not assumed on other differences.

Orient \(h>0\) and designate the pair ending at the true maximum
\(n+h\). Fix one actual residue \(n\equiv c\bmod q\), at cost at
most \(q\), and a dyad \(r(h)\asymp R=H^b\), at logarithmic cost.
The resulting graph has edge \((n,h)\) precisely when the true
witness was retained, with \(n,n+h\in A(H)\) and \(n+h\ge H/2\).
One edge was the image of at most \(O(R)\) actual words. Thus
its edge count \(M\) is at least \(H^{\beta-b-o(1)}\), and the
right vertex count \(K\) is at most \(H^{\beta-2b+o(1)}\).
There are at most \(N\le H^{1/3+o(1)}\) left vertices and
\(M\le N^2\), by injecting its edges into \((n,n+h)\).
Consequently \(\beta-2/3-o(1)\le b\le 1/3+o(1)\).

Peel vertices of degree below \(M/(4N)\) on the left and
\(M/(4K)\) on the right, with these thresholds fixed at their
original values. Each deletion is charged to its removed vertex,
so at least \(M/2\) edges remain. Denote the new minimum degrees
by \(D_n,D_h\). Then
\[
 D_n,D_h\ge H^{\beta-2/3-o(1)},\qquad
 D_nD_h\ge H^{\beta-1/3-o(1)},\qquad K\le H^{4/3-\beta+o(1)} .
\]
Under the uniform law on surviving edges, write \(w,\nu\) for the
two marginals. Both maximum atoms are \(\le H^{2/3-\beta+o(1)}\):
use left maximum degree \(\le N\), right maximum \(\ll R\),
and the lower edge count. All of these edges still have the
same actual \(q,H,c\); no new missing primes were supplied.

## 2. Squarefree log mass forces a centered spectrum

For the surviving graph put \(T_{n,h}={\bf1}_{n\sim h}/
\sqrt{d_n d_h}\), with the actual vertex degrees. Its leading
singular vectors are the square roots of the marginals and its
leading singular value is 1. Let \(\sigma\) be the norm after
removing this rank-one part (in a disconnected graph this may
equal 1). Let \(\vartheta=\sum_{p\in B}\log p\) on the actual
old palette \(B\).

In the integer quotient coordinates \((n-c)/q,h/q\), both spans
are at most \(O(H/q)\). Every old \(p\) is a unit to the missing
\(q\); divisibility of the true \(n+h\) by \(p\) is one matching
of residue classes of these two coordinates. The difference of
its probabilities under the edge law and the independent
marginals is at most \(\sigma\). Indeed apply the centered
operator to the paired residue indicators and use Cauchy over
residues; the sums of their squared centered norms on each
side are at most 1.

Under the product law the log-weighted sum of these matching
probabilities is at most
\[
 \log(CH/q)+\vartheta\max(\|w\|_\infty,\|\nu\|_\infty).
\]
Apply Cauchy over the actual \((p,\mathrm{residue})\) labels to
the two marginal collision sums. Each same-coordinate sum is
an expectation over two independent draws: a **nonzero** integer
difference pays at most the logarithm of its actual size,
and a zero difference pays \(\vartheta\) times its coincidence
probability. Under the true edge law the same weighted sum is
\({\mathbb E}\log(n+h)\ge\log(H/2)\), by squarefreeness. Hence
\[
                 \sigma\ \ge\ (\log q-O(1)-o(1))/\vartheta .
                                                                  \tag{1}
\]
In particular the retained \(\sigma\) is at least an inverse
power of \(\log H\).

## 3. A strict, genuinely lifted cycle excess

Let \(P=TT^*, Q=T^*T\) and \(Z=\operatorname{tr}P^k\) for even
\(k\ge20\), fixed or \(k=o(\log H/\log\log H)\). Then
\(Z\ge1+\sigma^{2k}\). It is the positive \(2k\)-edge closed-walk
weight starting on the \(n\)-side; each graph edge contributes
\(1/\sqrt{d_n d_h}\). We can enforce the following **simultaneously**
while retaining weight \(\ge1+\tfrac12\sigma^{2k}\) for large \(H\):
distinct vertices on each axis, distinct absolute successive
differences within each axis, and
\[
 k_i=n_{i+1}-n_i\ne0,\qquad q\mid k_i,\qquad
 r(k_i)>H^{\beta-2/3-\epsilon},
\]
for fixed \(0<\epsilon<\beta-2/3\). In addition the \(k\) old roots
\(n_i\) and the \(2k\) actual outputs \(n_i+h_i,n_{i+1}+h_i\)
are pairwise distinct. The \(h\)-axis differences are not claimed
thick; the two absolute-difference menus are not claimed
disjoint from each other.

**Thin legs.** For \(n\ne n'\), a common \(h\) injects into an
actual pair at difference \(n'-n\). Thus \(P_{nn'}\le
r(n'-n)/(D_nD_h)\). The part \(L_0\) on the specified thin
nonzero differences has
\[
 \|L_0\|_F^2\le (D_nD_h)^{-2}H^{\beta-2/3-\epsilon}
              \sum_{q\mid j,\ j\ne0}r(j)^2
              \le H^{-\epsilon+o(1)}.
\]
The diagonal has norm at most \(1/D_h\) in operator norm
and at most \(N^{1/k}/D_h\) in Schatten \(k\) norm.
Subtract both entrywise; the remaining symmetric nonnegative
matrix has even trace at least \(Z(1-O(kH^{-c}))\) for some
\(c>0\), by the Schatten triangle inequality. Its positive
expansion keeps exactly the actual choices of common \(h_i\)
on the allowed legs.

**Repeated axis vertices.** For \(D=P\) or \(Q\), at a specified
same-axis return at distance \(1\le a<k\) the positive cost
is \(\sum_v(D^a)_{vv}(D^{k-a})_{vv}\). Log-convexity of the
spectral moments at each coordinate between orders 1 and \(k\)
and then Hölder bound this by
\[
 \big(\max D_{vv}\big)^{k/(k-1)}
       (\dim D)^{1/(k-1)}Z^{1-1/(k-1)} .
\]
Here \(\max P_{nn}\le1/D_h,\ \max Q_{hh}\le1/D_n\).

**Repeated absolute differences on one axis.** Mask \(D\) by
\(|v-v'|=t>0\), obtaining \(D_t\). A mask has at most two
entries per row. The Perron conjugate is the actual two-step
transition with each entry at most \(1/D_h\) on the \(n\)
axis or \(1/D_n\) on the \(h\) axis. Thus weighted Schur gives
\(\|\sum_tD_t^2\|_{\rm op}\le2/D_{\rm opp}\), where
\(D_{\rm opp}\) is the opposite minimum degree: apply the
row bound to the positive Perron vector, then sum.
Two specified repeated labels cost
\(\sum_t\operatorname{tr}(D_tD^aD_tD^b)\), \(a+b=k-2\).
In the spectral basis the coefficient squared matrix
\(\sum_t|\langle e_i,D_t e_j\rangle|^2\) has both marginals
bounded by \(2/D_{\rm opp}\). Weighted Hölder gives the upper
bound
\[
 (2/D_{\rm opp})\operatorname{tr}D^{k-2}
 \le (2/D_{\rm opp})(\dim D)^{2/k}Z^{1-2/k}.
\]
When a power is zero use the corresponding one-sided
marginal directly.

**Repeated physical outputs.** On both axes together use the
symmetric block matrix \(G\) with off-diagonal blocks \(T,T^*\).
Its edge mask \(G_z\) for actual root \(z=n+h\) is a matching.
The one-edge Perron transition is at most \(1/D_{\min}\),
where \(D_{\min}=\min(D_n,D_h)\). Therefore
\(\|\sum_zG_z^2\|_{\rm op}\le1/D_{\min}\).
In the trace with two specified output edges of the same
value \(z\), the preceding spectral-marginal argument (with
absolute eigenvalues of \(G\)) bounds the cost by
\(D_{\min}^{-1}\operatorname{tr}|G|^{2k-2}\).
For an output equal to a specified old root vertex, use the
one-coordinate projection \(E_z\) to the \(n\)-vertex of
value \(z\), zero if missing. Since \(\sum_zE_z^2\le I\),
Cauchy on the same two spectral margins for the
mixed-matrix trace bounds the cost by
\(D_{\min}^{-1/2}\operatorname{tr}|G|^{2k-1}\).
These full two-sided traces dominate the corresponding bad
weights starting on the \(n\)-side, by positivity.

All repeat bounds are applied to the original positive trace,
which dominates each retained expansion. Since
\(\operatorname{rank}G\le2N\) and
\(\operatorname{tr}|G|^{2k}=2Z\), spectral interpolation makes
each output loss fixed-power smaller than \(Z\).
Using the degree and dimension exponents in section 1, so are
both axis losses, with fixed slack at \(\beta=.748,\ k\ge20\).
There are \(O(k^2)\) positions to exclude. By (1),
\(\sigma^{2k}\ge H^{-o(1)}\) on the stated range, so all errors
together leave the claimed strict excess. All genuine output
roots, and all edges producing them, use one frozen cutoff.
A complementary upper bound on these **thick** normalized
cycles is not known; their existence does not bound the
original positive strict moment.
