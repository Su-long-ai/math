# Unmarked one-place family envelopes on genuine cubic triples and quartets

**Unrestricted scalar eighth moment remains open.** Let \(F(x)=x^3+\kappa x\) be the integral centered form of a fixed cubic. Write \(n=|A|\), \(A\subset[-M,M]\cap\mathbb Z\), and \(L=M^{o(1)}\). All roots in this note occupy their original signed slots in the eight-root cubic conservation identity. Equal/opposite aliases and the standard vanishing branches are separately payable; we work on the usual proper stock. No input root menus or predetermined level classes are used here.

## 1. Main unmarked one-place result, including nonpure degree six and beyond

For any degree bound \(D\ge1\), consider the true octets for which some fixed three signed real input coordinates form a point on a **geometrically rational affine curve of degree at most \(D\), with exactly one geometric place above infinity**, in their actual surface
\[
        F(x)+F(y)+F(z)=S .
\]
The curve and \(S\) may be chosen after the actual octet. The curve may be defined over an arbitrary field, even over \(\mathbb C\) only. The entire original class has cardinality
\[
             \ll L\,\exp(CD)\,n^5
\]
for an absolute \(C\) (changing \(C\) absorbs fixed coordinate normalization). In particular for each fixed \(D\) it costs \(Ln^5\), and for any \(\eta>0\) even all \(D\le c_\eta\log(3M)\) cost \(O_\eta(M^\eta n^5)\). A finite choice of which three actual slots are used changes only the constant.

