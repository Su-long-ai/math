# Two literal scorers force a doubly nonprincipal mode on the true regular shared-curvature subcohort

**New weighted transfer on an explicitly defined subcohort, not a scalar proof.** In the [same positive Parseval extraction](support-original-joint-small-prime-scorer-obstruction.md), retain the common actual \(q,t,\Lambda\), the same sign palette, and the same chords \(E=(e,i),F=(c,d)\) with \(j=k,r=s\) modulo \(q\). Here \(q\) is the auxiliary small prime, not an older native mark. On the regular subset
\[
 t\Lambda jr(j-r)(j+r)\ne0\bmod q,\qquad V\in\mathbb F_q^\times
\]
with all factors in the literal \(V\) regular and nonzero, any nonnegative original edge weights of mass \(W\) have a **single common** mode
\[
  \left|\sum_{E,F}w(E,F)e_q(\xi\mathfrak H_{\rm hor}(E,F))\,
                            \chi(V(E,F))\right|\gg W/q,\qquad
                  \xi\ne0,\quad\chi^2\ne1.                 \tag{A}
\]
This holds regardless of the uniformity of weights or residue distributions. No additional scorer, inverse theorem or sampling is used in (A). The horizontal \(\mathfrak H\) is the literal additive word after stripping its two actual rational vertical gauges **before** reduction at \(q\); the gauges can have poles at this auxiliary prime. The original multiplicative ratio \(V\) is not replaced.

Moreover, on any actual regular \(2\times2\) rectangle having two distinct gap labels on each shore, the resulting mixed kernel is **not** a row-times-column gauge. The separate fixed quadratic counterexample in the linked note is consistent with (A) and motivates not preselecting a character.

## 1. At most one actual raw shape per gap residue

Fix \(q,t,\Lambda\) and the common palette. The midpoint squares of the two actual chords with gap \(X\) satisfy
\[
 A(X)=\frac{-X^3+2\Lambda X^2-4\kappa X+2t}{3X},\qquad
 B(X)=\frac{-X^3+2\Lambda X^2-4\kappa X-2t}{3X}.
\]
The two midpoint square roots, when distinct, exchange raw pairs \((x,y)\leftrightarrow(-y,-x)\) at the same gap \(X\); the single sign palette excludes keeping both, and the zero midpoint has at most one choice. Thus each \(X\) specifies at most one actual ordered raw reduction, not necessarily one integer row. This works equally for both shores and uses no assumption that the integer roots are isolated at \(q\).

Write \(h=\mathfrak H_{\rm hor}\). The exact preceding identities give \(h=(\Lambda/2)(j+r)^2\). At fixed \(h\) there are at most two nonzero sums \(\tau=j+r\). On one such sum, a possible actual \(j=X\) must satisfy *all four* square conditions for
\[
 A(X),\;B(X),\;A(\tau-X),\;B(\tau-X).
\]
The literal value of \(V\) is then determined by those raw reductions. It remains to make a strict upper on the number of possible \(X\), not just count the \(\tau\)'s.

## 2. Three independent geometric squareclasses, uniformly

Over \(\overline{\mathbb F}_q(X)\), for \(q>11\), \(t\tau\ne0\), the four displayed functions have squareclass rank at least three. Let \(R_+,R_-\) be the odd-multiplicity root sets of the monic numerators \(P_\pm=X^3-2\Lambda X^2+4\kappa X\mp2t\). They are disjoint, nonzero, each of size one or three. The odd valuation sets for \(A,B\) are \(\{0\}\cup R_+,\{0\}\cup R_-\), with no odd valuation at infinity. The two reflected sets are also independent.

If the joint rank were two, both independent pairs would span the same two-dimensional space. The reflected sets both contain \(\tau\). Hence \(\tau\) is in exactly one original \(R_\pm\), say \(R_+\); the only eligible original nonzero classes at \(\tau\) are \(A,AB\). At 0 the reflected \(A\) has odd valuation and reflected \(B\) has none; therefore the reflected \(A\) is the class of \(A\), and reflected \(B\) the class of \(AB\). Cardinalities in the latter identity give \(|R_+|=1\), and then \(\tau-R_-=R_-\).

