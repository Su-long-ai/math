# Stretched-exponential prime-bank tails in the actual energy

19 December 2026 UTC. **A relative discard for a true physical slot,
on the frozen-height norms. It is not an upper bound for the
remaining S01 energy or a conditional coprimality estimate.**
This sharpens the earlier
[fixed-power bank exclusion](polylog-friable-energy-low-prime-bank-exclusion.md)
at a genuinely shorter marking height. The extra input is the
weighted divisor recovery of a literal nonzero difference.

## 1. Statement with a frozen cutoff

Use the palette \(B\subseteq\{p:p\le y\}\), frozen cutoff
\(y\le C L^{3/2}\), original maximum height \(V\), and \(L=\log V\).
Write \(A(H)\) for the positive stock up to the real height \(H\);
the full stock or its squarefree substock may be used throughout.
Set \(A(H)=\varnothing\) for \(H<1\). Write \(N(H)=|A(H)|\)
and \(E(H)\) for its ordered true additive energy. For that
same stock use the norms
\[
 \|F\|_{\lambda,\int}=\int_1^V F(H)H^{-\lambda}\frac{dH}{H},
 \qquad
 \|F\|_{\lambda,\sup}=\sup_{1\le H\le V}H^{-\lambda}F(H),
 \qquad 2/3<\lambda<3/4.
\]
All functions used in these norms are nonnegative.

Let \(\mathcal B\subseteq B\) be a bank fixed in advance (it may
depend on \(V\)), with \(L^{b_1}\le p\le L^{b_2}\) for its primes,
where \(0<b_1\le b_2\) are fixed. Write
\(n_{\mathcal B}=\prod_{p\in\mathcal B}p^{v_p(n)}\).
Put \(U=\exp(L^\tau)\) with fixed \(\tau<1\). Let \(P(H)\)
count the actual equal-sum words at height \(H\) for which
one specified original slot has \(n_{\mathcal B}\ge U\).
It can also count any subcollection of that positive set.

Suppose there are fixed \(0<\alpha<1\) and \(\eta>0\) such that
\[
       3\alpha+\eta<\lambda,\qquad
       \max\{b_2(1-\alpha),\,1-b_1\eta\}<\tau.                 \tag{1}
\]
For either of the two norms, and every fixed
\(\max\{\tau,\tfrac32(1-\lambda/2)\}<\kappa_d<1\), there
is \(c>0\) such that
\[
     \|P\|_\lambda \ll
          e^{-cL^\tau}\|E\|_\lambda+\exp(O(L^{\kappa_d})).
                                                                  \tag{2}
\]
Any of the four slots, or their union, is allowed by symmetry and
positivity. No independence of the four roots or of the primes
within a true additive word is assumed. In particular, in the
macroscopic-growth case \(\|E\|_\lambda\ge e^{c_0L}\) for fixed
\(c_0>0\), the additive term is negligible and this is a
relative stretched-exponential discard.

## 2. Real labels, true short heights, and the zero term

Reorder the chosen slot as the first summand. On its actual
bank part use the first product of prime factors reaching \(U\)
in a deterministic order; repeated primes are allowed. Its
true divisor \(D\) belongs to \([U,yU]\). By Rankin the number
\(\mathcal K\) of all such possible marks satisfies
\[
 \mathcal K\le (yU)^\alpha
       \prod_{p\in\mathcal B}(1-p^{-\alpha})^{-1}
 \le U^\alpha\exp(O(L^{b_2(1-\alpha)}+\log L)).              \tag{3}
\]
The Euler bound uses \(\sum_{n\le L^{b_2}} n^{-\alpha}\);
no prime-density hypothesis is needed. If there are no labels
then \(P=0\).

Let \(\mathcal B_0\) be a uniform bound for the number of label
divisors of any **nonzero literal** \(h\) with \(|h|\le V\).
For such \(h\), use
\[
 \#\{D:D\mid |h|,\ U\le D\le yU,\ \operatorname{supp}D\subseteq\mathcal B\}
 \le (yU)^\eta\prod_{\substack{p\in\mathcal B\\p\mid h}}
                                      (1-p^{-\eta})^{-1}.
\]
There are at most \(L/(b_1\log L)\) distinct bank primes dividing
\(|h|\), and each contributes \(O_\eta(L^{-b_1\eta})\) to the
logarithm of that product. Thus one can take
\[
 \mathcal B_0\le U^\eta
           \exp(O(L^{1-b_1\eta}/\log L+\log L)).             \tag{4}
\]
Valuations cause no additional cost since the geometric series
was extended to all nonnegative exponents. This is **not**
the maximum unweighted divisor function through \(V\).

