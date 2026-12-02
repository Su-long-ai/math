# B05 new transfer lemma — 2D cubic high-amplitude bounds control every fixed line slice

**Date:** 2026-12-02  
**Status:** unconditional transfer lemma proved; the external 2D high-amplitude estimate itself remains work in preparation and has not been imported.

## 1. Why the Princeton lead is likely two-dimensional

The Princeton abstract compares the new arbitrary-coefficient result with Wooley's sharp ninth moment for the phase \(\alpha x^3+\beta x\). Wooley's published ninth moment is the two-parameter integral
\[
\int_0^1\int_0^1
\left|\sum_{1\le x\le X}e(\alpha x^3+\beta x)\right|^9\,d\alpha\,d\beta.
\]
Thus the natural interpretation of the announced (ell-infinity,L^9) estimate is a two-dimensional cubic Weyl sum
\[
S(t,\beta)=\sum_{1\le k\le N}a_ke(tk^3+\beta k),
\qquad \|a\|_\infty\le1.
\]
This interpretation is strongly suggested by the cited comparison, but the Princeton abstract does not state the exact operator domain. We retain that uncertainty.

The important point is that a high-amplitude estimate on this 2D torus *can* control a one-dimensional line slice, with a precise transverse loss. This is different from the failed 3D point-to-volume transfer in the preceding external audit.

## 2. Line-slice thickening lemma

Let
\[
S(t,\beta)=\sum_{1\le k\le N}a_ke(\sigma t k^3+\beta k),
\qquad \sigma\in\{-1,1\},
\]
with support contained in [1,N]. Write \(A_1=\|a\|_1\) and \(A_2=\|a\|_2\); in B05, \(A_1\le n\) and \(A_2\le\sqrt n\). Fix any real slope lambda and intercept beta_0. Define
\[
\mathcal H_8(W)=
\int_{\mathbb T^2}1_{\{|S(t,\beta)|\ge W\}}|S(t,\beta)|^8\,dt\,d\beta.
\]
For a dyadic shell on the line,
\[
B_V^\lambda=\{t:V\le |S(t,\lambda t+\beta_0)|<2V\},
\]
we have
\[
\boxed{
\int_{B_V^\lambda}|S(t,\lambda t+\beta_0)|^8\,dt
\ll \frac{N A_1}{V}\,\mathcal H_8(3V/4).
}
\tag{1}
\]

**Proof.** The transverse derivative obeys
\[
|\partial_\beta S(t,\beta)|
\le2\pi\sum_{k\le N}k|a_k|
\le2\pi N A_1
\le2\pi N\sqrt n A_2.
\]
Choose \(\delta=cV/(NA_1)\) with a sufficiently small absolute c. For every t in \(B_V^\lambda\) and every \(|h|\le\delta\),
\[
|S(t,\lambda t+\beta_0+h)-S(t,\lambda t+\beta_0)|
\le V/4.
\]
Hence the shifted value is at least \(3V/4\), and its eighth power is at least a fixed constant times the eighth power on the line. Integrating h over an interval of length 2delta and then t gives
\[
\delta\int_{B_V^\lambda}|S(t,\lambda t+\beta_0)|^8dt
\ll \mathcal H_8(3V/4).
\]
Since delta is comparable to V/(NA_1), (1) follows. The argument is uniform in slope and intercept; the line may wrap around the torus.

For B05's bounded coefficients, \(A_1\le n\), recovering the factor nN/V. If coefficient amplitudes are smaller, the sharper \(NA_1/V\) loss is available.
## 3. Exact reduction of a fixed integer cubic to a line slice

Let
\[
P(x)=a x^3+b x^2+c x+d,\qquad a\ne0,
\]
with integer coefficients. Set
\[
z=3ax+b,\quad
\lambda=9ac-3b^2,\quad
\mu=2b^3-9abc+27a^2d.
\]
A direct expansion gives the exact identity
\[
27a^2P(x)=z^3+\lambda z+\mu. \tag{2}
\]
For all sufficiently large positive x, z has the sign of a. Put k=|z| and sigma=sign(a). Then
\[
P(x)=\frac{\sigma k^3+\sigma\lambda k+\mu}{27a^2}.
\]
The map x to k is injective on this tail, k<=N_P:=O_P(M), and the transformed coefficient sequence is supported on an arithmetic progression with at most n nonzero terms. If the external theorem is stated only on dyadic blocks [N,2N), split this support into O(log M) blocks; the line-slice argument applies blockwise, with only logarithmic losses after the usual dyadic pigeonholing. The finitely many excluded x depend only on P and contribute O_P(1) to F.

Writing t=alpha/(27a²), equation (2) gives, up to a constant phase,
\[
F(\alpha)=S(t,\sigma\lambda t),
\]
with the transformed sparse coefficients. The interval in t has fixed length \(1/(27a^2)\), and \(d\alpha=27a^2dt\). Therefore (1) applies to every dyadic shell of the original fixed cubic, up to a constant depending only on P.

