# Inert high-center graph: genuine within-book savings for the all-tangent and cross-pole sectors

**Status: proved two fixed-power within-book deletions, not a proof of the scalar eighth.** This is an arity-correct replacement for the all-tangent counting shortcut in §4–7 of `five-root-boundary-cancellation-paid.md`: the tangent of the cross-base additive equality depends on four target chords (eight physical roots), not two. Counting one nonzero polynomial in those four chords as an \(A^4\)-root Schwartz–Zippel count does not work. Also, at the reflected boundary both the self numerator and self denominator vanish; the proof below does not use a reflected self zero.

## 1. Real input and quantitative output

Use the actual synchronized high-center book on a signed-score and signed-root clean physical support at \(q\equiv11\bmod12\), fixed nonzero level \(h\), and fixed horizontal direction \(d_*\). For one base pair \((R,T)\), the four target chords \(d_1,d_2,d_3,d_4\) come from \(R,R+d_*,T,T+d_*\), respectively. Write \(d_i=(a_i,v_i)\), its gap \(r_i=a_i-v_i\), score \(D_i=f(a_i)-f(v_i)\), and \(Q_i=D_i/r_i\). All four directions/roles are kept literal. Here \(f(z)=z^3+\kappa z\), \(Q(u,v)=u^2+uv+v^2+\kappa\), after fixed-coefficient normalization.

The all-forward-tangent sector of the cross-base common-curve graph, with all \(r_i\) distinct and nonzero, has at most \(M^{o(1)}K\) ordered pairs of bases in a \(K\)-member book. The cross-edge denominator sector has \(O(K^{3/2}+K)\) pairs, including the finite derivative-zero unary cases. These bounds are on the actual graph and can be inserted **before** the high-center codegree is summed: for at most \(L\) centers and arbitrary nonnegative incidences of maximum weight \(w_{\max}\), their combined charge is
\[
 M^{o(1)}Lw_{\max} K^{3/2}.
\]
In the dyadic native-weight use this is power-lower-order than the \(L K^{2-o(1)}\) incidence lower with the same weight scale. This is not a free weighted deletion without controlling the weight scale. The same-gap and same-\(\lambda\) lanes and vertical additive common components are not claimed sparse here.

## 2. The nonvertical additive cover is automatically nonsplit on the inert live chart

Put \(c=(X,Y)\), \(j=X-Y\), \(s=X+Y\), \(g=f(X)-f(Y)\), and \(\epsilon=(-1,+1,+1,-1)\). The exact equality of the two original one-port additive derivatives becomes
\[
 \sum_{i=1}^4 \epsilon_i r_i\frac{g-D_i}{j-r_i}=0.
\]
On \(j\ne0\), outside the excluded equal-gap poles, and off the finitely many vertical fibres, write
\[
 U(j)=\sum_i\epsilon_i r_i\prod_{k\ne i}(j-r_k),\qquad
 V(j)=\sum_i\epsilon_i r_iD_i\prod_{k\ne i}(j-r_k),\quad
 g=V/U. \tag{1}
\]
Both are cubics or lower. \(U(0)=0\) by \(\sum_i\epsilon_i=0\); \(U(r_i)\ne0\) by distinct nonzero gaps, so \(U\) is nonzero and of degree at least one. Thus at infinity \(V/U=O(j^2)\). The additive cover satisfies
\[
 s^2=\frac43\left(\frac{V}{jU}-\frac{j^2}{4}-\kappa\right)
     =-\frac{j^2}{3}+O(j).
\]
If its right hand side is a square over \(\overline{\mathbf F_q}(j)\), all finite orders are even. Factoring over \(\mathbf F_q\), it equals \(-1/3\) times a square in \(\mathbf F_q(j)\), since the coefficient at infinity is \(-1/3\). The latter is nonsquare for inert \(q\). Hence the split nonvertical curve has no live \(\mathbf F_q\) points with \(s\ne0\). Signed root-injectivity excludes \(s=0\). This excludes split components only on the nonvertical chart; a polynomial \(U=V=0\) at a finite \(j\) is a separate real vertical possibility.

