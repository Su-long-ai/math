# A true cross-lag projective forecast and its sharp coherent Gauss price

**Unrestricted scalar eighth moment OPEN.** This gives a positive upper for a family of true forecasts at the exact original lag, and shows exactly why imposing such a forecast is not a free mask for the [untrimmed joint Haar bound](support-literal-alternate-rootwise-mode-haar.md).

Use the same \(Q\) odd squarefree and good for the fixed cubic, \(Q\mid m\) preselected, original old nonnegative root-product weights and \(C(E)=C(F)\), actual integer \(m\mid t\). In the rootwise alternate recut put
\[
 (a,b;c,d)=(x-u,y-v;X-U,Y-V)\pmod Q,\quad
 z=f(x)-f(u)=f(y)-f(v),\quad
 z'=f(X)-f(U)=f(Y)-f(V).
\]
Let \(\Delta=z-z'\), \(\Pi=ab,\ \Pi'=cd\). The original alternate gap denominator and phase satisfy
\[
           D'=(a-c)(b-d),\qquad H'D'=\Delta(\Pi-\Pi').
\tag{1}
\]
This is the sum of the two original Möbius terms, not a new additive phase.

Choose an arbitrary function \(\lambda(z,z')\in(\mathbb Z/Q)^\times\), fixed before the individual gap pairs, and retain the genuine predicted stock
\[
           \Pi-\Pi'=\lambda(z,z')\Delta,\qquad \Delta,D'\text{ units}.
\tag{2}
\]
In particular \(H'\) is a unit there. The forecast can vary over all actual modular score pairs without a menu-size loss; it does not see either hidden raw gap pair. Denote by \(W_H\) the original positive mass with this mask and \(H'=H\bmod Q\), and by \(W=\sum_H W_H\) its weight. Then
\[
                   W_H\ll C_0^{\omega(Q)}D_{Q;m},
         \qquad W\ll C_0^{\omega(Q)}Q D_{Q;m}.              \tag{3}
\]
The actual modulus \(m\) occurs on both sides; these bounds are not for row-dependent marks.

## 1. Genuine constant-valence fibre, including double-zero axes

Fix \(z,z'\), \(H\) and hence \(\lambda\), and consider one prime \(p\mid Q\). Given actual top gaps \(a,b\), the two bottom gaps obey
\[
         cd=ab-\lambda\Delta,\qquad
         bc+ad=ab+cd-\lambda\Delta^2/H.                   \tag{4}
\]
If \(a,b\) are both nonzero this line and the product equation give at most two ordered \((c,d)\). If exactly one of \(a,b\) is zero, the denominator condition forces the opposite entry of the bottom pair at that coordinate nonzero; the line pins it, and the product pins the other. The reverse estimate is identical by switching the two lag shores. No generic smoothness assumption is needed.

If \(a=b=0\), then the **actual** score \(z=0\). Equation (4) gives \(cd=-\lambda\Delta\ne0\), hence \(D'=cd\) and \(H=-\Delta=z'\). Thus both \(S\)-scores are fixed by \(H\) on this exceptional factor and only the bottom gaps vary. Similarly \(c=d=0\) forces \(z'=0,z=H\), with the reverse role. Both double zeros cannot occur since \(\Delta\) is a unit.

Now insert the same \(\beta,\eta\) shifts as in the rootwise splice, and use \(H_z^+(a)\overline{H_z^+(b)}\) and \(H_{z'}^-(c)\overline{H_{z'}^-(d)}\) as the actual top and bottom gap vectors. For each prime partition into the generic factor \(D\) and the two possible axis factors \(S\). The generic mask is a bipartite graph of maximum degree two in either direction by (4), so has Schur norm at most two. Its CRT tensor norm is at most \(2^{|D|}\), even though the true vectors need not tensor. The axis factors are a single prescribed gap pair on one side and a bounded mask of gaps on the other; discard that latter mask after absolute values and sum on its own side. The corresponding \(z_S,z'_S\) are uniquely determined by \(H\) and the two axis choices, not freely enumerated.

Concretely, after taking the generic operator norm, the upper gap-vector marginal is bounded pointwise by
\[
 N_z(a_D)N_z(b_D),\qquad
 N_z(d_D)=\sum_{d_S}|H_z^+(d_D,d_S)|,
\]
and similarly on the lower side. The norm of that tensor in the \(D\) variables is \(\|N_z\|_2^2\). Uniformly for the fixed axis scores, the [partial rootwise norm bound](support-literal-alternate-rootwise-mode-haar.md#1-setup-and-full-joint-haar) gives
\(\sum_{z_D}\|N_z\|_2^2\ll C_1^{\omega(Q)}\), likewise for the other shore. Any residual unit masks on generic gaps are part of the original Schur graph; the forecast can vary with \(z_D,z'_D\) since the individual norm is uniform. Hence no score sum costs \(Q\). Sum the at most \(3^{\omega(Q)}\) partitions. Restore the norm envelope \(H_Q(\beta+\eta)^2H_Q(\beta)^2\) and its original positive average for \(m\mid t\). This proves the first bound of (3), then sum over \(H\).

## 2. Sharp scale after genuine score-only calibration

For any fully active \(\chi=\prod_{p\mid Q}\chi_p\), on (2) multiply the old literal factor \(\chi(D')\) by the score-only factor
\(\bar\chi(\lambda(z,z'))\bar\chi^2(\Delta)\). It becomes \(\bar\chi(H')\), exactly. Therefore, on the same original stock,
\[
 W\frac{\sqrt Q}{\varphi(Q)}
  \ \le\ {\mathbb E}_{(\xi,Q)=1}\left|\sum_H W_H\,\bar\chi(H)e_Q(\xi H)\right|
  \ \le\ \left(\frac{Q}{\varphi(Q)}
                  C_0^{\omega(Q)}W D_{Q;m}\right)^{1/2}.   \tag{5}
\]
For the lower bound multiply by \(\bar\chi(\xi)\) and use the primitive Gauss identity of absolute value \(\sqrt Q\); each \(H\) is a genuine unit. For the upper bound, positivity of the squared norm permits completing the additive Haar average, then Parseval and (3). This is a lower for each fixed fully active character and an average for the same additive modes, not the selection of an independent \(\xi\) after seeing each row. It does not force a contradiction: once \(W\) has the natural size \(QD_{Q;m}\), both sides are of order \(\sqrt Q D_{Q;m}\) up to subpower factors.

## 3. An actual integer interval verifies that the loss cannot vanish

Take pure cubes, \(p>3,\ p=2\bmod3,\ p\le(\log X)^{1/30}\) tending to infinity, \(Q=m=p\), and the actual weight-one interval with the 0-class removed. The [seven-class interval law](support-interval-seven-class-tangent-baseline.md) applies to every compatible unit residue tuple, individually. There are \(\asymp p^6\) compatible tuples with the old \(p\mid t\), both \(z,z'\ne0\), \(\Delta\ne0\), \(D'\ne0\), and \(\Pi\ne\Pi'\). In fact choose distinct nonzero \(z,z'\), then all four true cross chords independently in \(f(u)-f(v)=z\) or \(z'\); each has \(p-O(1)\) choices since cubing is bijective. These nonzero scores automatically give nonzero gaps. For each fixed nonzero gap the chord multiplicity is at most two. A denominator zero or equality of the two gap products therefore deletes only \(O(p^3)\) of the \(\asymp p^4\) choices for each score pair. Every pair remaining has one nonzero \(\lambda=(\Pi-\Pi')/\Delta\). Pigeonhole one deterministic \(\lambda(p)\) retaining \(\gg p^5\) types.

The interval law makes this true weight \(W\gg X^5/p^2\). It also gives \(D_{p;p}\ll X^5/p^3\), as the four corresponding raw matches leave at most \(p^4\) residue types. The summed absolute error in either use is smaller than its main scale at the stated log range. Actual root repeats and exact \(t=0\) can be removed at negligible cost on this interval as in the cited law. Keeping the complete original weight before that optional removal, (5) exhibits mean at least \(X^5/p^{5/2}\) for **each** nonprincipal character, and hence for the joint Haar average too.

This is an actual \(n^5\)-scale ordinary family. It proves that the unbinned \(C_0 D_{p;p}\) joint Haar upper cannot persist with no price under (2) plus this score-only calibration. A factor of order \(\sqrt p\) is necessary even on actual octets; (5) pays it. A multiplicative/additive \(L^1\) comparison that treats the product co-bin as a cut of the earlier freely separable binary weights is invalid. Conversely, (3) would be useful if a genuinely excessive original population forced substantially more mass than the uniform \(1/Q\) at an early-predicted projective slope while \(D_{Q;m}\) was small. None of the co-bin, upper or interval benchmark proves such a supply.

[Regression](../experiments/literal_cross_lag_projective_forecast.js): 389,920 live directed gap fibres at four primes, 6,016 double-zero axis cases, 439,912 compatible pure-unit residue tuples, and four complete Gauss comparisons. It tests the exact equations and signs, not the asymptotic interval estimate.
