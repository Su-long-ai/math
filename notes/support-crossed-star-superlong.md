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

The companion [regression](../experiments/check_support_crossed_star_superlong.js) checks the exact ratios with parallel and primitive synthetic Laurent targets along the equality and strict cases, and the literal \(1/z\) anchor coefficient. It is a formal boundary check, not a claim of weighted extraction.
