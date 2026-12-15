# A real phase-strip inverse and its comb consequence

2026-12-15 UTC · **Proved for near-full strips and combs, not for medium amplitudes.**
Keep \(y=(\log X)^{3/2}\) fixed, also in every smaller cofactor stock.
Use the [true AP cap](polylog-friable-energy-bourgain-fixed-power.md#1-two-elementary-inputs):
in a real arithmetic progression of \(J\) consecutive integer indices
there are at most \(X^{o(1)}(1+J)^{1/3}\) positive smooth integers of
polynomial height. The cap also holds in a translated interval
and with nonunit residue, by dividing by the actual common gcd.

## Strip inverse

Fix \(0<\zeta_-\le\zeta_+\) and \(\epsilon>0\). For sufficiently small
fixed \(\delta>0\), suppose \(X^{\zeta_-}\le Z\le X^{\zeta_+}\),
\(0<\rho\le X^{-\epsilon}\), and at least \(Z^{1/3}X^{-\delta}\)
true smooth integers \(x\le Z\) satisfy \(\|\theta x-b\|\le\rho\).
Then some integer \(d\) satisfies
\[
 1\le d\le X^{C\delta},\qquad
 \|d\theta\|\le (\rho/Z)X^{C\delta},
\]
with a constant \(C\) depending only on \(\zeta_\pm,\epsilon\).

Here are explicit recursive margins. Take \(B=1000\),
\(L=2+\lceil\log_{3/2}(2(\zeta_++1)/\min(1,\epsilon))\rceil\),
\(\eta_j=30^j\delta\), and take
\(\delta<\min(1,\zeta_-,\epsilon)/(10^6 30^{L+1})\).
Throughout, fixed ambient subpower factors may be bounded by
\(X^{\delta/100}\) after enlarging \(X\). The current strip of width
\(\rho_j\) has height \(Z_j\), direction \(\theta_j=M_j\theta\), and
at least \(Z_j^{1/3}X^{-\eta_j}\) true smooth points.
Maintain
\[
 M_j\le X^{10\sum_{k<j}\eta_k},\qquad
 \rho_j/Z_j\le(\rho/Z)X^{12\sum_{k<j}\eta_k}.
\]

If \(Z_j\le X^{2B\eta_j}\), take the nonzero difference \(d'\) of
two true strip points. This cannot occur initially, and any previous
unclipped step has \(Z_j\ge X^{B\eta_{j-1}}\), so the current
cardinality lower bound grows by a fixed power. Then \(d'\le Z_j\)
and \(\|d'\theta_j\|\le2\rho_j\), within the allowed loss.

Otherwise put
\[
 A=\min((100\rho_j)^{-1},\ Z_jX^{-B\eta_j}),\qquad
 Z'=y Z_j/A,\qquad m=A^{1/3}X^{-3\eta_j}.
\]
Discard \(x<A/y\) by Rankin, at cost less than a quarter of the strip.
Give each other \(x\) an actual divisor \(a\in[A/y,A]\), and
write \(x=ac\), \(c\le Z'\). The \(c\)'s with fewer than \(m\)
assigned values of \(a\) cost at most \(m\Psi(Z',y)\), also less than
a quarter. Counting each remaining fibre by \(\Psi(A,y)\) gives
at least \(Z'^{1/3}X^{-2\eta_j}\) rich \(c\)'s.
The parameters ensure \(m\) tends to infinity by a fixed power.

For each rich \(c\), the lattice points \((a,n)\) satisfying
\(|\theta_j ca-b_j-n|\le\rho_j\) are collinear: after shearing, a
triangle determinant has absolute value at most \(4 A\rho_j<1\)
and must still be integral. Their primitive direction is \((s,p)\)
with \(s>0\). The AP cap on the \(a\)'s forces the index span to be
at least \(m^3X^{-o(1)}\). Taking the endpoints therefore gives
\[
 s\le X^{10\eta_j},\qquad
 \|sc\theta_j\|\le \rho_j A^{-1}X^{10\eta_j}.
\]
If \(A=Z_jX^{-B\eta_j}\), take any such \(c\) and finish with
\(d'=sc\le X^{(B+11)\eta_j}\), with error at most
\((\rho_j/Z_j)X^{(B+10)\eta_j}\). Otherwise fix the same \(s\) by
pigeonholing. The survivors are actual smooth cofactors \(c\), with
zero shift at the next stage and count at least
\(Z'^{1/3}X^{-12\eta_j}\). Set
\[
 \theta_{j+1}=s\theta_j,\quad Z_{j+1}=Z',\quad
 \rho_{j+1}=\rho_j A^{-1}X^{12\eta_j}.
\]
This preserves the invariants with \(\eta_{j+1}=30\eta_j\).
At an unclipped step, \(-\log_X\rho_j\) increases by a factor at least
\(3/2\), apart from the initial excluded bounded values of \(X\),
while \(Z_j\le X^{\zeta_++o(1)}\) and \(A\le Z_j\).
Thus the process must terminate by depth \(L\). In either finishing
case \(d=M_jd'\) obeys the displayed assertion, for example with
\(C=(3B+100)30^{L+1}\).

## A long near-full comb keeps the same real phase

Let \(\mathcal U\) be a set of actual smooth integers up to \(Z\),
\(N=|\mathcal U|\ge Z^{1/3}X^{-\delta}\), and
\(F(t)=\sum_{u\in\mathcal U}e(tu)\). Suppose \(K\ge X^\epsilon\)
and for an arbitrary real shift \(\theta_0\),
\[
  K^{-1}\sum_{k=0}^{K-1}|F(\theta_0+k\omega)|^2\ge
  N^2X^{-\delta}.
\]
Expand the exact two-root sum. The absolute Dirichlet kernel is at most
\(\min(1,1/(K\|\omega(u-v)\|))\) after normalization.
Pairs with \(\|\omega(u-v)\|>4X^\delta/K\) contribute at most
one quarter of the threshold. Thus a true anchor \(v\) has at least
\((3/4)NX^{-\delta}\) other roots in the strip of width \(4X^\delta/K\)
(including \(v\) if it occurs in the count). Apply the inverse just
proved with a slightly enlarged loss parameter to get
\[
 1\le d\le X^{O_{\zeta_\pm,\epsilon}(\delta)},\qquad
 \|d\omega\|\le (ZK)^{-1} X^{O_{\zeta_\pm,\epsilon}(\delta)}.
\]
No replacement of a real phase with separately re-rounded residues
has occurred. In particular on a native CRT step, the conclusion
restricts the actual real offset, not a formal grid projection.

A near-unit coefficient similarly forces a genuine strip after
centering the phase of \(F\). If \(|F(\theta)|\ge
(1-X^{-2\epsilon})N\) and \(N=Z^{1/3-o(1)}\), a positive fraction
of the stock is in an arc of width \(O(X^{-\epsilon})\).
The inverse, as \(\delta\downarrow0\) for fixed \(\epsilon\),
localizes these near-unit angles to total measure at most
\(Z^{-1}X^{-\epsilon+o(1)}\).
For \(\theta=(a+t)/D\) this implies
\(\|dt\|\le (D/Z)X^{-\epsilon+o(1)}\) for the **same** \(t\).

## Why arbitrary medium bias is different

This is an obstruction to transferring the inference to all positive
substocks, not to a theorem about every full smooth stock. Let
\(\mathcal S\) be the full genuine stock at height \(Z\), with
\(N=Z^{1/3+o(1)}\). Fix \(0<\kappa<1/2\).
Choose \(\theta\) outside the above small-denominator neighborhoods,
also with \(|F_{\mathcal S}(\theta)|,|F_{\mathcal S}(2\theta)|
\le \sqrt N\, X^{o(1)}\); this is possible by Parseval and
Markov. Keep each genuine root independently with probability
\((1+N^{-\kappa}\cos(2\pi\theta x))/2\). The expected coefficient
at \(\theta\) is \(N^{1-\kappa}/4+o(N^{1-\kappa})\) by the
two chosen bounds, and independent variances are \(O(N)\).
Some such substock has size \((1/2+o(1))N\) and that same
polynomially large coefficient. There can be no sufficiently
near-full long comb with step \(\theta\) by the inverse.
Thus a single medium coefficient on a genuine support does not
supply a comb. An argument at that scale still needs actual
cofactor factorization or a cross-lane estimate.
