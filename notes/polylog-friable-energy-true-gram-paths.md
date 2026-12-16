# Genuine long Gram paths and rainbow cycles, with all pair-gcd locations paid

2026-12-16 UTC. These statements supply actual multi-edge original
words under an extremal excess; they do not give the new signed upper.

## 1. A joint height/cardinality envelope

Keep the original smooth cutoff fixed at the initial \(X\).
One may work with the squarefree dyadic stock: split
\(a=z^2 a_0\) with squarefree \(a_0\), and use the positive
Fourier \(L^4\) triangle over true smooth \(z\).
A squarefree estimate of exponent \(\beta>2/3\) on every
polynomially shorter height, with the same cutoff, transfers
because \(\sum z^{-\beta/2}=X^{o(1)}\) over smooth \(z\).
For \(z>X^{2/5}\), ordinary Rankin and the trivial fourth
moment give \(X^{1/4}X^{-1/15+o(1)}\) in this fourth norm,
already below \(X^{\beta/4}\) for the exponents close to \(3/4\)
here. The smaller \(z\) leave a polynomial height, so the
constant multiple in the cutoff is harmless.
Fix \(s>2,\gamma>0\) with \(\gamma+s/3<3/4\), and let
\(U\) be a subset of the true squarefree smooth dyad
\((T/2,T]\), \(T\le X\), maximizing
\(E^+(U)/(T^\gamma |U|^s)\). The maximum is over all
such dyadic scales and subsets with the cutoff frozen.
Set \(N=|U|\), \(E=E^+(U)\).
Under a fixed-power excess above \(\gamma+s/3\), \(T\) is
polynomial in \(X\). For **every** \(V\subseteq U\) of roots
divisible by a real smooth \(d\), exact dilation gives
\[
             E^+(V)\le E\,d^{-\gamma} (|V|/N)^s .
\]
The original cutoff is frozen even after division. No hypothesis
that \(N\) has the full smooth-stock exponent is required.

On actual B pivots in the same \(U\), let
\(G(b,h)=\mathbf1_{b+h\in U}\) on genuine shifts and let
\(R=GG^*\), so \(R(b,d)=r_U(b-d)\).
By dyadic weights and mixed four-linear Hölder,
\(\|R\|\le(E/N)T^{o(1)}\); the all-ones test gives the reverse
bound without the subpower loss. The same estimate for one
restricted B side \(d\mid b\) gains \(d^{-\gamma/4}\).
Here the cardinal factors in the restricted bilinear estimate
are \((|U_1||U_2|/N^2)^{s/4}\) before normalization, so
\(s>2\) makes the sum of restricted normalized level estimates
harmless. This works for arbitrary subsets, not only positive
factorizations of the entire stock.

Fix a large-gcd cutoff \(D=T^\eta\).
Write \(P_d\) for the physical B-pivot projection \(d\mid b\),
and \(G_d\) for the actual A-owner mark \(d\mid b+h\).
The sum of the \(P_d\)'s over \(d\ge D\) is bounded by
\(T^{o(1)}I\), by the literal divisor count.
For the one-A-root edge mark \(M_d=G_dG^*\), the same small
operator bound holds even for a **row-dependent or
column-dependent actual choice** \(d=d_b\ge D\).
Indeed group pivots into \(B_d\) according to this choice.
The full positive mass of the adaptive matrix is at most
\[
 E\,N^{-s/2}\sum_{d}d^{-\gamma/4}
                 |U_d|^{s/4}|B_d|^{s/4}
             \ll T^{o(1)} E D^{-\gamma/4}.
\]
This is four-linear Hölder, exact dilation on \(U_d\),
and Hölder in \(d\) using \(\sum_d|B_d|=N\),
\(\sum_d|U_d|\le N T^{o(1)}\) and \(s/(4-s)>1\)
(take \(2<s<9/4\)). Every submatrix remains bounded by
the original mixed extremal size estimate. Interpolating that
power of the subset sizes with the improved global mass gives
an operator bound \((E/N)D^{-c+o(1)}\) for some \(c>0\).
This argument works on either shore of the four-linear form.

Consequently both aggregated squares of genuine A-edge marks
are small. For a vector \(x\), rowwise choose the maximizer
of \((M_d|x|)_b\). Then
\[
 \sum_d\|M_d x\|_2^2\le
 \|\max_d M_d|x|\|_2\,\|(\sum_d M_d)|x|\|_2
       \ll T^{o(1)}(E/N)^2D^{-c}.
\]
The sum matrix is entrywise at most \(T^{o(1)}R\).
Apply the same argument to transposes for the other square.
These bounds survive an arbitrary **fixed edge mask** on
all marked matrices by positivity. In particular a weighted
rainbow dyad need not retain any Gram factorization.

