# Crossed Jacobi kernel and the real paired-factor diagonals

2026-12-15 UTC · **Exact signed kernel; unconditional real
diagonal bound. The remaining off-diagonal does not follow
from a complete Weil bound.**

Use a genuine product of two smooth inventories at physical
heights \(U,V=X^{1/2+o(1)}\), with fixed nonnegative weights
of pointwise size \(X^{o(1)}\). There is a covering with
\(U=V=yX^{1/2}\) by the same greedy factor assignment as in
the [fixed-power proof](polylog-friable-energy-bourgain-fixed-power.md);
positive energy, not pointwise Fourier comparison, allows
the resulting enlarged stock. The [ordinary rational receiver](polylog-friable-energy-real-ramanujan-arcs.md)
applies to its actual weighted product polynomial.

## Two equal-factor pairs are unconditionally below target

Label a weighted real equality as \(u_1v_1+u_2v_2=u_3v_3+u_4v_4\).
If \(v_1=v_3,\ v_2=v_4\), the two genuine \(U\)-gaps satisfy
\(v_1 h=v_2 k\), where \(h=u_1-u_3,\ k=u_4-u_2\).
The two-zero contribution is \(X^{2/3+o(1)}\).
Otherwise \(h,k\) have the same sign. Write
\((|h|,|k|)=g(h_0,k_0)\), \((h_0,k_0)=1\), and sort
\(R\le\max(h_0,k_0)<2R\).
The literal solutions for the marks are
\(v_1=k_0w,\ v_2=h_0w\), so both primitive coordinates
and \(w\) are genuinely smooth. There are
\(X^{o(1)}(V/R)^{1/3}\) possible \(w\) for each normalized pair.
There are two bounds for its inventory in one dyad:
\[
 X^{o(1)}V^{1/3}R^{1/3} E^+(\mathcal S(U;y)),\qquad
 X^{o(1)}V^{1/3}R^{-1/3} U^{4/3}.
\]
For the first sum over the \(X^{o(1)} R^{2/3}\) smooth primitive
ratios, using Cauchy in the single common \(g\) to cost at most
the true \(U\)-energy per ratio. For the second charge the primitive
ratio to its actual two integer gaps and use their total
unrestricted pair mass. The geometric mean gives
\[
 X^{o(1)}V^{1/3}U^{2/3}E^+(\mathcal S(U;y))^{1/2}.
\]
The general fixed-cutoff power saving applies since
\(y\asymp(\log U)^{3/2}\), so this is
\(X^{3/4-\eta_0/4+o(1)}\) for some \(\eta_0>0\).
The pairing \(v_1=v_2,\ v_3=v_4\) uses the same argument
with genuine \(U\)-sums instead of signed gaps and has no
zero case. The second cross pairing follows by swapping slots.
The symmetric conclusion holds if the paired factors on the
\(U\)-side agree. This proves nothing by itself for four
different factors.

For the same marked sectors taken modulo ordinary primes
\(p\asymp X^{7/12+\epsilon}\), the mean extra nonzero integer
aliases are also paid. There are at most \(X^{o(1)}\) primes
in the bank dividing each nonzero actual gap; the stock of the
paired sector before imposing any equation is
\(X^{o(1)}U^{4/3}V^{2/3}=X^{1+o(1)}\).
Division by the prime-bank count gives \(X^{5/12-\epsilon+o(1)}\).
This last averaging is only about the *extra* aliases, not the
true zero-shift energy.

## Exact signed one-prime formulation

Let \(p>y\) be an ordinary prime of that size, and use
normalized true factor laws \(a,b\) pushed forward to
\(\mathbb F_p^\times\). Let \(\mu=a*_\times b\), and
\(\nu=\mu*_+\mu\) on the full additive field.
Extend **every** multiplicative character by zero at \(0\).
Then
\[
 \sum_x \nu(x)^2=\nu(0)^2+
 \frac{1}{p-1}\sum_\chi|P_\chi|^2,\qquad
 P_\chi=\sum_{x\ne0}\nu(x)\chi(x).
\]
The principal term contributes at most \(1/(p-1)\).
The mean of \(\nu(0)^2\) over the prime bank is
\(X^{o(1)}/p\): \(\nu(0)^2\le\nu(0)\), and each actual
positive integer pair sum has few prime divisors of this size.
After restoring the full mass those terms are below target.

