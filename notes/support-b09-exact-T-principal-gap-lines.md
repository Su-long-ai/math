# Actual exact-T principal cones: arbitrary native affine raw-gap lines cost the root-scale budget

At the original root-scale prime, keep the two complete actual chord transitions, the exact common nonzero integer increment \(T\), and the literal B09 principal holonomy. For each actual first transition, one may prescribe an arbitrary affine line in the two **target raw-gap residues**, dependent on the entire first transition, and intersect with its prescribed nonzero native principal value. This costs \(O(Lp)\) possible physical targets at \(p\asymp n\), \(L=M^{o(1)}\). In particular it pays both actual native gap-proportionality seams in the principal graph. This is a constrained sector of the exact-\(T\) problem; it is not a root-scale bound on the unrestricted exact-\(T\) character tensor.

## 1. Physical setup and midpoint formula

Use the literal orientation of [the three-reference principal graph](https://github.com/Su-long-ai/math/blob/main/notes/b09-three-reference-principal-incidence.md). Write
\[
 E=(a,b),\quad a=(x,y),\ b=(u,v),\qquad 
 F=(c,e),\quad c=(z,w),\ e=(Z,W),
\]
with \(G(b)-G(a)=G(e)-G(c)=T\ne0\) **as integers**. Its reduction \(T\bmod p\) is allowed to vanish. The input alphabet on the fixed original bank is signed raw and signed score injective, with the original four-private-root restrictions and actual static masks; discarded masks are not replaced by arbitrary new weights. With \(P=X^3+\kappa X,\ G(x,y)=P(x)-P(y),\ Q(X,Y)=X^2+XY+Y^2+\kappa\), let \(\varphi=UN/B\) with its original live port factors. The prescribed actual principal value is
\[
                    H(E,F)=\frac{\varphi(a,b)\varphi(c,e)}
                                         {\varphi(a,c)\varphi(b,e)}=H_* \ne0.      \tag{1}
\]
In this note \(H_*\) may vary with the entire fixed source and is simply prescribed before reading the opposing full transition. Transposing both legs on both rows preserves (1) by the actual antisymmetry of \(\varphi\), and replaces \(T\) by \(-T\).

For any two chords of gaps \(r,s\) and midpoints \(t,m\), the literal denominator has the exact expression
\[
 B_{r,s}(t,m)=(2s+r)t^2-(s+2r)m^2+2(s-r)tm
                  +\tfrac14(s^3-r^3)+\kappa(s-r).                          \tag{2}
\]
This is just expansion of \(B=(Z-z)Q(W,w)-(W-w)Q(Z,z)\); no gauge has been changed. For the two opposing chords \(c,e\) their native carry is the surface
\[
                    3s m^2-3r t^2=T-(s^3-r^3)/4-\kappa(s-r).               \tag{3}
\]
A root twice omitted by a simple finite unary condition costs \(O(Ln)\) original source vertices: fix that actual raw residue (one physical lift), choose the other true endpoint, then the assigned complementary nonzero binary score has divisor-many lifts. Throughout screen the finitely many source heads with \(x=0\), \(P'(x)=0\), or \(-3x^2-4\kappa=0\), as well as the further finite list in §3. The screen on both legs permits a real transpose. All paid source vertices altogether cost \(O(LnN)\) graph edges; for a bounded-increment word use its existing \(L\)-bounded chain lift.

To disprove identically constant nonzero (1) on a component we use \(z=\alpha\), one of the three distinct geometric roots of \(P(\alpha)=P(x)\). On this divisor the actual first horizontal head factor of \(\varphi(a,c)\) vanishes. Its denominator is generically nonzero in \(r\): if \(\alpha=x\) it is \(-(x-r-y)P'(x)\); if \(\alpha\ne x\) it is \((\alpha-x)Q(\alpha-r,y)\) because \(Q(\alpha,x)=0\). Its actual determinant is \(jQ(\alpha,\alpha-r)-rQ(x,y)\), \(j=x-y\ne0\), with nonzero \(r^2\) coefficient. It will suffice to find a lifted branch at \(z=\alpha\) where the other two moving \(\varphi\)'s are generically finite and nonzero. Here a formal germ showing that the numerator and denominator are not identically zero implies the existence of finite geometric points where they are both units; we are not requiring any such boundary point to be a real member of the private input.

## 2. Nonproportional affine lines and more general finite transverse axis contacts

For \(s=\lambda r+\mu,\ \lambda\mu\ne0\), put \(r_0=-\mu/\lambda\ne0\), so the line meets \(s=0,r=r_0\). Over \(k(r,t)\), \(k=\overline{\mathbf F}_p\), the right hand side for \(m^2\) in (3) has a simple pole at \(r_0\) because its leading numerator has nonzero \(t^2\) coefficient \(3r_0\). Thus the surface is geometrically integral on its open gap chart. Choose a genuine boundary-test value \(\alpha\) among the three roots of \(P(\alpha)=P(x)\) such that
\[
                   P(\alpha)-P(\alpha-r_0)+T\ne0 .
\]
If \(x\) itself does not work, the other two cannot both fail: for \(\alpha\ne x\) the difference of the two shifted cubic values is
\[
 P(\alpha-r_0)-P(x-r_0)
            =3r_0(\alpha-x)(r_0-\alpha-x),
\]
which can vanish for at most one such root. Along \(z=\alpha,r\to r_0\), equation (3) gives \(m\) a pole, while \(t=\alpha-r/2\) remains finite. In \(\varphi(c,e)\) the head factor grows as \(m^3\), its determinant as \(3r_0m^2\) and by (2) the denominator as \(-2r_0m^2\). For \(\varphi(b,e)\) the same statements hold with the nonzero fixed gap of \(b\) in place of \(r_0\). Thus all factors are generically finite/nonzero on this specialization where \(\varphi(a,c)=0\), and (1) cannot be identically \(H_*\).

The same proof applies to any supplied geometrically irreducible bounded-degree gap curve \(\Gamma(r,s)=0\) with a finite geometric branch at \(s=0,r=r_0\ne0\) (or after the real transpose, at \(r=0,s\ne0\)). No transversality or simple contact is required. View (3) over the function field \(k(\Gamma)(t)\). The only way its quadratic for \(m\) splits is if its constant term as a rational polynomial in \(t\) is zero and \(r/s\) is square; then the two components are exactly \(m=\pm\sqrt{r/s}\,t\). At the same chosen \(\alpha\), \((P(\alpha)-P(\alpha-r_0)+T)\ne0\) ensures \(m\) has a pole on **each** lifted branch, including both split components. Every component of the double cover dominates \(\Gamma\times\mathbf A^1_t\) on the \(rs\ne0\) chart. Thus the nonconstant principal conclusion holds component by component. The stated curve extension does not cover curves whose axis contacts are all simultaneous, or assert any such curve can be found on the original stock.

## 3. All proportional lines \(s=\lambda r\)

Suppose first \(T\ne0\bmod p\). The surface \(\lambda m^2-t^2=T/(3r)-(\lambda^3-1)r^2/12-\kappa(\lambda-1)/3\) is geometrically integral on \(r\ne0\): over \(k(r)\) its degree-two polynomial in \(t\) has two simple roots; the constant term is nonzero by its pole. On \(z=x,r\to0\) it gives \(m^2\sim T/(3\lambda r)\). Then \(N(c,e)\to T/\lambda\), both relevant \(U\)'s grow as \(m^3\), \(N(b,e)\sim3k m^2\) and \(B(b,e)\sim-2k m^2\) for the fixed nonzero gap \(k\) of \(b\). In (2), \(B(c,e)\to-(\lambda+2)T/(3\lambda)\). For \(\lambda=-2\) that term is identically absent and the leading next term is \(-6x r m\), nonzero since \(x\ne0\) and of strictly greater size than the \(O(r)\) terms. Thus the same head test works for every nonzero \(\lambda\).

Now \(T=0\bmod p\). When \(\lambda=\pm1\), \(N(c,e)=r Q(Z,W)-s Q(z,w)=(1/\lambda-\lambda)r Q(z,w)\) is identically zero, so no live target is present. The surface can otherwise split only when \(\lambda^3=1\) and \(\kappa=0\). In that case \(m=\pm\lambda t\), and the actual two target chords are related by multiplication of both roots by \(\lambda\), or its signed reversal. This repeats one of the target **signed native cubic scores** and is not live on our globally injective physical support. In all other cases the surface is geometrically integral by the same degree-two square test.

For the integral case, specialize \(z=x\) and take \(r\to\infty\). Write \(Z\sim A r,\ W\sim B r\) in leading coordinates, where \(A-B=\lambda\), \(A^3-B^3=1\). Also \(N(c,e)=(1/\lambda-\lambda)rQ(x,x-r)\) is not zero, and \(N(b,e)\sim k r^2/\lambda\). If \(\lambda^3\ne1\), then both \(A,B\) are nonzero and the leading \(B(b,e)\) coefficient is \(-\lambda AB\). The leading coefficient of \(B(c,e)\) is
\[
             A[B^2-B+1-A(B+1)]
               =A[1-\lambda-(2+\lambda)B].
\]
At least one of the two leading branches has it nonzero unless the branches coincide. Indeed the linear bracket cannot vanish at two different \(B\)'s: \(\lambda=-2\) gives nonzero constant \(3\). In the double leading case \(\lambda^3=4\) one has \(A=\lambda/2,\ B=-\lambda/2\), and the bracket \(1+\lambda^2/2\) cannot be zero in characteristic greater than three (the two equations would imply \(\lambda=-2,\lambda^2=-2\)). Thus both moving head factors and each needed cofactor are nonzero on the chosen lifted branch.

The remaining case \(\lambda^3=1,\lambda\ne1,\kappa\ne0\) has a branch \(Z\sim\lambda r,\ W=o(r)\). Matching the actual third- then second-degree score coefficients gives
\[
        W=w_0+c_0/r+O(r^{-2}),\qquad
        w_0=-\lambda x,\quad c_0=\frac{\kappa(1-\lambda)}{3\lambda^2}\ne0 .
\]
The preceding leading coefficient of \(B(c,e)\) is now \(\lambda(1-\lambda)\ne0\). For \(B(b,e)\) the \(r^2\) coefficient is \(-\lambda^2(w_0-v)\), where \(v\) is the fixed tail of \(b\), and so is nonzero unless \(w_0=v\). In that one case the \(r\) coefficient is
\[
        \lambda P'(v)-\lambda^2 c_0=3x^2+\kappa(4\lambda-1)/3 .
\]
Screen its at most two roots of \(x\) for each of the at most two possible \(\lambda\ne1\); this is the globally finite additional unary list from §1. The remaining two \(\varphi\)'s are generically finite and nonzero on the chosen branch. The specialization with \(\varphi(a,c)=0\) then again disproves a constant principal value.

## 4. Counts on original weighted principal graph

Horizontal or vertical gap lines already have \(O(Ln)\) physical targets: choose a true head on the chord with fixed native gap; its mate is read by raw injection, and the unchanged exact \(T\) fixes the opposite score at divisor cost. For all other affine lines (or any geometrically integral supplied curve from §2) equations (1),(3) after clearing denominators cut a bounded-degree dimension-at-most-one variety on the live chart. The geometric nonconstancy on every relevant component above is exactly what is needed for this dimension statement; no assumption about the finite-field distribution of actual roots was used in it. The elementary finite-field point bound for a bounded-degree curve gives \(O_D(p)\) native tuples, and the fixed physical raw injection reads their actual roots (bounded order choices; \(L\) for the prescribed original word lift). Thus for a menu of at most \(J\) such native gap lines per actual source transition,
\[
       e_{\mathrm{menu}} \ll L(n+pJ)N
\]
including unary cleanup, and the corresponding two-side product weighted mass is \(O(L(n+pJ)b_* S)\) for original maximum weight \(b_*\) and vertex mass \(S\) per side. Every line may change with the actual source and original prime. In particular take \(J=2\) and the two lines \(s/r=\pm k/j\) from the actual first-row gaps \(j,k\): these potential proportionality seams are paid at \(O(LnN)\) at the old root-scale prime. This is not obtained by assuming native equal ratios imply exact equal ratios.

The rest of the unrestricted character tensor in [its original exact-\(T\) typing](https://github.com/Su-long-ai/math/blob/1a72243078c90083df15dbf317f51f11c274ebea/notes/incidence-principal-b09-spectral-tensor-reduction.md) is untouched. In particular it does not follow that all physical \(F\) of a principal value lie in a short menu of gap lines. Likewise the [two literal moment secants](support-true-moment-secants-joint-operator.md) are not either of the two port cross-factors here. The unrestricted scalar eighth remains open.

[Regression](../experiments/check_support_b09_exact_T_principal_gap_lines.js) checks the full midpoint denominator, the secondary cubic-head shifts, the leading and exceptional branch coefficients, and two eight-root physical original fixtures. The second fixture has \(\kappa=2,T=2553,p=37\) with \(p\mid T\), literal all-four-port liveliness, and the target gap ratio \(10\) of order three in \(\mathbf F_{37}^\times\), as well as a nonproportional gap-line chart on the very same physical records.
