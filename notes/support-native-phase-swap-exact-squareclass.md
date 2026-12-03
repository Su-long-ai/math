# Literal column-swap phase quotients admit an exact squareclass carrier cut

This connects the [literal shared-translate directed phase](support-native-shared-translate-signed-fibres.md) to a genuine arithmetic Kummer cut, on the **same marked four root pairs**. It works for the fixed pure or non-pure cubic. The sufficient menu is a short menu of **rational squareclasses of an exact quotient**, not a menu of \(Q\bmod p\), a character-sign menu, or a claim that the currently available two-centre phase fibres provide the exact menu.

## 1. The actual quotient, including both endpoint gauges

For an actual \(h\)-vertex \(i=(x,u;a,b)\) and \(j=(Y,W;V,Z)\), put
\[
\begin{split}
 A&=f(Y)-f(x),\quad B=f(W)-f(u),\\
 C&=f(V)-f(a),\quad D=f(Z)-f(b),\qquad T=A+B=C+D,\\
 g_i&=f(x)-f(a),\quad b_i=f(u)-f(b)=h-g_i,\\
 g_j&=f(Y)-f(V),\quad b_j=f(W)-f(Z)=h-g_j.
\end{split}
\]
All indicated true differences used as denominators are nonzero on the live original pairs. Use the literal phase \(Q_{ij}=\theta((x,Y),(a,V))\theta((Z,b),(W,u))\). Define \(Q^{\rm sw}_{ij}\) by swapping the two positions of all four actual source/target binary pairs, i.e. simultaneously \(i\to(u,x;b,a)\), \(j\to(W,Y;Z,V)\). This is another rational expression on the **same eight physical roots**, not a new independently selected record. It preserves the actual \(h\) and \(T\) and the original \(p\mid T,q\mid h\) labels.

