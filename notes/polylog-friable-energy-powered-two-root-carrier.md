# Powered two-root reciprocal carrier with a positive inner square

2026-12-15 UTC. **Sharper noise bound on a new actual carrier,
not an upper on its protected true-zero term.**

Let \(a=c_1 A,d=c_4 D\) be true roots on the retained
energy-bearing charts, with fixed subpower scalar labels and
squarefree variables A,D on fixed disjoint prime palettes.
Set \(P=AD\), of height \(T^{2+o(1)}\).
For the other two roots use the **same** actual smooth stock B
(with weights at most one); it need not use a third or fourth
private palette. Write \(h=b-c,\ H=a-d+h\), let \(N\) be its
mass, \(r(h)\) its literal difference law, \(E=\sum_h r(h)^2\),
and \(\mathcal E\) the actual energy of the marked chart.
After the extremizer and gcd trim, random coloring only the a,d
variables retains \(E T^{-o(1)}\) of the genuine numerator-zero
mass on such a chart; the two remaining slots may both be kept
in B. Fix a large **integer** \(m\), and put \(\Omega=H/P^m\).
For \(p>y\) ordinary and \(t\bmod p\),
\[
 K_p(t)=\sum_{a,d} e_p(t(a-d)/P^m)
                 |F_B(t/P^m;p)|^2,\quad
 F_B(\xi;p)=\sum_{b\in B}w_b e_p(\xi b).
\]
Fold only the literal denominators in this formula. The
true-zero term of \(K_p\) is exactly \(\mathcal E\). This
differs from a four-root denominator, where the last two
unmarked slots do not factor into this nonnegative square.

## 1. Exact powered moments on the same independent word stock

For each fixed even \(k\) the weighted count of signed literal
zero relations of **nonzero** \(\Omega_i\) satisfies
\[
      \#_{\rm wt}\{\textstyle\sum_{i=1}^k\pm\Omega_i=0,\
                           H_i\ne0\}
       \ll T^{k/3+O_k(1/m)+o(1)}
                         (E+T^{2/3})^{k/2}.                    \tag{1}
\]
Coefficients of absolute value at most the original positive
weights can be attached before averaging, including a common
fixed real phase \(e(\xi\Omega_i)\).
All \(m,k\) choices in (1) are fixed, not growing.

