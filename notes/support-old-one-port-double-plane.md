# A fixed old quadratic sign for the complete literal one-port chord phase

This extends the [true old head-score Paley pattern test](https://github.com/Su-long-ai/math/blob/main/notes/original-small-state-statistical-conductor-boundary.md) to the **entire literal one-horizontal-port** \(\phi\), and also separately to its raw denominator \(D\), its quotient \(N/D\), and its entire numerator. The complete Gram in the fixed old field is \(O(p)\) off the diagonal by a double-plane argument. One may prescribe any one of these old diagnostics on each edge of the same actual auxiliary-state pattern. For quadratic characters, the complete numerator and denominator signs at the **same chosen port** can moreover be jointly prescribed. This is not yet a bound on the two-port product \(V\), and not a positive whole-scalar signed lower.

## 1. Uniform old-field geometry of the true chord polynomials

Use the same physical strict positive injective sector, exact nonzero \(t\), ambient signed raw and signed score dictionaries, and original \((p,t)\) weights as in the actual one-key stock. In particular the allowed positive physical roots have nonzero residues and no two different allowed roots have equal **or opposite** raw or score residues at the original prime. Work in odd characteristic \(p\) larger than all fixed degrees. Write
\[
 f(z)=z^3+\kappa z,\quad Q(z,w)=z^2+zw+w^2+\kappa,\quad
 a=(x,y),\quad j=x-y,\quad K_a=\frac{Q(x,y)}j .
\]
For one true horizontal source chord \(a\), write its actual factors against \(c=(z,w)\) as
\[
 \begin{split}
 U_a(z)&=f(z)-f(x),\\
 N_a(z,w)&=j Q(z,w)-(z-w)Q(x,y),\\
 D_a(z,w)&=(z-x)Q(w,y)-(w-y)Q(z,x),\\
 \phi(a,c)&=U_a(z)N_a(z,w)/D_a(z,w).
 \end{split}
\]
The identity
\[
        N_a+D_a=(j-z+w)(z-y)(w-x)                          \tag{1}
\]
is exact; it is not a replacement by the tangent slope. On dead points extend a quadratic character by zero (so \(\chi(\phi)=\chi(U_a N_a D_a)\) on all live points).

Make the following extra **unary** chart deletions:
* \(x,y\) are not critical roots and neither \(f(x)\) nor \(f(y)\) is a critical value. The critical-value discriminant is \(27v^2+4\kappa^3\).
* \(x^2+14xy+y^2-16\kappa\ne0\), \(K_a^2\ne\kappa\), \(K_a\ne3x\).
* \(K_a^2+6K_a y-3y^2-4\kappa\) and \(K_a^2-6K_a x-3x^2-4\kappa\) are nonzero.
* For every algebraic root \(z_0\) of \(f(z_0)=f(x)\), the polynomial \(N_a(z_0,w)\) has nonzero discriminant in \(w\).

Together with the already present gap, head/score-unit and signed separation conditions these cost \(Ln\) actual rows per original \(p,t\). The critical head scores remove \(O(1)\) actual heads. Otherwise fix the actual \(x\). The conditions involving \(K_a\) are bounded-degree nonzero equations in the native \(y\) after clearing \(j\): for fixed \(z_0\) the last discriminant is \(K_a^2+6K_a z_0-3z_0^2-4\kappa\), whose cleared leading \(y^4\) coefficient is 1. In the preceding two discriminants the leading \(y^4\) coefficients are \(-8,1\). The remaining equations are equally nonzero from their displayed leading coefficients. A forbidden native mate reads at most one actual mate by the old dictionary; then the exact nonzero complementary directed score at \(t\) has divisor-many true lifts. This accounts for the actual extras without imposing any post-pair exceptional mask on an operator.

The homogeneous cubic \(D_a\) is smooth on this unary chart. Its infinity part \(ZW(W-Z)\) has three different smooth projective points. In the affine open \(z\ne x,w\ne y\), its equation is the fibre product of
\[
 R_x(z)=z+2x+\frac{f'(x)}{z-x},\qquad
 R_y(w)=w+2y+\frac{f'(y)}{w-y}.
\]
At \((x,y)\) the gradient is \((f'(y),-f'(x))\), and the excluded affine vertical/horizontal lines contain no other points of this cubic. The two critical-value pairs of the rational maps are disjoint: their value equations are \(v^2-6xv-3x^2-4\kappa=0\) and the same with \(y\), so a common value would be \(v=-(x+y)/2\) and would violate the displayed unary condition. Thus there is no affine singular point. Smooth plane cubics are geometrically integral. The \(Z^2T,W^2T\) coefficients of this normalized cubic read \(y,-x\), respectively. In particular distinct ordered native chords give distinct \(D_a\)'s.

Similarly \(N_a/j=Q(z,w)-(z-w)K_a\) is a smooth conic by \(K_a^2\ne\kappa\). It meets its **own** \(D_a\) transversely everywhere. By (1), on the conic the three factors read the lines \(z-w=j,\ z=y,\ w=x\), which meet the conic in six distinct smooth transverse points. For the first line the two points are \((x,y),(-y,-x)\), distinct by the signed rules. Their complementary line factors in (1) do not vanish there. The other two line restrictions have exactly the displayed nonzero discriminants. The point \((y,x)\) on their intersection gives \(N_a=2jQ(x,y)\ne0\), so no shared line intersection was counted. The first line shares a conic point with the second or third only if \(x=y\) or one endpoint is zero, both excluded. Also \(D_a\) and this conic have disjoint infinity supports for \(p>3\).

If \(K_a\ne K_b\), common points of the distinct conics \(N_a,N_b\) are the two infinity roots of \(Z^2+ZW+W^2\) and the affine diagonal points \(z=w,\ 3z^2+\kappa=0\) (as sets, allowing fewer). None lies on either \(D_a,D_b\). At the latter points (1) reads \(D_a=j(z-y)(z-x)\ne0\) by the critical-root guards, and at infinity their leading forms give the claim. If \(K_a=K_b\) the normalized conics agree and their product is a square up to a constant.

## 2. The full single-port complete Gram

For two different live native source chords \(a=(x,y),b=(x',y')\), apart from the single possible reversed chord \(b=(y,x)\), we prove
\[
 \left|\sum_{z,w\in\mathbf F_p}
      \chi\big(U_a(z)U_b(z)N_a(z,w)N_b(z,w)D_a(z,w)D_b(z,w)\big)\right|
                      \ll p .                                      \tag{2}
\]
The same estimate holds with both \(U\)'s omitted, or for \(D_aD_b\) alone. Square factors may be canceled, with the scalar sign unchanged in magnitude. The omitted rational zeros of a canceled factor number \(O(p)\) and hence affect this estimate by \(O(p)\). We count a geometrically connected plane double cover with the reduced remaining branch divisor. Distinct smooth cubics \(D_a,D_b\) remain at odd order, so the cover is not a square split. Homogenization to its even branch degree introduces no spurious infinity component.

For just \(D_aD_b\) the branch is a sextic union of two smooth cubics; all its singularities give rational double points on the cover. For \(N_aN_bD_aD_b\) without cancellation, degree 10, the only possible triples are the two cubics and one conic, and contain the transverse own pair. There are no quadruples by the preceding conic intersection check. Thus all cover singularities remain rational double points. For clarity, a two-smooth-branch contact of order \(r\) gives \(A_{2r-1}\), and a three-branch contact with a transverse branch to the other two gives \(D_{2r+2}\), with \(r=1\) the ordinary triple. These follow by taking that transverse branch as \(u=0\), expressing the other two smooth branches as \(v=0,v=u^r\epsilon(u)\) with \(\epsilon\) a unit, and completing the square in \(v\) in the double-plane equation \(s^2=u v(v-u^r\epsilon(u))\). The analogous two-branch equation omits \(u\). Here characteristic is odd and large and all contact orders are bounded by the component degrees. A smooth branch point is of course nonsingular on the cover.

Suppose now the two vertical cubics \(U_a,U_b\) do not cancel. Their six distinct vertical lines meet at \(P=[0:1:0]\); both smooth cubics \(D_a,D_b\) also pass there, with tangent \(Z=xT\), \(Z=x'T\) respectively. Those are different directions. Each is tangent only to its own matching vertical line, and with contact order exactly 2: at the corresponding \(z=x\) or \(x'\) the affine cubic restricts to a nonzero linear polynomial in \(w\), so one affine intersection and exactly two at infinity. The two conics do not meet \(P\). Blow up this multiplicity-eight point; the exceptional divisor is **unbranched**, and the residual branch at its points has at worst two smooth branches. Elsewhere at infinity there are at most two branches.

At a finite point there is at most one of the six vertical branches. At a line from \(U_a\), the own cubic \(D_a\) is not vertically tangent at any affine intersection: at \(z=x\) it is linear in \(w\) with nonzero slope, while at an alternate root \(f(z)=f(x)\) it is \((z-x)Q(w,y)\), a quadratic with distinct roots by the \(f(y)\) gate. The own conic also has no vertical tangent there by its unary discriminant gate. The two curves from the other row cannot **both** be vertically tangent at the same common point, by their own transversality. Thus no three smooth finite branches containing a vertical line share a tangent. The same is true of any three core branches, by the own transverse pair. This leaves only finite fourfolds of the form one vertical line, two cubics and one conic. Blow up all such points, denoted \(S_a\sqcup S_b\) according to the unique conic through them. Their multiplicity is exactly four (their exceptionals are unbranched), and after this blowup each residual point has at most two smooth branches; every other finite triple was already of rational double point type. These constructions may be performed over \(\mathbf F_p\) by blowing up the finite Galois-invariant sets of closed points.

Here is the essential **adjoint independence**, including source-reference aliases. At a point of \(S_a\), use the three lines in (1) for \(D_a=N_a=0\). On an **own** \(U_a\) line only \((x,y)\) is possible. Indeed \((-y,-x)\) is excluded by signed scores, \(z=y\) by the nonzero chord score, and on \(w=x\) the conic would give \(f(z)-f(x)=K_a(z-x)^2\), nonzero unless \(z=x\), when the conic would instead require \(f'(x)=0\). On a **cross** \(U_b\) line the reflected point with \(z=-y\) cannot occur by the old positive-sector signed score isolation. The two points with \(z=y\) can occur only if \(x'=y\). Among the two points on \(w=x\) at most one can belong to \(U_b\): their \(z\)-values have sum \(K_a-x\); if their \(f\)-values were equal, the conic formula would force \(z_1+z_2=2x\), excluded by \(K_a\ne3x\). Hence \(|S_a|\le4\), and if \(x'\ne y\), \(|S_a|\le2\), with the two \(z\)-values distinct. The symmetric conclusion holds for \(S_b\). Both exceptional identities \(x'=y,x=y'\) give precisely the reversed reference already excluded. We can therefore index the conics so that \(S_b\) has at most two points with distinct \(z\)'s, and always \(|S_a|\le4\). Neither \(S_b\) nor \(P\) lies on \(N_a\).

For branch degree 16, on the twice-described blown-up plane the adjoint of the half-branch bundle pushes to \(\mathcal I_{3P\cup S_a\cup S_b}(5)\). The multiplicities in this formula are \(4-1=3\) for the original eightfold and \(2-1=1\) for each fourfold. The higher direct image vanishes for these nonnegative multiplicity ideal conditions on a point blowup. The residual sequence along \(N_a\) is
\[
 0\longrightarrow\mathcal I_{3P\cup S_b}(3)
  \longrightarrow\mathcal I_{3P\cup S_a\cup S_b}(5)
  \longrightarrow\mathcal O_{N_a}(5)(-S_a)
  \longrightarrow0 .
\]
The last line bundle on the smooth conic has degree \(10-|S_a|\ge6\) and no \(H^1\). The first ideal has no \(H^1\) either: degree-three forms prescribe all multiplicity-three jets at \(P\), and among those vanishing there the forms spanned by \(Z^iT^{3-i}\) interpolate at the at most two distinct finite \(z\)-values in \(S_b\). If both \(N\)'s cancel but both \(U\)'s survive the branch is degree 12, with only the multiplicity-eight blowup as an extra correction and adjoint \(\mathcal I_{3P}(3)\), just covered. If the \(U\)'s cancel (same head score in the ambient dictionary), use the earlier degree-10 or degree-6 case, without extra blowups.

For the resulting branch cover \(\pi\) of its smooth blown-up base \(Y\), \(\pi_\ast\mathcal O=\mathcal O_Y\oplus \mathcal L^{-1}\) where \(2\mathcal L\) is the branch class. All remaining singularities on the normal double cover are rational double points. By the established adjoint vanishing and Serre duality, its resolution \(S\) has \(H^1(\mathcal O_S)=0\) (the base is a plane blown up at finitely many points). Therefore the first and third \(\ell\)-adic Betti numbers of \(S\) vanish. The second is bounded uniformly: the finitely many blowups and rational double point resolutions have bounded size by the fixed degrees; alternatively use algebraic Riemann–Roch and Noether's formula with the displayed double-plane line bundles and the crepant resolutions. Hence the Weil trace formula gives \(\#S(\mathbf F_p)=p^2+1+O(p)\). The infinity and resolution corrections are \(O(p)\) since they lie over the finitely many blowup/singularity points and a line and involve only boundedly many curves of bounded complexity. The affine double-cover count is \(p^2\) plus the displayed character sum, which proves (2). For the standard sextic context and the K3 trace bound compare [Shimada, *Supersingular K3 surfaces in odd characteristic and sextic double planes*, §1](https://arxiv.org/pdf/math/0309451) and [Elsenhans–Jahnel, *2-adic point counting on K3 surfaces*, §1 (1)](https://arxiv.org/pdf/2202.10853); the adjoint argument above does not assume the higher-degree covers are K3.

## 3. Same actual weighted old sign tests

Complete only the **one target chord** to \(\mathbf F_p^2\), and keep the \(b\) source rows of any actual original one-key bin. First group equal native chords. Each group has at most \(L\) physical old rows (fixed genuine chord, known exact nonzero complementary score at \(t\)). The diagonal in the completed row Gram is \(O(p^2)\), and at most one distinct reversed reference per row costs the same bound. All other entries are \(O(p)\) by (2). Absolute row sums bound its norm by \(O(p^2+pb)\). Restrict to the actual target chord dictionary and pull back to the actual old weights/rows; the two multiplicity incidence operators cost at most \(L\). Thus for each of \(D,\ N/D,\ \phi\), extended by zero at dead points, the fixed old quadratic one-port kernel has norm
\[
                             \ll L\,(p+\sqrt{pb}) .
\]
The raw ratio is legitimate since \(\chi(N/D)=\chi(ND)\) on live points. The entire numerator \(U N\) has the alternative fixed-\(\chi\) bound \(Lp\) for **every nonprincipal** character: it is up to unary factors the product of two Paley differences in the actual features \((f(x),K_a)\), of multiplicity \(\le L\) since a native head and curvature give a quadratic for the genuine mate and the exact \(t\) reads the other chord. This is the literal old numerator, not merely the head factor.

At comparable original dyadic weights, normalized testing against a bounded table of rank \(R\) costs \(L\sqrt R(p/b+\sqrt{p/b})\) for the quadratic kernel just proved. In particular any auxiliary state conditioning gives \(R\le q^2\) and error \(\ll Lq\sqrt{p/b}\) when \(b\ge p\). The sign indicator at a zero needs a separate \(Ln/b\) error: for \(U=0\) fix one of the bounded native heads and choose the mate; for a fixed source \(N=0,D=0\) each native head allows at most two native mates (the conic has fixed leading \(w^2\) coefficient; the smooth cubic has no vertical line). Actual raw lifting, original physical collision deletion, and exact \(t\) completion each cost only the earlier \(L\). The unary screen of §1 also costs \(Ln/b\). Applying the same edge-conditioning and sign expansion as in the old Paley test now permits any one of these actual old diagnostics on each edge of an arbitrary fixed simple auxiliary-state pattern. At \(b\ge U n^{-\varepsilon_1}/Q,\ p\asymp n^{1+\beta},Q=n^\sigma\) it is power-small if \(3\sigma+\beta+\varepsilon_1<\delta\). No arbitrary static pair mask is hidden in the norm.

There is a true simultaneous **two-bit** refinement at each selected one port. Given prescribed signs \(\sigma,\tau\in\{\pm1\}\) for the complete numerator and for its actual denominator, expand their joint indicator at a live edge as
\[
 \tfrac14(1+\sigma\chi(UN)+\tau\chi(D)+\sigma\tau\chi(\phi)).
\]
The equality uses the fixed quadratic character, since inverse equals itself on nonzero inputs. All three nonconstant one-edge kernels have just been bounded. On each edge of a fixed simple graph one may select either upper or lower port and prescribe its two signs arbitrarily. After expansion, fix all but the endpoints of one oscillatory edge; the other selected edge factors are still unary in these two endpoints. The same \(L q\sqrt{p/b}\) error therefore gives the correct uniform four-way share per edge on any measured auxiliary pattern of larger size, with the same zero and genuine physical privacy charges. This does not give independent bits across both ports on the same edge (where the new expansion would contain the unproved coupled Schur product).

The [exact finite regression](../experiments/support-old-one-port-double-plane.js) checks (1), chart geometry predicates, 1,800 full \(p^2\) quadratic Gram sums for all three completions (15 field/coefficient cases), and the original live sixteen-root \(p=509,q=47\) physical fixture. This does not derive the uniform estimate from numerical data. The old full two-port \(V=\phi(e,c)\phi(i,d)/[\phi(e,i)\phi(c,d)]\) requires controlling a coupled Schur product on actual linked chords, not applying the above norm twice or calling the second factor a unary gauge.


## 4. All nonprincipal Mellin orders for the individual denominator \(D\)

The above **individual \(D\)** bound is in fact uniform in every nonprincipal multiplicative character of the old field, with no dependence on its order. The full \(\phi\) and \(N/D\) statements above remain quadratic. For distinct live native \(a,b\), let \(\chi\) have order \(m\mid p-1\). The completed relative entry is
\[
                \sum_{\substack{z,w\\D_aD_b\ne0}}
                         \chi\big(D_a(z,w)/D_b(z,w)\big).
\]
At this step the reversed reference may be included, since its own cubic is still geometrically distinct.

Blow up the intersections of the two smooth plane cubics \(D_a,D_b\) until their strict transforms \(B_a,B_b\) are disjoint. At each point both branches have multiplicity one, so each geometric blowup lowers their intersection number by exactly one; by Bézout there are exactly nine, including infinitely near ones. The centres are intrinsic and Galois compatible. On the resulting rational surface \(Y\) both strict transforms have the same divisor class
\[
          L=3H-\sum_{\nu=1}^9 E_\nu^\ast=-K_Y,\qquad L^2=0.
\]
Here \(E_\nu^\ast\) denotes total transforms. No exceptional divisor contributes to the valuation of the ratio: at every common centre the two strict-transform multiplicities agree. Thus the reduced zero and pole divisors of \(D_a/D_b\) on \(Y\) are exactly the disjoint smooth genus-one \(B_a,B_b\), each with multiplicity one.

Normalize \(Y\) in the tame connected cyclic extension \(s^m=D_a/D_b\). Its smooth projective surface \(S\) is ramified completely at the two disjoint divisors, and nowhere else; this follows locally from a parameter to exponent \(1\) or \(-1\). The \(\mu_m\)-eigensheaves of \(\pi_\ast\mathcal O_S\) are \(\mathcal O_Y\) for the trivial character and the same \(\mathcal O_Y(-L)\) for each nontrivial character. Indeed for the usual numerator \(D_aD_b^{m-1}\) in \(mL\), the degree-\(j\) eigensheaf in the normalization is
\[
       \mathcal O_Y(-jL+\lfloor j(m-1)/m\rfloor B_b)=\mathcal O_Y(-L)
                      \quad (1\le j<m);
\]
equivalently, the local integer part counts the pole removed when normalizing each generator. Thus \(H^1(\mathcal O_S)=0,\ \chi(\mathcal O_S)=m\), since \(Y\) is rational and \(-L=K_Y\). The tame canonical formula gives \(K_S=\pi^\ast((1-2/m)L)\) in the rational divisor class group, so \(K_S^2=0\). Algebraic Noether's formula and the étale Euler characteristic now give \(b_2(S)=12m-2\), with \(b_1=b_3=0\).

For **every** nonidentity deck transformation its fixed locus is precisely the two ramified genus-one curves: all inertia is full on them and the action is free outside. Their Euler characteristic is zero. The tame automorphism trace formula [Deligne–Lusztig, *Representations of reductive groups over finite fields*, Theorem 3.2](https://publications.ias.edu/sites/default/files/Number27.pdf#page=18) therefore gives trace \(-2\) on \(H^2(S)\) for every nonidentity deck element. Since \(m\mid p-1\), the entire group acts over \(\mathbf F_p\) and commutes with Frobenius. Fourier decomposition of its representation now gives exactly
\[
                 \dim H^2(S)_\theta
                     =\frac{(12m-2)+2}{m}=12
                    \quad\text{for every nontrivial }\theta.
\]
This fixed dimension, **not** a total \(O(m)\) Betti bound, is what makes the estimate uniform in all orders \(m\).

By the finite pushforward and the trace formula, the projective weighted sum on \(Y\setminus(B_a\cup B_b)\) is the Frobenius trace on the relevant \(H^2(S)_\theta\) (up to the immaterial inverse convention on \(\theta\)); ramified fibres give zero on its nontrivial eigensheaf, and other cohomological degrees contribute nothing. The Weil bound is at most \(12p\). Restricting to the original affine plane removes at most \(O(p)\) **base points** lying on the transformed infinity line and over the nine blowup centres, each of absolute weight at most 1. Thus the completed \(D\)-Gram remains \(O(p)\) uniformly in \(\chi\). Applying the same physical incidence pullback and rank bound as before proves the same actual \(L(p+\sqrt{pb})\) operator bound for the old fixed \(\chi(D)\). In particular it tests a prescribed primitive character, not a Haar-dependent one.

The extended [finite regression](../experiments/support-old-one-port-double-plane.js) computes exact discrete-log histograms of completed denominator ratios and tests all nonprincipal Fourier characters of those histograms in 198,360 cases. The all-order uniform bound is the geometric argument, not the numeric Fourier comparison.
