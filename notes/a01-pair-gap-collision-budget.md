# A01 — near-diagonal collision budget after retaining both pair gaps

Status: **PROVED.**  The unrestricted scalar eighth remains OPEN.

This note keeps the two actual oriented pair gaps separately:
\[
j=x-y,\qquad j'=z-w,
\]
instead of only their combinations \(h_-=j-j'\) and \(h_+=j+j'\).

Let \(m_{t,j,j'}\) be the multiplicity of any marked subfamily of ordered four-root records at
\[
t=P(x)-P(y)-P(z)+P(w).
\]

## 1. Three-frequency factorization

Write
\[
F(\alpha,\beta)=\sum_{x\in A}e(\alpha P(x)+\beta x).
\]
For the full ordered family,
\[
\begin{aligned}
\mathcal R(\alpha,\beta,\gamma)
&=
\sum_{x,y,z,w\in A}
e\!\left(
\alpha(P(x)-P(y)-P(z)+P(w))
+\beta(x-y)+\gamma(z-w)
\right)\\
&=
|F(\alpha,\beta)|^2
|F(\alpha,-\gamma)|^2.
\end{aligned}
\tag{1}
\]
Therefore Parseval gives
\[
\sum_{t,j,j'}M_{t,j,j'}^2
=
\int_{\mathbb T}
\left(
\int_{\mathbb T}|F(\alpha,\beta)|^4\,d\beta
\right)^2
d\alpha,
\tag{2}
\]
where \(M\) denotes the full multiplicity.

For each fixed \(\alpha\), Cauchy gives
\[
\left(\int|F|^4d\beta\right)^2
\le
\left(\int|F|^2d\beta\right)
\left(\int|F|^6d\beta\right).
\tag{3}
\]
Since the ordinary frequencies \(x\in A\) are distinct,
\[
\int_{\mathbb T}|F(\alpha,\beta)|^2d\beta=n
\tag{4}
\]
for every \(\alpha\).  Integrating (3) in \(\alpha\) and using the already-proved coefficient-uniform two-phase sixth moment,
\[
\int_{\mathbb T^2}|F(\alpha,\beta)|^6
\ll_{P,\eta}M^\eta n^3,
\]
yields
\[
\boxed{
\sum_{t,j,j'}M_{t,j,j'}^2
\ll_{P,\eta}M^\eta n^4.
}
\tag{5}
\]
Any marked subfamily is pointwise dominated by the full counts, so
\[
\boxed{
\sum_{t,j,j'}m_{t,j,j'}^2
\ll_{P,\eta}M^\eta n^4.
}
\tag{6}
\]

This is a full power of \(n\) stronger than the joint \((t,h_-)\) or \((t,h_+)\) collision budgets.

## 2. Almost every retained record lies in a subpower gap-pair fibre

For any \(K\ge1\),
\[
\sum_{m_{t,j,j'}\ge K}m_{t,j,j'}
\le
K^{-1}\sum_{t,j,j'}m_{t,j,j'}^2
\ll M^\eta n^4/K.
\tag{7}
\]
Thus, choosing \(K=n^\varepsilon\) and the harmless moment exponent much smaller than \(\varepsilon\), one may delete only \(o(n^4)\) records and impose
\[
\boxed{
m_{t,j,j'}<n^\varepsilon
}
\tag{8}
\]
on every surviving cell.

In particular, the retained \(n^{4-o(1)}\) first-prime-marked family occupies
\[
\boxed{
n^{4-o(1)}
}
\tag{9}
\]
distinct \((t,j,j')\) cells.

## 3. Heavy-level consequence

On a trimmed heavy scalar level with
\[
m_t\ge n^{1+\delta/2-o(1)},
\]
after the global deletion in (8) the number of distinct actual gap pairs obeys
\[
\boxed{
\#\{(j,j'):m_{t,j,j'}>0\}
\ge
n^{1+\delta/2-o(1)}.
}
\tag{10}
\]
So a genuine heavy level has nearly one different pair-gap cell per retained marked record.

Equivalently, if one defines the effective gap-pair support
\[
\mathsf G(t)=
\frac{m_t^2}{\sum_{j,j'}m_{t,j,j'}^2},
\]
then the same threshold argument applied directly to (6) yields, after negligible trimming,
\[
\mathsf G(t)\ge n^{1+\delta/2-\varepsilon}.
\tag{11}
\]

## 4. Interaction with the first-prime Type-II reduction

The previous A01 notes show that determinant-zero first-prime records are negligible and that every surviving record has
\[
jq\equiv j'q'\pmod p,
\qquad
\Delta=jq'-j'q\not\equiv0\pmod p.
\]
The present theorem says that one does **not** need to fear a hidden high multiplicity after forgetting \((g,\Delta)\): already the actual integer triple
\[
(t,j,j')
\]
has subpower multiplicity on almost all retained mass.

Thus the remaining aggregate signed problem can be formulated on an essentially simple set of \(n^{4-o(1)}\) nonzero-slope Type-II records, with:

- almost injective \((t,j,j')\);
- broad \(h_-=j-j'\);
- broad \(h_+=j+j'\);
- nonzero common pair-score residue \(g\);
- nonzero slope determinant \(\Delta\).

This is the strongest branch-local compression currently proved.  It still does not by itself control the scalar sum over all cells, because the true complex coefficients may align after the gap labels are forgotten.
