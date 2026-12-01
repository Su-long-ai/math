# Mixed physical endpoint separation at the unit-pitch n^(11/9) scale

This is a transport of the established local scalar moment to the bin-graph deletion, not a new global restriction or local moment theorem. It pays a single arbitrarily marked close or predictably displaced pair even if both slots have the same scalar sign, without restrictions on the other six actual roots.

Let \(A\subset [1,M]\cap\mathbb Z\) have \(n\) roots, \(P\) be fixed cubic, and \(T=\int|\sum_{x\in A}e(\alpha P(x))|^8\,d\alpha\) the true full scalar eighth. Place the two marked roots in a high dyadic shell \([X,2X]\), \(X\gg_P1\); no high-shell condition is imposed on the other six roots. Partition the shell into intervals \(I_i\) of length \(H\) with \(1\le H\le cX\), and put \(A_i=A\cap I_i\), \(m_i=|A_i|\). An arbitrary supplied zero-one directed graph \(D=(D_{ij})\) on the intervals specifies the allowed pair of intervals. The graph can depend on the entire actual input set A, but is fixed before knowing the other coordinates of a counted configuration. Define
\[
 J_1=1+H^2/X,\quad J_2=1+H^3/X,\quad
 V_i=\min\{H,\,J_1 J_2^{1/3},\,J_1 m_i\},\qquad
 Q_D=\left(\|D\|_{2\to2}\sum_i m_i V_i^{1/4}\right)^4.
\]
For either prescribed sign of each of the two marked slots, its marked contribution is
\[
 O_{P,\eta}\left(M^\eta Q_D^{1/4} T^{3/4}\right).       \tag{1}
\]
One can replace \(\|D\|\sum_i m_iV_i^{1/4}\) by the smaller of that quantity and \(\sum_{ij}D_{ij}(m_i m_j)^{1/2}(V_iV_j)^{1/8}\). It follows that the marked family is removable by Young absorption at scale \(M^\eta n^5\) whenever \(Q_D\le n^5 M^{o(1)}\).

