# A bound for elongated real rational boxes

18 December 2026 UTC. **Unconditional removal of an additional angular sector. The fourth-moment target remains open.**  
This refines the off-zero term in the [rectangular Ramanujan bound](polylog-friable-energy-fourth-arc-boxes.md) when the real-offset parameter is larger than the denominator cutoff by a fixed power. It uses counts of actual smooth root pairs in translated real windows.

Freeze the prime cutoff at \(y\le C(\log T)^{3/2}\). Let
\(F(\theta)=\sum_{n\le T}a_n e(n\theta)\) have support in the positive \(y\)-smooth integers, with \(|a_n|\le T^{o(1)}\), and write \(\mathcal E=\int_{\mathbb R/\mathbb Z}|F|^4\). This includes the actual product weights of subpower multiplicity; no pointwise comparison between different coefficient systems is used. For \(Q,B\ge1\) of fixed polynomial size, put
\[
\mathfrak M(Q,B)=\{\theta:\exists\,1\le q\le Q,\quad T\|q\theta\|\le B\},
\qquad W=B/Q.
\]
If \(T^\kappa\le W\le T^{1-\eta}\) with fixed \(\kappa,\eta>0\), then some \(\rho>0\), depending on those margins, gives
\[
 \int_{\mathfrak M(Q,B)} |F|^4
 \ll T^{o(1)}
 \left\{\frac{BQ}{T}\mathcal E
       +\frac BT T^{4/3}W^{-(1+\rho)/3}\right\}. \tag{1}
\]

## True root differences in a real window

Put \(H=T/W\). By Theorem 1 of the [mixed-cell estimate](polylog-friable-energy-mixed-cell-ap.md), the actual smooth stock has
\[
 \sum_j N_j^2\ll T^{2/3+o(1)}(T/H)^{-(1+\rho)/3},
 \qquad N_j=\#\{n\le T:\ P^+(n)\le y,\ jH\le n<(j+1)H\}.
 \tag{2}
\]
Here is the reduction to its dyadic statement. Split the stocks into \(V\le n<2V\) and use Cauchy over the \(O(\log T)\) dyads in each bin. Choose fixed \(0<\epsilon<\kappa/8\). On \(V\ge H T^\epsilon\) the parameters \(m=1\), resolution \(V/H\) are a fixed power away from both endpoints: \(V/H\ge T^\epsilon\) and \(V/H\le V^{1-\eta}\), since \(H\ge T^\eta\). The theorem on this dyad gives \(V^{(1-\rho)/3}H^{(1+\rho)/3}\) up to subpower factors. Use the smaller saving if necessary, with \(0<\rho<1/2\), and then \(V\le T\). For \(V<H T^\epsilon\), the entire dyadic square is bounded by \(T^{o(1)}(H T^\epsilon)^{2/3}\); this is smaller than (2), since \(H\le T^{1-\kappa}\) and \(2\epsilon<\kappa(1-\rho)\).