In this case \(P_+\) has roots \((\tau,\alpha,\alpha)\), allowing a triple root. If \(|R_-|=3\), its three roots are symmetric about \(\tau/2\) with one root there. Comparing sums gives \(\alpha=\tau/4\) and the common linear coefficient \(4\kappa=9\tau^2/16\). The opposite constant term is \(+\tau^3/16\), giving \(P_-(\tau/2)=3\tau^3/32\ne0\), impossible. If \(|R_-|=1\), then \(P_-\) has roots \((\tau/2,\gamma,\gamma)\); comparing the first two coefficients gives \(\gamma=\alpha+\tau/4,\ \alpha=5\tau/8,\ \gamma=7\tau/8\). Opposite constant terms then require \(\tau\alpha^2+(\tau/2)\gamma^2=99\tau^3/128=0\), impossible. The roles \(+\) and \(-\) can be swapped. Characteristic 11 can genuinely have rank two (regression).

Expanding the four quadratic square indicators and using the [Weil curve estimate](https://bibli.cirm-math.fr/Record.htm?idlist=1&record=19205779124910239519) for the bounded-degree Kummer polynomials, there are at most \(q/8+O(\sqrt q)\) eligible \(X\) per \(\tau\): among the 16 Fourier terms at most two are geometric squares, and all other terms are \(O(\sqrt q)\). Poles and zeros cost \(O(1)\); a geometric square with a nonsquare scalar can only lower this bound. Thus
\[
 \#\{V:\ (\mathfrak H_{\rm hor},V)=(h,V)
                \text{ on an actual regular pair}\}\le q/4+O(\sqrt q).
                                                               \tag{1}
\]
This is below a fixed fraction of **each** square coset when \(q\) is sufficiently large, uniformly in \(h,t,\Lambda,\kappa\).

## 3. Double Parseval and a true rectangle sign

Let \(w_{h,v}\) be the summed *actual* nonnegative edge weight with the specified joint labels. Orthogonality in \(v\) subtracting the two characters \(\chi^2=1\) is the projection away from functions constant on each square coset. For each \(h\), (1) and Cauchy in each coset \(C\) give
\[
 \sum_{v\in C}w_{h,v}^2-\frac{(\sum_{v\in C}w_{h,v})^2}{|C|}
                \gg \frac{(\sum_{v\in C}w_{h,v})^2}{q}.
\]
Summing gives \(\gg W^2/q^2\). The projected function of \((h,v)\) is still supported on the same at most \((q-1)/2\) values \(h=(\Lambda/2)\tau^2\). The \(\xi=0\) projection therefore loses at most half its squared norm, by Cauchy in \(h\), even though the first projection is signed. Parseval on \(\mathbb F_q\times\mathbb F_q^\times\) yields (A). The Haar coefficient normalization is \(1/(q(q-1))\); the inner sum in (A) is not divided by the number of records.

Take an actual regular rectangle with distinct gap labels \(j,j'\) and \(r,r'\) on its shores. The alternating sum of \(\mathfrak H_{\rm hor}\) is \(\Lambda(j-j')(r-r')\ne0\bmod q\). At \(\xi\ne0\) its exponential is a nonidentity \(q\)-th root of unity. The multiplicative rectangular ratio after \(\chi\) is a \((q-1)\)-th root, so cannot cancel it. This is an actual mixed non-gauge conclusion on that rectangle; it is **not** a claim that a rectangle with these properties is supplied on every weighted subcohort.

## 4. Exact residual reduction to clone energy

The preliminary positive proof can discard vertical \(U=f(z)-f(x)=0\bmod q\) and any internal raw residue alias at the same pre-Parseval price as its t-zero deletion. For fixed first chord, the other chord's raw gap is fixed, and a fixed coordinate or a cubic root for its head leaves \(O(1)\) raw residue pairs. The old cap is therefore \(\mathcal L n^4/q^2\) per prime. The vertical \(N=-t\) and \(D=t\) are automatic units on \(j=k,t\ne0\bmod q\). The algebraic identity used here is
\[
 N+D=(u-y)(x-v)\big((u-v)-(x-y)\big)
\]
for ordered true chords \((x,y),(u,v)\). Substituting \(u=x+\Delta_x,\ v=y+\Delta_y\), or just expanding the cubics, verifies it including the linear coefficient \(\kappa\).

