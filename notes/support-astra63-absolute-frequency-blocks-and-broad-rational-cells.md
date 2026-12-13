# Absolute physical frequency blocks and broad rational cells for the scalar eighth moment

This is an unconditional receiver on a true dyadic root shell. It neither prescribes a numerator nor solves the large-denominator middle-amplitude stock.

Let \(A\subset[c_1M,c_2M]\cap\mathbb Z\), \(0<c_1<c_2\) fixed, \(n=|A|\), and \(f\in\mathbb Z[t]\) a fixed cubic with nonzero leading coefficient. A negative shell can be reflected. Take \(M\le n^C\) and \(M\) large enough that \(f\) is monotone on the shell and \(|f'|\asymp M^2\). Write
\[
F(\theta)=\sum_{x\in A}e(\theta f(x)),\quad
G(\theta)=|F(\theta)|^4=\sum_v C_4(v)e(v\theta),\quad
T=\int G^2.
\]
All \(C_4(v)\ge0\) are actual ordered four-root counts, with \(C_4(-v)=C_4(v)\). Write \(L=n^{o(1)}\) for fixed-cubic divisor factors; the relevant binary estimate is \(T_4=C_4(0)\ll L n^2\) (the exceptional factored value is handled as usual). For any integer interval \(I\) of length \(R\lesssim M^2\),
\[
\sum_{v\in I}C_4(v)\ll n^3,\qquad
\sum_{v\in I} C_4(v)^2\ll L n^5.                                      \tag{1}
\]
The first follows by fixing three actual roots; the fourth lies in a raw interval of length \(O(1+R/M^2)\). For the second, \(C_4(v)\le C_4(0)\) by Cauchy on the true binary score counts. For arbitrary \(R\) both estimates gain only a factor \(1+R/M^2\). No conclusion about the size of one large-frequency coefficient is being inferred.

## 1. A band-local contraction for arbitrary weights on the actual high angles

Let \(U\) be any measurable real or complex wave with \(|U|\le G\), even if its support is selected by the amplitude. For every interval \(I\) of length \(O(M^2)\),
\[
                  \sum_{v\in I}|\widehat U(v)|^2\ll L n^5.           \tag{2}
\]
Indeed let \(\nu\) be a positive normalized Fejér kernel with Fourier width a sufficiently large fixed multiple of the length of \(I\), and choose an integer \(v_0\) near its center. Modulate \(U\) by \(e(-v_0\theta)\); the coefficients on the translated \(I\) meet \(\widehat\nu\ge1/2\). But \(|\nu*(e(-v_0\cdot)U)|\le\nu*G\) pointwise, and (1) and Parseval bound its norm. This proof controls **all intervals** without correctly or incorrectly asserting that the support of \(\widehat U\) equals the true \(C_4\)-support.

For an actual dyadic band \(E\) with \(|F|\asymp V\), write \(\mu=|E|\), and choose \(U=G1_E\). With \(R\asymp M^2\), the autocorrelation \(\nu*\widetilde\nu\) is \(\gg R\) near zero at radius \(c/R\). Hence
\[
 R\int_{\|t\|\le c/R}|E\cap(E-t)|\,dt
            \ll L n^5/V^8.                                          \tag{3}
\]
In particular if \(V^8\mu\ge n^{5+\delta}\), the returned fraction on this fine physical scale is at most \(n^{-\delta+o(1)}\). No hereditary extremizer is needed. With the original \(H(t)=\sum C_4(v)^2 e(vt)\ge0\), the same positive \(\nu\) gives
\[
                (\nu*H)(d)\ll L n^5
\]
at **every** real displacement \(d\), so even a winning \(d\) cannot fill a fine cell with other large \(H\) values. This does not exclude an isolated peak.

A congruence variant of (2) uses \(\nu_{q,R}=q^{-1}\sum_{a\bmod q}\nu(\cdot+a/q)\ge0\). For \(q\lesssim R\), center the modulation at an integer \(v_0\equiv a_0\bmod q\) within \(q/2\) of the midpoint and enlarge the Fejér width by a fixed factor. The same proof bounds the actual energy on \(I\cap(a_0+q\mathbb Z)\) by \(\sum_{|v|\ll R,\;q\mid v}C_4(v)^2\). For a typical dyadic prime \(q\asymp Q\), the ordinary integer divisor sieve bounds this central quantity by \(L(n^4+n^5/Q)\), including \(v=0\). Uniformity over \(I,a_0,U\) does not add a union loss.

## 2. Broad true major arcs at arbitrary amplitude, and the surviving denominators

For integers \(1\le Q\), \(1\le R\lesssim M^2\), consider all rational arcs \(\|\theta-a/q\|\le c/R\), \(q\le Q\). Let \(\nu_R\) be a suitably scaled positive Fejér kernel with \(\widehat\nu_R\) supported on \([-O(R),O(R)]\), mass one, and \(\nu_R\gg R\) on the arcs' widths. The same upper is available for a dyadic bank or for coprime numerators, since we can sum all numerators as a positive majorant. Then
\[
 \int_{\bigcup_{q\le Q,a}\{\|\theta-a/q\|\le c/R\}} |F(\theta)|^8\,d\theta
 \ll \frac{Q^2}{R}T+\frac{Q}{R}L n^7.                                \tag{4}
\]
For a proof, use \(R^{-1}\sum_{q,a}\nu_R(\theta-a/q)\) as an upper weight. The Fourier expansion of \(G^2\) and symmetry of \(C_4\) give the nonnegative sum over \(v,w\) with factors \(C_4(v)C_4(w)\), weighted by
\[
 R^{-1}\widehat\nu_R(v-w)
    \sum_{q\le Q,\ q\mid v-w}q .
\]
The diagonal \(v=w\) costs the first term. For \(v\ne w\), integer divisor bounds give \(\sum_{q\le Q,\ q\mid v-w}q\le QL\). At each \(v\), the remaining \(w\)-window has coefficient sum \(O(n^3)\) by (1); \(\sum_v C_4(v)=n^4\). This proves (4). It applies equally at a fixed real translation of all the arcs by taking the absolute nonnegative majorant of the shifted Fourier expansion; no such translated arcs have been identified with the true major arcs.

In a dyadic bank \(q\asymp Q\le M\), take \(R\asymp QM\) and allow the full Dirichlet width \(\|\theta-a/q\|\le 1/(qM)\), adjusting fixed constants in \(\nu_R\). Therefore
\[
 \int_{\bigcup_{q\le Q_0,a}\{\|\theta-a/q\|\le 1/(qM)\}} |F|^8
    \ll L n^7/M +(Q_0/M)T,\qquad Q_0\le M,                            \tag{5}
\]
absorbing the number of dyads into \(L\). In the critical shell \(M=n^{2+o(1)}\) the off-diagonal cost is \(n^{5+o(1)}\), **without** a near-unit or high-amplitude restriction. If a fixed excess \(T\ge n^{5+\delta}\) exists, little of it can lie on these arcs with \(Q_0=M n^{-\epsilon}\), for any fixed \(\epsilon>0\). Dirichlet's theorem consequently leaves a true large-denominator sector \(q\ge M n^{-\epsilon}\), \(q\le M\), with the stated genuine widths. At \(q\asymp M\) the diagonal term in (4) need not be smaller than \(T\). Dropping it or applying a small-denominator inverse theorem to arbitrary sparse coefficients in this remaining sector would be invalid.

## 3. A conditional fixed power improvement within every physical block

Suppose in addition that every fixed fold of \(f(A)\) has size \(n^{2+o(1)}\) (as on a true near-six extracted low-fold shell). Put \(B=\{\lfloor f(x)/M^2\rfloor:x\in A\}\). The physical bin map is uniformly bounded-to-one. There is a fixed \(\epsilon_0>0\) in the sequence sense of this class such that
\[
                        E_2(B)\le n^{3-\epsilon_0}.                   \tag{6}
\]
Otherwise along a sequence with energy \(n^{3-o(1)}\), polynomial BSG yields a full-exponent subset \(B'\subset B\) with \(|B'+B'|\le n^{1+o(1)}\). Choose one actual root for each such physical bin. Its true score folds inherit \(n^{2+o(1)}\), contradicting the fixed-fold exponent-three conclusion of the [real inverse-cubic window theorem](https://github.com/Su-long-ai/math/blob/fade88b2/checkpoints/original-inverse-cubic-window-entropy-transport.md). This is a compactness power gap in the low-fold class, not a quantified universal estimate on arbitrary middle level inputs.

For any given interval \(I\) of width \(O(M^2)\), membership of the actual score difference in \(I\) forces the signed sum of its four **actual** bin readings into one of \(O(1)\) possible integers \(s\), because each real carry is bounded. For each such \(s\), the shifted coarse energy is \(\sum_u r_{B+B}(u)r_{B+B}(u-s)\le E_2(B)\). With the bounded map multiplicity, (1) improves to
\[
 \sum_{v\in I} C_4(v)\ll n^{3-\epsilon_0},
 \qquad
 \sum_{v\in I} C_4(v)^2\ll L n^{5-\epsilon_0}.                          \tag{7}
\]
The same improvement holds in (2)--(4) (for the off-diagonal in (4), replace \(n^7\) by \(n^{7-\epsilon_0}\)). In particular a near-six real \(H\)-winner returns with near-six height in at most an \(n^{-1-\epsilon_0+o(1)}\) fraction of any one cell of length \(M^{-2}\). The available unconditional local annulus supplier has density only \(n^{-2-o(1)}\) when unmarked, so this contraction by itself is not a contradiction. An exact shifted high-density return with the older real phase intact, or a direct estimate of the broad \(q\asymp M\) sector, is still missing.
