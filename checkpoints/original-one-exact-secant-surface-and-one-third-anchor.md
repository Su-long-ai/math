# One exact secant receiver suffices for small lists; one true third coordinate can be paid after a physical anchor

**PROVED unconditional receiver/substock bounds, not the unrestricted fifth bound.** The two targets are separated algebraically: for one exact \(\lambda\), three different genuine sources almost always have finite fibre intersection. For a true third-point coordinate, after reading the matching actual target coordinate there is an even cheaper two-source receiver. Both use the original positive same-score shores, no prime substitution and no complex phase cancellation.

Use \(f(z)=z^3+\kappa z\) after the fixed affine depression and output sign described in [the positive exact-score reduction](original-balanced-auxiliary-bank-secant-curve-incidence.md). Discard \(O_f(1)\) small original roots so that all retained \(z\) have \(z>0,\ f(z)>0,\ f'(z)>0\); records touching the deleted roots cost \(M^{o(1)}n^5\) by five arbitrary other actual roots and the nonzero binary divisor bound (a zero complement similarly costs \(O_f(n^5)\)). Each actual source shore \(P\) and target shore \(Q\) is a positive four-word of the same nonzero **integer** score \(c=F(P)=F(Q)\); \(T=\sum_c r_c^2\), with \(r_c=\#\{P:F(P)=c\}\), and \(\sum_c r_c\le n^4\). Only true finite nonendpoint third intersections are read; all infinity cases have the separate five-root payment and ordinary tangencies between distinct positive endpoints are impossible.

For a true exact \(\lambda\), use the actual surface
\[
 F(Z)=c,\qquad E_{P,h}(Z)=0,\qquad h=(1-\lambda)/\lambda ,
\]
as in [the normalized receiver formula (1)](original-balanced-auxiliary-bank-secant-curve-incidence.md#1-exact-parameters-the-true-critical-set-and-rational-components). The top quadratic is always the **positive** diagonal \(Q_P(Z)=\sum_i P_i Z_i^2\); it does not depend on the supplied label. At a proper positive target the coefficient of \(h\) is nonzero by the actual initial directional derivative and strict convexity, so two different labels at the same source never hit it.

## 1. Two independent positive sources have at most a quartic integer receiver

At a fixed \(c\), two distinct actual positive sources \(P,S\) are not proportional, since \(f\) strictly increases along the relevant coordinate intervals. For any two chosen labels, the two surfaces' infinity scheme is the intersection of \(\sum Z_i^3=Q_P=Q_S=0\) in \(\mathbb P^3\). It is finite. Here is the check for all ratio patterns of \(\rho_i=S_i/P_i\).

* If the four ratios are distinct, the intersection of the two quadrics is a smooth geometrically integral complete-intersection curve. Indeed a dependent pair of gradients would force support on one coordinate, impossible; a smooth complete intersection in projective space is connected and then irreducible. The Fermat cubic cannot contain it: a cubic in its ideal must be \(L_1 Q_P+L_2 Q_S\) for linear forms \(L_1,L_2\). For each \(j\), compare all \(Z_i^2Z_j\), \(i\ne j\); their distinct ratios force both \(j\)-coefficients to vanish, incompatible with the cubic.
* For ratio multiplicities \(2+1+1\), subtract the first repeated-ratio multiple to get two planes of the form \(Z_3=\pm tZ_4\). The first quadric restricts on each to a nonsingular diagonal three-variable conic, since its last coefficient is nonzero by \(\rho_3\ne\rho_4\). A diagonal cubic with nonzero \(Z_1^3,Z_2^3\) coefficients cannot contain this conic: multiplication of its diagonal quadratic by any linear form gives noncancelling distinct cross coefficients unless the linear form vanishes. The \(3+1\) case similarly leaves the diagonal conic in the plane with the singleton coordinate zero.
* For \(2+2\), the two quadratic equations split into four lines, each with two fixed purely imaginary nonzero binary coordinate ratios \(t,s\), because \(P_i>0\). On each line the Fermat restriction is \((1+t^3)Z_1^3+(1+s^3)Z_3^3\), not identically zero.

Consequently the simultaneous affine receiver of the two labelled original sources has dimension at most one and degree at most twelve. The positive top form \(Q_P\) has **no real projective zero**, so there is no real affine line component. For every geometric component defined over \(\mathbb Q\), its degree is even: the infinity divisor is paired by complex conjugation, with equal multiplicities and no real support. A conic thus has two distinct infinity points and obeys the uniform \(M^{o(1)}\) integer norm-box estimate in [the exact adjacent receiver, §3](../notes/astra63-adjacent-rational-secant-no-lines.md#3-all-conics-admit-only-divisor-many-integer-points). The other rational components have degree at least four and cost \(O_\epsilon(M^{1/4+\epsilon})\) by the uniform affine curve estimate cited there. Non-rational geometric components have only boundedly many rational points by intersecting with a conjugate. This proves the promised true simultaneous target cap
\[
                              B\ll_{f,\epsilon} M^{1/4+\epsilon}.     \tag{1}
\]
It is independent of the actual labels and their denominators.

## 2. Three sources and a small list on each

For three independent positive actual source vectors, the common squared coordinates of any infinity point must be proportional to a real kernel vector \(u\) of the three diagonal leading forms. The kernel is one-dimensional and \(u\) has both signs, as it is orthogonal to a positive \(P\). Normalize the common scalar over \(\mathbb C\) so that \(Z_i^2=u_i\). The cubes on positive \(u_i\) are real; the cubes on negative \(u_i\) are purely imaginary. Fermat's condition requires separate cancellations, hence exactly two nonzero coordinates of each sign, and equal \(u_i\)'s within either sign. In particular the three sources share a common fixed positive **integer pair-sum ratio** \(\tau=(P_i+P_j)/(P_k+P_l)\) for one of the three pairings. Unless that happens, the four equations have no point at infinity, so their simultaneous target cap is at most \(3\cdot2^3=24\). This real-sign step is not a statement in a bare finite field.

At fixed \(c\), the number of bad triples (dependent, or sharing a ratio) is \(M^{o(1)} n r_c^2\). Indeed, after two distinct sources, any dependent third source lies in their two-plane; pin one actual nonconstant raw coordinate and intersect its affine line with \(F=c\), at most twice on the positive orthant by strict convexity. For a fixed ratio \(\tau=a/b>0\) reduced, the two sums are \(as,bs\) for a positive integer \(s\); the exact identity
\[
 c=s[(a^3+b^3)s^2-3(aP_iP_j+bP_kP_l)+\kappa(a+b)]
\]
gives \(s\mid c\). For each divisor \(s\), read one actual root in the first pair (at most \(n\) choices); its pair is determined, and the known complementary sum and score fix the remaining product, so at most two ordered roots remain. Hence a ratio fibre has at most \(M^{o(1)}n\) sources. Summing its cubes over ratios gives the stated triple bound.

Allow \(J\ge1\) exact labels per physical source, and let \(I_c\) be the actual captured incidence count at \(c\). Use the ordered **distinct** labelled sources at each actual target; there is at most one label per source there by the actual derivative. Every good triple of labelled sources has the \(24\) target cap and every bad triple of distinct sources still has the cap \(\min(r_c,B)\) from (1), since two are independent. Therefore if \(D(Q)\) is the incidence degree at a target,
\[
 \sum_Q\binom{D(Q)}3
      \ll J^3(r_c^3+M^{o(1)}n r_c^2\min(r_c,B)).
\]
Hölder (or \(\binom{d}3\gg d^3\) for \(d\ge3\)) and \(\sum r_c^p\le(\sum r_c)^{2-p}T^{p-1}\) for \(1\le p\le2\) yield two useful genuine bounds:
\[
 \sum_c I_c \ll_{f,\epsilon}
 M^\epsilon\min\left(Jn^{5/3}T^{2/3}+n^4,\
  Jn^{4/3}T^{2/3}+J M^{1/12}n^3 T^{1/3}+n^4\right).                \tag{2}
\]
For the first use \(\min(r_c,B)\le r_c\); for the second use (1). Constants and subpower losses are made uniform by choosing the input \(\epsilon\)'s smaller. So capture \(\ge\alpha T\) forces \(T\ll M^\epsilon\alpha^{-3}J^3 n^5\). Also it implies at least one of
\[
 T\ll M^\epsilon\alpha^{-3}J^3 n^4,\qquad
 T\ll M^\epsilon \alpha^{-3/2}J^{3/2}M^{1/8}n^{9/2}.
\]
At critical height \(M=n^{2+o(1)}\), this pays one exact supplied list of \(J=n^{1/6+o(1)}\) labels per source at the fifth scale when \(\alpha=n^{-o(1)}\). Arbitrary height permits subpower lists via the first bound. No matching binary score and no prime label is needed, but the exact physical \(\lambda\)'s are required.

## 3. One actual third coordinate after observing one target anchor

Fix a position \(j\), the actual level \(c\), and the two actual roots \(a=P_j,b=Q_j\) at that position. Ignore \(a=b\), whose original repetition count is \(O(nT_6)\ll M^{o(1)}n^5\). Allow at most \(J\) exact proposed values of the actual third coordinate \(R_j\), depending arbitrarily on the full source \(P\), the genuine target anchor \(b\), and \(c\), but not any other target reading. It determines the finite actual parameter by \(R_j=a+\lambda(b-a)\). Write \(r_{a,c}=\#\{P:F(P)=c,\ P_j=a\}\), similarly \(r_{b,c}\) for targets.

For two distinct fixed sources of this sublevel, the two positive tails \((P_i)_{i\ne j}\) are independent: their common score is \(c-f(a)\) and positivity plus monotonicity excludes proportionality. At \(Z_j=b\) the two leading forms are now diagonal in **three** variables. Any common infinity point has squared coordinates in their one-dimensional real kernel, again mixed signs; Fermat would require at least two positive and two negative positions, impossible with three. Thus the two actual labelled surfaces restricted to \(Z_j=b\) have at most \(3\cdot2^2=12\) common targets. Two different readings of the same source have none on the proper positive branch. Counting pairs of actual labelled sources at each target now gives
\[
             I_{a,b,c}\ll r_{b,c}+J r_{a,c}\sqrt{r_{b,c}} .
\]
Sum over \(a,b\). The first term gives at most \(n^5\); for the second \(\sum_b\sqrt{r_{b,c}}\le\sqrt{n r_c}\) and \(\sum_c r_c^{3/2}\le n^2\sqrt T\). Thus
\[
                              I\ll n^5+J n^{5/2}\sqrt T .           \tag{3}
\]
In particular this prices **actual \(R_j=0\)**, the event **\(R_j=P_i\)** for any of the four true sources, and by reversing the true secant also **\(R_j=Q_i\)** for any true target. It likewise allows any fixed bounded list of source functions and known actual \(b\). No automatic menu hypothesis is needed for these specified intrinsic strata. A stock \(T\ge n^{5+\delta}\) loses at most \(n^{-\delta/2+o(1)} T\) to them for fixed \(\delta>0\), or \(J=n^{o(1)}\) in the general variant; this is a relative power deletion, not a proof of an absolute fifth bound on (3) without knowing \(T\).

An absolute sharper degenerate case is two true zero coordinates \(R_i=R_j=0\): read the whole actual source and actual \(Q_i\) (five roots), which gives the actual finite \(\lambda\) since \(P_i>0\) even before the other three targets. This also gives \(Q_j\). Write the two remaining third coordinates with the common integer denominator \(d\) of \(\lambda\). Their genuine binary sum factors as
\[
       (u+v)(u^2-uv+v^2+\kappa d^2)=c d^3\ne0 .
\]
The right side and \(u,v\) have polynomial physical height, so divisor many pairs determine the other actual target roots. This costs \(O_{f,\epsilon}(M^\epsilon n^5)\). No assertion is made that the remaining dispersed original stock must satisfy any of these readout conditions.

## 4. One residue label on an independent square-root prime bank

Freeze the original positive score stock before choosing the auxiliary moduli. Let \(M\le n^{C_0}\) and let \(\mathcal Q\) have \(K\) distinct primes \(q\ge n^\sigma\) for fixed \(\sigma>0\). Use one genuine residue label of the true finite \(\lambda\) at each source, with a hard list of at most \(J\) labels or soft weights in \([0,1]\) of total mass \(\le J\). Read no new native match condition. For the good source triples in §2, there is an **explicit** polynomial certifying no infinity points after reduction. Let \(u\) be their signed vector of \(3\)-by-\(3\) minors, \(m_i=u_i^3\), \(L_0=m_1+m_2-m_3-m_4\). Put
\[
                   G(u)=(L_0^2+4m_1m_2-4m_3m_4)^2-16m_1m_2 L_0^2 .   \tag{4}
\]
For square roots \(v_i^2=u_i\), it is the product of \(v_1^3\pm v_2^3\pm v_3^3\pm v_4^3\) over the eight sign choices; multiply paired signs successively to obtain (4). It is nonzero by the real no-infinity proof. If the reduced source matrix loses rank then all \(u_i=0\bmod q\); otherwise any common projective infinity point has squares proportional to the same \(u\bmod q\), so rescaling over \(\overline{\mathbb F_q}\) gives a zero sign factor. In either case \(q\mid G(u)\). The nonzero integer \(G(u)\) has height \(O_f(M^{36})\), so each good *actual source triple* has at most \(O_{f,C_0,\sigma}(1)\) exceptional bank primes, uniformly in all offered labels.

Discard targets with any of their actual root residue cells larger than \(B\ge2\). The average actual edge-weight loss is \(\ll(n/(BK)+1/K)T\) by fixed-root divisibility as in [the two-label auxiliary bank](original-balanced-auxiliary-bank-secant-curve-incidence.md#4-the-same-level-incidence-count-and-its-exact-scope). This also covers the \(O(1)\) bad reduction poles of any fixed original actual edge. Each retained residue target admits only \(O_{f,\epsilon}(M^\epsilon B^2)\) **real integer lifts at the same true score**: choose two true roots in their cells; the actual complementary binary sum at a retained positive target is nonzero, hence divisor-many. No assumption of \(B^4\) typical or uniform real lifts is used.

For each true level \(c\), apply the same third incidence bound to the original true target words. Distinct sources at a target are counted (each genuine finite physical residue label is unique). On good triples at nonexceptional \(q\), each three offered labels meet in at most \(24\) residue targets and hence \(O(M^\epsilon B^2)\) actual targets. The \(M^{o(1)}n r_c^2\) bad actual source triples may hit all \(r_c\) targets. The remaining genuine good triples have at most \(O(r_c^3)\) occurrences of bad \(q\) across the entire bank, and each may also hit all \(r_c\) targets. Each type costs a factor at most \(J^3\); this includes soft weights by forcing three distinct source summands and using the product of their three \(\ell^1\) bounds. In detail, for weights \(x_i\in[0,1]\) and \(D=\sum_i x_i\), the sum over ordered distinct triples is \(\ge D^3-3D^2\); the bounded \(D\) range costs \(O(r_c)\). Take the cube root first and average over \(q\) using concavity. Summing the actual levels as in (2) gives for the average captured weight \(I_{\mathcal Q}\)
\[
 I_{\mathcal Q}\ll_{f,\epsilon,C_0,\sigma}
 n^4+J M^\epsilon(n+B^2)^{1/3}n^{4/3}T^{2/3}
       +\left(J K^{-1/3}+n/(BK)+K^{-1}\right)T .                    \tag{5}
\]
The term from the rare bad reduction of a good triple is \(J K^{-1/3}\sum_c r_c^2\), not another factor depending on the largest true level. At \(K\asymp\sqrt n/\log n\), choose \(B=\sqrt n\,n^{o(1)}\) (with the subpower factors large enough to make the cap error below any claimed subpower capture). Then \(J=n^{o(1)}\), \(I_{\mathcal Q}\ge n^{-o(1)}T\) imply the absolute fifth bound. In particular this new conditional receiver needs only **one genuine residue label on primes as small as \(\sqrt n\)**. It does not turn the original changing native stocks into this fixed one and still neither supplies lists nor provides a lower bound on angular tests.

As a soft application use the ordinary square-root auxiliary prime dyad and choose arbitrary real offsets \(d_{P,q}\). On a fixed positive fraction of this dyad the true grid bound \(\sum_{a\bmod q}H(d+a/q)\ll M^{o(1)}T\) holds uniformly in real \(d\) if \(T\ge n^5\): average the genuine lag-divisibility expansion as in [the true angular detuning proof](original-balanced-auxiliary-bank-secant-curve-incidence.md#5-actual-paired-angular-detuning-without-translating-the-stock), with the smaller zero-lag term \(\ll M^{o(1)}\sqrt n\,n^4\). Therefore \(H(d_{P,q}+\lambda/q)/T\) has the required soft mass \(J=M^{o(1)}\). If \(T\ge n^{5+\delta}\), taking \(B=n^{1/2+\delta/5+o(1)}\) in (5) gives average relative weight \(\ll n^{-\min(\delta/5,1/6)+o(1)}\). The additional bad-root and infinite-ray strata were already paid. On a balanced bank \(K\asymp n/\log n\), a cap \(B=n^{\delta/3+o(1)}\) instead gives \(n^{-\delta/3+o(1)}\) for \(0<\delta<1\). This is a positive-stock upper for one true reading, not a translation of the original central signed signal.