At fixed \(q,t,\Lambda\), every remaining bad condition \(j=\pm r\), horizontal \(U=0\), horizontal \(D=0\), or a cross-row raw residue alias gives a graph of bounded degree on **both** shores of actual gap labels. For the horizontal proof fix one actual source chord and let the target chord gap be \(r=u-v\), midpoint \(m=u+v\). Its actual target points lie on the plane cubic
\[
  2(f(u)-f(v))-\Lambda r^2=\pm t,\qquad
  m^2=(-r^2+2\Lambda r-4\kappa\pm2t/r)/3 .
\]
This is geometrically integral by the simple pole at \(r=0\) of \(m^2\). There \(U=f(u)-f(x)\) has a pole of order three in \(m\). The literal secant denominator
\[
 D=(u-x)Q(v,y)-(v-y)Q(u,x)
\]
has nonzero leading term \(-2j(m/2)^2\), since \(u,v\sim m/2\) and \(u-v=r\to0\). Thus neither polynomial vanishes identically, and Bézout gives \(O(1)\) possible target residue pairs; the same works for a specified target endpoint. Swapping source and target changes signs, so proves the reverse degree bound. Horizontal \(N\)'s are units away from \(j=\pm r\) by the earlier exact formula.

For product weights of the actual (possibly asymmetric) shores, write their gap occupancies \(a_j,b_r\). All bad weight is therefore at most
\[
                 O(1) \|a\|_2\|b\|_2 .
\]
On a symmetric positive roster this is the actual **same-gap clone energy** \(\sum a_j^2\), not an added modulus/mark. In particular diffuse original cohorts give the desired non-gauge regular branch and, on a sufficiently broad unmasked original product support, a distinct-gap rectangle (avoid the bounded-degree conflicts successively). We do **not** have a summable global upper for the concentrated clone energy or a proof that diffuse cohorts carry the global excess. Note the counting issue: using an inductive fifth bound for each of \(O(q^3)\) raw residue quadruples of size \(O(n/q)\) would save \(q^2\) per prime, but the existing source loses \(q^3\) per prime before summing; this alone is not a closing induction.

## 5. Complementary first-digit receiver inside a raw clone cell

This is an independent conditional receiver, not a supplier of the missing mass in §4. Keep the exact \(t\) and the same fixed raw \(q\)-cell on both shores. Corresponding endpoints need not be equal modulo \(q^2\). Put
\[
 \delta=(H-G)/q=(J-I)/q,\quad
 \ell_1=(r-j)/q,\quad \ell_2=(s-k)/q,\quad u_\nu=\delta/\ell_\nu
 \pmod q
\]
on the actual first-digit-unit branch. For chord \(\nu\) put \(a_\nu=f'(\text{head}_\nu), b_\nu=f'(\text{tail}_\nu)\), \(S_\nu=a_\nu+b_\nu\). Require \(a_\nu-b_\nu\ne0\), the displayed units, and the horizontal factors to have first order exactly one. From the genuine raw first-order displacements \((x_\nu,y_\nu)\),
\[
 a_\nu x_\nu-b_\nu y_\nu=\delta,\qquad x_\nu-y_\nu=\ell_\nu .
\]
Then \((U/q,N/q,D/q)=(a_\nu x_\nu,\;(u_\nu+j^2-S_\nu)\ell_\nu,\;(S_\nu-u_\nu)\ell_\nu)\), where \(j=k\bmod q\). Consequently
\[
 \mathfrak H_{\rm hor}=j(u_1+u_2),\qquad
 q^{-2}\phi(e,c)\phi(i,d)=
 \delta^2\prod_{\nu=1}^2
 \frac{a_\nu(u_\nu-b_\nu)(u_\nu+j^2-S_\nu)}
      {(a_\nu-b_\nu)u_\nu(S_\nu-u_\nu)} \pmod q .
                                                               \tag{2}
\]
The actual vertical factors of \(V\) are units after the previous mask and, on the fixed raw cell, their reductions are constant. Formula (2) keeps both genuine horizontal phases, with exactly one power of \(q\) removed from each.