For a fixed denominator tuple, let \(p_I\) be the product
of actual primes occurring in **exactly** the nonempty
slot set \(I\subseteq[k]\) among the \(P_i\). Put
\(w_I=\log_T p_I,\ U=\sum_I w_I\); each slot has total
weight \(2+o(1)\). Multiply a rational relation by
\((\operatorname{lcm}_i P_i)^m\).
For each I one obtains a linear congruence in exactly
the \(H_i\) with \(i\in I\) modulo \(p_I^m\), and all
its coefficients are units there (the P's are squarefree).
For singleton I, \(p_I^m\mid H_i\), hence
\(w_I\le(1+o(1))/m\) on the actual nonzero stock.
The remaining union mass is at most half its total
occurrence weight, so \(U\le k+O_k(1/m)+o(1)\).
Dyadize U and the finitely many \(p_I\), count the
true smooth union in at most \(T^{U/3+o(1)}\) ways,
and allocate its primes to their actual index subsets.
Allocation costs subpower since k is fixed. The private
palettes then split the \(P_i\) into their actual A,D;
no modular representative is substituted for a root.

For a heavy I with \(w_I>2/m\), the modulus \(p_I^m\)
exceeds the whole range of H. Freeze all but two slots
in I; each remaining coordinate determines the other
in at most one way in the literal interval. Consequently
the probability of this congruence under the independent
laws \(r(h_i)/N^2\) is at most \(E/N^4\), by Cauchy
along that partial bijection. The fixed physical shift
\(a_i-d_i\) changes no squared norm.
Apply Finner to this **family of actual congruence tests**
with \(\lambda_I=w_I/(2+o(1))\). The incident weight at
each slot is at most one and
\(\Lambda=\sum_{\rm heavy}\lambda_I\) satisfies
\(U/2-O_k(1/m)-o(1)\le\Lambda\le k/2\).
This product-space Hölder step follows by applying ordinary
Hölder in each independent coordinate, with leftover exponent
assigned to the constant function 1. The count is at most
\(T^{U/3+o(1)}N^{2k-4\Lambda}E^\Lambda\), yielding (1)
since \(N\ll T^{1/3+o(1)}\).
The two-slot sharper count is also simple: \(P_1=gA'\),
\(P_2=gB'\) with coprime tails, and
\((A')^m\mid H_1,(B')^m\mid H_2\).
If the tails have maximum near J, their true smooth
choices with g cost \(T^{2/3+o(1)}J^{1/3}\), with
\(J\le T^{1/m+o(1)}\). The literal gap pairing is
injective, costing at most E. Thus the second moment is
\(\ll T^{2/3+1/(3m)+o(1)}E\).

The same argument can leave actual outer cofactors:
take genuine private A,D of scale \(T^\nu\) in both
\(a=A a',d=D d'\), and count literal shorter smooth
\(a',d'\) for each denominator pattern. The incident
normalization is \(2\nu+o(1)\) and the extra population
is \(T^{2(1-\nu)k/3+o(1)}\). When \(\beta\ge(4-2\nu)/3\) the union potential is
increasing, and the resulting norm bound at energy \(T^\beta\)
has exponent
\((2-\nu)/3+\beta/2+O_{k,\nu}(1/m)\).
For \(\beta=3/4\), any fixed \(\nu>7/8\) leaves a
strict margin with large enough fixed m. This yields
the literal cofactor-factorized version of the carrier
too; it does not assert that almost-full marks make
the cofactor phases independent.

For a prime bank of scale R, distinct rational relations
can alias modulo p only if p divides a nonzero integer
of polynomial height. Averaged over that bank the
extra complete-t k-moment is
\(T^{4k/3+o(1)}/R\). Thus a large enough fixed ordinary
exponent gives off-equality RMS/noise below target
on a density-one complete frequency bank. At the
critical scale (1) gives genuine norm exponent near
\(1/3+\beta/2=17/24\), stronger than a generic support
count on the four-root reciprocal addresses.

There is also a fixed literal numerator on a much
larger ordinary bank. For a nonzero combined address
\(S=A_0/D_0\) reduced, reciprocity gives a phase
\(-A_0\bar n\bmod D_0\) and real factor \(e(S/n)\).
Since \(|S|\ll T^{1-2m+o(1)}\), \(D_0\ge
T^{2m-1-o(1)}\); the complete reciprocal mean is
at most \(T^{o(1)}/D_0\). Standard interval completion
with Kloosterman sums gives error
\(T^{o(1)}D_0^{1/2}/R\); total denominator height is
at most \(T^{2mk+o(1)}\).
Remove all other coprimality conditions by actual
divisors, which costs subpower; it does not align
ordinary phases. Taking m large after k and the
ordinary-bank scale R sufficiently large pays the
nonzero terms. Restrict the nonnegative even error
moment to actual primes by their density. There is
no uniform claim at a small ordinary-prime scale
from this fixed-numerator completion.

## 2. One common additive retune saves the small-prime RMS

There is a second, independent alias receiver:
\[
 K_p(t,z)=\sum_{a,d} e_p((z+t/P^m)(a-d))
                         |F_B(z+t/P^m;p)|^2 .
\]
The same common z preserves every physical H=0.
In the complete joint (t,z) variance of off-equality,
nonzero modular-H collisions need both
\(H_1\equiv H_2\ne0\bmod p\) and \(P_1^m\equiv P_2^m\bmod p\).
For a density-one bank \(p\asymp R\), true divisor
averaging on nonzero \(P_1^m-P_2^m\) gives
\(T^{o(1)}(T^{2/3}+T^{4/3}/R)\) denominator pairs.
The first term is the true P diagonal (private split).
Separate true divisor averaging on gaps gives
\(\sum_s r_p(s)^2\ll T^{o(1)}(E+T^{4/3}/R)\).
For every allowed denominator pair the shifted modular gap
cross-count is bounded by that same actual norm using
Cauchy. The real \(H\ne0\) that alias to zero modulo p
contribute unmodulated mass \(\ll T^{4/3+o(1)}/R\)
on the same typical bank. Thus the joint RMS is
\[
 T^{o(1)}
  \big[(T^{2/3}+T^{4/3}/R)(E+T^{4/3}/R)\big]^{1/2}
      +T^{4/3+o(1)}/R.                                         \tag{2}
\]
At \(E\asymp T^{3/4}\), \(R>T^{7/12+\epsilon}\)
already suffices. No high powered denominator is needed
for (2). This is joint uniform (t,z), **not** a pointwise
estimate for a prescribed z or for t=0.

One may instead average a common true real \(e(\theta H)\)
and independently sampled ordinary primes and numerators.
The real variance then requires \(H_1=H_2\ne0\) exactly;
distinct P pairs in a contributing tuple require each
prime to divide the same nonzero integer
\(H(P_1^m-P_2^m)\). With separate ordinary prime banks
whose size product is R, the extra variance is
\(\ll T^{4/3+o(1)}E/R\), and the literal denominator
diagonal costs \(T^{2/3+o(1)}E\).
This preserves the same protected constant on the
exact physical angle and permits several smaller
ordinary banks. Restriction to a small real-frequency
set is an additional cost, not free.

## 3. A sharp sign-mask obstruction, not a completion

The remaining task is an **independent signed upper**
on this same carrier. A one-sided outer phase mask
does not suffice: if \(f\ge0\) and
\(g(x)=f(x)\cos(2\pi x)\le0\), then
\(|\widehat g(j)|\le-\widehat g(0)\).
The constant harmonic after outer reweighting has
literal gap \(h=0\), hence the large protected mass
from \(b=c\) times both outer stocks
(\(T^{1+o(1)}\) on full scales).
The desired harmonic carries the actual energy
and its coefficient is no larger. Dropping that
literal gap destroys the pointwise nonnegative
inner square. Forcing zero mean of the negative
mask makes it vanish identically. Thus neither
independent outer-phase alignment nor a formal
first-harmonic deletion proves the desired upper.
The below-target noise estimates are genuinely
on the more flexible same carrier; the signed
upper retaining its exact physical constant is
still not established.


## 4. Complete polynomial retunes and the outer-only operator

One can eliminate all modular aliases at every fixed even
order k using the same common real parameters \(z_j\):
retain addition of
\(H\sum_{j=0}^{k-1} z_j P^j\) to each phase.
Real completion gives the true integer equations
\(\sum_i \pm H_i P_i^j=0\) for \(0\le j<k\).
Vandermonde forces the signed H-sum separately within
each literal P-group to be zero. A group of size one
is impossible in the off-equality moment, and once
the equations hold all the native rational characters
also cancel, at **any** ordinary primes.
For a group of size s, choose its one true outer pair
(\(T^{2/3+o(1)}\) possibilities), freeze all but two
h-lanes and use \(E N^{2(s-2)}\).
With at most \(k/2\) groups this again gives norm
\(\ll T^{1/3+o(1)}\sqrt{E+T^{2/3}}\).
This is over the full retune torus. A very narrow chosen
archimedean sign box may have negligible density; the
moment is not a claim on that box.

The outer phase matrix \(M(a,d)=e_p(t(a-d)/(AD)^m)\)
also has a genuinely square-root operator bound on large
ordinary banks after complete t averaging. Assume \(m>1\)
and remove the fixed scalar primes from the variable
palettes. Expand \(\operatorname{Tr}(MM^*)^s\) into
an alternating \(2s\)-slot real phase relation.
Delete immediate backtracks (two adjacent equal opposite
neighbors) at cost one free true root each. In a remaining
cycle, each prime unique to one A-slot divides the
literal nonzero difference \(D_{i-1}^{m-1}-D_i^{m-1}\),
by combining that A-slot's two incident terms and
reducing the normalized numerator at the prime.
The symmetric statement holds for D-slots.
Shared primes have a witness in another slot of the
same physical palette. For each side, expose slots forward
or reverse; the two orders reconstruct a product equal
to that side's total shared prime weight. With all
opposite labels already known, enumerate the unique
prime factors by the divisor count on the indicated
true difference. Without the opposite labels first,
drop that enumeration, still keeping the dyadic unique
weights. If their log-heights sum to \(U_A,U_D\), the
first-D order gives total exponent
\(s/3+(U_D-U_A)/6\), and first-A gives the reverse
difference. Choose the smaller after freezing those
dyads. The nonbacktracking count is \(\ll T^{s/3+o(1)}\)
and with backtracks it is \(\ll T^{(s+1)/3+o(1)}\).
Ordinary prime alias averaging and fixed large s thus
give \(\|M\|_{\rm op}\ll T^{1/6+\epsilon}\) on a
density-one bank when its scale is sufficiently large.
This bounds arbitrary independent row/column masks on
the **outer** phases. It does not control
\(|F_B(t/P^m;p)|^2\), which depends jointly on both
indices; treating it as a separable mask would lose
the protected true energy.

[Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49672066266/job/152998552320) checked 858,789
literal coefficient congruences (498,333 heavy
partial-bijection checks), 57,088 nonidentical signed
relations, 12 joint modular readings, three fully
summed finite character checks and nine common real
and modular readings. The zero term is checked separately
from the alias/noise parts, not discarded as a diagonal.
