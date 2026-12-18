# True product centers: low output conductors and the Jacobi diagonal

18 December 2026 UTC. **Unconditional bounds for specified parts of
the original surviving fourth moment, not a proof of S01.** We first
put the remaining frequencies onto the same exact primitive rational
centers for complete genuine product blocks. For squarefree moduli
with no prime factor at most \(y\), the low *output* conductors in
the multiplicative expansion are paid in aggregate. At full output
conductor the ordinary and swapped Jacobi diagonals are paid. The
large-output-conductor, non-diagonal signed term is not bounded here.

## 1. Complete genuine blocks and centering without losing the power

For an even original root divide by two. With \(T=\lfloor X/2\rfloor\)
the resulting integer dyad is exactly \(T/2<n\le T\). Smoothness
at the original frozen \(y\) is unchanged, since \(2\le y\), and
dilation preserves the integral fourth moment. Fix \(U=T^a\) with
\(0<a<1\), sort the prime factors with multiplicity and let \(u\)
be the first prefix crossing \(U\), with boundary prime \(\pi\).
The completed true Cartesian box for this boundary is
\[
 A_\pi=\{u:U\le u\le yU,\ P^+(u)=\pi,\ u/\pi<U\},\qquad
 D_\pi=\{v:T/(4yU)\le v\le2T/U,\ P^-(v)\ge\pi,\ P^+(v)\le y\}.
\]
Use \(P^-(1)=\infty\) and \(P^+(1)=1\). The inequalities on \(u/\pi,u\)
specify the first crossing even when multiple identical \(\pi\)'s
straddle the split; every represented product has that unique
factorization. In the original dyad, \(v>T/(2yU)\) and \(v\le T/U\).
All completed products are real smooth integers in
\([T/(4y),2yT]\). A cutoff of a completed box at the two physical
endpoints is exactly the part of the original sum with that
boundary prime. In the **full** fourth moment one may positively
enlarge each part to its complete box: each integer additive
equality is still present. The \(L^4\) triangle over the boundary
primes costs only \(T^{o(1)}\). This is not pointwise domination
on a rational arc.

Write \(K(\theta)=\sum_n c_n e(n\theta)\) for one complete box, with
\(c_n\) its nonnegative product count, \(N=\sum_n c_n\) and
\(E_{\rm box}=\int|K|^4\). In the exact boxes \(c_n\le1\); the arguments
also allow \(c_n\le T^{o(1)}\) and \(N\le T^{1/3+o(1)}\).
The [full fourth-moment box estimate](polylog-friable-energy-fourth-arc-boxes.md)
applies to \(K\) itself, with the subpower support slack \(2yT\).
If \(E_{\rm box}\ge T^\beta\), any fixed \(\xi<\beta-1/3\)
leaves only true reduced approximants with
\(B=T^\xi\) and \(q=T^{1-\xi+O(\varepsilon)}\) after the two relative
deletions. We choose the outer dyads with \(QB/T\le T^{O(\varepsilon)}\),
and \(\varepsilon\) smaller than all strict power margins below.

Let \(\Phi_{[Q,2Q),B}\) be the triangular majorant from that note,
with just the denominators \(Q\le q<2Q\). For an exact Mellin twist
put \(K_\sigma(\theta)=\sum_n c_n n^{i\sigma}e(n\theta)\).
For every real \(\sigma\), uniformly,
\[
 \int\Phi_{[Q,2Q),B}|K_\sigma|^4
   =\frac{4B}{T}\sum_{q\sim Q}\frac1q\sum_{a\bmod q}^{*}
                       |K_\sigma(a/q)|^4
     +O\!\left(T^{o(1)}\frac BT N^4
                   \left(\frac{yB}{Q}\right)^2\right).       \tag{1}
\]
Indeed for the real additive frequency
\(j=n_1+n_2-n_3-n_4\) the replacement in the \(q\)-th Fourier
coefficient is \(\widehat\phi(jB/qT)\to4\). The \(j=0\) term is
unchanged exactly. For \(j\ne0\), \(|j|\ll yT\), the even
kernel incurs \(O((yB/Q)^2)\) and
\(\sum_{q\sim Q}|c_q(j)|/q\ll\tau(|j|)\log(2Q)\). Here \(c_q(j)\)
is the Ramanujan sum, not a coefficient of the stock.
All signed product weights have total absolute mass at most \(N^4\).
The error at \(B=T^{5/12},\,Q=T^{7/12}\) is \(T^{5/12+o(1)}\).
Overlapping arcs are covered by the positive majorant; its integral
is not the integral over the union counted once.

