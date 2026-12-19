# Height-weighted positive comparison using actual divisor incidence

19 December 2026 UTC. **An integral comparison, not an upper bound
on the strict cross-coprime receiver.** It replaces the worst
literal divisor factors in the [prime-balanced comparison](polylog-friable-energy-prime-balanced-coprime-envelope.md)
by two distributions from the same frozen stock. It does not
assume or prove that these distributions improve the worst budgets.

Freeze \(V,L=\log V,y\le C L^{3/2}\), a palette \(B\) of
primes up to \(y\), and \(2/3<\lambda<3/4\). Through all
heights \(1\le H\le V\) take either the full \(B\)-smooth stock
or its squarefree stock, without changing the palette. Write
\(R_H(h)\) for the actual ordered difference row, \(R_{H,g}(h)\)
for its exact endpoint-gcd \(g\) bin, and \(U_H(h)=R_{H,1}(h)\).
Put \(d\nu(H)=H^{-\lambda}dH/H\), and define
\[
 M^\circ=\int_1^V\sum_{h\ne0}R_H(h)^2d\nu(H),\qquad
 M_{\rm pr}=\int_1^V\sum_{h\ne0}U_H(h)^2d\nu(H).
\]
Use their normalized square measures on the actual \((H,h)\)
as \(\pi\) and \(\pi_{\rm pr}\), respectively, when nonzero.
All estimates here concern the indicated finite **integrals**,
not a substitution of these probability measures at a fixed
maximizing height. If \(M^\circ=0\) there is no strict term to
estimate. If \(M^\circ>0\), exact pair division gives \(M_{\rm pr}>0\).

For \(0<\delta\le1/\log L\) (take \(L\) sufficiently large), let
\[
 G_{\rm out}
   =\sum_g g^{-\lambda/2}\sqrt{\pi(R_{H,g}(h)>0)},\qquad
 G_{\rm pr}(\delta)
   =\sum_s 2^{\omega(s)}s^{\delta-\lambda/2}
                      \sqrt{\pi_{\rm pr}(s\mid h)},
\]
where the sums are over \(B\)-supported positive integers at
most \(V\). The first probability concerns **actual occupancy
of a gcd bin**, not just divisibility. Define \(J=(2G_{\rm pr}(\delta)^2)^{1/\delta}\)
and \(B_J=\max_{1\le d\le J}2^{\omega(d)}\).
For the exact unweighted strict cross-coprime norm \(M_\perp\)
of the [positive reduction](polylog-friable-energy-cross-coprime-reduction.md),
\[
 M^\circ\ \le\ 2G_{\rm out}^{\,2}\,
                  \bigl(B_J M_\perp+D_{\rm pr}\bigr).           \tag{1}
\]
Here \(D_{\rm pr}\) is the integrated coincident-witness
diagonal from that reduction, bounded above by
\(\int_1^V(\sum_{u\in A_B(H)}2^{\omega(u)})^2 d\nu(H)\).
The separate original \(h=0\) term is
\(\int_1^V N_B(H)^2d\nu(H)\). Both contributions stay additive
in the comparison with \(M_\perp\).

## 1. One global Cauchy--Schwarz keeps the actual gcd incidence

Use \(R_H(h)=\sum_g R_{H,g}(h)\) in **one** positive square
factor, and apply Cauchy--Schwarz across the full same-height
\((H,h,g)\) integral, only where the exact gcd bin is nonempty.
For any positive scalar weights \(w(g)\), this gives
\[
 (M^\circ)^2\le
 M^\circ\Big(\sum_g w(g)\pi(R_{H,g}(h)>0)\Big)
 \int_1^V\sum_{h\ne0,g}\frac{R_{H,g}(h)^2}{w(g)}d\nu(H).
\]
A true pair in a bin injects into \(U_{H/g}(h/g)\), with
\(h/g\ne0\). For squarefree inputs this upper enlargement only
forgets exclusions tied to \(g\); it keeps genuine squarefree
roots in \(B\). Changing height to \(H/g\) has weight exactly
\(g^{-\lambda}\), and its upper endpoint is \(V/g\le V\).
The last integral is therefore at most
\(M_{\rm pr}\sum_g g^{-\lambda}/w(g)\).
Optimizing the two factors gives \(M^\circ\le G_{\rm out}^2 M_{\rm pr}\):
take \(w(g)\) proportional to the square root of
\(g^{-\lambda}/\pi(R_{H,g}(h)>0)\), with a limit for unused bins.
This is not an insertion of an average divisor weight into a
previously pointwise Cauchy inequality.

## 2. Retain primitive rows inside the strict color tail

The original true same-row coloring gives
\(M_{\rm pr}\le M_{\rm weighted\ strict}+D_{\rm pr}\).
On a strict compatible word in that sum let \(r,s\) be
the exact same-shore gcds. Then \((r,s)=1\), the same actual
nonzero gap is \(k=rsj\), and the coincident case \(k=0\) is not
here. After dividing the two shores, the positive upper for
fixed \(r,s\) can retain
\[
                 \sum_{j\ne0} U_{H/r}(sj)U_{H/s}(rj).
\]
These really are primitive rows: the two gcds removed were
exact. In particular when \(s\mid sj\) the corresponding
primitive roots are both units at every prime dividing \(s\).
No cross-shore compatibility of the shortened pairs is needed
in this positive upper.

