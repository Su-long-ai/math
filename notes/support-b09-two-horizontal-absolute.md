# Two fixed absolute horizontal products, without either vertical phase

Use \(f(z)=z^3+\kappa z\), the genuine \(\phi\), and two actual \(T\)-transitions \(E_i=(a_i,b_i)\) with \(a_i=(u_i,v_i),b_i=(U_i,V_i)\), as in the [native no-swap theorem](support-b09-native-no-swap.md). For the target \(F=(c,e)=((x,y),(X,Y))\), put
\[
                  W_i(F)=\phi(a_i;c)\phi(b_i;e).
\]
These are the **horizontal products**, not the complete \(\phi(a_i;b_i)\phi(c;e)/W_i\). In particular this proof does not require the source or the target vertical phases to be defined or live at the witnessing prime.

Over characteristic zero or characteristic \(>3\), fix \(\ell_0,\ell_1\ne0\) in the field. Keep the genuine score equation \(d(e)-d(c)=T\), which may be zero in the field, and the original horizontal factors live. Suppose fixed source scores, gaps and derivatives are nonzero. Then the live projection to the actual upper target chord \((x,y)\) of
\[
                      W_i(F)=\ell_i,\quad i=0,1
                      \tag{1}
\]
is non-dominant, outside the possible simultaneous raw equalities
\[
                         u_0=u_1,\qquad U_0=U_1
                         \tag{2}
\]
in the field. The proof does not require the score map to be injective within the finite field. For later true integer counting the raw equalities imply the parallel score equalities of the old pruning lemma. This is useful for a prospective supply of **absolute horizontal labels** or a chosen static horizontal spectral moment. It cannot be used for absolute labels of the complete checkerboard without separately fixing the target's vertical gauge.

## 1. Necessary pole shapes

Assume a dominant projection and pass to the generic \(x\)-field. Extend \(y=\infty\) to a place of the genuine component, normalized so \(y\) has order one. The cover in \(y\) is finite: on the fixed nonzero score curve of the lower chord, a single literal \(\phi(b_i;e)\) is a nonconstant function (at its parallel infinity it has a cubic pole). The upper first terms in (1) imply
\[
                 \phi(b_i;e)\longrightarrow c_i/Q(x,u_i),
                         \qquad c_i\ne0,\qquad i=0,1.             \tag{3}
\]
Both limits in (3) are finite nonzero in the \(y\)-valuation and nonconstant in \(x\).

Put \(I=d(e)\sim-y^3,\ k=X-Y,\ j_i=U_i-V_i,\ K_i=Q(U_i,V_i)/j_i\).
If the largest order of \(X,Y\) is one and both leading coordinates are nonzero, the two lower phases have order two. If \(Y=o(y)\), the tail-fast possibilities have phase of order at least \(3-\max(0,\operatorname{ord}_\infty Y)>0\), including a vanishing leading reference switch. If \(X=o(y)\) but unbounded, the lower phase has order \(2\operatorname{ord}_\infty X>0\) (literal switch leading \(XY^2\)). Thus at order one only a bounded head \(X\to\eta\), \(Y\sim\rho y,\rho^3=1\) remains.

If \(r=\operatorname{ord}_\infty X>1\), then \(X,Y\) have the same order. On the parallel chart \(Y/X\to1\), score equality gives \(\operatorname{ord}_\infty k=3-2r<1\). The reference determinant has order \(2r\); the reference switch has order at most \(2r+\max(3-2r,0)\), and the score factor has order \(3r\), so the phase poles. On the primitive chart \(Y/X\to\rho\ne1\), the ratio of the score factor to the switch has a finite nonzero limit. The determinant is exactly \(j_i(I/k-kK_i)\). For both phases to have finite nonzero limits the two terms in the determinant must individually balance, which forces \(r=3/2\) and \(K_0=K_1\). No branch existence is asserted here; both remaining cases will be excluded.

## 2. Bounded head

If \(\eta\ne U_i\), the first lower switch is \((\eta-U_i)Y^2\), and the first phase is \(j_iQ(\eta,U_i)\). If \(\eta\) equals one reference head \(U_i\) but not the other, the other phase has a constant limit (possibly zero), contrary to (3). If \(\eta=U_0=U_1\), write \(h=X-\eta\). When \(h\) is larger than \(1/y\) both limits are \(j_i f'(\eta)\); when smaller they vanish. If \(h\sim d/y\), their switch-leading term has coefficient \(d\rho^2-\rho f'(\eta)\) for both. A zero leading coefficient gives a pole from its nonzero score numerator, disallowed; otherwise both limits are in the fixed proportion \(j_1/j_0\). They cannot match (3) when the upper heads differ. The opposite case of both raw head coincidences is (2).

