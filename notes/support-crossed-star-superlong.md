# Crossed-star rank one has no doubly superlong head-infinity place

This is an independent additional necessary condition for the true short crossed-star kernel. It does not require a two-long place on the other component, or degree/height bounds on the star curves. Use the same literal formula and true marked score equations as in [support-crossed-star-moving-pole-trace.md](support-crossed-star-moving-pole-trace.md), §1. Suppose the candidate star curve has a place \(z=\infty\) at which **each** of its two witness legs satisfies
\[
       \max(\operatorname{pole}(a),\operatorname{pole}(b))
                  >2\operatorname{pole}(z) .
\]
Then the literal kernel cannot be rank one on its product with any reference star curve with nonconstant head. This does not assert that the physical carrier supplies such a place.

More precisely, if both maximum pole sizes are merely \(\ge 2\operatorname{pole}(z)\), rank one would force the exact first-order rational identity below. It has only the two authentic individual source-gap observables and the two true anchor simple poles; it is **not** a bound for the equality case in itself.

## Literal one-witness expansion

Use \(w=(x,y)\) a generic bounded source (over the reference function field), with source gap \(r_w=x-y\) and \(Q_w\) nonzero. Let \(t=(a,b)\) be one of the candidate witnesses, carrying the actual score \(f(i)-f(z)\) or \(f(k)-f(z)\). At the chosen place, set \(e=\operatorname{pole}(z)>0\) and \(s e=\max(\operatorname{pole}(a),\operatorname{pole}(b))\). For \(s\ge2\) both endpoints have the same pole size, and \(b/a\) tends to a cube root of unity, by the exact cubic score. Write \(O_{>1}\) for terms of valuation strictly greater than \(e\), so they cannot contribute a \(1/z\) coefficient.

* **Parallel**, \(b/a\to1\). The raw gap \(r=a-b\) vanishes to order \((2s-3)e\) by \(rQ_t=f(\mathrm{anchor})-f(z)\). The literal switch denominator is
\[
      -2r_w a^2 -abr + O(a) + O(a r) + O(r)
\]
where the indicated errors have coefficients depending on the bounded source. Indeed its leading cubic term is \(-abr\); at \(r=0\) the coefficient at \(a^2\) is exactly \(-2r_w\) and changes in the remaining quadratic source terms contribute only \(O(ar)+O(r^2)\) (the \(r^2\) is absorbed for this vanishing gap). The ordinary factor is \(3r_wa^2(1+O_{>1})\), the head factor \(a^3(1+O_{>1})\). Therefore
\[
       \frac{\phi_w(t)}{-3a^3/2}
                    =1-\frac{r}{2r_w}+O_{>1}.                 \tag{1}
\]
* **Primitive**, \(b/a\to\rho\ne1\). The gap is a pole of size \(s e\). Put \(R_t=Q_t/r=(f(\mathrm{anchor})-f(z))/r^2\), vanishing to order \((2s-3)e\). The switch denominator is \(ab(b-a)+O(a^2)\) and the ordinary factor is exactly \(-rQ_w[1-(r_w/Q_w)R_t]\). Thus
\[
       \frac{\phi_w(t)}{Q_w a^2/b}
                    =1-\frac{r_w}{Q_w}R_t+O_{>1}.             \tag{2}
\]
The target-only normalizing factors retain their **full functions** \(a^3\) and \(a^2/b\), not just their leading coefficients. In particular fractional powers of the place parameter in these factors do not get mistaken for source-dependent first-order terms. The generic source need not be a physical constant specialization.

## Compare the exact anchor coefficient

