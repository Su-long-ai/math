# Target-scale genuine cubic high values on finely sampled balanced carriers

**The unrestricted scalar cubic eighth moment remains OPEN.** For the full circle and every amplitude from \(n^{3/4}\) to \(n\), a polynomially dense intersection with any supplied fixed-rank *balanced proper* carrier on an arbitrarily fine additive grid has the \(n^5\) bound with an explicit density loss. This extends the near-\(n^6\) [fine-grid carrier argument](fine-grid-cubic-spectral-carriers.md) to the actual target scale. The higher-order positive padding is essential to making the statement uniform down to the cutoff for **every** fixed rank. This does not assert that general high levels have such a carrier.

Let \(P\in\mathbf Z[X]\) be a fixed cubic, \(A\subset[1,M]\), \(n=|A|\), \(n\le M\le n^{K}\) for fixed \(K\), and \(F(\alpha)=\sum_{x\in A}w_xe(\alpha P(x))\), \(|w_x|\le1\). Set \(X=2+2\max_{x\le M}|P(x)|\). Fix an integer rank \(r\ge1\), fixed exponents \(\gamma,\eta>0\), and an integer \(s\ge r/2\). Take a prime \(N\asymp Xn^C\), with \(C=C(K,r,\gamma,\eta)\) sufficiently large, and choose any shift \(\beta\in\mathbf T\). Consider a proper parametrized carrier
\[
 {\cal P}=\{u_0+\textstyle\sum_{i=1}^r d_i k_i\bmod N:0\le k_i<L_i\},
 \qquad B=|{\cal P}|=\prod_i L_i,\qquad
 \max_i L_i\le n^\gamma B^{1/r}.
\]
For \(n^{3/4}/2\le V\le n\), let \(m\) be the number of points \(u\in{\cal P}\) with \(|F(\beta+u/N)|\ge V\), and \(\vartheta=m/B>0\). If \(\vartheta\ge n^{-\eta}\), then, for any \(\epsilon>0\),
\[
 \frac{m}{N}V^8\ \ll_{P,K,r,s,\gamma,\eta,\epsilon}\
 M^\epsilon n^5 (V/n)^{2-r/s}\,
            \vartheta^{-(2+r/(2s))}. \tag{1}
\]
All periods and the grid translation may depend on \(A\). It suffices, for example, to take a sub-power number of such carriers with density \(n^{-o(1)}\) to pay their total actual dyadic contribution. At power density \(n^{-\eta}\) the stated loss is explicit.

## 1. The actual score-difference sample

We can assume \(B/N\ge n^{-3}\) and \(V^2\vartheta\gg_P n\). If the first fails, \((m/N)V^8\le n^5(V/n)^8\), already stronger than (1). If the second fails, the exact global divisor fourth bound contributes at most \(M^\epsilon n^2 V^4\ll M^\epsilon n^4\vartheta^{-2}\), even without restricting to the carrier. The discrete fourth bound is the same (no alias for \(N>4X\), arbitrary \(\beta\)); this is stronger than (1), since \(n^4\le n^5(V/n)^{2-r/s}\) in the stated range. The diagonal \(P(x)=P(y)\) in the squared expansion has \(O_P(n)\) ordered pairs, whether or not the low roots are kept.

For each side of length \(L\), pad its integer coordinates with the nonnegative coefficient weight
\[
 h_L=1_{[-(3s+1)L,(3s+1)L]} *
          \left((2L+1)^{-1}1_{[-L,L]}\right)^{*\,2s}.
\]
This is one on \([0,L-1]\), at most one everywhere and has total mass \(O_s(L)\). The elementary finite geometric-series estimate gives
\[
 |\widehat h_L(a)|\ll_s L(1+L\|a\|)^{-2s}.
\]
The padded box need not be proper: sum over coefficient tuples with their weights. The lower contribution of the original tuples is at least \(m V^2\) by properness and the absence of a change in the actual samples. Expanding the weighted squared polynomial sum, all terms with some \(L_i\|d_i t/N\|>W\), where \(t=P(x)-P(y)\), cost in absolute value \(O_{r,s}(Bn^2W^{-2s})\). Take
\[
 W=C_{r,s}\left(n/(V\sqrt\vartheta)\right)^{1/s}.
\]
Subtract the true zero-score diagonal. At least \(c_{r,s}\vartheta V^2\) ordered **actual nonzero** chord pairs then satisfy
\[
 |t|\le X,\qquad \|d_i t/N\|\le W/L_i\quad(1\le i\le r). \tag{2}
\]
We have kept the actual weights through expansion and only used their modulus bound for an upper on unwanted terms. This lower count is positive; it does not assign fitted weights to residue values.

The full dual box without \(|t|\le X\) contains at most \(O_r(W^r N/B)\) residues. In each coordinate partition the allowed circle arc (or whole circle) into \(O(1+W)\) pieces of length at most \(c/L_i\), choosing the fixed numerical \(c\) small in terms of \(r\). On each product piece, evaluate the Fourier transform of the **original proper** box with unimodular weights on its coefficient tuples that are centered at that piece. Its modulus there is at least \(c_r B\), by the geometric series or by all terms having argument in one common sector. Parseval at those same \(B\) distinct grid points gives \(O_r(N/B)\) such residues per product piece.