For a band \(x-y\in[b,b+H]\) with arbitrary real b, or its reflection, the graph has uniformly bounded in- and out-degree. Thus for \(X\asymp M\asymp n^2\), every translated band of width \(H\ll n^{11/9}\) is removable (a constant number of such pairs may each have their own band). This includes \(|x-y|\ll n^{11/9}\) and even two same-sign roots. More general bounded-degree graphs include an arbitrary, not necessarily ordered, matching of the actual occupied cells. This upgrades the width \(n\) from the original general band graph inequality on the high shell. Also any supplied **true two-root scalar-score band** \(\sigma_1P(x)+\sigma_2P(y)\in[b,b+O(X^2H)]\) has bounded in- and out-degree by \(|P'|\asymp X^2\), for either sign pattern. At \(X\asymp n^2\) this permits any position of scalar band and width \(n^{47/9}\); in particular all low nonzero chord scores of size \(O(n^{47/9})\) can be removed on that high shell, without root occupation regularity. The score centre b is supplied independently of the other six coordinates.

## Proof and exact input

The one-cell moment satisfies \(E_8(A_i)\ll M^\eta m_i^4V_i\). The first term is the established interval-length cubic foliation. For completeness derive the other two. In a translate \(x=N+t\), \(|t|\ll H\), expand \(P(N+t)=a_0+a_1t+a_2t^2+a_3t^3\), with \(|a_1|\asymp X^2, |a_2|\asymp X, a_3\ne0\) fixed. For any true 6-, 8-, or 12-root balanced scalar equality, the ordinary difference \(h_1\) has \(O(J_1)\) choices by the scalar equation and the bounds on the remaining defects \(h_2,h_3\). Given \(h_1\), \(h_2\) has \(O(J_2)\) choices, and \(h_3\) is then determined. The two-phase sixth on the actual \((x,P(x))\) curve is \(O(M^\eta m_i^3)\): depress the cubic, use the fixed ordinary sum and pure cubic sum of the positive triples, then factor their nonzero product of the three pair-sums. The count for any fixed shifted ordinary defect is bounded by the zero Fourier coefficient by positivity of the underlying sixth power. Consequently \(E_6(A_i)\ll M^\eta J_1 m_i^3\), and also \(E_8(A_i)\ll M^\eta J_1m_i^5\) by the trivial sup norm. The weighted full cubic Vinogradov twelfth moment, applied to the missing set of indices with zero weights, bounds any prescribed three-defect coefficient by \(O(M^\eta m_i^6)\). Thus \(E_{12}(A_i)\ll M^\eta J_1J_2 m_i^6\). Interpolating scalar \(E_6^{2/3}E_{12}^{1/3}\) yields \(E_8(A_i)\ll M^\eta J_1J_2^{1/3}m_i^4\). No primitive defect-lattice dimension case is needed for this inference.

Set \(F_i(\alpha)=\sum_{x\in A_i}e(\alpha P(x))\), \(F_i^{+}=F_i\) and \(F_i^{-}=\overline F_i\). Enlarge the actual marked pair family to every pair with \(D_{ij}=1\), using nonnegativity of the integral counting coefficients. Its pair phase sum is \(G=\sum D_{ij}F_i^{\pm}F_j^{\pm}\). Cauchy with the complex bilinear matrix bound gives \(|G|\le\|D\|\sum_i|F_i|^2\) for either conjugation choice. Hence
\(\|G\|_4\le \|D\|\sum_i E_8(A_i)^{1/4}\).
The optional other estimate follows by the triangle inequality on entries and Hölder; (1) then follows from Hölder against the other \(|F|^6\). Absolute values are used only for the upper bound and do not declare any signed partial arc positive.

At the critical width \(H=n^{11/9}\) the multiplier \(J_1J_2^{1/3}\asymp n^{4/9+5/9}=n\). Hence the graph budget above is indeed \(O(n^5)\). The occupancy-weighted budget can give wider deletion even when the old cardinality-cube criterion fails. For example at \(X\asymp n^2\) take \(H=n^{13/10}\), one window of actual population \(n^{9/10}\), and distribute the remaining \(\asymp n\) roots over \(O(n^{7/10})\) windows each of occupancy \(O(n^{3/10})\). The heavy window has weight \(O(n^{9/10+37/120})\), using \(J_1J_2^{1/3}\asymp n^{37/30}\). The light windows combined cost \(O(n^{1+9/40})\), using \(J_1m_i\asymp n^{9/10}\). Both exponents are below \(5/4\); the raw short-pair count can have \(n^{9/5}\) witnesses due to the heavy cell alone, so its cube does not pay. This is a condition on the actual occupancy, not an automatically available density restriction at wider widths.

If both marked endpoints can be on different high shells, the edge-wise bound still holds with the corresponding separate one-cell moment multipliers. The pure near-distance conclusion above is asserted only within one comparable high shell. Neither mixed absorption nor these cluster estimates imply anything about the complement with no such supplied band/graph. The remaining generic five-power estimate stays open.

Inputs: `cubic-length-band-energy.md`, `fixed-ratio-highfold-growth-audit.md`, and [Wooley, Nested efficient congruencing, Theorem 1.1](https://arxiv.org/pdf/1708.01220).

## One displacement: two-bank spectral overlap without random centres

For a prescribed grid displacement \(j=i+\ell\), write \(G=\sum_i G_i\), \(G_i=F_i^{\pm}F_{i+\ell}^{\pm}\). Let \(K\) be the number of active indices (both endpoints nonempty). Each \(G_i\) has scores in an interval of width \(O_P(X^2H)\), centered at \(\sigma_1 P(C_i)+\sigma_2P(C_{i+\ell})\), where \(C_i\) are equally spaced grid starts with pitch H and \(\sigma_k\in\{1,-1\}\). These centers are monotone on the common high shell. Their separation per index is \(\gg_P X^2H\) for equal signs. For opposite signs and \(\ell\ne0\), it is \(\gg_P X|\ell|H^2\) by the derivative of \(P(t+\ell H)-P(t)\) and \(P''\asymp X\) on the entire high interval. Accordingly put
\[
 R_\ell=
 \begin{cases}
 1,&\sigma_1=\sigma_2,\\
 \min(K,1+X/(|\ell|H)),&\sigma_1\ne\sigma_2,\ \ell\ne0,\\
 K,&\sigma_1\ne\sigma_2,\ \ell=0.
 \end{cases}
\]
Any fixed actual score occurs in the supporting sum interval of at most \(O_P(KR_\ell)\) ordered bank products \(G_iG_j\): expose i, then the possible j centers lie in one interval of width \(O(X^2H)\). In the last case use the trivial \(K^2\). Direct coefficient Cauchy on \(G^2=\sum_{i,j}G_iG_j\), followed by Parseval and Hölder, proves
\[
 \|G\|_4^4
 \ll_{P,\eta} M^\eta K R_\ell
    \left(\sum_{i\ {\rm active}}
       m_i m_{i+\ell}(V_i V_{i+\ell})^{1/4}\right)^2.       \tag{2}
\]
In fact \(\sum_{i,j}\|G_iG_j\|_2^2\le(\sum_i\|G_i\|_4^2)^2\) and \(\|G_i\|_4^2\le E_8(A_i)^{1/4}E_8(A_{i+\ell})^{1/4}\). A width-H translated difference band is a subset of a bounded number of such grid displacements and can use the resulting triangle bound, or be cut for any one prescribed active displacement.

This requires no separation of *fourfold* center sums and no averaging placements. For the same signs even \(\ell=0\) has \(R_\ell\asymp1\); the other case with \(R_\ell\asymp1\) is an opposite-sign displacement of a fixed macroscopic fraction of X. As a concrete new sector, take \(X\asymp n^2,H=n^{13/10}\), \(K\asymp n^{7/25}\) active, comparably populated bank pairs, and \(m_i\asymp n^{18/25}\) on the source and target windows. There is ample physical space to choose these windows and their translates in the same high shell. With \(R_\ell=O(1)\), (2) is \(M^\eta n^{4+37/30-7/25}<M^\eta n^5\). In contrast, both the raw pair count cubed (\(n^{129/25}\)) and the earlier uniform operator budget (\(n^{4+37/30}\)) fail to pay. Multiply by \(T^{3/4}\) as in (1) to perform mixed removal. This example is not an inference that such banking occurs in a general scalar excess.
