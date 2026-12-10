# One physical small-doubling container at the high-amplitude endpoint

**Unrestricted scalar eighth moment OPEN.** This is an inverse consequence of the [original positive spectral dyad](https://github.com/Su-long-ai/math/blob/aec59c882016f95dfc1dedd7ba61e5a5313162a5/checkpoints/original-positive-dyad-excess-and-physical-walk-flattening.md) and [real physical overlap bound](support-positive-dyad-physical-high-moment-walk.md). It neither assumes that the chord labels already form a progression nor asserts that the true root scores have subpower doubling relative to their own cardinality. No finite residue group or new Fourier band is used.

Fix a one-sign injective true alphabet \(A\) with \(n\) roots and polynomial height, \(T=T_8(A)\ge n^{5+\delta}\), and \(h=8-\log_nT\). Assume the hereditary ratio inequality of the original checkpoint. Keep its one actual dominant band \(\Omega\) with amplitude \(V\), measure \(\mu\asymp_L T/V^8\), its first-mass positive symmetric dyad \(D\), \(\tau\le c_d\le2\tau\), and original integer probability \(P(d)=r_dc_d/W\). Here \(W\asymp_L V^2\), \(L=n^{o(1)}\), \(P_j=P^{*j}\), \(a_j=\|P_j\|_2^2\), \(e_j=-\log_n a_j\). Put
\[
 \beta=-\log_n\tau,\qquad H=8(1-\log_nV),\qquad
 x_j=h-e_j,\qquad s=\sigma/4>0,\quad \sigma=(1+\gamma)/4 .
\]

## Audit of the nonlocal recurrence

The physical doubled-time feedback gives
\[
  (1+2s)x_{j+1}\le (1-2s)x_j+s(x_{2j}+x_{2j+2})+o(1).
\]
The two key independent identities/bounds are \(x_2=H-4\beta+o(1)\) (the true dyad has \(a_2\asymp_L T/m^4\), \(m\asymp_L V^2/\tau\)) and \(x_j\ge H-2j\beta-o(1)\) (Jensen on the *same* band). For \(j\ge2\), monotonicity gives \(x_{2j},x_{2j+2}\le x_{j+1}\), so in particular \(x_3\le(1-2s)x_2+o(1)\). Combining with the band gives
\[
 \beta\ge \frac{s}{1+4s}H-o(1)
       =\frac{8s}{1+4s}(1-\log_n V)-o(1).
\]
A fixed positive \(H\) cannot actually saturate this weaker coefficient to \(o(1)\): equality would force \(x_3=x_4=x_6+o(1)\) in the \(j=2\) recurrence and \(x_3=(1-2s)H/(1+4s)+o(1)>0\). The next recurrence gives \(x_4\le(1-2s)x_3+o(1)\), contradicting that plateau. This is not itself the inverse theorem. The \(j=1\) recurrence is \((1+s)x_2\le(1-2s)x_1+s x_4+o(1)\), where \(x_1=h-2\log_nV-\beta+o(1)\); it does not justify replacing \(x_1\) by \(x_2\) or demanding high additive-energy density from \(P\) itself.

## A single container, many actual translate subalphabets

If \(V\ge n^{1-\eta}\), write \(n^{O(\eta)+o(1)}\) width for constants independent of \(n,\eta\); each fixed walk horizon below may have its own constant. The following applies, in particular, with \(\eta=o(1)\) at the hardest endpoint.

* There exist actual integer sets \(B\subset X\subset\operatorname{supp} P_4\) and an integer \(z\), with \(|B|,|X|=n^{h+O(\eta)+o(1)}\), \(E(X)\ge |X|^3 n^{-O(\eta)-o(1)}\), and \(|B+B|\le |B|n^{O(\eta)+o(1)}\), such that \(P(z+B)\ge n^{-O(\eta)-o(1)}\).
* Both \(Z=B\) and \(Z=z+B+B\) have at least \(n^{h-O(\eta)-o(1)}\) **different ordinary translations** \(u\) such that the true subalphabet
\[
        A_u(Z)=\{x\in A:f(x)-u\in Z\}
\]
has at least \(n^{1-O(\eta)-o(1)}\) roots and still has \(T_8(A_u(Z))\ge Tn^{-O(\eta)-o(1)}\). This is a statement about numbers of translates, not about those root sets being disjoint or necessarily distinct.
* The symmetric original chord cut \((z+B)\cup(-z-B)\) alone carries \(Tn^{-O(\eta)-o(1)}\) genuine unweighted four-chord octets of the dyad. For each fixed \(j\), one corresponding \(j\)-fold sum/difference set of \(B\), up to translation, captures \(n^{-O_j(\eta)-o(1)}\) mass of the *same* \(P_j\) and has cardinality \(\le n^{h+O_j(\eta)+o(1)}\).

**Physical high-energy level.** The number of directed chords gives \(m\le n^2\), hence \(0\le\beta\le H/4+o(1)\). By the exact \(x_2\) and Jensen, for each fixed \(j\ge2\) one has \(a_j=n^{-h+O_j(\eta)+o(1)}\). Also \(\|P_4\|_\infty\le a_2\) by Cauchy in \(P_4=P_2*P_2\). Split \(P_4\) into positive dyadic levels and write an individual level as \(q_X\), ranging between \(u\) and \(2u\) on its support \(X\). There are only polynomially many physical integer bins, since the roots have polynomial height. Discard coefficients below \(n^{-C}\) with \(C\) sufficiently large: their \(L^4\) Fourier norm to the fourth is at most \(n^{-C}\) by \(\|q\|_2^2\le n^{-C}\|q\|_1\) and \(\|\hat q\|_\infty\le1\). Minkowski on the ordinary circle, with \(\|\widehat P_4\|_4^4=a_8\), gives some genuine level for which
\[
      u^4 E(X)\gg_L a_8 .
\]
Indeed \(\|\widehat q_X\|_4^4\le(2u)^4 E(X)\) by positive integer expansion. Because \(E(X)\le |X|^3\) and \(u|X|\le1\), this implies \(u\gg_L a_8\). Together with \(u\le a_2\) these bounds give the claimed size and energy density. More generally the same proof selects such levels from every fixed \(P_j\), \(j\ge4\), using \(\|P_j\|_\infty\le (a_{\lfloor j/2\rfloor}a_{\lceil j/2\rceil})^{1/2}\). It does not extrapolate to \(P_1\) or \(P_2\).

**Return to unmodified physical edges.** Apply [Reiher--Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) to \(X\) with \(K=|X|^3/E(X)\), and then the usual Plünnecke--Ruzsa sum bound, to get \(B\subset X\) of size \(\gg K^{-1/2}|X|\) with \(|B+B|\ll K^8|B|\). The polynomial dependence is necessary here; a qualitative BSG theorem would not suffice. The selected dyadic height gives \(P_4(B)\ge u|B|\ge n^{-O(\eta)-o(1)}\). Since \(P_4(B)=\sum_w P_3(w)P(B-w)\), some \(z=-w\) has the asserted mass. Positivity now gives the original band mean \(W P((z+B)\cup(-z-B))\) on the symmetric cut's own physical chord polynomial. Jensen gives the third-bullet octet count. For every fixed \(j\), select all \(j\) walk steps in \(z+B\); positivity gives mass at least \(P(z+B)^j\) on \(jz+jB\) and Plünnecke--Ruzsa gives its size bound. One may alternatively mix signs because \(P\) is symmetric. This does not claim independent original roots between the walk steps.

**Many genuine root blocks retain almost the original exponent.** For finite integer sets \(U,Y\) the original positive physical shift inequality *before* estimating their root intersections is
\[
 \sum_dP(d)|U\cap(Y-d)| \ll_L (S_U S_Y)^{1/2},\qquad
 S_Z=\sum_u (T_8(A_u(Z))/T)^{1/4}.
\]
Take \(U=B,\ Y=z+B+B\). For every \(d\in z+B\), the overlap is \(|B|\). Thus \(S_U S_Y\ge n^{2h-O(\eta)-o(1)}\). Also \(S_Z\le\sum_u |A_u(Z)|/n=|Z|\le n^{h+O(\eta)+o(1)}\) by heredity, so separately \(S_Z/|Z|=\lambda_Z\ge n^{-O(\eta)-o(1)}\).

Let \(b_u=|A_u(Z)|/n\). Retain those \(u\) with \((T_8(A_u(Z))/T)^{1/4}\ge(\lambda_Z/2)b_u>0\). The deleted summands total \(\le\frac12 S_Z\), and each retained summand is at most \(b_u\). Hence at least \(S_Z/2\ge n^{h-O(\eta)-o(1)}\) distinct \(u\)'s survive. Moreover heredity says each retained \(b_u^\sigma\ge\lambda_Z/2\). The displayed inequality and this lower bound on \(b_u\) prove both their physical size and their true eighth-moment lower bound. There is no assumption that BSG happens to keep the intersection with an already chosen physical root block.

## Remaining receiver

In the endpoint \(V=n^{1-o(1)}\) this places the excess in genuine integer containers of subpower doubling, cardinality \(n^{8-\log_nT+o(1)}\), with many power-retaining translates on the actual cubic. This is stronger than just polynomially many spectra or a flat measure: it supplies a single ordinary additive structure within which one must now bound the true cubic fourth-sum count, ideally using the number of retaining translates or the fact that \(B\) is supplied by four true chord steps. The established [rank-one aperture](https://github.com/Su-long-ai/math/blob/517c6a77a771cfd1106d60ee2e6e2380d42b76b3/checkpoints/original-positive-chord-progression-hua-aperture.md) is not an inverse theorem for arbitrary small-doubling sets, and the polynomial BSG step does not give a short rank-one cover. No such cover, larger-rank cubic upper bound, or unrestricted conclusion is assumed.
