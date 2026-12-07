# A literal two-recut quadratic word is group convolution on its raw-moment block

**Main scalar cubic bound OPEN.** This is a genuine quadratic-character receiver, conditional on the two real quartets sharing an actual \((h,Q,C)\) residue block. It is not a supplier of that block, not an above-self signed lower, and not a claim that a prime dividing the original score lag also divides the crossed score lag. On the original assigned-prime graph a stronger bounded fibre already pays this particular extra match, as explained below.

Work over \(\mathbb F_p\), \(p>3\), with centered \(f(X)=X^3+\kappa X\), retaining actual integer root tuples via their same fixed physical residue charts wherever applicable. Write the true quartet \(E=(x,y,X,Y)\), with plus roots \(x,Y\) and minus roots \(y,X\), and use its two actual pairings
\[
   j=x-y,\quad r=X-Y,\qquad A=x-X,\quad B=y-Y.
\]
Then \(h=j-r=A-B\), \(Q=x^2+Y^2-y^2-X^2\), \(C=f(x)+f(Y)-f(y)-f(X)\). Assume the displayed gaps and \(h,C\) are units on the live chart. The exact physical overlap identity in [the raw-moment note](support-original-raw-moment-curve-resultant-price.md) gives
\[
   K_4=j r A B=(3Q^2+h^4+4\kappa h^2-4Ch)/12 .
\]
Set \(u=j/h,\ v=A/h,\ a=2u-1,\ b=2v-1,\ w=Q/h^2\). Each actual \((h,Q,C)\) block maps into the same curve
\[
                  (1-a^2)(1-b^2)=c,\qquad c=16K_4/h^4\ne0,       \tag{1}
\]
and \(a,b\ne\pm1\). The full raw residue quadruple is read from \((a,b,h,Q)\), since
\[
   x/h=(w-1+2u+2v-2uv)/2,\quad y=x-j,\quad X=x-A,\quad
   Y=x+h-j-A.                                                     \tag{2}
\]
Thus a genuinely signed-raw-injective physical dictionary contributes at most one actual row per allowed residue state, rather than just one invented complete-field vector.

## 1. The exact recut product and the kernel

