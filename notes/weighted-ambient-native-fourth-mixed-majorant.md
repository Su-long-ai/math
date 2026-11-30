# A density-sensitive native fourth estimate by a mixed ambient majorant

This is a weighted refinement of the
[quadratic lattice envelope](ambient-native-fourth-via-quadratic-lattice-envelope.md).
It keeps **two genuine sparse roles** before using that
envelope. It improves the dependence on physical height
near an affine-compressed interval, but it does not give
the unrestricted critical sparse estimate. The integrated
density factor in (4) is also immediate from the earlier
[fourth length decomposition](native-fourth-popular-length-mask.md):
the divisor projection costs \(L^2\), and each weighted
fixed-length quadratic fourth is at most \(M^\eta K W_t\).
The additional analytic information here is the smooth
major contribution's nonzero Fourier coefficients and its
restriction to true score collisions modulo the center pitch squared.

Retain the true dyadic rectangle with \(h=\ell t\),
\(L\le t<2L\), \(S=s_t+mz\), \(|z|\ll K\), and integer
score \(V=4v/\ell\) of that note. Write
\[
  G(\alpha)=\sum_{t,z}a_{t,z}e(\alpha V),\qquad
         0\le a_{t,z}\le1,\qquad W=\sum a_{t,z}.
\]
The original actual endpoints and weights may be entirely
arbitrary subject to the displayed shape. The score
identity (2) in the ambient note bounds every exact
frequency fibre, including zero, by \(M^\eta\) on this
rectangle. In particular \(\|G\|_2^2\ll M^\eta W\).

Let \(F\) be the full positive smooth completion. Exact
orthogonality and coefficient positivity allow the
norm comparison
\[
                \int |G|^4 \ \le\ \int |G|^2|F|^2 .         \tag{1}
\]
This is **not** a pointwise majorization. The coefficients
of \(G\), grouped by identical score, are nonnegative
and bounded by those of \(F\), so two of the four
factors in the exact energy count can be enlarged.

Use the pointwise quadratic envelope on \(F\) with
\(\xi=3Am^2\alpha,\ B_0=L\sqrt K\). Its major part
is a maximum over the reduced \(a/r\)'s of
\[
     \frac{KL}{\sqrt r\sqrt{1+K^2 L\|\xi-a/r\|_{\mathbb T}}}.
\]
For the square of this maximum restricted to where it
exceeds \(B_0^2\), it is necessary that \(r\le K\) and
\(1+K^2 L\|\xi-a/r\|\le K/r\). By dyadically splitting
that latter quantity and enlarging the intervals, the
restricted square is bounded by a constant times
\[
 \mathcal B(\xi)=
      (KL)^2\sum_{r\le K}\frac{1}{r}
       \sum_{0\le j\le \lceil\log_2(2K/r)\rceil}2^{-j}
       \sum_{\substack{a\bmod r\\(a,r)=1}}
       {\bf1}_{\|\xi-a/r\|_{\mathbb T}
                          \le 2^{j+1}/(K^2 L)}.             \tag{2}
\]
One need not assume disjoint arcs, since this is a
nonnegative sum. Supplied cutoffs \(K,L\ge1\) may be
rounded up by absolute factors. For bounded \(K\) the
same conclusions hold directly by \(|F|\ll KL\).

The measure of the base interval in each summand is
\(O(2^j/(K^2L))\). Its shifted sum over \(a\) has Fourier
coefficient equal to that of the base interval times
the Ramanujan sum \(c_r(\nu)\). Consequently
\[
          \widehat{\mathcal B}(0)\ll M^\eta K L,\qquad
          |\widehat{\mathcal B}(\nu)|\ll M^\eta L
                            \quad(\nu\ne0)                  \tag{3}
\]
at all nonzero frequencies of polynomial height.
Indeed the factor \((KL)^2 2^{-j}\) times the interval
length is \(O(L)\); the remaining \(j\) count is logarithmic.
Use \(\sum_{r\le K}\varphi(r)/r\ll K\) at zero, and
\[
 \sum_{r\le K}\frac{|c_r(\nu)|}{r}
   \le \sum_{d\mid \nu}d\sum_{\substack{r\le K\\d\mid r}}\frac1r
   \ll \tau(|\nu|)\log(2K)
\]
off zero, by the divisor formula for Ramanujan sums.
Under the integer dilation \(\xi=3Am^2\alpha\) a coefficient
is either zero or the old coefficient at its divided
frequency, so (3) still holds. The Fourier support
of \(|G|^2\) is within polynomial height; no assertion
about frequencies outside that range is needed.

By (2) and the ambient envelope, pointwise
\(|F|^2\ll M^\eta(B_0^2+\mathcal B(3Am^2\alpha))\).
The zero coefficient of \(|G|^2\) is \(\|G\|_2^2\)
and all coefficients are nonnegative with total \(W^2\).
Equations (1), (3) therefore yield
\[
 \boxed{\qquad
  \|G\|_4^4\ll M^\eta\big(K L^2 W+L W^2\big)
                           \ll M^\eta K L^2 W .
       \qquad}                                              \tag{4}
\]
A refined major term in (4) is
\[
 M^\eta L\sum_{\substack{u,v\\
             u\equiv v\ (3|A|m^2)}} b_u b_v ,
 \qquad b_u=\sum_{V=u}a_{t,z},
\]
together with the zero \(M^\eta KL\|G\|_2^2\)
already dominated by the first term. This keeps actual
score collisions modulo the center pitch squared, rather
than necessarily charging all \(W^2\) pairs.

For a whole genuine \(q\)-bank in an integer interval
of radius \(X\) and \(q\nmid\) the affine compression
pitch, dyadicize the signed true lengths, absorb logs
with Minkowski, and use \(K\asymp X,\ L\ll X/q\):
\[
        \|G\|_4^4\ll M^\eta\min
            \big(W^3,\ X^3 W/q^2,\ X^5/q^3\big).             \tag{5}
\]
The \(W^3\) bound follows from the original divisor \(L^2\)
and trivial supremum. A factor from several dyadic pieces
can be absorbed in \(M^\eta\), using the actual total \(W\).
In particular within named light \(p\)-row banks
\(W\ll M^\eta n^2/(P^2Q)\), the middle bound of (5) gives
\[
              \sum_{p,q,i,j}\|G\|_4^4
                        \ll M^\eta P X^3 n^2/Q^2 .
\]
It meets the exact \(B_4=n^{6+2\delta}/(P^5Q^4)\) up to
a strict power margin if \(X\le n^{1+\chi}\) and
\(3\chi+6a+2\beta<2\delta\).
The affine normalization can vary by the named bank
provided its real root and native-modulus conditions hold.
This does not force the sparse input into any such
interval.

For comparison a bare weighted \(TT^*\) argument with the
same ambient kernel only discards its minor term at
\(\lambda^2\gg \|a\|_{\ell^2}^2 L\sqrt K\).
In the unrestricted \(M\asymp n^2,\ q\asymp\sqrt n\)
case, \(K\asymp n^2,\ L\asymp n^{3/2}\) and actual bank
mass \(W\lesssim n^{3/2}\). Even for \(0\)-\(1\) weights
of mass comparable to this bound the threshold exceeds
\(W^2\), past every attainable squared amplitude.
Neither (4) nor that \(TT^*\) cutoff reaches the generic
wide off-diagonal branch.