On a subfamily \(\mathcal Q\) of these moduli, expansion over all
numerators, including nonunits, is an upper for the positive
center mean and gives
\[
 \frac BT\sum_{q\in\mathcal Q}\frac1q\sum_{a\bmod q}^{*}|K(a/q)|^4
 \ \ll\ \frac BT\big(|\mathcal Q|E_{\rm box}+T^{o(1)}N^4\big).
                                                               \tag{2}
\]
On the right the equality term is weighted by \(|\mathcal Q|\).
Every nonzero \(j\) is a true integer of size \(O(yT)\) and
has divisor-many \(q\mid j\). In the chosen outer box the second
term is already power-small relative to \(E_{\rm box}\).
By (2) one may discard any power-sparse family of denominators.
For \(D=T^\lambda\), the moduli whose \(y\)-smooth part is at least
\(D\) number \(\ll T^{o(1)}Q D^{-2/3}\) by the smooth divisor tail;
those with a perfect square divisor at least \(D\) number
\(\ll QD^{-1/2}\) by summation of \(1/d^2\) for \(d\ge\sqrt D\).
Take \(\varepsilon\) small relative to \(\lambda\).
Every remaining modulus is \(q=w m\), \((w,m)=1\), where \(m\)
is squarefree and its prime factors exceed \(y\), and \(w<D^{5/2}\).
To see the last bound, take out the full small-prime part and the
prime powers of exponent at least two; their respective sizes
are at most \(D\) and \(D^{3/2}\).
In CRT coordinates split the actual \(u,v\) by their residue
classes modulo \(w\). The \(w\)-part of the phase is constant on
each resulting genuine subbox. The triangle inequality and then
summing \(w\) lose at most \(T^{O(\lambda)}\), a tunable small power.
Thus an estimate with sufficient strict slack for those subboxes
on the rough squarefree \(m\) scale would pay the original centers.
This reduction is not a result just for prime moduli.

## 2. CRT output spectrum and the paid small-conductor sum

Now write \(q\) for a rough squarefree modulus in a dyad at the
remaining scale. Every actual product \(n\) is a unit modulo \(q\).
Let \(R(s)=\sum_{n+m=s}c_nc_m\) be the actual ordered positive sum
count. The exact center spectrum of the **square** is
\[
 \begin{split}
 \frac1{\varphi(q)}\sum_{a\bmod q}^{*}|K(a/q)|^4
  &=\sum_{r\mid q}\frac r{\varphi(r)^2}
       \sum_{\substack{\chi\bmod r\\ \mathrm{cond}(\chi)=r}}
          \left|\sum_s R(s)\chi(s)
                  \frac{c_d(s)}{\varphi(d)}\right|^2,
     \qquad d=q/r.                                         \tag{3}
 \end{split}
\]
Here \(\chi(s)=0\) if \((s,r)>1\), including the local principal
characters extended by zero when used on a prime field; at \(r=1\)
the empty character is one everywhere.
In CRT coordinates on the reduced numerators, a nonprincipal
output at a prime \(\ell\mid r\) gives the local multiplier
\(\tau_\ell(\bar\chi_\ell)\chi_\ell(s)/(\ell-1)\), with Gauss
modulus \(\sqrt\ell\). The principal output at \(\ell\mid d\)
gives \(c_\ell(s)/(\ell-1)\). The CRT inverse changes only the
unit-coordinate phase and has no effect on the squared factor
or the Ramanujan sum. Multiplicative Parseval on the full reduced
numerator group proves (3). Multiplying (3) by \(\varphi(q)/q\)
converts it to the normalization in (1).