Fix \(h'=u_1+u_2\) and \(\delta\). The right-hand side is a bounded-degree rational function \(R(X)\) with \(X=u_1\). If it has two distinct simple rational poles, then in **each** coset of \(d\)-th powers for any fixed \(d\mid q-1\), its image misses a proportion bounded below in terms of \(d\) only. Indeed the off-diagonal fibre product \(R(X)=R(Y)\) has a smooth rational point at that pair of poles (write the equation using \(1/R\)). Its geometric component through the point is unique, defined over \(\mathbb F_q\), and remains off-diagonal. At the point \(R\) still has a simple pole on the component because both local maps to the target are étale. Each Kummer twist \(Z^d=\beta R(X)\) over this component and over the source line is absolutely irreducible by that simple pole. Its normalization has bounded genus (bounded degrees, or tame Riemann–Hurwitz). Weil therefore gives \(q/d+O_d(\sqrt q)\) off-diagonal collisions on that component in each value coset, and also \(q/d+O_d(\sqrt q)\) source inputs per coset. Every fibre has bounded degree; thus the number of distinct image values loses \(\gg_d q/d\) in each coset. The proof only needs two simple rational poles, not four. For example, if \(S_\nu,b_\nu,S_\nu-j^2,a_\nu\ne0\), all four poles \(0,S_1,h',h'-S_2\) are simple and survive outside \(O(1)\) explicitly given \(h'\) (exclude pole coincidences and pole-zero alignments).

