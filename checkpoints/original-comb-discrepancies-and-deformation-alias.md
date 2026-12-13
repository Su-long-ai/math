# Simultaneous comb discrepancies and the exact deformation alias

**Proved, not a supply theorem.** These are statements on the original
real circle. In particular they apply with an arbitrarily chosen old real
displacement, not just on a rational substitute for that displacement.
They neither bound all middle amplitudes nor rule out an isolated winner.
See also the [marked row deformation bank](../notes/support-astra63-quadratic-deformation-bank.md)
and the [cap veto](original-level-uniform-phase-concentration-veto.md).

## 1. All denominators at once

Let \(\mu\) be a probability density of bandwidth at most \(M^B\), with
fixed \(B\). Use normalized Lebesgue measure, \(e(t)=\exp(2\pi i t)\),
and \(\widehat\mu(m)=\int e(-m\theta)\,d\mu(\theta)\). Write
\(L=M^{o(1)}\) for fixed-polynomial-height divisor losses. For
\(0<\rho\le1/2\), set
\[
 b_D(\rho)=\sup_{J\subset\mathbb T,\ J\text{ an interval},\, |J|\le2\rho}
 \left|\mu\{\theta:D\theta\in J\}-|J|\right|.
\]
For **all** positive integral denominators,
\[
 \sum_{D\ge1} b_D(\rho)\le 2\rho L\!\sum_{m\ne0}|\widehat\mu(m)|,\qquad
 \sum_{D\ge1} b_D(\rho)^2\le 2\rho L(\|\mu\|_2^2-1).                 \tag{1}
\]
The first bound also holds with the supremum discrepancy divided by the
individual nonzero length of each interval (remove \(2\rho\)); the
second with its square divided by length. Indeed the expectation of an
interval minus its length is a finite sum over \(k\ne0\) with factors
\(\widehat{1_J}(k)\widehat\mu(-kD)\). Bound the interval coefficients
by length, or apply Cauchy and Parseval with total square mass \(|J|\).
For each nonzero contributing \(m\), all its possible \(D\)'s divide
\(|m|\); hence there are at most \(L\) of them. This proves both
assertions. Even pointwise in the grid parameter the pushed densities
obey
\[
 \sum_{D\ge1}\| (D\cdot)_*\mu-1\|_\infty
                         \le L(\|\widehat\mu\|_1-1).             \tag{2}
\]
In particular the first assertion is valid for *arbitrary measurable*
sets in place of intervals. The second also extends by the same argument.

Apply this with \(F(\theta)=\sum_{x\in A}e(\theta f(x))\) for the
original integral cubic on actual roots, \(n=|A|,\ |x|\le M\),
\(T=\int |F|^8\),
\[
 H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta>0,\qquad
 d\mu=H(d)^{-1}|F(\theta)|^4|F(\theta+d)|^4\,d\theta,\quad C=n^8/H(d).
\]
Then \(\|\widehat\mu\|_1\le C\) by expanding the true product, and
\(\|\mu\|_2^2\le C\). For **any** \(\mathcal D\) of \(U\) distinct
positive integers choose a set \(J_D\) of length at most \(\lambda\)
for each \(D\); all may differ and may depend on \(\mu\). Then
\[
 \mu\{\exists D\in\mathcal D:D\theta\in J_D\}
                      \le \lambda\big(U+L(C-1)\big).             \tag{3}
\]
Outside this union one cannot evade the exclusion by choosing \(D\)
after seeing \(\theta\). Choosing a different *set* for each sample
is not covered. One may average (3) against any law of preset menus.

For instance take \(M=n^{2+o(1)},\,T\ge n^{5+\delta},\,H(d)\ge T/L\).
Even **all** the fixed-rebase combs of normalized aperture \(O(M^{-2})\)
in the bank, through \(D\le M^2 n^{-\eta}\), together have probability
\(O(n^{-\eta}+n^{-1-\delta+o(1)})\). This uses no deformation lower.
Also, for any fixed \(B_1,\eta>0\), outside a set of mass
\(O(n^{-\eta+o(1)})\), simultaneously for every consecutive pair of
continued-fraction denominators \(q,q'\) of \(\theta\) with
\(q\le n^{B_1}\),
\[
                   q'\le n^\eta \max(q,C).
\]
Indeed dyadically group \(q\sim Q\), then use \(\|q\theta\|\le 1/q'\)
and (3) with \(\lambda=2n^{-\eta}/\max(Q,C)\). The same statement
holds with \(\theta+d\) by changing the centers. Rational points are null.

## 2. What remains on narrow combs: a signed alias calculation

Let \(J\) distinct nonzero integers \(h\) index a bank. Use arbitrary
integer readings \(a_x\) of fixed polynomial height and integer readings
\(G_x\) (in particular \(a_x=f(x)\), \(G_x=G(x)\) from the bank).
Take a finite complex table \(w_{h,x,y}\) with
\(|w_{h,x,y}|\le u_{x,y}\), \(u_{x,y}\ge0\), independent of the
real integration variable; put \(U_0=\sum u_{x,y}\).
Let \(W_h\) be any integrable circle functions with
\(\|W_h\|_1\le\lambda\), possibly signed and centered differently.
For \(\Delta a=a_x-a_y,\ \Delta G=G_x-G_y\),
\[
\begin{split}
 &\sum_{h,x,y} w_{h,x,y}\int W_h(h\theta)
                   e(\theta(\Delta a+h\Delta G))\,d\mu(\theta)\\
 &=\sum_{h,x,y}w_{h,x,y}\widehat W_h(-\Delta G)\widehat\mu(-\Delta a)
     +O\!\left(L\lambda U_0\|\widehat\mu\|_1\right).             \tag{4}
\end{split}
\]
The \(k=-\Delta G\) alias is exact, not charged independently for each
frequency. Indeed expand the finite density and integrate. A remaining
\(m=\Delta a+h(\Delta G+k)\ne\Delta a\) has
\(h\mid m-\Delta a\), at most \(L\) signed choices for each fixed
\(m,x,y\); that fixes \(k\). Use
\(|\widehat W_h(k)|\le\lambda\). No bound on the bandwidth of the
apertures is necessary and no limiting interchange with their Fourier
series is used.

Thus, after normalizing by \(J\lambda U_0\), the error for the old
density is at most \(LC/J\). In particular at the critical height
\(J\asymp M^2\) it is \(n^{-1-\delta+o(1)}\) under the preceding
hypotheses, **without** concluding that the left side is small: the
displayed alias survives. For a pure probe, \(a_x=0\), with
\(W_h=1_{\{\|t\|\le\lambda/2\}}\) and all \(w=1\), the normalized
main term is the average of
\(\operatorname{sinc}(\pi\lambda\Delta G)\), where
\(\operatorname{sinc}(s)=\sin(s)/s\), continuously extended at zero.
It tends to one for \(\lambda\max|\Delta G|=o(1)\).
This shows why selecting narrow rebasings and then simply summing
absolute auxiliary responses cannot by itself veto central coherence.
A useful improvement would need, for example, an independent mechanism
to remove the alias on an angular family of substantial original weight.

[Finite diagnostics](../experiments/support-astra63-quadratic-deformation-bank.py)
include the genuine fifth-scale interval with \(n=14,T=1,000,514\),
an exact nonzero-shift signed density, and integer Fejér coefficients.
They do not test the unrestricted asymptotic conclusion.
