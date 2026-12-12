# A genuine dense-box score graph from low folds, without a near-unit hypothesis

**Proved extraction, not a convex inverse theorem.** The binary entropy
assertions in the [cheap power modulus theorem](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-entropy-interpolation-cheap-power-moduli.md)
also give the following exact mixed-radix graph. The graph has a nearly
full rectangular base and remains low-fold **in its full integer
address coordinates**, not just after forgetting the inactive coordinates.
No Fourier near-unit width is assumed.

Let \(\log_N|Y|=b+o(1)\), \(Y\subset[-N^C,N^C]\cap\mathbb Z\) for fixed
\(C\), and \(|Y+Y|=N^{o(1)}|Y|\). There is \(Y_*\subset Y\) of size
\(N^{b-o(1)}\), an exact integer address map
\(z:Y_*\to\mathbb Z^{r}\) with \(r=o(\log N)\), and a coordinate
partition into active and inactive blocks, with these properties:

1. The integer score \(y\) is an affine linear form in \(z(y)\),
   injective on the exhibited addresses.
2. On active blocks alone the address is injective; its image has
   density \(N^{-o(1)}\) in a full Cartesian product of intervals
   of integer size \(N^{b+o(1)}\).
3. If \(Z=z(Y_*)\), for every fixed \(k\) its genuine integer
   vector sumsets satisfy \(|kZ-kZ|\le N^{b+o(1)}\). One may count
   unsigned folds as well.

## Exact graph and carry control

Translate \(Y\) to nonnegative integers and let \(W\) be uniform on
the translate. Read the binary digits from low to high with conditional
entropies \(e_j\). As in the cited theorem,
\[
 E=\{j:e_j\ge1/2\},\quad
 \sum_j|e_j-\mathbf1_E(j)|=o(\log N),\quad
 |E|=b\log_2N+o(\log N),\quad
 |E\triangle(E+1)|=o(\log N).
\]
Let \(U\) be the vector of all actual bits at positions \(E\), retaining
their identity and order. Conditional chain rule gives
\[
 H(W\mid U)
 \le\sum_{j\notin E}
                H(W_j\mid W_0,\ldots,W_{j-1})
 =o(\log N).
\]
Indeed in the conditional chain rule the conditioning includes the
earlier inactive bits and **all** active bits, so is at least all earlier
bits. Hence the number of distinct \(U\) patterns is at least
\(2^{H(W)-H(W\mid U)}\). Choose one actual representative per pattern.

Partition the whole binary address into maximal consecutive runs of
active or inactive positions, retaining a finite leading zero padding
if necessary. Their number is bounded by \(1+|E\triangle(E+1)|\).
A run of length \(b_i\) is one digit of radix \(B_i=2^{b_i}\);
its address value is \(z_i\in[0,B_i-1]\cap\mathbb Z\).
The original integer is exactly the mixed-radix evaluation
\[
                   W=\sum_i z_i\prod_{j<i} B_j .
\]
The active digit full box has size \(2^{|E|}\), establishing the
density. No independence of the inactive digits was used or asserted.

For any fixed signed fold, a vector of block sums has each coordinate
in \([-k(B_i-1),k(B_i-1)]\). Given the **actual signed integer sum**,
the bottom coordinate modulo \(B_1\) is fixed, with at most \(2k+1\)
choices in this range. Subtract the chosen coordinate and divide the
integer sum by \(B_1\); repeat at the next block. Consequently every
integer sum represents at most \((2k+1)^r=N^{o(1)}\) genuine address
sum vectors. The ordinary Plünnecke--Ruzsa bound on \(kY-kY\)
therefore yields property 3. This uses the exact signed carry hierarchy,
not componentwise modular equivalences with fictitious lifts.

## Interface for the original cubic

If \(Y=f(X)+f(X)\), \(|X|=n\), and \(|Y|=n^{2+o(1)}\) with small
doubling, the graph retains \(n^{2-o(1)}\) distinct scores, hence at
least that many actual ordered pair representations. One actual
\(y_0\in X\) covers \(n^{1-o(1)}\) roots \(x\) with
\(f(x)+f(y_0)\in Y_*\). Thus the same sublogarithmic-rank graph
contains a translate of that entire true cubic subalphabet.

