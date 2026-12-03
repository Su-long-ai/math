# Audit the true two-step interpolation and pay non-pure rows with a third genuine companion

This is an independent audit of the pure two-step norm recovery, plus a fixed-power non-pure fallback on the **same real two-line B10 cells**. The fallback does not close arbitrarily shallow non-pure two-line fans. A raw non-pure exact witness shows why simply deleting the extra curvature term is invalid; it is not an asymptotic counterexample to a stronger recovery theorem.

## 1. Exact two-companion interpolation and its pure exceptional polynomial

Fix a true base row of one lower column and true parameters \(0,u,v\) on its literal affine line. Both \(u,v\) are nonzero distinct integers, and \(u\mid d_1,\ v\mid d_2\) for the actual corresponding nonzero score changes \(d_1,d_2\). Use the literal score polynomial
\[
 G(T)=A T^3+B T^2+C T+G(0),\qquad
 A=a^3-b^3,\quad B=3(a^2x-b^2y),\quad C=3(a x^2-b y^2)+\kappa(a-b).
\]
The divided score measurements give \(Z,W\) by
\[
 d_1/u=Zu+W,\qquad d_2/v=Zv+W;
\quad Z=B+A(u+v),\quad W=C-Auv.
\]
\(Z,W\) really are integers on this branch. Write
\[
 T_0=u^2-uv+v^2>0,\quad C_0=2Z(u+v)+3W,\quad
 P(A)=T_0A^2-C_0A+Z^2.
\]
Then the exact identity, with \(L=a-b,\ K=bx-ay\), is
\[
       P(A)=B^2-3AC=9ab K^2-3\kappa A L .
\]
For the actual switched class \(D=\operatorname{sf}(-ab)\), write \(9abK^2=-D w^2\) with \(w\in\mathbb Z\). Thus in the **pure** case one norm has the known right side \(C_0^2-4T_0 Z^2\). The normalization of the two-term norm is
\[
 (2T_0 A-C_0)^2+4T_0 D w^2=C_0^2-4T_0 Z^2.
\]
If its right side is nonzero, this is an unconditional uniform quadratic norm bound (square factors of \(T_0D\) are absorbed into the second variable).

The bad right side is not allowed to vanish on an entire genuine column. For fixed nonzero \(u\) and actual true coefficients \(A,B,C\) with \(A\ne0\), set \(c=B+Au\). As a polynomial in the genuine second step \(v\), the right side has its \(v^4,v^3\) terms cancel separately. Its \(v^2\) coefficient is
\[
                  3A(3Au^2+4Bu+4C).
\]
If this vanishes, \(C=Au^2/4-cu\); under that relation its \(v\) coefficient is \(-3Au^2(c+Au/2)\). If that too vanishes, its constant coefficient is \(9A^2u^4/16\ne0\). Consequently there are at most two exact exceptional second steps on the same actual column for each first step, without assuming its \(t\)-interval is full. The further \(A=0\) case is one [constant gap](support-b10-fricke-reduced-denominator.md).

## 2. Non-pure correction and an actual failure of the uncorrected norm

For general fixed \(\kappa\) the norm is instead
\[
 (2T_0 A+3\kappa L-C_0)^2+4T_0 D w^2
                  =(3\kappa L-C_0)^2-4T_0 Z^2,\qquad L=a-b.
\]
Although \(L\mid A\), it was **not exposed by** \(u,v,d_1,d_2,D\). Normalizing the true two different primitive directions in the test below gives:
\[
 \kappa=21845,\quad (z_0,z_+,z_-)=(62,65,59),\quad (u,v)=(1,-1),
 \quad (d_1,d_2)=(101832,-98484),\quad Z=1674,\ W=100158.
\]
Here two different genuine lower columns with the same true score changes are
\[
\begin{array}{c|c|c|c|c|c}
 & (x,y) & (x_+,y_+) & (x_-,y_-) & (a,b) & (A,L,D)\\\hline
 1 & (14,71)&(25,75)&(3,67)&(11,4)&(1267,7,-11)\\
 2 & (101,63)&(110,74)&(92,52)&(9,11)&(-602,-2,-11).
\end{array}
\]
All fifteen literal nonhub root values are distinct, and the two horizontal levels are different. The correction terms are nonzero and different. Applying the pure completed-square identity to these actual rows fails; this does not disprove a subpower menu for the corrected equation. For instance knowing any menu of \(L\)'s would suffice by the fixed norm at each \(L\), but a menu has not been forced.

