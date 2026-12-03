# Two actual source records and two absolute native receivers on an inert first prime

**Proved.** Fix one true source record and one already known true target at a common original \(p,t\). On the inert prime \(p\equiv2\bmod3\), all but \(O(p+nD_0)\) of the other physical sources have only \(O(1)\) actual target records that agree with that known target in the two **absolute** directed \((H,Q_+)\) labels, one seen from each source. Here \(D_0=M^{o(1)}\) is the usual exact nonzero binary-score lift. This improves the absolute two-row self-count, not the common-frequency relative \(S_4\) of the old signed graph.

## 1. Original coordinates, flags and scope

Use the established actual first-prime dictionary \(p\asymp n\), with \(p\mid t\ne0\) at the fixed exact level. The \(p\)-dictionary is raw- and signed-score-private, including that no two different actual roots have opposite raw residues or opposite depressed scores. A finite number of fixed bad affine-normalizer primes are excluded. Work with \(f(X)=X^3+\kappa X\) over \(k_0=\mathbf F_p\) and \(k=\overline{k_0}\); let \(p>3\), \(p\equiv2\bmod3\).

For a true source row \(i=(x_i,u_i;y_i,v_i)\), write its two directed source centres as
\[
 P_i=(x_i,y_i),\qquad P_i'=(v_i,u_i),\qquad
 G_i=f(x_i)-f(y_i)=f(v_i)-f(u_i)\ne0 .
\]
The second directed port is reversed deliberately, not freely resampled. For a target \(s=(A,W;V,B)\), write two actual directed target points \(T_1=(A,V)\), \(T_2=(B,W)\). Both lie on
\[
 E_D:\quad f(a)-f(b)=D,\qquad D=f(A)-f(V).
\]
Discard the bounded set of singular \(D\)'s: a singular affine point would have both coordinates critical for \(f\), and there is no infinity singularity at \(p>3\). In particular discard \(D=0\). For every tested directed pair keep \(G_i-D\ne0\), the genuine old gap denominators and nonzero directed \(\theta,Q\) factors. These are exactly the old live charts, or harmless stronger exclusions. For a fixed source any bounded supplied menu of residue \(D\)'s has at most \(O(nD_0)\) actual targets: choose one real endpoint of the first target chord, its mate has at most three raw residues by the cubic, then the true remaining exact nonzero binary score has \(D_0\) lifts. The same bound pays repeated physical source roots by fixing that root and one mate, and pays active score \(G_i-D=0\). These are original-pair deletions without changing row weights; the original \(\sum_t N_t\ll n^{3+o(1)}\) gives fifth-scale total after summing genuine \(p\)'s and their bounded old \(q\)-attachments. A weight may be zero on any further actual edge selector.