For an irreducible nonvertical cover, the two points above a target gap \(j=r_i\) are \(\pm(a_i+v_i)\) in \(s\), since \(g(r_i)=D_i\). Use the forward point \(c=d_i\), where \(j\) is a local parameter. On this branch the self numerator of the canonical multiplicative coordinate has order at least two. The denominator, apart from \(g\), is
\[
 {\cal B}_i=(a_i-X)Q(v_i,Y)-(v_i-Y)Q(a_i,X).
\]
Its local derivative at the forward point is
\[
 {\cal B}_i'=g'(r_i)-H_i,\qquad H_i=f'(a_i)+f'(v_i)=2D_i/r_i+r_i^2, \tag{2}
\]
as in `support-inert-fixed-edge-derivative-fibres.md`. Thus the self \(\nu_i\) vanishes unless (2) is zero. At another chord's forward boundary, the only possible numerator zero is the literal pairwise \(\lambda\) matching \(Q_k/r_k=Q_i/r_i\); the score difference factor cannot vanish by signed-score cleanliness. Cross denominators are handled next. A denominator pole in the *same* edge as the self zero only worsens the mismatch in \(\nu_2\nu_3=\nu_4\nu_1\); it need not be removed. With no pairwise \(\lambda\) equalities and no cross-edge denominator poles, equality on a whole common irreducible curve forces all four conditions (2) to vanish.

## 3. Cross-edge denominator graphs have genuinely subquadratic size

