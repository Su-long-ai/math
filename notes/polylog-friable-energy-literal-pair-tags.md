# Literal pair-sum tags give the full energy estimator on small ordinary primes

2026-12-15 UTC · **Exact small-denominator phase separation, not an upper on the energy.**

Let \(A\) be a genuine dyadic \(y\)-smooth stock with nonnegative
weights \(w_a\le T^{o(1)}\) and mass \(N\le T^{1/3+o(1)}\).
We may use different stocks in the four slots, with the analogous
cross-energy bounds. Write \(s=a+b,\ t=c+d,\ H=s-t,\ P=abcd\),
\(J=s^2-t^2\), and \(\Omega=H/P\). Define the actual signed carrier
\[
 K_{p,k}(\theta)=\sum_{a,b,c,d}w_aw_bw_cw_d\,
                 e_p(k\Omega)\,e(\theta J).
\]
All denominators are units on ordinary primes \(p>y\). The term with
\(J=0\) is **exactly** the same physical energy \(E\), since the pair
sums are positive, and its phase is identically 1.

For \(Q=T^\alpha\), any fixed \(\alpha>0\), let \(p\) run over
ordinary primes in \([Q,2Q]\), \(k\bmod p\) over all residues, and
\(\theta\) over the real circle. Then
\[
 \mathbb E_{p,k}\int_0^1|K_{p,k}(\theta)-E|^2\,d\theta
       \ll T^{4/3+o(1)}+ T^{o(1)}E^2/Q.                         \tag{1}
\]
In particular if \(E\ge T^{2/3+\delta}\) with fixed \(\delta>0\),
this is a power-saving relative estimate; almost all joint samples
read \(E\) accurately. Unlike the earlier [un-tagged ordinary
variance](polylog-friable-energy-full-reciprocal-quartet.md),
there is no condition \(Q>T^{7/6}\).
This is a joint mean over actual \(k,\theta\), not a fixed-numerator
or prescribed-\(\theta\) claim.

## Why the exact tag matters

Real \(\theta\)-orthogonality first forces the same literal
nonzero \(J\) in the two words. For \(J\ne0\), the factorization
\(J=(s-t)(s+t)\) determines \((s,t)\) up to \(T^{o(1)}\) true choices.
With \(R(s)=\sum_{a+b=s}w_aw_b\), the sum of the squared masses in
the \(J\ne0\) levels is therefore
\[
 \ll T^{o(1)}\sum_{s,t}R(s)^2R(t)^2=T^{o(1)}E^2.
\]
For a pair with different real \(\Omega\)'s in the same tag level,
the nonzero integer numerator of their difference has polynomial
height, hence only \(O_\alpha(1)\) prime divisors in this ordinary bank.
The complete \(k\)-average has cost \(T^{o(1)}/Q\).
If their rational addresses agree exactly, fix the first word.
There are subpower choices for the other \((s,t)\), then \(H\ne0\)
and \(\Omega\) determine \(P\), and the ordered factor splits of the
literal \(P\) have subpower multiplicity. Multiplying by the
\(T^{4/3+o(1)}\) total word mass pays this real diagonal.
No shared-prime or palette assumption is needed for this exact
multiplicity step. A fixed polynomial increasing on the actual
positive sum interval can replace the square if its degree is
at least two: \(s-t\) divides its nonzero difference, and each
such shift leaves a nonconstant polynomial equation of fixed degree.

## The exact saturation of the independent pair-operator attempt

Map a left word \((a,b)\) to \((u,\bar s u)\in\mathbb F_p^2\),
\(u=(ab)^{-1}\bmod p\), and accumulate its real pair weight
\(w_aw_b e(\theta s^2)\) into the vector \(U\).
Use the reflected right address \((-\bar t v,v)\),
\(v=(cd)^{-1}\bmod p\), for the conjugate vector \(V\).
Then \(H/P\) is the ordinary dot product of the two addresses.
For \(k\ne0\), the full finite-field Fourier matrix has norm \(p\),
so
\[
       |K_{p,k}(\theta)|\le p\,\|U(\theta)\|_2\|V(\theta)\|_2.
\]

The average squared projected norm is an **exact pair-sum energy
with residue labels**: the \(s^2\) tag forces the same positive
physical \(s\); the residue product then forces the same unordered
residue pair. For fixed \(s\) there are at most \(p-1\) product
bins. Consequently for every prime in the bank,
\[
       \int\|U(\theta)\|_2^2d\theta\ \ge E/(p-1).
\]
Conversely the same-prime bank gives
\(\mathbb E_p\int\|U\|_2^2\ll T^{o(1)}(N^2+E/Q)\).
The actual same-pair/physical swap costs \(N^2T^{o(1)}\).
Any other word of the same \(s\) in the same residue product
bin forces \(p\) to divide one of the two nonzero physical
endpoint differences, so its incidence costs \(T^{o(1)}/Q\).
The reflected right projection satisfies the same statements.

Thus the standard positive norm estimate costs
\(T^{o(1)}(QN^2+E)\). Its \(E\) term cannot be removed by
improving mere **individual projected norm** counting:
the exact bins already force the displayed lower bound.
In the idealized case of product-uniform bins at each given
sum residue, the pair kernel on those row means is 1 when
the sum residues agree and \(-1/(p-1)\) otherwise. That
component still sees the true diagonal, even with perfect
product-residue marginals. The remaining hoped-for saving
must use an independent signed operator, differently coupled
physical tags, or new arithmetic on genuine pair representations;
it is not in (1).

**Next falsifiable test:** keep both literal tags and positive
physical equality mass while finding an independent low
carrier on a denser set than the exceptional set in (1).
In particular do not treat a congruence-zero excess as a
physical equality, or treat the \(\ll QN^2+E\) estimate as
an absorbing inequality.
