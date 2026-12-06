# The exact CM addition trace prices a whole octet with only two genuine early roots

**Unrestricted cubic eighth moment OPEN.** This is an arithmetic price for a supplied exact scalar, not a scalar-menu supplier. It improves the [fixed-CM curvature point receiver](support-unary-curvature-fixed-cm.md) differently: there is **no supplied lag, source shore, field, prime name, or denominator**. A single trace on the original unequal-abscissa stock, together with just one true chord, reads up to \(M^{o(1)}\) possible original octuples. Thus any globally supplied trace menu of size \(J\) costs \(JM^{o(1)}n^2\), not \(JM^{o(1)}n^4\) or \(JM^{o(1)}n^5\).

## 1. A single trace prices both rational CM abscissae uniformly

Use the true common level \(s\ne0\), and the literal integer curvature numerators \(N_E,N_F\) of the two physical shores. Let \(X=N_E/s,\ U=N_F/s\) be distinct and not \(0,\pm1\); the bypasses are accounted for in the fixed-CM note. On \(Y^2=X^3-X\) choose either actual conjugate point above each abscissa. The addition identity gives the same rational trace for either choice:
\[
 \mathcal T
 =x(P_E-P_F)+x(P_E+P_F)
 =\frac{2(X+U)(XU-1)}{(X-U)^2}.
\]
It is the field trace from the actual degree-two product field when that field is nontrivial; the formula is independent of this proviso. It is not an angular component or a finite-field scalar substituted for the real one.

Put \(A=X+U,\ B=X-U\). Then
\[
          (A+2\mathcal T)B^2=A(A-2)(A+2).
\]
If \(\mathcal T\notin\{0,1,-1\}\), the four branch points \(0,\pm2,-2\mathcal T\) are distinct and rational. Neither \(A\) nor \(A+2\mathcal T\) can vanish on the live chart. Write \(u=1/A,\ v=(A+2\mathcal T)B/A^2\); then
\[
                   v^2=(1-4u^2)(1+2\mathcal T u).
\]
The cubic has three rational roots in \(u\). Its leading coefficient is \(-8\mathcal T\ne0\); multiplying \(u,v\) by this coefficient gives a monic rational Weierstrass model, and a standard denominator square/cube scale gives an integral model with the same rational two-torsion. The model and the realized rational points all have polynomial height, uniformly in the actual realized \(\mathcal T\) (which itself has polynomial height). Therefore [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032), taking \(B_0=M^{C_0}\) to dominate the model threshold and the point heights, gives \(M^{o(1)}\) possible \((u,v)\). Undo both rational changes of variables to read \(A,B\) and then the **two** physical rational abscissae, with no field data and no \(s\).

For each exceptional \(\mathcal T=0,\pm1\), fix the first real shore, which knows \(X,s\). The equation in \(U\) is nonidentically zero of degree at most two: if the leading coefficient vanishes then \(\mathcal T=2X\), in which case the constant coefficient is \(-2X(1+X^2)\ne0\). Each choice gives \(N_F=sU\), so the original split divisor identity reads the second true shore up to \(M^{o(1)}\). The three exceptional trace levels cost \(M^{o(1)}n^4\) actual records globally, not one arbitrary upper per name.

## 2. Reading the true level from one chord and an abscissa

Write the upper physical gaps \(h,k\) and cofactors \(H,K\), with
\[
                s=hH-kK,\qquad N_E=kH-hK,\qquad X=a/b
\]
in lowest terms. Freeze **one complete true chord with nonzero score**, which, by exchanging the two signed chords if needed, can be the \((h,H)\) chord. This exchange reverses both \(N_E,s\), so does not change \(X\), and its orientation is known when the original \(s\) is restored. There is always a choice since \(s\ne0\). The exact physical relation is
\[
                    (bk-ah)H=(bh-ak)K .
\]
As \(a\ne0\) and \(b^2-a^2\ne0\), the integer \(bh-ak\) cannot vanish (otherwise the displayed equation and \(hH\ne0\) would force \(a^2=b^2\)). Multiplying the first linear factor by \(a\) and the second by \(b\) shows
\[
                     bh-ak\quad\mid\quad (b^2-a^2)hH .
\]
The nonzero right side has polynomial height, so only \(M^{o(1)}\) divisor choices. Each divisor reads the exact other gap \(k\) and cofactor \(K\), and hence at most two actual ordered pairs by the true midpoint square. Compute \(s\) in its original orientation; the opposite integer \(N_F=sU\) is now prescribed. The literal \((s,N_F)\) split receiver of the fixed-CM note reads the other four roots. All eight are actual dictionary elements; replacing them with finite-field or free repeated-lift counts is unnecessary. Globally there are at most \(O(n^2)\) choices of the two true early roots and their constant-size orientation.

## 3. Denominators are physical, not independently nominated labels

On the actual fresh point-contact prime \(r\) of the fixed-CM note, the trace has pole order exactly \(2v_r(X-U)\), since one addition branch is a unit and the other has that strict negative order (or directly from its rational formula and \(X\equiv U\notin\{0,\pm1\}\)). More generally if the first true shore is fixed, let \(d=N_E-N_F\ne0\). Outside the support of the known nonzero integer \(2sN_E(N_E^2-s^2)\), the entire reduced denominator of \(\mathcal T\) is exactly the **square of the outside part of \(d\)**. Indeed
\[
           \mathcal T=\frac{2(N_E+N_F)(N_E N_F-s^2)}{s(N_E-N_F)^2};
\]
at any such prime dividing \(d\), both numerator factors are units by substituting \(N_F=N_E\). Conversely no outside prime can enter its denominator otherwise. As a separate conditional receiver, knowing the **denominator alone** with the whole first real shore reads \(d\) up to \(M^{o(1)}\) choices: the outside part is fixed, and the number of polynomial-height integers supported on the known polynomial-height early integer is \(M^{o(1)}\). For example use Rankin with arbitrary fixed exponent \(\epsilon>0\); \(\omega\) of the known integer is \(O(\log M/\log\log M)\), so the finite Euler product costs \(M^{o(1)}\) for each fixed \(\epsilon\). Then exact \(N_F\) reads the other shore. This does not supply the denominator or bound the number of moving trace values.

[Regression](../experiments/check_support_cm_abel_trace_price.js) uses actual signed pairs for fixed nonpure and pure cubics and checks the trace/cubic identity, exact unknown-lag divisor reconstruction in both orientations, and the true square pole/denominator law. The theorem gives a genuinely lower-dimensional receiver with no lag, but an unrestricted upper still requires an aggregate price for the late exact \(\mathcal T\) or its prime names.