If two marked roots are on the same original four-root edge,
usual four-linear Hölder with both divided slots gives
\(E^{1/2}\sum_d E(U_d)^{1/2}\ll E D^{-\gamma/2+o(1)}\).
It applies to all six slot pairings of that actual equality;
the same adaptive-size interpolation again gives a small op.

## 2. An actual rainbow weighted dyad

The physical \(b=d\) contributes \(O(N^2)\) to the full mass.
Pick a nonzero \(r_U(b-d)\asymp R_0\) dyad with edge mass at
least \(E/T^{o(1)}\) and \(R_0\) at least a positive fixed
power (discard the \(N^2 R_0\) low dyads).
Randomly bipartition the **actual physical pivots** and keep
one orientation with constant mass. Then bin both endpoint
degrees and retain one cell carrying \(E/T^{o(1)}\) weight.
The mixed extremal bound forces each part to have
\(N/T^{o(1)}\) pivots: if their cardinalities are \(N_1,N_2\),
the retained mass is at most \(E(N_1N_2/N^2)^{s/4}\).
Hence the maximum degree is at most the surviving average
\(d_*\) times a subpower factor. For each \(|h|\) color, the
bipartite degree is at most two; thin to one matching
at constant cost. Write \(R'\) for the resulting weighted
symmetric adjacency with each nonzero edge weight in
\([R_0,2R_0]\), and \(\lambda'=\|R'\|\ge E/(N T^{o(1)})\).
All the marked estimates in §1 still apply on \(R'\).

Apply [Kim–Lee–Liu–Tran, Lemma 2.1](https://link.springer.com/article/10.1007/s00493-024-00101-7)
to the actual simple properly colored graph. For fixed even
\(\ell=2k\), the degenerate fraction is bounded by
\(4k^2(\operatorname{Hom}(S_k)/\operatorname{Hom}(C_{2k}))^{1/k}\).
The even trace is at least \(d_*^{2k}\), and the star count
is at most \(N(d_*T^{o(1)})^k\). Since
\(d_*\ge E/(N^2T^{o(1)})\) is polynomially large, a sufficiently
large fixed \(k\) pays the degenerate fraction, even in the
true weighted trace (multiplying the ratio by at most \(2^\ell\)).
The two cross parts are physically disjoint, so a simple
rainbow cycle also has distinct actual B pivots. Given a
genuine edge each chosen A owner is prescribed by fixing
one of its roots; repeated owner roots cost \(O_\ell(1/R_0)\).
The resulting cycles have all true gap colors distinct and
carry \((E/N)^\ell T^{-o(1)}\) actual mass as a lower bound.

## 3. Gcd pair trims on the same weighted paths and trace

For two separate A-edge marks, expand
\(\sum_d\operatorname{Tr}(M'_d R'^j N'_d R'^{\ell-2-j})\)
in the real eigenbasis, with either mark transposed as
appropriate. Use absolute eigenvalues, half-squares for the
two matrix coefficients, and the weighted AM–GM
of the powers \(\ell-2\). Both row and column squared
sums are small by §1, including the edge mask. The result is
\[
             T^{o(1)}(\lambda')^2 D^{-c}
                        \operatorname{Tr}|R'|^{\ell-2}.
\]
If one mark is a B pivot \(P_d\) and the other an A-edge,
Cauchy on the marked coefficients instead uses the divisor
overlap of \(P_d\) and one small squared edge sum, giving
\(T^{o(1)}\lambda'D^{-c/2}\operatorname{Tr}|R'|^{\ell-1}\).

For two B pivots, at a fixed short separation \(j\),
\(\|\sum_d P_d R'^j P_d\|\ll T^{o(1)}(\lambda')^jD^{-c}\)
by the restricted norm and overlap (for odd powers use
the absolute spectral quadratic form bound).
When both separations are large, split the eigenspaces
into absolute eigenvalues below \(\lambda'D^{-c/2}\)
or above. A low eigenvalue on either side saves
\(D^{-c\min(j,\ell-j)/2}\) and the raw coefficient
sum is at most \(NT^{o(1)}\). On the high side use
\(\|P_d\Pi_{\rm hi}\|\ll T^{o(1)}D^{-c/2}\)
by inverting the signed restricted eigenvalue, followed
by weighted AM–GM and the divisor overlap.
Same-edge pairs use the small op at the end of §1.
For sufficiently large fixed even \(\ell\), the factors
\(N^{1/\ell},N^{2/\ell}\) from Schatten Hölder are
absorbed, proving a power-small trim for **all**
raw-root pair locations in this same actual rainbow trace.
This is a fixed polynomial per-pair gcd bound, not by
itself a subpower bound on the whole union of shared primes:
\(\ell\) was chosen after \(\eta\).

There is a sharper way to retain an actually private
**fixed-length block**. Use open walks of length \(m\)
and weight both ends by the nonnegative unit Perron vector
\(v\) of \(R'\). Its total mass is
\(v^\top (R')^m v=(\lambda')^m\).
After a bad-pair insertion all outside segments collapse
exactly to powers of \(\lambda'\) on \(v\).
The two-B, two-A and crossing norm bounds just used now
cost no \(N^{O(1/m)}\) factor. Thus choose \(m\) **first**
and \(\eta\) arbitrarily small afterward, retaining
\(1-o(1)\) mass while paying all pairs of actual roots
within that fixed open block. The squarefree shared parts there
can be frozen with \(T^{O(m^2\eta)}\) loss and the remaining
prime supports placed into disjoint fixed colors with subpower
loss. This applies to a fixed block, not to every pair in a
long closed cycle after reversing the parameters.

The open walks can also be taken rainbow. For a fixed
absolute-gap color \(h\) let \(C_h\) be its weighted matching
adjacency. With the outer Perron factors collapsed, two
appearances of one color at fixed positions cost at most
\((\lambda')^{m-2}\sum_h\|C_h v\|^2\).
Because it is a matching with edge weights at most \(2R_0\),
\(\sum_h C_h^2\) is diagonal and bounded by
\(2R_0\) times the maximum weighted degree,
\(\lambda'T^{o(1)}\) in the selected dyad.
Thus the relative color-repeat cost is at most
\(T^{o(1)}R_0/\lambda'\), a fixed-power saving.
Matching one true shift label to a previously chosen
shift label or its negative costs only \(O_m(1/R_0)\)
conditional on an actual B path. This leaves a large
genuine open-graph source with all chosen private addresses,
rather than a fixed artificial lag.


## 4. A strong twisted receiver and the missing transfer

On the entire actual shift graph, take genuine independent
prime torus phases \(z\) and multiply each G entry by the
multiplicative character \(z(b+h)\). Then
\(R_z=G_zG_z^*\) is PSD. For each fixed \(m,r\),
\[
   \big\|\operatorname{Tr}R_z^m\big\|_{L^r(z)}
                  \le T^{o(1)}N^{m+1}.
\]
First choose all \(rm\) positive A roots; exact multiplicative
orthogonality fixes the product of the \(rm\) negative roots,
so their allocations cost \(T^{o(1)}\) by bounded-order
divisor counting. One starting pivot per actual cycle
determines all the other pivots. The genuine Perron weighted open trace is sharper.
Use the same edge mask on the Hermitian \(R_z\) and even \(m\),
so \(v^*R_z^m v\ge0\) without requiring the mask to be PSD.
In the fixed product allocation proof, once the A labels
are chosen the endpoint displacement \(h\) is fixed;
\(\sum_b v_b v_{b+h}\le1\) pays the entire actual initial-pivot
sum. Thus each fixed moment satisfies
\(\|v^* R_z^m v\|_r\le N^m T^{o(1)}\), against unmodulated
mass \((\lambda')^m\). This makes high untwisted mass
genuinely exceptional on the full prime torus. An arbitrary
correlated polynomial-\(L^p\) density for fixed \(p>1\)
still has the same upper scale up to arbitrarily small
fixed loss, by interpolation to sufficiently high fixed
moment. Thus simply randomizing more true prime variables
does not retain the protected source.

A short marked block in a long true closed trace can avoid the
starting-pivot factor altogether:
\(H_m(z)=\operatorname{Tr}(R_z^m R^{\ell-m})\ge0\) for
even \(m,\ell\). After the true log-product matching,
the shift between block endpoints is determined. PSD Cauchy
gives \(\sum_b R^{\ell-m}_{b+h,b}\le
\operatorname{Tr}R^{\ell-m}\) for that actual displacement.
Thus \(\|H_m\|_r\ll T^{o(1)} N^m\operatorname{Tr}R^{\ell-m}\)
in any fixed moment. This is still a receiver; its
polynomial-density transport has the same obstruction.

The required next step is joint signed arithmetic **before**
the equality/trace projection: a further same-word constraint
or source whose gains are not produced by the same endpoint
gauge. No full energy bound follows from the clean paths,
rainbow cycles, or twisted trace alone.