This differs from the known [pure fixed-degree twist calculation](https://github.com/Su-long-ai/math/blob/d403f75f/notes/original-bounded-rational-curves-on-anchored-three-cubes.md) and the [nonpure rational inverse-cubic obstruction and degree-three payment](https://github.com/Su-long-ai/math/blob/d403f75f/notes/support-original-nonpure-one-place-degree-obstruction-and-all-plane-cubics.md). Those give valuable sharper local conclusions in their domains, but leave nonpure degrees divisible by three from six and arbitrary geometric components without rational definition outside the unmarked argument. The present claim uses all true first-three-coordinate projections before either shore has been fixed. It does **not** uniformly bound the number of points at any fixed five-root prefix.

### Step A: one-place parametrizations cannot sweep a smooth level

The projective completion
\[
 X_S:\quad X^3+Y^3+Z^3+\kappa(X+Y+Z)W^2=S W^3
\]
has the fixed smooth plane cubic \(D_\infty=X_S\cap(W=0)\). The completion is smooth at infinity, as the three derivatives there cannot all vanish. In the affine chart, a singular point would satisfy \(3x^2+\kappa=3y^2+\kappa=3z^2+\kappa=0\). Its value \(S\) therefore belongs to a finite set. At every other \(S\), \(K_{X_S}+D_\infty=0\) by adjunction. Since the surface and divisor are smooth, the logarithmic bundle of top forms is \(K_{X_S}+D_\infty\), and so has a nowhere-zero section \(\omega\).

For \(e\ge1\), polynomial triples \((P_1(u),P_2(u),P_3(u))\) satisfying the level identity, with maximum degree \(e\), form a finite-type coefficient scheme. Suppose some component at a fixed smooth \(S\) has dominant evaluation on \(X_S\). The derivative in \(u\) is nonzero at a general point because the curve is nonconstant and the characteristic is zero. By dominance there is a second independent derivative in the coefficient directions. Cut the smooth coefficient locus to an algebraic curve \(T\) with such a tangent direction at one point (e.g. take a pullback of a line in étale local coordinates), and shrink it so a leading coefficient stays nonzero. The evaluation remains dominant on \(T\times\mathbb A^1\). Homogenizing the polynomials to degree \(e\) extends it to a morphism \(T\times\mathbb P^1\to X_S\): its fourth coordinate is \(W_0^e\) for the affine input variable \(u=U/W_0\), and no common zero occurs at \(W_0=0\) because of the leading coefficient.

The pullback of the infinity divisor is supported on \(T\times\{\infty\}\) with multiplicity \(e\). Locally a logarithmic differential \(dw/w\) pulls back with only a logarithmic pole along that section, by differentiating a power times a unit. Thus the pulled-back top form \(\omega\) is a section of
\[
 K_{T\times\mathbb P^1}\bigl(T\times\{\infty\}\bigr).
\]
Its restriction to each \(\mathbb P^1\) fibre is \(\mathcal O(-1)\) tensored with the cotangent line of the base, hence zero. The section must vanish identically, whereas a dominant map between these smooth surfaces in characteristic zero has a generically nonzero pullback of \(\omega\). This contradiction proves non-sweeping. This is the specialized logarithmic rigidity mechanism in [Chen–Zhu, Lemma 3.4](https://arxiv.org/pdf/1602.02204); the family accounting below is independent of any twist descent.

It follows that the constructible set of points traversed by such degree-\(e\) triples on a fixed smooth level has dimension at most one. A genuine one-place geometric curve of embedded degree \(e\) comes from one of these polynomial triples: normalize it to \(\mathbb P^1\), move its unique geometric point above infinity to \(\infty\), and pull back its affine coordinates. They are polynomials, and the maximal degree is the degree of the hyperplane pullback, which equals the image degree because the normalization map is birational. A finite true point of the possibly singular curve has a preimage in the affine normalization, so it is included by evaluation. Conversely it is harmless to count also nonbirational polynomial evaluations.

### Step B: varying the real level still gives a proper algebraic envelope

Use the same coefficient scheme with \(S\) now variable, and map its product with the affine source parameter \(u\) to the projected point \((x,y,z)=(P_1(u),P_2(u),P_3(u))\) in \(\mathbb A^3\). This is a constructible image. The value \(S\) is recovered from \((x,y,z)\), so on good \(S\) its fibres over \(S\) have dimension at most one by Step A. Its part above the one-dimensional smooth level set of parameters therefore has dimension at most two. Over each of the finitely many nonsmooth levels we can use the entire two-dimensional level surface. Hence the whole image has dimension at most two, and its Zariski closure is proper in \(\mathbb A^3\). This passage is why possible exceptional levels varying with the true anchors do not cause an extra factor in the arithmetic ledger.

For an explicit degree bound let \(a_{i,j}\) be the coefficients of the three \(P_i\). Equate coefficients in \(F(P_1)+F(P_2)+F(P_3)=S\): there are \(3e+1\) equations of total degree at most 3 in these coefficients and \(S\). Write every evaluation in Horner form, introducing \(O(3e)\) auxiliary variables, so the equations imposing \(P_i(u)\) equal the projected coordinates have degree at most 2. Use three charts for the choice of nonzero leading coefficient, each imposed by an inverse variable and \(a_{i,e}\alpha=1\). The whole evaluation source in an affine space with \(O(e)\) coordinates is now cut by \(O(e)\) equations of degree at most 3.

The affine Bézout inequality gives total degree at most \(\exp(O(e))\), even allowing components of different dimensions. The degree of the closure of a linear projection is no larger than the source degree, summing over components; both are standard affine degree properties (see [Heintz, *Definability and fast quantifier elimination in algebraically closed fields*](https://www.sciencedirect.com/science/article/pii/0304397583900026)), or apply Bézout to generic affine slices of each component before projection. For a lower-dimensional projected component, an additional generic linear projection onto one more coordinate than its dimension gives a hypersurface of no larger degree; pulling back gives a vanishing polynomial. Multiplying the resulting equations for the projected components, the three charts, and \(1\le e\le D\) gives a **nonzero** polynomial on \(\mathbb A^3\) of degree \(\exp(O(D))\) vanishing on every point of interest. The construction and dimension argument work over \(\mathbb C\), so no rational definition or field-height estimate on an individual curve is needed.

### Step C: real-root summation

Intersect this fixed proper algebraic envelope with the three actual signed palettes. The grid zero bound for a nonzero polynomial of total degree \(E\) gives at most \(E n^2\) genuine triples: induct on the number of grid coordinates, separating where the leading coefficient in the last variable is zero. For any such genuine triple in its original eight slots, freely expose three more true roots (\(n^3\) choices). The last two satisfy a prescribed signed binary score. For signed entries \(u,v\),
\[
 F(u)+F(v)=(u+v)(u^2-uv+v^2+\kappa).
\]
A nonzero prescribed value gives \(L\) divisor choices for \(u+v\) and at most two choices of the actual pair for each. For value zero, \(u+v=0\) is a proper alias; outside this branch the remaining quadratic is positive definite and confines \((u,v)\) to \(O_\kappa(1)\) possibilities. This gives \(L n^3\) completions per triple. The total is \(\exp(O(D))L n^5\), preserving all actual roots and true signs.

## 2. Four actual raw slots: analogous unmarked envelope for the whole Markoff family

For the four genuine signed entries, write their raw sum \(h\) and cubic score \(t\), then use their Hadamard coordinates \(U,V,W\). The exact projective fibre in \([U:V:W:R]\) is
\[
 6UVW+3h(U^2+V^2+W^2)R+(h^3+16\kappa h-16t)R^3=0.
\]
At \(h\ne0\), it is smooth on the infinity triangle \(R=0,\ UVW=0\): off the corners a derivative in \(U,V,W\) is nonzero; at each corner \(\partial_R=3h\) times a nonzero square. The triangle is a simple normal crossing anticanonical divisor on the smooth projective fibres. Indeed at a corner one can use the other two affine coordinates as smooth local coordinates and their product is a local equation for the divisor up to unit. The same logarithmic argument applies. At degenerate fibres it is harmless to count the entire algebraic exceptional locus in the four raw coordinates: \(h=0\), or \(h\ne0\) and the actual affine Markoff parameter
\[
        \mu=\frac{64(t-\kappa h)/h^3-4}{3}
\]
equals 0 or 4. The latter assertion follows directly from the critical-point equations \(2X=YZ,2Y=XZ,2Z=XY\); a nonzero critical solution has each coordinate a signed 2 and \(XYZ=8\). These exceptions have algebraic dimension at most three because the two readings \(h,t\) on four raw input variables are algebraically independent (or check directly that the displayed defining polynomials are nonzero).

The variable parameters are now \((h,t)\) in a space of dimension two, and the image of the one-place evaluation inside each smooth fibre has dimension at most one. The union has dimension at most three in the four raw slots, after inverse Hadamard transformation. The coefficient equations in the evaluation source again have bounded degree (at most 4; \(h\) is an additional coefficient parameter), and Horner evaluation still yields degree \(\exp(O(D))\). Thus at most \(n^3\exp(O(D))\) genuine quartets lie in this incidence, even when the fibre and curve are both selected a posteriori. Fixing a whole actual quartet leaves at most \(Ln^2\) original proper completions by choosing two more roots and using the same binary decoder. This proves the same \(\exp(O(D))L n^5\) upper for the unmarked four-slot class, including the exceptional algebraic levels above.

## 3. Stronger obstruction on the line-free true Markoff fibre

For a smooth actual Markoff fibre with **no rational affine line**, no genuine proper rational point lies on a geometric one-place rational curve of *any* degree. This is stronger than no rationally parametrized such curve; the coefficients of the curve may lie in \(\mathbb C\). In actual trace coordinates \((X,Y,Z)\) use the polynomial Vieta involutions, with rational coefficients since they preserve the same true \(\mu\).

Pull the coordinates back to polynomials on the geometric normalization. If all three have positive degrees \(a\le b\le c\), the equation \(X^2+Y^2+Z^2-XYZ=\mu\) first forces \(c=a+b\), as otherwise one of the highest degrees \(2c,a+b+c\) occurs uniquely. Then \(Z(XY-Z)=X^2+Y^2-\mu\) implies replacing \(Z\) by \(XY-Z\) strictly lowers the maximal degree (or that one degree is zero). In particular if the right side vanishes identically the new coordinate vanishes identically. This descends to a constant-coordinate curve after finitely many moves. If \(X=c_0\ne\pm2\) is constant then the identity factors as \((Y-\lambda Z)(Y-\lambda^{-1} Z)=\mu-c_0^2\), where \(\lambda+\lambda^{-1}=c_0\). A nonconstant polynomial curve forces the right side to vanish and gives a line. For \(c_0=\pm2\) it instead lies on a line with \((Y\mp Z)^2=\mu-4\).

Under these moves a genuine original rational trace point stays rational. At a terminal line with \(c_0=\pm2\), its point gives a rational square root of \(\mu-4\), hence an actual rational line. In the other case its constant coordinate is rational, and if \(Z\ne0\) the slope \(\lambda=Y/Z\) is rational, again an actual rational line. Otherwise \(Y=Z=0\) on the terminal point. All Vieta moves and permutations preserve an axis point up to signed permutations, and two zero Hadamard coordinates would give repeated same-signed entries in the original quartet, contrary to properness. This completes the geometric exclusion.

The remaining original stock need not lie on any of these curves. In particular the same no-sweep argument does not exclude two-place rational curves, whose log canonical degree on the normalizing line is zero, or curves of positive genus. No unrestricted scalar upper follows from the envelopes alone.
