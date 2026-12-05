# A pure cubic twist cuts low-degree rich pole curves, including the quadratic word at degree two

This continues [the true single-pole angular word](https://github.com/Su-long-ai/math/blob/ad16686a797cbcf0fc7fba4f761ec9de08b4a6d0/notes/support-original-single-pole-angular.md) and [the same-rich-curve Kummer estimate](https://github.com/Su-long-ai/math/blob/7928b8806b593af04fa55e389cefc0b3c68d52c0/notes/support-same-rich-pole-curve-inertia.md). In the pure cubic case, a genuinely rich level surface cannot have geometric generic fixed-gap fibres of degree one over the actual upper head. At degree two the other branch necessarily gives a private order-one zero of the **full unreversed word** on that same pole curve (so this includes quadratic characters). There is a separate elementary high-degree bound. Generic degrees three through fifteen, different nonmatched carriers, and a same-stock signed lower remain unresolved.

## 1. The original pure pole projection and its elliptic twist

Use \(f(X)=X^3\) and a fixed true nonzero integer level \(t\). Let \(\Sigma\) be a geometrically integral bounded-degree raw surface in that level carrying \(n^{1+\delta_0}\) actual private ordered rows. It is defined over \(\mathbb Q\): if a conjugate surface were distinct, all actual rational rows would lie on their bounded-degree intersection of dimension at most one. This costs \(O(n)\) true points by slicing any nonconstant raw coordinate on each curve component; this uses actual integer raw values, not ambient height. Equivalently one can use the earlier rational section construction for true rich carriers.

Use \(k=\overline{\mathbb Q}\), \(K=k(j)\) with \(j=x-y\), and let \(K'\) be the relative algebraic closure of \(K\) in \(L=k(\Sigma)\). The generic \(j\)-curve after fixing that finite constant extension is geometrically integral in characteristic zero. Write \(X,U,V_0\) for its actual upper head and lower raw values; its upper mate is \(X-j\). Let \(d_X=[L:K'(X)]\), the degree over \(X\) on a geometric generic \(j\)-component; the original upper pair dominance ensures \(X\) varies. Put
\[
      \Theta(X)=X^3-(X-j)^3-t
               =3j(X-j/2)^2+B,\quad B=j^3/4-t.
\]
The original lower equation is \(U^3-V_0^3=\Theta(X)\). Consider the **auxiliary geometric** curve \(\mathcal C:w^3=\Theta(X)\) over \(K'\), not an additional physical row or an auxiliary character. Its function field has degree three over \(K'(X)\), since a rational cube has pole order divisible by three at infinity, whereas \(\Theta\) has order two there. Setting \(a=3j\), \(W=aw\), \(Z=a^2(X-j/2)\) gives the genus-one model
\[
                        Z^2=W^3+d_j,\qquad
                   d_j=-(3j)^3(j^3/4-t).
\tag{1}
\]
The smooth projective model has its usual \(K'\)-rational origin at infinity.

The following twist consequence is uniform. If \(\mathcal C\) admits a nonconstant morphism over \(K'\) to the constant Fermat curve \(E_0:A^3-B_0^3=1\), then \(d_j\) is a sixth power in \(K'\). Choose a constant Weierstrass normalization of \(E_0\) and translate the map by its value at the origin of \(\mathcal C\) to get a nonzero homomorphism of elliptic curves over \(K'\). An isomorphism between (1) and a fixed constant elliptic curve over \(\overline{K'}\) uses some \(\alpha\) with \(\alpha^6=d_j\), up to a nonzero constant with a sixth root in \(k\). Transporting the map to constant curves gives a homomorphism defined over \(k\): for example its finite kernel consists of torsion points on the constant source, hence is defined over the algebraically closed constant field, and the quotient and subsequent isomorphisms are constant as well. A Galois conjugate with \(\sigma\alpha/\alpha=\zeta\ne1\) now imposes \(h=h\circ[\zeta]\) for this nonzero isogeny \(h\), where \([\zeta]\) is the nonidentity automorphism of the constant source \(j=0\) curve. The difference \(1-[\zeta]\) is a nonzero isogeny, contradiction. Thus \(\alpha\in K'\).

This consequence is incompatible with true richness. It would put in \(L\) an element \(\gamma\) with
\[
                 \gamma^2=j^3(j^3-4t),\qquad
                 (j^3-2t-\gamma)(j^3-2t+\gamma)=4t^2 .     \tag{2}
\]
Here use a fixed algebraic square root of \(-4/27\) times \(\alpha^3\). The Galois orbit of \(\gamma\) over the rational surface has size at most two by the first equation, so one fixed constant field of degree at most two suffices. At each smooth actual rational row the element is regular, being integral over the local ring by its monic equation and smooth normality. Its evaluated value lies in that fixed field and is an algebraic integer; all conjugates have polynomial height by (2). The singular locus costs \(O(Ln)\) by the bounded-degree true curve cut. For the remaining points both factors of \(4t^2\) in (2) are nonzero and have polynomial height; ideal divisors and uniform quadratic unit packing give \(L\) possible values of the two factors and hence \(L\) actual \(j\)'s. An actual fixed gap at the exact level costs \(Ln\) by choosing a genuine head, reading its mate, then the exact opposite binary score. This is \(Ln\) in total up to subpower factors, contradicting \(n^{1+\delta_0}\). There is no need for a height bound on the rational-expression coefficients representing \(\gamma\); its algebraic degree, integrality and evaluated polynomial are what matters.

If \(d_X=1\), then \(U,V_0\in K'(X)\), and the map \((U/w,V_0/w)\) is a rational map from \(\mathcal C\) to \(E_0\). It extends to the smooth projective model and is nonconstant, since otherwise the nonrational cubic root \(w\) would be rational in \(X\) over the algebraically closed constant field of that fibre. The preceding contradiction excludes \(d_X=1\).

## 2. At degree two the other upper-head branch reverses the lower signed pair

Take \(d_X=2\) and the unique involution \(\tau\) of \(L/K'(X)\). Since $w$ generates a cubic extension they are linearly disjoint over \(K'(X)\); on the composite function field extend \(\tau\) by fixing \(w\), commuting with \(w\mapsto\omega w\). Let \(\varphi=(U/w,V_0/w)\) be the resulting map to the fixed Fermat curve. Its trace \(\varphi+\varphi\circ\tau\) descends to a morphism \(\mathcal C\to E_0\). If nonconstant it gives the exact same contradiction in (2), so it is constant. Choose the Fermat origin \([1:1:0]\). The deck action on its image sends \((A,B_0)\mapsto(\omega^{-1}A,\omega^{-1}B_0)\), fixes the origin, and has exactly the three points at infinity as fixed points. The trace constant is fixed by this action because \(\tau\) commutes with the deck action. Inversion on \(E_0\) is the actual map \((A,B_0)\mapsto(-B_0,-A)\) (an order-two nonidentity map fixing the origin); the three translations by deck-fixed points are \((A,B_0)\mapsto(\omega^e A,\omega^{-e}B_0)\), \(e=0,1,2\). For the latter identify the two nontrivial fixed-point-free projective maps; an automorphism of an elliptic curve with a nonidentity origin-preserving part would have a fixed point since \(1-h\) is surjective. Thus
\[
                              \tau(U,V_0)=(-\omega^e V_0,-\omega^{-e}U).
\]
In the rational physical carrier \(\Sigma\) the exponent is **zero**. Indeed \(\operatorname{Gal}(\overline{\mathbb Q}/\mathbb Q)\) preserves \(K'\) and \(X\), so it commutes with the unique nontrivial involution of \(L/K'(X)\), and fixes the ordinary coordinate functions \(U,V_0\). Complex conjugation in the displayed formula gives \(\omega^e=\omega^{-e}\). Thus the second branch on the same upper-head fibre is exactly \((-V_0,-U)\), not an independently chosen raw point. It is a geometric divisor witness on the genuine target curve; it need not be a real point in \(A\).

## 3. The private zero on that branch is odd

On the same upper pole \(r=j\) and same geometric component, take a generic source \((x,y;u,v)\) and the other target point with \(X=x\) furnished by \(\tau\), with lower pair \((-v,-u)\). The upper factor is the negative upper head-score difference as in the earlier same-pole identity, with order one at this fibre. The lower gap is then \(k=u-v\), and the lower score is unchanged. Both lower secant factors \(N_l,B_l\) vanish there. They do so with the same **first** order:

* Along the target's second branch write the lower midpoint variables by applying \(\tau\) to the varying actual source curve. Its lower gap and curvature \(K_l=[f(u)-f(v)]/k^2\) are unchanged as functions under the reversal \((u,v)\mapsto(-v,-u)\). Thus \(dN_l=k^2\,dK_l\) at the specialization, nonzero generically by the earlier boundary projection.
* The exact identity \(N_l+B_l=(k-s)(U-v)(V_0-u)\) gives, at the second branch, \(dB_l=-k^2\,dK_l-4uv\,dk\). This cannot generically vanish on a rich \(j\)-fibre. In fact \(uv=k(K_l-k)/3\) in the pure case, and the vanishing differential would imply that
\[
                         I=(7K_l-4k)^3 k^4
                           = \frac{[\,7(g-t)-4k^3\,]^3}{k^2}
\]
is constant on that fibre. The assertion that \((j,I)\) is nondominant is again excluded by the [true missing-boundary-line receiver](https://github.com/Su-long-ai/math/blob/87ef0e9a400e6a7d7adb272e151809976e7f37df/notes/original-two-chord-surface-boundaries.md): remove common \(j\)-factors from \(P(j,I)\), clear powers of \(k\), and restrict to the actual second boundary \(j=0,g=0\), where \([ -7t-4k^3]^3/k^2\) is nonconstant. The exact derivative is \(dI=7(7K_l-4k)^2 k^3[3k\,dK_l+4(K_l-k)\,dk]\).

The lower head-score difference is \(-v^3-u^3\), a generic unit (the true carrier is not a sign alias). The full lower \(\phi\) is therefore a unit at the second branch, and the original target vertical is a generic unit as usual: \(\tau\) is a geometric involution of this **same** curve. The whole \(\mathscr V\) has order one. The second independent reference word is a unit generically at that point, by the same curve-product nonidentity tests from the earlier same-carrier argument. This supplies private inertia for all nonprincipal characters, including quadratic, on the actual same-carrier pole block with its stated native atom bounds. Transferring to finite prime reductions uses only bounded-degree identities, projection/separability gates and the good-reduction exclusions already used for the raw carrier; the nonzero reduction certificates, rather than a truth assertion at every \(p\mid t\), are required. The elliptic descent itself concerns characteristic zero rich integer carriers.

## 4. An independent many-branches threshold

For any fixed \(f(z)=z^3+\kappa z\), at a generic source head \(x\), the target fibre \(X=x\) on its own pole component has the same nonzero lower score \(h=f(u)-f(v)\). Its bad lower pairs for order-one upper inertia number at most 15. Indeed a lower-head score zero \(f(U)=f(u)\) allows at most \(3\cdot3=9\) pairs. If \(N_l=0\), then \(h(k^2-s^2)/(ks)=0\), so \(s=\pm k\) and there are at most four pairs. Outside the head zeros put \(\delta=f(U)-f(u)=f(V_0)-f(v)\) and use
\[
 B_l=\delta\,\frac{(U-u)^2-(V_0-v)^2}{(U-u)(V_0-v)} .
\]
Its remaining zeros have either \(s=k\), already counted, or midpoint \(U+V_0=u+v\), for which the cubic score equation in \(s\) gives at most two new values besides \(s=k\). All these bounds are for the original lower scores and residues. A bounded-degree curve component with \(d_X>15\) therefore has another lower branch with all lower factors units, giving the private order-one upper zero again. Generic fibre points are unramified and the target vertical unit conditions hold outside finitely many fixed-degree exceptions. This large-degree criterion does not resolve degrees three through fifteen in the pure case, or the corresponding low nonpure degrees.

[Exact regression](https://github.com/Su-long-ai/math/blob/4f65429289605ce8542e355b781e7f19629cd6ea/experiments/support-original-single-pole-angular.js) checks 1,614 exact twist identities and the distinct lower reversal branch on the genuine pure old \(p=11\mid t=-539\) source \((2,11;6,10)\). At the same upper head the alternate geometric lower pair is \((1,5)\) modulo 11, and the two lower secant jets are \(9,6\), giving a unit lower factor and a simple whole-word upper zero. It is a test of the local identities and not an assumption of physical integer richness for the completed test curve.