As in the prime-balanced comparison, multiply the part
\(rs>J\) by \((rs/J)^\delta\), and use
\(2ab\le (w(s)/w(r))a^2+(w(r)/w(s))b^2\).
Symmetry combines the two squared terms. At fixed \(r\),
the true height change gives \(U=H/r\) and \(r^{-\lambda}\);
enlarge the nonnegative range \(U\le V/r\) to \(U\le V\).
The \(s\)-sum in that shorter-height integrand is over
\(s\) dividing the actual nonzero difference \(sj\).
Consequently the integrated tail satisfies
\[
 T_J\le J^{-\delta}M_{\rm pr}
 \Big(\sum_s2^{\omega(s)}s^\delta w(s)\pi_{\rm pr}(s\mid h)\Big)
 \Big(\sum_r2^{\omega(r)}r^{\delta-\lambda}/w(r)\Big).
\]
Taking the infimum over these weights gives
\(T_J\le J^{-\delta}M_{\rm pr}G_{\rm pr}(\delta)^2\),
with a limiting choice for unused divisors.
The inner distribution is the **primitive** square measure,
distinct from the outer measure \(\pi\), on the same stock
and frozen height range. This permits absorption directly in
\(M_{\rm pr}\), before paying \(G_{\rm out}^2\).
For \(rs\le J\) each word has uniquely determined gcds and
weight \(2^{\omega(rs)}\le B_J\), so no extra menu is needed.
With the chosen \(J\) the tail costs at most \(M_{\rm pr}/2\);
this proves (1).

For \(\kappa=(5-3\lambda)/4\), the older weights immediately
give \(\log G_{\rm out},\log G_{\rm pr}(\delta)\ll L^\kappa/\log L\)
by enclosing either probability in the corresponding worst
literal divisor budget. They also give, using weighted Rankin
as in that comparison, an additive diagonal cost
\(\exp(O(L^{\kappa_d}))\) for any fixed
\(\tfrac32(1-\lambda/2)<\kappa_d<1\).
For example, an actual bound
\(\log G_{\rm out}+\log G_{\rm pr}(1/\log L)
=O(L^\xi/\log L)\) for fixed \(0<\xi<\kappa\) would improve the
multiplier in (1) to \(\exp(O(L^\xi/\log L))\), by the elementary
bound on \(\omega\) at \(J\). This does not provide that bound or
a contraction relative to \(M_\perp\).

## 3. Why support of real primitive gaps alone does not improve the cap

For a finite set \(\mathcal H\) of nonzero gaps and its active
\(B\)-supported divisor universe, define for arbitrary positive
scalar weights
\[
 A(w)=\max_{h\in\mathcal H}\sum_{s\mid h} w(s),\qquad
 B(w)=\sum_s s^{-\lambda}/w(s).
\]
There is an exact support-only variational formula:
\[
 \inf_{w>0} A(w)B(w)=
 \max_{\varpi\in\Delta(\mathcal H)}
             \Big(\sum_s s^{-\lambda/2}
                        \sqrt{\Pr_\varpi(s\mid h)}\Big)^2.    \tag{2}
\]
Normalize \(v_s=(s^{-\lambda}/w(s))/B(w)\) to a simplex.
The objective is then \(\max_h\sum_{s\mid h}s^{-\lambda}/v_s\).
It attains its minimum in the interior: a vanishing active
coordinate sends at least one term to infinity. At the optimum
a convex combination \(\varpi\) of the active maximizing
gaps has gradient constant along the simplex normal.
Thus \(v_s\) is proportional to
\(s^{-\lambda/2}\sqrt{\Pr_\varpi(s\mid h)}\), and attains
the right-hand value. Conversely Cauchy--Schwarz gives every
fixed \(\varpi\)'s value as a lower bound. Unused divisors can
be discarded or assigned weights tending to infinity.

Even if \(\mathcal H\) is only the support of the **actual
primitive** rows, (2) can cost the old scale. Suppose the actual
palette contains two disjoint top banks of sizes
\(\asymp L^{3/2}/\log L\) at primes \(\asymp P=L^{3/2}\).
In the first bank of size \(n\), take uniform subsets \(K\)
of size \(m=\lfloor .1L/\log L\rfloor\), and let
\(d=\prod_{p\in K}p\le V^{.15+o(1)}\).
In the other bank the products of \(\lfloor .5L/\log L\rfloor\)
distinct primes give \(V^{.25+o(1)}\) genuine squarefree roots
of heights at most \(V^{.75+o(1)}\), all units modulo \(d\).
There are two distinct such roots congruent modulo \(d\).
Dividing their true gcd leaves a literal primitive nonzero gap
\(h_K\) still divisible by \(d\), with both endpoints in the
same frozen stock. Fix one such choice for each \(K\).
The construction also works in the full stock.

For a fixed \(j\)-subset of the first bank, its product \(s\)
then divides \(h_K\) with probability at least
\(\binom{m}{j}/\binom{n}{j}\).
The \(j\)-subset contribution to the square root of the right
side of (2) is at least
\[
             \sqrt{\binom{m}{j}\binom{n}{j}}\,(C_0P)^{-\lambda j/2}
\]
for a fixed \(C_0\) containing the prime bank. Take \(j\) a small
fixed multiple of \(\sqrt{mn}(C_0P)^{-\lambda/2}\), rounded down.
This is \(\asymp L^\kappa/\log L\) and \(j\ll m\).
The binomial lower bounds give \(\log(A(w)B(w))\gg L^\kappa/\log L\)
for **all** positive weights, not only multiplicative weights.

This is a support-only obstruction. The chosen gaps need not
have thick rows or an independent strict cross-coprime partner,
and are not sampled with the actual \(\pi_{\rm pr}\). It gives
no lower bound for the probabilities in (1), nor for the
outer exact-gcd-bin incidence measure. The outstanding issue
remains an actual weighted upper bound on the strict receiver
or useful control of these measured divisor incidences.