An algebraic sanity check excludes the simplest polynomial counterfamily at fixed data. If \(a,b,L,A,w\) are rational functions which are polynomials in one parameter, \(\kappa\ne0\), and the labels \(u,v,d_1,d_2,D\) are all fixed, then any nonconstant \(a,b\) with \(L\) nonconstant would have \(\deg A=\deg L+2\max(\deg a,\deg b)>2\deg L\) (use the positive leading form of \(a^2+ab+b^2\)). In
\[
                 -D w^2=T_0 A^2+(3\kappa L-C_0)A+Z^2
\]
comparison of leading terms gives \(w=c_0 A+R\) with \(\deg R\le\deg L\), including the case \(R=0\), since \(w+c_0 A\) already has full degree. Comparing degrees in the remaining equation then forces the coefficient of \(A\) to vanish and \(-D R^2=Z^2\). It follows that \(R\), then \(L\), is constant, a contradiction. Fixed nonzero \(L,D\) only give a fixed Pell equation in \(a+b\); over a polynomial parameter its nonzero constant factors force constant slopes. This is not a bound for arbitrary integer solutions of the corrected norm.

## 3. A third genuine companion gives all coefficients, for every fixed cubic

Retain the literal common top/hub and two actual lower lines. Call the companion count \(R\), not the total size of an unrelated carrier: each relevant original path must have at least \(R\) distinct actual other rows on **both of these same lines**, with the required original labels. Take ordered triples of such companions. For \(R\) of fixed-power size the divisor-sized one-slot multiplicities let us demand full required distinctness between their actual root slots, losing only \(O(R^2 M^{o(1)})\) choices per base. Full cross-row privacy is not needed for the raw upper, but is available when passing the qualified original family. In particular there are \(\gg R^3\) ways to forget the three chosen companions.

Expose a base and one companion in the visible lower column and the two corresponding literal free hub partners \(z_0,z_1\). Through the actually shared nonzero scalar this costs at most
\[
                   \sum_{d\ne0}r(d)V_d^\circ\le E_6
\]
before the top/hub are introduced. The two literal lower points determine the visible primitive direction and offset. Also \(C_{\mathrm{vis}}=G_{\mathrm{vis}}(0)-\varepsilon f(z_0)\) is now known. Let \(P_{\mathrm{vis}}=\max(|a_{\mathrm{vis}}|,|b_{\mathrm{vis}}|)\). The remaining visible rows lie on the actual plane equation
\[
                  G_{\mathrm{vis}}(T)-\varepsilon f(z)=C_{\mathrm{vis}},
                  \qquad |T|\ \text{in an interval of length }O(1+M/P_{\mathrm{vis}}).
\]
A constant coordinate has only divisor-many companion choices in the actual fan; \(a=b\) is the constant-internal-gap payoff. Otherwise \(A_{\mathrm{vis}}\ne0\) is not a rational cube, by exponent-three Fermat. The equation is irreducible over \(\mathbb Q(T)\): a rational-function root in \(z\) has no finite poles (the equation in \(z\) is monic up to sign), is affine by degree, and would give a rational cubic root of \(\varepsilon A_{\mathrm{vis}}\). If it splits geometrically the absolute Galois group is transitive on factors, so there are three conjugate affine lines, each obtained by the same polynomial-root argument over \(\overline{\mathbb Q}\). Genuine rational points sit in their bounded pair intersections. Otherwise [Chow–Dietmann, Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6), with the monomial \(z^3\), bounds the literal integer points by \(M^{o(1)}(1+M/P_{\mathrm{vis}})^{1/3}\). All genuine parameter values are integers by primitive direction, not rational denominators treated as integers. We may therefore expose the two further visible rows at cost \(M^{o(1)}(1+M/P_{\mathrm{vis}})^{2/3}\).

