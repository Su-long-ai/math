# Seventh stratum with stationary doubled ninth heads

**Supplied surfaces only; not an unrestricted moment.** In the [seventh-stratum footprint](https://github.com/Su-long-ai/math/blob/2700a4bee86010fb2c3c31727a00d8bfc2f927ab/checkpoints/original-seventh-eighth-double-ninth-footprints.md), assume the class is seven, all four heads are doubled ninths, and the remaining stationary top is
\[
 P_7=\Pi R_3,\qquad \Pi=\prod X_j,\qquad
 R_3=\sum_j c_j\prod_{k\ne j}X_k .
\]
Here \(\Pi R_3\) is a section of the Fermat surface at \(t=0\), and at least two \(c_j\ne0\). The other seventh footprints and nonstationary heads are excluded in the cited argument via the Fermat curve and true quadratic-base arithmetic. Sections 1–2 remove the multi-nonzero case and §3 deals with the single nonzero coefficient. No supplied cut is obtained from the original score excess.

## 1. Exact two leading cubics in a clean head

Call a head \(i\) clean when \(c_i\ne0\). Put \(S_i=\prod_{j\ne i}X_j\) and \(R_i=(R_3-c_i S_i)/X_i\), a square-free quadratic in the three remaining coordinates. In the blow-up pencil the stationary boundary at this head is
\[
             (c_i x_i+\tau_i)S_i^2.
\]
Indeed the first \(X_i\)-normal coefficient of \(P_7\) is \(c_i S_i^2\), and nonconstant first normal ratio would have been paid. Hence \(P_6|_{E_i}=\tau_i S_i^2\), where \(E_i=\{X_i=t=0\}\cap X_H\). Both conjugate normalized components have boundary \(S_i\), not just a curve of the same degree: each is a cubic section, the fixed divisor divides evenly, and the square-free coordinate product has exactly the three reduced triples. Use the same pure-cube gauge in both factors.

Every quadratic Stein base is unramified over \(x=\infty\) in this multi-clean case. For any head \(j\), choose another clean \(i\ne j\). At the nine smooth and transverse infinity points on the geometric generic ninth component of head \(i\), the three with \(X_j=0\) give finite \(x_j\) and the other six give simple poles. A map to the \(j\)-th base exists by coordinate independence. A quadratic cover ramified over infinity would make every pole of its raw coordinate even on that ninth curve, contradicting the simple poles. Bases of genus zero may be discarded by the existing quadratic-profile arithmetic; hence every base under consideration has positive genus.

Write the norm relation at a clean head \(i\) as
\[
 \lambda_i Q_i^{\pm}=G_i\pm\sqrt{\Delta_i}L_i,\qquad
 \lambda_i P=G_i^2-\Delta_i L_i^2,\qquad
 \lambda_i=c_i x_i+\tau_i .
\]
The finite coefficient valuation argument is exactly [the invariant-boundary norm calculation](https://github.com/Su-long-ai/math/blob/2601402fd704951f49b116479114f0a7c02ba013/checkpoints/original-d8-invariant-elliptic-two-clean-heads.md#2-a-nonzero-residual-diagonal-makes-another-degree-four-exception). In particular both factors are normalized by the same boundary \(S_i\), their pooled finite pole divisor has degree at most one, and \(G_i,L_i\) have polynomial coefficients in the pure-cube gauge. At infinity the cubic boundary of each factor gives growth at least three on setting the other raw variables to \(Y=x_i\widetilde Y\). Since \(P/\lambda_i\) has growth six and the scaled Fermat equation is integral, multiplicativity gives growth exactly three for both. Thus \(\deg G_i\le4\), \(\deg L_i+m\le4\) with \(m=\deg\Delta_i/2\ge2\). Here \(m\) is an integer (the base is unramified at infinity).

The anti-invariant term must reach the leading degree: otherwise \(c_i X_iP_7\) is a square, whereas along \(E_j\) for a different clean head \(j\) it has odd multiplicity one. The two degree-four leading norm factors then differ by a section divisible by \(X_i^m\), and their product has \(X_i\)-valuation two. Unequal valuations would force both at least two, impossible. Hence both leading factors have \(X_i\)-valuation one. Dividing by the initial scalar \(c_i X_i\) of \(\lambda_i\), the actual cubic leading forms \(U^\pm\) of the two \(Q_i^\pm\)'s satisfy
\[
 U^+U^-=S_i R_3/c_i,\qquad
 U^\pm=S_i+X_i V^\pm .
\]
Here \(V^\pm\) are quadratic; the second equality follows by the shared normalized boundary on \(E_i\) modulo the cubic equation. Cancel the common factor \(X_i\) after expanding:
\[
 S_i(V^++V^-)+X_i V^+V^-= S_i R_i/c_i.
\]
For every remaining slot \(j\), the prime divisor \(E_j\) forces \(X_j\) to divide one of \(V^\pm\). This means actual polynomial divisibility for a quadratic (there is no Fermat relation of degree two). If both \(V^\pm\) are nonzero, one must contain two of the three \(X_j\)'s. Rename to write \(V^+=A X_j X_k\), \(V^-=X_l B\) for \(A\ne0\) and \(B\) linear. After dividing by \(S_i\), the identity becomes
\[
 A X_jX_k+(X_l+A X_i)B=R_i/c_i .
\]
The right side has no \(X_i\). The \(X_i^2\) coefficient first forces \([X_i]B=0\), and the remaining \(X_i\)-coefficients force \(B=0\), contradiction. Consequently one \(V\) is zero and the other is \(R_i/c_i\). Name the branches accordingly:
\[
                  U^+=S_i,\qquad U^-=R_3/c_i .                         \tag{1}
\]
Since at least one other \(c_j\ne0\), \(R_i\ne0\) and has no \(X_i\)-factor. The two leading degree-four norm factors therefore differ by a nonzero scalar multiple of \(X_i^2R_i\); hence \(m=2\) and every clean base is elliptic.

## 2. Subleading diagonal vanishing and the same bilinear contradiction

Both scaled cubics in (1) have zero \(X_i X_k^2\) coefficients in unanchored slots. Thus the \(X_k^2\) coefficient in the actual \(Q_i\) has no pole at either infinity: a possible pole was at most simple and its slope is exactly that missing coefficient. The pooled finite pole budget has degree one since \(\lambda_i\) is linear. This coefficient is therefore constant on the elliptic base, by Riemann–Roch or the impossibility of a nonconstant degree-one map.

Let \(C_i^+\) be the homogeneous degree-two subleading coefficient of the branch whose leading form is \(S_i\). It is an honest quadratic: the degree-three \(Y\) part of the normalized \(Q_i\) is exactly the fixed \(S_i\), so no negative \(X_i\)-power can enter this next degree from that part. At the following degree the product is computed modulo the Fermat equation, since the ambient homogeneous score is \(\sum X_j^3+\kappa t^2\sum X_j-Ht^3\) and has no \(t\)-linear term. For a different clean head \(j\), \(S_i=0\) along \(E_j\). Thus in the degree-six term of \(P=\lambda_i Q_i^+ Q_i^-\), the only term surviving there is
\[
                        P_6|_{E_j}=X_i C_i^+c_j S_j.
\]
Here we used \(R_3|_{E_j}=c_j S_j\). Compare the stationary first normal at \(j\), \(P_6|_{E_j}=\tau_j S_j^2\), and cancel the nonzero sections \(X_i S_j\) on the integral curve. This gives
\[
                       C_i^+|_{E_j}=
                 (\tau_j/c_j)\prod_{k\ne i,j}X_k.
\]
This quadratic equality has no Fermat ambiguity. It kills the two pure-square coefficients in the unanchored slots on this branch at infinity; their constancy on the elliptic base kills each everywhere. The same holds with \(i,j\) interchanged.

The clean pair therefore satisfies exactly the assumptions of [the two genuine bilinear sections argument](https://github.com/Su-long-ai/math/blob/2601402fd704951f49b116479114f0a7c02ba013/checkpoints/original-d8-invariant-elliptic-two-clean-heads.md#3-two-genuine-bilinear-sections-cannot-share-all-three-completions): the maps between the two selected bases have three geometric generic completions, and the remaining equations have nonzero mixed bilinear terms and no respective diagonals. For the remaining base in that argument only its positive genus matters, which here was ensured by the same true anchor arithmetic. That contradiction completes the multi-clean stationary seventh-stratum exclusion. 
## 3. One nonzero normal coefficient

This final argument is from the independent sparse-lifting line. Scale the sole clean coefficient \(c_1\) to one. Thus, writing \(X_1=x\) and the other three homogeneous coordinates as \(u,v,w\),
\[
                      P_7=x u^2 v^2 w^2 .
\]
By the [parity gate](https://github.com/Su-long-ai/math/blob/2700a4bee86010fb2c3c31727a00d8bfc2f927ab/checkpoints/original-seventh-eighth-double-ninth-footprints.md#2-eighth-stratum-a-parity-gate-at-infinity), whose argument uses only the odd degree-nine fibre and applies equally here, at least two of the three zero-normal heads are unramified over infinity; call them \(u,v\). All remaining bases have positive genus by the arithmetic payment.

At head \(u\) the first normal boundary is constant in the raw head, since \(c_u=0\). The boundary product map has pullback \(O(1,1)\), so each normalized boundary factor is projectively constant. Its conjugate is the same normalized cubic over \(\mathbb C\). Thus the norm scalar is constant. After absorbing it, use \(P=Q^+Q^-\) with \(Q^\pm=G\pm\sqrt{\Delta}L\). The usual finite valuation argument gives polynomial \(G,L\), and the growth levels of the two factors at the split infinities are three and four: the normalized boundary provides at least three, their sum is seven, and growth is integral. In particular \(\deg G\le4\) and \(\deg L+m\le4\), \(2m=\deg\Delta\) even with \(m\ge2\). Exactly one degree-four leading factor is nonzero; it is divisible by \(u^m\) since the other leading degree-four factor cancels. The product's \(u\)-exponent is two, so \(m=2\), the higher factor contains \(u^2\), and the lower degree-three factor has no \(u\)-factor. Both are coordinate monomials as sections, since their product has only those coordinate divisors.

The low cubic monomial must contain each of \(x,v,w\). Otherwise that missing coordinate never vanishes at any infinity point of the true ninth component (the coordinate-zero triples on the Fermat boundary are disjoint), and its pole divisor on the normalization has full degree nine. This is impossible because the raw coordinate factors through its quadratic Stein base, so the degree must be even. Therefore the low top is \(xvw\) and the high top is \(u^2vw\), with the leading scalars fixed by normalizing the common boundary. Choose branches and discriminant scale so that
\(\sqrt{\Delta}=u^2+p u+q+O(u^{-1})\) on the high branch and \(L_2=vw/2\).
Since \(Q_{\rm high}=Q_{\rm low}+2\sqrt\Delta L\), its degree-three term is
\[
                   xvw+2u^2 L_1+p u v w .
\]
The degree-six product term is the degree-four high term times the degree-two low term, plus the degree-three high and low terms multiplied together. There is no correction from the ambient equation at this order. On \(E_u\) it is consequently \((xvw)^2\ne0\). But on using zero-normal head \(v\) instead, the degree-four high term \(v^2uw\) and degree-three low term \(xuw\) are both divisible by \(u\), so the same \(P_6|_{E_u}\) is zero. The Laurent expansions can be restricted at \(u=0,v\ne0\); their only possible denominators are powers of \(v\). This contradiction completes the single-coefficient case.

Together with the previously proved nonstationary and mixed footprints, this excludes the seventh supplied stratum under the attached critical-height true-root transfer. It is theoretical; no new finite computation is claimed.