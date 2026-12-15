# Fixed genuine native substocks can defeat all-conductor variance

2026-12-15 UTC. A **counterexample to a broad auxiliary
variance assertion**, not to the full smooth energy question,
the exact full undecorated stocks, or a primitive-only estimate.

Use the [native dilation chart](polylog-friable-energy-dilation-alias-receivers.md)
with \(y=(\log T)^{3/2}\), \(Z=T^{5/8}\),
\(Q=T^\nu\), \(\nu=3/8+\epsilon\). Its centered variance is
\[
 D_{\mathrm{cen}}(q)=\frac1{\varphi(q)}\sum_{\chi\ne1}
                  |\widehat b_q(\chi)|^2|R_q(\chi)|^2 ,
 \qquad
 R_q(\chi)=\sum_{h\ne0,\ (h,q)=1}r_{B'}(h)\overline{\chi(h)} .
\]
Here b is the normalized genuine first-root early stock,
and \(B'\) is the same genuine stock in both gap slots.

## A fixed polynomial core, not a q-adaptive decoration

Split a fixed positive fraction of the top primes near y
into disjoint dense palettes for the mark and true-root
stocks; the mark primes are \(1\bmod4\).
Products of \(k=\lfloor\nu\log T/\log y\rfloor\)
distinct mark primes form an exponent-full
\(K=T^{\nu/3+o(1)}\) bank of true squarefree q at
height \(T^{\nu+o(1)}\). Fix \(0<\kappa<\nu\).
First retain an exponent-full
literal dyadic subbank, since only \(T^{o(1)}\) bands
are needed. Each retained q has the same number
\(\binom{k}{k_d}\) of divisors assembled from
\(k_d=\lfloor\kappa\log T/\log y\rfloor\) of its
top primes. Average over all such d from the whole
palette to find one genuine squarefree core dividing
a \(T^{-\kappa/3+o(1)}\) fraction of the retained q's. These q can all
be actual fourth-root divisors: extend each by true
late products in a disjoint palette below \(T/q\)
and lift by a power of 2 into the target dyad.

The primitive quadratic \(\chi_d\) is even. Fix one
early smooth stock U of size \(Z^{1/3+o(1)}\), using an
even number of top true root primes in a single
\(\chi_d=\pm1\) class, followed if necessary by a
dyadic 2-lift and a frozen power of 2 (subpower loss).
Half the root palette always shares one sign, so the
cardinality exponent is unchanged. Thus
\(|\widehat b_q(\chi_d)|=1\) for every q divisible by d;
here and below the notation means the induced character
on \(U_q\). No rule for U is changed from q to q.

For the gap stock start with N genuine even dyadic roots,
\(N=T^{1/3+o(1)}\), obtained by 2-lifting a fixed number
of distinct root-palette primes. Uniformly in each q,
\(M(q)=\sum_{h\ne0,\ (h,q)=1}r_B(h)=(1-o(1))N^2\).
To verify this without pretending residues of smooths
are independent, for a uniformly selected top-prime
subset expose all but a uniformly distinguished last
prime. With a fixed other endpoint and a fixed mark
prime \(\ell\asymp y\), a gap divisible by \(\ell\)
forces \(O(1)\) choices of the last prime, since its
2-lift exponent takes only two adjacent values over
the factor-2 prime band and the other factors are units.
There are \(\asymp y/\log y\) available choices and
\(O(\log T/\log y)\) tested primes in q. The union-bound
ratio is \(o(1)\); the literal pair diagonal is negligible.

For \(s\bmod d\) let
\[
 Q_q(s)=\sum_{h\ne0,\,(h,q)=1}
                  r_B(h)\chi_d(h)e_d(sh).
\]
Additive Parseval modulo d gives
\(\mathbb E_s|Q_q(s)|^2\ge M(q)^2/\varphi(d)\):
on each residue class the same \(\chi_d\) factor
may be taken out, then use residue Cauchy. Apply this
in the Hilbert space of the fixed q-bank divisible by d,
weighted by \(1/\varphi(q)\), to choose **one** s for
the entire bank. Put
\(w_\theta(x)=\frac12+\epsilon_0\cos(2\pi sx/d+\theta)\)
for fixed \(0<\epsilon_0<1/4\). Averaging the
literal weighted pair ledger in \(\theta\) gives
\(\frac14R(B)+\frac{\epsilon_0^2}{2}Q(s)\).
The identity uses the same weighted source in both
legs, r even, and the even quadratic character.
The triangle inequality shows that the full stock or
one fixed \(\theta\) has weighted squared norm at
least a constant times that of \(Q(s)\).
Bernoulli thinning with these weights gives one
genuine fixed \(0/1\) stock \(B'\) by Jensen, since
every used gap is nonzero. Exponent-full cardinality
follows after discarding exponential Chernoff tails.
If desired, a constant fraction of \(E(B)\) can also
be retained: fixing one vertex changes the energy by
at most \(4\sqrt{N E(B)}\), the sum of these influences
is at most \(4E(B)\), and bounded differences discards
an exponentially small lower tail. The polynomial
Hilbert lower survives either discard.

Consequently for this fixed actual chart,
\[
 \mathbb E_{q}D_{\mathrm{cen}}(q)
     \ge T^{-o(1)}\frac{N^4}{Q d^{4/3}}
     =T^{\,23/24-\epsilon-4\kappa/3-o(1)} .
\]
It exceeds the proposed sufficient exponent
\(17/24-2\epsilon/3\) if
\(0<\kappa<3/16-\epsilon/4\).
This example is **imprimitive** on the counted q, and
the stocks were chosen using one common fixed core.
It does not refute a result for the true full unweighted
stock, nor an upper solely for full primitive modes.

There is no corresponding obstruction to the signed
three-leg sum: the *single* named lifted mode has
pointwise upper \(T^{1+o(1)}/\varphi(q)\) by triangle,
including both first-root factors. Summing only q
multiples of its fixed d costs
\(T^{1-2\nu/3-\kappa/3+o(1)}\), below the goal.
This is an example where split-by-conductor **before**
Cauchy matters, not permission to bound all potentially
many imprimitive modes by the single-mode expense.

## Other exact checks for the genuine signed receiver

For all unit multipliers u define on every residue
\(G_q(s)=\sum_u b_u\sum_{h\ne0,\ h\equiv us\bmod q}r(h)\).
Its restriction to the units is the genuine dilation
ledger. Its unit-subgroup mean minimizes squared error
there, so
\[
 D_{\rm cen}(q)\le \frac1q\sum_{t\ne0}
        \left|\sum_u b_u\big(|F_B(tu^{-1}/q)|^2-|B|\big)\right|^2 .
\]
This genuine full additive projection may help with
positive kernels, although it does not evade the
fixed-core obstruction (it is an upper, not a claim of
cancellation).

In the exact signed kernel
\(\mathbf1_{uh\equiv vh'\bmod q}-1/\varphi(q)\),
where all four values are units and both gaps nonzero,
the sector \((u,v)\ge G,\ (|h|,|h'|)\ge D\) costs
\[
       \ll T^{o(1)} E G^{-1/3}(1+T/(Dq)).
\]
The multiplier-pair mass is \(\ll T^{o(1)}G^{-1/3}\)
by genuine smooth divisor counting. For fixed h,
choose its divisor \(d'\ge D\) and solve for \(h'/d'\)
in one literal residue class (all unit guards remain);
the Schur row and column counts are \(T^{o(1)}
(1+T/(Dq))\). The principal term obeys the same
bound. Separately a smooth-progression count in v
gives the unconditional sector bound
\(T^{o(1)} E T/(D q^{1/3})\) without multiplier-gcd
trimming; since for fixed h there are only
\(T^{o(1)}T/D\) such h', this pays \(D>T^{11/12+\eta}\)
at the critical E (with small fixed margins).
Neither calculation supplies the untreated sectors.

For direct cubic \(\Gamma\), if A is the positive
first product stock modulo q, all its elements units,
subtract its exact uniform unit reference and get
\[
 \Gamma=q^{-1}\sum_{t\ne0}
     \big(\widehat A(t)-|A|c_q(t)/\varphi(q)\big)
                         |F_B(t/q)|^2 .
\]
The h-unit condition is already enforced by the
first-root support. For the same real stock on both
gap legs only the positive real part of the
centered spectrum can hurt. Current uniform
absolute estimates do not control the untreated
quantity at the required scale.