The exact crossed expression is
\[
 \begin{aligned}
 A_\chi(r)&=\sum_x a(rx)a(x)\chi(x),\\
 B_\chi(t)&=\sum_z b(tz)b(z)\chi(z),\\
 P_\chi&=\sum_{r,t\ne0} A_\chi(r)B_\chi(t)\chi(1+rt).
 \end{aligned}
\]
There is no assumption that the two \(\chi\)-dependent quotient
weights are independent of the character kernel. For every
nonprincipal \(\chi\), let \(K_\chi(r,t)=\chi(1+rt)\)
on \((\mathbb F_p^\times)^2\), and \(h_\chi(r)=\chi(r)\).
Then the exact complete Gram matrix is
\[
 K_\chi K_\chi^\ast=pI-\mathbf 1\mathbf 1^\ast-h_\chi h_\chi^\ast .
\]
Indeed the off-diagonal change of variable
\(t\mapsto(1+rt)/(1+r't)\) omits \(1,r/r'\), and the
diagonal count is \(p-2\). Hence the complete square-root
operator norm is **exactly** attained on the orthogonal
complement of the two explicitly exceptional directions.
Removing the two rank-one pieces does not yield a smaller
complete norm. Signed average control on the real quotient
laws is needed, not a claimed gain from a more favorable
absolute operator estimate.

For example write \(\rho_a(r)=\sum_x a(rx)a(x)\) and
\(\rho_b(t)\) likewise. On most primes at the stated size,
\(\|\rho_a\|_2^2,\|\rho_b\|_2^2\le X^{-1/3+o(1)}\)
at balanced factor sizes: use the elementary divisor bound
on true integer multiplicative collisions and the prime
divisor charge for nonzero product differences, then Markov.
(The enclosing balanced full stocks have mass
\(X^{1/6+o(1)}\) each.) Even with these valid norms the
complete \(K_\chi\) bound only delivers
\(|P_\chi|^2\le X^{-1/12+\epsilon+o(1)}\), not
the required signed mean near \(X^{-7/12}\).
Using a character average **after** two weighted Cauchy
steps likewise leaves the cross-ratio diagonals
\(r=r'\) or \(t=t'\) and only bounds the consequent fourth
power by \(\|\rho_a\|_2^2+\|\rho_b\|_2^2\).
The fourth-root loss must not be omitted.

The unsigned multiplicative spectral conversion has a
separate hard barrier. Parseval gives
\(\sum_\chi|\widehat\mu_\times(\chi)|^2
\ge (p-1)/|\operatorname{supp}\mu|\),
and \(|\widehat\mu_\times|\le1\).
Thus even its formal absolute Hausdorff--Young fourth-moment
upper **expression**, with full mass restored, is
\(\gg N^4 p/|\operatorname{supp}\mu|^3=X^{11/12-o(1)}\)
when \(N=X^{1/3+o(1)}\) and \(p\) is at the target scale.
This is a lower bound on an **upper-bound method**, never
on the actual additive energy.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49517093465/job/152446495137)
checked 3,420 complete signed Gram entries and nine
pair-sum Mellin readings on genuine smooth stocks, as well as
both paired-factor orientations at five actual heights.
The branch proves neither the signed mean nor the full target.


## A finite direct test of the missing projection

Let \(r(b_1,b_2;s)\) count literal representations
\(u_1 b_1+u_2 b_2=s\) on the two genuine factor stocks.
The actual modular Gram entries are
\(\sum_{s\ne0}r(b_1,b_2;s)r(b_3,b_4;s)\) after reducing
the sums, unfolded only on the same ordinary prime.
The Jensen matrix obtained by averaging first in the \(U\)
role instead tests
\((u_1/u_2)(b_1-b_3)=b_4-b_2\) modulo \(p\), with the
common readout nonzero. Its B-pair diagonal is extremely
different from the original projection's diagonal.
Termwise subtraction of that Jensen diagonal from its upper
bound has **no** positivity justification; the full
difference is a squared norm of a sum, not a sum of the
individual squared defects.

[Expanded exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49519856007/job/152456164691)
verifies the whole inequality and separately records the
literal original zero shift within each projected diagonal,
off-diagonal, and no-common-B-label sector, on five
unbalanced and two balanced actual stocks. For the largest
finite unbalanced case the first true diagonal is about
\(1.45\cdot 10^{10}\) while the Jensen diagonal (scaled to the
same ordered-word units) is \(4.84\cdot 10^{14}\).
This disparity, and the known exact false aliases, are reported
as finite ledgers, not scaled to an asymptotic proof.
