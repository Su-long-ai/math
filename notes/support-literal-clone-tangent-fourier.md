# The same physical clone tangent phase has sharp complete-plane square-root dispersion

This supplements [the small-prime shared-curvature scorer, §5](https://github.com/Su-long-ai/math/blob/de6704592626f4f2c40f8df06c3748772d7ca5d0/notes/support-joint-regular-double-nonprincipal-scorers.md#5-complementary-first-digit-receiver-inside-a-raw-clone-cell). It preserves the actual old positive row pads whenever the underlying cohort is a product of two old vertex lists. The resulting conditioned first-digit lower and complete-plane upper meet at the **same** power, not a contradiction. The modulus here is that actual small auxiliary prime \(q\); this is not a transfer to the older large native \(p\), nor a new estimate for a curvature-marked \(q\). The main scalar eighth moment is still open.

## 1. The original four actual digits are an affine 3-plane, not a free extra pad

Fix the actual nonzero exact \(t\) and one permitted common raw cell \((x_0,y_0,z_0,w_0)\bmod q\), in which \(j=x_0-y_0=z_0-w_0\ne0\) modulo \(q\). Write \(a_\nu=f'(\mathrm{head}_\nu), b_\nu=f'(\mathrm{tail}_\nu)\), \(S_\nu=a_\nu+b_\nu\). Throughout this note the two genuine slots satisfy
\[
 a_\nu b_\nu(a_\nu-b_\nu) S_\nu (S_\nu-j^2)(a_\nu-j^2)\ne0
 \quad(\nu=1,2).
 \tag{1}
\]
The old vertical factors are units and have fixed reductions on this cell. Conditions (1) are fixed cell conditions; no global lower for these cells is asserted.

Fix literal integer representatives of the four raw residues. The four second digits satisfy one affine equation from the **same exact** difference of scores \(t\). Use as coordinates \(Z_E=(g_E,\ell_{1,E},\ell_{2,E})\), where \(g_E\) is the first higher digit of the upper score \(G=f(x)-f(y)\) after subtracting its fixed base score, and \(\ell_{\nu,E}\) are the first higher digits of the two actual gaps after subtracting their respective fixed base gaps. This is an affine isomorphism with \(\mathbb F_q^3\): for each chord the \(2\times2\) recovery uses
\[
 a_\nu A_\nu-b_\nu B_\nu=\text{score digit},\qquad
 A_\nu-B_\nu=\text{gap digit},
\]
with determinant \(b_\nu-a_\nu\). The lower score digit differs from the upper one by the fixed exact carry of \(t\). Thus the **true** difference \(Z_F-Z_E=(\delta,\ell_1,\ell_2)\) is exactly the one in the original first-order formulas, including when the two integer base gaps differ by a multiple of \(q\).

On the first-order-live branch let \(u_\nu=\delta/\ell_\nu\), and put
\[
 R_\nu(U)=
 \frac{a_\nu(U-b_\nu)(U+j^2-S_\nu)}
 {(a_\nu-b_\nu)U(S_\nu-U)}.
\]
The literal normalized horizontal score is \(j(u_1+u_2)\), and the actual normalized multiplicative word \(q^{-2}V\), up to the **fixed unit** of the old vertical factors in this cell, is
\[
 \delta^2 R_1(u_1)R_2(u_2).
\]
No nonconstant factor has been divided out. A factor \(e_q(\eta\delta)\) is exactly a row/column diagonal gauge on the old scores, not an independent edge label. Extend the kernel by zero whenever \(\delta\ell_1\ell_2=0\), a displayed rational factor is undefined, or its numerator is zero. These are precisely the first-order unit tests in the stated chart.

## 2. A fixed-mode complete convolution upper, uniformly including \(\xi=0\)

For \(\chi^2\ne1\), any \(\xi,\eta\in\mathbb F_q\), the preceding difference kernel on \(\mathbb F_q^3\) has unnormalized counting-measure \(\ell^2\) operator norm \(O(q^{3/2})\), with an absolute constant. To see this, Fourier diagonalize the difference kernel and write a joint Fourier coefficient, up to the fixed unit and an arbitrary sign of the frequencies, as
\[
 q\sum_{\delta\in\mathbb F_q^\times}
 \chi^2(\delta)e_q(\omega\delta)
 T_1(\omega_1\delta)\,T_2(\omega_2\delta),\qquad
 T_\nu(s)=q^{-1/2}\sum_{v\ne0}e_q(\xi j/v+sv)\,
 \chi\!\left(C_\nu\frac{(1-b_\nu v)(1+(j^2-S_\nu)v)}{S_\nu v-1}\right).
 \tag{2}
\]
Here \(v=u_\nu^{-1}\), \(C_\nu=a_\nu/(a_\nu-b_\nu)\), and \(\omega\) incorporates \(\eta\). Zeros and poles are omitted. In particular the outer \(\chi^2\) in (2) is the character of the **actual** \(\delta^2\).

We use the Fourier–Deligne properties as in [Fouvry–Kowalski–Michel, Algebraic twists, Lemma 8.1](https://people.math.ethz.ch/~kowalski/twists.pdf), and their primary [conductor proof, arXiv:1310.3603v2](https://arxiv.org/pdf/1310.3603). Here is the nonconstant-sheaf check, since on this dimension trivial completion gives only \(q^2\). The input rank-one geometrically irreducible sheaf has three distinct nonzero tame singularities \(1/b_\nu,1/(S_\nu-j^2),1/S_\nu\), by (1), with nontrivial monodromy at each. Its behavior at \(v=\infty\) is tame and geometrically nontrivial, because the displayed rational function has order \(-1\). At \(v=0\) it is lisse for \(\xi=0\) and has Swan conductor one for \(\xi\ne0\). It is not an affine Artin–Schreier sheaf. Its normalized Fourier transform is therefore a geometrically irreducible middle extension of uniformly bounded conductor and weight zero on its lisse locus. If \(\xi=0\), omit the \(v=0\) stalk via an additive error bounded by \(q^{-1/2}\) in \(T_\nu\); its total error inside the outer sum in (2) is \(O(\sqrt q)\).

For every nonzero geometric \(s\), compact Euler characteristic for the input twisted by \(e(sv)\) gives rank \(d=3\) when \(\xi=0\) and \(d=5\) otherwise. In detail, \(H_c^0=H_c^2=0\); the affine punctures are the three tame points, and, if \(\xi\ne0\), the reciprocal pole with Swan one. The extra AS twist at infinity contributes Swan one. At \(s=0\) precisely that extra Swan term is lost, so the stalk is \(d-1\) dimensional. The middle-extension property identifies this stalk with the inertia invariants at zero. This argument needs only the dimension of the invariant space, not a guessed local character or a tame semisimplicity assertion.

When both \(\omega_\nu\ne0\), the tensor in (2) after multiplication by \(\chi^2(\delta)e_q(\omega\delta)\) cannot have geometric coinvariants. Otherwise, by irreducibility, one scaled Fourier sheaf would be isomorphic to the dual of the other twisted by the reciprocal of this rank-one factor. The AS factor is lisse at zero. Pullback by nonzero dilation preserves the \(d-1\) dimensional invariant space there; the dual has the same conclusion for the dimension needed here: its invariant subspace has dimension at most \(d\), and its space of any *specified nontrivial character* is of dimension at most one. For the latter statement, on the original representation the invariant subspace has codimension one, and any nontrivial one-dimensional character quotient of the original annihilates that invariant subspace. Hence on the dual, the \(\chi^{\pm2}\) eigenspace has dimension at most one. Twisting therefore cannot produce the other sheaf's \(d-1\ge2\) invariants. Deligne's trace estimate on their common lisse open gives \(O(\sqrt q)\) for the \(\delta\)-sum. All exceptional finite points have bounded stalk trace and complexity; neither constant depends on the order of \(\chi\).

If exactly one \(\omega_\nu=0\), the other factor has irreducible rank \(d>1\), so its rank-one twist again has no geometric coinvariants, with \(T_\nu(0)=O(1)\) on the constant side. If both vanish, use the elementary Gauss bound for the nontrivial \(\chi^2\). This proves (2) is \(O(q^{3/2})\) on every frequency, with no generic frequency proviso. Traces were normalized by \(q^{-1/2}\) on the two lines, *not* by an additional \(q^{-1}\) on the old row sum.

## 3. Actual weights, safe masks and the precise exponent comparison

Let \(a_E,b_F\) be arbitrary physical vertex coefficients on the two fixed old lists, including the literal row pads, and arbitrary fixed mode-dependent vertex gauges. Let
\[
 A_Z=\sum_{E:Z_E=Z}|a_E|,\quad B_Z=\sum_{F:Z_F=Z}|b_F|.
\]
For each cell the mode, on the above first-order unit branch, is bounded by
\[
 O(q^{3/2})\big(\textstyle\sum A_Z^2\sum B_Z^2\big)^{1/2}.
 \tag{3}
\]
Only the two actual vertex lists are collapsed into the digit coordinates, with the true weights. If all coefficients have cap \(w_*\), a declared digit \(Z\) fixes all four raw residues \(c_\nu\bmod q^2\) and its true row weight on either side is at most
\[
 Lw_* \min\{N_1(c_1)N_2(c_2),N_3(c_3)N_4(c_4)\},
 \tag{4}
\]
where \(N_\nu(c)\) counts genuinely permitted roots in that slot. This is because either true chord sets the exact opposite score by \(t\); its nonzero score has at most \(L=M^{o(1)}\) physical lifts. At an actually fixed old \(p\)-score class \(g\) with the old ambient score injection, fixing **one** physical endpoint resolves its own mate via \(g\bmod p\), then the other chord as above. The cap for the \(g\)-part is \(L w_g\min_\nu N_\nu(c_\nu)\). If \(g\) varies, sum this cap over the actual \(g\)'s in the digit. The old \(w_g=(n^2\max(N_{p,g},\lceil n^2/p\rceil))^{-1}\) was not recomputed in a smaller digit pad. No uniform \(q^2\)-root balance or short old \(g\) menu follows from (4).

At each fixed \(h'=u_1+u_2,\delta\ne0\), the coset-losing rational-map argument of the cited §5 applies outside \(O(1)\) \(h'\)-values: the four possible simple poles \(0,S_1,h',h'-S_2\) are distinct and neither canceled by the other leg's zero, after excluding those explicit linear coincidences. One can additionally partition \(h'\) into two consecutive intervals of size at most \((q+1)/2\), and choose the one carrying at least half of the good positive mass. The multiplier of this restriction has additive Fourier \(\ell^1=O(\log q)\) in normalized coefficient convention, by the geometric-series formula (removing the \(O(1)\) exceptional \(h'\)-values costs only \(O(1)\) more). Thus the same upper (3) with at most this logarithm survives every such mask. On the same positive restricted mass \(W\), after excluding \(\chi^2=1\) by square-coset orthogonality, the projection away from the principal \(h'\)-frequency retains a fixed fraction of squared norm, since its support in \(h'\) has size at most \((q+1)/2\). Joint Parseval in \((h',\delta,V/q^2)\) gives a **single** \((\xi,\eta,\chi)\), \(\xi\ne0,\chi^2\ne1\), of magnitude \(\gg W/q^{3/2}\) in this cell. Here the count denominator is \(q^2(q-1)\), and the factor \(e_q(\eta\delta)\) cannot be assumed to be trivial.

These statements allow the old product weights and the specified difference masks, not an arbitrary signed/moving edge mask. A separately removed true pairwise bad mass \(D\) can always be charged by its absolute \(D\). For example if that global pre-deletion was \(Ln^5\) in the cap-rescaled old source, its size is negligible even at lower Fourier scale \(W/q^{3/2}\) provided one has the *global* \(W\gtrsim T/(Lq^2)\) and \((7/2)\log_n q<\delta_0\) bounded away from equality under \(T\ge n^{5+\delta_0}\). This does not ensure the same ratio in each individual clone cell, nor may one pool many different raw cells before the lower without tracking the cell as a genuine direct-sum label; their missing value sets can differ.

For positive product weights the two effective digit counts
\[
 D_L=(\sum A_Z)^2/\sum A_Z^2,\qquad
 D_R=(\sum B_Z)^2/\sum B_Z^2
\]
are each at most \(q^3\). Even if \(W\) is comparable to the product of the two vertex masses, the relative bound (3) is \(O(q^{3/2}/\sqrt{D_LD_R})\), no better than the \(q^{-3/2}\) guaranteed lower. Extra room cannot come from supposing the original digits “sufficiently uniform”: exactly uniform fills the full affine 3-plane and meets this ceiling. A valid continuation would need a stronger same-weight lower or a physical restriction beyond this full-plane norm (and then still a connection to the old \(p\) action).

## 4. Uniform tangent data can be realized by true exact cubic rows

The normalization obstruction is not merely a missing symbolic case. On an exactly uniform 3-plane, every regular difference occurs equally often. At any fixed additive \(\xi\), the sum of the literal \(\chi^2\ne1\) mode with **no** \(\delta\) gauge is exactly zero: dilate \((\delta,\ell_1,\ell_2)\mapsto c(\delta,\ell_1,\ell_2)\), preserving \(h'\) and multiplying \(V/q^2\) by \(c^2\). This includes the interval and exceptional masks used above. With a nonzero \(\eta\) gauge, Gauss gives precisely the difference between this zero identity and the saturated \(W/q^{3/2}\) normalization.

One may realize the full uniform-digit model with true integer cubes at \(q=17\) (no critical-height or old superlinear-\(p\) assertion). Use signed affine coordinates \(X=(x,-y,-z,w)\) on \(\sum_{\nu=1}^4 X_\nu^3=126\). For a rational point \(P\) and \(d\) tangent there, the third intersection along \(P+\lambda d\) is
\[
 L_P(d)=P-\frac{3\sum P_\nu d_\nu^2}{\sum d_\nu^3}d.
\]
For true \(a,b\) on the same cubic, \(a+\lambda(b-a)\) has third root \(\lambda=3\sum a_\nu^2(b_\nu-a_\nu)/\sum(b_\nu-a_\nu)^3\). Take the nuclei \(P=(1,-3,6,-4)\), \(Q=(1,-3,-4,6)\). At each nucleus write \(d=(u,v,1,-(P_1^2u+P_2^2v+P_3^2)/P_4^2)\) (or use \(Q\)). Feed the two tangent outputs into the true secant formula. At the four parameter values \((16,15,6,0)\), all denominators are \(17\)-units, the output modulo \(17^2\) is \((249,87,120,3)\), and the first three parameter increments have the upper \(3\times3\) derivative minor \(4\bmod17\). The four signed raw reductions correspond to physical \((11,-2,-1,3)\), with equal nonzero raw gaps, unit verticals and (1). Each possible digit of the true affine 3-plane is attained by adding multiples of 17 to the first three parameters. To make **all** true endpoints private across the \(17^3\) rows, vary the second parameter further by multiples of \(17^2\) as needed: the derivative column is \((3,1,12,7)\bmod17\), so no coordinate function is constant on that line and only finitely many parameters repeat a previously selected signed or unsigned endpoint. Then clear all denominators by a single common \(17\)-unit integer, which just induces an invertible affine change of all digits and scales \(t\) by its cube. All pairs of distinct listed rows use eight distinct actual roots on that exact level. The common clearing denominator need not be of small height. This does not manufacture a fixed-power scalar excess or verify the old ambient prime masks.

[Standard-library regression](../experiments/check_support_literal_clone_tangent_fourier.py) checks all \(17^3\) chart digits, four exact rows after unit denominator clearing, and 108 literal mixed Fourier identities including the no-\(\delta\)-gauge zeros. The \(\ell\)-adic invariant-space argument, not the fixture, proves the uniform operator bound.
