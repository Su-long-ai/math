# All-denominator actual score-fibre macro plates at a level/adaptive occupancy

Status: proved paid packet family for the sparse two-dimensional line-slice approach. No ambient two-dimensional \(n^3\) bound, phase-to-plate forcing, or arbitrary-set scalar proof is claimed. This strengthens the [disjoint-block macro plate budget](support-scalar-macro-beta-strip-and-plate-budget.md), and uses the literal root classes in [the translated comb lemma](translated-comb-local-restriction.md).

## 1. Real score classes and actual interval packet cover

Use one dyadic physical height window \([X,2X]\), \(A\) its \(n\) actual roots, and \(G(\alpha,\beta)=\sum_{x\in A}u_xe(\alpha P(x)+\beta x)\), \(|u_x|\le1\). Take \(X\) beyond the bounded critical range so \(P\) is injective on the window. Let \(2\le K\le n\) be the *occupancy* threshold, independently of a dyadic amplitude \(V\). For any \(q\ge1\) and exact score residue \(r\pmod q\), split the actual fibre \(\{x\in A:P(x)\equiv r\pmod q\}\) by the valuation/lift construction in the translated comb lemma. Each piece \(\mathcal C\) consists of actual roots in one ordinary residue class of pitch \(s\), and the proof there gives:
\[
  q\ll_P s^3 \quad\text{for a repeated critical point (pure after a fixed affine scaling)},\qquad
  q\le s^2 \quad\text{for distinct critical points}.
  \tag{1}
\]
For a pure cubic in integer coordinates the pieces are \(x=h z\), \(g=(q,h^3)\), \(d=q/g\), with \(z\) fixed modulo \(d\); thus \(s=hd\) and \(q=gd\le s^3\). For the repeated-critical case use \(y=3ax+b\) as in the parent lemma; the possible \(x\)'s in one \(y\)-progression have pitch \(s=hd/\gcd(hd,3a)\), giving the fixed-\(P\) factor. For distinct critical points \(P'(x)\) gives \(x=r_0+hz\), \(g=(q,h^2)\), \(d=q/g\), and a fixed lifted class \(z\bmod d\); hence \(q=gd\le s^2\) literally. In each fixed \(q\), the pieces partition actual roots.

If a subinterval \(I\subset[X,2X]\) contains at least \(K\) actual roots from one piece \(\mathcal C\), take its potential coherent plates at all real torus centers
\[
  (\alpha_0,\beta_0)=(a/q,b/s),\qquad
  |\alpha-\alpha_0|\le c/(X|I|^2),\quad
  |\beta-\beta_0+P'(x_I)(\alpha-\alpha_0)|\le c/|I|.
  \tag{2}
\]
Here \(x_I\) is the center of \(I\), \(c>0\) is fixed, and distances are circular. At the center the true \(P\)-values coincide modulo \(q\) and the roots coincide modulo \(s\); no claim on phases from other root pieces enters. With positive unit weights the actual \(\mathcal C\cap I\) phases are all close to their common constant when \(c\) is small; the proof below only uses upper bounds, also for arbitrary coefficients.

All subinterval choices can be covered at once. For each \((q,r,\mathcal C)\), cut its true ordered roots into consecutive batches of \(k=\max(2,\lfloor K/2\rfloor)\) roots, discarding a shorter last batch. For \(K\ge4\) any interval containing \(K\) roots contains one full batch. For \(K=2,3\), instead use two tilings of consecutive two-root batches, with starting parities differing by one; any such interval contains a batch of one tiling. Put \(L\) equal to the length from the first to the last root of the full batch, so \(L\ge (k-1)s\). Its midpoint is within \(|I|\) of \(x_I\), \(L\le |I|\), and \(|P''|\ll_P X\) on the chosen macroscopic window. The change of beta shear in (2) is \(O_P(X|I|\cdot(1/(X|I|^2)))=O_P(1/|I|)\). Thus the original plate is included in the batch plate with \(L\), after enlarging the plate constants by a fixed factor. This accounts for every actual subinterval, even one chosen after the high point is seen.

## 2. All \(q\) paid at once, not a supplied disjoint block cover

A pair of distinct physical roots belongs to at most one batch of each partition for a fixed \(q\), and attachment forces \(q\mid P(x)-P(y)\ne0\). Thus over **all positive integer \(q\)** the number of kept batches is
\[
  \ll_{P,\epsilon} M^\epsilon n^2/K^2.
  \tag{3}
\]
Only polynomial-height \(q\) can occur because a batch contains two distinct roots. Translation centers are the true rational phases, not \(q\) arbitrary phase shifts per given numerator.

Restrict to the strip \(|\beta|\le\tau\). Holding the alpha offset fixed, the number of beta columns whose windows can meet the strip is \(O_P(1+s\tau)\), since \(L\ge s\). There are \(q\) alpha columns, width \(O_P(1/(XL^2))\) each, and beta window width \(O_P(1/L)\). Hence an individual batch has plate area \(\ll_P q(1+s\tau)/(XL^3)\). In the repeated-critical case this is
\[
   \ll_P (X K^3)^{-1} + \tau K^{-4};
\]
the second term uses \(K s\ll L\ll X\). For distinct critical points and denominators \(q\ge Q\), the stronger \(q\le s^2\) gives
\[
   \ll_P (XK^3)^{-1} (Q^{-1/2}+\tau).
\]
Multiplying by (3) and by \((2V)^8\), the eighth mass of **the actual dyadic level** on the union (2) is therefore bounded by
\[
 \boxed{
 \begin{aligned}
 \mathfrak P_{\rm rep}(V,K)&\ll M^\epsilon n^2 V^8\left(\frac{1}{XK^5}+\frac{\tau}{K^6}\right),\\
 \mathfrak P_{\rm dist}(V,K;q\ge Q)&\ll M^\epsilon
             \frac{n^2 V^8}{XK^5}\left(Q^{-1/2}+\tau\right).
 \end{aligned}}
 \tag{4}
\]
This is stronger than just bounding \(\sum |G_{\mathcal C}|^8\) on plates: no assumption that one batch already dominates the *whole* \(G\) at the marked point is made. The only supplied mark is membership in (2) with actual occupancy at least \(K\).

At the natural strip width \(\tau=c' n/X\) from the line-slice route, to reach \(M^\epsilon n^5/X\):
* Repeated critical point: \(K\gtrsim V^{4/3}/n^{1/3}\) suffices for \(V\le n\), already below \(V\) at middle amplitudes.
* Distinct critical points: at \(X\asymp n^2\), \(V\ge n^{3/4}\), \(Q\ge n^{1+\kappa}\) with \(0<\kappa\le1\), one may take \(K\gtrsim n^{-\kappa/10}V^2/n\). Substitution into (4) gives the endpoint since \(Q^{-1/2}+\tau\ll n^{-(1+\kappa)/2}\). This reaches and even slightly passes the natural squared-amplitude occupancy \(V^2/n\).

**The actual remaining question.** A large value can be supplied by many score residues or fail the coherent location simultaneously in alpha and beta. Dirichlet approximation alone supplies neither the shear/width nor the presence of a true occupied interval. A valid global route needs a same-data statement proving that the substantial high-amplitude mass belongs to (2), perhaps at occupancy \(K\) as low as (4) permits, or an upper bound on the complement. This note proves neither supply nor a positive-to-signed substitution.

Regression: `node experiments/verify_support_scalar_score_fibre_macro_plates.js`.

