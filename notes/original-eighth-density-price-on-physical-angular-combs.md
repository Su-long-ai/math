# First-power chord Gram prices coherent physical angular combs at any live amplitude

The arbitrary sparse cubic eighth moment is **open**. This is an unconditional local receiver using the original physical angle, not a near-unit inverse theorem. It prices all high angles in one sufficiently dense common rational comb, and more generally any batch with a small common image under ordinary dilates. It does not supply such a comb or small image for an unrestricted amplitude level.

Let \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), let \(f\) be a fixed integral cubic, and put
\[
F(\theta)=\sum_{x\in X}e(\theta f(x)),\qquad c=\int_{\mathbb T}|F|^2\le3n.
\]
Let \(\mathcal P\) be a bank of \(K\) ordinary primes \(q\in[Q,2Q]\), with \(2Q\le n\). Set
\[
C_q(\theta)=\frac1q\sum_{j=0}^{q-1}|F(\theta+j/q)|^2,\qquad
G_q(\psi)=C_q(\theta_0+\psi/q)-c .
\]
These use **all** genuine score collisions modulo \(q\), regardless of whether the two raw residues are equal. The nonzero Fourier coefficient of \(G_q\) at \(s\) is \(e(qs\theta_0)r_{qs}\), where \(r_h\) counts original ordered binary chords of score \(h\). Thus the [unpruned first-power quotient Gram](../checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md) gives, uniformly for every fixed actual common center \(\theta_0\),
\[
\left\|\sum_{q\in\mathcal P}G_q\right\|_2\ll_{f,\epsilon}M^\epsilon n.
\]
There is no substitution of a new value of \(\theta_0\) at each \(\psi\).

For every measurable \(J\subseteq\mathbb T\) there is the exact positive pullback
\[
 \int_J C_q(\theta_0+\psi/q)\,d\psi
     =\int_{\{\,\theta:q(\theta-\theta_0)\in J\,\}} |F(\theta)|^2\,d\theta .
\]
This is the change of variables on the \(q\) disjoint inverse branches of multiplication by \(q\), including the factor \(1/q\) already in \(C_q\). In particular, if \(E\subseteq\{|F|\ge V\}\) has \(\mu=|E|\), and \(q(E-\theta_0)\subseteq J\) modulo 1 for every \(q\in\mathcal P\) (null exceptions are harmless), then
\[
 \boxed{\quad K(V^2\mu-c|J|)_+\ll_{f,\epsilon}M^\epsilon n\sqrt{|J|}.\quad} \tag{1}
\]
The map on \(E\) need not be injective: all inverse-branch copies contribute on the right side of the pullback, with their true positive weight. One can also replace \(V^2\mu\) by the actual quadratic mass on \(E\), and allow different \(E_q\) after summing \(\int_{E_q}|F|^2-c|J|\) over \(q\). Equivalently, denoting the actual total ordinary dilation image of \(E-\theta_0\) by \(J\), either \(|J|\gg V^2\mu/n\) or \(|J|\gg M^{-\epsilon}K^2V^4\mu^2/n^2\) (allowing a change in \(\epsilon\)). The first alternative comes from the true zero-score baseline and must not be dropped.

## One exact full rational comb, many physical arcs, no coprimality assumption

Let
\[
I=\theta_0+(\mathbb Z/D)+[-h,h]\subset\mathbb T,\qquad
E=I\cap\{|F|\ge V\},\qquad \rho=|E|/|I|,
\]
where \(D\ge1\) is any integer and \(\mathbb Z/D\) denotes the \(D\) evenly spaced angles modulo 1. If the windows overlap, the expression means their union. For every \(q\in[Q,2Q]\), the common image is contained in
\(J=(\mathbb Z/D)+[-2Qh,2Qh]\), which has \(|J|\le 2Q|I|\). There is no need for \(q\) to be coprime to \(D\) or for the dilated windows to remain disjoint. Taking all ordinary primes in the interval, (1) gives
\[
 \rho \ll_f nQ/V^2 + M^\epsilon n/(V^2\sqrt{Q|I|}),
\]
where the prime logarithm is absorbed into \(M^\epsilon\). If \(A=\rho V^2/n\) is sufficiently large, choose a dyad \(Q\asymp A\) with a sufficiently small absolute implied constant; then \(2Q\le n\) since \(\rho\le1\), \(V\le n\). Absorbing the \(c|J|\) term in (1) gives
\[
 \boxed{\quad
 |E| \ll_{f,\epsilon} M^\epsilon \frac{n^3}{\rho^2V^6},
 \qquad |E|\,V^8\ll_{f,\epsilon} M^\epsilon \frac{n^5}{\rho^2} .
 \quad} \tag{2}
\]
For the second inequality use \(V\le n\). For a genuine dyadic shell \(V\le|F|<2V\), set \(E\) to the intersection of that shell and \(I\); its actual eighth contribution differs from \(|E|V^8\) by a fixed factor. The same proof permits this shell version without changing the center or prime bank. One \(n^{-o(1)}\)-dense coherent comb therefore pays the fifth-scale amount in that amplitude shell whenever \(\rho V^2/n\) tends to infinity. This does not require \(V\) to be near \(n\); for instance fixed \(V\ge n^{1/2+\delta}\) and \(\rho=n^{-o(1)}\) are sufficient. A single ordinary real angular interval is \(D=1\).

