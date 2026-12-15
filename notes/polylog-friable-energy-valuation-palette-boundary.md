# Palettes small enough for valuation LP cannot compress the actual smooth carrier

2026-12-15 UTC. **Uniform entropy and gap-coset barriers,
not a counterexample to the original energy estimate.**

The [Hanson--Rudnev--Shkredov--Zhelezov paper](https://www.cambridge.org/core/journals/compositio-mathematica/article/sumproduct-problem-for-integers-with-few-prime-factors/75023652422D7AC31898E30E3825F437)
uses valuation Littlewood--Paley (Theorem 5.1) and an
S-unit graph argument (Lemma 6.3) after reducing to a
small common prime palette. Its main few-products
alternative does not apply to the almost-maximal true
product inventory here. The palette and coset issues
remain even for a direct use of those two inputs.

Let \(L=\log T,\ y=L^{3/2}\). For **any** fixed palette
\(\mathcal P\) of at most \(L^{b+o(1)}\) primes, with
\(b<3/2\), choose a fixed
\(\sigma>\max(0,1-1/b)\). Uniformly through polynomial
heights,
\[
            \Psi_{\mathcal P}(H)\ll T^{o(1)}H^\sigma.
\]
Indeed the Rankin Euler product is largest for the first
primes and has logarithm at most
\(L^{b(1-\sigma)+o(1)}=o(L)\) for \(0<\sigma<1\).
In the case \(|\mathcal P|\le C L\), any fixed positive
\(\sigma\) is available. In particular an exponent-full
genuine \(Q^{1/3+o(1)}\) mark bank at a fixed polynomial
height Q cannot be covered by \(T^{o(1)}\) such fixed
palettes for any \(b<3/2\). Letting the palette depend
on one fixed word does not provide a common family
across its genuine energy.

More strongly, for any such \(\mathcal P\), take
\(\sigma<1/3\). Decompose an actual smooth stock into
its \(\mathcal P\)-free cores \(c_j\), with \(M\) distinct
cores enumerated increasingly. They are still y-smooth,
so \(c_j\ge T^{-o(1)}j^3\), from the frozen ordinary
Rankin count. If the stock has size N,
\[
 N\ll T^{\sigma+o(1)}\sum_{j\le M} j^{-3\sigma}
                       \ll T^{\sigma+o(1)}M^{1-3\sigma}.
\]
Thus a near-full \(T^{1/3-o(1)}\) actual stock has
\(T^{1/3-o(1)}\) distinct cores in **every** palette
of size \(L^{3/2-c}\) for any fixed \(c>0\), even one
selected after seeing the true word graph. An intended
\(|A||B|^2\)-style receiver with B the remaining cores
would need core exponent \(<5/24\) to reach \(3/4\)
on a full root stock. At LP-usable rank \(O(L)\),
the same argument with arbitrarily small fixed
\(\sigma\) leaves the exponent of any polynomial
size substock unchanged. The primary theorem's
S-unit path count can work with \(o(\log T)\) fixed
rank (its proof's increasing path length), not with
a genuinely needed \(L^{3/2-o(1)}\)-prime alphabet.

For fixed rank \(O(L)\) there is also a direct positive
gap bound: every single multiplicative coset of this
palette group contains only \(T^{o(1)}\) actual
nonzero gaps of polynomial height. Compare to any one
actual gap in it and apply the same fixed-palette Rankin
bound to the true reduced numerator and denominator.
The [uniform literal nonzero gap upper](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
therefore pays each such coset at
\(T^{2/3-2\epsilon_0+o(1)}\). A \(T^{3/4-o(1)}\) gap
energy ledger requires at least
\(T^{1/12+2\epsilon_0-o(1)}\) of them.
At a fixed early physical anchor, different other
cores have different integer gaps before grouping;
coset batching at this usable rank does not remove
that extra root factor.

Finally, the literal unit gap and early multiplier in
the [native dilation variance](polylog-friable-energy-dilation-alias-receivers.md#5-one-centered-bound-would-pay-all-multiplicative-conductors)
are already in valuation zero at **every prime of the
native q**. An LP split there is trivial. A fresh
prime not dividing q does not define a valuation
projection on a residue modulo q: actual lifts
\(n,n+q\) can differ at that prime. Controlling that
failure requires the real signed alias estimate, not
the raw continuous valuation norm.

A general sparse square-function improvement cannot be
assumed from the number of nonzero valuations per root.
For example at the original cutoff the actual full
smooth root stock has at most \(O(L/\log L)\) nonzero
coordinates in each prime-valuation vector, and the
atoms for all primes are singletons. The singleton
square function is \(\sqrt N\). On a \(1/T\) interval
near the origin the actual Fourier sum is \(\gg N\).
Accordingly a hypothetical \(C_p^{O(L/\log L)}\)
square-function upper at every fixed \(p>6\) fails by
the fixed power \(T^{1/6-1/p+o(1)}\) on this *actual*
cutoff. This last test is silent at \(p=4\), so it
does not rule out a truly new short-height fourth
moment valuation theorem.


## A genuine small menu of literal alias quotients is paid

At a primitive divisor level \(d\mid q\) of the
[signed native variance](polylog-friable-energy-dilation-alias-receivers.md)
write \(B(n)=\sum_{u\mid n} b_u r(n/u)\) on the actual
signed product addresses. The squared spectrum is
unchanged on replacing multiplier quotients by these
products (conjugate the multiplier coefficient in its
absolute square). Keep the true q-unit filters.
For each true shifted alias \(n-n'=d k\), \(k\ne0\),
the absolute contribution is at most \(\sum_n B(n)^2\),
by real shift Cauchy, which is \(T^{o(1)}Z^{-1/3}E\)
by the exact dilation lemma.
At each divisor d, a named menu of K fixed low-rank
cosets contains at most \(K T^{o(1)}\) such integer k.
Sum the exact primitive divisor coefficients in absolute
value, \(\sum_{d\mid q}\varphi(d)/\varphi(q)=T^{o(1)}\).
The entire menu sector costs
\(K T^{o(1)}Z^{-1/3}E\).
There is room to absorb \(K<T^{1/6-2\epsilon/3-\delta}\)
at the near-target one-mark scale with fixed margin.
This also pays all **y-smooth** literal alias quotients
\(|k|\le T^{1/2-\delta'}\) with sufficient slack, by
their true Rankin cardinality. It does not say that
the remaining signed mass lives in such menus.

For two independent short multiplier stocks \(\mu,\nu\)
on the actual two CRT axes, of heights \(Z_1,Z_2\)
and individual mass bounds \(T^{o(1)}Z_i^{-1/3}\),
let \(\rho=(u'v)/(uv')\) be their **literal**
relative ratio. Writing \(\lambda=a/b\) reduced and
\(J=\max(a,b)\), its one-stock probability satisfies
\(C_\mu(\lambda)=\sum_g\mu(ag)\mu(bg)
\ll T^{o(1)} Z_1^{-1/3}J^{-1/3}\)
when nonzero. There are at most \(T^{o(1)}J^{2/3}\)
possible actual smooth reduced a,b in a dyad, so
\(\|C_\mu\|_2\ll T^{o(1)} Z_1^{-1/3}\), and similarly
for \(\nu\). Thus any fixed real \(\rho\) costs at most
\(T^{o(1)}(Z_1Z_2)^{-1/3}\) by ratio Cauchy,
including the genuinely parallel \(\rho=1\)
without any disjoint-palette premise.
Conditional on a multiplier quadruple, at both
divisor levels \(d_b,d_c\) its unit tests give one
CRT relation \(s'=\lambda s\bmod d_bd_c\).
There are at most \(O(1+T/(d_bd_c))\) possible literal
lifts on either side. Cauchy then bounds the total
gap weight by \(E T^{o(1)}(1+T/(d_bd_c))\).
After summing true divisors with the primitive
coefficients, the absolute sector for K named
low-rank relative-ratio cosets costs
\[
  K T^{o(1)}E(1+T/(bc))(Z_1 Z_2)^{-1/3}.
\]
This pays all their wrapped aliases, not merely
the principal zero. It has a useful margin in the
double **rare-mode test with unchanged cofactor
coefficients** when the multiplier exponent sum
exceeds \(3/4\) by the needed buffer. If the multipliers
are instead factored into both actual short cofactor
coefficients, the outside mass charge described in
the dilation note remains. Generic varying relative
ratios supply no such small common menu.


A concrete small-menu criterion is available. Take the fixed
core palette of primes at most L. If a literal quotient k
has y-rough part at most \(T^\rho\) and its top
\(L<p\le y\) part has at most \(\kappa L/\log L\)
distinct primes, then these two parts make at most
\(T^{\rho+\kappa/2+o(1)}\) possible core cosets.
The top support choices use the binomial count from a
palette of size \(L^{3/2+o(1)}\); bounded physical height
makes the exponent compositions subpower.
This certifies the corresponding alias sector whenever
\(\rho+\kappa/2<1/6-2\epsilon/3\) with a strict margin,
even when the full literal quotient is larger than
\(T^{1/2}\). The actual residual has not been placed in
such a chart.
