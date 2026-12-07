# Low-degree whole surfaces constrain actual one-pole head fibres

**Main scalar fifth-power bound OPEN.** This is geometric bookkeeping on one supplied physical \(C\)-surface, not a new supplier of bounded-degree curves. It applies without normality in degree six, and places a thick degree-nine one-pole branch at a **smooth** point of its supplied surface. It does not control the nonnormal conductor in higher degrees.

## 1. Geometry and the exact flex chart

Let \(f(s)=s^3+\kappa s\), \(C\ne0\), and \(X_C:\sum_{i=1}^4 f(x_i)=C\) after fixed affine normalization. Write \(W\) for the projective homogenizer. On the ordinary smooth cubic threefold levels take a geometrically integral \(\mathbb Q\)-surface \(S\sim rH\) (physical degree \(3r\)). It is cut on \(X_C\) by one degree-\(r\) homogeneous form \(Q\), as in the [whole planar-head geometry](https://github.com/Su-long-ai/math/blob/178cf4f67da80bcf0c742208ba4a74c02a006133/notes/support-three-planar-heads-boundary.md). The argument below assumes at least one raw head projection is nonconstant. A true one-pole component means a geometrically rational affine curve in an actual one-head fibre with a unique geometric normalization point at infinity, and with its genuine polynomial chart defined over \(\mathbb Q\).

For fixed \(r\), the existence of such a chart with a prescribed rational image puncture is a bounded-complexity constructible condition in the head value: parametrize a nonconstant polynomial map of degree at most \(3r\), homogenize, and ensure its image has the indicated pole point and even the prescribed degrees if needed. A degree attached to a birational chart can be imposed by exact image degree or away from constructible composition loci. A nondominant image in the true head line has \(O_r(1)\) possible values. If infinitely many genuine physical head fibres have such a chart, there is a dominant incidence for one puncture and power profile. Geometric generic components of \(S\to\mathbb A^1_{\mathrm{head}}\) are conjugate over \(\overline{\mathbb Q}(x)\), so if one has a unique point at a *fixed rational* puncture with this profile, all do. This does not identify an exceptional actual fibre with a generic one. Components not defined over \(\mathbb Q\) cannot supply arbitrarily many actual rational points except on their bounded intersections with conjugates.

For a genuine one-pole rational chart the puncture on the anchored Fermat plane cubic is rational, hence a permutation of \([0:1:-1]\). Write \(u\) for the homogeneous frozen head, \(v\) for the lower pole-degree hidden coordinate, and \(B,D\) for the two highest coordinates. Work at this puncture in the affine projective chart \(B=1\), with \(R=B+D\) and \(w=W\). The ambient local equation is
\[
   u^3+v^3+3R-3R^2+R^3+\kappa w^2(u+v+R)-Cw^3=0.       \tag{1}
\]
In particular \(R=R(u,v,w)\) is analytic/formal and starts at cubic order. At \(u=w=0\), \(R=-v^3/3+O(v^6)\).

In a birational one-pole parametrization let \(d\) be the highest raw degree, \(\ell\) the lower degree, and \(e\) the degree of the raw sum \(U=B_{\rm raw}+D_{\rm raw}\). If \(e>0\), then \(e<d\) by the flex condition and \(2d+e=3\ell\), since \(3U(B_{\rm raw}-D_{\rm raw})^2\) has unique highest order among the high raw pair's terms. Thus at the actual pole
\[
 \operatorname{ord}(w)=\operatorname{ord}(u)=d,\quad
 \operatorname{ord}(v)=b=d-\ell>0,\quad
 \operatorname{ord}(R)=d-e=3b<d.                         \tag{2}
\]
For a generic head \(x=u/w\) a nonzero homogeneous linear form \(L(u,w)\) has precisely order \(d\), and no choice of rational roots is added. Here exact \(U=0\) is a repeated-absolute-root cut.

## 2. The degree-six case, even if nonnormal

Take \(r=2\). For \(e>0\), evaluate the local quadratic \(Q(u,v,w,R)\) with (2). Constant and isolated terms \(v,v^2,R\) must vanish successively. If the linear term \(L(u,w)\) is present, it must balance either \(vR\) (first allowed pure \(v,R\) term, weight \(4b\)) or \(R^2\) (weight \(6b\) if \(vR\) is absent). This gives \(d=4b\) or \(6b\) respectively. The generic head equation \(Q(xw,v,w,R(xw,v,w))=0\) is smooth at \(P\) with nonzero \(w\)-derivative \(L(x,1)\); hence \(v\) is a local parameter of its unique branch, \(b=1\). Thus the only possibilities are \((d,e)=(4,1),(6,3)\).

If \(L(u,w)=0\), the term \(vR\) cannot occur, since its order \(4b\) is below \(d+b\) and all remaining terms. If \(vL_1(u,w)\) occurs, it must balance \(D_0R^2\) with \(D_0\ne0\) and \(d=5b\); the other possible terms have orders \(d+3b\) and \(2d\), both strictly higher than \(d+b\). Now at \(u=w=0\) the local intersection with infinity has order exactly six by (1) and \(D_0\ne0\). No fixed infinity component passes through \(P\): \(Q(xw,v,w)|_{w=0}\) is not zero. Thus the sum of \(w\)-orders of the local branches, with their scheme multiplicities if needed, is six. Every geometric generic component has the same unique fixed pole and its \(w\)-order is \(d=5b\); the sum cannot be six. If \(vL_1(u,w)\) is absent, the remaining weights \(6b<3b+d<2d\) force the \(R^2\) and \(RL_2(u,w)\) coefficients to vanish in order. A homogeneous quadratic in \(u,w\) then splits geometrically, contrary to the genuine degree-six integral surface. This argument does not use normality or assume a general-section branch of a nonnormal surface is regular.

For \(e=0\) with \(U\ne0\), the ordinary \(U\) is algebraic over the head \(x\). Write the remaining low raw variable \(A\) and \(V=B_{\rm raw}-D_{\rm raw}\). At fixed \(x,U\) the remaining equation is an integral cubic (a square equal to a nonzero coefficient times an odd-degree cubic in \(A\)). Genus zero implies a repeated root of that cubic, hence
\[
                  f(x)+2 f(U/2)=C-f(\alpha),\qquad f'(\alpha)=0 .
\]
Since \(S\) is geometrically integral over \(\mathbb Q\), the constant \(f(\alpha)\) here is rational. The leading binary form of the head/ordinary relation is \(4x^3+U^3\), irreducible over \(\mathbb Q\), so the literal polynomial relation has degree three and is irreducible over \(\mathbb Q\). But the degree-two \(Q\) vanishes on the integral \((A,V)\)-plane cubic at each generic \((x,U)\), hence every coefficient polynomial in \(x,U\) of that restriction vanishes on this irreducible cubic. Those coefficients have degree at most two, a contradiction. This rules out constant-sum generic branches without borrowing a sparse weighting bound.

The remaining nonconstant \(d=4,6\) branches are exactly the previously [paid physical nonpure one-pole cases with nonconstant \(U\)](https://github.com/Su-long-ai/math/blob/b13205f05eca9ca50d91cda404541b24d84cc2c0/notes/support-noncube-one-pole-sextic.md) and the [pure fixed-degree one-pole receipt](https://github.com/Su-long-ai/math/blob/14bb0cb9d5996bd2f91268e9f8227e4001718105/notes/original-bounded-rational-curves-on-anchored-three-cubes.md). Their scope is per actual frozen level and actual raw head. The bounded exceptional head values in the constructible classification cost \(Ln\) by the genuine binary score. Nothing here claims a higher-degree rational classification on arbitrary surfaces.

## 3. The thick degree-nine branch and genuine common-boundary shapes

For \(r=3\), a genuinely generic \(d=9,e=6\) one-pole fibre has \(b=1\). Subtract a constant multiple of the ambient cubic in (1) from the degree-three \(Q\) to remove its linear \(R\) term. In the remaining \(Q\), pure \(v,R\) monomials of degree at most three have distinct weights \(0,1,2,3,4,5,6,7,9\), and every term with \(u,w\) has weight at least nine. The pure terms below nine therefore vanish successively. If \(S\) were singular at its pole, the linear \(u,w\) terms would also vanish, forcing the \(R^3\) coefficient to vanish. Then \(Q\) would vanish identically at \(u=w=0\). A generic head specialization would contain a fixed infinity component \(E_x\); removing the factor \(w\) leaves a quadric plane section and hence actual curve degree at most six. This is incompatible with degree nine.

Thus the thick branch on such a surface meets a **smooth** rational flex, with \(Q|_{E_x}\) a nonzero scalar times the cube of the flex tangent line, in the homogeneous projective cubic plane \(E_x\). In particular a **normal** \(S\) cannot have this generic branch, even if it has bad isolated singularities elsewhere. Resolve the actual head projection and take its Stein factor. On the smooth generic rational fibre \(F\), adjunction gives \(K_{\widetilde S}\cdot F=-2\). All exceptional divisors over affine singularities are vertical for the true head, and there is only one puncture, over that smooth point of \(S\), so all contributing discrepancies are nonnegative. Yet \(K_S=(r-2)H\) has intersection \(d=9\) with \(F\), a contradiction. More generally for normal log-canonical \(S\), if a generic head component has genus \(g\), degree \(d\) and \(s\) true branches at infinity, the same identity gives
\[
                  2g-2+s\ \ge\ (r-2)d.
\]
Indeed only exceptional divisors over infinity can meet a generic fibre with negative discrepancy; after resolving to a normal-crossing boundary their intersections are transverse and have distinct points on the generic fibre, and each contributes at least \(-1\). This does not give the inequality on a nonnormal affine conductor.

If three independent heads \(x,y,z\) on the *same* degree-nine surface have this genuine generic thick branch, write \(t\) for the fourth slot on the infinity Fermat surface. Each head has one designated low slot among the other three. On \(E_x\cap E_y\), put \(z/t\) the three negative cube-root ratios. The cube of the flex tangent \((z+t)^3\) vanishes at exactly one of those points and is nonconstant across them; a high pair containing \(y\) makes the restricted cube constant and nonzero. Thus a chosen head nominates another chosen head as low **only reciprocally**. Either all three nominate \(t\), or there is one mutual pair, say \(x,y\), and \(z\) nominates \(t\). Comparing the homogeneous cubics on the three coordinate planes, allowing one ambient Fermat multiple, shows the two possible common boundary forms are respectively
\[
       Q_\infty \equiv a(x+y+z)^3+\gamma xyz
       \quad\text{or}\quad
       Q_\infty \equiv a\{(z+t)^3-3xy(x+y)\}+\gamma xyz .
\]
Here \(a\ne0\); after the plane restrictions only the monomial \(xyz\) can vary. A fourth thick head forces reciprocal matching also with it and removes \(\gamma\), by comparing the \(t=0\) plane. These statements constrain the genuine shared boundary, not the unknown affine \(WQ_2\) or its conductor.

[Exact checks](../experiments/check_support_one_pole_surfaces_low_degree.py) record the local cubic, valuation comparisons and the two three-head forms. The main unresolved inspected branch is a nonnormal degree-nine whole surface with a genuinely affine conductor supporting a generic thick \(d=9,e=6\) one-pole family, Higher degrees, and alternatives that do not supply a one-pole family, are untouched.