For the original nonnegative weights restricted to such actual simple-pole edges, the same coset Parseval argument, now with \((h',\delta)\) as the additive variables, gives a common mode with \(\chi^d\ne1\) of size \(\gg_d W/q^{3/2}\). There is no claim here that the additive coefficient of \(h'\) is nonzero. On the fixed raw cell the extra coefficient of \(\delta\) is only a legal endpoint gauge: if both upper scores are \(g_0\bmod q\), then \(\delta=(H-g_0)/q-(G-g_0)/q\). Without fixing \(\delta\) inside this Parseval argument, the factor \(\delta^2\) in (2) cannot be deleted for general \(\chi\).

This first-digit kernel itself is not gauge on the complete regular tangent lift plane for \(\chi^2\ne1\). Indeed translating the lift origins gives a difference kernel, and scaling a regular displacement by \(b\in\mathbb F_q^\times\) leaves \(h'\) invariant while multiplying the primitive multiplicative word by \(b^2\). If a kernel \(K(x-y)\) factored on all these allowed differences, comparing differences \(z,z'\) shows the quotient of row factors under translation by \(z'-z\) is the constant \(K(z')/K(z)\); its \(q\)-th power must be 1. After removing the additive \(\delta\) gauge, the ratio for \(z'=bz\) is \(\chi(b^2)\), impossible for some \(b\) when \(\chi^2\ne1\). This does not transfer a complete tangent statement to an arbitrary sparse actual edge support.

The original-weight off-diagonal first-digit-unit mass in a good pole cell is the remaining supplier. Historical diagonal or deep same-cell branches do not automatically supply it. The unrestricted scalar eighth proof remains OPEN.

## 6. Joint retention of the old larger cubic-native tag and its actual pads

The same extraction may start with a distinct older prime bank \(p\asymp P=n^{1+\beta}\) and preserve \(p\mid t\), the old ambient signed raw/score isolation, and the *original* padded score weight. Require \(\beta+\sigma<\delta\), \(2\sigma<\delta\), and the same \(\lambda^4 Q_0\ge n^\eta\) as before. All claims in §§1–5 concern the auxiliary \(q\) mode, not a mode modulo this older \(p\).

Use the old \(p\)-mask (including the ambient cross-polynomial rival caps) and the small \(q\)-mask simultaneously on whole actual chords, equalizing the common marginal over both banks. An independent sign palette for gaps at \(p\) can additionally exclude opposite gaps. Class by \((g(e)\bmod p,j\bmod q)\). Write \(N_{p,g}\) for the unchanged ambient \(p\)-score count and \(B_p\asymp 1+n^2/p\) for the old pad. For clarity use the normalized pre-Parseval sum
\[
 W_{p,q}=\sum_{g,j}\frac{|C_{p,q;g,j}|^2}{\max(N_{p,g},B_p)}.
\]
Cauchy uses only \(\sum_{g,j}\max(N_{p,g},B_p)\le q(n^2+pB_p)\ll qn^2\). Since \(B_p\asymp B_*\asymp 1+n^2/P\) on the whole old bank, the original proof gives \(B_*\sum_{p,q}W_{p,q}\gg\lambda^4n^4/\mathcal L\) on the band, after averaging masks. The weighted coefficients of \(B_*W_{p,q}\) are bounded by a constant times the actual unweighted counts. Multiplying back by \(1/(n^2B_*)\) gives exactly the old vertex weights \(1/(n^2\max(N_{p,g},B_p))\), not a pad computed in a new \((p,q,j)\)-bin.

The zero row costs \(\mathcal L P Q_0n^2\) after this common rescaling, negligible by \(\lambda^4\ge n^{-1+\delta-o(1)}\) and \(\beta+\sigma<\delta\). In each of the previous small-\(q\) pre-deletions, for fixed \(e,q\) the two raw residue classes of the other chord have \(O(1)\) possibilities, hence at most \(\mathcal L n^2/q^2\) true lifts; **no CRT independence** is needed to avoid another \(P\) in the error. On the remaining nonzero integer \(t\), the actual \(p\mid t\) attaches at divisor cost. Hence the bound on all those combined deletions is still only \(\mathcal L n^4/Q_0\).

A live old literal chart may be retained. Within an old \(p\)-row one has \(G=I\ne0\bmod p\) by ambient score isolation. Equal \(j,k\bmod p\) plus this score gives identical or reflected raw pairs; ambient signed isolation then gives actual equality and \(t=0\). Opposite gaps are excluded by the old gap sign palette, so \(N\) is a unit too. Exact equal first heads would already be among the globally payable raw aliases; otherwise the head-score factor is a unit. To delete \(D=0\bmod p\) at the vertical, fix the first chord: the possible other chords lie on the same geometrically integral fixed-score cubic as in §4 with \(\Lambda=0\), and the same \(r=0\) pole shows \(D\) is not identically zero. There are \(O(1)\) possible residue pairs and hence \(O(1)\) actual second chords by ambient signed isolation. The small \(q\) attaches to the actual nonzero \(j-k\), which was just proved. Thus this additional pre-Parseval deletion costs only \(\mathcal L Pn^2\). One can also pre-delete actual shared head in the old vertical: fixing a first chord leaves \(O(1)\) other tails mod \(p\) and hence actual tails, with the same \(\mathcal L Pn^2\) estimate.

Now freeze the integrated lower and apply Parseval. Since \(t\ne0\), extract the same \(p\) on both sides at divisor cost; extracting the same \(q\) and then the same \(\Lambda\) costs \(O(Q_0^2)\). Therefore the cap-rescaled positive pair mass is still at least \(T_B/(\mathcal L Q_0^2)\). Every original global raw alias and old horizontal gap, numerator, or denominator chart obstacle is now removable at \(\mathcal L n^5\) in the same rescaling. Indeed for fixed first row, actual \(t,p\), the old ambient Markov caps bound false positive horizontal zero/pole/score conditions by \(\mathcal L(1+n^2/P)\) target chords, with \(O(n)\) genuine exact zeroes on the true grid by the same bounded-degree nonzero polynomial tests. Gap equality modulo \(p\) likewise gives at most \(n\) possible true target chords by ambient injection. The other actual target chord is then determined up to divisor-many lifts by its exact score, and the small \(q\) attaches to a known nonzero ordinary defect. This retains the actual old \(p\)-marked chart with the same physical roots and pads, not just a configuration in two abstract residue fields.

The \(p\)-units do not decide the remaining \(q\)-regular/clone weights. In particular, no cross-prime transfer of the small-\(q\) doubly nonprincipal character is asserted.

[Exact BigInt and polynomial regression](../experiments/check_support_joint_regular_simple_pole_modes.js) verifies 92,096 rank cases for \(q=13,17\), a genuine rank-two exception in characteristic 11, and an actual first-digit cube fixture at \(q=31,t=-15599077\) with a distinct native prime \(1199929\mid t\), eight distinct roots and literal first-order port formulas. It is not a substitute for the field or weighted arguments.