It remains to suppose \(\eta\) differs from both reference heads. The two limits are the quadratic values \(j_iQ(\eta,U_i)\). If \(u_0\ne u_1\), at least one of the two monic upper quadratics has a pole of its reciprocal at which the other is finite, or the pole orders at a common root differ. Indeed two distinct monic quadratics have distinct zero divisors. Extend such a place of the \(x\)-line. For either lower quadratic value to pole, \(\eta\) must pole, but then both lower values have exactly the same pole order \(2\operatorname{ord}_\infty\eta\); contradiction. This applies even when the two upper quadratics share one root because of a finite-field cubic score alias. If \(u_0=u_1\), then outside (2) the lower heads differ. Equality of the ratio of the two lower quadratics to a constant forces \(\eta\) to be constant, again incompatible with (3).

## 3. Fast primitive cancellation

Here \(r=3/2\), \(Y/X\to\rho\ne1\) and \(K_0=K_1\). Thus the two lower determinants are **exactly proportional** whenever live, and the first relative leading value is \(j_1/j_0\). When \(u_0\ne u_1\) the right ratio in (3) is nonconstant, so this is impossible. Assume \(u_0=u_1=u\), and first take \(v_0\ne v_1\). The upper relative function has a nonzero coefficient at \(y^{-1}\) or \(y^{-2}\). More precisely, set \(\Delta v=v_0-v_1\) and \(\Delta K_a=Q(a_0)/(u-v_0)-Q(a_1)/(u-v_1)\). Its normalized first coefficient is \(\Delta K_a-\Delta v\). Its second coefficient has leading term \(-2(\Delta K_a+\Delta v)x\) at \(x=\infty\). If the first vanishes, the second is therefore nonzero. These follow from the normalized upper determinants and switches with common head, as recorded in [the equal-upper-head test](support-b09-native-double-head-alias.md). Reversing the relative quotient changes the signs under comparison, never the first surviving order.

On the lower side the relative switch first correction is proportional to
\[
              \frac{(V_0-V_1)-\rho(U_0-U_1)}{X}.
\]
If nonzero it has order \(y^{-3/2}\), not either of the upper orders. If it vanishes, the lower relative correction is \(O(X^{-2})=O(y^{-3})\): \(Y/X-\rho=O(y^{-3/2})\) from the score \(I\sim-y^3\), and the lower score factors \(f(X)-f(U_i)\) have relative correction \(O(X^{-3})\). The common determinant factor cancels identically before any approximation, so no hidden term of order \(y^{-2}\) is discarded. This also contradicts the upper expansion.

Finally if \(a_0=a_1\) as field chords and \(b_0\ne b_1\), the exact relative lower constraint is a fixed rational fibre on the two-dimensional raw lower plane, independent of \(x,y\). It is a bounded-degree curve since \(\phi(b_1;e)/\phi(b_0;e)\) is nonconstant on the generic fixed-score curve (indeed on every nonzero score curve). Over any component of this fixed curve the pole of \(I\) requires an infinity place of that component. At each such place the finite limit of \(\phi(b_0;e)\), if any, lies in the algebraic closure of the fixed coefficient field and is independent of \(x\). This cannot equal the nonconstant limit required by (3). If both source chords agree the double alias (2) holds. This finishes the bounded-complexity non-dominance proof without selecting any vertical kernel, any reversed orientation, or a bounded-degree forecast for the actual points.

## 4. Physical scope

The two forward absolute horizontal prescriptions are now read by the same per-head proof as the [native relative receiver](support-b09-relative-three-reference.md): \(Ln\) at exact characteristic zero, \(LnB_p\) with cold raw buckets at one native \(p\), and \(L(n+n^2/R)\) for good composite product \(R\) with honest all-subproduct physical caps. The second step always reads the actual complementary nonzero integer score by divisors. On the hereditarily normalized original paired source, the double alias in (2) falls under the two-opposite-chord proof of the [native no-swap theorem](support-b09-native-no-swap.md). All weights and \(D\)-name multiplicities in that proof are unchanged.

Thus a same-roster absolute horizontal palette and its all-character second row-moment can be bounded without any vertical chart cuts at all, provided the **actual horizontal factors remain live** at every component used. For the fourth rectangle moment the target-dependent column gauge cancels, leaving relative horizontal labels rather than absolute ones; the two-reference conclusion here alone is not a bound for that relative statistic. No native absolute-horizontal lower, cutoff of the remaining horizontal masks, or scalar theorem is claimed.

[Regression](../experiments/support-b09-two-horizontal-absolute.js) checks the leading primitive relative switch correction and the first/second upper coefficient obstruction exactly in several fields.
