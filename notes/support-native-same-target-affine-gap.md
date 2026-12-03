# Same-actual-target companion derivative: one native affine gap stencil

**Conditional result.** At a good inert native prime, evaluate the two actual source ports from a common positive root on **the same directed active target chord**, separately at each of two actual leaves. Fix both group derivatives. Outside specified proper masks, one prescribed affine relation between the two native directed gaps leaves only boundedly many ordered active residues. In particular a single prescribed gap on either leaf is enough. At fixed literal upper-score jump \(U\) and common exact level \(h\), signed-injective lifting then costs \(M^{o(1)}\); a predetermined menu of \(J\) relations costs \(O(JM^{o(1)})\).

This is a conditional arithmetic refinement of the [CP94 same-pair companion gate](https://github.com/Su-long-ai/math/commit/aa8ed7), not a statement about independent ports of the old B09 operator or a source of companion concentration. Compared with [the three-residue one-port decoder](support-native-three-divisor-residue-derivatives.md), it uses one gap relation but genuinely requires the additional companion derivative on the same actual roots. It imposes no relation on the undisplayed complementary targets.

## 1. Two genuine voltages and the exclusions

Let \(q>3,\ q\equiv2\bmod3\), \(f(Z)=Z^3+\kappa Z\), and \(R(X,Y)=X^2+XY+Y^2+\kappa\) over \(\mathbf F_q\). The two fixed source ports are \(c_i=(x,y_i)\), \(y_1\ne y_2\); put \(j_i=x-y_i\), \(G_i=f(x)-f(y_i)\). Both ports are evaluated on \(d=(a,v)\), with \(r=a-v\), \(D=f(a)-f(v)\), and on \(d'=(a',v')\), with \(r',D'\) defined likewise. The actual integrator [one-port formula](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-two-port-voltage-phase-label-curve.md) is
\[
 z_i=\frac{r(G_i-D)}{j_i-r},\qquad
 \theta_i=\frac{(f(a)-f(x))(j_i^2R(a,v)-G_i r)}{j_iG_i C_i(a,v)},\qquad
 C_i(a,v)=(a-x)R(v,y_i)-(v-y_i)R(a,x).
\tag{1}
\]
All points counted are on the live signed-clean chart. Thus roots and scores are injective modulo signs on the roots participating in each comparison, \(r,D,j_i,G_i,j_i-r,\theta_i\) are nonzero, and the corresponding primed units are nonzero. Fix derivative values \(z_i'-z_i=b_i,\ \theta_i'/\theta_i=m_i\ne0\). No independent replacement of the two active target roles is made.

Set \(A=G_1-G_2+z_1-z_2\), \(B=j_1z_1-j_2z_2\). Then \(B=rA\) and, for \(A\ne0\),
\[
 r=B/A,\qquad D=G_1+z_1-j_1z_1/r .
\tag{2}
\]
On \(A=B=0\), the two \(z_i\) are fixed by the source, and \(D=C_0-C_1/r\) with constants depending only on it. At fixed physical \(a\), substitute \(D=r(3a^2-3ar+r^2+\kappa)\) to get a monic quartic in \(r\). We discard this case at either leaf. Also discard \(f'(x)=0\) and \(\gamma_1=\pm\gamma_2\), where \(\gamma_i=G_i/j_i^2\).

A last allowed deletion is the source-only list of gaps of simultaneous affine poles \(C_1=C_2=0\) over \(\overline{\mathbf F}_q\). In fact \(a=x\) would force \(v=y_i\) for both \(i\), since \(f'(x)\ne0\). Subtraction and substitution give
\[
 R(a,x)=-(a-x)(v+y_1+y_2),\qquad
 2v^2+(y_1+y_2)v-y_1y_2+\kappa=0 .
\tag{3}
\]
There are at most four points, hence at most four gaps; only rational gaps affect the retained physical roots. Discard both leaves whose gap is on this list.

**Cost on the original source/one-target supply.** Suppose both records have common literal \(h\ne0\), the retained mark satisfies \(q\mid h\), and the independent first mark divides their true nonzero upper-score difference. Each mark has subpower multiplicity by divisors of those actual integers. Read all four source roots and either one target active root: fixed source-side exceptional pivot (2) gives at most four possibilities for the other residue and a fixed gap in (3) gives one. The clean mask lifts each residue at most once, and the two remaining target roots have a fixed nonzero binary score difference from \(h\). The same ordinary divisor estimate used in [the fixed-anchor lift](support-native-one-port-fixed-anchor-completion.md) gives \(M^{o(1)}\) lifts. This pays \(O(n^5 M^{o(1)})\) such original single-leaf incidences. For the three types of source flag \(f'(x)=0\) or \(\gamma_1=\pm\gamma_2\), instead read \(q\) in the original \(O(n)\)-size prime bank. The first condition allows \(O(1)\) choices of \(x\) and at most \(n^2\) of \(y_1,y_2\); the last conditions allow \(n^2\) choices of \(x,y_1\) and \(O(1)\) of \(y_2\), using \(R(x,y_2)=\pm\gamma_1(x-y_2)\). The fourth source root's score is read modulo \(q\) from \(q\mid h\) and is signed-injective. There are \(n^{2+o(1)}\) target choices at that exact \(h\) after reading both active roots, and the first mark is attached by the true score difference. This pays \(O(n^5 M^{o(1)})\) as well. These are positive original incidence deletions, not a count of all post-differencing pairs or a signed lower.

## 2. Nonconstant affine stencil \(r'=\lambda r+\mu\)

Case \(r'\equiv r\) is handled separately below. Otherwise remove the isolated equality \(r'=r\) for the moment. The two voltage equations form a linear system in \(D,D'\), of determinant \(rr'(j_2-j_1)(r'-r)\) up to harmless factors. In particular \(D,D'\) are rational functions of \(r\) of bounded degree. More explicitly set \(l=r'/r\), \(U_0=D-lD'\), \(V_0=D'-D\). Direct cross multiplication gives
\[
 j_i U_0+r'V_0=\frac{b_i(j_i-r)(j_i-r')}{r}-(l-1)j_iG_i.
\tag{4}
\]
For each true \(r\) these determine the two target pairs up to the two signs of each midpoint, since \(3(a+v)^2=4D/r-r^2-4\kappa\).

Suppose a live positive-dimensional geometric component exists. It has nonconstant \(r\) and has a place over \(r=\infty\). In the following expansions write \(A_\omega=\omega/(\omega-1)\), \(V_\omega=1/(\omega-1)\) for either primitive cube root \(\omega\), and put
\[
 K_i(\omega)=j_i+x/\omega-y_i\omega=-y_i-(x+y_i)\omega .
\]

**If \(\lambda\ne0,1\):** From (4), \(U_0=O(r)\), \(V_0=O(1)\), and \(D,D'=d_1 r+O(1)\) with the same \(d_1\in\mathbf F_q\). The midpoint equation gives \(a=A_\omega r+O(1/r),\ v=V_\omega r+O(1/r)\); at the primed pair use \(r'\) and possibly the opposite \(\omega'\). Substitution in (1) gives
\[
 \theta_i=\frac{A_\omega^2}{j_iV_\omega}\,r
 \left[1+\frac{-j_i^2d_1/G_i-K_i(\omega)}{r}+O(r^{-2})\right].
\tag{5}
\]
The leading coefficient uses \(A_\omega V_\omega=-1/3\); the order-two coefficient of \(C_i\), after factoring its order-three coefficient, is \(K_i(\omega)\). For the primed pair the coefficient of \(D'\) in \(r'\) is \(d_1/\lambda\). Constancy of both ratios therefore forces
\[
 0=\mu/\lambda+(j_i^2d_1/G_i)(1-\lambda^{-2})
       +K_i(\omega)-\lambda^{-1}K_i(\omega')\quad (i=1,2).
\tag{6}
\]
Subtract the two equations. The non-base-field coefficient is proportional to \((y_2-y_1)(\omega-\lambda^{-1}\omega')\). Writing \(\omega'=\omega\) or \(-1-\omega\), and using inertness, forces respectively \(\lambda=1\) or \(\lambda=-1\). The first is excluded here; the second kills the \(d_1\) term and the remaining difference of \(K_i(\omega)+K_i(\omega')\) is \(j_1-j_2\ne0\). Thus no such component exists.

**If \(\lambda=1,\ \mu\ne0\):** Now (4) gives \(D,D'=d_2r^2+d_1r+O(1)\), with the same two leading coefficients in \(\mathbf F_q\). The coordinates have the additional common constant \(c_0=d_2/[3(A_\omega+V_\omega)]\). In a port with \(j_i^2d_2-G_i\ne0\), the phase has order one in \(r\); its first relative coefficient is
\[
 L_i=\frac{j_i^2d_1}{j_i^2d_2-G_i}-K_i(\omega)+d_2(3\omega+1).
\tag{7}
\]
Indeed the target cofactor in (1) is \((j_i^2d_2-G_i)r+j_i^2d_1+O(1/r)\), since \(R(a,v)=D/r\). The cubic numerator contributes \(3c_0/A_\omega=3d_2\omega\); the cross bracket has first relative coefficient \(K_i(\omega)-d_2\). In the primed coordinate \(r'=r+\mu\) one replaces \(d_1\) by \(d_1-2\mu d_2\), with the same \(d_2\). The constant-ratio identity requires \(\mu+L_i'-L_i=0\). If \(\omega'\ne\omega\), the extra term \((x+y_i+3d_2)(\omega'-\omega)\) has trace zero over \(\mathbf F_q\); if \(\omega'=\omega\) it is zero. The base-field part thus requires \(d_2=-\gamma_i\) for every port with \(d_2\ne\gamma_i\). This cannot hold since \(\gamma_1\ne\pm\gamma_2\); the possible cancellation in one port is covered by the other port. Hence again no component.

## 3. Equal or fixed gap, and conversion to the true integer strip

For \(r'=r\), the equations are \(b_i=-r(D'-D)/(j_i-r)\). If both are zero then \(D'=D\), and the same gap and score difference give the same or signed-reflected ordered pair; genuine root privacy forbids it. Otherwise the two voltages fix \(r\) uniquely, and \(D'-D\ne0\) is fixed. The midpoint equation is the nondegenerate irreducible hyperbola
\[
 (a'+v')^2-(a+v)^2=4(D'-D)/(3r).
\]
Choose a port with \(r\ne-2j_i\), possible since the \(j_i\) are distinct. At fixed gap the cross-bracket leading term in \(a\) is \((-2j_i-r)a^2\), whereas the numerator has nonzero degree-five leading coefficient; \(\theta_i\) has order three at infinity. Its ratio has different limits \(+1,-1\) at the two infinity branches of the hyperbola. The ratio cannot be constant, so its live intersection is finite of absolute bounded degree. This also treats the isolated \(r'=r\) point of a nontrivial affine stencil.

If \(r'=r_0\) is prescribed with \(r_0\ne0\), the shifts \((A',B')=(A+\alpha,B+\beta)\), \(\alpha=b_1-b_2,\ \beta=j_1b_1-j_2b_2\), imply
\[
 B=r_0 A+r_0\alpha-\beta .
\]
A live component with constant \(r\ne r_0\) would fix \(A,B\), then both \(z_i,D,D'\) by (2); it is already finite. On a component with varying \(r\), at infinity \(A=O(1/r)\), \(B=O(1)\), hence both \(z_i,D,D'\) are bounded. The unprimed pair satisfies (5) with \(d_1=0\), so both phases have poles. The primed pair is finite (its gap is \(r_0\), and its score difference is bounded), so both primed cross brackets must vanish at the finite specialization. This would put \(r_0\) on the forbidden source-only list (3). Prescribing the unprimed gap is symmetric. If \(r_0=0\), there are no live points.

All systems have fixed total degrees. When passing to cleared equations, saturate by the original units and the stated masks: discarded denominator components are not live solutions. The absence of positive-dimensional live components bounds the number of active residue pairs absolutely by the standard bounded-degree Bézout bound (or by intersecting the bounded-degree algebraic cover of the gap line with the two phase equations). No distinction between rational and geometric branches was silently made in (5)–(7).

For literal exact \(h,U\), in target role order \((a,v;z,w)\), \((a',v';z',w')\), the actual remaining binary score differences are
\[
 P(z')-P(z)=U-[P(a')-P(a)],\qquad
 P(w')-P(w)=U-[P(v')-P(v)].
\]
The common true \(h\) is what makes the lower jump also \(U\); an equal CRT residue jump is not a substitute. By physical privacy and signed score injection both differences are nonzero, so the original binary divisor bound gives \(M^{o(1)}\) completions for each ordered active residue pair on the actual signed-injective strip. The affinely related gaps may be predicted modulo \(q\); no equality of the corresponding integer gaps was assumed. Any input menu must be supplied before reading the unknown two gaps. A histogram extracted from them supplies no new restriction.

The [finite and formal regression](../experiments/check_support_native_same_target_affine_gap.js) checks 2,029,649 signed-clean finite comparisons on four inert fields (max observed live affine fibre three), 64 formal instances of (5), 240 of (7), and the geometric shared pole ledger over the quadratic extension. Neither the checks nor this theorem provide a short menu or a way to replace two independent old target ports by one.
