# Unchanged old additive harmonic on exact target-gap lines

**Unrestricted scalar cubic eighth moment OPEN.** On the genuine unthinned mixed graph of [the old-harmonic lower](https://github.com/Su-long-ai/math/blob/41b56039a091e6df2e5b7818606e0f98c06c02a9/checkpoints/original-native-unthinned-mixed-signal-by-old-harmonics.md), a supplied exact affine line of target gaps in each thick box suffices to keep the original \(l=1\) and still obtain \(W/(L\sqrt R)\). The old winning additive and Mellin frequencies, large actual prime, physical weights, orientation and shallow/deep ports are all unchanged. The result is conditional on an **exact**, target-only carrier on this same graph or on reselecting the old winner before the new probe on an otherwise admissible carrier stock. It asserts neither that excess supplies this carrier nor that a previous old witness survives arbitrary new filtering. The lower is ordinary sparse scale, not above it.

## 1. Actual phase and fixed physical chamber

Write the source physical row \(E=(x,y;X,Y)\) with exact gaps \(j=x-y,\ r=X-Y\), the target \(F=(u,v;U,V)\) with \(k=u-v,\ s=U-V\). The exact original difference of the two cubic chord scores on either row is \(C\), and the two ordinary target scores in each \(C,G\bmod Qp\) box are fixed nonzero residues modulo the actual \(p\mid t\). On the stated original live chart,
\[
 I=C(j-r)P_{j,r}(k,s),\qquad P_{j,r}(k,s)=ks(k-s)(jk-rs).
\tag{1}
\]
Use the real signed-injective raw dictionary and partition the finitely many already available physical sign chambers if necessary **before fixing the old winner**; inside a chamber each directed chord has both endpoints in the same prescribed signed copy of the positive tail. At a fixed gap \(k\not\equiv0\pmod p\) and score \(a\not\equiv0\pmod p\), the only two geometric options are the midpoint signs of
\[
                3(u+v)^2=4a/k-k^2-4\kappa .
\]
They correspond to \((u,v)\) and \((-v,-u)\) and cannot both lie in this fixed chamber of the signed-injective dictionary. Thus a fixed \((k,s)\) (even modulo \(p\)) gives at most one physical target, and a fixed one of \(k,s\) need not give a bounded number in the full native box. The argument below does **not** use such a one-gap multiplicity assumption. At fixed \(C\), the true radial direction \(j/r\) has at most \(L\) sources, after the actual globally paid norm-zero exclusions as in [the integer receiver](https://github.com/Su-long-ai/math/blob/9d8ca00c5be94e604fc55ee0d3c17f1eb2ee0bfe/notes/support-native-h-gap-integer-terminal.md). Equivalently use \(g=\gcd(j,r)\mid C\) to read both exact gaps, then the fixed nonzero source norm. The same statement holds for the target direction \(k/s\).

## 2. Exact affine lines in the physical gap plane

Assume one line in a box contains the supplied true target gaps. Lines through the origin fix a radial direction, hence have only \(L\) true targets. Otherwise:
* On \(s=s_0\ne0\), (1) is the genuine cubic \(s_0 k(k-s_0)(jk-rs_0)\) with nonzero leading coefficient \(s_0j\). On \(k=k_0\ne0\), it is likewise cubic in \(s\) with nonzero leading coefficient \(k_0r\). This costs no assumption on the number of targets with one fixed gap.
* On \(s=k-e\) with \(e\ne0\), the exact cubic is \(e k(k-e)((j-r)k+r e)\). Put \(d=j-r\). If \(k\ne k'\) have the same value, then
\[
 d(k^2+kk'+k'^2)+e(r-d)(k+k')-r e^2=0.
\]
Consequently \(X=3dk+e(r-d),\,Y=3dk'+e(r-d)\) satisfy
\[
                  X^2+XY+Y^2=3e^2(r^2+rd+d^2)>0 .
\tag{2}
\]
The number of exact collisions is \(L\), by factorization in the Eisenstein integers.
* For the general line \(s=\lambda k+\mu\), \(\mu\ne0\), \(\lambda\notin\{0,1\}\), omit the possible direction \(j/r=\lambda\) (or handle it by the same cubic argument). Otherwise the polynomial of \(k\) has four distinct exact rational roots
\[
              0,\qquad-\mu/\lambda,\qquad
              \mu/(1-\lambda),\qquad r\mu/(j-r\lambda).
\]
A quartic becomes even after translation to its canonical depressed form iff its four roots admit an equal-sum pairing. The first three are fixed; the fourth root would then have to be one of three fixed values. This discards at most three more actual source directions, each with \(L\) real sources in the box. Clear denominators, and use the integral coordinate \(t=4a_4k+a_3\), where \(a_4,a_3\) are the leading integer coefficients before depression. Up to a fixed nonzero scaling the polynomial is \(A t^4+B t^2+D t+E_0\), where \(AD\ne0\). If \(t\ne t'\) give equal values, 
\[
                       (t+t')\{A(t^2+t'^2)+B\}=-D .
\]
The sum is a signed divisor of the fixed nonzero \(D\), and every fixed sum leaves at most two ordered solutions. The actual height is polynomial in \(M\): a rational line with at least two distinct integer gap pairs may be specified by any two of them. So this also gives only \(L\) exact collisions per source.

The two remaining cubic cases in the first bullet use the same elementary descent: for integer \(A X^3+B X^2+D X+E_0\), \(A\ne0\), equality at distinct integers reads a fixed level of the Eisenstein norm in \((3A X+B,3A X'+B)\). If that fixed level is zero the two arguments coincide; otherwise there are \(L\) choices. Line selections and the \(\le4\) exceptional slope exclusions can vary by the box, but are not claimed to be supplied free.

Consequently in any original thick dyad box with both real rosters of size comparable to \(R\) up to subpower, all but \(L\) incident targets at each nonexceptional source have singleton **exact \(I\)** groups already on the full original unresampled weighted graph. A bounded pair mask does not create new collisions. Weighted nonsingleton and exceptional-source cost is \(L\sum_{\text{boxes}}(m_S+m_T)w_{\text{edge},*}\), negligible against the stated live mass under the original degree/weight dyad bounds and \(R\) a fixed positive power. This cost is for bounding the Haar diagonal, not for masking out further physical edges in the observable.

## 3. Some exact feature curves force the sufficient line

The exact linear-in-source target features are \(A_0=k^2s(k-s),\,B_0=ks^2(k-s)\), so \(P_{j,r}=jA_0-rB_0\). Suppose \((A_0,B_0)\) of the admitted targets lies on a known or merely supplied algebraic curve of degree \(\le3\) in characteristic zero. One can use a nonzero polynomial of that degree with integer coefficients of polynomial height vanishing on the actual points: take a primitive kernel vector of the integer monomial evaluation matrix by bounded size minors. No coefficient-height hypothesis on the initially stated curve is needed.

Write \((k,s)=g(a,b)\) with coprime signed \(a,b\), \(g>0\). Because the two true cubic scores are divisible by their own gaps, \(g\mid C\). With \(U_0=g^4ab(a-b)\ne0\), the features are \((U_0a,U_0b)\). Write the polynomial as \(\sum_{h=h_0}^3 F_h\) in homogeneous parts. If \(h_0=3\), there are only boundedly many exact radial directions, so \(L\) true targets. Otherwise \(F_{h_0}\) cannot be divisible by all three distinct linear forms \(a,b,a-b\). Choose one by which it is not divisible. Divide the evaluated equation by \(U_0^{h_0}\), reduce modulo the corresponding nonzero actual integer \(a,\ b\), or \(a-b\), and use \(\gcd(a,b)=1\). For example, \(a\) must divide the fixed nonzero coefficient \(F_{h_0}(0,1)\); on the third axis use \(F_{h_0}(1,1)\). Thus there are only \(L\) exact choices of the corresponding physical coordinate \(k,\ s\), or \(k-s\), including the \(L\) choices of \(g\mid C\).

On each resulting true gap-coordinate line the substituted polynomial either has boundedly many values of the remaining gap, or vanishes identically. In the former case the true native sign chart reads the two chords. In the latter the feature curve contains the whole image of the coordinate line. That image is an irreducible cubic: its polynomial parametrization has degree three, no projective base point, and \(A_0/B_0=k/s\) reads the affine parameter rationally because the fixed coordinate is nonzero. Such lines have distinct images unless antipodally opposite: given \(A_0,B_0\) in the open chart, the same ratio then the common fourth-power scale determines \((k,s)\) up to a common fourth root of unity over an algebraic closure. Thus different real lines can have a common image only if their fixed real coordinates differ by sign. Over the physical chart it suffices to retain at most two opposite affine lines. A conic has no such component and therefore captures only \(L\) actual targets per box. A cubic either captures only \(L\), or up to \(L\) exceptions its live true stock is carried by at most two **opposite lines of the same type** \(k=k_0\), \(s=s_0\), or \(k-s=e\).

For two opposite lines the same estimates apply jointly. Negating \((k,s)\) does not change the homogeneous quartic \(P_{j,r}\), so same-exact-\(I\) pairs between the two lines reduce to the same collision equations, with one possible antipodal alias per target. Such an alias cannot physically occur in the same full native score box: fixed \(p\)-scores \(a,d\) and opposite gaps modulo \(p\) alone do allow a different midpoint, thus this exclusion is **not** automatic from raw injectivity alone. It *is* immediate in any actual fixed **gap-sign** chart, where a prespecified gap (e.g. \(k\)) has the same nonzero sign. If the two opposite lines are both populated without that chart, the lemma guarantees at most two antipodal targets per alias rather than singletons, and no \(l=1\) conclusion from §4 is asserted without first taking a target-only half in the established selection order. This also clarifies that the degree-three reduction is not an unconditional preservation theorem for an already-selected witness.

## 4. Unchanged old physical observable

Let \(\psi_1=e_Q(\xi H')\chi_Q(I)\) be the originally chosen old mode on this same admitted stock, with its old zero conventions. For every retained singleton its exact \((I,H'\bmod p)\) grouped coefficient has absolute value precisely its own true positive weight, regardless of the old phase. Thus the original grouped row norm \(B_E(1)\) in the cited old-harmonic proof has the lower bound from those singleton squares, even keeping all nonsingletons in the actual operator. Sum on the true source weights to obtain \(\sum_Ew_E B_E(1)\gg W/(L\sqrt R)\).

The same literal probe
\[
     \psi_1(E,F)\,\{e_p(\alpha H')-e_p(\beta H')\}\,\chi_{p^D,b}(I)
\]
now yields \(W/(L\sqrt R)\): use the original fixed-\(I\) divisor-based \(\Lambda(4)\), shallow additive Parseval, convexity over \(\beta\), and the original negligible-principal ledger. No part of this proof retunes \(\psi_1\), raises its old additive depth, thins the targets, or substitutes a proxy for \(I\). The original unrestricted upper and lower comparisons with their old weights hold on a carrier already satisfying the inherited admissibility and scale hypotheses. This is a **sufficient exact carrier condition** for the full sparse RMS using the old winner, not a new source of excess, a low-degree inverse, or a sparse-scale contradiction.

[Exact regression](../experiments/check_support_native_exact_gap_line_unresampled_I.js) verifies one actual eight-private two-prime edge (pure cubic, native \(p=29,Q=13,t=-2639\)), and separately tests the polynomial collision identities: 376 cubic pairs, 350 non-even quartic pairs and 140 even quartic cases. The synthetic gap ranges are not additional physical cubic rows.
