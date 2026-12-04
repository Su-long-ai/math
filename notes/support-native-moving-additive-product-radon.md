# Native moving additive voltage on original physical product vectors

This is an exact native additive estimate with the literal moving ordinary denominator from the [three-port physical recut](https://github.com/Su-long-ai/math/blob/968a237bd84a85d64692a56faf1c9421b60c8237/notes/support-cp-head-compound-uniform-operator.md), not its previously estimated defect-weighted compound. The upper holds on original unary root products (and on a correspondingly controlled nuclear expansion), not on arbitrary physical two-root vectors with the same \(\ell^2\) norm. It gives a signed fifth-scale scalar bound at **one fixed measuring prime**. It does not give the corresponding power-saving upper on an arbitrarily selected dyad or the missing original positive-to-signed transfer.

## 1. Exact full-plane incidence factorization

Use the odd depressed cubic \(f(X)=X^3+\kappa X\), and a prime \(q>3\) at which the normalization is valid (a nonzero scalar leading coefficient causes no change). For native ordered chords \(X=(x,y)\), \(Y=(a,c)\), put \(j=x-y,r=a-c,G=f(x)-f(y),g=f(a)-f(c)\). On \(j\ne r\) the actual phase is \(\zeta(X,Y)=(a-x)(G-g)/(j-r)\), including its actual moving denominator. Define
\[
R_\xi((v,s),X)=1_{s=x-vj}\,e_q(\xi vG),\qquad \xi\ne0.
\]
Two endpoints with unequal gaps determine exactly one common incidence, \(v=(x-a)/(j-r),s=x-vj=a-vr\). Two distinct endpoints with equal gaps have none. Therefore, for an arbitrary point multiplier \(|m(v,s)|\le1\), the exact zero-extended kernel is
\[
 A_{\xi,m}(X,Y)=1_{j\ne r}\,m(v,s)e_q(\xi\zeta(X,Y))
 =\left[R_\xi^*\operatorname{diag}(m)R_\xi-
 \operatorname{diag}_{X}\left(\sum_v m(v,x-vj)\right)\right](X,Y).       \tag{1}
\]
The diagonal removal has norm at most \(q\). In particular an arbitrary bounded test of that very interpolation point is allowed, including multiplicative characters of either \(v\), \(1-v\) or \(s\), or additional cutoffs on them. It is not an arbitrary function of the two original chords.

Use finite-dimensional counting-measure \(\ell^2\). For \(F(x,y)=u(x)\overline{w(y)}\), unitary \(s\)-Fourier gives
\[
 q^{-1/2}
 \left[\sum_x u(x)e_q(\xi vf(x)-(1-v)tx)\right]
 \overline{\left[\sum_y w(y)e_q(\xi vf(y)+vty)\right]}
\]
at \((v,t)\), since \(s=(1-v)x+vy\). For one root vector \(u\), exact native Fourier orthogonality gives
\[
 \sum_{\omega,\alpha}\left|\sum_x u(x)e_q(\omega f(x)+\alpha x)\right|^4
 \le 3q^2\Vert u\Vert_2^4 .
\]
Indeed at equal nonzero two-root sum \(d\), \(f(x)+f(y)=d^3-3dxy+\kappa d\) determines the unordered root pair; those classes contribute at most \(2\Vert u\Vert_2^4\) after dividing by \(q^2\). At sum zero all the products assemble as \(|\sum_x u(x)u(-x)|^2\le\Vert u\Vert_2^4\); this also covers the zero roots and arbitrary complex signs. For \(v\notin\{0,1\}\), the two \((v,t)\)-to-frequency maps in this display are both injective. Cauchy–Schwarz, the fourth moment and the factor \(q^{-1}\) give at most \(3q\Vert u\Vert_2^2\Vert w\Vert_2^2\). Each of \(v=0,1\) contributes at most a further \(q\Vert u\Vert_2^2\Vert w\Vert_2^2\) by direct Cauchy–Schwarz and Parseval. Thus
\[
 \Vert R_\xi F\Vert_2\le\sqrt{5q}\,\Vert F\Vert_2
\]
on rank-one matrices. By singular value decomposition the corresponding general bound is \(\sqrt{5q}\Vert F\Vert_*\) where \(*\) is the nuclear norm of the raw two-root matrix. Applied twice in (1), this gives
\[
 |\langle F,A_{\xi,m} F'\rangle|
 \le q\left(5\Vert F\Vert_*\Vert F'\Vert_*+\Vert F\Vert_2\Vert F'\Vert_2\right).       \tag{2}
\]
The gain for original product vectors is \(6q\) in place of the trivial \(q^2\); a large nuclear rank can absorb it.

## 2. Insertion in the actual integer scalar identity

Fix \(q\), a contributing native \(\xi\ne0\), and a true physical alphabet of size \(n\) with root reduction modulo \(q\) injective, or with multiplicity at most \(D_0\). Take four actual directed chords from the same alphabet; arbitrary fixed root-role subsets or bounded unary weights, different on each slot, are allowed. Put \(A_{\xi,m}\) on any designated two chords in their fixed real orientations, and retain the exact integer scalar equation in all four cubic scores. Also allow any fixed system of affine modular linear conditions in these four scores (including on different primes); enforce each by its normalized character projection. For each real circle \(\alpha\) and each projected character choice, the two tested chord factors are rank-one root products, with the original exact real cubic phases and the corresponding modular shifts on the unary factors. At most four lift multiplicities enter their four norms; by Cauchy each one-root grouped vector has norm at most \((D_0 n)^{1/2}\). Formula (2) therefore costs at most \(6q D_0^2 n^2\), uniformly before \(\alpha\)-integration. The two untested chords are four unary exponential sums, with possibly different additive shifts and signs. The usual exact binary-score divisor bound gives each unary \(L^4\) norm \(\ll(M^{o(1)} n^2)^{1/4}\) on the strict one-sign tail; Hölder applies to all four regardless of the shifts. Consequently the whole signed exact-scalar sum is
\[
                         \ll M^{o(1)}D_0^2\,q n^4.            \tag{3}
\]
This retains the original exact zero equation, all assigned score-linear modular projections and arbitrary unary cutoffs. It does not retain a *general* arbitrary pair-only or four-root-only mask or change the cost of summing a bank of many \(q\). In particular, comparison at \(q\asymp n\) with an \emph{individual} old \((p,q)\) dyad requires a lower in that exact normalization. Applying (3) for every bank prime and then pretending the prime count is free would be invalid.

## 3. A legal first-pad choice compatible with unary products

Write the normalized Fourier algebra norm as \(\Vert h\Vert_{\mathcal A}=\sum_\ell|q^{-1}\sum_g h(g)e_q(-\ell g)|\). At the first prime \(p\) let \(N_g\) be the untrimmed physical native chord population. It is the native convolution \(b*b^\vee\) of the genuine raw score count vector with its reflection, and \(\Vert N\Vert_{\mathcal A}=N_0=\sum_u b(u)^2\), by nonnegativity of its Fourier coefficients. If the original positive rows use different eligible roles, their cross-population has Fourier algebra norm at most the analogous untrimmed \(N_0\) by character Cauchy–Schwarz. One may choose, at the time of the original supplier, the legal new pad
\[
                        H_g=2N_0+N_g.                         \tag{4}
\]
The original [bank-equalized same-band first-row supply](support-bank-equalized-global-root-injective-two-prime-supply.md) is unchanged up to its allowed subpower loss: its row Cauchy use requires \(H_g\ge N_g\), \(H_g\gg n\), and total \(\sum_g H_g\ll M^{o(1)}n^2\). All hold on the original typical root-scale bank, where \(n\le N_0\ll M^{o(1)}n\) and \(p\asymp n\). The exact zero-carry deletion there has the same or lower absolute cost since \(H_g\gg n\). The switched-bank Jensen still applies to the resulting *same* frozen positive weights. Equivalently, if the original positive pad is required to dominate only its already selected clean dictionary, native score injection there gives \(N_g^{\mathrm{clean}}\le n\) and the constant pad \(n\) suffices.

For (4), \(\Vert H^{-1}\Vert_{\mathcal A}\le N_0^{-1}\) by an absolutely convergent geometric series, and hence \(\Vert H^{-k}\Vert_{\mathcal A}\le N_0^{-k}\) for each fixed \(k\ge1\). A reciprocal in any specified affine linear score label expands into unary root products with exactly this normalized \(\ell^1\) cost. Combinations of finitely many such pads and linear score congruences are thus compatible with (3). This exploits a permitted *initial design*, not an identity replacing an existing frozen pad \(\max(N_g,\lceil n^2/p\rceil)\) or its inverse on a previously selected fixed physical operator. The size comparison of positive weights by itself has no such implication for signed terms.

## 4. What remains of the literal mixed cofactor

Denote \(Q(A,B)=A^2+AB+B^2+\kappa\). On a genuine Radon fibre \((v,s)\) use \(x=s+vj,y=s-(1-v)j,a=s+vr,c=s-(1-v)r\). If \(B=(a-x)Q(c,y)-(c-y)Q(a,x)\) and \(N_{\rm score}=g-G\), exact division by \(r-j\) gives
\[
\begin{split}
 B/(r-j)&=3s^2+\kappa+v(1-v)(j^2+jr+r^2),\\
 N_{\rm score}/(r-j)&=3s^2+\kappa+3s(2v-1)(j+r)
                 +(1-3v+3v^2)(j^2+jr+r^2).
\end{split}
\]
These are not generally functions of \((v,s)\) alone. They therefore cannot be silently absorbed in \(m\), and the literal full additive–Mellin checkerboard (including its other cofactor and original physical weights) is not controlled by (2). An operator on each individual \(j,r\) fibre would need a stronger transport estimate than taking its trivial norm. The unrestricted scalar eighth and a matching coherent signed lower remain open.

[Regression](../experiments/check_support_native_moving_additive_product_radon.py) checks the exact full-plane factorization with complex incidence weights and an omitted dead-diagonal slice, finite cubic fourth/nuclear estimates on products, the two literal cofactor identities, pad normalization, a genuine eight-private-root \(p=41,q=23\) row, and the original exact integer scalar projection with a genuine score-congruence factor.
