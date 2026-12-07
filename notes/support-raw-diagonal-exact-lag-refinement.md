# Exact raw-diagonal refinement inside one true old lag mark

**Unrestricted \(E_8\) OPEN.** This refines the old-lag raw diagonal from \(U\) to \(V\) without changing its preselected actual \(m\mid t\). It gives a precise transfer, a stable phase alternative, and a limitation on using small fine alphabets: the total positive transfer cannot be applied to the nonzero-lag part alone.

Let \(U\mid V\mid m\), \(L=V/U\), and use the physical old lag and the common true scalar equality in [the CRT rootwise bound](support-literal-alternate-rootwise-crt-splice.md#5-exact-extra-actual-lag-projectors-and-weighted-short-windows). Write \(D_{U;m}\) for the original same-\(C\) mass with all four corresponding raw residues equal mod \(U\), additionally \(m\mid t\), and let
\[
 H_W(\alpha)=\sum_{r\bmod W}
           \left|\sum_{x\equiv r\bmod W}w(x)e(\alpha f(x))\right|^2 .
\]
Thus on the identical real root-product weights \(D_{U;m}=\frac1m\sum_{j\bmod m}\int H_U(\alpha+j/m)^2H_U(\alpha)^2\,d\alpha\).
For a fine class relative to a coarse \(r\bmod U\), set
\[
 \Gamma_{r,b}(\alpha)=\sum_{x\equiv r+Ub\bmod V}w(x)e(\alpha f(x)),\quad
 P_r(b)=\frac{f(r+Ub)-f(r)}{U}\in\mathbb Z[b],\quad b\bmod L .
\]
A true shift by \(h/V\) inserts the exact frequency \(P_r(b)\) and a unary constant for each coarse class, so
\[
 H_U(\alpha+h/V)=L\,H_V(\alpha)\,u_h(\alpha),\qquad
 u_h=\frac{\sum_r|\sum_b\Gamma_{r,b}e_L(hP_r(b))|^2}
                  {L H_V(\alpha)} .
\]
Take \(u_h=0\) if \(H_V=0\). At \(H_V>0\) the expression is a convex combination of squared overlaps of each **actual** normalized fine profile with its \(P_r\)-chirps, using weights \(g_r=\sum_b|\Gamma_{r,b}|^2/H_V\).

Split the circle into the \(V\) shifts of \(\beta\in[0,1/V)\), and \(j=j_0+h(m/V)\), \(0\le j_0<m/V\). The two endpoint shifts are now independent on exactly the original lag. With \(\beta'=\beta+j_0/m\), and
\[
 d\nu_{V,m}(\beta,j_0)
       =\frac{V^2}{mD_{V;m}}H_V(\beta)^2H_V(\beta')^2\,d\beta,
\]
the normalized identity is
\[
 \boxed{\ D_{U;m}=L^2D_{V;m}\,
       \mathbb E_{\nu_{V,m}}\big[P_2(u(\beta))P_2(u(\beta'))\big]\ },\qquad
          P_2(u)=\sum_h u_h^2 .                              \tag{1}
\]
There is no independence assumption about the two actual scores or any conditioning at a prime naming another lag.

If each \(P_r\) acts as a permutation on the fine residue ring, then \(\sum_h u_h=1\) and
\[
                            D_{U;m}\le L^2 D_{V;m}.          \tag{2}
\]
This includes \(V=Q^{j+1},U=Q^j\) for \(j\ge1\) on any actual alphabet with \(f'(r)\) a unit at the chosen primes: Taylor makes \(P_r\) linear modulo each new top prime, and the same unit linear term gives permutation through further powers by Hensel. It also permits fresh inert primes for pure cubes at squarefree exponents. Thus a high ratio to the actual baseline \(T_m/U^2\) propagates to finer residues with the *same* normalization \(T_m/V^2\), provided the original full \(m\) actually contains the factors. Nothing here supplies such a full \(m\) from \(T\).

More generally assume derivative-unit support at every prime of \(L\) and good leading cubic prime factors. At primes of \(L\) not dividing \(U\), each fibre on that actual support has bounded size at most three, including prime powers by simple-root Hensel; at primes dividing \(U\) the local \(P_r\) is a permutation. Distinct full \(P_r\)-chirps have mutual absolute overlap \(\le2/\sqrt{\min_{p\mid L}p}\): at a prime dividing \(U\) with active difference it is zero; at a fresh prime of conductor \(p\) use Weil, and for higher conductor the last-digit summation requires the derivative to be zero mod \(p\), at most two base classes. This overlap calculation uses the whole fine coordinate domain; the fibre bound uses the actual derivative-unit root support. Apply the heavy-alias Gram estimate of [the saturation null](support-old-lag-alias-saturation-null.md#1-aliases-force-a-sharp-lower-for-the-raw-diagonal-with-stability), also valid for the convex combination \(u_h\): a heavy set of \(u_h\)'s has bounded total row overlap being the weighted mean of the corresponding bounds for each coarse \(r\). With \(\varepsilon_*=O(3^{\omega(L)}(\min_{p\mid L}p)^{-1/4})\), this gives \(P_2(u)\le (1+\varepsilon_*)\max_h u_h+\varepsilon_*\), hence (2) with factor \(1+O(\varepsilon_*)\) when this error is small. Near equality in (2) forces a common \(h\) aligning the true \(\Gamma_{r,b}\) inside each coarse cell in their squared-norm weighted average, not an actually smaller alphabet. The two endpoints of (1) can have different maximizing \(h\)'s.

A true occupancy refinement: let \(s_r\) count the actually occupied \(V\)-classes over \(r\bmod U\), irrespective of complex phase cancellations. Cauchy gives \(\max_h u_h\le \sum_r g_r s_r/L\). Thus in the permutation case one can replace \(L^2\) in (2) by \((\max_r s_r)^2\), or by the product of the two weighted occupancies inside the actual measure of (1). The nonpermutation case has the explicit extra \(\varepsilon_* L\) per endpoint. This uses physical root support, not the number of possible formal top digit values. Even a large gain from occupancy does not automatically put the surviving terms onto a single small alphabet; the [actual colour-menu criterion](support-raw-diagonal-colour-alphabet.md) is a separate step.

**Why the total transfer does not erase the true repeat diagonal.** If \(V>M\), the positive \(D_{V;m}\) contains only actual equality of each paired root, hence exact \(t=0\), while the earlier \(D_{U;m}\) may have positive eight-distinct nonzero-lag mass. For example use pure cubes on the 5-unit roots up to \(39\), \(U=5,\ V=m=125\). The two lag quartets (upper \((x,y;u,v)=(1,4;31,9)\), lower \((X,Y;U,V)=(29,3;39,18)\)) share exact \(t=-29125\), a nonzero multiple of 125. In the original two-row order these are \(E=(1,4;29,3)\), \(F=(31,9;39,18)\). They have the same exact old \(C\), the four corresponding raw matches modulo 5, and eight different roots. So no off-diagonal form of (2) holds universally. Removing \(t=0\) from the positive averaging in (1) is not free: a nonzero positive-definite lag weight necessarily has positive value at zero. Nor does comparing total \(D\)'s prove any spectral upper on the repeater-subtracted difference. A global proof needs a separate marked nonzero-lag receiver or an actual alphabet reduction at a moderate \(V\), not a claim that taking \(V>M\) has disposed of the original positive stock.


## Centered comparison with an explicitly billed stability error

There is a correct one-sided replacement for the false diagonal-free transfer. Work first with actual permutation fine fibres, and let \(\Pi_W\) average over the shifts \(j/W\). Put
\[
 A=\Pi_m(H_U^2)/L,\qquad B=\Pi_m(H_V^2),\qquad
 \rho=1-D_{U;m}/(L^2D_{V;m}).
\]
Averaging the first alias identity over the shifts \(j/V\) gives \(\Pi_V H_U^2=L H_V^2P_2\), with no change to its true \(m\)-filter since \(\Pi_m\Pi_V=\Pi_m\). Hence \(0\le A=\Pi_m(H_V^2P_2)\le B\), and
\[
 \|B-A\|_2^2\le\|B\|_2^2-\|A\|_2^2=\rho D_{V;m}.
\]
Let \(D_{W;m}^{\ne 0}\) count only the original exact nonzero lags. Orthogonality on the whole circle gives \(D_{W;m}^{\ne0}=\|(\mathrm{Id}-\mathbb E_\alpha)\Pi_m H_W^2\|_2^2\). Therefore
\[
 \boxed{\ \left|\sqrt{D_{U;m}^{\ne0}}/L-\sqrt{D_{V;m}^{\ne0}}\right|
          \le\sqrt{\rho D_{V;m}}\ }.                           \tag{3}
\]
The term \(\rho D_{V;m}\) is indispensable. In particular at \(V>M\), \(B\) is a constant and \(A/B\in[0,1]\). Its second moment is \(1-\rho\), so its variance is at most \((1-\rho)-(1-\rho)^2=\rho(1-\rho)\). Thus the nonzero marked mass is at most \(L^2D_{V;m}\rho(1-\rho)\) in that regime. This only helps when measured on the original ratio: generally \(L^2D_{V;m}\) can be much larger than \(D_{U;m}\).

If only the incoherence bound is available, the same argument uses \(B'=(1+O(\varepsilon_*))B\) in place of \(B\), now a pointwise majorant, and the defect \( \|B'\|_2^2-\|A\|_2^2\). In neither case is a signed \(t\ne0\) projection treated as a positive time-shift density.

Run [the nested-modulus regression](../experiments/raw_diagonal_exact_lag_refinement.js) to test 210 weighted joint alias identities on seven nested moduli, and the distinct-root exact counterexample.
