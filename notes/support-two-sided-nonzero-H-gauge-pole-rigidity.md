# A two-sided additive numerical gauge on the nonzero actual H′ locus

**Scalar problem open.** On the same actual \(t,p\) indicator stock as the [fully two-sided canonical \(I\) lemma](https://github.com/Su-long-ai/math/blob/da0ab55fc90f973b6a244765c817db865f277165/notes/support-two-sided-native-I-gauge-and-row-pair-vocabulary.md), a row and a column can each name an arbitrary finite-field scalar. The number of original records with
\[
                 H'_x(Y_*)=\alpha_x+\beta_{Y_*}\ne0
\]
is \(\ll\mathcal L(n^5)^{1/6}E_8^{5/6}\). This is a relative saving in the excessive regime. The condition that the **actual value be nonzero** matters: common \(Bu=Dw\) hyperbolas give a real zero-word exception, and this proof does not bound all of them. Adding a simultaneous multiplicative \(I\) gauge can only reduce the count and already has a stronger separate price. This is a finite-field *numeric* additive result, not a bias bound for any projected phase.

At a fixed true lower head \(A\), write \(P(D)=f(A+D)-f(A)\), and use the real upper row invariants \(B=b-a,\ u=v-y,\ g=f(b)-f(a)\) as in the [raw-word lemma](https://github.com/Su-long-ai/math/blob/de3800d46d259d273ee464dd8f5a9d542304f071/notes/support-actual-native-single-word-incidence-and-literal-pair-price.md). Its rational row function on lower points \((D=Z-A,w=V-Y)\) is
\[
   H_{B,u,g}=(P(D)-g)
       \left(1-\frac{D}{D-B}-\frac{w}{w-u}\right)
       =(P(D)-g)\frac{Bu-Dw}{(D-B)(w-u)}.
\]
Exclude zeros of \(B u\) and \(P(B)-g=3B(A-a)(A+b)\) by the prior signed-physical price, remove original denominator poles, and work where \(D,w\ne0\). For any row actualistically removed at a particular \(A\), omit its incident hits there, not the entire underlying population. We may take \(p\) larger than the absolute degrees below: on a signed-injective palette the finitely many smaller characteristics have bounded physical \(n\) in that bank.

**First two rows.** Apart from \(O(1)\) physical rows per first row, the shifted row functions are different as rational functions of \(D,w\). Equality up to an additive constant forces the two true pole lines \(D=B,\ w=u\) to agree (their coefficients are nonzero functions, and \(P(B)-g\ne0\)); their principal parts at \(D=B\) then recover \(g\). The old two quadratic equations give at most four actual rows for the resulting \(B,u,g\). For a nonidentical pair put their equality after prescribed row shifts on a plane curve of bounded degree, clearing denominators and discarding components entirely in removed loci. Components of the first row's identically zero locus have no actual hit under the stated nonzero restriction.

**Rigidity on one component.** On each irreducible curve component \(C\) of bounded degree, let \(H_*\) denote the fixed first row function; only consider third rows for which \(H_{B,u,g}-H_*\) is constant on \(C\). We claim that except on the vertical components treated below, only **boundedly many possible residue gap pairs \((B,u)\)** can matter.

If \(D\) and \(w\) are nonconstant, use the smooth projective normalization of \(C\). The finitely many boundary places and poles of \(H_*\) form a bounded set: intersect the projective curve with the denominator divisors and the line at infinity, keeping branches, and omit already removed components. Suppose first \(Dw\) nonconstant. The function \(Dw\) has bounded degree, so in the stated characteristic it is separable and has boundedly many critical places by Riemann--Hurwitz (the genus of the normalization is at most that of a degree-bounded plane curve; ramification, including wild contributions, costs at least one per ramified place). At any place with \(D=B\), if it is not one of the already bounded poles/boundaries, regularity of \(H_*\) forces the third row to be regular. Since \(P(B)-g\ne0\), the displayed quotient implies \(w=u\): the alternative of a finite different \(w\) has numerator \(B(u-w)\ne0\). Further its order gives
\[
          {\rm ord}(Dw-Bu)\ \ge\ {\rm ord}(D-B)+{\rm ord}(w-u)\ \ge2.
\]
Thus the place is critical for \(Dw\). As the \(D\)-map is surjective, \(B\) belongs to a bounded list of projected pole/boundary/critical values. If \(Dw\equiv c\ne0\), then a third row with \(Bu=c\) would be identically zero on \(C\), contributing no live nonzero common columns. Otherwise every finite point over \(D=B\) is a pole of the third row, also a pole of \(H_*\), again bounding \(B\). The case \(Dw\equiv0\) has no domain component here.

Now fix one of the finitely many \(B\) and choose a place over \(D=B\). If its finite \(w\)-value equals \(u\), that already determines \(u\). Otherwise the term \(w/(w-u)\) is regular there (also when \(w=\infty\)), and hence
\[
          \lim (D-B)H_*=-B(P(B)-g).
\]
The candidate \(g\), if any, is fixed by this principal part, with no dependence on \(u\) or on the additive scalar shift. For that fixed \(g\), take a place above \(w=u\). Unless it is an old pole/boundary, regularity now requires \(D=B\) or \(P(D)=g\); otherwise the numerator stays nonzero and its denominator has a zero. The nonconstant \(D\)-map has boundedly many places over this finite list. The resulting finite list of possible \(u\)'s proves the claim.

If \(w=w_0\) is a nonzero constant on a horizontal component, a live row has \(u\ne w_0\). The pole at \(D=B\) again bounds \(B\); the leading \(D^3\) coefficient of \(H_*\) along the component equals \(-w_0/(w_0-u)\) for the third row, giving \(u\). On a vertical component \(D=D_0\), the real \(A\) fixes the actual \(Z\) by injection. The exact lower binary score \(f(V)-f(Y)=t+f(Z)-f(A)\) costs \(\mathcal L\); at zero, the distinct live lower endpoints satisfy the fixed positive-definite quadratic \(V^2+VY+Y^2=-\kappa\), with at most \(O_f(1)\) solutions. Such components need no row rigidity.

**Three actual rows, summed.** Let \(N=N_{t,p}\) and \(M_A\) be the real upper and lower bin sizes. Write \(m_{t,p}(B,u)\) for multiplicities of upper gap pairs and \(Q_{t,p}=\sum m_{t,p}(B,u)^2\). The [four-true-slot native collision proof](https://github.com/Su-long-ai/math/blob/71eb7708c01a86cce95dba72cf210ad9cacc8e57/notes/support-native-two-additive-words-five-power-and-one-word-incidence.md) gives \(\sum_{t,p}Q_{t,p}\le\mathcal L n^5\), with no gap-injectivity assumption. Hence the bounded list of possible third-row anchor pairs on the boundedly many components has at most \(O(\sqrt{Q_{t,p}})\) true rows. For other third rows the curves have no shared relevant nonvertical component, giving boundedly many common geometric points by Bézout plus \(\mathcal L\) actual common columns on the vertical components. Lower point multiplicity is at most two since \(A,D,w\) fix \(Z\) and leave a quadratic for \(Y\) at \(w\ne0\).

Uniformly choosing three rows with replacement as in the multiplicative proof yields
\[
    \rho_A^3\ll \sqrt{Q_{t,p}}/N+\mathcal L/M_A .
\]
Sum with weights \(NM_A\); the first term costs \(\sum_{t,p}N\sqrt{Q_{t,p}}\le\mathcal L (E_8 n^5)^{1/2}\), the second \(\mathcal L n^5\). Jensen over the genuine bins gives the stated \(1/6\) relative saving when \(E_8\ge n^5\); otherwise use the trivial full-stock bound. The result describes the additive word itself and retains the actual p, without requiring that either side can read the other row or that a character statistic must beat its self scale.