Fix a literal conductor \(r\), and put \(L=Q/r\). Expand \(c_d(s)\)
over \(e\mid d\). A divisor-factor Cauchy upper, dropping
Möbius signs in that upper only, gives weights
\(T^{o(1)}(e/d)^2\). Extend the square over primitive \(\chi\bmod r\)
to all characters and use character Parseval. This gives a factor
\(\varphi(r)\), leaving \(r/\varphi(r)=T^{o(1)}\), and the squares
of the actual bins \(s\equiv k\bmod r,\ e\mid s\), \(k\) a unit.
Put \(C_-(e)=\sum_{e\mid s}R(s)\). The sum of those bins is
at most \(C_-(e)\). Their maximum is
\[
       \ll T^{o(1)} N\big(1+T/(er)\big)^{1/3}.
\]
Indeed \(e\) and \(r\) are coprime by squarefreeness of the same
\(q\). Fix the first actual product \(n\); the second is in one
true progression modulo \(er\), to which the smooth AP bound
applies. All weights in this comparison are nonnegative.
Since \(er\le q\le2Q\ll T\), the 1 is harmless.

Sum over the actual \(d\sim L\), enlarging the set of multiples
of \(e\) only after this estimate; there are \(O(L/e)\) of them
for \(e\le2L\). Thus the aggregate from this fixed \(r\) is
\[
 \ll T^{o(1)}\frac{N(T/r)^{1/3}}{L}
                   \sum_{e\le2L} e^{2/3}C_-(e)
 \ll T^{o(1)}N^3 T^{1/3}Q^{-1/3},                           \tag{4}
\]
using \(\sum_e C_-(e)\ll T^{o(1)}N^2\) since every \(s=n+m>0\).
There is no unidentified zero-sum contribution in this divisor
step. Summing all \(r\le C\) and multiplying by the arc weight
\(B/T\) gives \(T^{5/9+o(1)}C\) at the limiting box
\(Q=T^{7/12}, B=T^{5/12}\). Hence every fixed conductor cutoff
\(C\le T^{7/36-\varepsilon}\) has a fixed power saving below
\(T^{3/4}\), also with sufficiently small slack in the box.
This includes the completely principal output. It does not say
the whole rational center moment is small.

## 3. Full-conductor true factor spectrum and what is left

Let \(P=\varphi(q)\) and
\[
 Z_\lambda=\sum_n c_n\lambda(n)
            =\left(\sum_{u\in A_\pi}\lambda(u)\right)
             \left(\sum_{v\in D_\pi}\lambda(v)\right).
\]
The same identity holds after the genuine residue-subbox cuts
above. For primitive output \(\chi\bmod q\), set
\(T_\chi=\sum_s R(s)\chi(s)\). Extend all input characters
by zero on nonunits. With \(J_q\) the ordinary product-ring
Jacobi sum, the exact identity is
\[
 T_\chi=P^{-1}\sum_{\lambda\bmod q}
        J_q(\bar\lambda,\bar\chi\lambda)\,
                           Z_\lambda Z_{\chi\bar\lambda}.   \tag{5}
\]
For example, expand the Jacobi sum over \(t,1-t\) units.
Orthogonality in \(\lambda\) gives
\(t m=(1-t)n\) for the two actual products; such a \(t\) exists
exactly when \(n+m\) is a unit and is then
\(t=n/(n+m)\). The weight is \(\chi(n+m)\).
Locally the product of the inputs to \(J_q\) is nonprincipal:
two local principal inputs cannot occur. One principal input
gives Jacobi magnitude 1; both nonprincipal give \(\sqrt\ell\).
In all cases \(|J_q|\le\sqrt q\).

Squaring (5) in (3) gives prefactor \(q/P^4\).
The identical and swapped **unordered input pairs** together
cost at most
\[
       \frac{2q^2}{P^2}C_+(q)^2,\qquad
       C_+(q)=\sum_{n\equiv m\ (q)}c_nc_m .
\]
Indeed \(\sum_\lambda|Z_\lambda|^2=P C_+(q)\), and the
primitive-output subset can be dropped in this positive bound
on the two diagonals. Write \(C_+=C_{\rm eq}+C_{\rm alias}\).
Here \(C_{\rm eq}\ll T^{o(1)}N\);
\(\sum_{q\sim Q}C_{\rm alias}(q)\ll T^{o(1)}N^2\) by the
actual nonzero difference divisor bound; and
\(\sup_{q\sim Q}C_{\rm alias}\ll T^{o(1)}N(T/Q)^{1/3}\)
by the genuine AP cap. Weighted by \(B/T\), the diagonal bound
has exponents \(2/3\) and \(5/9\) at the limiting box.
The same estimate per character shift applies to a fixed or
\(q\)-dependent list with at most \(H\) shifts, at cost \(H\),
by \(\sum_\lambda|Z_\lambda Z_{\eta\lambda}|\le P C_+(q)\).
In particular the shifts of order at most \(T^{1/12-\varepsilon}\)
are paid: there are at most that quantity times \(\tau(P)\)
in the cyclic prime case, and the assertion for a list of the
stated cardinality holds on all rough squarefree moduli.
No small-order cardinality claim for general composite groups
is needed.