The same bound holds for the number of ordered root pairs with \(|n-n'-u|\le H\), for **any** real translation \(u\). Indeed the two true bins of each pair lie in a bipartite graph of bounded degree in both directions. Apply \(2N_jN_{j'}\le N_j^2+N_{j'}^2\) on its edges.

For \(d_s=\sum_{n+n'=s}a_na_{n'}\), majorize the absolute value of the coefficient \(\sum_s d_{s+h}\overline{d_s}\) by the positive genuine four-root count \(R(h)\) with weights \(|a_n|\). Thus \(R(h)\) counts the signed sum difference \(n_1+n_2-n_3-n_4=h\). Fix the actual \(n_1,n_3\) and use the translated window just proved on \(n_2,n_4\). The two fixed roots cost \(T^{2/3+o(1)}\), yielding
\[
 \sum_{|h|\le H} R(h)\ll T^{4/3+o(1)} W^{-(1+\rho)/3}. \tag{3}
\]
The use of the diagonal in (2) or (3) is harmless; it is only an upper bound for the window mass. The actual Fourier mode \(h=0\) is treated separately below.

## The real arc integral

Use a nonnegative smooth compactly supported function \(\phi\) at least \(1\) on \([-1,1]\), with rapidly decaying Fourier transform. Sum its \(B/(qT)\)-rescalings at all reduced \(a/q\) for \(q\le Q\), periodically. This nonnegative majorant \(\Phi\) covers the box, with no disjointness assumption; reducing a witness can only decrease \(q\) and the scaled offset. Its Fourier coefficient is
\[
 \widehat\Phi(h)=\frac BT
   \sum_{q\le Q}\frac{c_q(h)}q\,
       \widehat\phi\!\left(\frac{hB}{qT}\right).
\]
The diagonal is \(\widehat\Phi(0)\ll BQ/T\), hence contributes at most \(O(BQ\mathcal E/T)\). For an actual nonzero integer \(h\), the Ramanujan identity gives
\[
 \sum_{q\le Q}\frac{|c_q(h)|}{q}
 \le \sum_{d\mid h}\ \sum_{j\le Q/d}\frac1j
 \ll \tau(|h|)(1+\log Q).
\]
In particular, for \(0<|h|\le2T\), the multiplier is at most
\[
 T^{o(1)}\frac BT (1+|h|/H)^{-A}
\]
for any fixed \(A>0\). The denominator \(q\) in the actual arc width is essential to obtaining \(H=TQ/B\).

Apply (3) at \(H,2H,\ldots,2^jH\) up to \(2^j\le T^{\kappa/2}\), with fixed margins \(\kappa/2,\eta\) and a common \(\rho\); there is a factor \(2^{j(1+\rho)/3}\) in the count. Fourier decay makes the sum of these contributions bounded by the claimed off-zero term. On all larger windows use \(\sum_h R(h)\le T^{4/3+o(1)}\) and choose \(A\) larger, depending only on \(\kappa\), so the remaining dyadic tail is smaller than that term. This proves (1).

The same estimate holds for the normalized sum over a prime grid \(j/p\) with \(4T\le p\le T^{O(1)}\). The full grid fourth moment is exactly \(\mathcal E\). At \(|h|\le2T\), the additional multiplier modes \(h+\ell p\) for \(\ell\ne0\) are nonzero and \(\gg|\ell|T\). The same Ramanujan bound and rapid decay give total alias error \(\ll(B/T)T^{o(1)}W^{-A}\) at each such mode (with \(A\) reduced by a fixed amount after summing over \(\ell\)). Summing it against the coefficient absolute values costs at most \(T^{4/3+o(1)}\). This does not identify the continuous and discrete restricted integrals.

## Scope of the removal

For \(B=T^{1/2}\) and \(Q=T^{q_0}\) with fixed \(0<q_0<1/4\), the diagonal in (1) has relative power saving. Even dropping \(\rho\), the off-zero exponent is \(2/3+q_0/3<3/4\). More generally the elementary threshold here is \(2b+q_0<5/4\) and \(b+q_0<1\), where \(B=T^b\); (1) improves the first inequality in the stated margin range.

The box is not contained in the earlier [narrow removal at a single Dirichlet scale](polylog-friable-energy-real-ramanujan-arcs.md#a-single-ordinary-denominator-scale-and-negligible-real-offsets). For example take an interval \(J\subset(0,T^{-1/2})\) of length comparable to \(T^{-1/2}\), in the \(q=1\) portion of the new box. An earlier \(1/(qD)\)-arc meeting \(J\), with \(D=T^{7/12+\nu}\), has at most \(q|J|+O(1)\) candidate numerators at each \(q\). The total earlier coverage over \(q\le cD\) (and any extra fixed set of at most \(c'D\) denominators) is at most \(2(c+c')|J|+O(\log D/D)\), leaving a positive fraction of \(J\) uncovered for the small constants used there. This is an additional sector, not an upper bound for the surviving near-balanced boxes \(Q\asymp B\), where the true difference window need not be shorter than \(T\).
