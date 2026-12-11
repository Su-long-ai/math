# A common exact binary score shift is not a free native digit: degree-one and pure degree-two barriers

The [full rational native chart](support-full-rational-native-cubic-fibre-chart.md) lets real original vertices prescribe several next ordinary-prime digits under their exact original cubic gaps. It does not let one write a common *exact rational score increment* as a free new rational parameter across many columns. This note gives a precise restriction on that possible way to engineer non-generic exact aliases. It concerns actual integer score labels and rational functions, not the already-paid generic choice or impossibility of an isolated exact rational increment.

Fix \(f(X)=X^3+\kappa X\), \(\kappa\in\mathbb Z\), in the integral depressed chart. Let \(u\) be an actual nonzero binary score from physical original roots. Asking to realize a common increment \(\Phi(t)\) across many such labels by rational charts in a **single shared increment parameter** \(t\) requires, for every participating \(u\), finite rational functions \(x_u(t),y_u(t)\in\mathbb Q(t)\) satisfying
\[
                f(x_u(t))+f(y_u(t))=\Phi(t)+u .                       \tag{1}
\]
Additional independent rational auxiliary parameters do not evade a necessary condition below: specialize them generically in \(\mathbb Q\) to keep all finitely many denominators nonzero as rational functions of \(t\). We need not impose that the charts pass through their supplied original roots for the obstructions, so the result also covers the more restrictive requested situation.

**Results.**

* If \(\Phi\) has degree one as a map of projective lines, (1) is impossible even for a single label, for both pure and nonpure fixed cubics.
* For a pure cubic and a degree-two \(\Phi\) unramified at the preimages of infinity, only \(O(1)\) distinct rational labels \(u\) can satisfy (1), uniformly in all coefficients and heights.
* For a pure cubic and a degree-two \(\Phi\) ramified over infinity, labels satisfying (1) belong to at most two fixed shifted rational sexta-power sets. For polynomial-height coefficients and actual integer labels \(|u|\ll M^3\) this admits at most \(L(1+M^{1/2})\) distinct labels, \(L=M^{o(1)}\). Thus at critical \(M\asymp n^2\) no common exact increment of degree at most two can simultaneously serve the \(n^{1+\delta}/L\) distinct true binary levels in a polynomially thick star. This does not give the same quadratic assertion for nonpure cubics.

## 1. No universally free affine binary level, pure or nonpure

If \(\deg\Phi=1\), replace \(t\) by the free target \(L=\Phi(t)+u\) in (1). For \(\kappa=0\), make the base change \(L=w^3\). A rational function pair \((x(w^3)/w,y(w^3)/w)\) would define a morphism from the projective \(w\)-line to the fixed smooth Fermat elliptic curve \(X^3+Y^3=1\); it must be constant. Replacing \(w\) by \(\zeta_3w\) while the original functions \(x(w^3),y(w^3)\) stay unchanged excludes any finite constants. This does not exclude a *quadratic* base change: one may keep \(x+y\) equal to a fixed nonzero constant and prescribe \(x-y=t\) to obtain a genuine quadratic binary level.

For \(\kappa\ne0\), write \(s=x+y,\ d=x-y\), so \(4L=s^3+3sd^2+4\kappa s\). A generic finite solution has \(s\ne0\). The transformation
\[
 z=12L/s,\quad Y=36Ld/s,\quad X=z-4\kappa
\]
gives the elliptic curve over \(\mathbb Q(L)\)
\[
         Y^2=X^3+a X+b,\qquad
         a=-48\kappa^2,\quad b=-128\kappa^3-432L^2 .                  \tag{2}
\]
The affine binary fibre and this Weierstrass curve have the same function field, so the elliptic surface is rational (its original total affine domain has \(L=f(x)+f(y)\)). In the displayed finite minimal model, \(\Delta\) is a fixed nonzero constant times \(L^2(27L^2+16\kappa^3)\), while \(a\ne0\). Hence the geometric finite fibres are \(I_2\) at zero and two \(I_1\)'s at the distinct nonzero critical levels. At infinity put \(\lambda=1/L\), with \(X_\infty=\lambda^2 X,\ Y_\infty=\lambda^3Y\). The new \(a\) has valuation four, the new \(b\) valuation four, and \(\Delta\) valuation eight; the equation is minimal, and this is \(IV^*\). These are the characteristic-zero entries of [Schütt–Shioda, Table 1 and §§4.4–4.5](https://arxiv.org/pdf/0907.0298#page=13). In particular the Euler sum is 12, giving Picard number 10 on the rational surface. Their [Shioda–Tate formula, Corollary 6.13](https://arxiv.org/pdf/0907.0298#page=29) gives geometric Mordell–Weil rank \(10-2-1-6=1\). The additive \(IV^*\) component group has order three; [Lemma 7.8](https://arxiv.org/pdf/0907.0298#page=35) bounds the characteristic-zero torsion by this group.

