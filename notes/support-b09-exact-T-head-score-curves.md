# Every supplied head-score curve for the true exact-T principal graph

On the original exact-\(T\), same-native-\(p\) principal graph, fix the actual first transition \(E\) and a nonzero prescribed \(H_*\). If the two target **head scores** \((P(z),P(Z))\bmod p\) lie on any supplied plane curve of total degree \(D\), there are \(O(LD(n+p))\) true targets after the standard finite unary source screens. This is linear in the curve degree, works also in the original \(p\mid T\) case, and permits row-adaptive curve menus. No alternative phase, signed lower, or menu supplier is inferred. The target horizontal head score difference \(R=P(Z)-P(z)\) corresponds to the second true matching switch \(T_1=S-R\) for the old \(02|13\) short-C4 carrier, where \(S=P(u)-P(x)\) is known from the first row. Thus the theorem pays any short native \(T_1\) menu in the single-\(H\) principal branch without assuming a short menu for \(H^-\).

## 1. Original carry and head-plane normalization

Use the literal setup of the [same-native dual reversal receiver](support-b09-exact-T-dual-native-reversal.md): \(E=((x,y),(u,v))=(a,b)\), \(F=((z,w),(Z,W))=(c,e)\), \(G(b)-G(a)=G(e)-G(c)=T\ne0\) as exact integers, and
\[
 H=\frac{\phi(a,b)\phi(c,e)}{\phi(a,c)\phi(b,e)},\qquad
 \phi=UN/B_0,\quad P(z)=z^3+\kappa z .
\]
Retain the actual signed raw/score isolation. At the prime all used chord gaps and nonzero score differences are units on the actual live chart. Delete derivative-critical first heads \(x,u\) at \(O(Ln)\) real transitions as in the previous receiver. Put \(r=z-w,s=Z-W,R=P(Z)-P(z)\), \(A_0=P(z)-P(x)\). The native carry is the exact equation, on these vertices,
\[
                      P(W)=P(w)+R-T.                         \tag{1}
\]
The input uses no independent replacement for the ordinary current row weights.

Pull the supplied native head-score plane curve back by \((z,Z)\mapsto(P(z),P(Z))\) (degree at most \(3D\)). For each resulting geometric head-curve component \(\Theta\), a constant \(z\) or \(Z\) costs \(O(Ln)\) true targets by choosing its actual mate and taking the exact remaining chord score, so assume both functions vary. The components with \(R\equiv0\) or \(R\equiv T\) are dead on the actual signed score-isolated chart. Over \(\Theta\times\mathbf A^1_w\), (1) is a monic cubic in \(W\). Its branches are finite over that base, and every component dominates (finite flat going-down). Choose a place of the normalized head curve over \(z=x\) on any such component, viewing \(w\) as free. If \(Z\) remains finite there, specialize (1) in its discrete valuation ring, extended with residue field \(k(w)\), \(k=\overline{\mathbf F}_p\). Every component meets at least one irreducible tail fibre above the place, by finiteness, and contains that entire generic fibre component in its closure. If \(Z\) has a pole, read orders in the same place and its finite extension for \(W\). All phase tests below concern the actual rational function on this same component followed to a boundary, not a physical point inserted at the boundary.

