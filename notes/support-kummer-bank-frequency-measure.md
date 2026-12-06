# Positive-measure actual primitive modes and an absolute two-calibration receiver

**Unrestricted scalar cubic eighth moment OPEN.** The [real signed two-bank lower](https://github.com/Su-long-ai/math/blob/132c7df77b2d730fdd9f12e62fe5fe37dd735a83/notes/support-doubled-kummer-two-primitive-banks.md) chooses two common modular frequencies by averaging. Here it holds on a **subpower, not exceptionally tiny, proportion** of the two actual frequency boxes. The upper proved here is a second-moment bound at the present \(G^2\) scale, not the missing fifth-power upper for the signed family. It supplies a precise interface to a future generic-frequency bound strong enough on these same actual weights and phases.

## 1. Two exact calibration integers read both real shores

Use the original rational \(X=N_E/s,Y=N_F/s,\ s\ne0\), fixed positive distinct integers \(t_1,t_2\), and \(K_i=s^4F_{X,Y}(t_i)\). Assume \(K_1\ne K_2\). Then
$$
             s\mid K_1-K_2
$$
by the literal homogeneous formula: the term independent of \(t\) cancels, while both others have an integral factor \(s\). Thus an absolute pair of named integers \(K_1,K_2\) determines at most \(L\) candidate exact \(s\)'s by the divisor bound. At fixed such s put \(f_i=K_i/s^4\), \(q_0=(X-Y)^2,\ u=XY,\ v=X+Y,\ c=(u+1)^2\). The two exact equations give
$$
  q_0(t_1+t_2)-2v(u-1)=A,\qquad c-t_1t_2q_0=B,
$$
where \(A=(f_1-f_2)/(t_1-t_2)\), \(B=(t_1f_2-t_2f_1)/(t_1-t_2)\) are fixed. Put \(a=t_1t_2\ne0\). Eliminating \(v\) gives the polynomial equation
$$
 4(u-1)^2\left(4u+\frac{(u+1)^2-B}{a}\right)
   =\left(\frac{t_1+t_2}{a}\big((u+1)^2-B\big)-A\right)^2 .
$$
The difference of leading coefficients is \(- (t_1-t_2)^2/a^2\ne0\). This holds at every pair of supplied values; there is no positive-dimensional specialized fiber. Each of the at most four \(u\)'s gives at most two \(v\)'s even when \(u=1\) (use the equation for \(v^2\)), and then at most two ordered choices of \(X,Y\). The original exact \((s,N)\) receiver gives at most \(L\) true rows on either side. An early key \(Q\) adds only \(L\) possible names from its nonzero unary polynomial. The [independent Pell combination on main](https://github.com/Su-long-ai/math/commit/9f7ac30fd850fbbc99ec69db808c75b257c74845) gives another receiver for these absolute labels, with a separate degeneracy payment. The quartic elimination above is the version used here. Thus the **absolute** pair \(K_1,K_2\) gives at most \(L\) true early-key octets, with no supplied physical roots. Separately one exact \(K_i\) gives at most \(LW\) such octets: for each actual weighted source row in an early key it gives a quadratic in Y (genuine linear at \(X=t_i\)), then use the same \((s,N)\) receiver. This last bound means total weighted mass, using the original \(w_F\le1\), and \(W=\sum_{s,Q}U_{s,Q}\).

The globally calibrated source may enforce \(K_1\ne K_2\) for every pair contributing to the signed sum. At an exact physical pair with \(X\ne Y\), after \(t_1\ne t_2\) the equality forces one possible \(t_2\) for each \(t_1\), by the difference of the quadratic evaluations. If \(X=Y\) the equality forces \(X\in\{0,\pm1\}\); then both signed polynomials have a zero unary gate and the contribution vanishes for every frequency. The other excluded draws have probability \(O(n^8/H_{\rm cal})\) on the original calibration interval of length \(H_{\rm cal}\); the same bounded-attachment argument as for \(K_i=0\) makes their loss negligible. No pair mask is inserted into the final signed Fourier sum. In particular this receiver is not a count of the **different** pairs of integers that occur.

## 2. A true bank Parseval upper, including overlap of changing moduli

Let \(\omega\) index genuine \((s,Q,E,F)\) from the full original early squares, with nonnegative weight \(w_\omega=w_Ew_F\) and \(\sum_\omega w_\omega=G\). Keep both signed polynomials \(\mathcal J_i(\omega)\) and the Cartesian slot banks \(\mathcal R_i\) of the linked proof. The t's and globally live prime sets are fixed. Write
$$
 \mathcal S(\xi_1,\xi_2)
   =\sum_{\omega} w_\omega\prod_{i=1}^2
       \sum_{R\in\mathcal R_i}
         \chi_R(\mathcal J_i(\omega)){\bf1}_{(\xi_i,R)=1}
                       e_R(\xi_i K_i(\omega)).
$$
Take the two independent additive Haar averages over their finite full periods, initially with no cutoff on integer representatives. We claim
$$
     \mathbb E|\mathcal S|^2
       \ll L\big[G^2+GW(\#\mathcal R_1+\#\mathcal R_2)
                         +G\,\#\mathcal R_1\,\#\mathcal R_2\big].       \tag{9}
$$
In particular the two banks' frequencies are **not** presumed orthogonal when their moduli share factors.

For one factor \(k_{R,K}(\xi)={\bf1}_{(\xi,R)=1}e_R(\xi K)\), the Fourier coefficient at a reduced rational \(b/D\) is zero unless \(D\mid R\). If \(D\mid R\), write \(U=R/D\), and the coefficient is exactly
$$
 \prod_{p\mid U}(\mathbf1_{p\mid K}-1/p)\,
 \prod_{p\mid D}(\mathbf1_{b\equiv K U^{-1}\bmod p}-1/p).
$$
This follows directly by subtracting \(\xi=0\) on each p-component. It also holds at \(D=1\). Put \(h_K(U)=\prod_{p\mid U}|\mathbf1_{p\mid K}-1/p|\). For fixed K nonzero of polynomial height, \(\sum_U h_K(U)=O(1)\) for any fixed subset of the Cartesian prime slots: in every slot the divisor term has only \(O(1)\) primes and the reciprocal term has bounded total. All implied constants here depend on the fixed slot counts, prime exponents and height exponents.

In the Gram expansion of Parseval, compare \((R,K)\) and \((R',K')\) with a shared reduced denominator D, and put \(U'=R'/D\). Taking absolute values and summing over the nonzero local b's, the factor at each \(p\mid D\) is bounded by
$$
         \mathbf1_{p\mid V}+O(1/p),\qquad V=KU'-K'U .
$$
Indeed, if the two exact nonzero Fourier locations coincide, their contribution is at most 1; otherwise the mass consists of at most two near-delta terms of size \(O(1/p)\) and the remaining product-flat terms of total \(O(1/p)\). Native phases at zero do not increase the bound. Since the prime slots in each single R bank are disjoint, the D factors of \(R,R'\) use exactly the same occupied slots, and U,U' use their common complement. If \(V\ne0\), summing over all possible D in those slots costs \(O(1)\): the nonzero integer V has polynomial height, so there are only boundedly many actual divisor primes in each slot, in addition to the bounded reciprocal sum. If \(V=0\) there is only the trivial \(O(1)\) bound per D, hence an exact-ratio exceptional receiver is needed.

Apply this separately to the two \(\xi_i\) axes. Ignore the quadratic characters in taking the absolute Gram, which costs at most 1. There are finitely many choices of the occupied D-slot patterns.
* If both \(V_i\ne0\), for each original pair \(\omega,\omega'\) sum over all \(U_i,U'_i\) with their \(h\) weights and use the bounded D budgets. This costs \(O(G^2)\).
* If only \(V_i=0\), fix \(\omega,U_i\) with its \(h\) weight. There are at most \(\#\mathcal R_i\) choices of the pair \((D_i,U'_i)\), and each determines the exact \(K'_i=K_iU'_i/U_i\). Apply the single-label \(LW\) mass bound to \(\omega'\); the other axis keeps its bounded nonzero-V budget, for each such true pair. Drop the bounded \(h_{K'_i}(U'_i)\) only on this exceptional side. Summing gives \(LGW\#\mathcal R_i\).
* If both \(V_i=0\), fix \(\omega,U_1,U_2\) with their \(h\) weights and enumerate \((D_i,U'_i)\) in each bank. Both absolute \(K'_i\)'s are now fixed, so the first section gives only \(L\) true opposing octets with their early-key multiplicities. This costs \(LG\#\mathcal R_1\#\mathcal R_2\).

This proves (9) without a bi-matrix operator norm across separate primes, and without presuming that different physical tuples have different score values or complete frequency profiles.

## 3. Consequence for the same literal signed lower

Choose the earlier packet-size parameters with \(R_i\le n^{\rho_i}\) and \(\rho_i<1+\delta-\beta\) for both \(i\); this is available by choosing the fixed early \(\beta\) smaller than the long-window margins. Then \(W\#\mathcal R_i\ll LG\). Also \(\#\mathcal R_1\#\mathcal R_2\le n^{\rho_1+\rho_2}\ll G\); one may use \(0<\delta\le1\) from the trivial sixth-scale upper. Thus (9) is \(\mathbb E|\mathcal S|^2\ll LG^2\). The old actual two-bank argument gives \(\mathbb E\Re\mathcal S\gg B\gg G/L\). By Cauchy–Schwarz, \(\Re\mathcal S\gg B\) on a fraction \(1/L\) of the Haar frequency pairs; the statement is a **subpower lower on the fraction**, not a fixed absolute density. This is not concentration of the entire measure near the mean. Each summand still has both actual primitive additive and quadratic factors, with the original signs and complete early squares.

Both moments transfer to two independent sufficiently long **polynomial** integer frequency intervals. A fixed summand in the first moment has periods \(R_i\); a fixed pair of summands in the second has periods \(\operatorname{lcm}(R_i,R'_i)\le n^{2\rho_i}\) in each variable, and all numbers of candidate labels are polynomial. The difference between box averages and the full period averages is therefore negligible by choosing the fixed box exponent sufficiently large. This avoids a need for a polynomial-sized common CRT period for the whole bank.

[Regression](https://github.com/Su-long-ai/math/blob/d7880cb21a23307fc73e8314921fccbf46e416a0/experiments/support-kummer-bank-frequency-measure.js): direct full-period Parseval on 12 true bank configurations, 70 actual cross-packet Fourier entries, and 11,820 absolute double-label checks from real cubic rows. The density estimate comes from (9) and the true positive supplier, not from the finite configurations.


**One common frequency suffices.** In this two-bank construction the prime slots of the two banks are disjoint globally. Their total prime periods are therefore coprime, and a single uniformly distributed integer \(\xi\) on the combined period gives the identical joint residue law used for \(\xi_1,\xi_2\) above. Equations (9) and the real mean transfer unchanged to the diagonal \(\mathcal S(\xi,\xi)\) for that law. This is not inferred by intersecting a large two-dimensional set with the diagonal. For first and second moments taken over one polynomial interval, each expanded summand now has period at most \(R_1R'_1R_2R'_2\), still polynomial, and the same termwise box error argument applies. Thus the \(1/L\) signed proportion holds for **one actual common integer variable**. The additive phase of a retained pair of labels can equivalently be read as \(e_{R_1R_2}(\xi(R_2K_1+R_1K_2))\) with \((\xi,R_1R_2)=1\); the displayed numerator still depends on those true prime names. No such shared-frequency conclusion is asserted for overlapping banks.