The normalized exact \(\theta\) formula in [C08](support-c08-cross-partition-phase-transport.md#2-native-phase-is-conjugated-not-freely-resampled) gives
\[
 \boxed{\quad \mathcal R_{ij}:=Q^{\rm sw}_{ij}/Q_{ij}
       =\frac{b_i g_j}{g_i b_j}\frac{A D}{B C} .\quad}             \tag{1}
\]
Here is a check without guessing a gauge from the modular chart. With \(\delta_r\) the four raw score-slot **root** differences in positions \((x,u,a,b)\), and \(s_i=x-a,t_i=u-b,s_j=Y-V,t_j=W-Z\), the two normalized \(\alpha\)'s are \(A/\delta_1^2-C/\delta_3^2\) and \(B/\delta_2^2-D/\delta_4^2\). The corresponding \(\beta\)'s are \(g_i/s_i^2-g_j/s_j^2\) and \(b_i/t_i^2-b_j/t_j^2\). The product of the two \(\theta\)'s is
\[
 \frac{g_i b_j}{A D}\frac{\prod_r\delta_r}{s_i t_i s_j t_j}
 \frac{\alpha_1\alpha_2}{\beta_1\beta_2}.
\]
Swapping columns leaves the last two factors unchanged and replaces the first by \(b_i g_j/(B C)\), proving (1). In particular \(\alpha_1\alpha_2\) has denominator \(\prod_r\delta_r\) after factoring the true secant differences; the raw-gap product cancels **exactly**. One may not infer a short exact class of the raw-root product just from the class of this literal phase.

Write \(H_i=g_i b_i\) and \(H_j=g_j b_j\). In the signed rational squareclass group (equivalently using a signed squarefree integer representative), (1) becomes
\[
 [\mathcal R_{ij}]_2=[H_i H_j\,A B C D]_2,
 \qquad
 \frac{\mathcal R_{ij}}{H_iH_j\,A B C D}
     =\frac{1}{(g_i b_j B C)^2}.
\]
The real defect of the unweighted cross ratio satisfies \(A D-B C=T(A-C)\). In the two **different actual native prime fields** this gives
\[
 \mathcal R_{ij}\equiv b_i g_j/(g_i b_j)\pmod p,\qquad
 \mathcal R_{ij}\equiv A D/(B C)\pmod q
\]
on the live fields. Thus the \(p\)-version is an endpoint gauge, while the \(q\)-version displays the joint cubic-score gap factor. Neither reading is a rational squareclass. Two field reductions do not turn any of these polynomial-height rational expressions into an exact repeated value or class.

This readout does not require a new signed weight. When the true first-root padding is on the full symmetric nonzero oriented chord multiset, the literal product of the \(p\)-pads also remains unchanged by swapping: the old row scores \(-A,-C\) become \(-B,-D\), equal to their negatives modulo \(p\), and \(H_{p,g}=H_{p,-g}\). This fact does **not** import the crossed \(q\)-pads, or imply that an already selected signed support/role mask keeps the swapped occurrence. The positive cut below counts the original occurrences and merely evaluates the exact rational quotient on their own roots; we do not need the swapped occurrence to survive any filter.


**One genuinely paid modular exception, without any exact class input.** The class \(\mathcal R_{ij}\equiv1\) on either native axis is already an ordinary fifth-scale positive cut. At the first prime \(p\), the endpoint formula and \(p\nmid h\) give
\[
 \mathcal R_{ij}\equiv1\ \Longrightarrow\
 b_i g_j-g_i b_j=h(g_j-g_i)\equiv0\ \Longrightarrow\ A\equiv C\pmod p .
\]
The two actual old oriented records \((-A,B),(-C,D)\) have the common exact level \(-T\). Since \(p\mid T\) and \(A\equiv C\), all four of their original binary chord scores lie in one first-prime \(p\)-plane. At the switched \(q\), the cross-ratio formula gives \(q\mid AD-BC=T(A-C)\) and \(q\nmid T\), hence again \(g_i\equiv g_j\bmod q\). Now use the two actual regrouped oriented records \((g_i,-b_i),(g_j,-b_j)\), whose level is the same literal \(h\), not \(T\). Since \(q\mid h\), those four genuine chord scores lie in one \(q\)-plane. In each orientation the original same-plane upper \(\sum_{r,C}D d_{r,C}^3\ll n^{5+o(1)}\) applies to the full actual signed-chord pool at a good root-scale prime \(r\), as in [the native same-plane support](support-native-two-private-same-carry-matching-fans.md#1-same-plane-self-count-and-scale). The other original selector attaches only to its own nonzero exact \(T\) or \(h\) at bounded cost. Thus it is legal to trim these exceptional true comparisons before any signed live-chart use. Also, if either source/target **secondary** chord score coincides with either of the other's at a native prime, a finite physical interchange of slots restores the indicated equality and its same paid bound; it is not essential that an originally retained port order have the coincidence in its first position. This does not pay other arbitrary modular phase values.

## 2. A common target twist does not spoil the native joint-class inverse

The following variant of [the joint-switch Kummer proof](support-native-joint-switch-kummer-carriers.md) will be used. Replace the four raw coordinates of a vertex by the **four literal cubic scores** \(u_\ell=f(x_\ell)\), not just their residues. The exact \(h\)-level is then the affine hyperplane \(u_1+u_2-u_3-u_4=h\). On the original monotone high tail this change is injective. A degree-bounded curve in the four score coordinates lifts to a bounded-degree exact curve or bounded union of curves in the raw coordinates: impose the four cubic equations \(u_\ell=f(x_\ell)\), use finiteness of the affine map and Bézout. Degree bounds are fixed; actual one-slot multiplicities remain subpower. The incidence count can alternatively be run in score coordinates directly (bounded projective degree there, polynomial score height, and at good \(p\) the same root-score injection).

For each real anchor use the exact radicand
\[
 G_i(U)=\prod_{\ell=1}^4(u_\ell-u_{i,\ell}).
\]
Allow these radicands all to be multiplied by **one common target function** \(\Psi(U)\) for the whole fixed actual cell/subsample. It can be any fixed-degree rational function of polynomial coefficient height that is nonzero and defined on the actual selected targets. For an integer count replace \(\Psi=N/D\) by \(ND\) in its squareclass. The anchor-adaptive menus are for \([\Psi(U)G_i(U)]_2\); no menu is needed for \(\Psi(U)\) itself. In the geometric function field of any relevant curve or surface the vectors \([G_i]_2\) are changed by adding one common vector. Hence their rank drops by at most one. A curve/surface that contains an eligible actual target has \(\Psi\) not identically zero or infinite. The lifted complete-intersection height is now \(M^{O_{\deg\Psi}(1)}\); this changes only constant choices in the degree cutoffs and local determinant exponent.

For completeness, the Kummer proof changes as follows so as not to assume nonlinear two-variable fibres in a score hyperplane. On the affine hyperplane itself a fixed slot \(u_1=a_{i,1}\) gives an integral affine plane and the private valuation as before. For low-degree curves with at least three moving slots the off-diagonal projection tests, the at-most-one-own-pair match selection and the true diagonal double-match pattern argument are identical. Intersecting two projection constraints with the literal score hyperplane yields exact curves, unless the disjoint-pair product is a surface on which both binary scores are constant. Then the constant binary root lifts on the original tail are divisor-sized (or fail cleanliness), so such an actual population is thin. For a curve with only two moving slots one has a linear relation \(\pm u\pm v=s\), with the signs inherited from the same \(h\)-equation; the constant other-score slots are different from the actual anchor coordinates on live comparisons. There need not be another branch at a matched pair. Instead the diagonal anchors on this exact two-score line are divisor-thin, uniformly in \(s\), using the true binary root sum/difference fibre and the actual one-slot cap. A random fixed anchor tuple can be taken to have all its signed two-score values distinct in each pair of literal slots, at failure probability \(M^{o(1)}/F\). Each such line then contains at most one diagonal projected anchor, so no second branch is required. The same fix handles the 2+2 low-degree surface case: its two independent factors are fixed-score lines, and only at most one diagonal hit per relevant pair must be discarded. For a singleton-coordinate surface, the primitive-element fibre argument is unchanged. Thus the uniform rank lower is \(k-O(1)\) on all low-degree subvarieties that could contain an eligible target.

The full geometric cover with the one common twist can have at most two main components, since its rank is at least \(k-1\) over the base score hyperplane; each has degree at least \(2^{k-1}\). Work on these components or keep their union. The affine local residue determinant still has three free variables: the hyperplane is linear, and each square-root derivative is a unit at a suitable prime after excluding divisors of the nonzero actual lifted values. Projection-degree and low-degree carrier arguments apply to each component, with the same affine surface theorem. This proves the thick exact curve statement in score or raw coordinates. Its outgoing/incoming fixed-curve bundle uses the same two projection constraints in the score hyperplane, and all thick actual curves have four moving score coordinates by the one-slot cap. The peeling and cross-prime payment are therefore unchanged. In particular an actual dense flagged graph with these one-common-twist exact menus has the same fixed-power deletion on the original linear supplier as the earlier raw-root theorem.

Apply this with \(\Psi(U_j)=H_j=g_j b_j\), the \(H_i\) factor being known already at the anchor \(i\). Consequently a short **exact** squareclass menu per genuine anchor for \(\mathcal R_{ij}=Q^{\rm sw}_{ij}/Q_{ij}\) gives the true-carrier cut on the original marked mass. It also covers separate such exact class menus for \(Q\) and \(Q^{\rm sw}\) by multiplication (choose their exponents small enough). The range of the scheduled finite-field characters or of \(\theta\bmod p\) is not such a menu.

## 3. Two true centres can be handled without a fake factorization

For fixed genuine sources \(i,k\) in the same actual \(h\)-cell, apply (1) to their common eligible literal targets. The target endpoint factor cancels from the exact squareclass
\[
 \left[\frac{Q^{\rm sw}_{ij}/Q^{\rm sw}_{kj}}{Q_{ij}/Q_{kj}}\right]_2
 = [\,H_i H_k\, G_i(U_j)G_k(U_j)\,]_2 .
\]
If these quotient classes are known on a short menu depending on the actual pair of sources \((i,k)\), one can fix \(k\) by averaging a sufficiently dense positive **three-slot** mass in each original cell, and use \(G_k(U_j)\) as the single common target twist in Section 2. This polynomial is nonzero on the actual private live selections. The same assumption follows from separate short exact menus for the two old and swapped relative phase quotients. The positive count can include arbitrary preassigned triplet weights bounded by one; no rank-one replacement is used. Per cell of size \(a\), the resulting linear edge count controls the relevant triplet weight divided by \(a\), not an unnormalized new trace. If a four-slot comparison gives the triplet projection by summing at most \(a\) fourth targets, the corresponding normalization is \(a^2\). This does not manufacture a lower on the signed fourth trace from the original scalar Parseval lower.

The [finite relative phase menus](support-shared-translate-relative-phase-menu.md) are over \(\mathbb F_p^\times\); as yet neither they nor exact reciprocal crossing force the named rational squareclass menus, even on a full clean true \(p,q\) graph. This is the remaining arithmetic substitution for this route. The global scalar eighth-moment bound is not claimed.

[Exact regression](../experiments/check_support_native_phase_swap_scoreclass.js) uses the four genuine \(p=47,q=83\) translated vertices and all twelve ordered comparisons with three distinct types of actual old \(p\)-pad products. It checks (1), the exact rational square witness, both differently typed field projections, the transverse cross-ratio defect, and twenty-four two-centre exact squareclass identities. It preserves the true literal scores and roots; it is not a finite-field inference of a rational menu.