At \(z=x\), the first cross head becomes \(A_0=0\); the residual quotient for that cross face obeys \(B_0(a,c)/N(a,c)\asymp w^{-1}\) on the generic branch as \(w\to\infty\), since \(B_0(a,c)=-(w-y)P'(x)\) and \(N(a,c)\) has leading \((x-y)w^2\). The symbol \(\asymp\) in these boundary statements means equal order and nonzero leading coefficient, not a real estimate.

## 2. The target head stays finite

Suppose \(Z\to\gamma\), and denote by \(R_0=P(\gamma)-P(x)\) the corresponding constant limit. The generic tail curve in the residue field is
\[
                          P(W)-P(w)=R_0-T .
\]
If its right side is nonzero, the score cubic is geometrically irreducible by the simple pole at its raw gap zero, and we may test a primitive branch \(W/w\to\rho\ne1,\rho^3=1\). If it is zero, its components lie either on \(W=w\) or on \(Q(W,w)=0\); each component of the latter has a branch with primitive leading slope at infinity (the two quadratic top roots are distinct). All cases have the linear leading \(W\asymp w\).

First let \(R_0\ne0\). Then \(\gamma\ne x\), the vertical target head is a unit, and on a primitive branch
\[
      N(c,e)\sim(\rho-\rho^2)w^3,\qquad
      B_0(c,e)\sim-(\rho-1)Q(\gamma,x)w.
\]
Indeed \(Q(W,w)=(R_0-T)/(W-w)\) there (zero in the zero tail-score case), so the other term in \(B_0\) is lower order and \(Q(\gamma,x)=R_0/(\gamma-x)\ne0\). On \(W=w\), the same two factors instead have nonzero quadratic coefficients \(2(x-\gamma)\) and \(3(\gamma-x)\), respectively. For the second cross face, its determinant has leading \((u-v)\rho^2 w^2\) in both cases (with \(\rho=1\) on the diagonal tail). Its denominator has leading \((\gamma-u)\rho^2 w^2\) if \(\gamma\ne u\), and is \(-(W-v)P'(u)\) if \(\gamma=u\). Thus \(U(b,e)\) is either a unit (\(P(\gamma)\ne P(u)\)) or an additional zero in the denominator of \(H\); in both cases \(U(a,c)=A_0\) forces a pole of \(H\) along the boundary. A component with an identically dead cross face contributes no actual vertices.

Let next \(R_0=0\) and \(T\ne0\bmod p\). Now \(\gamma\ne u\) because \(S=P(u)-P(x)\ne0\) on the original chart. The second cross \(\phi(b,e)\) has finite nonzero leading coefficient as \(w\to\infty\) on the primitive tail branch; its head is \(-S\) and its determinant and denominator both have a nonzero \(w^2\) term as above. The vertical \(N(c,e)\) has a nonzero cubic term; \(B_0(c,e)\) has order \(w\) when \(\gamma=x\), and order \(w^{-1}\) when \(\gamma\ne x\), by \(Q(\gamma,x)=0\) and \(Q(W,w)=-T/(W-w)\) in the latter case. In \(H\) the ratio of the two vanishing heads is exactly \(R/A_0\), a function of the head curve only. If it has a pole or zero at the place, \(H\) does likewise at generic \(w\). If it has a finite nonzero limit there, \(H\) diverges as \(w\) or \(w^3\) along the primitive tail infinity, since \(B_0(a,c)/N(a,c)\asymp w^{-1}\). This excludes a constant finite nonzero \(H\) for every possible head-curve ramification: we are not assuming \(R/A_0\) is a predetermined derivative or that it has order zero.

Finally let \(R_0=T=0\bmod p\). On the live surface \(G_e=G_c\), and both the head and tail score displacements on the vertical target face are exactly \(R\). With \(\delta_x=Z-z,\delta_y=W-w\), its literal phase therefore has the exact rational form
\[
               \phi(c,e)=N(c,e)\frac{\delta_x\delta_y}
                                            {\delta_x^2-\delta_y^2}. \tag{2}
\]
Treat the four boundary cases as follows. The second cross \(\phi(b,e)\) has finite nonzero leading coefficient in each, since \(P(\gamma)=P(x)\ne P(u)\), and \(B_0(a,c)/N(a,c)\asymp w^{-1}\) persists.
* If \(\gamma\ne x\) and \(W/w\to\rho\ne1\), in (2) \(\delta_x\to\gamma-x\ne0,\ \delta_y\asymp w,\ N(c,e)\asymp w^3\). The vertical \(\phi(c,e)\) is generically a unit at this boundary, so \(A_0=0\) gives a pole.
* If \(\gamma=x\) and \(W/w\to\rho\ne1\), \(\delta_x/R\to1/P'(x)\), and \(\phi(c,e)/R\asymp w^2\) by (2). Then the limit of \(H\) is zero or a pole if \(R/A_0\) is zero or a pole, and diverges as \(w\) if that ratio is a nonzero constant.
* If \(\gamma\ne x,W=w\), then \(\delta_y/R\to1/P'(w)\), \(\delta_x\to\gamma-x\), and \(N(c,e)\sim-2(\gamma-x)w^2\). Thus \(\phi(c,e)/R\) tends to the nonzero constant \(-2/3\) along tail infinity. \(H\) is zero or a pole when \(R/A_0\) has that order, and otherwise tends to zero as \(w^{-1}\).
* On the simultaneous diagonal \(\gamma=x,W=w\), use \(N(c,e)=G_c(r/s-s/r)\) and \(s-r=\delta_x-\delta_y\) to cancel their exact common factor in (2). Since each raw displacement is \(R\) divided by its true \(Q\), this gives the exact removable ratio
\[
            \frac{\phi(c,e)}{R}
                =-\frac{G_c(s+r)}{rs\,[Q(Z,z)+Q(W,w)]}.
\]
Its boundary value \(-2Q(x,w)/(P'(x)+P'(w))\) tends to \(-2/3\) along tail infinity. Conclusion as in the previous case. This is a true diagonal germ analysis, not deletion of all the branches on which both original numerators vanish.

## 3. The target head has a pole (vertical forecasts allowed)

If \(Z\) has a pole over \(z=x\), put \(Z=L_0\to\infty\). Equation (1) implies \(W/L_0\to \rho\) for some cube root \(\rho\). This holds on every lifted component, regardless of which formal root it chooses. The target score \(G_e=G_c+T\) is finite, and at generic \(w\) the source and target original gaps/scores in the two cross comparisons are not identically zero.

If \(\rho\ne1\), \(s=Z-W\sim(1-\rho)L_0\) and \(Q(Z,W)=G_e/s=O(L_0^{-1})\). For the target vertical phase, \(N(c,e)\sim-sQ(z,w)\), and \(B_0(c,e)\sim(\rho^2-\rho)L_0^3\), \(U(c,e)\sim L_0^3\). The second cross has the exact same leading forms except \(Q(u,v)\) replaces \(Q(z,w)\). Thus \(\phi(c,e)/\phi(b,e)\) has finite nonzero limit. If \(\rho=1\), then \(s=O(L_0^{-2})\) by the finite true target score; \(Q(Z,W)\sim3L_0^2\). The vertical \(N(c,e),B_0(c,e)\) are respectively \(3rL_0^2,-2rL_0^2\) to leading order, and the second cross has the same pair with \(u-v\) in place of \(r\). Their heads are again both asymptotic to \(L_0^3\), so the same ratio is a unit. In either situation \(A_0=0\) in the first cross forces a pole of \(H\) at generic \(w\). This is why no regularity condition on a rational head-score forecast at \(P(x)\) is needed.

## 4. Old weights and degree count

On each relevant cover component, §§2–3 prevent an identically prescribed nonzero \(H\). Equations of bounded carry and phase degrees together with the head-curve equation of degree \(O(D)\) have total surviving curve/point degree \(O(D)\) on the live chart by degree Bézout. Each geometric curve component has one nonconstant raw coordinate, and its \(p\) slices cost at most its degree each. Physical raw injection rereads the real target roots, and constant-head or existing word lifts pay their explicit \(L\) bounds. For per-first-row head-score menus of total degree at most \(D\), this costs \(O(L[n+D(p+n)]N)\) original edges including source cleanup, or \(O(L[n+D(p+n)]b_*S_{\rm wt})\) with original product weights. It is not a price for arbitrary nonseparable edge masks or an assertion that such a menu exists on a hypothesized excess.

The [all supplied gap-curve test](support-b09-exact-T-all-gap-curves.md) is a separate projection of the same real exact-\(T\) graph; neither projection is the other or the two original moment secants. The unrestricted single principal tensor, coherent signed transfer, and main eighth-moment bound remain open.

[Regression](../experiments/check_support_b09_exact_T_head_score_curves.js) checks the literal both-head-and-tail diagonal coefficient, the raw leading determinant and denominator in the two large-head pole branches, and finite actual cubic head-preimage algebra modulo good primes.