Over \(\mathbb Q(\sqrt{-3})(L)\) there is an explicit section of (2), obtained from
\[
 s=-\kappa^2/L,\qquad
 d=\frac{2\sqrt{-3}}{3\kappa}L-\frac{\kappa^2}{\sqrt{-3}L}.
\]
Substituting gives \(4L=s^3+3sd^2+4\kappa s\): the \(L^{-1}\) and \(L^{-3}\) coefficients cancel separately. This section has \(X=-12L^2/\kappa^2-4\kappa\), so \(3X^4\) has the unique top degree eight in the 3-division polynomial \(3X^4+6aX^2+12bX-a^2\); it is not 3-torsion, and hence is nontorsion. Conjugation of \(\sqrt{-3}\) negates \(Y\) and fixes \(X\). It therefore acts as minus one on the rank-one free group tensored with \(\mathbb Q\), so the free rank over \(\mathbb Q(L)\) is zero. There is no remaining nontrivial rational torsion: a rational 3-division root \(X\) must be in \(\mathbb Q[L]\) by the monic polynomial after dividing by 3. For positive degree \(m\), again \(4m\) exceeds all the other degrees (\(m+2,2m,0\)). For constant \(X\), the \(L^2\) coefficient forces \(X=0\), then \(-a^2\ne0\). The sole \(\mathbb Q(L)\)-point of (2) is its point at infinity, which is not a finite raw binary pair of (1).

## 2. Pure quadratic increment with two finite branch values: only boundedly many labels

Use the quadratic extension \(\mathbb Q(t)/\mathbb Q(L)\), \(L=\Phi(t)\), with distinct finite branch values \(b_1,b_2\). It is obtained by adjoining a square root of the squarefree quadratic \(P(L)\) whose roots are \(b_1,b_2\), with an appropriate rational constant leading factor. The two labels \(u=-b_j\) can be ignored. For each other label, on adjoining \(w^3=L+u\), the resulting smooth curve is a genus-two double cover of the \(w\)-line, with equation
\[
                  v^2=P(w^3-u).
\]
Indeed the six roots are distinct, since \(u+b_1,u+b_2\) are nonzero and different. A solution of (1) would give a nonconstant rational morphism from this curve to the fixed Fermat elliptic curve \(E_0\), via \((x_u(t)/w,y_u(t)/w)\). It cannot be constant: \(L+u\) is not a cube in \(\overline{\mathbb Q}(t)\) because its map degree is two, so the order-three deck substitution \(w\mapsto\zeta_3w\) fixes \(t\) and would forbid any finite constants as in §1.

Over \(\mathbb C\), rescale the genus-two curve to
\[
           y^2=x^6+A x^3+1,\qquad
           A=-\frac{2u+b_1+b_2}{\sqrt{(u+b_1)(u+b_2)}} .
\]
For rational \(u\), the parameter \(A\) has degree at most two over \(\mathbb Q\), since both symmetric branch quantities are rational. The two elliptic quotients are
\[
        E_\pm:\ v^2=(z\pm2)(z^3-3z+A).
\]
Indeed the involution \((x,y)\mapsto(1/x,y/x^3)\) and its product with the hyperelliptic involution preserve the separate quotients with \(z=x+1/x\) and \(v=y(x\pm1)/x^2\). Their differential subspaces are the complementary eigenlines, so the genus-two Jacobian is isogenous to \(E_+\times E_-\). The nonconstant map to \(E_0\) implies at least one of these two elliptic factors is isogenous over \(\mathbb C\) to \(E_0\).

