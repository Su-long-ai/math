# True low and high cubic carries on a raw digit grid

**Proved for an explicitly supplied raw grid; the unrestricted eighth moment remains OPEN.** Fix an integral cubic \(f\), \(U,V\ge1\), and an integer \(D>2U\). Let the true root set be any subset of \(\{u+Dv:u,v\in\mathbb Z,\ |u|\le U,\ |v|\le V\}\), with \(n\) actual roots and arbitrary complex weights \(w_x\). Uniformly for each prescribed integer score defect (including zero), the absolute value of its eighth-moment Fourier coefficient is bounded by
\[
 O_{f,\epsilon}\!\left(
  (UV)^{1+\epsilon}\!
  \left(1+\frac{U^3}{D}\right)\!
  \left(1+\frac{UV^2}{D}\right)
  \left(\sum_{x\in A}|w_x|^2\right)^4\right).
 \tag{1}
\]
In particular \(UV\lesssim n\), \(U\asymp V\), and \(D\gtrsim n^{3/2}\) give the target \(n^{5+o(1)}\), with the critical raw height \(M\asymp n^2\) allowed. This is a **raw** rectangular address, not a restriction that the scalar scores lie in physical rows. Holes in the grid are allowed; no synthetic root may receive weight.

## 1. Two separate exact readings from the same octet

Write \(f(z)=az^3+bz^2+cz+d\), \(a\ne0\), and use \(\Delta\) for the sum on the four positive slots minus the sum on the four negative slots. Each actual \(x\) has a unique indicated address \((u,v)\) since \(D>2U\). For the prescribed true score defect \(C=\Delta f(x)\),
\[
 \begin{aligned}
 f(u+Dv)
   &=a D^3 v^3+D^2(3au+b)v^2+D(3au^2+2bu+c)v+f(u),\\
 \Delta f(u)&\equiv C\pmod D .
 \end{aligned}
\]
The second relation gives \(O_f(1+U^3/D)\) **integer** possibilities for the true \(\Delta f(u)\). The exact expansion gives
\[
 \left|\Delta v^3-\frac{C}{aD^3}\right|\ll_f\frac{UV^2}{D}.
 \tag{2}
\]
Indeed the other terms, divided by \(D^3\), cost \(O_f(UV^2/D+U^2V/D^2+U^3/D^3)\), and the first dominates because \(U,V\ge1\) and \(D>2U\). Thus the second menu contains only \(O_f(1+UV^2/D)\) integers, even for off-zero \(C\). These are readings on each actual octet, not lifts guessed from its crossed partner, and we may upper-bound by all genuine tuples consistent with the two readings.

For each menu pair use the trigonometric polynomial
\[
 G(\alpha,\beta)=\sum_{u,v}|w_{u+Dv}|\,
                    e(\alpha f(u)+\beta v^3)
\]
where \(w=0\) at unused addresses. The absolute value of the corresponding signed coefficient of \(|G|^8\) is at most its zero coefficient, \(\int_{\mathbb T^2}|G|^8\). Using positive weights only enlarges the original shifted sum.

The one-dimensional weighted estimate [Hughes–Wooley, IMRN (2022), Theorem 1.2 and equation (4.2)](https://doi.org/10.1093/imrn/rnab113) gives
\[
 \left\|\sum_{|t|\le H} b_t e(\theta P(t))\right\|_{8}
  \ll_{P,\epsilon} H^{(1+\epsilon)/8} \left(\sum_t|b_t|^2\right)^{1/2}
\]
for a fixed integral cubic \(P\). Tensor it without requiring product weights. At fixed \(\beta\), apply the estimate to the \(u\) sum. Bound the \(L_\beta^4\) norm of the resulting sum of absolute squares by the sum of their \(L_\beta^4\) norms. Apply the same estimate to the \(v\) sum at each \(u\). This gives \(\|G\|_8^8\ll_{f,\epsilon}(UV)^{1+\epsilon}\|w\|_2^8\). Multiplying by the two menu cardinalities proves (1).

## 2. Actual repeated digits and a small rational raw offset

The same argument iterates for \(\sum_{j=1}^s D_j u_j\) with \(D_1=1\), \(|u_j|\le U_j\), \(R_{j-1}=\sum_{i<j} D_iU_i\) and \(D_j>2R_{j-1}\). For fixed \(s\), the bound is
\[
 \ll_{f,\epsilon,s}\left(\prod_{j=1}^s U_j\right)^{1+\epsilon}\|w\|_2^8
 \prod_{j=2}^s\left(1+\frac{R_{j-1}^3}{D_j}\right)
               \left(1+\frac{R_{j-1}U_j^2}{D_j}\right).
 \tag{3}
\]
Apply the top-cut argument to the actual \(x=x_{\mathrm{low}}+D_su_s\), then each true integer defect of \(f(x_{\mathrm{low}})\) is an input to the next cut. The final tensor uses \(f(u_1)\) and the actual \(u_j^3\) for \(j\ge2\), decoupled with the same weights; no independence of the digit occupancies is assumed.

For the two-digit case one can also tolerate a small-rational offset, which is not an arbitrary affine translation. Suppose \(x=t_0+u+Dv\), \(|t_0|\le C_0DV\), and there are fixed integers \(q\ge1,p\) with \(|qt_0-pD|\le qU\). Multiply the true physical input by \(q\):
\[
 qx=(qu+qt_0-pD)+D(qv+p),\qquad P_q(qx)=q^3 f(x),
 \quad P_q(y)=q^3 f(y/q).
\]
The new digit widths are \(O_{C_0}(qU),O_{C_0}(qV)\), with \(P_q\) an integral cubic for fixed \(q\). Its score defect is exactly \(q^3 C\), no approximated phase. Apply (1) if \(D>4qU\). This covers for instance \(\lfloor D/2\rfloor\) offsets using \(q=2\). No conclusion is claimed for an arbitrary remainder \(t_0\bmod D\) near scale \(D\), or for a subpower-growing denominator without tracking the weighted constant.

## 3. Boundary and finite check

The ordinary interval (or one-digit cube stock) has \(T_8\gg n^5\), by Cauchy--Schwarz over a four-score range of size \(O(n^3)\). Thus it would be false to claim a fixed-power gain over the right scale from integer carries alone. The balanced two-digit case above is not asserted to achieve fifth scale from below; the mixed terms omitted in (1) can decrease the actual count further.

The [finite check](../experiments/check_astra63_raw_digit_grid_cubic_tensor.py) is run only on this project’s GitHub Actions. It enumerates actual four-root score sums and their real bivariate or trivariate integer reading tags, checking both centered and off-zero defect menus for pure and nonpure cubics, including a translated two-digit case via the exact multiplier. Nothing turns a finite count into the analytic tensor estimate, and no such raw grid is currently supplied for a general original excess.


At deliberately smaller pitch there are genuine nonzero carries even in the central fibre. For \(f(x)=x^3,D=5,U=2,V=3\), the true identity \(1^3+12^3=9^3+10^3\), padded by two common roots on both sides, has address differences \(\Delta u^3=10\) and \(\Delta v^3=-8\). Thus it is essential to retain the actual two menus rather than replace both by zero. The earlier ten-fixture baseline is [run 48991964153, job 150688353982](https://github.com/Su-long-ai/math/actions/runs/48991964153/job/150688353982): the centred and off-centre checks passed, including three nonpure and pure polynomial families, holes, a true three-digit grid, and the exact \(q=2\) regrid.
