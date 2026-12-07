# Split native fibres cannot realize the pure affine cubic \((3,3)\) genus-three shape

**Unrestricted scalar fifth-power bound OPEN.** Together with the [geometrically integral native case](https://github.com/Su-long-ai/math/blob/f38fd5b8499ee35b8c94a75d6968bb8707cbc404/notes/support-affine-pure-cubic-opposite-cm.md), this excludes primitive \((3,3)\) on geometrically integral full degree-nine pure raw cubic carriers, even with arbitrary lower raw terms. Other remaining native primitive degrees and general higher-degree carriers are not paid here.

Use \(A=x^3-y^3,\ B=z^3-w^3,\ C=A-B\ne0\), actual native \(a=A,\ b=a-C=B\), and a true carrier \(A-B=C,\ Q(x,y,z,w)=0\) with \(Q\) of degree three. All geometry below is over \(F=\overline{\mathbb Q}(a)\) and its algebraic closure. The original geometric integrality of the surface makes the geometric generic components conjugate over \(F\). Assume one normalizes to the remaining primitive genus-three type \((3,3)\). Each raw projection degree on it is three times an Eisenstein norm (the actual and primitive elliptic factors both have \(j=0\)). Since the total projection degree is at most nine in either direction, two or three components means each has degree three on both sides. Write \(\mathscr D\) for their union compactified in the actual \(E_a\times E_b\), excluding extraneous one-sided components of the homogenized equation. Every local branch at a constant boundary corner has its Galois conjugate there, including its tangent line if the tangent is constant.

## 1. Three components, and the easy two-component patterns

With three components both total degrees are nine, hence the highest pure-pair cubic forms \(Q_{30},Q_{03}\) are nonzero at all three infinity directions. There is no one-sided infinity. At each of the nine double corners the local cubic tangent form is \(Q_3(vU_i,uV_j)\), with nonzero end coefficients; its roots are constant. Galois transitivity forces every component to occur at the same corner with the same tangent. Since total multiplicity is three, every branch there is smooth and the binary cubic is a perfect cube. Apply the [nine-line identity of the homogeneous proof, §3](https://github.com/Su-long-ai/math/blob/a9a41d583f80067e6730102066216465d24aea04/notes/support-native-homogeneous-cubic-genus-three.md#3-the-nine-line-cubes-force-a-single-linear-cube-modulo-the-actual-scores) just to the top form:
\[
                          Q_3=(\ell_A+\ell_B)^3+\mu A+\nu B .
\]
Both linear forms have nonzero values at all their three infinity directions. In every one of the actual branch expansions the common tangent cancels the pole of \(T=\ell_A(x,y)+\ell_B(z,w)\). Thus \(T\) is globally regular on every compact normalization, and so is a constant \(\rho\) on each. It has degree at most three over \(F\), by Galois permutation of the components. The section \(T=\rho\) has no one-sided infinity; at double infinity its initial equation is linear and nonzero. Any affine singular point of the section would require simultaneously critical values \(\lambda a^{1/3},\eta b^{1/3}\) of the two linear profiles. Both constants are nonzero because the zero lines are transverse to the nonzero pure scores. Their sum has degree **nine** over \(F\) by the independent cube classes \(a\) and \(b=a-C\); it cannot be \(\rho\). Hence the section is smooth, and the ample \((1,1)\) divisor on the elliptic product is connected (alternatively use Künneth on its negative line bundle), of genus ten. This rules out three components.

For two components the total degrees are six each. On each shore there is loss three from the nine potential intersections. The one-sided valuations lost at Fermat infinity points are invariant under the constant rational conjugation; therefore the only loss patterns are \(R=(3,0,0)\), loss all at the rational direction, and \(U=(1,1,1)\), one at each. If both shores have \(R\), take a corner with two unaffected nonrational directions. Its initial cubic has total local multiplicity three; two conjugate components have equal multiplicity there, impossible.

If both shores have \(U\), then \(Q_{30}\propto A,\ Q_{03}\propto B\). After their native values are substituted the bidegree is \((2,2)\), and at every corner the possible initial linear term comes from \(Q_{21},Q_{12}\). It must vanish at every corner because both conjugates pass through each point. Interpolation in the two pairs makes both mixed cubic forms zero. The remaining raw quadratic has nonzero pure-pair values at all directions (no more losses). Each binary tangent quadratic is a perfect square by conjugacy. This nine-line square condition makes the whole quadratic form a single square \((\ell_A+\ell_B)^2\): a complete row and column determine the two linear forms whose squares agree with the pure quadratics, and a linear form cannot differ from a given one by varying signs at three distinct points (two same signs already fix it). Both forms are nonzero at all infinity directions. As in the three-component argument \(T=\ell_A+\ell_B\) has no poles and is constant of degree \(\le2\) on each component. The linear section is again smooth of genus ten. Hence only mixed \(UR\) is left, up to exchange.

## 2. Normalize the mixed pattern before counting poles

Let \(U\) be the first and \(R\) the second shore. Put \(k=z-w\); its zero direction is the lower rational infinity. Loss three there means that all coefficients of the lower homogenizer through order two vanish on that direction, after freezing the generic upper chord; since their first-pair degrees are at most two, the vanishing is a polynomial identity. Thus every term involving the lower raw variables is divisible by \(k\), except after substituting an allowed pure score into the native constant. In particular write \(Q_{21}=k R_A^{(2)}\), \(Q_{12}=k L_{AB}\), \(Q_{03}=k R_B^{(2)}\); \(Q_{30}\propto A\) by the first \(U\) pattern.

At a corner with \(j\) one of the two nonrational lower directions, the true initial form (up to a nonzero scalar) is
\[
        R_A^{(2)}(U_i)v^2+L_{AB}(U_i,V_j)uv+R_B^{(2)}(V_j)u^2 .
\]
All three upper directions and both of these lower directions occur; the last coefficient is nonzero. The form is a perfect square at each of these six corners. A full column determines a linear form \(\ell_A\) with \(R_A^{(2)}=\ell_A^2\) (three evaluations). The other column gives the same form up to sign. Match the two lower evaluations by a linear form \(\ell_B\). Then \(L_{AB}=2\ell_A\ell_B\) and \(R_B^{(2)}-\ell_B^2\) is a multiple of \(z^2+zw+w^2\) by its two roots. Put \(R=\ell_A(x,y), S=\ell_B(z,w), T=R+S\). The exact native equation is
\[
          k(T^2+C_A(x,y)+C_B(z,w)+d)
                 +R_2(x,y)+L_A(x,y)+h(a)=0,                        \tag{1}
\]
where \(C_A,C_B,L_A\) are linear, \(R_2\) is quadratic, \(d\) constant, and \(h\) affine-linear. \(\ell_B\) is nonzero at its two nonrational infinity directions. If \(\ell_A=0\), the local common tangent at all six corners is \(u=0\), hence upper pole order at least two, lower order one. In (1) a nonzero \(R_2(U_i)\) would strictly dominate every other term at that corner. Therefore \(R_2=0\); the equation is then linear in the first pair, inconsistent with total projection degree six. So \(\ell_A\ne0\). Its direction is rational, since \(\ell_A^2\) has rational coefficients, and it can vanish at an upper infinity only at the rational one. If it vanishes there, the same pole-order comparison gives \(R_2(U_i)=0\) there.

At the other upper directions (at least two), go to each ordinary lower corner in (1). Both local branches are smooth and their common tangent has nonzero slope; \(R\to\infty,\ S=T-R\) and \(T\) is bounded. Define the constant directional coefficients
\[
 p_i=C_A(U_i)/\ell_A(U_i),\quad q_j=C_B(V_j)/\ell_B(V_j),\quad
 r_i=R_2(U_i)/\ell_A(U_i)^2,\quad l_i=L_A(U_i)/\ell_A(U_i),\quad
 k_j=k(V_j)/\ell_B(V_j).
\]
Dividing (1) by \(k\), the coefficient of \(R\) must vanish, the constant quadratic in \(T\) must have a double root \(t_{ij}\) (Galois fixes its constant roots), and the \(1/R\) coefficient at the double root must vanish because both local branches are smooth with \(T-t_{ij}=O(1/R)\). Literal expansion gives
\[
 \begin{split}
 r_i &= k_j(p_i-q_j),\\
 t_{ij}&=p_i/2-q_j,\qquad d-l_i/k_j=t_{ij}^2,\\
 0&=r_i t_{ij}^2+l_i t_{ij}+h(a).
 \end{split}                                                       \tag{2}
\]
For verification, at fixed bounded \(T\) replace \(C_A,C_B,R_2,L_A,k\) to this order by \(p_iR,q_j(T-R),r_i R^2,l_iR,k_j(T-R)\). Corrections from the pure angular expansions start at order \(1/R^2\) after division by \(k\); for example the \(O(R^{-1})\) correction of the raw quadratic \(R_2\) is divided by \(k\asymp R\). Polynomial division gives (2). In particular \(h\) is constant. No assumption that the affine curve or any other corner is smooth is needed here.

## 3. Nonparallel lower form

If \(k_1\ne k_2\), (2) makes \(p_i=p,\ r_i=r,\ l_i=l\) constant over the ordinary upper directions. The linear identities \(C_A=pR,\ L_A=lR\) follow at once from two directions. \(R_2=rR^2\) follows from three, counting also the exceptional zero direction dealt with just after (1), if present. Then
\[
 t_j=-p/2+r/k_j,\quad l=k_j(d-t_j^2),\quad r t_j^2+l t_j+h=0 .
\]
If \(r=0\), the two \(k_j\)'s force \(l=h=0,\ d=p^2/4\), \(C_B=pS\); (1) splits as a square times \(k\), not the assumed two genuine fibres. Thus \(r\ne0\).

Here \(S,k\) are independent linear forms. Write \(z^2+zw+w^2=e S^2+f S k+g k^2\), \(e\ne0\). The two lower evaluations give the exact quadratic identity
\[
               r S^2+(C_B-p S)k=\lambda(z^2+zw+w^2),\qquad
               \lambda=r/e .
\]
Since \(b=k(z^2+zw+w^2)\), rewrite (1) as a quadratic in \(T\):
\[
       (k+r)T^2+(pk-2rS+l)T+dk-lS+h+\lambda b/k=0.                \tag{3}
\]
Its discriminant is regular at the two nonrational lower infinities: the two roots have the same finite \(t_j\) with difference \(O(1/R)\) and \(k+r=O(R)\). There is no finite pole because \(k\ne0\) on the affine nonzero score. At the rational lower infinity \(k\) has order two, \(S\) pole order one. Using \(b=k(eS^2+fSk+gk^2)\), the leading \(S^2\) terms of the discriminant cancel, leaving a regular value
\[
                             \Delta=l^2-4rh-4rb/e .
\]
For example its only surviving \(S^2\) term before using the cubic relation is \(-4r k S^2\); the \(S\)-linear terms have factors \(k\). Thus the discriminant is this constant on the lower elliptic curve, nonzero and nonconstant in the score \(b\).

On each native component the upper linear value \(R\) is therefore the pullback from the lower score curve of
\[
                 \mathcal R_\pm=-\frac{kS}{k+r}
                           +\frac{-p k-l\pm\sqrt{\Delta}}{2(k+r)}. \tag{4}
\]
Indeed the total raw degree six and the two quadratic roots require degree three of the upper linear map \(R:E_a\to\mathbb P^1\); if \(\ell_A\) had an infinity zero the degree would be two. In particular that zero case is now excluded. Each geometric component fills the entire fibre product of this upper map with its one copy of (4), by its actual degree three over \(E_b\); (4) also has degree three by base change to the upper curve.

These two degree-three covers have disjoint branch values. To see it without a generic-parameter guess, normalize the lower raw coordinates by \(b^{1/3}\), set \(K=k/b^{1/3}, S_0=S/b^{1/3}\), and expand at \(b=\infty\). With \(\epsilon=b^{-1/6}\),
\[
             \mathcal R_\pm/b^{1/3}=-S_0\ \pm\ 
                      \frac{\gamma}{2K}\epsilon+O(\epsilon^2),
                 \qquad \gamma^2=-4r/e\ne0 .
\]
The limiting degree-three map \(-S_0\) has simple poles at all three infinity directions and thus every critical point is affine with \(K\ne0\). Near each such critical point, the derivative zeros persist with multiplicity by the ordinary local Newton expansion; their total multiplicity is six, already the ramification budget of (4), so there are no others. If the limiting ramification index is \(m\ge2\), the critical point moves by \(O(\epsilon^{1/(m-1)})\); the shift in the limiting critical value from this move has order \(>1\) in \(\epsilon\). Therefore each lower critical value has the displayed nonzero first-order term \(\pm\gamma/(2K)\). Every upper branch value, normalized by \(b^{1/3}\), is a constant times \((a/b)^{1/3}=1+O(\epsilon^6)\), with no such term. Disjointness follows. The fibre product of the two degree-three maps is then smooth of genus ten by adjunction or Riemann–Hurwitz on its degree-nine map to \(\mathbb P^1\); this contradicts genus three.

## 4. Parallel lower form: one odd valuation completes the cut

Now \(k_1=k_2\), hence \(S=c k\) with \(c\ne0\), and \(q_1=q_2=q\) by (2), giving \(C_B=q c k\). Put \(U=C_A(x,y)\). From (2) and interpolation (including \(R_2(U_i)=0\) at any exceptional upper direction),
\[
                     R_2=R(U-qR)/c .
\]
For ordinary upper corners \(l_i=(d-t_i^2)/c\) and \(t_i=p_i/2-q\). If \(U\) is not proportional to \(R\) and all three directions have \(R\ne0\), the three \(p_i\) are distinct; \(l_i\) is an affine-linear function of \(p_i\) since \(L_A\) is a linear combination of \(U,R\). It cannot agree with the specified quadratic at three distinct arguments. Thus either \(U\propto R\) or \(R\) vanishes at the rational upper direction.

If \(U\propto R\), (2) similarly gives \(L_A=lR,\ R_2=rR^2\); (1) is a quadratic in \(R\) with coefficients polynomial in \(k\) **and constant in the score**. The two degree-three components force its discriminant in \(\overline{\mathbb Q}[k]\) to be a square over the lower geometric function field; if the upper \(R\) map had degree two total degree six would already be impossible. The lower function field is the quadratic extension by \(\sqrt{(4b-k^3)/(12k)}\) (write the lower raw sum as \(z+w\), changing the fixed scalar 12 to the displayed coefficient under that convention). Consequently either the discriminant itself is a square over \(\overline F(k)\), or its quotient by the lower radicand is. The second is impossible by the three moving simple zeros \(k^3=4b\), absent from any fixed nonzero polynomial in \(k\); the first makes it a square already over \(\overline{\mathbb Q}(k)\), contrary to integral native equation over \(F\). An identically zero discriminant would lower the actual raw degree.

In the remaining case let \(j=x-y,\ M=x+y\), \(R=d_A j\) with \(d_A\ne0\), \(U=pR+\alpha M\) with \(\alpha\ne0\), \(L_A=\alpha_L U+\beta_L R\). Equation (1) is exactly
\[
       kT^2+(T/c)\{U+q(c k-R)\}+dk+L_A+h=0,\qquad T=R+c k.        \tag{5}
\]
It depends on the lower raw variables only through \(k\). The ordinary involution \((z,w)\mapsto(-w,-z)\) therefore fixes the upper pair and \(k\), and negates the lower midpoint. It must exchange the two components: if it stabilized one, the actual degree-three projection to the upper chord would be even. Let \(W\) be its invariant raw curve with field \(F(x,y,k)\). The quadratic constants field \(F_0/F\) of the original two-component generic fibre is exchanged by the involution, so \(W\) is geometrically integral (its relative constants are \(F\)). The same quadratic extension of \(F(W)\) is given by \(F_0\) and by the lower midpoint radical. Thus
\[
                         (4b-k^3)/(12k)
\]
must become a square on the geometric curve \(W\). We show an odd, simple zero instead. The scalar 12 here uses the *full* lower midpoint, since \(4b=k(k^2+3(z+w)^2)\).

At a moving branch value \(k^3=4b\), take \(b\to\infty\), write \(R=-c k+T,\ M=s k,\ d_*=c/d_A\), with \(T\) bounded. Equation (5) divided by \(k\) has a limiting quadratic in \(T\), whose linear coefficient is \(-p+2q+(\alpha/c)s\), and constant coefficient affine in \(s\). Its discriminant as a polynomial in \(s\) has degree two with leading coefficient \((\alpha/c)^2\). At the two ordinary *upper* infinity directions it vanishes at the two distinct \(s\) with \(s^2=-d_*^2/3\), by the double-root condition (2) (these are the ratios \(M/k\) when \(R=-c k+O(1)\) and the upper raw score is fixed). But at the moving branch the actual upper score condition
\[
                        4a=j^3+3j M^2,\qquad a=b+C
\]
instead imposes
\[
                     s^2=-d_*^2/3-1/(3d_*) .
\]
Thus the limiting quadratic has distinct roots. If this \(s\ne0\), the score equation after division by \(k^3\) has nonzero \(s\)-derivative there; Hensel in \(1/k\) gives a simple common point in the upper variables for the fixed branch value of \(k\). If \(s=0\), then \(d_*^3=-1\); over the rational directions in this case \(d_*=-1\) (and the same computation with a cube-root factor gives the other conjugate normalization). Choose a nonzero limiting \(T\)-root and write \(M=k^{1/2}m\). The next upper score equation divided by \(k^2\) has leading term proportional to \(T/d_A+m^2\), so choose its nonzero \(m\)-root. The two limiting equations again have nonsingular Jacobian in \(T,m\), and Hensel in \(k^{-1/2}\) gives a simple common point. In both cases the nonsingular Jacobian means \(k\) is a local parameter on \(W\) at that point; the radicand has order one, contradicting its being a square.

This exhausts \(UR\) and proves the split-native pure affine cubic cut. The [exact regression](https://github.com/Su-long-ai/math/blob/6cc256ac8e675d2f6d3bcaf4a4862074b06d10c0/experiments/check_support_split_affine_native_cubic.py) checks the allowable infinity losses, the literal discriminant rewrite, and both moving-branch jets. The proof is on the physical two-score level and asserts neither an original supplier of low-degree carriers nor an unrestricted eighth-moment bound.
