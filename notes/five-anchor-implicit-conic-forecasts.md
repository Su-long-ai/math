# Five-anchor implicit conic forecasts, including the virtual-point branch

**An absolute \(M^\eta n^5\) marked cut for supplied conics, not a proof that any conic is forced.** Fix four actual source roots, and hence the nonzero exact score \(d\) of the partner block \((a,b;c,e)\), and expose one actual negative partner root \(c\). An arbitrary supplied list of \(J\) nonzero total-degree-\(\le2\) polynomials in the actual integer labels \((H,Q)\) costs \(O_\eta(M^\eta(1+J)n^5)\) in the full comparison. The same holds in the sheared coordinates \((H,Q-\lambda H^2)\) for any supplied polynomial-height rational \(\lambda\). This includes genuine implicit weighted quartics in the original coordinates. There is **no** one-sign or long-root requirement for the conic cut.

Use the notation of the [rational forecast note](five-anchor-rational-square-forecasts.md). Write \(P(w)=\alpha w^3+\beta w\), \(\alpha\ne0\), \(k=\beta/\alpha\), \(d_0=d/\alpha\) and
\[
 D(H)=D_c(H)/\alpha=-H^3-3cH^2-(3c^2+k)H+d_0,\quad U=a+b.
\]
All normalized quantities have polynomial height in \(M\). For \(L=H^2+2cH\) and \(R=Q-L\) the exact identities are
\[
                    R=-2(a-e)(b-e)\ne0,\qquad RU=2D(H)/3 .
\]
All arguments count actual distinct roots. Fixed nonzero \(R,d,c\) gives divisor-many actual completions: factor the two gaps \(a-e,b-e\), then solve the genuine cubic of leading coefficient \(\alpha\) in their common translation \(e\). At a fixed \(H\) in the irreducible-\(D\) branch, the integer \(R\) divides \(2D_c(H)\ne0\), so fixed \(H,d,c\) is also thin.

We can assume \(D\) irreducible over \(\mathbb Q\). Otherwise \(D_c\) has a rational root \(H_0\) with denominator dividing \(\alpha\), and \(P(c+H_0)-P(c)=d\ne0\). With \(u=\alpha(c+H_0)\), \(v=\alpha c\), this is the integral difference of \(u^3+\alpha\beta u\) and \(v^3+\alpha\beta v\) at score \(\alpha^2d\), hence it gives divisor-many actual \(c\)'s per source block. Then choose one other actual root; the remaining opposite-sign binary completion costs divisor-many at nonzero score and, at zero score, is a fixed definite binary norm since the two roots are distinct. The zero norm value itself has no such distinct roots. Thus the reducible-\(D\) branch costs \(O(M^\eta n^5)\) once globally, independently of the lists. In the irreducible branch \(U=0\) is impossible. No positivity is used for the triple-completion arguments here.

## 1. All lower \(Q\)-degrees and nonresonant conics

Put \(Y=Q-\lambda H^2\), \(\mu=1-\lambda\), and \(L_\mu=\mu H^2+2cH\); then \(Y-L_\mu=R\). It suffices to consider rational supplied polynomials \(F(H,Y)\) with polynomial-height coefficients. Even for a real conic in these coordinates, the actually occupied integer or fixed-denominator evaluation rows have a nonzero rational nullspace vector of polynomial height by bounded minors; the rational replacement covers every original completion.

A nonzero polynomial in \(H\) alone gives a bounded \(H\)-list. For \(F=f_1(H)Y+f_0(H)\), \(\deg f_1\le1,\ \deg f_0\le2\), treat the bounded list \(f_1(H)=0\) by fixed \(H\). Else it is a rational graph. The rational forecast lemma uses only integrality of \(R\) and \(U\): if either reduced denominator is nonconstant it divides a fixed nonzero eliminant, and if both are polynomials their product is a constant times the irreducible \(D\), so one is constant. Constant \(R\) is thin. The only other possible graph would have constant nonzero \(U\), hence \(Y=L_\mu+2D(H)/(3U)\) of genuine degree three. This cannot equal a ratio with numerator of degree at most two and denominator of degree at most one.

For degree two in \(Y\), normalize
\[
              F(H,Y)=Y^2+(BH+C)Y+G(H),\qquad \deg G\le2.
\]
If \(D\nmid F(H,L_\mu)\), its specialization has nonzero resultant with \(D_c\). Clearing the supplied denominators, the integer \(R\) divides both the integral specialized value and \(2D_c(H)\); therefore \(R\) divides a fixed nonzero polynomial-height eliminant and completes the triple. When \(\mu=0\), the specialization is degree at most two, so the only other case is \(F(H,2cH)\equiv0\). Here the exact polynomial factors by \(Y-2cH=R\); the other linear factor yields \(R=-(4c+B)H-C\). Constant \(R\) is thin, and nonconstant linear \(R\) is coprime to the irreducible \(D\), so its divisor condition gives the same count.

## 2. The genuine conic through all three virtual points