## Sparse grids and arbitrary small subbanks after one genuine row purge

There is a uniform refinement useful when selecting the prime bank *after* fixing a rational grid. For \(q,q'\in[Q,2Q]\) set
\(\mathcal G(q,q')=\sum_{s\ne0}r_{qs}r_{q's}\), a nonnegative matrix. The unweighted full-bank Gram bounds its total by \(M^\epsilon n^2\). For each \(\epsilon>0\), use this bound initially with a smaller exponent and delete rows whose full sum exceeds \(M^\epsilon n^2/Q\). The deleted ordinary primes are \(o(Q/\log Q)\) when \(Q\) tends to infinity at a fixed power of \(M\) (the small number of bounded \(Q\) cases does not enter the asymptotic assertions). For every subset \(\mathcal P'\) of the remaining primes, of cardinality \(K'\), coefficient domination now gives
\[
 \left\|\sum_{q\in\mathcal P'} G_q\right\|_2^2
     \ll_{f,\epsilon} M^\epsilon n^2 K'/Q .
\]
All centers \(\theta_0\) and all subsequent subbanks are covered by the same nonnegative row deletion. The pullback receiver (1) thus strengthens to
\[
 K' Q\,(V^2\mu-c|J|)_+^2
       \ll_{f,\epsilon} M^\epsilon n^2 |J| .                         \tag{3}
\]

For example, let \(M=n^{O(1)}\), \(\mu=n^{-2+o(1)}\), \(V=n^{1-o(1)}\), and \(Q\asymp n^{1-\eta}\) for fixed \(0<\eta<1\). For **every** subbank of the retained \(q\)'s of size \(K'\le c_0V^2/(nQ)\), one has
\[
 \left|\bigcup_{q\in\mathcal P'}q(E-\theta_0)\right|
      \gg M^{-\epsilon} K' Q\mu\, (V/n)^4\, (n^2\mu),
\]
with an absolute sufficiently small \(c_0\). Indeed the set on the left has size \(\le 2K'Q\mu\), which puts it in the small-baseline branch of (3). At near-six scales, apart from subpower factors this is its maximal possible union size. No claim of disjointness between a single pair of images follows.

For an incomplete rational comb, let \(R\subseteq\mathbb Z/D\) be any chosen label set and \(I=\theta_0+R+[-h,h]\), \(\rho=\mu/|I|\), \(0<h<1/(2D)\). Use a largest residue class modulo \(D\) of the retained primes, with \(K'\gg Q/(D\log Q)\); no prime-in-progression theorem is needed. Its common multiplier on labels is some \(a\in\mathbb Z/D\), so \(J=aR+[-2Qh,2Qh]\) has \(|J|\le2Q|I|\), even when the enlarged windows overlap or \(a\) is not invertible. With \(Q\asymp \rho V^2/n\) of suitably small constant as before, and at polynomial \(Q\), (3) yields
\[
  |E|\,V^8\ll_{f,\epsilon} M^\epsilon \frac{D\,n^3 V^2}{\rho^2}.
\]
Unlike filling the grid with empty arcs, this uses density on the *actual chosen sparse comb*. For a medium band \(V=n^{1-\sigma}\), density \(n^{-o(1)}\), this pays the fifth scale whenever \(D\le n^{2\sigma+o(1)}\), provided the bank size \(Q\) is polynomial. There is no assertion that the original high band has such a sparse placement.

## A single fifth-scale budget across arbitrarily many distinct physical denominators

The previous bounds can in fact be summed over many different combs with **distinct denominators**, without a factor for their number. This uses a composite fold \(d q\) but does not assume a new composite quotient theorem. For each integer \(d\ge1\) set
\[
 B_d=\sum_{s\ne0}\left(\sum_{\substack{q\le n\\q\ \mathrm{prime}}} r_{q d s}\right)^2 .
\]
The original first-power Gram and a true divisor count give
\[
 \sum_{d\ge1} B_d
 =\sum_{z\ne0}\tau(|z|)\left(\sum_{\substack{q\le n\\q\ \mathrm{prime}}}r_{qz}\right)^2
 \ll_{f,\epsilon} M^\epsilon n^2 .
\]
Every live \(z\) is polynomial-height, and \(\tau(|z|)\) counts its genuine positive divisors; no number of denominator labels is lost.

For a denominator \(d\), allow its own center \(\theta_d\), interval radius \(h_d\le1/(2d)\), nonempty \(R_d\subseteq\mathbb Z/d\) with \(\alpha_d=|R_d|/d\), and amplitude \(V_d\). Write
\[
 I_d=\theta_d+R_d+[-h_d,h_d],\quad
 E_d\subseteq I_d\cap\{|F|\ge V_d\},\quad
 \mu_d=|E_d|,\quad \rho_d=\mu_d/|I_d|.
\]
Choose \(q\asymp Q_d\asymp \alpha_d\rho_d V_d^2/n\) with adequately small constants, still \(2Q_d\le n\); require \(\alpha_d\rho_d V_d^2/n\) sufficiently large. For this denominator use the exact projection \(C_{dq},G_{dq}\) defined as before but with **composite** multiplier \(dq\), keeping the original signal \(F\). Directly from its coefficient \(e(dqs\theta_d)r_{dqs}\) and positivity of \(r_{dqs}\),
\[
  \left\|\sum_{q\asymp Q_d}G_{dq}\right\|_2^2\le B_d .
\]
The ordinary-prime restriction on \(q\) alone is exactly what the original Gram needs. The multiplier \(dq\) sends every rational tooth of \(I_d-\theta_d\) to zero; all its true images lie in
\[
 J_d=[-2dQ_d h_d,2dQ_d h_d]\pmod1,\qquad
 |J_d|\le 2 Q_d |I_d|/\alpha_d .
\]
The exact positive pullback for the composite map still holds, with all \(dq\) inverse branches and no injectivity hypothesis. Therefore \(\int_{J_d}\sum G_{dq}\ge K_d(V_d^2\mu_d-c|J_d|)\ge K_d V_d^2\mu_d/2\), where \(K_d\gg Q_d/\log(2Q_d)\) is the true ordinary bank size. Cauchy on \(J_d\) gives
\[
          \boxed{\quad
               |E_d|V_d^8
                 \ll_{f,\epsilon} M^\epsilon B_d\,n\,
                       \frac{V_d^2}{(\alpha_d\rho_d)^2} .
            \quad}                                                     \tag{4}
\]
For a true dyadic band the left side is comparable to its actual eighth contribution. In particular any family with one such comb per distinct denominator and \(\alpha_d\rho_d\ge \lambda V_d/n\) for every member carries total eighth contribution at most \(M^\epsilon n^5/\lambda^2\). There is no assumption that the selected sets are disjoint; their sum itself is bounded. With complete combs one can use the simpler common condition \(\rho_d\ge\lambda\), because \(V_d\le n\). The cover by sufficiently dense original combs, not the number of denominators or choice of independent centers, is the missing hypothesis for a global application. Reusing a fixed denominator for many independent centers is not free. A maximum over center, width or a single amplitude shell at each \(d\) obeys the same bound. The exact coefficient upper and pullback also allow a different center for each \(q\) if the corresponding \(E_{d,q}\) and one common \(J_d\) are genuinely supplied; replace \(K_d V_d^2\mu_d\) by their total quadratic mass.

**Scope and non-claims.** A small measure discrete high set need not be dense in any useful complete comb. Repeated unrelated centers at the **same** denominator are not automatically paid, and sparse denominators with insufficient tooth density are not covered by (4). In the hypothetical near-six regime \(\mu=n^{-2+o(1)}\), \(V=n^{1-o(1)}\), the union of normalized physical angle images for \(q\asymp n^{1-\eta}\) must have size at least \(n^{-\max(1,2\eta)-o(1)}\), by the two alternatives in (1). For \(\eta<1/2\) the unconditional lower here is only \(n^{-1-o(1)}\); the larger \(n^{-2\eta-o(1)}\) lower applies only on the small-baseline alternative. To exclude near-six via this receiver one must actually supply a smaller common dilation image for a substantial physical shell. No such supply is proved here. No sliding signed central mode, selected residue prior, or unavailable power-scale input is assumed.