The full-conductor remainder is the signed correlation with
\(\lambda\mu\) primitive and \(\eta\notin\{1,\mu/\lambda\}\):
\[
 J_q(\bar\lambda,\bar\mu)
 \overline{J_q(\overline{\eta\lambda},\overline{\eta^{-1}\mu})}
 Z_\lambda Z_\mu
 \overline{Z_{\eta\lambda}Z_{\eta^{-1}\mu}}.                 \tag{6}
\]
A bound for its signed sum, averaged with actual center
weights \( (B/T)\varphi(q)/q\) and \(q/P^4\), would directly
attack the remaining full-conductor fourth moment. For prime
moduli the only other output is the already paid principal one.
For composite moduli there are also the larger proper
conductors in (3). Plain multiplicative Parseval on \(Z\) and
individual Jacobi magnitudes do not control (6) at the
required scale. Nor is it an unweighted Jacobi equidistribution
problem: the shifted coefficients are those of the same true
product block. No estimate for the general non-diagonal bank
is claimed.

## 4. Boundary of the true Mellin alternative

For completeness, the original cutoff can instead be
smoothed in \(\log(uv)\) with width \(\asymp H/T\),
\(H=T^{\beta-\varepsilon}\), about the two half-integer
physical endpoints. The error is supported in two true
windows of \(O(H)\) integers, and its *whole-torus* fourth
moment is at most \(H^{1+o(1)}\) by the AP cap and the cubic
trivial bound. This is not an error bound on an arbitrary
point measure. The exact Fourier kernel in the log variable
has size \(O_A(\min(1,1/|\sigma|)
(1+|\sigma|H/T)^{-A})\); its \(L^1\) is \(O(\log T)\) and
the tail at \(|\sigma|>T^{1-\beta+2\varepsilon}\) costs any
fixed power, uniformly in the completed blocks.

On a positive center measure, Abel summation bounds
the \(L^4\) norm at small \(|\sigma|\) by
\((1+|\sigma|O(\log y))\) times the supremum of the
**genuine untwisted truncated** center norms. The kernel
near zero has nonvanishing mass. One cannot replace those
truncations by the single full untwisted center via
positivity: the genuine products \(2,4,6\) have zero sum at
the reduced center \(1/3\), whereas the true truncation \(2,4\)
has nonzero sum. This is a Fourier-monotonicity guardrail,
not a counterexample to a frozen-cutoff estimate.

On a band \(|\sigma|\asymp S\), \(1\le S\le T\), the
**signed averaged** \(j\ne0\) term in the center expansion
is at most \(T^{o(1)}(B/T)T^{4/3}S^{-1/3}\). Indeed
the average over a genuine common \(\sigma\) supplies
\(\min(1,(S|\log(n_1n_2/n_3n_4)|)^{-1})\).
Fix three actual products, and use the real AP cap on the
fourth over the resulting short product-ratio interval;
a dyadic sum gives the stated bound. Exact product equality
has at most \(T^{o(1)}N^2\) records by divisors, even if
\(j\ne0\). The \(j=0\) part is still the actual averaged
Mellin-twisted additive moment times the zero arc coefficient.
A band upper for the true kernel can use its supremum
times the **positive whole** band integral; it must not
replace the low-frequency kernel by an artificial signed
average or take absolute values before the \(\sigma\) average.
Neither Mellin observation pays the required whole remainder.

[Finite replay](../experiments/polylog_friable_rough_center_modes.mjs)
checks actual prefix ties and even dyads, all CRT output modes
including proper conductors, the full primitive Jacobi
expansion and the angular centering.