This is the exact polynomial normalization needed for B05: no unproved assumption that a general cubic is a pure cube is used.

## 4. What the unpublished high-amplitude theorem would need to deliver

Combining (1) and (2), for M~n² and N_P~_P M, a sufficient dyadic bound is
\[
\int_{\{|F|\asymp V\}}|F|^8
\ll_P \frac{M A_1}{V}\,\mathcal H_8(cV),
\qquad A_1=\sum_{x\in A}|u_x|\le n.
\]
Thus the sum over high dyadic V is paid at the n^5 endpoint if
\[
\sum_{V\ge n^{2/3}}\frac{M A_1}{V}\,\mathcal H_8(cV)
\ll M^\epsilon n^5. \tag{3}
\]
Equivalently, at a single scale V, a sufficient target is
\[
\mathcal H_8(cV)\ll M^\epsilon\frac{n^5V}{M A_1}.
\]
At M~n² and A_1~n this is \(M^\epsilon n^2V\). The coefficient-norm refinement can improve the threshold if A_1 is smaller.

If only a 2D L^9 bound is available, then
\[
\mathcal H_8(cV)\le (cV)^{-1}\|S\|_{L^9(\mathbb T^2)}^9,
\]
and the line-shell transfer becomes
\[
\int_{\{|F|\asymp V\}}|F|^8
\ll_P \frac{M A_1}{V^2}\|S\|_{L^9(\mathbb T^2)}^9.
\]
This is a weaker fallback; the announced high-amplitude eighth-moment refinement is the more promising input.
## 5. Hybrid closure criterion and import status

The low and high amplitudes now have complementary, exact routes.

**Low amplitudes.** The q=1 case of the translated-comb weak-level estimate gives
\[
|B_V|\ll M^\eta(V^{-3}+nV^{-2}),
\qquad
\int_{B_V}|F|^8\ll M^\eta(V^5+nV^6).
\]
At \(M\asymp n^2\), every dyadic band \(V\le n^{2/3}\) is therefore paid at \(M^\eta n^5\). Summing the O(log n) bands costs only another \(M^{o(1)}\).

**High amplitudes.** After the exact fixed-cubic normalization (2), the line-slice lemma gives
\[
\int_{\{|F|\asymp V\}}|F|^8
\ll_P \frac{M A_1}{V}\,\mathcal H_8(cV),
\qquad A_1=\sum_{x\in A}|u_x|\le n.
\]
Consequently the full scalar endpoint follows if the 2D high-amplitude theorem supplies
\[
\boxed{
\sum_{V\ge n^{2/3}}
\frac{M A_1}{V}\,\mathcal H_8(cV)
\ll M^\eta n^5.
}
\tag{3}
\]
A simple per-band sufficient condition at \(M\asymp n^2\) and \(A_1\asymp n\) is
\[
\mathcal H_8(cV)\ll M^\eta n^2V.
\]
This is the precise theorem target to test against the unpublished Maldague estimate. If the external theorem has a stronger dependence on \(\|a\|_2\) or \(\|a\|_\infty\), use it before replacing \(A_1\) by n.

If the external theorem is only stated on dyadic blocks [N,2N), split the transformed support into L=O(log M) blocks and write F=sum_j F_j. For E_V={|F|>=V}, let G_j={|F_j|>=V/(2L)}. Then E_V is contained in the union of the G_j, and
\[
\int_{E_V}|F|^8
\ll L^8\sum_{j=1}^L\int_{G_j}|F_j|^8.
\]
Indeed, use |sum_j F_j|^8<=L^7 sum_j|F_j|^8, split each F_j into G_j and its complement, and bound
\[
|E_V|\le\sum_j|G_j|
\le(2L/V)^8\sum_j\int_{G_j}|F_j|^8
\]
to pay the low pieces. Thus block-local high-amplitude estimates transfer with only logarithmic losses.

If only a 2D L^9 bound is available, then
\[
\mathcal H_8(cV)\le (cV)^{-1}\|S\|_{L^9(\mathbb T^2)}^9,
\]
and the line-shell transfer becomes
\[
\int_{\{|F|\asymp V\}}|F|^8
\ll_P \frac{M A_1}{V^2}\|S\|_{L^9(\mathbb T^2)}^9.
\]
This is a weaker fallback; the announced high-amplitude eighth-moment refinement is the more promising input.

**Import status.** The line-slice transfer (1), fixed-cubic normalization (2), and hybrid reduction (3) are proved here. The 2D high-amplitude eighth-moment theorem announced at Princeton is not public in this audit, so \(\mathcal H_8\) has no imported bound yet. The published Jeong–Oh/Maldague–Oh 3D estimates remain a separate input and are not substituted for the 2D theorem.
