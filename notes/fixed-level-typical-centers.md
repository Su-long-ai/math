# Specified true fixed levels over a family of integer placements

This combines the genuine opposite-pair discriminant with actual fixed-level counting. It is not a uniform supremum over levels or an all-centers theorem. Let \(B\subset[0,H]\cap\mathbb Z\), \(|B|=n\), and consider positive physical roots \(C+Dj\) for \(j\in B\), \(C\in[X,2X]\cap\mathbb Z\), \(D\ge1\) fixed with \(DH\ll X\). Take a fixed depressed score \(P(x)=x^3+\kappa x\); the constants below may depend on the fixed \(\kappa\). In particular we may take X large enough that the physical branch is positive and monotone. Height bounds throughout are polynomial in X. If \(\lambda\ne0\) is specified before varying C, write \(c_\lambda(C)\) for all honest ordered representations of \(\lambda\) as positive pair score minus a negative pair score, using these actual roots.

## A. A fixed nonzero level, possibly on a short center window

If \(D\nmid\lambda\), there are no representations. Otherwise set \(D_0=\gcd(D,|\lambda/D|)>0\), and restrict to centers \(C\) with \(\gcd(D_0,3C^2+\kappa)\le G\). For any subinterval \(I\subset[X,2X]\) of length L, the sum of \(c_\lambda(C)\) over these centers in \(I\) is
\[
 \ll_\eta X^\eta\left[
     (1+L)n+n^2\left(1+\frac{G}{D_0}
                \left(\frac{D H^2}{X}
                           +\frac{|\lambda| L}{D X^3}\right)\right)
                       \right].
\]
The term \((1+L)n\) pays all repetitions; for distinct roots and nonzero ordinary index defect the sharper second term applies by itself.

Write \(H_1,K,L_3\) for the signed first three moments of the four *indices*. The exact level condition and a rational center root give
\[
 (3C^2+\kappa)H_1+3CDK+D^2L_3=\lambda/D,\qquad
 v=6CH_1+3DK,\qquad
 v^2=D^2(9K^2-12H_1L_3)-12\kappa H_1^2+12H_1\lambda/D .
\]
If \(C_0\in I\), the widths \(|K|\le2H^2,\ |L_3|\le2H^3\) imply that \(H_1\) lies within
\[
 W_I\ll {D H^2}/{X}+{|\lambda| L}/{(D X^3)}
\]
of \(\lambda/(D(3C_0^2+\kappa))\). This is a translated window, not an absolute magnitude restriction. At a center with \(g=\gcd(D_0,3C^2+\kappa)\), reduction modulo \(D_0\) forces \(D_0/g\mid H_1\). Enumerating divisor-many \(g\le G\) gives \(O_\eta(X^\eta(1+G W_I/D_0))\) allowed integers \(H_1\) across the entire group, even while C varies.

Opposite repetition costs \(O(X^\eta n)\) at each C by cancelling and factoring the known nonzero binary difference. Same-side repetition costs \(O(X^\eta n)\) by selecting the doubled root then factoring the two remaining same-sign cubic values (their sum is positive on the fixed tail; its ordinary sum is a divisor and determines the pair product). If \(H_1=0\), the physical sides have the same positive ordinary sum \(s\), and \(\lambda=-3s(ab-cd)\) for the physical roots. Choose divisor-many s, then factor the nonzero difference \((a-b)^2-(c-d)^2=-4(ab-cd)\). Thus this case costs \(O(X^\eta)\) at each C. No exceptional average term of order \(n^3\) is required in the distinct, nonzero-\(H_1\) case.

Pin two actual indices of opposite sign, with moments \(h,k,\ell\), and write \(x,y\) for the exposed-to-be-determined opposite pair, \(\delta=x-y,\ u=x+y\). Here \(H_1=h+\delta,\ K=k+\delta u,\ L_3=\ell+\delta(3u^2+\delta^2)/4\). The same exact square completion as in the homogeneous score case gives
\[
 (hv)^2+9h\delta D^2(hu-k)^2=h(h+\delta)\mathcal F,
 \quad
 \mathcal F=D^2(9k^2-12h\ell-3h\delta^3)
              -12\kappa h(h+\delta)+12h\lambda/D.
\]
Here both h and δ are nonzero for every opposite pairing of four distinct roots. Crucially, one can choose a genuine opposite pair with \(\mathcal F\ne0\). After using the true full level identity the same \(\mathcal F\), as a function of the selected opposite pair (x,y) for this one fixed completed block and center, equals
\[
 v^2-6v(x-y)(2C+D(x+y))
       +9H_1(x-y)(2C+D(x+y))^2.
\]
In the \(2\times2\) grid of its two positive and two negative indices, reduce by the two monic quadratics vanishing on the respective roles. The coefficient of \(xy\) in the resulting bilinear polynomial is precisely \(9H_1^2D^2\): only \(9H_1 D^2(x^2y-xy^2)\) contributes, with the multiplier equal to the difference of the two ordinary side sums \(H_1\). It is nonzero, so the polynomial cannot vanish on all four grid points. We can count the union of the four choices of the nonsingular pair.

