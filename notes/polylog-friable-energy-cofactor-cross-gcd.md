# Retain the genuine cofactor: an exact cross-gcd receiver

2026-12-15 UTC · **Receiver and diagonal are proved; full energy bound is open.**

Fix the smooth cutoff \(y=(\log X)^{3/2}\) throughout, including when a height decreases. Let \(A=F_X\) or any dyadic subset of the positive smooth integers, \(n=|A|\), \(E=E^+(A)\). Write \(\Psi(V)\ll X^{o(1)}V^{1/3}\) from Rankin, with the uniform subpower loss in the ambient \(X\).

## 1. Complete integer receiver, not a second loose alias estimate

Set \(Q=(3X)^{1/5}\). Use the bank \(\mathcal Q\) of all genuine smooth integers \(q\in[Q,yQ]\) and \(U_q=\{u\le X/q:P^+(u)\le y\}\); \(m_q=|U_q|\). Every \(x_4\in A\) has some actual divisor in \(\mathcal Q\) by greedy accumulation of its prime factors. The \(q^5\)-grid has modulus exceeding \(3X\), so the original congruence \(x_1+x_2-x_3=q u\pmod{q^5}\) is the integer equality at the stated heights; one can simply work over the integer torus. Including every \(u\in U_q\) is an upper bound without replacing it by its residue class alone.

Write \(r_A(h)=\#\{x-z=h:x,z\in A\}\) and \(r_{U_q}\) likewise. The exact marked count \(C_q\) and mixed second moment \(B_q\) satisfy
\[
 C_q^2\le E B_q,\qquad
 B_q=\sum_{v\in\mathbb Z}r_A(qv)r_{U_q}(v),\qquad
 E\le|\mathcal Q|\sum_{q\in\mathcal Q}B_q .
\]
Indeed use Fourier Cauchy in \(S_A^2\) and \(S_A\,\overline{S_{U_q}(q\theta)}\), then \(E\le\sum C_q\) and one more Cauchy. This keeps a second true marked cofactor in the receiver; these two marked roots need not both belong to the original quartet. If one instead works with the full stock up to \(X\), permute/sign-swap the largest root into the fourth role and pay a bounded symmetry factor; the all-small sector is smaller and is not claimed absent.

The term \(v=0\) in the sum over \(q\) is at most
\(n\sum m_q\ll X^{2/3+o(1)}\).
For \(v\ne0\), split \(r_{U_q}(v)=1_{\{r_{U_q}(v)>0\}}+(r_{U_q}(v)-1)_+\).
The first part costs at most
\[
 X^{o(1)}E^{1/2} X^{1/3}Q^{-1/6}
\]
before the outer \(|\mathcal Q|\). In fact \(\sum_{q,v\ne0}r_A(qv)^2\le X^{o(1)}E\), since a nonzero gap has only \(X^{o(1)}\) distinct divisors; and \(\sum_q m_q^2\le X^{2/3+o(1)}Q^{-1/3}\). After the outer bank and Young's inequality, this first part is absorbed at the same scale as the zero-gap contribution, \(X^{2/3+o(1)}Q^{1/3}=X^{11/15+o(1)}\). Thus the unresolved obstruction concerns repeated, genuine cofactor gaps, not the unavoidable nonzero first representation.

For example the following sufficient estimate, for fixed \(\epsilon>0\), would close this receiver:
\[
 \sum_{q\in\mathcal Q}\sum_{v\ne0}r_{U_q}(v)(r_{U_q}(v)-1)
       \ll E\,Q^{-2/3-\epsilon}.
\]
This follows by the same raw-gap bound and \((r-1)_+^2\le r(r-1)\). It is **not proved** and can be stronger than necessary.

## 2. Equal actual gcd is paid; the remaining correlation is crossed

Use the fixed-cutoff extremal envelope in the [primitive-envelope note](polylog-friable-energy-primitive-envelope.md), on a hypothesized excess with \(\beta\) near \(3/4\), so \(E_{\mathrm{full}}(X/d)\le E_{\mathrm{full}}(X)d^{-\beta}\) throughout the selected height. Below, write \(E_*=E_{\mathrm{full}}(X)\) for this envelope value, **not** \(E(A)\) for an arbitrary dyadic subset. The equal-actual-gcd part of \(\sum B_q\) has actual \(\gcd(x,z)=\gcd(q u,q v)=d\), so \(q\mid d\). For fixed \(d\), divide all four roots by \(d\) to majorize it by \(E_{\mathrm{full}}(X/d)\); summing at most \(\tau(d)\) labels gives \(\ll E_* Q^{1/3-\beta+o(1)}\). This is absorbably small after the outer bank for every \(\beta>2/3\). The same calculation on the marked side only, simply from both scaled roots being multiples of \(q\), gives squared-budget \(\sum_q E_{\mathrm{full}}(X/q)\ll E_* Q^{1/3-\beta+o(1)}\). The raw side loses only the divisor bound; Cauchy gives \(E_*Q^{(1/3-\beta)/2+o(1)}\), which falls short by \(Q^{1/8+o(1)}\) including the outer bank at \(\beta=3/4\).

A sufficient alternate target is a bound \(E_*Q^{-\gamma+o(1)}\) on the marked **raw squared gaps** eligible for repeated genuinely opposite-gcd partners, where \(\gamma>1-\beta\). Specifically for each \((q,h)\) use only raw pair-gcd bins that can meet an unequal marked gcd bin with a proper repeated \(h/q\); majorize their sum of counts by a single function of \((q,h)\), square, then sum. An upper on this actual restricted raw square (or on the larger unrestricted marked raw square) combined with the marked budget above is absorbably small. Be careful that a statement merely bounding the number of distinct gaps does not bound this weighted square.

The external lower-digit grid \(qr>2X\) gives the same exact equality with a shorter \(q\) and arbitrary auxiliary \(r\). For \(q\asymp X^{1/3+o(1)}\), if the native raw mod-\(q\) second moments are at diagonal/small-volume scale, keeping one raw Fourier factor at most \(n^{7/12-\epsilon}\) on the relevant nonexceptional deep angular grid would also cross the target. Neither input follows from the true inverse interval cap. The [single-ring obstruction](polylog-friable-energy-single-ring-countermodel.md) rules out trying to obtain the missing correlation merely from ideal primitive character magnitudes.

A dyadic level of cofactor gap multiplicities \(1\le r_{U_q}(v)\le L\) has squared budget \(\le LX^{2/3+o(1)}Q^{-1/3}\) by \(r^2\le Lr\). As above, after the outer bank this sector costs at most \(E^{1/2}X^{1/3+o(1)}Q^{1/6}L^{1/2}\); at the fifth-root scale, \(L\le X^{1/60-\epsilon}\) is paid under an extremal \(\beta\) sufficiently near \(3/4\). The [double-mark reduction](polylog-friable-energy-double-cofactor.md) removes the unshortened raw inventory altogether and reduces to two independently large cofactor gap counts on the same physical pair of scaled gaps.

**Next falsifiable test:** on the same genuine marks and the same nonzero integer gaps, separate repeated cofactor levels, equal actual gcd and opposite actual gcd. Compare the weighted eligible raw square against \(E_*Q^{-1/4}\) at the fifth-root scale; record re-used integer translations separately, not just modulo-\(q\) collisions. None of these finite checks will certify the required asymptotic.