For a centre \(P=(x,y)\) put
\[
 z_P(a,b)=\frac{a-x}{(b-y)-(a-x)},\quad
 j=x-y,\quad G=f(x)-f(y),\quad S(a,b)=a^2+ab+b^2+\kappa .
\]
Writing \(q=a-b,r=a-x,s=b-y\), the literal directed quotient is
\[
 \theta_P(a,b)=
 \frac{(f(a)-f(x))\,[j S(a,b)-qS(x,y)]}
 {G\,[r S(b,y)-s S(a,x)]}.
\]
By the old [ordered C08 identity](support-c08-cross-partition-phase-transport.md) and [two-port gauge](support-switched-prime-two-plane-literal-fibres.md), at this first prime the original tested coordinates are exactly
\[
 H_i=(G_i-D)\bigl(z_{P_i}(T_1)-z_{P_i'}(T_2)\bigr),
 \qquad
 Q_i=-\frac{G_i}{D}\theta_{P_i}(T_1)\theta_{P_i'}(T_2).       \tag{1}
\]
In fact reversing the second source and target endpoints takes its forward slope \(z_2\) to \(-1-z_2\) and its forward \(\theta_2\) to \(-(V_f/U_f)\theta_2\); this gives both signs and the real gauge in (1). Whole-record reversal changes \(H\) to \(-H\) and keeps \(Q\) at \(p\mid t\). No source or target weights are recomputed in the reverse direction.

Fix actual \(i\) and one known live actual target \(s_0\). For a second actual source \(j\) whose edge to \(s_0\) is also live, consider unknown actual targets \(s\) with
\[
   (H_i(s),Q_i(s))=(H_i(s_0),Q_i(s_0)),\qquad
   (H_j(s),Q_j(s))=(H_j(s_0),Q_j(s_0)).                       \tag{2}
\]
All bounds below retain the exact old \(t,p\), and no assumption about \(q\) other than any selector already carried is needed for this upper. A source \(j\) sharing an actual raw root with \(i\) can be put in the \(O(nD_0)\) exceptional set.

## 2. Constant-D positive-dimensional fibres have only a small source menu

There are only boundedly many nonsingular \(D\) for which a projective automorphism of \(E_D\) sends \(P_i\) to \(P_i'\). Here is the geometric fact used. At \(D=\infty\) put \(\varpi=D^{-1/3}\) and scale the two affine coordinates by \(\varpi\); the model is
\[
 X^3-Y^3+\kappa\varpi^2(X-Y)Z^2=Z^3 .
\]
The flex scheme of the smooth special Fermat cubic is étale: Hessian \(XYZ=0\) meets it transversely in its nine flexes. Hence each flex lifts uniquely and is constant modulo \(\varpi^2\). A relative flex chosen as zero makes these sections the 3-torsion; a triple is collinear exactly when its sum is zero. Therefore the generic and special collinearity tables coincide. An automorphism permutes the flexes, hence a projective frame of four of them maps to another frame still nondegenerate in the special fibre. The two frames give its matrix as \(g_0+O(\varpi^2)\) in a projective chart. The reduction \(g_0\) preserves the Fermat cubic and is monomial, since its Hessian is the union of the three coordinate lines. The two centres specialize to \([0:0:1]\); hence \(g_0\) fixes that axis point and either keeps or exchanges the other coordinates. Comparing their order-\(\varpi\) terms forces
\((v_i^3,u_i^3)=(x_i^3,y_i^3)\) or \((-y_i^3,-x_i^3)\), impossible over the inert field by raw signed privacy and cube injectivity there. Hence no such automorphism over the geometric generic \(D\). Its incidence with the prescribed centres is given by coefficient identities of the transformed homogeneous ternary cubic, centre equations and invertibility with bounded degree. Each projected component has dimension zero in \(D\), so Bézout gives a uniform constant number of exceptional \(D\)'s.

For any fixed nonsingular \(D\) in that finite menu, suppose the two \(H\)-equations in (2) have a positive-dimensional component. The images of \(E_D\) under the two-pencil maps
\[
 T\longmapsto (z_{P_i}(T),z_{P_j}(T)),\qquad
 T\longmapsto (z_{P_i'}(T),z_{P_j'}(T))
\]
must then agree up to the two fixed Möbius translations from the \(H\)-equations. Each map is birational to its image because two generic lines through two distinct centres determine their intersection. Thus there is an isomorphism of the two smooth \(E_D\)'s respecting both pencils. Its pullback preserves \(\mathcal O(1)\) from either degree-three pencil, so it extends by the complete dimension-three space of sections to a projective automorphism \(g\) with \(gP_i=P'_i\), \(gP_j=P'_j\). This follows equally if the displayed equations are imposed only on the old open chart; a common positive-dimensional open component has the same generic images. There are \(O(1)\) choices of \(g\), since a permutation of the flexes determines it.

For fixed \(g\) not projectively rational over \(k_0\), the rational \(P_j\)'s with rational \(gP_j\) lie in the projective fixed set of \(g^{-1}\operatorname{Frob}(g)\). This is a bounded union of proper linear subspaces, with \(O(p)\) \(k_0\)-points. If \(g\) is rational, impose the actual source score equality \(f(x_j)-f(y_j)=f(v_j)-f(u_j)\) on \(P'_j=gP_j\). Unless a rational-function identity, it is one nonzero bounded-degree equation in two coordinates and gives \(O(p)\) choices. In the identity case preservation of the pole divisor \(3\cdot\{\text{line at infinity}\}\) makes \(g\) affine. Comparing the quadratic terms of \(x^3-y^3\) under an affine map shows its translation is zero: the two independent leading linear forms have independent squares. Its linear part must preserve the binary cubic \(x^3-y^3\). This form has three distinct projective zero directions, and \(\operatorname{Frob}\) fixes one and transposes the other two at \(p\equiv2\bmod3\). Only the identity and transposition commute with it; each projective map admits at most one rational scalar preserving the cubic exactly, since the cube map on \(k_0^\times\) is injective. The two realizations are identity and \((x,y)\mapsto(-y,-x)\). Both violate the already fixed source \(P_i,P'_i\) signed raw privacy. This pays all constant-\(D\) positive-dimensional joint fibres with \(O(p)\) exceptional other sources \(j\), independently of unknown targets.

## 3. A D-varying curve can escape only through a finite adaptive source relation

Suppose (2) had a positive-dimensional component on which \(D\) varies. Cut it to a curve on the live open set with \(D\) still varying, then take a place of its completion over \(D=\infty\). The following orders are integral valuations on the normalized curve. Write \(m>0\) for the pole order of \(D\). On either target chord, either both raw coordinates have orders at most \(m/3\), or both orders equal \(n>m/3\) and their leading endpoint ratio is a cube root of unity. Scaling to order \(m/3\) in the first case gives a point of \(a^3-b^3=1\), up to the common unit scaling of the leading coefficient. The first equation in (1) forces the two projected slopes to agree to \(O(D^{-1})\), giving the same limiting projective ray. A normalized finite ray cannot coincide with a far primitive cube-root ray (since its score is nonzero) or a far diagonal ray (whose slope has a pole).

### Finite normalized rays

The leading endpoint pair on the second chord is \(\mu\) times that on the first, with \(\mu^3=1\). If both normalized endpoint coordinates are nonzero, \(\theta\) has pole order \(2m/3\) on each chord: its numerator has the score factor of order \(m\) and the bracket of order \(2m/3\), and its denominator order \(m\) with nonzero leading coefficient proportional to \(ab(b-a)\). Thus \(Q_i\) has a pole, impossible. On an axis, subtract the two fixed \(H\)-equations divided separately by \(G_i-D,G_j-D\). The leading term of \(z_{P_i}(A,V)-z_{P_j}(A,V)\) is \((\Delta y A-\Delta x V)/(V-A)^2\), where \(\Delta\) is the oriented difference of the two sources. Equating the two chords gives \(\Delta u=\mu\Delta y\) or \(\Delta v=\mu\Delta x\), depending on the axis. At fixed \(i,\mu\) choose one of the involved raw roots of \(j\), read the other residue, then use the exact remaining score. These give only \(O(nD_0)\) exceptional sources \(j\).

### Far diagonal ray

If \(V/A\to1\), write \(d=V-A\sim-D/(3A^2)\), and similarly for the other chord. If the coordinate pole order is just below \(m/2\), \(d\) diverges sublinearly and \(z\sim-3A^3/D\); if the order is at least \(m/2\), \(d\) stays bounded and \(z\) has a pole of at least \(m/2\). Thus the two chords cannot mix the two cases. In the first case their pole orders \(n\) coincide by the leading \(H_i\)-equality, and \(\theta\) has pole size \(A^3/d\asymp A^5/D\) (denominator leading \(A^2 d\) dominates terms of degree \(A^2\)); the order of \(Q_i\) is a pole because \(10n-3m>0\) for \(n>m/3\). In the second case the denominator has pole order at most twice the coordinate order, while the numerator has at least five times that order with nonzero leading term. Thus the product gauge in (1) again has a pole. No source exclusion is required for these diagonal branches.

### Far nontrivial cube-root ray

Write \(\lambda^3=1,\ \lambda\ne1\), and \(V/A\to\lambda\); the other chord has the same ray. Put
\[
 c_i=y_i-\lambda x_i,\quad d_i=u_i-\lambda v_i,\quad
 c_j=y_j-\lambda x_j,\quad d_j=u_j-\lambda v_j.
\]
Since \(p\) is inert, differences \(c_i-c_j\), \(d_i-d_j\) vanish only when the two corresponding full raw directed centre pairs agree, which was pretrimmed. The difference of their two projected slopes has leading term
\((c_i-c_j)/[(\lambda-1)^2 A]\), and analogously on the second chord. Subtracting the two fixed \(H/(G-D)\) identities shows either both coordinate pole orders are at least \(m\), or they coincide and the leading ratio of second to first scale is
\[
 \mu=\frac{d_i-d_j}{c_i-c_j}\ne0.
\]
The former case already makes \(Q_i\) have a pole: on any such nontrivial ray of order \(n>m/2\), \(\theta\) has pole order \(n\), since \(S(A,V)=D/(A-V)\) has lower order than the gap in its numerator bracket. The equal-order case \(n>m/2\) is excluded for the same reason.

If \(m/3<n<m/2\), the first nonconstant term of the slope is dominated by the physical offset \(V-\lambda A\sim-D/(3\lambda^2 A^2)\) divided by \(A\), rather than the source displacement \(O(1/A)\). The two equal leading terms force \(\mu^3=1\). In the critical case \(n=m/2\), put \(\beta=\lim(V-\lambda A)\ne0\); the other offset is \(\beta/\mu^2\). Comparing the \(A^{-1}\) slope terms gives
\[
 \mu c_i-d_i=\beta(\mu-\mu^{-2}).
\]
Add all three cube roots \(\mu\) to the exceptional menu. Otherwise this reads \(\beta=\mu^2(\mu c_i-d_i)/(\mu^3-1)\). The leading literal \(\theta\) is
\[
 \frac{A}{\lambda j_i}\Big(1-\frac{\lambda j_i^2\beta}{G_i}\Big),
\]
and analogously on the second port, with \(\mu A,\beta/\mu^2,j'_i=v_i-u_i\). This follows directly from \(1+2\lambda=\lambda(1-\lambda)\) in the numerator bracket; if a leading factor vanishes, the limit of the product ratio is zero and the live \(Q_i\ne0\) cannot hold. The actual fixed \(Q_i(s_0)\) must therefore be
\[
 F_i(\mu)=
 \frac{\mu G_i}{3\lambda^4\beta j_i j'_i}
 \left(1-\frac{\lambda j_i^2\beta}{G_i}\right)
 \left(1-\frac{\lambda (j'_i)^2\beta}{\mu^2G_i}\right).       \tag{3}
\]
For fixed i this is a bounded-degree nonconstant rational function of \(\mu\): at \(\mu\to0\), \(\beta\sim d_i\mu^2\), with \(d_i\ne0\); the first bracket tends to 1, the second to \(1-\lambda(j'_i)^2d_i/G_i\ne0\). Indeed \(\lambda d_i=v_i+\lambda(u_i+v_i)\notin k_0\) by inertness and signed raw privacy, whereas \(G_i/(j'_i)^2\in k_0\). Consequently (3) gives only \(O(1)\) possible leading \(\mu\)'s depending on the **known physical** \(i,s_0\). There are only two primitive rays \(\lambda\).

## 4. All adaptive mu menus cost only O(p) other actual sources

For fixed allowed \(\mu\), one has \(d_j=\mu c_j+(d_i-\mu c_i)\) and its conjugate over \(k_0\), which read \(P'_j\) as an affine linear map of \(P_j\). In the two independent coordinates \(c=y-\lambda x,\ e=y-\lambda^2 x\), the original score is
\[
 f(x)-f(y)=j(c,e)(ce+\kappa),
\]
where \(j=x-y\) is a linear form whose two coefficients are nonzero. The affine map to the opposite directed chord is \((c,e)\mapsto(\mu c+A,\nu e+B)\) with \(\nu=\overline\mu\). If it preserves the score identically, compare the leading \(c^2e,ce^2\) monomials: \(\mu^2\nu=\mu\nu^2=1\), hence \(\mu=\nu\), \(\mu^3=1\). In the inert rational field this implies \(\mu=\nu=1\). The quadratic \(c^2,e^2\) terms then force \(A=B=0\), which would be the forbidden raw identity of the two ports. Otherwise the actual score equality is a nonzero polynomial of bounded degree in the two coordinates. It has \(O(p)\) first-port residue pairs by the grid bound, and the affine map and p-dictionary read both true ports. Thus every horizontal exceptional menu found above has only \(O(p)\) other sources.

Together with the vertical and repeated-root menus this excludes only \(O(p+nD_0)\) actual other sources for each already revealed \(i,s_0\). The remaining equations (2) have no positive-dimensional component on the live chart. Indeed if a component has nonconstant \(D\), a generic curve section supplies the place used above; if \(D\) is constant, §2 applies. Their degrees are absolute after clearing the actual bounded-degree denominators (or saturating by one inverse variable), so Bézout bounds the actual residue targets by \(O(1)\); the p-dictionary reads their unique true physical lifts.

## 5. Scope of the weighted application and regression

In one old \(p,t\) cell of size \(N\gg n^{1+\alpha}\), with comparable weights \(b_i=n^{-3+o(1)}\), count the absolute double-label self-collisions:
\[
    \ell_i(s)=\ell_i(s'),\qquad\ell_j(s)=\ell_j(s'),
    \qquad \ell_i=(H_i,Q_i).
\]
For each \(i,s\) there are \(O(N)\) generic \(j\)'s with \(O(1)\) mates \(s'\); for the \(O(p+nD_0)\) exceptional \(j\)'s, the already available single-source full native-label fibre is \(O(p)\) on the cleaned original cell (or sum the fixed-plane fibre from [the existing inert single-source bound](support-native-fixed-carry-literal-two-port-fibres.md)). Hence the total is \(M^\varepsilon(N^3+p^2N^2)\) in the critical regime, compared to \(M^\varepsilon pN^3\) from a single nonconstant absolute label. Weight by the original four vertex weights; an actual selected \(q\)-graph only restricts this upper.

This is exactly the orthogonality condition for an artificial **independent per-source** additive/multiplicative average, not the old same-frequency fourth trace. The old latter asks equality of the **relative** two-source labels \(H_i-H_j,Q_i/Q_j\), and this argument does not upper-bound that larger collision set. Nor does it supply a native nonprincipal lower at \(p\). For application on a true excess one must retain an eligible inert bank rather than infer that all prime-bank statements automatically include inert primes.

[Exact physical replay](../experiments/check_support_inert_two_source_literal_fibres.py) uses two p-private old actual sources and two actual targets on the literal \(p=101,t=1999800\) level. The first source cannot distinguish the targets by the full pair \((17,26)\), while the second reads \((7,64),(100,5)\). Both critical primitive-ray predictions for this actual source pair are \(12\ne26\); no arbitrary prescribed residue target is used in that sample.