For the hidden actual lower column, the three distinct nonzero steps \(u_j\) divide the three now known nonzero scalar changes \(d_j\) (the visible rows determine them together with the true third chords). There are only divisor-many possible step triples; three values
\[
                         d_j/u_j=A u_j^2+B u_j+C
\]
determine all three coefficients by nonsingular interpolation. The nonzero integer \(A=a^3-b^3\) is now exact, so \(a-b\mid A\) and the accompanying quadratic determine the primitive direction at divisor cost. For its actual base coordinates solve
\[
        a^2 x-b^2 y=B/3,\qquad
        a x^2-b y^2=(C-\kappa(a-b))/3.
\]
Eliminating \(y\) gives the nonzero quadratic coefficient \(-a A/b^3\), hence at most two base choices. All three remaining actual hidden rows then follow. No switched class is needed in this hidden recovery.

Finally choose the real shared hub in at most \(n\) ways; the base and both known lower columns determine the shape and at most \(2U M^{o(1)}\) genuine top choices. This restores the original [positive preoriented budget](support-moving-ten-root-return-and-polarization-dispersion.md), not a weight-uncoupled count of unrelated line cells. The relative path bound against \(U E_8\) is consequently
\[
          M^{o(1)}\frac{n^2 (1+M/P_{\mathrm{vis}})^{2/3}}{\sqrt{E_8}\,R^3}.
\]
The \(n^2\) uses \(E_6\le M^{o(1)}n\sqrt{E_8}\). This is not the two-companion \(R^2\) budget.

## 4. Combined honest range at critical height

Suppose the original relevant path has at least \(R\) qualified companions on both lines as above, and the visible line's true gap-product class belongs to a menu of size \(Y\) exposed independently of that line's hidden target data (or simply \(|D|\le Y\), up to constant signed conventions). If its primitive height is at most \(B_0\), at each menu choice write the coprime axes \(a=A_0 s^2\), \(b=B_0' t^2\), with \(|A_0B_0'|=|D|\) for the signed squarefree representatives. The divisor choices and \(s,t\) lengths give at most \(M^{o(1)}B_0/\sqrt{|D|}\) primitive axes for that class, hence \(M^{o(1)}B_0\sqrt{Y}\) summed over the menu. Given the opposite lower column and the third chord this direction inventory decodes gaps then centers exactly as in the [single-pair budget](support-b10-dependent-cubic-directions.md#2-decode-the-actual-target-block-from-its-leading-class); the zero-terminal \(n^4\) branch is separately paid. In particular the small-pitch relative nonterminal cost is \(M^{o(1)} B_0\sqrt{Y}\,n^2/(R\sqrt{E_8})\).

At \(M\asymp n^2\), \(E_8\ge n^{5+\delta}\), choose \(B_0\asymp Rn^{1/2+\delta/2-\xi}/\sqrt{Y}\), for fixed small \(\xi>0\). On the high-pitch branch §3 has relative cost, when \(B_0\le M\), at most
\[
          M^{o(1)}Y^{1/3} n^{1/2-5\delta/6+2\xi/3} R^{-11/3}.
\]
If \(B_0>M\) there is no high-pitch branch after a harmless constant adjustment. Thus this pays non-pure two-small-\(D\) cells of actual available degree
\[
                      R \ge Y^{1/11} n^{(3-5\delta)/22+\eta}
\]
with any fixed slack \(\eta>0\) by choosing \(\xi\) and divisor tolerances small relative to \(\eta\), while also keeping an actual positive power-size companion pool. The bound is in terms of the **qualified \(R\)**, not an asserted equality between flagged degree and geometric row count; if a separate extraction proves that the same named full line cell has all original-compatible companions, one may insert its true count. It is an improvement on the simple degree-nine crossover, but not the required arbitrary shallow-\(R\) non-pure bound. In particular the stronger parent two-step pure proof cannot yet be transposed by pretending the extra \(3\kappa A L\) is known.

[Exact regression](../experiments/check_support_b10_nonpure_three_companion_interpolation.js) checks the real fifteen-root non-pure correction above, symbolic finite tests of the pure exceptional polynomial, and simultaneous exact coefficient recovery from literal three companion steps.