Now \(\mu\ne0\), \(D\mid F(H,L_\mu)\). Comparing the \(H^4,H^3\) terms gives
\[
 F(H,L_\mu)=-(\mu^2 H+t)D(H),\qquad
                     t=\mu(4c+B)-3c\mu^2 .
\]
Expand \(F(H,L_\mu+R)=0\), divide by its actual nonzero \(R\), and insert \(RU=2D/3\). This gives
\[
 R+2L_\mu+BH+C-\tfrac32(\mu^2 H+t)U=0 .
\]
For \(V=3\mu U-2H\), substitute \(3\mu U=V+2H\) and multiply by \(2\mu(V+2H)\) to eliminate \(R\). The exact polynomial is
\[
\begin{split}
 0&=(\mu^2H+t)(V+2H)^2
      -2\mu(2\mu H^2+(4c+B)H+C)(V+2H)-4\mu^2 D(H)\\
  &=H\,P_2(V)+J_2(V),\\
 P_2(V)&=\mu^2V^2+(4t-2\mu(4c+B))V+4\mu\big(\mu(3c^2+k)-C\big),\\
 J_2(V)&=tV^2-2\mu C V-4\mu^2d_0 .
\end{split}
\]
In the original conic coordinates \(\mu=1\), \(t=B+c\), and \(V=3U-2H\) is an integer. For general rational \(\mu\), \(v=\operatorname{den}(\mu)V\) is an integer, so all subsequent univariate polynomials can be written in that integer variable with fixed polynomial-height denominators.

There is no common **rational** root \(V_0\) of \(P_2,J_2\): it would give an identity in \(H\) in the first displayed line, and at \(H=-V_0/2\) would force the rational root \(D(-V_0/2)=0\). Thus every actual \(H\) is \(-J_2(V)/P_2(V)\). After exact rational cancellation, either the denominator is nonconstant, or \(H\) is a constant since \(\deg J_2\le\deg P_2=2\). In the nonconstant case, use integer polynomials in \(v\) with coprime numerator and denominator. Integrality of \(H\) makes the denominator value divide the numerator value, hence a fixed nonzero resultant; each signed divisor gives at most two \(v\)'s. In the constant case use the fixed-\(H\) count. In both cases actual completions per supplied curve and five anchors are \(O(M^\eta)\). This proves the stated absolute global bound.

## 3. Equivalent affine-line chart for the partner triple

In the original coordinates \(\lambda=0\), put
\[
 V=3U-2H=U+2e+2c,\qquad
 W=3(H+c)U-2Q-2L=eU-(a-b)^2+4c^2 .
\]
The genuine resonant conics have the exact equivalent condition
\[
                         W=2C-BV .
\]
In particular every supplied nonvertical affine line in these real integer labels is thin: for any \(B,C\), the conic with
\(G(H)=-(H+B+c)D(H)-L(H)^2-(BH+C)L(H)\) has total degree at most two (its \(H^4,H^3\) terms cancel), and gives exactly that line on the genuine branch. A vertical line \(V=V_0\) is also thin: \(R=2D(H)/(V_0+2H)\) is integral, and the linear denominator is coprime to \(D\) because \(D(-V_0/2)\ne0\) for rational \(V_0\). A nonrational supplied line can be replaced by a rational one on its occupied integer points. This is not a statement that the chart has a short line covering.

## 4. A wider weighted-quartic subclass and an exact frontier

The same computation handles a useful larger double-leading family with \(\mu\ne0\): allow \(G(H)=g_3H^3+\cdots\) after the quadratic shear, retaining constant coefficient of \(Y^2\) and linear coefficient of \(Y\). This corresponds to weighted-degree four with a square at top weight, for weights \(\mathrm{wt}(H)=1,\mathrm{wt}(Q)=2\). In its resonant branch use instead \(t=\mu(4c+B)-3c\mu^2+g_3\). The transformed equation becomes
\[
                   A_*H^2+P_2(V)H+J_2(V)=0,\qquad A_*=4g_3,
\]
with the same \(P_2,J_2\) using this new \(t\). If \(g_3=0\) this is the preceding theorem. If \(g_3\ne0\), one further subclass is fully thin: \(J_2=\eta_0P_2+j_0\) for rational \(\eta_0,j_0\). Indeed
\[
 (2A_*H+P_2)^2-(P_2-2A_*\eta_0)^2=-4A_*(j_0+A_*\eta_0^2).
\]
A nonzero right-hand side gives a fixed integer difference of squares after clearing denominators, and hence only divisor-many \(V,H\). If it is zero the polynomial factors as \((H+\eta_0)(A_*(H-\eta_0)+P_2)\). The constant-\(H\) branch is done; on the other branch \(H(V)\) is a genuine quadratic polynomial. Then \(U(V)=(V+2H(V))/(3\mu)\) is quadratic too. A common factor of \(U(V)\) and \(D(H(V))\) would divide \(D(-V/2)\): modulo \(U(V)\) one has \(H(V)=-V/2\). This is impossible by irreducibility of that cubic. Now actual integer \(R=2D(H(V))/(3U(V))\) gives a fixed nonzero denominator resultant after clearing the lattice denominator of \(V\), so this last factor is thin too.

An unrestricted \(g_3\ne0\) need not yield a rational graph or a difference of squares with constant gap. For pure cubes the actual distinct positive roots \((a,b;c,e)=(1,2;3,4)\) give \(d=-82\), \(H=-4\), \(Q=-20\), \(V=17\) and irreducible \(D=-(H+3)^3-55\). The supplied polynomial
\[
                  F(H,Q)=Q^2-\tfrac{47}{9}H^3-29H^2+22H-\tfrac{1640}{9}
\]
contains this actual point and all three virtual points (take \(\mu=1,\ B=C=0,\ t=-20/9\)). The \(H\)-quadratic discriminant after elimination is
\[
  (9V^4-592V^3+10008V^2-63936V+351632)/9 .
\]
It has four distinct complex roots (the exact regression verifies its nonzero discriminant), so the eliminated curve is birational to a genuine genus-one quartic, not to a rational graph. This is a boundary of the rational-integrality argument, **not** a counterexample to a subpower integer point bound for this cubic or to the conjectural energy upper.

[Lean ring identity](../GoldbachResearch/FiveAnchorConicAlgebra.lean) and [exact symbolic/finite checks](../experiments/five_anchor_implicit_conic_checks.py) verify the shear cancellation and the genuine genus-one specimen.