Both quotient \(j\)-invariants are nonconstant rational functions of \(A\) of degree bounded by four. For example the quartic invariant \(I_\pm=9(5\pm2A)\), and the discriminant is a nonzero constant times \((4-A^2)(A\mp2)^2\); thus \(j\) is a constant times \(I_\pm^3/\Delta_\pm\). These curves are nonsingular because \(A^2\ne4\). Each \(j\) has degree at most two over \(\mathbb Q\). A complex elliptic curve isogenous to \(E_0\) has an order of the fixed imaginary quadratic field \(\mathbb Q(\sqrt{-3})\) as endomorphisms. The [CM class-field theorem, e.g. Sutherland's proof, Corollary 21.2](https://math.mit.edu/classes/18.783/2023/LectureNotes21.pdf#page=4) bounds its order's class number by the degree of \(j\), so at most two. The [ring class number formula](https://link.springer.com/content/pdf/10.1007/s40993-024-00580-z.pdf#page=7) gives \(h(\mathcal O_f)\ge\varphi(f)/3\) for conductor \(f\) in this fixed field (unit index at most three and each Euler factor at least \(1-1/p\)). Hence there are only finitely many absolute possible conductors and \(j\)-values. The degree bound gives only a bounded number of \(A\)'s per \(j\). Finally,
\[
 A^2=4+\frac{(b_1-b_2)^2}{(u+b_1)(u+b_2)}
\]
is nonconstant and has at most two labels per finite value here. This proves an absolute bound on the allowable \(u\)'s, with no genericity condition on the quadratic map's finite branch values.

## 3. Pure quadratic increment ramified over infinity: the two sextic classes

The unique pole of the degree-two map is now double, hence its preimage of infinity is a rational point. Make a rational Möbius change on the domain and complete the square to write \(\Phi(t)=A t^2+B\), \(A\ne0\). Except \(B+u=0\), the cover \(w^3=A t^2+B+u\) has genus one, and in \(X=A w,\ Y=A^2 t\) its elliptic curve is
\[
                         Y^2=X^3-A^3(B+u).
\]
The same nonconstant map to \(E_0:Y^2=X^3-432\) gives an isogeny defined over \(\mathbb Q\), after subtracting the image of the rational origin. Let \(d^6=A^3(B+u)/432\). Over \(\overline{\mathbb Q}\) the evident isomorphism to \(E_0\) scales \(X,Y\) by \(d^{-2},d^{-3}\). Composing with the given isogeny gives a nonzero endomorphism of \(E_0\) (with the isomorphism inverted as needed), and all such endomorphisms are defined over \(K=\mathbb Q(\sqrt{-3})\), since \(E_0\) has the maximal CM order generated by its explicit order-three automorphism. Thus the scaling isomorphism is defined over \(K\): applying any Galois element over \(K\) fixes the isogeny and the nonzero endomorphism, whose finite kernel cannot contain the image of a nonzero difference of group homomorphisms. Therefore \(d^2,d^3\), and hence \(d\), lie in \(K\). Because \(d^6\in\mathbb Q\), one has \(\overline d/d\in\mu_6\). Multiplying \(d\) by a sixth root of unity (which does not change \(d^6\)) makes this ratio \(+1\) or \(-1\). Thus \(d\in\mathbb Q\) or \(d\in\sqrt{-3}\mathbb Q\), giving
\[
 B+u\in \frac{432}{A^3}\mathbb Q^{\,6}
            \quad\text{or}\quad
          -\frac{27\cdot432}{A^3}\mathbb Q^{\,6}. 
\]
This necessary classification does not assume anything about rational points on a generic higher-genus fibred product.

For actual integer labels \(|u|\ll M^3\), a fixed shifted sextic \(\alpha+\beta r^6\), \(r\in\mathbb Q\), has at most \(L(1+M^{1/2})\) such labels when the shifts have polynomial height. To see this uniformly, let \(D\) be the denominator of \(\alpha\); rescale \(r=\rho z\) using fixed valuations so that \(z\in\mathbb Z\) and \(\beta \rho^6=b/D\), \((b,D)=1\). At \(p\nmid D\), use \(v_p(\rho)=\lceil-v_p(\beta)/6\rceil\), a lower bound for \(v_p(r)\). At \(p\mid D\), integrality forces \(v_p(\beta)+6v_p(r)=-v_p(D)\), so use the forced valuation (or there are no labels). The isolated \(r=0\) is harmless. Then \(z^6\) belongs to one fixed unit congruence mod \(D\), with at most \(O(6^{\omega(D)})=L\) residue classes, including the unit-group bounds at 2 and 3. On each class and each sign, the admissible \(|z|\) interval has length \(O((DM^3/|b|)^{1/6})\), so the number of \(z\)'s separated by \(D\) is \(O(1+M^{1/2})\). Passing a polynomial-height quadratic with a double rational pole to this normal form stays polynomial height.



### A common actual integer basepoint removes even the \(M^{1/2}\) loss

Suppose the same rational \(t_0\) has \(\Phi(t_0)=0\) and each function pair in (1) passes at \(t_0\) through its actual distinct finite integer roots at its old nonzero score \(u\). In the same polynomial-height normalization, there are then only \(L=M^{o(1)}\) allowable labels in the ramified quadratic case, regardless of the degrees of the individual raw rational functions. Here \(B=-A t_0^2\). The label \(B+u=0\) costs at most one and may be set aside.

The previous map \(C_u\to E_0\) is now a group homomorphism without a torsion translation. Over \(\overline{\mathbb Q}\) it is equivariant for \(w\mapsto\zeta_3 w\) on \(C_u\) and for scaling the two affine Fermat coordinates by \(\zeta_3^{-1}\) on \(E_0\). The unique origin at infinity of \(C_u\) is fixed; its image is a **rational** fixed point on the Fermat curve. All the fixed points lie at infinity and only \([1:-1:0]\) is rational, so the image is the origin. After the scaling isomorphism of §3 the map is thus a nonzero endomorphism \(\eta\) of the fixed \(E_0\) with no translation. At \(t_0=0\), the source point \(P\) on \(E_0\) after scaling has \(Y=0\). Its image is a point of order dividing two, making the physical pair either infinite or equal (in finite coordinates \(x-y=wY'/(3X')\)); neither gives the required proper old pair. Thus assume \(t_0\ne0\).

Fix a prime \(p>3\) and use the normalized valuation on the necessary finite extensions of \(\mathbb Q_p\). Write \(a=v_p(A)\), \(\tau=v_p(t_0)\), and \(\ell=v_p(d)\), with
\(d^6=A^3(B+u)/432\)
as in §3. Here \(\ell\) is an integer since \(d\in\mathbb Q(\sqrt{-3})\). At the old point, \(w^3=u\), and in the fixed \(E_0\) its coordinates before applying the endomorphism are
\[
                (X,Y)=(A w/d^2,\ A^2t_0/d^3).
\]
If \(3\ell>2a+\tau\), then \(v_p(Y)<0\), so this point is in the good-reduction formal group at infinity with local parameter \(z=-X/Y\) of valuation \(\ell-(2a+\tau)/3\). Every endomorphism of \(E_0\) is defined over \(\mathbb Q(\sqrt{-3})\) and is a sum of integer multiplications and its integral order-three automorphism. It hence acts on the \(p>3\) good-reduction formal group by an integral power series with zero constant term. For the image \(P'\) the parameter valuation is at least \(\ell-(2a+\tau)/3\); if \(P'\) were the origin there would be no finite old pair. Meanwhile
\[
             u=A t_0^2+432d^6/A^3,\qquad
             v_p(w)=(a+2\tau)/3
\]
in this case, since the two displayed summands have different valuations and the first is smaller. The actual physical pair difference is \(wY'/(3X')\); its valuation is at most
\((a+2\tau)/3-[\ell-(2a+\tau)/3]=a+\tau-\ell\).
Integrality of the physical roots forces \(\ell\le a+\tau\). In the complementary non-formal case there was already \(\ell\le(2a+\tau)/3\).