For each choice of pins and allowed \(\delta=H_1-h\), the nonzero binary norm bounds \((v,u)\) by \(O_\eta(X^\eta)\), uniformly in definite, split or indefinite cases. This is an honest integer norm; recover the two actual indices from \((u,\delta)\) and recover C uniquely from \(v=6CH_1+3DK\). There are at most \(n^2\) pins. This proves the estimate.

At \(X\asymp n^2\) and \(I=[X,2X]\), unit pitch and \(H\ll n^{3/2}\), each specified \(|\lambda|\ll n X^2\) has mean \(O_\eta(X^\eta n)\) and hence a target-scale bound \(c_\lambda(C)\le X^{\eta'}n\) at all but a power-small fraction, for each fixed \(\eta'>0\) (choose intermediate \(\eta\) smaller). For general D, the retained-gcd group allows \(|\lambda|\ll D D_0 n X^2/G\) provided \(G D H^2/(D_0 X)\ll n\). The high-gcd centers are bounded separately by the fixed derivative quadratic congruence from the all-cubic fixed-pitch placement proof. No simultaneous assertion over all λ is implied.

**Limit of the localization.** At the large levels \(|\lambda|\asymp D X^2 H\) with \(H\gg n\), shrinking I alone does not supply the target. After dividing by L the literal drift term still contributes \(O_\eta(X^\eta n^2G|\lambda|/(D D_0 X^3))\), independent of L. Ignoring it would treat different actual placements as if they predicted the same ordinary defect.

## B. An anchored actual large level, generally much sharper

For any one ordered actual index block \(z_0\in B^4\) specified before varying C, with nonzero actual cross resultant \(R_0\), let \(\lambda(C)\) be its actual translated score. It may be of order \(DX^2H\), the full macroscopic scale. On centers with \(g(C)=\gcd(D,3C^2+\kappa)\le G\), one has
\[
 \sum_{\substack{X\le C\le2X\\g(C)\le G}} c_{\lambda(C)}(C)
       \ll_\eta X^\eta\bigl[X+n^2(1+G H^2/X)\bigr].                  \tag{A}
\]
Thus for unit pitch \(X\asymp n^2\), each prespecified anchor has mean \(O_\eta(X^\eta(1+H^2/n^2))\), in particular subpower for a bounded-density index interval H=O(n). This is not simultaneous pointwise over all anchors. But summing (A) linearly over anchors does give the corresponding full moment *mean*.

### B1. Genuine shifted ordinary defect and nonzero case

Let \(H_0,K_0,L_0\) be the three signed index moments of the anchor and let \(H'=H_1-H_0,\ K'=K-K_0,\ L'=L_3-L_0\) for the actual potential partner. Then
\[
     (3C^2+\kappa)H'+3CDK'+D^2L'=0 .
\]
Hence \(|H'|\ll D H^2/X\) and \(D/g(C)\mid H'\). Across all retained centers, \(H'\) has a menu of at most \(O_\eta(X^\eta (1+G H^2/X))\) integer values by counting with divisor-many g. This difference of actual moments eliminates the drift term from section A without approximating or replacing the actual scalar score.

First consider four-distinct partners, \(H'\ne0\) and \(H_1\ne0\). Use section A's discriminant with total moments \(H',K',L'\), \(v=6CH'+3DK'\), and adjusted two-pin moments \(h=H_{\rm pins}-H_0,\ k=K_{\rm pins}-K_0,\ \ell=L_{\rm pins}-L_0\); its level term is now 0. Its same formula on the actual grid is
\[
 \mathcal F(x,y)=v^2-6v(x-y)(2C+D(x+y))
            +9H'(x-y)(2C+D(x+y))^2 .
\]
Reducing modulo the two genuine grid quadratics gives mixed coefficient \(9H'D^2H_1\), not \(9(H')^2D^2\). It is nevertheless nonzero in the current branch. So some actual opposite pair has \(\mathcal F\ne0\). For its \(h\ne0\) cases, the nonzero norm bounds the two remaining roots and C at subpower cost for each n² pins and allowed \(\delta=H'-h\). If the selected pair has \(h=0\), the pinned opposite gap exactly equals \(H_0\), so there are at most n such pin choices. For each allowed \(H'\) the remaining \(\delta=H'\) has at most n actual pairs; each completed tuple has at most two centers since \(H'\ne0\). This also costs \(O_\eta(X^\eta n^2(1+G H^2/X))\).

When the partner's true \(H_1=0\) and \(\lambda(C)\ne0\), the elementary equal-positive-sums/nonzero cubic difference divisor calculation in section A applies pointwise, regardless of \(H_0\). The anchor score polynomial has at most two zero centers, since \(H_0=K_0=L_0=0\) would imply \(R_0=0\). At those at most two centers use \(c_0(C)\ll_\eta X^\eta n^2\), the binary sum divisor fourth bound. Thus these branches cost \(O_\eta(X^\eta (X+n^2))\), even when the shifted \(H'\) stays nonzero.

### B2. Vanishing adjusted ordinary defect; an additional true divisor, not a count of all triples

Suppose \(H'=0\) and \(r=K'\ne0\). Fix the actual unexposed opposite pair \((x,y)\) from the completed tuple, and use the same adjusted pins \(h,k,\ell\) as above, so \(\delta=x-y=-h\ne0,\ u=x+y=(r-k)/\delta\). The exact linear-in-C level equation \(3Cr+D L'=0\) gives
\[
       r(12\delta C-6Dk+3Dr)=-D(4\delta\ell+3k^2+\delta^4).        \tag{B}
\]
The right side is known from the two pins alone and the chosen role slots, not from u or C. When nonzero, it supplies divisor-many signed r, hence u, both actual remaining indices, and C (unique since \(r\ne0,\delta\ne0\)).

This known right side cannot vanish for both choices \(y\ne y'\) of the two actual negative endpoints with a fixed positive x on a four-distinct block. If it vanishes for one, the nonzero r and the linear factor in (B) imply
\[
 r=2\delta(2C/D+u)=2[(C/D+x)^2-(C/D+y)^2].
\]
Since \(C/D+y>0\) and the square function is injective there, the two distinct y cannot give the same r with x fixed. Thus at least one genuine opposite pair selects the nonzero divisor case. Union over the bounded role choices costs \(O_\eta(X^\eta n^2)\) across *all* centers. This is strictly stronger than spending \(n^3\) on the ordinary-defect-zero order slice.

If \(H'=K'=0\), then \(L'=0\) at every counted tuple. Both blocks have the exact three common index moments and hence the same nonzero index resultant \(R_0\). The fixed-resultant divisor theorem gives \(O_\eta(X^\eta)\) such index tuples in total, each allowed in all X centers. This contributes \(O_\eta(X^{1+\eta})\).

### B3. Marked repetitions across placements, not independently at every center

Opposite repetition cancels a single common index, chosen in n ways. The remaining positive and negative index chord must have its exact ordinary difference in \(H_0\) plus the above short menu for \(H'\). Given its difference, choose its first endpoint in n ways. Each completed tuple has at most two valid centers: if the shifted level polynomial vanished identically, all three exact index moments would match the anchor, contradicting that this partner has zero resultant and \(R_0\ne0\). This pays the repetitions over the center group by the same \(n^2\)-times-short-menu bound. For a same-side repeat, choose the repeated root and one opposite root in n² ways; the ordinary menu determines the remaining root. Again there are at most two centers unless all three index moments agree, and that already paid divisor-sized fibre from B2 then applies. These arguments count the actual memberships and do not just truncate the ambient integer interval at each center separately. Together B1–B3 prove (A).

### B4. Full averaged eighth consequence

At unit pitch \(X\asymp n^2\) (and fixed \(\kappa\)), sum (A) over all \(O(n^4)\) anchors with nonzero cross resultant. Anchor blocks with zero resultant impose one true opposite-root repetition in the eight-variable equality. After cancelling any such pair their total contribution at a given C is at most \(O(n E_{6}(C))\). The already verified average sharp sixth bound for typical-parameter index spans \(H\ll n^{3/2}\) (see all-cubic fixed-pitch placement, including its direct first moment estimate at unit pitch and the ordinary-zero sixth slice) controls their summed mean by \(O_\eta(X^\eta n^4)\). The mean of the full eighth is consequently
\[
       \frac{1}{X}\sum_{X\le C\le2X}E_8(C)
               \ll_\eta X^\eta n^4(1+H^2/n^2).
\]
The estimate is for a fixed index set and actual centers, not arbitrary shifts or a set chosen after seeing C. For \(H\ll n\) it has the sharp diagonal scale, and for \(H\le n^{3/2-\sigma}\) it gives a power saving below the fifth scale at fixed \(\sigma>0\), after allocating intermediate exponent loss and Markov. The worst prescribed placements and sparse sets not in this translated-index model remain unproved.

**Actual index difference support.** In section A let \(\mathcal H_I\) be the genuine allowable pitch-and-center set of ordinary integers \(H_1\), and \(V=B-B\). Its nondeleted count can be kept in the sharper form
\[
 X^\eta \sum_{h\in V} r_B(h)\,\bigl|(\mathcal H_I-h)\cap V\bigr|,
 \qquad r_B(h)=|\{(x,y)\in B^2:x-y=h\}|.
\]
Indeed the pins have their actual gap h, and the remaining genuine opposite gap \(\delta=H_1-h\) must itself lie in V before applying the binary norm. In particular if \(|B-B|\ll_\eta X^\eta n\) with \(X\asymp n^2\), this gives the mean \(c_\lambda\ll_\eta X^\eta n\) for *every individually specified* nonzero level at any size, even when the ambient width H is much larger than n. This condition is on actual ordinary supports rather than ambient lengths, and is not guaranteed for general sets. Simply shifting the coordinate origin to make C vary while changing B by the opposite shift does not convert any fixed set to the averaged model: \(h,\delta,hu-k\), and \(6CH_1+3DK\) are then invariant (up to the harmless normalization by D), so the key finite number of centers per fixed complete index tuple is lost.
