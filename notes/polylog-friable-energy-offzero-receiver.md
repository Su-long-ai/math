# A positive off-zero receiver above half height

2026-12-15 UTC · **Conditional receiver, not an energy proof.**
The [current fixed-power bound](polylog-friable-energy-bourgain-fixed-power.md)
and [genuine inverse interval bound](polylog-friable-energy-inverse-receiver.md)
do not establish the two dispersion estimates below.

Let $A=F_X$, $n=|A|=X^{1/3+o(1)}$,
$E=E^+(A)$, and $Q=X^\theta$ with $1/2<\theta<5/8$.
Let $\mathcal D$ contain the genuine $y$-smooth positive divisors
in $[Q,yQ]$ of any element of $A$, where $y=(\log X)^{3/2}$.
Each root in $A$ has such a divisor by taking a prime-factor prefix;
$\#\mathcal D\le Q^{1/3}X^{o(1)}$.
Use the exact nonnegative integer functions
\[
 r_2(h)=\#\{a-b=h:a,b\in A\},\quad
 r_4(h)=\#\{a+b-c-d=h:a,b,c,d\in A\}.
\]
Define $B_j=\sum_{q\in\mathcal D}\sum_{0\ne h,\ q\mid h}r_j(h)$.
If one can prove on this same bank
\[
 B_2\ll X^{1/3+o(1)}Q^{1/3},\qquad
 B_4\ll X^{4/3+o(1)}Q^{-2/3}, \tag{*}
\]
then the frozen $3/4-\delta$ energy target follows.

In fact for each $q$ the additive zero frequency in the
three-root congruence is $n^3/q$. On all other frequencies take
a second and a fourth moment, then Cauchy–Schwarz the sum over
$q$. Those moments can be bounded by **complete** discrete
moments, because they are nonnegative. Exact orthogonality
gives $\sum_q M_2(q)=n\#\mathcal D+B_2$ and
$\sum_q M_4(q)=E\#\mathcal D+B_4$.
A true solution is covered by marking the last root and keeping
its congruence on the other three; their integer values
determine the fourth, so there is no fourth coefficient.
Hence under (*),
\[
 E\ll X^{1+o(1)}Q^{-2/3}
     + X^{1/6+o(1)}Q^{1/3}\sqrt{E}
     + X^{5/6+o(1)}Q^{-1/6}.
\]
Absorb the middle term using $ab\le a^2/2+b^2/2$ with
$a=\sqrt E$. All exponents are strictly below $3/4$ in the
open range of $\theta$. At $\theta=9/16$ the respective
exponents after absorption are $5/8$, $17/24$, and $71/96$;
the weakest is $71/96<3/4$.
This is why the off-zero receiver should be tested *above*
half height. It does not need a cancellation estimate for the
zero-shift $E$ inside the complete fourth moment, and one
should not substitute the nonprincipal additive Fourier
moment for the off-zero **integer shift** inventory.

Current direct divisor/energy estimate for $B_2$ instead is
$X^{1-\eta/2+o(1)}Q^{-1/3}$ using the fixed-power energy bound
and the divisor-book $L^2$ calculation. It does not reach (*)
at this scale. The standard AP receiver alone also fails.
For a candidate modulus bank, all coarse integer gaps
$h/q$ must be paid: proving an estimate only for $O(1)$
quotients does not imply (*). The C++ diagnostic compares
the exact off-zero pair and off-zero four inventories with
the corresponding random-volume references on a smaller
native dyadic slice, without a finite exponent fit. The pinned [Actions run](https://github.com/Su-long-ai/math/actions/runs/49488625523/job/152349458981) passed. At $X=2^{18}$, the 334 genuine markers in the slice covered 3,158 of 3,203 roots: $B_2$ was about $7.62\cdot10^6$ versus $1.07\cdot10^6$ from the diagonal reference; $B_4$ was about $3.86\cdot10^{13}$ versus $2.22\cdot10^{13}$ from the random-volume reference. These are arithmetic diagnostics at a density outside the limiting regime, not bounds proving (*).

## Why single-modulus local geometric caps are insufficient

This is an abstract prime-ring obstruction, not actual smooth
or genuinely marked data. For arbitrarily large primes $p$,
choose $b=\lfloor\exp\sqrt{\log\log p}\rfloor$,
$k=\lfloor2\log p/(3\log b)\rfloor$, $N=b^k$ and
$D=\{0,\ldots,b-1\}^k$. Take independent uniform
$w\in\mathbb F_p^k$ and $u,v\in\mathbb F_p$.
Form three translates of $w\cdot D$ by $u,v,u+v$ respectively.
Injection fails with probability at most $(2b-1)^k/p=o(1)$,
by testing nonzero digit differences. The three shifts have
individually uniform pair differences, so their expected total
overlaps are at most $3N^2/p$. With probability $1-o(1)$,
removing the overlaps and zeros deletes $O(p^{1/3+\epsilon})$
points for any fixed small $\epsilon>0$.

To control prescribed windows, let $S\subseteq\mathbb F_p$ have
size $H\ge1$, fix the shifts, and set
$R=(\log p)^2N(H/p)^{1/3}$. If $R>N$ there is nothing to show.
Otherwise $R\ge p^{1/3-o(1)}$. If there are at least $R$ digit
hits, pick $m=\lfloor k/4\rfloor$ independent hits in order,
in at least $(R/2)^m$ ways: the span of $i<m$ digit vectors
contains at most $b^i\ll R/2$ digit vectors by coordinate
pivots. For each independent ordered $m$-tuple of addresses,
the $m$ evaluations under $w$ are independent uniform
residues. Thus the chance of this occupancy is at most
\[
 (2NH/(pR))^m\le (2/(\log p)^2)^m
             =p^{-\Omega(\sqrt{\log\log p})}.
\]
Union over the three translated roles and over all raw and
inverse unit-step APs (or any predetermined polynomial-size
family of test sets). Removing overlaps cannot worsen a cap.

The three roles support $[b(b+1)/2]^k=p^{4/3-o(1)}$
coordinatewise no-carry solutions $a+b=c$. These are distinct
field triples. Each removed value occurs in at most $N$
triples, so at most $p^{1+\epsilon+o(1)}$ are lost.
The signed discrepancy after even the exact all-residue
principal term is thus $p^{4/3-o(1)}$, not merely an artefact
of bounding the absolute cubic Fourier moment.
The stock sizes have the half-height order $p^{2/3+o(1)}$,
are pairwise disjoint units and obey quantitative raw and
inverse short-AP caps.

One can also make the very large discrepancy over squarefree
$q=\prod p$ with $\min_{p\mid q}p\to\infty$ and
$\max_{p\mid q}p=q^{o(1)}$ by taking true CRT products of the
three local stocks. Both size exponents and solution exponents
multiply in the intended logarithmic sense, so total stock
size is $q^{2/3+o(1)}$ and discrepancy $q^{4/3-o(1)}$.
Every normalized true divisor projection has flat fibres
$d^{-2/3+o(1)}$. For a raw or inverse unit-step AP of length
$H$ choose a true divisor $d\in[H,H\max p]$ by prefixing.
Projection of the $H$ indices is injective, and inversion
preserves the projection cardinal; at most $H^{2/3}q^{o(1)}$
hits occur. Absolute true divisor projections, restricted
unit geometry, and the abstract CRT product rule therefore
do not force the desired mixing. The stocks at different
native moduli do **not** come from one fixed smooth integer
set, have no positive smooth factorization guarantee, and
do not supply genuine fourth-root marks. This does not
contradict the proposed off-zero estimates (*) on actual
roots.