Denote the actual stock with \(D\mid n\) by \(A_D(H)\) and
write \(r_A(h)\) for the ordered difference count of \(A=A(H)\).
For each label, bound its assigned count positively by the
inner product between \(r_{A_D(H)+A(H)}(S)\) and \(r_{A(H)+A(H)}(S)\)
at the **same actual** \(S\). Cauchy gives the factor \(E(H)\)
times the square sum of the first count. Transpose the latter
exactly to
\[
 \sum_h r_{A_D(H)-A_D(H)}(h)\,r_A(h).
\]
At \(h=0\) this is \(|A_D(H)|N(H)\le N(H/U)N(H)\) per label.
For the nonzero terms write \(h=Dj\). Genuine division by \(D\)
and enlargement to \(A(H/U)\) give
\(r_{A_D(H)-A_D(H)}(Dj)\le r_{A(H/U)-A(H/U)}(j)\).
This is also valid for the squarefree stock, since a divisor
of a squarefree root is squarefree. Cauchy over the real
\((D,j\ne0)\) pairs bounds the total nonzero square mass by
\[
    \big(\mathcal K E(H/U)\big)^{1/2}
                       \big(\mathcal B_0 E(H)\big)^{1/2}.
\]
The second factor uses (4) on the physical \(Dj\), not on a
formal zero frequency. Summing the assigned words using
Cauchy once across the labels now gives
\[
 P(H)\ll
  \mathcal K^{3/4}\mathcal B_0^{1/4} E(H)^{3/4}E(H/U)^{1/4}
    +\mathcal K\big(E(H)N(H/U)N(H)\big)^{1/2}.              \tag{5}
\]

For the first term, take either the supremum or Hölder in
the same integral variable \(H\), then change the real
height \(H/U\) in the shortened energy. This costs precisely
\(U^{-\lambda/4}\) in the norm, with the new upper truncation
at most \(V\). Equations (1), (3), and (4) give the negative
exponent \((3\alpha+\eta-\lambda)L^\tau/4+o(L^\tau)\).
For the last term, use \(N(H/U)\le N(H)\) and Hölder in
the same norm. Rankin at a fixed \(\sigma<\lambda/2\)
bounds \(\|N^2\|_\lambda\) by
\(\exp(O(L^{\frac32(1-\sigma)}))\), since the powers of
\(H\) are integrable for the integral and bounded for the
supremum. We may choose \(\sigma\) with
\(\tfrac32(1-\sigma)<\kappa_d\). As
\(\mathcal K\le\exp(O(L^\tau))\), a final
\(2ab\le u a^2+u^{-1}b^2\) with \(u=e^{-cL^\tau}\)
keeps this expense in the additive term of (2).
In a fixed near-extremal height version with \(\log T\asymp L\),
\(E(T)\ge T^\beta\) and \(E(T/U)\le U^{-\beta}E(T)\),
one can instead set \(\lambda=\beta\) in the strict conditions:
the actual last term of (5) is already relatively
power-small because \(\beta>2/3\) and the label costs are
subpower. No double-slot GCD or squarefull trim is required.

## 3. Thresholds and the limitation for independent support

If the bank occupies a thin logarithmic band with
\(b_1,b_2\) arbitrarily close to \(b\), the limiting optimum
in (1), when its parameters are interior, is
\[
        \tau_*=\frac{1+b(3-\lambda)}4 .
\]
Indeed impose \(\eta=\lambda-3\alpha\) in the limiting
optimization and equate the two loss exponents:
\(\alpha=(b(1+\lambda)-1)/(4b)\) and
\(\eta=(\lambda-3+3/b)/4\). The interior conditions are
\(1/(1+\lambda)<b<3/(3-\lambda)\).
In a proof take strict slack in all inequalities and allow a
small positive width of the band. As an explicit example,
\(\lambda=.749,\ [b_1,b_2]=[1.29,1.30],\
\alpha=.244,\ \eta=.016,\ \tau=.984\) gives
\(3\alpha+\eta=.748\) and the two loss exponents .9828
and .97936. This already discards a genuinely subpower
bank part in a single true slot.

There is also an arbitrary **preset** sparse-bank version. If
the bank has at most \(O(L^\omega)\) primes, all at least
\(L^{b_1}\), replace \(b_2(1-\alpha)\) by
\(\omega-b_1\alpha\) from its actual cardinality in (3).
When the minimizer is interior, the limiting threshold is
\(\tau_*=(3\omega+1-b_1\lambda)/4\).
Uniform strict parameters allow a union of
\(\exp(o(L^\tau))\) preassigned banks in the macroscopic case.
This is not a bound for a bank chosen after seeing the
individual roots.

For interpreting the overlap scale, the retained energy words
have at most \(L^\tau/(b_1\log L)\) distinct primes in the
specified band at each slot. Uniformly drawn supports in a
whole thin logarithmic band of exponent \(b\), with the two
sizes \(t_1,t_2=o(m)\) in a bank of \(m\) primes, have
disjointness ratio
\[
 \frac{\binom{m-t_1}{t_2}}{\binom m{t_2}}
        =\exp\!\left(-(1+o(1))\,t_1t_2/m\right).
\]
Even at the permitted sizes for a full bank near \(b=1.30\)
this toy benchmark has log exponent near
\(2\tau_*-b=(1+b(1-\lambda))/2\), below .67 near
\(\lambda=.75\). In the explicit interval above the upper
exponent for the benchmark is at most \(2\tau-b_1=.678\)
(up to log factors and the chosen full bank size).
For a bank with exponent \(b\ge1.31\) the crude full height
bound \(t_i\ll L/\log L\) already limits this flat benchmark
to exponent \(2-b\le .69\) when \(m\asymp L^b/\log L\).
These are only statements about uniform whole-bank sampling,
not estimates for conditioned real witnesses or for
arbitrarily concentrated narrow subsets. In particular they
cannot replace the exact weights of the
[colour-noise comparison](polylog-friable-energy-color-noise-and-independent-saddle.md).
The new positive assertion is (2). The remaining energy
could still depend on strong joint correlations of actual
prime choices at the same physical difference.
