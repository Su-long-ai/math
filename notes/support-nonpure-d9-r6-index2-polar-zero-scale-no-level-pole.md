# No pole of the physical level at the polar zero-scale D9 boundary

**Unrestricted scalar theorem OPEN.** On the retained nonpure D9 degree-six-sum index-two shape curve, let \(\rho=l^2/k^3=\ell^2/\kappa^3\) be the true normalized-level ratio. At every geometric place where the original \(\Delta\)-scaled \(m\) vanishes and another shape coefficient has a pole, \(\rho\) has **no pole**. This is a zero-scale boundary result, not an assertion about the entire shape curve or the original positive weights. We also isolate the only two finite-coordinate zero-scale boundary points that need a separate \(\rho\)-pole check.

## 1. Common local equations and a simple-root calculation

In the [zero-scale analysis](https://github.com/Su-long-ai/math/blob/1e1923aa264821427e6fb6e400a8277b70a491aa/notes/support-nonpure-d9-r6-index2-zero-scale-boundary.md#5-a-repeated-leading-sum-root-is-necessary-at-any-polar-exit), take the weighted scale that absorbs the largest pole. Use its resulting integral coefficients and suppress scale subscripts. Then \(m,\delta=12d+h\) vanish, \(r=s^3+ps+q\) is monic, and
\[
 Z=-3rS+Z_1,\qquad S=s-d+\delta/12,\qquad
 Z_1=c(s^2+2p/3)+bs.
\]
The reductions satisfy \(\overline Z=-3\overline r(s-\overline d)\), \(\overline Q=\overline r(s-\overline d)\), and \(\bar b=\bar c=0\). The previously proved repeated-root criterion says \(\bar r=(s-a)^2(s+2a)\) or \(\bar r=s^3\); in the latter case \(\bar d\ne0\). The actual equation and norm are
\[
 (s-d)Q(s)^2=\frac{4(l-Z^3-kZ)-m^3r^3-4mkr}{108r},
 \qquad \prod_{r(\zeta)=0}(X-Z_1(\zeta))=X^3+kX-l. \tag{1}
\]
The ratio \(\rho\) is unaffected by the weighted scale. Work over the complete geometric local field, freely passing to a finite ramified extension to make all displayed scaling orders integral. Write \(\nu\) for its coefficient valuation. All local series used below are Hensel series; after a positive-order substitution in a local coordinate their coefficient reductions are polynomials.

Here is a reusable simple-root argument. Suppose \(s_0\) is an actual simple root of \(r\) with simple reduction on the current local \(s\)-chart, away from \(d\). Absorb \(Z_1-Z_1(s_0)\) into \(rS\); write \(Z=-3rS_*+z_0\), \(z_0=Z(s_0)\). The same argument works after changing the scale in \(s\), as long as the **scaled** \(r\) has a simple root, \(S_*\) and \(s-d\) are units, and \(z_0\) is small relative to that \(r\)-scale. The norm gives \(z_0^3+kz_0-l=0\). Locally take \(A=\sqrt{(S_*^3-m^3/108)/(s-d)}\) and \(B=-S_*^2/[2A(s-d)]\). Equation (1) gives
\[
 Q^2-(rA+Bz_0)^2=
 \left(\frac{S_*}{3(s-d)}-B^2\right)z_0^2+
 \frac{S_* k}{9(s-d)}-\frac{mk}{27(s-d)}.                 \tag{2}
\]
Modulo the place the right-hand multipliers of \(z_0^2,k\) are \(S_* /[12(s-d)]\) and \(S_* /[9(s-d)]\) respectively. Choose the square-root sign matching \(Q\) at the leading order. The other factor in the left-hand difference of squares has leading term a unit times the scaled \(r\), so the first nonzero coefficient on the right must vanish at the reduced simple root. This forces \(\nu k=2\nu z_0\) and leading \(k=-3z_0^2/4\); if \(z_0\) were identically zero, the same comparison would contradict nonzero \(k\). If another norm root had strictly smaller valuation than \(z_0\), the other two together would have opposite leading terms by trace zero, and their product would force smaller \(\nu k\). Thus all three norm roots have order at least \(\nu z_0\), so \(\nu l\ge3\nu z_0\) and \(\rho\) cannot have a pole. In the double-root situations below, the two coincident leading \(s\)-roots give \(z_0=-2N\) and the other values \(N\pm E_0\). Equation (2) then forces \(E_0\) to have higher order than \(N\), giving \(\rho\to-4/27\).

## 2. Double leading sum root, including collision with \(d\)

Suppose \(\bar r=(s-a)^2(s+2a)\), \(a\ne0\). If \(\bar d\ne-2a\), apply (2) at the simple root \(-2a\); the absorption term is small and \(S_*\) remains a unit. Now let \(\bar d=-2a\). Lift the centre \(\alpha\) of the colliding roots so \(t=s-\alpha\), \(r=(t^2-\epsilon)(t+3\alpha)\), \(\bar\alpha=a\). Express \(Z_1=N+\mu t+c(t^2-\epsilon)\) and absorb the last term into \(rS_*\) in the local tube near \(a\); here \(S_*\) and \(s-d\) both reduce to \(3a\) at its centre. The norm gives exactly
\[
 k=-3N^2-\mu^2\epsilon,\quad l=-2N^3+2N\mu^2\epsilon,\quad
 \frac{(N+\mu t)^3+k(N+\mu t)-l}{r}
   =\frac{\mu^2(3N+\mu t)}{t+3\alpha}.
\]
The retained smooth exact score makes \(\epsilon\ne0\); if \(\mu=0\) the ratio is already singular (or \(k=0\)). Assume for contradiction \(\nu N\ge\nu\mu+\nu(\sqrt\epsilon)\). Put \(e=\nu\mu>0\), \(\lambda=\nu\sqrt\epsilon>0\).

* If \(\lambda<e\), use \(t=\pi^\lambda z\), with \(\pi\) a local parameter after ramification. The local square comparison as in (2) at the two simple roots of \(z^2-\overline{\epsilon/\pi^{2\lambda}}\) forces the squares of the two leading values \(N\pm\mu\sqrt\epsilon\) to both equal \(-4k/3\) at the joint valuation \(2e+2\lambda\). The displayed quotient correction has order at least \(3e+\lambda>2e+2\lambda\). Equality of the two leading squares forces the leading \(N\) to vanish; then the norm gives square \(-k\ne0\), not \(-4k/3\), a contradiction.
* If \(\lambda\ge e\), use \(t=\mu z\) and divide \(Q^2\) by \(\mu^4\). Set \(E=\overline{\epsilon/\mu^2},\,N_0=\overline{N/\mu^2},\,J=9a^2\). The exact residual at this weight is
\[
 \big[J(z^2-E)-(N_0+z)/2\big]^2+
 (N_0+z)^2/12+(-3N_0^2-E)/9-(3N_0+z)/(27J).
\]
Indeed after absorption \(A\) tends to \(3a\), \(B\) to \(-1/2\); the final summand is precisely the norm quotient in (1). For a square, matching the top three coefficients fixes its quadratic square root up to global sign as \(J(z^2-E)-(N_0+z)/2+1/(24J)\). Matching the linear coefficient gives \(N_0=-1/(36J)\); the constant coefficient then gives \(E=0\). This contradicts \(\lambda=e\); when \(\lambda>e\), our hypothesis already gives \(N_0=0\), also a contradiction.

So \(\nu N<\nu(\mu\sqrt\epsilon)\) at any such actual place, and \(\rho\to-4/27\). No real sign of \(k\), integrality of a specific prime, or small supplied level menu was assumed.

## 3. A square obstruction at a genuine Morse zero

We will use this role-local lemma also at finite shape limits. Let a parameter tend to a zero-scale limit with \(m\to0\). Work on a local analytic coordinate tube where \(Z\) has a reduced double zero, \(r\) and \(s-d\) have unit reduction, and the derivative of \(r\) at that zero is a unit. Allow beforehand a fixed scaling of the height coordinates taking \(Z,r\) to units on the tube (if we divide both by a common \(B\), divide \(k,l\) by \(B^2,B^3\); \(\rho\) is unchanged). For the tube in question \(s-d\) itself remains a unit. Hensel at the critical point and extraction of a local unit square root give \(Z=Z_c+t^2\). Write \(R(t)\) for \(r\) in this coordinate, with \(R(0),R'(0)\) units. Since \(27r(s)(s-d)\) is a square times a unit with square root on the tube, (1) says the actual analytic function
\[
 F(t)=l-(Z_c+t^2)^3-k(Z_c+t^2)-C(t),\qquad
 C(t)=m^3R(t)^3/4+mkR(t)                         \tag{3}
\]
is a square. All prefactors from the common scale can be absorbed into the square root.

Suppose \(\rho\) has a pole, and put \(\beta=\nu l/3>0\); thus \(\nu k>2\beta\), and all \(Z_c,k,l\) have positive order. Initially substitute \(t=\pi^{\lambda/2}T\) with \(\lambda=\min(\nu Z_c,\ \beta,\ \nu m)\). The leading polynomial at order \(3\lambda\) has form \(D-(A+T^2)^3\). It is a square only if \(D=A=0\): for \(D\ne0\), at least two of the three distinct cubic roots of \(D\) produce a nonzero quadratic constant, hence simple zeros; for \(D=0\) the quadratic must itself be a square. Consequently \(\nu m=\beta,\ \nu Z_c>\beta,\ \nu(l-C(0))>3\beta\). The \(m k\) term has larger order than \(m^3\) now. In particular \(C'(0)\) has order exactly \(3\beta\), with a nonzero coefficient from \(3R(0)^2R'(0)/4\).

Next set
\[
 \gamma=\min\{\nu Z_c/2,\ \nu k/4,\ \nu(l-C(0))/6,\ 3\beta/5\}>\beta/2,
\]
substitute \(t=\pi^\gamma T\) and divide by \(\pi^{6\gamma}\). The leading polynomial is \(D_1-(A_1+T^2)^3-K_1(A_1+T^2)+V T\). If \(\gamma=3\beta/5\), then \(V\ne0\), while the coefficients of \(T^5,T^3\) vanish. A cubic square root of this sextic would first have zero quadratic coefficient and then zero constant coefficient, so its linear coefficient in the square would vanish. This contradicts \(V\ne0\).

Otherwise \(V=0\), and at least one of \(A_1,K_1,D_1\) is nonzero. The only possible square, by factoring the cubic in \(T^2\), is \(-T^2(T^2-D_2)^2\) with \(D_2\ne0\). In the full local series at this scale the first odd part has order \(u=3\beta-5\gamma>0\) and nonzero reduced function a constant times \(T\). Near one of the nonzero double roots \(a_0=\sqrt{D_2}\), write the full series as \(F_{\rm ev}+F_{\rm odd}\). The critical point of \(F_{\rm ev}\) there lifts uniquely, since its second derivative is a unit. The critical points of \(F_{\rm ev}\pm F_{\rm odd}\) differ from it by \(O(\pi^u)\). The two critical values therefore differ by \(2F_{\rm odd}\) at the central critical point, up to \(O(\pi^{2u})\), which cannot vanish. But a square would have double roots near both \(a_0\) and \(-a_0\) by lifting the simple roots of its reduced square root, so both critical values would be zero. This contradiction proves the Morse-tube obstruction. Multiplicativity of the Gauss valuation on the scaled convergent formal series ensures an actual normalized square has integral square root and a polynomial reduction at either substitution.

## 4. Triple leading sum root

Here \(\bar r=s^3\) and \(\bar d\ne0\). Put \(w=\min(\nu p/2,\nu q/3)>0\), take \(\tau_w\) of that valuation, and write \(R(z)=r(\tau_w z)/\tau_w^3\); its reduction is a depressed monic cubic and is not a triple root. Let \(E=\min(\nu c+2w,\nu b+w)\), the coefficient order of \(Z_1(\tau_w z)\). The norm gives \(\nu k\ge2E,\ \nu l\ge3E\).

* **\(E>3w\).** At any simple root of \(\bar R\), use (2) in \(z\) with \(r\)-scale \(\tau_w^3\). The absorption is small because \(Z_1=o(\tau_w^3)\), and the reduced \(S_*\) stays the nonzero constant \(-\bar d\). Thus \(\rho\) cannot have a pole.
* **\(E=3w\).** Scale the norm by \(\tau_w^3\), so the reduced \(Z\) is \(3\bar d\,\bar R+V\) with nonzero \(V\) of degree at most two. If both reduced \(k,l\) vanish, all roots of \(\bar R\) map to \(V=0\). This is impossible if \(\bar R\) is squarefree. Otherwise (1) without \(m\) forces the squareclass of the cubic \(Z\) to equal that of \(\bar R=(z-a)^2(z+2a)\), \(a\ne0\). Since \(Z(a)=0\), this gives \(Z=3\bar d\,\bar R\), again impossible. Thus if \(\rho\) had a pole, reduced \(k=0,l\ne0\). The three distinct cubic roots of this nonzero \(l\) each give a cubic \(Z-\zeta_i\) with at least one odd root. Equation (1) allocates at most one odd root to each fibre because \(\deg\bar R=3\); each fibre would therefore have a critical point (three simple distinct roots would give three odd roots). A cubic has at most two finite critical values. Contradiction.
* **\(E<3w\).** Use the larger scale \(\tau\) of order \(a_*=\min(\nu c,\nu b/2)<w\). The reduced \(r(\tau z)/\tau^3=z^3\), and \(Z(\tau z)/\tau^3=z(3\bar d z^2+c_*z+b_*)\). Both normalized \(k,l\) vanish there by \(E>3a_*\). The square in (1) forces \(3\bar d z^2+c_*z+b_*\) to be a perfect square up to scalar, with \(b_*,c_*\ne0\); at least one is nonzero by choice of scale, and a nonzero discriminant would give odd roots in its cube. Its double root \(z_*=-c_*/(6\bar d)\ne0\) is now a genuine reduced Morse zero of \(Z/\tau^3\). At it \(r/\tau^3\) and its derivative are units, and \(s-d\) is a unit. Apply Section 3 to these scaled coordinates. This settles the resonant case too, not just the case in which the \(m^3r^3\) correction is subordinate to \(l\).

This proves the stated result for every polar geometric place over \(m=0\).

## 5. Which finite-coordinate zero-scale points can remain?

The finite boundary in the [earlier calculation](https://github.com/Su-long-ai/math/blob/1e1923aa264821427e6fb6e400a8277b70a491aa/notes/support-nonpure-d9-r6-index2-zero-scale-boundary.md#4-the-two-k0-lines-also-have-only-finitely-many-exits) needs \(k=0\) for a \(\rho\)-pole, and then \(a=0\) or \(a=d\), with
\[
 r=(s-a)^2(s+2a),\qquad Z=-3(s+2a)(s-d)(s-a+1/24)^2 .
\]
For \(a=d\ne0\), the simple root \(-2a\ne d\) permits (2) unless \(-2a=a-1/24\), namely \(a=d=1/72\): the reduced value of \(Z/r\) at this simple root is otherwise a unit. For \(a=0\), use Section 3 at \(s=-1/24\), since \(r,r'\) are units there and it is a reduced Morse zero except when \(d=-1/24\). This includes \(a=d=0\). Therefore only the finite points \((a,d)=(1/72,1/72),(0,-1/24)\) need further consideration as potential \(\rho\)-poles over zero scale. We do not assert either is a genuine exit.

No statement here rules out \(\rho\)-poles at nonzero or infinite \(m\), nor does it prove positive genus, a short actual level menu, or an original signed lower. The separate [zero-linear-subresultant subfamily](https://github.com/Su-long-ai/math/blob/33dedff2b52623980fb3fb5b3c269c3e5d9a260c/notes/support-nonpure-d9-r6-index2-zero-linear-subresultant.md) is already charged by a different global genus argument.

**Coefficient certificate:** [`experiments/check_support_d9_r6_index2_polar_zero_scale_no_level_pole.py`](../experiments/check_support_d9_r6_index2_polar_zero_scale_no_level_pole.py) (Python 3 + SymPy).


## 6. The surviving polar limits are the two actual singular ratios

The proof gives a stronger boundary restriction after one further comparison: at every polar zero-scale place,
\[
             \rho \longrightarrow -4/27\quad\hbox{or}\quad -4/3.
\]
Both values are the singular-level ratios of the true nonpure cubic surface (do not confuse their role as boundary values with a retained smooth physical level). The double-root proof already gave the first one.

For triple \(\bar r=s^3\), keep \(E,w\) from Section 4.

* If \(E>3w\), a squarefree \(\bar R\) is excluded by the same trace-zero comparison as at the initial polar scale: at each simple root the leading squared value is \(-4k_0/3\). For two distinct positions the values are equal or opposite; using the trace and the formula for \(k_0\) forces all three values zero. A nonzero linear-or-quadratic leading \(Z_1\) cannot vanish at all three distinct roots. The remaining \(\bar R\) has a double root, and (2) at its simple root gives \(\rho\to-4/27\), even when the leading rescaled norm coefficients both vanish.
* If \(E=3w\), Section 4 already excludes simultaneous vanishing of the two normalized norm coefficients. Its critical-value argument actually excludes **any** cubic \(X^3+k_0X-l_0\) with three distinct roots, not only the special \(k_0=0\) example. Thus \(4k_0^3+27l_0^2=0\) and \(\rho\to-4/27\).
* If \(E<3w\), use the same true Morse tube from Section 4 and \(\beta=\min(\nu k/2,\nu l/3)\) in its scaled variables. The first-scale comparison of Section 3 shows \(\nu Z_c,\nu m\ge\beta\). The no-pole result already proved implies \(k_0=[\pi^{2\beta}]k\ne0\), since otherwise \(l_0=[\pi^{3\beta}]l\ne0\) by choice of \(\beta\). At \(t=\pi^{\beta/2}T\), the leading square is
\[
  D-(A+T^2)^3-k_0(A+T^2),\qquad
  D=l_0-m_0^3r_0^3/4-m_0k_0r_0,
\]
where \(m_0=[\pi^\beta]m,\ r_0=\overline{R(0)}\). Since \(k_0\ne0\), the characteristic-zero cubic in \(A+T^2\) must have a double and a distinct simple root; its simple root is at \(T=0\). Its other two double roots have nonzero opposite \(T\)-values. If \(m_0=0\), the discriminant comparison gives \(\rho\to-4/27\). If \(m_0\ne0\), the first odd coefficient of the full curve at this scale would be proportional to
\[
              m_0 R'_0\big(3m_0^2r_0^2/4+k_0\big)\,T.
\]
If nonzero, the same two Hensel critical values in Section 3 disagree and the full series cannot be square. Therefore \(k_0=-3m_0^2r_0^2/4\). Writing \(u=m_0r_0/2\ne0\), this is \(k_0=-3u^2,\ D=l_0+4u^3=\pm2u^3\). Thus \(l_0=-2u^3\) or \(-6u^3\), both nonzero, and the two stated ratios result.

The same strengthened conclusion holds for the finite \(m=0,k=0\) limits covered by (2) or the Morse tube in Section 5. The two named collisions remain explicitly outside this comparison. In particular none of the already treated zero-scale places can hide an odd-order zero of \(\rho\) caused by divergent shape coefficients. The ordinary pure finite nonzero-\(m\) poles still need separate control.