A convex chart enclosing nearly all these active-box graph addresses
with only subpower volume enlargement would trigger the
[sharp convex occupancy](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md).
But the inactive blocks **are a nonlinear dependent graph**:
this extraction does not say that they are translates of an affine
function, that the bounding digit box has near-optimal volume, or that
the lattice points of its convex hull satisfy the exact graph. Such a
replacement is additional work; entropy or counting carries alone does
not give it.


## Exact finite-order active projection with one physical congruence color

There is a stronger extraction that does not turn the inactive coordinates into an affine graph. For every prescribed fixed \(k\ge1\), after deleting \(o(\log N)\) active binary positions, an actual score subset \(Y_{**}\subset Y\) of size \(N^{b-o(1)}\) still has a dense active-block box and its **projection to active coordinates is an exact order-\(k\) Freiman isomorphism**. The selection uses one genuine congruence \(y\bmod q\) with \(q=N^{o(1)}\) prime and the low bits of each true block. In particular equal-length sums of at most \(k\) actual active-block addresses imply equal full integer address sums and equal original scores; the converse also holds on this subset.

First delete each active run of length at most \(L=\lceil\log_2(4k+4)\rceil\) and merge adjacent inactive runs. This deletes only \(o(\log N)\) active positions; redo the one-representative selection on the surviving active bits. Its size and the true carry estimate in the first section are unchanged, and each remaining active block has radix \(>4k\). Let \(Z\) be the resulting integer address set and \(P\) the projection onto active block coordinates. For the vertical kernel
\[
 \mathcal V=\bigl(kZ-kZ\bigr)\cap\ker P
\]
we have \(|\mathcal V|\le |(k+1)Z-kZ|/|Z|=N^{o(1)}\): \((z,v)\mapsto z+v\) is injective on \(Z\times \mathcal V\), since the active reading is injective on \(Z\). All physical \(\pi(v)\) have polynomial height. If \(v\ne0\) is vertical, its lowest nonzero coordinate is an inactive block, bounded in absolute value by \(k(B_i-1)\). A zero physical score would require that coordinate to be divisible by \(B_i\) times the radix of the following active separator (or to be zero if there are no higher nonzero coordinates). This is impossible since the following radix exceeds \(4k\). Thus \(\pi(v)\ne0\) for every nonzero vertical \(v\). This separation of the **physical** vertical readings is why there is no need for an abstract coordinate hash.

Choose one prime \(q=N^{o(1)}\) dividing none of the nonzero physical readings of \(\mathcal V\); only \(N^{o(1)}\) primes are ruled out by the height bound. Keep a largest genuine \(y\bmod q\) class. If two equal-length lists of up to \(k\) selected points have the same sum of active addresses, their address difference is vertical, belongs to \(kZ-kZ\) by padding, and its physical score is divisible by \(q\). Hence the entire address difference is zero. For the reverse implication choose a fixed power of two \(D>k\) and keep one largest simultaneous color of all block coordinates modulo \(D\). These colors are just the low bits of the true digits (or the whole digit when its radix is smaller than \(D\)); there are at most \(D^{o(\log N)}=N^{o(1)}\) of them. If an equal-length score difference is zero, write its full address difference as \(v=Dv'\), with \(v'\) integer and \(|v'_i|\le k(B_i-1)/D<B_i\). Then \(\pi(v')=0\), and the first nonzero coordinate would have to be divisible by its radix \(B_i\), impossible. Thus the full address difference and in particular its active reading are zero. No fake modular lift or abstract coordinate hash is involved.

All losses are subpower for fixed \(k\); the order can also tend to infinity sufficiently slowly by diagonalization. In the true \(Y=f(X)+f(X)\) case, anchor one summand on \(N^{1-o(1)}\) actual roots as above. Their physical score differences and their true active-block sums now have exactly the same fixed-order additive relations, with no modular carry aliases. However a dense active-box subset need not be the whole box, and an exact Freiman map on it need not be globally affine. This is not a polynomial-growth cover of the inactive graph and does not grant the full convex receiver.
