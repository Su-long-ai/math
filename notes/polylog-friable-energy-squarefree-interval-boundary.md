# Exact squarefree interval lift and its prime-profile boundary

2026-12-15 UTC · **Proved reduction, not an exponential-sum bound.**

Take disjoint bands of integer factors between \(2\) and
\(y=(\log X)^{3/2}\), allowing any prescribed holes. Let
\(\mathcal P_j\) be exactly the allowed prime members of band \(j\).
Choose \(k_j\) factors in band \(j\), with total
\(k=\sum_j k_j=O(\log X/\log\log X)\).
This note compares the full profiles (without an extra literal
product-height window). Assume the target prime-only profile is
realized: \(|\mathcal P_j|\ge k_j\) for every occupied band.
The intervals must not silently add primes outside the intended
palette when applying the comparison to a palette extremum.

If the output is squarefree then all factors are distinct and
pairwise coprime. After dividing the ordered representation weight by
\(\prod_j k_j!\), each unordered factorization contributes one.
Each composite factor uses at least one distinct prime \(\le\sqrt y\),
so there are at most \(R=\pi(\sqrt y)\) composite factors, with at
most \(R\) additional primes \(>\sqrt y\). A descriptor \(C\)
is the actual set of all composite factors, with product \(c_C\)
and occupancy vector \(\mathbf r(C)\). There are at most
\(\sum_{j=0}^R y^j=X^{o(1)}\) descriptors and \(c_C\le y^R=X^{o(1)}\).
Writing \(P_{\mathbf k'}\) for products of distinct allowed primes
with those band counts, the exact weight is
\[
 W_{\rm sf}(n)=\sum_C\mathbf1_{\{n=c_C u,\
                    u\in P_{\mathbf k-\mathbf r(C)},\ (u,c_C)=1\}}.
\]

## Positive fourth moments

For every positive integer modulus \(q\), let \(E_q\) denote the
complete additive congruence moment, also using \(q=\infty\)
for integer equality. Congruence under multiplication by \(c\)
is just congruence ignoring a factor \(g=(c,q)\), so
\(E_q(cA)=E_{q/g}(A)\le gE_q(A)\) by Cauchy on sum-residue fibres.
For actual equality a common dilation leaves the moment unchanged.
Thus by positivity and the fourth-norm triangle, the left-hand stock
has energy at most \(X^{o(1)}\) times the maximum deficient prime
profile energy. This upper bound does not impose positivity on
an individual Fourier coefficient.

The deficient prime profile can be padded back to the fixed prime
profile even for an arbitrarily sparse palette. Call band \(j\)
dense if \(|\mathcal P_j|\ge8k_j\). The sum of all other bank sizes
is at most \(8k\); expanding all their words costs at most
\(2^{8k}=X^{o(1)}\). Freeze a single literal sparse product, and
consider any congruence record of the resulting dense inventory.
Pad each dense band with \(r_j\) randomly selected fresh prime
factors from that band; the union used by the four roots has size
at most \(4k'_j\), and every sequential padding draw avoids it
with probability at least \(3/7\). The full padding avoids all
roots with probability \(\exp(-O(R))=X^{-o(1)}\). In the frozen
sparse bands, deterministic padding is available because the original
profile was realized. Averaging shows one common padding retains
\(X^{-o(1)}\) of all quadruples. Dilation preserves their original
congruence even if the padding is not a unit modulo \(q\); all four
padded roots belong to the full fixed prime profile, and common
dilation is injective on literal roots. Therefore uniformly in \(q\),
\[
 E_q(P_{\mathbf k})\le E_q(W_{\rm sf})
       \le X^{o(1)}E_q(P_{\mathbf k}).
\]
If a target band has fewer primes than \(k_j\), the displayed
comparison to its empty prime profile is not claimed. Adding a
dyadic window on the left still gives the upper bound by positivity;
padding does not guarantee ending in that same literal window on
the right. Primes above \(\sqrt y\) need not be dense in an arbitrary
palette, which is why the sparse-band step is part of the proof.

## Exact signed Fourier conversion

In the formal multiplicative group ring \([u][v]=[uv]\), the
prime profile is the coefficient of \(\prod_j z_j^{k_j}\) in
\(\prod_{j,p\in\mathcal P_j}(1+z_j[p])\).
The coprimality cut in each \(C\)-descriptor deletes at most \(2R\)
such factors, by multiplying inverse series
\(\sum_{\ell\ge0}(-1)^\ell z_j^\ell[p^\ell]\) and retaining only
the requested coefficient. This gives an exact, signed sum of at
most \((k+1)^{2R}=X^{o(1)}\) deficient prime-only profiles with
integer frequency dilations; summing over \(C\) remains \(X^{o(1)}\).
On rough \(q\) whose primes all exceed \(y\), all those dilations
preserve the same primitive \(q\). On other \(q\) their actual
conductor must be used. Simply comparing pointwise with a positive
interval Fourier sum would not give this identity.

An actual prime-slot character estimate would transfer cleanly.
In a single bank with \(M\) allowed primes, \(k\le M/4\), and phases
\(z_p=\chi(p)\) of modulus one, let
\(b=|\sum z_p|/M\), \(h=\max(b,\sqrt{k/M})\). Then
\[
 |e_k(z_p)|/\binom Mk\le (C h)^k
\]
with absolute \(C\): use Cauchy's coefficient bound on
\(\prod_p(1+t z_p)\), \(|t|=k/(Mh)\le1/2\), where the log of the
maximum modulus is at most \(M|t|b+O(M|t|^2)=O(k)\).
But if the prime phases all lie within \(o(1/k)\) of one common
phase the normalized coefficient remains \(1-o(1)\). Consequently
the interval padding argument does not produce that character
estimate. The literal squarefree projection supplies no new
complete fourth-moment exponent beyond that for a true prime
profile; what remains is real prime arithmetic or a different
global counting route.