## 2. No multidimensional lift for the stated balanced carrier

Use the ordinary full-rank integer lattice
\[
 \Lambda=\{(t,z_1,\ldots,z_r):z_i\equiv d_it\pmod N\}
\]
of determinant \(N^r\), and the symmetric box \(D\) given by
\(|t|\le X,\ |z_i|\le NW/L_i\). It satisfies
\(\operatorname{vol}(D)/\det\Lambda\asymp_r X W^r/B\).
Write \(\lambda_1\le\cdots\le\lambda_{r+1}\) for its successive minima, and let \(a\) be the number at most one. By \(B/N\ge n^{-3}\) and \(W\ll n^{(1/4+\eta/2)/s}\), the volume ratio is less than a small constant when \(C\) is sufficiently large, so \(a\le r\). If \(r=1\) this finishes the lift. If \(r\ge2\) and \(a\ge2\), Minkowski's second theorem gives
\[
 \lambda_{r+1}\gg_r (B/(X W^r))^{1/(r-1)}.
\]
Indeed the first \(a\) minima are at most one and at most \(r-1\) factors remain. Mahler transference gives a nonzero dual lattice point with polar norm \(O_r(1/\lambda_{r+1})\). The dual point is of the form \((b_0,\ldots,b_r)/N\), with integers satisfying \(b_0+\sum d_i b_i=0\bmod N\) (test the vector \((1,d_1,\ldots,d_r)\) and each \((0,0,\ldots,N,\ldots,0)\)). Consequently
\[
 |b_0|\ll_r (N/X)/\lambda_{r+1},\qquad
 |b_i|\ll_r L_i/(W\lambda_{r+1}).
\]
The lower exponent for \(\lambda_{r+1}\) is at least
\((C-3-r(1/4+\eta/2)/s)/(r-1)\); the upper exponent for every \(L_i\) is \((3K+C)/r+\gamma\). For large enough fixed \(C\) the former exceeds the latter by a fixed margin. Thus every \(b_i\), \(i\ge1\), is zero, and \(|b_0|<N\) so the congruence kills \(b_0\), a contradiction. The lattice inputs here are exactly the fixed-dimensional Minkowski/Mahler bounds used and referenced in the [earlier fine-grid argument](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box).

There is at least one nonzero \(t\) from (2); hence all boxed lattice points lie on a single rational line whose projection to \(t\) is injective. Its integer lattice points are consecutive multiples of one primitive lattice vector (primitive **in \(\Lambda\)**). Their first coordinates form one integer arithmetic progression of length \(O_r(W^r N/B)\) by the dual residue bound and \(2X<N\). No residue wrap occurs. Fix one actual root at one end of the chords in (2). Some translate of this progression then contains \(\gg\vartheta V^2/n\) physical \(P(x)\) occurrences. The [cubic AP bound](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box) gives
\[
 \vartheta V^2/n\ll M^\epsilon (W^r N/B)^{1/3}.
\]
This bound also counts roots rather than values, since multiplicity of any cubic value is at most three. Its step either has polynomial height (because two distinct scores occur) or contributes at most one value. Cubing, substituting \(W\) and multiplying by \(\vartheta V^8\) gives (1) after reallocating \(\epsilon\).

A useful *less balanced* case in rank two follows from the same proof. Write \(L_*=\min(L_1,L_2)\). For two minima at most one, the fixed-dimensional lattice-point bound and the divisor multiplicity of each nonzero ordered score difference give
\[
 (\lambda_1\lambda_2)^{-1}\gg M^{-\epsilon}\vartheta V^2,\qquad
 \lambda_3\gg M^{-\epsilon} B\vartheta V^2/(XW^2).
\]
Thus rank one and (1) still follow if \(L_*\ge M^{2\epsilon}XW/(\vartheta V^2)\), with \(C\) as above and \(n\) large. The dependence on \(\epsilon\) can absorb all constants. This is a genuine shortest-side criterion, not a charge on an arbitrary unbalanced progression.

## 3. Real-circle placement and limit

Place the real interval of length \(1/N\) centered at each carrier grid point. These intervals have disjoint interiors. The global derivative is \(O(nX)\); for large \(C\) the variation across a cell is \(\ll V\). Thus a real point with \(V\le |F|\le2V\) in one of these cells implies a carrier center of amplitude at least \(V/2\). Its true real dyadic contribution is at most \((2V)^8 m_{V/2}/N\). If the real dyadic intersection has relative density \(\vartheta_0\) in the full cell union, then \(m_{V/2}/B\ge\vartheta_0\) and (1) applies with at most its loss. This is an estimate on the original full-circle scalar integral, not an auxiliary slice or a new prime average.

The assumption of a physical balanced carrier is not currently forced. In particular the raw binary dual-additive-energy argument at a level of measure \(\mu\) and height \(V\) only gives \(E(1_\Omega)\gg M^{-\epsilon}\mu^4 V^8/n^6\). If \(\mu V^8=n^{5+\delta}\), the normalized ratio to \(\mu^3\) is only \(n^{-1+\delta-o(1)}\), not near-doubling. The [unconditional literal near-unit branch](support-near-unit-cubic-inverse-littlewood-offord.md) uses a different integer-side carrier and does not bootstrap arbitrary moderate heights to that branch.
