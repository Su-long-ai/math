# The true signed fourth mass has an adaptive single-prime representative

At an excessive true fourth mean, the signed four-distinct
score-alias mass can be concentrated into one actual large
prime per phase and named own row bank, up to a fixed
constant loss. A moving list of \(J\) primes instead keeps
all but \(O(J^{-1})\), apart from the earlier negligible
terms. This holds jointly on the minor phases of **all**
source aliases at the selected prime. It is an inverse
localization, not a maximal estimate in the remaining prime.

Use \(M\asymp n^2,\ P=n^a,\ Q=n^{1/2+\beta}\) and
\(B_4=n^{6+2\delta}/(P^5Q^4)\) as in the
[true fourth benchmark](large-q-row-bank-fourth-benchmark.md).
Fix a named own bank \(i_0=(p,i,j)\), with common \(p\)-light
parent pools of sizes \(n_i,n_j\). At each actual \(q\asymp Q\)
allow genuine \(q\)-dependent light trims. The two relevant
positive polynomials \(g_{i_0,q}\) are either the actual
independent chord banks with weights in \([0,1]\), or the
[even score enlargement](large-q-trimmed-distinct-alias-finite-transfer.md)
\[
 h_q=F_{i,q}\overline{F_{j,q}}
                   -\widehat {F_{i,q}\overline{F_{j,q}}}(0),
 \qquad g_{i_0,q}=E_q h_q,\qquad
 E_qh(\alpha)=q^{-1}\sum_{c\bmod q}h(\alpha+c/q).
\]
In both cases the actual Fourier support is nonzero scores
divisible by \(q\), with nonnegative coefficients. In the
signed claims use the latter polynomial, and write
\(D_{i_0,q}(\alpha)\) for the real four-distinct signed
alias integrand. This does not identify an adaptively
phase-selected integrand with a positive tuple subcount.

## 1. Controlled overlap of different true primes

Put \(b_q(\alpha)=|g_{i_0,q}(\alpha)|^2\) and
\(B_{i_0}(\alpha)=\sum_q b_q(\alpha)\). Since these are
genuine score polynomials, the exact Fourier coefficient
\(\widehat b_q(D)\) is supported on \(q\mid D\);
this is true for the enlarged score banks as well.
For \(D\ne0\) of polynomial height, only \(O(1)\) band
primes divide \(D\). The constants are uniform when \(Q\ge M^\kappa\) for
a fixed \(\kappa>0\) and the score-height exponent is fixed.
Parseval and Cauchy at each such exact \(D\) give
\[
 \sum_{i_0}\int B_{i_0}^2
   \ll \mathcal E_4+\mathcal Z,\qquad
 \mathcal E_4=\sum_{i_0,q}\int|g_{i_0,q}|^4,\qquad
 \mathcal Z=\sum_{i_0}\Big(\sum_q\|g_{i_0,q}\|_2^2\Big)^2 .
                                                               \tag{1}
\]
Only the exact zero coefficient was separated. For its
size, each nonzero exact two-root score has \(M^\eta\)
actual lifts by the uniform binary divisor argument.
Thus its weighted square mass is at most a divisor
factor times its chord mass. Summing \(q\) then costs
only the actual nonzero score divisor of each chord,
even with \(q\)-dependent trims:
\[
                  \sum_q\|g_{i_0,q}\|_2^2\ll M^\eta n_i n_j .
\]
Consequently \(\mathcal Z\ll M^\eta n^4/P\), since
\(\sum_i n_i^2\ll M^\eta n^2/P\) for each actual light
\(p\) and there are \(O(P)\) labels. Without a common
light parent family the weaker \(M^\eta Pn^4\) follows.
In particular with the light parents \(\mathcal Z=o(B_4)\)
if \(4a+4\beta<2\delta\) with a fixed margin.

At each \((p,i,j,\alpha)\), keep only the \(J\) largest
entries \(b_q\) among any eligible primes, breaking ties
by prime order. Each discarded eligible entry is at
most \(B_{i_0}/J\), so the integrated discarded
positive fourth mass is \(O((\mathcal E_4+\mathcal Z)/J)\).
A second consequence follows by writing
\(\sum_{q\ {\rm eligible}}b_q^2
 \le B_{i_0}\max_{q\ {\rm eligible}}b_q\)
and applying Cauchy on the disjoint named bank phase spaces:
\[
 \sum_{i_0}\int \max_{q\ {\rm eligible}} |g_{i_0,q}|^4
   \gg
 \frac{\big(\sum_{i_0,q}\int 1_{q\ {\rm eligible}}
                         |g_{i_0,q}|^4\big)^2}
      {\mathcal E_4+\mathcal Z}.                              \tag{2}
\]
The eligibility set may depend measurably on the actual
phase. This does not bound overlap of the individual
\(q\) **source aliases** \(\alpha+c/q\) within one bank.