For the lower bound, if \(a+2\tau\ge0\), integrality of \(u\) forces \(6\ell-3a\ge0\); if \(a+2\tau<0\), the two terms must have the same negative valuation, fixing \(\ell\). Consequently at primes outside the support of \(A,t_0\) and \(6\) one has \(\ell=0\); at a supported good prime only \(O(1+|a|+|\tau|)\) exponents are possible. Their product is subpower in \(M\) by the ordinary divisor bound on the numerators and denominators of the fixed normalized \(A,t_0\). The valuations of \(d^6\) at 2 and 3 have only \(O(\log M)\) possibilities each by its polynomial height from \(u,A,B\). The rational number \(d^6\) is fixed by its sign and all these valuations; it determines \(u\). This proves the stronger \(L\) bound. The argument relies on passing through actual integral pairs at a common \(t_0\), not merely on existence of rational functions on the twisted generic binary fibres.

## 4. Precise remaining boundary

The obstruction concerns **a single common rational parameterization of degree at most two for the exact changed binary score**. It does not bound old original binary levels by itself, exclude isolated \(\delta\ne0\), exclude higher-degree shared maps \(\Phi\), or produce a contradiction with unrestricted original eighth-moment excess. It explains why the freedom to prescribe several actual native next digits and the existence of individual exact rational recuts cannot be turned into a common exact score-translation formula of such low complexity for a deep true pure star. For \(N\) distinct pure levels their simultaneous distinct cuberoot base change of \(\mathbb P^1\) has degree \(3^N\), inertia three at the \(N\) finite branch points and at infinity, and by Riemann–Hurwitz genus \(1+3^{N-1}(N-2)\). That is another geometric restriction, **not** an exclusion of arbitrary nonlinear shared base change.