For fixed source chord \((X,Y)\), let \(\phi_X(a)=a+2X+f'(X)/(a-X)\). Off the excluded endpoint coincidence poles, \({\cal B}(c,d)=0\) means \(\phi_X(a)=\phi_Y(v)\). If both derivatives are nonzero, these are degree-two covers of the same value line, with respective branch-value pairs
\[
 \{3X\pm2\sqrt{f'(X)}\},\qquad
 \{3Y\pm2\sqrt{f'(Y)}\}.
\]
They are different because their means are different. The two quadratic extensions over the geometric function field of the value line are distinct, hence linearly disjoint. Their product curve is geometrically integral. Its cubic affine closure is
\[
 (a-v+2(X-Y))(a-X)(v-Y)+f'(X)(v-Y)-f'(Y)(a-X)=0.
\]
There are no spurious boundary components, as seen by substitution at \(a=X\) and \(v=Y\) when the derivatives are nonzero. The normalized leading cubic part is \(a^2v-av^2\); the coefficients of \(a^2\) and \(v^2\) are \(-Y\) and \(X\). Consequently distinct source chords give distinct irreducible curves, and two such curves have at most nine geometric intersection points. By q-root injection, these represent no more physical target chords.

The \(O(1)\) derivative-zero roots can occur in only \(O(1)\) distinct physical chords in any one literal role list of the globally root-private book. For every other source curve, two-reference target codegree is \(O(1)\). Cauchy therefore gives \(O(K^{3/2}+K)\) incidences between any two such lists, also between the left-end or right-end lists of physical horizontal bases. For instance, the target on the right list determines its originating base since this is a translate by the fixed \(d_*\). Summing the finite cross orientations proves the cross-edge denominator assertion of §1. This calculation is **inside a fixed book**, not an ambient \(n^5\) deletion charged to a repeated projection.

## 4. All four tangencies determine only constantly many opposite horizontal edges

Fix \(d_1,d_2\), and abbreviate \(a=r_1,b=r_2,d=D_1,e=D_2\); use \(x=r_3,y=r_4\) for the two unknown opposite gaps. \(U\) in (1) is determined by those four gaps. The numerator \(V\), which has degree at most 3 in \(j\), is now the unique Hermite interpolant specified by
\[
 V(r_i)=D_iU(r_i),\quad
 V'(r_i)=D_iU'(r_i)+(2D_i/r_i+r_i^2) U(r_i),\quad i=1,2.
\]
For explicit formulas take \(\ell_i(j)=(j-r_{3-i})/(r_i-r_{3-i})\) and add the two summands
\[
 \ell_i(j)^2\left[
 \left(1-\frac{2(j-r_i)}{r_i-r_{3-i}}\right)D_i U(r_i)
 +(j-r_i)\left(D_iU'(r_i)+(2D_i/r_i+r_i^2)U(r_i)\right)\right].
\]
The conditions at \(j=x,y\) are the vanishing of
\[
 N(j)=j(V'U-VU')-2VU-j^3U^2.
\]
Dividing \((a-b)^2N(x)\), respectively \((a-b)^2N(y)\), by the two nonzero collision factors
\[
 -x(x-a)^2(x-b)^3(x-y),
 \qquad -y(y-a)^3(y-b)^2(x-y)
\]
gives the exact polynomial equations
\[
 \begin{aligned}
 F(x,y)&=(a-b)^2[x^4+bx^3-(x^3+bx^2)y]+B_{\le2}(x)+A_{\le1}(x)y=0,\\
 G(x,y)&=(a-b)^2[-y^4-ay^3+(y^3+ay^2)x]+D_{\le2}(y)+C_{\le1}(y)x=0.
 \end{aligned} \tag{3}
\]
Here subscripts are degree bounds; the four tails depend polynomially on \(a,b,d,e\). The division and these exact coefficient statements are independently executable in `experiments/support_cross_base_tangent_hermite.py`. They are polynomial identities over \(\mathbf Z\), not generic rank samples.

Neither equation pair can have a common vertical or horizontal component, by the nonzero \(y^4\) and \(x^4\) terms independent of the other variable. On any common nonvertical/nonhorizontal component, the affine-linear dependence in (3) forces \(y=\rho(x)\) and \(x=\sigma(y)\) rationally. The two nonconstant rational functions are inverses and therefore both degree one, since degrees of maps of \(\mathbf P^1\) multiply. Crucially (3) gives the **no-shift** expansions \(\rho(x)=x+O(1/x)\), \(\sigma(y)=y+O(1/y)\) at infinity. A degree-one rational map with the expansion \(\rho(x)=x+O(1/x)\) is the identity. So the only possible common curve is the deleted collision line \(x=y\). Whatever cancellations of (3) occur on the line, Bézout bounds the remaining live simultaneous solutions by 16, since \(F,G\) have total degree four.

For each of those gap pairs, \(D_3=V(x)/U(x)\) and \(D_4=V(y)/U(y)\) are fixed; hence each target sum has at most two residues by \(Q=(r^2+3s^2)/4+\kappa\). The actual roots lift uniquely on the synchronized q-injective support. The other two roots in each complete outer record have one fixed exact nonzero cubic difference, supplying only \(M^{o(1)}\) real records. In particular, for each fixed physical horizontal edge \(R,R+d_*\) there are only \(M^{o(1)}\) opposite horizontal edges in the full all-tangent branch. Thus its graph bound is \(M^{o(1)}K\), not merely a global bound after forgetting a center.

## 5. What is left

In the genuine positive high-center lower, each center contributes \(K^{2-o(1)}\) base pairs inside its own heavy colour fibre, possibly with a different colour for each center. The two graph deletions above preserve that lower on comparable native weights. Genuine q-column resonances cost \(O(K)\) already. This leaves same-gap or same-\(\lambda\) relations, and vertical equality lines with a common source gap. These can be dense as relations on a root-private book; their global unweighted five-root projections alone do not pay the original center attachment. Nor does this note use a shrinking residue support or KST in a replaced book. It isolates those reused classes as the actual remaining aggregation obstruction. The main scalar eighth remains OPEN.