For an actual target \(F\) at the same \((h,Q,C)\), write its corresponding gaps \(k,s,A_F,B_F\), avoiding the use of \(s\) for the raw \(h\). The ordinary numerical word and its actual recut numerical word are
\[
 \begin{split}
 I(E,F)&=C(j-r)ks(k-s)(jk-rs),\\
 \widetilde I(E,F)&=C(A-B)A_FB_F(A_F-B_F)(A A_F-B B_F).
 \end{split}
\]
The first agrees with the literal word on the [native chart](https://github.com/Su-long-ai/math/blob/9e5f7cf4/checkpoints/original-two-common-integer-native-terminal-high-trace.md); the second is its raw role permutation, not a free frequency. Products under the quadratic character \(\chi_p\), extended by zero, satisfy
\[
  \chi_p(I\widetilde I)
        =\chi_p(K_{4,F})\,\chi_p((a_E+a_F)(b_E+b_F)).               \tag{3}
\]
Indeed \(jk-rs=h_Eh_F(u_E+u_F-1)\) and the crossed factor is \(h_Eh_F(v_E+v_F-1)\). All remaining factors except \(K_{4,F}=ksA_FB_F\) are squares, including the denominator 4 from changing coordinates. The factor \(\chi_p(K_{4,F})\) is unary; on a fixed block it is even constant. Formula (3) says nothing about the sum of the two **additive** ports or about Mellin orders other than the same quadratic one in both factors.

We show that the matrix \(L_E(F)=\chi_p((a_E+a_F)(b_E+b_F))\) on all allowed field states in (1), restricted to arbitrary actual vertex sets, has \(\ell^2\)-operator norm \(O(\sqrt p)\), uniformly in the block. This bound concerns a vertex restriction and separable vertex weights. Pair-dependent subsequent masks do not preserve an operator bound automatically.

## 2. Smooth blocks are literally the Edwards group

Suppose \(c\ne1\). The smooth projective \((2,2)\) curve (1) has genus one; in the affine chart a singularity would have \(a=b=0,c=1\), and the four infinity points are smooth because \(c\ne0\). It is geometrically integral: solving for \(b^2\) gives a rational function in \(a\) with simple poles at \(a=\pm1\). Introduce its Edwards coordinates \(\alpha=1/a,\ \beta=1/b\), so
\[
                     \alpha^2+\beta^2=1+(1-c)\alpha^2\beta^2.
\]
Take the original point \(O=(a=\infty,b=1)\) as identity, and put \(T=(a=\infty,b=-1)\), \(P_0=(a=1,b=\infty)\). The involutions \(\sigma_a(a,b)=(-a,b)\), \(\sigma_b(a,b)=(a,-b)\) each have fixed points; an involution of a smooth elliptic curve with a fixed point is inversion followed by a translation. Thus \(\sigma_a=-\mathrm{id}\), \(\sigma_b=T-\mathrm{id}\), and their product is translation by the rational nonzero two-torsion \(T\). Since \(P_0\) is fixed by \(\sigma_b\), \(2P_0=T\). The fourth infinity point is \(-P_0\). In particular no hypothesis that a finite square root in the affine chart is rational is needed.

Let \(D_\infty\) be the sum of these four actual infinity points, and take the rational functions
\[
   R=\frac{\alpha}{1-\alpha},\qquad
   D=\frac{(1-\alpha)(1+\beta)}{\alpha\beta},\qquad
   \operatorname{div}R=(O)+(T)-2(P_0),\qquad
   \operatorname{div}D=2(T)+2(P_0)-D_\infty.                     \tag{4}
\]
For example \(1-\alpha\) has a double zero at \(P_0\), and \(1+\beta\) a double zero at \(T\), by the Edwards equation; at any poles of \(\alpha\) or \(\beta\) the displayed ratios are regular and nonvanishing unless the other coordinate is an already listed point. This verifies (4), also from degree and the three/four indicated vanishing orders.

For a physical finite \(E\) with \(a_E b_E\ne0\), if \(l_E(F)=(a_E+a_F)(b_E+b_F)\), then
\[
      \operatorname{div}l_E=(-E)+(T-E)+2(E+T)-D_\infty .
\]
The two signs flip each coordinate separately, and the simultaneous sign flip is the unique shared zero, with order two. At each original infinity exactly one factor has a simple pole and the other is a nonzero constant. Subtract the divisors of \(R(E+F)\) and \(D(F)\); the result is twice the principal divisor
\[
                          (E+T)+(P_0-E)-(T)-(P_0).
\]
It is principal by the elliptic group law and has a rational function representative over \(\mathbb F_p\) since the divisor is rational. Thus, outside a bounded set per row or column, the quadratic kernel is \(\chi_p(R(E+F))\) times unary factors. One can also read the row factor explicitly: the ratio of \(l_E(F)\) to \(R(E+F)D(F)\) tends to \(D(E)/2\) as \(F\to O\). The principal half-divisor function is a unit at \(O\) for the admitted \(E\), so its square has no effect. Hence
\[
             \chi_p(l_E(F))
                 =\chi_p(D(E)D(F)/2)\,\chi_p(R(E+F))              \tag{5}
\]
at all nonexceptional finite points.

The exceptional \(F\)'s in the divisor comparisons are values at finitely many translates/negations of \(E\) or the already removed fixed infinity points. This gives bounded row **and** column degrees, so their correction has \(O(1)\) Schur norm. The finitely many finite states with \(a=0\) or \(b=0\) cost \(O(\sqrt p)\) by Frobenius, since the field curve has \(O(p)\) states. On the rest (5) is group convolution on \(\mathcal E(\mathbb F_p)\), composed with inversion and unary signs. For each group character \(\eta\), the Fourier multiplier is
\[
                      \sum_{Y\in\mathcal E(\mathbb F_p)}
                                  \eta(Y)\chi_p(R(Y)).
\]
Use the rank-one character local system of the finite étale Lang map for \(\eta\), even when \(\eta\) has a \(p\)-part, and the tame quadratic Kummer local system of \(R\). At \(O,T\) the latter is ramified with odd order; the unramified Lang factor cannot cancel it. The compactly supported top cohomology vanishes and the Betti number is bounded by the fixed genus and three punctures (extend the bounded finite exceptions by zero). The Weil bound is \(O(\sqrt p)\) uniformly in \(\eta\). This is the claimed matrix norm, not just a row Gram \(p^{3/4}\) bound.

## 3. The singular block is the actual one-dimensional torus

For \(c=1\), the finite node \((0,0)\) is one state; pay its row/column by Frobenius. The remaining points in (1) with finite \(a,b\) have neither zero and map by \((\alpha,\beta)=(1/a,1/b)\) to \(\alpha^2+\beta^2=1\). Let \(z=\alpha+i\beta\), where \(i^2=-1\), and use the split or nonsplit norm-one torus as appropriate; \(W=zz'\) is the genuine torus group product. Then
\[
 (\alpha+\alpha')(\beta+\beta')
               =\frac{(z+z')^2}{W}\,\frac{W-W^{-1}}{4i}.
\]
The factor \((\alpha\alpha'\beta\beta')^{-1}\) converting this to \(l_E(F)\) is unary. Split case: the first factor's quadratic sign is \(\chi_p(z)\chi_p(z')\) off \(z'=-z\). Nonsplit case: put \(\tau=z/z'\); the first factor is \(\tau+2+\tau^{-1}\). Choose \(l\) with \(l^2=\tau\) over \(\mathbb F_{p^2}\). Then \(\operatorname{Norm}(l)=\tau^{(p+1)/2}\); if it is \(1\), \(l+l^{-1}\) is a base-field square root of the factor; if it is \(-1\), that root is in the trace-zero line and the factor is nonsquare unless zero. Thus its sign is the product of the two torus quadratic characters, again unary. The isolated \(z'=-z\) graph costs \(O(1)\). The remaining kernel is group convolution of \(\chi_p((W-W^{-1})/(4i))\), with simple geometric zeros at \(W=\pm1\). Lang character factors are unramified there and the same tame Weil bound gives \(O(\sqrt p)\) for every multiplier. This proves the claim for \(c=1\) as well.

## 4. At the original assigned prime the full matched block is smaller

The upper score on the actual quartet is already present on the native graph. From (2),
\[
     \frac{G}{h^3}
        =u\left[3\left(\frac{w}{2}+\frac{b(1-a)}4\right)^2+
                         \frac{u^2}4+\frac{\kappa}{h^2}\right].   \tag{6}
\]
At either infinity direction \(a=\infty,b=\pm1\), its leading term is \(a^3/8\), so it is nonconstant on the geometrically irreducible curve, including \(c=1\) (the simple-pole nonsquare argument for \(b^2\) is unchanged). A fixed \(G\) residue therefore leaves \(O(1)\) field states by bounded-degree intersection. The true raw dictionary and (2) make these \(O(1)\) actual target choices, with no degree-of-height estimate or random target completion. Hence on an original bank with genuine \(p\mid G(E)-G(F)\), the *additional simultaneous* \((h,Q)\) match at that same \(p\) costs at most \(L N U P w_0^2\ll LW/R\) in the notation of the [true singly assigned bank](https://github.com/Su-long-ai/math/blob/95d69b746/checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md), because each fixed actual source and prime has only \(O(1)\) such true targets. No analogous improvement is asserted at an unrelated prime without that \(G\) match.

The genuinely oscillatory \(O(\sqrt p)\) convolution bound of §§1–3 is therefore useful as a separate auxiliary-prime receiver without a hard \(G\) co-bin. At the original assigned prime the bounded physical fibre is stronger. Neither conclusion supplies either match from a positive scalar excess, transports the old additive phase, or turns a changed recut into a valid new native divisor event.

[Exact recut convolution regression](../experiments/check_native_two_recut_edwards_convolution.js): 1,205,920 smooth Edwards gauge checks, 23,856 singular torus pairs split across both field types, and 240,834 native score fibres (largest observed six). Finite group fixture coordinates use the original [Bernstein–Lange Edwards addition law](https://eprint.iacr.org/2007/286.pdf). The square-root estimate is the analytic consequence of the established kernel identity and the Lang/Kummer character-sum argument, not a numerical fit.

## 5. A different native view without the (h,Q) co-bin: normalized ports and true depth

At fixed **native** \(G,C\) with \(C\ne0\), still keep the live physical gaps and ambient raw residue injection. The pair of normalized recut ports \((a,b)\) alone has at most six raw residue lifts, even if \(h,Q\) are not fixed. To see this put \(u=(1+a)/2,\ v=(1+b)/2,\ z=x/h\). Direct cubic subtraction cancels the common \(3z^2+\kappa/h^2\) term in
\[
 \begin{split}
  G/(u h^3)&=3z^2-3uz+u^2+\kappa/h^2,\\
  G/u-C&=h^3\big(Lz+B_0\big),\\
  L&=3(1-u)(2v-1),\qquad
  B_0=u^2-u^3-v^3-(1-u-v)^3.
 \end{split}
\]
If \(L\ne0\), solve \(z\) as an affine function of \(h^{-3}\). In the first equation, clearing the negative powers in \(G/u=h^3(3z^2-3uz+u^2)+\kappa h\) gives degree at most six in \(h\), with nonzero constant term \(3[(G/u-C)/L]^2\) if \(G/u\ne C\). If \(G/u=C\), the solution \(z\) is constant and the remaining equation has nonzero constant term \(C\), so there are again only boundedly many \(h\). If \(L=0\), since \(u\ne1\) we have \(v=1/2\) and \(B_0=-(2u-1)(u-1)/4\). The only further zero \(u=v=1/2\) forces raw repeats \(y=X,Y=x\), impossible on the real private chart. Thus \(h^3\) is fixed and the first equation reads at most two \(z\)'s. In all cases all raw residues are then determined by their normalized gaps.

At this native \((G,C)\) block the two numerical recut words with **independent nonprincipal multiplicative characters of any orders** factor into unary gauges times
\[
                    \chi_1(a_E+a_F)\chi_2(b_E+b_F).
\]
Indeed \(jk-rs=h_Eh_F(a_E+a_F)/2\), and the crossed factor is the corresponding expression in the \(b\)'s. On the complete \(\mathbb F_p^2\) state space the two Paley convolution matrices have norm \(\sqrt p\) each by the elementary nonprincipal Gauss sum; tensoring gives norm \(p\). The bounded six-to-one physical lift preserves this order for raw-injective vertex inventories. This entire-complete-plane \(p\) bound is distinct from the sharper \(\sqrt p\) quadratic bound on a fixed raw-moment curve, and can be trivial at the superlinear assigned-prime width \(R\). Combining it with a large-atom small-prime inventory requires its own actual pushed-forward weights. No additive \(H'\) factor is included.

Finally for the genuine four-output map \((x,y,X,Y)\mapsto (G,C,h,Q)\) on centered \(f=x^3+\kappa x\), the exact Jacobian determinant is, up to sign,
\[
 6 j r\big((x+y)(3XY-\kappa)-(X+Y)(3xy-\kappa)\big).                \tag{7}
\]
This follows by signed column normalization and subtracting the first score row from the second. The two elementary minors for the first chord are \(f'(x)-f'(y)=3j(x+y)\) and \(y f'(x)-x f'(y)=j(3xy-\kappa)\); the second chord is the same. This proves (7) including its coefficient. On the fixed far one-sign tail, a genuinely zero determinant means equality of the two rational quantities
\[
                         \lambda=(3xy-\kappa)/(x+y)
                                 =(3XY-\kappa)/(X+Y).
\]
Once the actual first chord is known, the second satisfies
\[
                        (3X-\lambda)(3Y-\lambda)=\lambda^2+3\kappa.
\]
The RHS is nonzero on the far tail, since otherwise one of \(X,Y\) would be a bounded fixed root. Clearing the polynomial-height denominators and taking signed divisors gives \(L\) second chords per first chord, so all such critical actual rows number \(Ln^2\) globally. If paired with any physical opposite row at the same exact \(C\), this is \(Ln^4\) by choosing the opposite first chord then using the actual binary divisor bound on the other. Thus the genuine exact exceptional branch is paid before any reference to primes.

For a surviving row the nonzero integer Jacobian has \(L\) possible actual large assigned prime divisors. Each such prime permits only \(LR\) actual opposite neighbors, so the lost original weight on the singly assigned bank is at most \(LW/P\), simultaneously on both roles. This is an early-row deletion, not a typical-independent-prime assertion. On the same now-regular actual prime chart, fixed labels \((G,C,h,Q)\bmod p^m\) for any \(m\ge1\) have uniformly \(O(1)\) raw residue solutions among the good roots: the bounded base fibre of §4, with the inverse Jacobian giving a unique multivariate Hensel lift at every successive digit per base state. This is a depth receiver; it does not supply same labels at that depth and does not bound the raw weight of a base residue class at a distinct small prime.
