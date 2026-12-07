# Alternate H′ on actual surface slices: finite-pole criterion, a real exceptional family, and the third-recut repair

**Unrestricted scalar eighth moment OPEN.** On a characteristic-zero surface of the real crossed four-root level, reducing at a fresh prime and fixing the *genuine* old first score cuts a curve. An explicit function-field test makes its literal alternate \(H'\) mixed operator \(O_D(p^{3/4})\), useful with just the original \((G,R)\)-fold bound. There are real surfaces on which **both** original two score recuts make the alternate additive identically zero, even with dominant raw-pair and score–ratio projections. All surfaces of the affine score-coupling form \(L=\lambda G+b\), however, are either already paid or admit a third **signed physical** recut with a good pole. This does not classify every concentrated surface, or obtain an excess-sensitive lower.

## 1. The real curves and complete-field criterion

Fix genuine nonzero \(C\) and a native \(p\), \(p>3\); use the same support as the [full raw alternate Gram](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md). Write \(a=G\bmod p\) for the actual first crossed score bin. A curve \(X\) in that complete box is an integral component of the given raw algebraic surface intersected with
\[
                 f(u)-f(v)=a,\qquad f(U)-f(V)=a-C .
\]
For the criterion take \(X\) geometrically integral of bounded degree, and work on its normalization over \(\overline{\mathbb F}_p\); the same argument works in characteristic zero. For any genuine source point \(E=(x,y;X_0,Y_0)\) on this same curve and a target \(F=(u,v;U,V)\) put
\[
 h=u-U,\quad k=v-V,\quad \ell=f(u)-f(U),\qquad
 H'_E(F)=(\ell_E-\ell_F)
       \left[\frac{x-u}{h_E-h_F}+\frac{y-v}{k_E-k_F}-1\right].            \tag{1}
\]
This is the alternate original horizontal word on the same true roots, not a substituted correction. Assume \(h,k\) are nonconstant and the two old chord cubics are smooth genus one (in particular \(a,a-C\ne0\) and neither is a difference of the two critical values of \(f\)). Take \(2a\ne C\). For a degree-\(D\) curve suppose \(p\) is larger than the bounded degree/pole-order quantities below, so all nonconstant maps used with derivatives are separable. Then
\[
   \boxed{\quad
      \ell\notin\overline{\mathbb F}_p(h)
      \ \text{or}\ 
      \ell\notin\overline{\mathbb F}_p(k)
          \quad\Longrightarrow\quad
      \|\ e_p(\xi_1 H'+\xi_0H)\chi(Hks)\ \|_{\ell^2(X(\mathbb F_p))}
                     \ll_D p^{3/4}\quad(\xi_1\ne0).
       \quad}                                                         \tag{2}
\]
A bounded-degree native tame Kummer companion is harmless on its stated rational chart. This is not a claim for arbitrary rational additive companions or arbitrary coupled masks. In particular the second phase may have to be chosen using a new real recut.

Here is first the geometry of a finite simple pole, using \(h\). View the generic fibre at fixed \(h\) as the conjugates of the function field over \(\overline{\mathbb F}_p(h)\). If both \(k,\ell\) are outside this field, there exist two conjugates differing in both \(k\) and \(\ell\): otherwise any two different \(k\)-groups have the same \(\ell\) between them, which makes all \(\ell\)'s the same. Transitivity gives such an \(F\) for the generic source \(E\). At \(h_F=h_E\) the first denominator in (1) has simple zero (generic unramified fibre), with \(\ell_E-\ell_F\ne0\) and \(x-u\ne0\), since \(u=x\) at a fixed \(h\) implies \(U=X_0\) and equal \(\ell\). The other denominator is live. Thus \(H'_E\) has a simple pole.

The case \(k=R(h)\) in the rational subfield, with \(R\) nonconstant, is treated below. Unless it is one of the explicitly excluded cases, there is again a simple pole on the generic \(h\)-fibre. The choices of good branches can be made on a component of the fibre correspondence \(X\times_h X\); it is finite over the source normalization. The bad first source points occur only in the images of finitely many zeros, poles, branch values and boundary points of these bounded-degree correspondences, of size \(O(D^{O(1)})\). This proves the same claim for all other true residue sources, with geometric \(F\) sufficient. For a fixed source \(E\) and chosen pole point \(F\), only \(O_D(1)\) comparison sources \(E'\) can have \(h_{E'}=h_F\) or \(k_{E'}=k_F\); these are fibres of nonconstant maps. All other comparisons retain the relative simple pole. The normalized curve trace argument of the companion theorem applies: a simple Artin–Schreier pole cannot be canceled by any tame Kummer factor. Thus good Gram entries are \(O_D(\sqrt p)\) and only boundedly many per source are trivially \(O_D(p)\); the exceptional first-source rows as an operator are \(O_D(\sqrt p)\) by Hilbert–Schmidt. The curve has \(O_D(p)\) states. Schur gives (2). If several geometric components occur, one can **co-bin by a canonically selected component on both original shores** before applying this self-component argument; the loss is the number of components. It is not valid to claim the same pole pairing automatically between unequal components.

## 2. Complete cancellation analysis when \(k=R(h)\)

Let \(\lambda=R'(h)\) (nonzero generically). Along the generic \(h\)-fibre both denominators vanish, and the leading coefficient of (1), up to a common nonzero factor and sign, is
\[
          (\ell_E-\ell_F)\big[\lambda(x-u)+(y-v)\big].
\]
If \(\ell\notin\overline{\mathbb F}_p(h)\) and every such pole cancels, transitivity on conjugates gives \(v+\lambda u=q(h)\) in the rational base: different \(\ell\)-groups must agree in the second factor and hence all its conjugates coincide. Use \(K=\overline{\mathbb F}_p(h)\), with \(u\notin K\) because \(\ell=h(3u^2-3hu+h^2+\kappa)\). Both equations
\[
             f(u)-f(q-\lambda u)=a,\qquad
             f(u-h)-f(q-\lambda u-R)=a-C
\tag{3}
\]
are cubic or lower in \(u\) over \(K\); neither is identically the score equation when its degree drops (a zero intercept in the linear/cubic scaling case would force \(u\) rational or the corresponding score zero). The difference of their two polynomial left sides has quadratic and linear coefficients
\[
               3(h-R\lambda^2),\qquad
               -3h^2+6Rq\lambda-3R^2\lambda .
\tag{4}
\]

* **Degree three for \(u/K\).** Then the score-adjusted polynomial difference is identically zero. In particular \(R(R')^2=h\). A finite pole of \(R\) would give a pole on the left (degrees below \(p\)), so \(R\) is polynomial; comparing degrees gives \(R=\zeta h,\ \zeta^3=1\). The linear coefficient in (4) forces \(q=\zeta h\). This means \(v=-\zeta U,\ V=-\zeta u\), and the original exact score difference would be \(C=\kappa(1-\zeta)h\), impossible with \(h\) nonconstant and \(C\ne0\).
* **Degree two, both score polynomials cubic.** The common irreducible quadratic factor leaves one rational third root \(u_0(h)\) of the first and one \(u_1(h)\) of the second. The associated rational pairs on the two smooth old chord cubics must be constant by Lüroth: \(u_0,v_0\) for the first, \(U_1=u_1-h,V_1=q-\lambda u_1-R\) for the second. Therefore \(u_1-u_0=h+c\), \(q=v_0+\lambda u_0\) and \(R+\lambda(h+c)=d\) with constants \(c,d\). Thus \(((h+c)R)'=d\), giving \(R\) bounded at infinity (degree below \(p\) eliminates a hidden \(p\)-power). The difference of the two cubic root sums is the exact identity \(3(h-R\lambda^2)=(h+c)(1+\lambda^3)\), impossible at infinity, with leading \(3h\) versus \(h\).
* **Degree two, cubic coefficients vanish.** Now \(\lambda^3=-1\), so \(\lambda=-\zeta,\ R=-\zeta h+d,\ \zeta^3=1\). In (3) the first \(v=\zeta u+q\); for the second \(V=\zeta U+q'\) with \(q'=q-d+2\zeta h\). Neither \(q\) nor \(q'\) is identically zero because then \(u\) would be rational or one score zero. Equality of the two quadratic \(u\)-root sums gives \(K_0(1/q-1/q')=d/\zeta\), \(K_0=\kappa(1-\zeta)/(3\zeta^2)\). If \(K_0,d\ne0\), this quadratic for \(q\) has nonsquare discriminant \(J(J+4\zeta K_0/d)\), \(J=2\zeta h-d\). If \(K_0\ne0,d=0\), it requires \(q'=q\), impossible. If \(K_0=0\), then \(d=0\) and either \(\kappa=0\) or \(\zeta=1\). Use common midpoint \(2\zeta u+q=2\zeta U+q'\) in the two cubic difference scores. This gives
\[
  (q+\zeta h)q(q+2\zeta h)=\frac{Cq}{\zeta h}+2a .
\]
There is no finite pole of \(q\), even at \(h=0\) where order \(3m\) on the left beats \(m+1\) on the right. Hence \(q\) is polynomial; degree comparison gives degree at most one, and the right side at zero forces \(q(0)=0\). Now \(q=\mu h\); comparing the cubic term and excluding \(q=0,q'=0\) forces \(\mu=-\zeta\), and the constant equation would be \(2a=C\).

These exhaust (3). The \(k\)-version follows exchanging the sides. Thus in the stated good smooth native slice the only unhandled finite-pole cases are a constant denominator coordinate (dead within that component), or \(\ell\) in both gap subfields. These are actual obstructions to this finite-pole proof, not assertions they exhaust every possible Fourier obstruction. One useful identity, on units, is
\[
  K(X)=\overline{\mathbb F}_p(h,k,\ell),\qquad
  W_h=\frac{\ell/h+2h^2+2\kappa}{3},\quad
  W_k=\frac{(\ell-C)/k+2k^2+2\kappa}{3}.
\]
Indeed \((u+U)W_h\) and \((v+V)W_k\) have known squares over the displayed field and difference \(2a-C\ne0\), hence are determined individually by the difference of their squares. This uses \(W_h W_k\ne0\), a genuine unary score-sum unit gate. In this open, if \(\ell\) is in both subfields and one gap is rational in the other, the whole curve is rational, impossible in the product of smooth genus-one chord curves.

### A different usable pole at infinity

Suppose both old chord projections of the curve are nonconstant. If at some place at infinity one old target chord grows strictly faster than the other (including when the other stays finite), then the relative phase again has a genuine wild pole except for \(O_D(1)\) partners per source. For example if \(u,v\) dominate with pole order \(m\) and \(v/u\to\omega,\ \omega^3=1\), expand (1); its relative leading term on \(u^2\) is
\[
              (X_0-X'_0)+(Y_0-Y'_0)/\omega                         \tag{5}
\]
up to sign (all target lower-order contributions are common or subleading). Vanishing cuts a fixed line in the other source chord cubic; since the source projects nonconstantly to that cubic, only boundedly many partners lie there. For \(p>2m\), the pole order \(2m\) suffices for the same Gram. When both chord orders are equal and \(U/u\to\rho\) with \(\rho^3\ne1\), \(v/u\to\omega,\ V/U\to\eta\), the analogous leading linear form on the source differences \((r,s,R,S)=(x-x',y-y',X_0-X_0',Y_0-Y_0')\) is, up to the nonzero common factor \(\rho^3-1\),
\[
       \frac{\rho r-R}{(\rho-1)^2}
              +\frac{\eta\rho\,s-\omega S}{(\eta\rho-\omega)^2}.
\]
This works if that linear functional is not constant on the source curve. No claim is made for all balanced places where the order-two coefficient vanishes, or where \(\rho^3=1\) calls for a different jet.

## 3. Actual affine-score surface obstruction and a third-recut repair

Write \(a=f(u)-f(v)\) and \(\ell=f(u)-f(U)\) for the two true score recuts of the original bundle, no longer fixing \(a\) while varying the characteristic-zero surface. On the exact affine-score family
\[
                   \ell=\lambda_0 a+b
\tag{6}
\]
both old score slices can make (1) identically zero (the alternate score is already constant on each old score slice). This is a genuine geometric problem, not merely a degenerate projection to a curve. For example, in the pure case \(C=199,\lambda_0=2,b=215\) the real row \((2,5;3,7)\) belongs to the surface
\[
                U^3=2v^3-u^3-215,\qquad V^3=3v^3-2u^3-16 .
\]
It is geometrically integral by the independence of the two Kummer radicals over \(\overline{\mathbb Q}(u,v)\): their zero divisors are distinct smooth affine Fermat-type cubics. All six raw two-coordinate projections are dominant, since their cubes (or first coordinates' cubes) are pairwise independent affine linear functions of \(u^3,v^3\). The old \((a,R_{\rm old})\) and swapped \((\ell,R_{\rm swapped})\) projections are also dominant: at generic fixed \(a\), the four cube roots have four distinct branch values in the parameter \(u^3\); varying either of the corresponding radicals by its individual order-three automorphism shows either physical ratio is nonconstant. Thus one cannot assert generic nonzero alternate \(H'\) on arbitrary concentrated \(S_C\) merely from dominant old score–ratio coordinates. This fixture is not an excess example.

For any \(\lambda_0\notin\{-1,0,1\}\), use instead the **third signed physical recut** \((u,-V;\,v,-U)\), with first score \(s=f(u)+f(V)\) and second \(s-C\). The signs here denote the same actual physical roots with signs in the cubic identity, not extra raw witnesses. Its alternate score is \(a=f(u)-f(v)\) and its alternate two horizontal gaps are \(h=u-v,\ k=U-V\). At fixed \(s\), the four \(f\)-values on (6) are affine linear in \(a\), with numerators
\[
 \begin{array}{ll}
 2 f(u)=(1+\lambda_0)a+D_s, & 2 f(v)=(\lambda_0-1)a+D_s,\\
 2 f(U)=(1-\lambda_0)a+D_s-2b, &
 2 f(V)=-(1+\lambda_0)a+D_s-2b+2C,\qquad D_s=s+b-C .
 \end{array}                                                       \tag{7}
\]
The slopes are all nonzero and distinct. The finite branch values in the \(a\)-line of these four cubic covers are disjoint outside \(O(1)\) values of \(s\): each location is affine in \(s\) with a slope that depends injectively on its displayed slope in \(a\). The fixed critical values of \(f\) are used (one finite branch in the pure case). Hence the four cubic fields are independent over the algebraic \(a\)-line. For clarity take their Galois closures: all are tame at \(p>3\); the intersection of one closure with the compositum of the rest would be unramified away from infinity, hence trivial by tame Riemann–Hurwitz. This gives full geometric irreducibility and bounded complexity of the fresh fixed-\(s\) target curve. It applies to fixed nonpure \(\kappa\) as well as to pure cubes.

The \(u,v\) plane cubic from (7) is geometrically integral. Its \(h=u-v\) projection has degree three: substitute \(v=u-h\), and the coefficient of \(u^3\) in the resulting difference is a nonzero constant (the difference of the two displayed slopes). If \(a=f(u)-f(v)\) were rational in \(h\), it would give a quadratic for \(u\) over \(h\), contradiction. Also \(k=U-V\) is not rational in \(h\), since there is a geometric conjugate changing \(U\) while fixing \(a,u,v,V\). Hence the elementary good finite-pole criterion of Section 1 applies to the **third** recut. Its old gap ratio \((v+U)/(u+V)\) is nonconstant, again by changing a single radical/cover, so the third \((s,R)\) map is dominant. Here \(\lambda_0,b\) can be taken of polynomial height if two different actual \(a\)'s are attained; the one-exact-score alternative is already paid. The finitely many bad \(s\) are cut by a bounded-degree polynomial of polynomial height (include \(s(s-C)\)); true exact zeros are paid \(Ln\) per \(C\) by binary scores, and nonzero integers fail only at a negligible fraction of a fresh prime bank. The exceptional \(\lambda_0=0\) fixes the exact score \(\ell\), \(\lambda_0=1\) fixes the true score \(f(v)-f(U)=b\), and \(\lambda_0=-1\) fixes the true score \(f(u)-f(V)=b-C\); each costs \(Ln\) rows per \(C\), including a possible zero on the *complementary* chord. An identical score of two actually distinct roots on the primary fixed chord is a bounded cofactor fibre for the fixed cubic, or exact alias on the injective tail.

**Original mass on a good exact surface.** On a selected exact raw surface with dominant chosen \((G,R)\) (use third \((s,R)\) in (6)), the [cold sample-fit method](https://github.com/Su-long-ai/math/blob/685f24df62cea7e4706b11115a03e0e37d50b18e/notes/original-fixed-growing-native-crt-mixed-port.md) gives the original-coordinate joint cap at a fresh \(p_1\), provided the selected true mass is thick. In fact the sample-fit polynomial exact zero preimage now cuts a **raw curve on the exact surface**, of degree \(O(D_{\rm surf}D_{\rm fit})\); summing each component over a nonconstant actual raw coordinate costs \(O(n D_{\rm surf}D_{\rm fit})\), regardless of genus. This is small when \(p_1,D_{\rm surf}\) satisfy the original excess budget with slack. The absolute cold cap remains \(B_0m_C/p_1^2\). After authentic symmetric co-binning in \(G\) and, if needed, geometric component, one retains the genuine original positive square at its same new native axis; any bounded-degree chart bad set is paid under that cap if \(p_1\gg D_{\rm surf}^{O(1)}\). The actual \(O_D(p_1^{3/4})\) curve norm then gives an upper of order \(D^{O(1)}B_0 T p_1^{-5/4}\) on these good components. In the affine-score repair the degree is bounded absolutely, and the curve is integral at a good score. The third recut uses a new true \(p_1\mid t_{\rm third}\) on the same roots; it does **not** preserve any old named \(p_0\mid t_{\rm old}\). This is not an argument that every observed surface meets (2) in one of the three recuts, nor an excess-sensitive signed lower even on a repaired one.

[Exact regression](https://github.com/Su-long-ai/math/blob/561d0c74050bd683f06219520f7dca7a6d8665f6/experiments/native-alternate-surface-pole-criterion-check.js): 19,683 score-cubic coefficient tests, 39,366 quadratic slope/root-sum checks, 7,605 actual third-score coefficient checks, and 212,504 physical pure-cubic affine-score tests. The affine-class field criterion was independently checked. This computation is not a substitute for the simple-pole and genus arguments.