## 2. Repeated alias errors are small in aggregate \(L^1\)

The [earlier inclusion-exclusion](large-q-four-distinct-score-alias-reduction.md)
bounded the sum of exact signed repeated-index integrals.
For the above adaptive masks one must instead control
the absolute integrals before selecting any phases.
This can be done without changing the benchmark.

Write \(\mathcal S\) for the sum, over the true banks, of
\(q^{-2}\|E_q C\|_2^2\) for \(C=h_q^2,|h_q|^2\), and
of \(q^{-3}\|h_q\|_4^4\). The known coefficient
domination by the common \(p\)-parents and actual
nonzero score divisors give
\[
          \mathcal S\ll M^\eta\left[(T+Pn^2)/Q^2
                                             +n^4/(P Q)\right].
\]
The partitions of type \((2,1,1)\) give \(O(\sqrt{\mathcal
S\mathcal E_4})\) in total \(L^1\), by Cauchy with a
projected group of size two and the two singleton factors.
The types \((2,2)\) and \((4)\) give \(O(\mathcal S)\),
also in \(L^1\). For the potentially different
\((3,1)\) term use, pointwise on the actual native grid,
\[
 |E_q(|h_q|^2h_q)|\le
             (E_q|h_q|^2)^{1/2}(E_q|h_q|^4)^{1/2}.
\]
Hölder with exponents \(4,2,4\) gives
\[
 q^{-2}\int |E_q(|h_q|^2h_q)\overline{g_{i_0,q}}|
 \le q^{-2}\|E_q|h_q|^2\|_2^{1/2}
                         \|h_q\|_4^2\|g_{i_0,q}\|_4 .
\]
Hölder again over all banks puts the factors \(q^{-2}\)
into \(q^{-2/4}q^{-3/2}\), and the sum is at most
\(\mathcal S^{3/4}\mathcal E_4^{1/4}\).
The conjugate cases are the same. Since there are
boundedly many inclusion-exclusion partitions, this proves
\[
 \boxed{\displaystyle
 \sum_{i_0,q}\|D_{i_0,q}-|g_{i_0,q}|^4\|_1
           \ll \mathcal S+\sqrt{\mathcal S\mathcal E_4}.}     \tag{3}
\]
Thus the difference is small against **arbitrary
phase- and label-dependent masks** of absolute value
at most one. This does not assert that the full
four-distinct integrand is nonnegative pointwise.

## 3. Adaptive prime dominance on the actual joint minor set

Take eligibility to be \(\Theta_q(\alpha)=0\), where
\(\Theta_q\) is the [true joint reduced-arc mask](jointly-minor-true-four-aliases.md).
It excludes every \(q\)-alias from the specified
classical rational arcs. The positive \(|g_{i_0,q}|^4\)
itself has Fourier \(\ell^1\) mass at most \(W^4\)
because its nonnegative coefficients sum to its value
at \(0\). Therefore the exact \(\Theta_q\) Fourier
test from that note gives total **positive**
major mass at most
\[
 O\!\left(\sup_q\mu_q\,\mathcal E_4
         +M^\eta\frac{n^8}{P^5Q^3}\frac{Q L_0}{M^3}\right)
                =o(\mathcal E_4)+o(B_4)
\]
in the same range \(L_0\le n^{3-b/2-\xi}\), \(b=1/2+\beta\).
No pointwise absolute major assertion about \(D_{i_0,q}\)
is needed here.

Suppose \(\mathcal E_4\ge B_4\) and
\(\mathcal S,\mathcal Z=o(B_4)\) in the stated record
window. Equations (1)–(3) show that:

* selecting only the \(J\) largest actual joint-minor
  prime banks at each phase keeps signed four-distinct
  mass at least \((1-O(J^{-1})-o(1))\mathcal E_4\);
* selecting the **single** maximizing actual joint-minor
  prime bank keeps signed mass \(\gg\mathcal E_4\).

The maximizing prime can vary freely with \(\alpha,p,i,j\).
For a fixed independent finite modulus \(r\), averaging
the normalized sample of either whole selected signed
integrand over a common translated shift equals its
continuous integral. Hence there is a common shift
with at least that signed lower at each \(r\)
(with a harmless strict factor if needed).
This is **not** a uniform finite transfer for the
adaptive masks. On the good adjoint primes of the
previous transfer, the whole unmasked signed integral
still agrees with its sample uniformly in the shift.

This localization gives a precise obstruction to
propagating a generic record to many nearby primes
at one phase: the positive exact coefficients already
make such diffuse overlap negligible in the relevant
squared norm. It does not yet bound the selected
prime, or force its actual rectangle shapes into a
short true arithmetic menu.

[Exact regression](../experiments/large_q_adaptive_prime_dominance_checks.py)
checks the nonzero cross-frequency accounting, the
pointwise top-list estimate, and the local cubic
group Cauchy inequality.