For reference head \(j\), write \(R(l,j)=Q(l,j)/(l-j)\), \(\Delta=k-i\ne0\). Direct expansion of the literal anchor gives
\[
 \frac{A_j(z)}{(k-j)/(i-j)}
       =1+\frac{\eta(j)}{z}+O(z^{-2}),\qquad
 \eta(j)=R(k,j)-R(i,j)+(i-k)-\frac{2Q(i,k)}{k-i}.              \tag{3}
\]
For example the ratio of switch brackets has coefficient \(-2Q(i,k)/(k-i)\); the ratio of ordinary factors divided by its leading value has coefficient \(R(k,j)-R(i,j)+(i-k)\), from \(R(l,z)=-z-2l+O(z^{-1})\). No source specialization was used. The function \(\eta\) has distinct simple poles at the two regular anchor heads because \(R(l,j)=-j-2l-f'(l)/(j-l)\). It remains nonconstant after pullback by any nonconstant reference head.

After dividing \(T_J(L)\) by the product of the target-only factors in (1)–(2) and the source-only leading factors including \((k-j)/(i-j)\), the normalized function has constant term \(1\). A separable product would now be independent of \(J\), since its constant term already fixes the source factor. If both legs have \(s>2\), both correction terms in (1) and (2) have valuation \(>e\), so its coefficient of \(1/z\) is exactly \(\eta(j)\), a contradiction.

If one or both sizes equal \(2e\), put \(\mathcal L_t(w)=0\) for \(s>2\); for \(s=2\) put
\[
       \mathcal L_t(w)= -\frac{\lim(zr)}{2r_w}\quad\text{(parallel)},\qquad
       \mathcal L_t(w)= -\lim(zR_t)\frac{r_w}{Q_w}\quad\text{(primitive)} .
\]
Both indicated limits are nonzero at equality. Rank one forces the rational function
\[
         \eta(j)+\mathcal L_c(\beta)-\mathcal L_d(\alpha)
\]
to be constant on the reference curve. In particular any surviving equality-boundary component must express both simple anchor poles by the **original** opposite/ordinary source potential on at least one of its two unreplaced true witness chords.

## A strict improvement when only one leg has size \(2e\)

If one leg has \(s=2\) and the other has \(s>2\), \(s\ne5/2\), rank one is again impossible. Normalize the entire product as before. Since its constant term equals \(1\), it is exactly independent of the reference \(J\). Its normalized anchor factor is rational in \(j,z\), hence its coefficients lie in \(\bar k(j)\).

If the longer leg has \(s>5/2\), its normalized phase equals \(1\) up to valuation \(>2e\), because both \(s\) and \(2s-3\) exceed 2. If \(2<s<5/2\), the first correction on that leg occurs at relative order \(h=2s-3\) strictly between 1 and 2. Up through order 2 it is still exactly the correction term written in (1) or (2): all other terms have orders at least \(\min(s,2h)>2\). The short leg's correction at order 1 first shows its own \(1/r_w\) or \(r_w/Q_w\) to be rational in \(j\). Its full gap-dependent term therefore has all coefficients in \(\bar k(j)\), and it has no other source dependence below order 2 (as shown in (4)–(5)). At order \(h\) the longer leg's first correction must then also have coefficient in \(\bar k(j)\), so its \(1/r\) or \(r/Q\) is rational in \(j\) too. This accounts for **all** its terms through order 2.

In either case the normalized product identity, including fractional intermediate coefficients, now forces **all** short-leg coefficients through valuation \(2e\) in the candidate uniformizer to lie in \(\bar k(j)\). The generic coefficient field on the left is \(\bar k(C_J)\); the comparison through order \(2e\) can be solved on the right over \(\bar k(j)\).

Write \(w=(x,y)\) for the \(J\)-side source witness of that short leg, and \(D_w=f(x)-f(y)\). At the *opposite* actual anchor \(j=j_*\) its score is a unit, while \(\eta(j)\) has a simple pole.

* In the **parallel** case the coefficient at order \(e\) in (1) forces \(1/r_w\) rational in \(j\) and with a simple pole at \(j_*\). The literal second jet is
\[
 \frac{\phi_w(t)}{-3a^3/2}
   =1-\frac{r}{2r_w}+\frac{r^2}{4r_w^2}-\frac{x+y}{2a}
           +O_{>2}.                                            \tag{4}
\]
Here \(O_{>2}\) means valuation \(>2e\); \(r\) is the exact target gap, not replaced by its leading term. In fact the degree-one term of the switch at \(b=a\) is \(-r_w(x+y)a\). The errors from the other \(r\)-dependent quadratic terms divided by \(a^2\) have valuation \(>2e\), and the cubic correction \(abr\) may be divided by \(a^2\) with \(b/a\) replaced by \(1\) at this order. Thus (4) forces \(x+y\) rational in \(j\) as well, since \(a^{-1}\) has order exactly \(2e\). Both raw source endpoints are then rational functions of \(j\). At \(j_*\), the source has \(r_w\) of order \(1\) and \(Q_w=D_w/r_w\) of pole order \(1\). But two rational endpoints with vanishing difference, when unbounded and with the same leading term, give \(Q_w\) an even pole order (\(3\) times the square of their common leading term); if both are bounded, \(Q_w\) has no pole. Contradiction.

* In the **primitive** case the coefficient at order \(e\) in (2) forces \(r_w/Q_w=r_w^2/D_w\) rational in \(j\) with a simple pole at \(j_*\). The degree-two term of the original switch is exactly \((a+b)(ay-bx)\). Since \(b/a\) tends to \(\rho\) (\(\rho^3=1,\rho\ne1\)), the second jet is
\[
 \frac{\phi_w(t)}{Q_w a^2/b}
    =1-\frac{r_w}{Q_w}R_t
      -\frac{1+\rho}{\rho(\rho-1)}\frac{y-\rho x}{a}
      +O_{>2}.                                                \tag{5}
\]
This time the next term of the ordinary bracket is already the literal \(R_t\) with its known target coefficients. The displayed nonzero geometric constant forces \(\ell=y-\rho x\) rational in \(j\). Expressing the source endpoints using \(\ell\) and \(r_w\) gives
\[
 Q_w=A+B r_w,\quad A=\frac{3\ell^2}{(1-\rho)^2}+\kappa,\quad
 B=\frac{3(1+\rho)\ell}{(1-\rho)^2}.
\]
The \(r_w^2\) coefficient is zero by \((1+\rho)^2/(1-\rho)^2=-1/3\). Since \(r_w^2\) and \(D_w=A r_w+B r_w^2\) are rational in \(j\), a nonzero \(A\) implies \(r_w\in\bar k(j)\). Then \(r_w^2/D_w\) cannot have a simple pole at \(j_*\), where \(D_w\) is a unit. If instead \(A=0\) identically, \(\ell\) and \(B\) are constants, and \(D_w=B r_w^2\) is generically nonzero. This makes \(r_w^2/D_w\) constant, again contradicting its simple pole.

Both computations use the authentic direction of the short leg. No use of the other curve's infinity or smoothness outside the regular actual anchors is made. The remaining boundary with both legs at least 2 is now just \((2,2)\), \((2,5/2)\), and the interchange. Configurations with a smaller exponent are also still open.

The companion [regression](../experiments/check_support_crossed_star_superlong.js) checks the exact ratios with parallel and primitive synthetic Laurent targets along the equality and strict cases, the first and second source jets, and the literal \(1/z\) anchor coefficient. It is a formal boundary check, not a claim of weighted extraction.
