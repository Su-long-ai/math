# Weighted logarithmic prime banks and saturating true carry layers

**Proved subsidiary statement.** A polynomial-height integer alphabet with
many genuinely distinct values has full projection at a fixed folding depth
onto some prime below its size, and a low-fold alphabet has such saturation
onto a squarefree integer of arbitrarily close size exponent. The construction
keeps the actual integer kernel. That kernel is not asserted to have
logarithmic size or an economical convex lift. The scalar eighth-moment
problem remains open.

## 1. A true weighted larger-sieve ledger

Let \(\mu\) be any probability supported on integers in a real interval of
diameter \(H\ge2\). Let \(\mu_q\) be its pushforward to
\(\mathbb Z/q\mathbb Z\), with counting \(\ell^2\) norm, and set
\(\sigma=\sum_y\mu(y)^2\). For every prime bank \(\mathcal P\),
\[
 \sum_{q\in\mathcal P}(\log q)(\|\mu_q\|_2^2-\sigma)\le\log H.       \tag{1}
\]
In fact, for each pair of distinct actual integers \(u,v\), the sum of
the logarithms of the distinct prime divisors of \(u-v\) is at most
\(\log|u-v|\). Multiply by the two original weights and sum. The
diagonal is exactly the same \(\sigma\) for every modulus, not a
modelled residue contribution.

Suppose \(H\le N^C\), \(\sigma\le N^{-b+o(1)}\), \(b>0\), and
\(0<\beta_0<\beta_1<b\) are fixed. The sum of \((\log q)/q\) over
\([N^{\beta_0},N^{\beta_1}]\) is
\((\beta_1-\beta_0+o(1))\log N\) by the prime number theorem and partial
summation. The correction \(\sigma\sum_{q\le N^{\beta_1}}\log q=o(1)\).
Consequently on at least half the logarithmic weight of this bank,
\[
             q\|\mu_q\|_2^2\le C_0,\qquad
             |\operatorname{supp}(\mu_q)|\ge q/C_0                \tag{2}
\]
for a fixed \(C_0\) depending only on \(C,\beta_1-\beta_0\).
One may delete any fixed number of previously selected primes. The
lower bound need not hold in each dyad; a polynomially wide bank was used.

For example, if \(S=f(X)\) with actual input multiplicities,
take \(\mu\) to be the true two-score probability. Then
\(\sigma=T_4(X)/|X|^4\le N^{-2+o(1)}\) when \(|X|=N^{1+o(1)}\)
and \(M=N^{O(1)}\), by the [actual fourth-moment bound](../checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md).
Thus (2) holds in every fixed polynomially wide bank below exponent two,
with no low-fold or ordinary residue-injection assumption.

## 2. Uniform fixed-fold mass and the near-unit veto on this bank

For the same measure, remove primes admitting a nontrivial character
\(j\) with \(|\widehat{\mu_q}(j)|\ge1-u\). Indeed align the phase at
such a prime. For \(0<r<1/10\), the mass outside a circle arc of radius
\(r\) is at most \(u/(8r^2)\), since
\(1-\cos(2\pi t)\ge8\|t\|_{\mathbb T}^2\). With \(u\le r^2\)
and \(qr\gg1\), Cauchy gives \(q\|\mu_q\|_2^2\gg r^{-1}\):
a nonzero \(j\) permutes the prime residue classes. By (1) the removed
logarithmic weight is \(O(r\log N)\). Take \(r\) sufficiently small
in terms of \(C,\beta_1-\beta_0\). This leaves a positive fraction
in (2), at each of which \(\max_{j\ne0}|\widehat{\mu_q}(j)|<1-u\).

The remaining original weights mix in a **fixed** number of sums:
\[
 q\max_{a\bmod q}\big|\mu_q^{*k}(a)-q^{-1}\big|
          \le C_0(1-u)^{k-2}\qquad(k\ge2).                         \tag{3}
\]
Fourier inversion, the fixed gap, and
\(\sum_j|\widehat{\mu_q}(j)|^2=q\|\mu_q\|_2^2\) give (3).
This proves nearly equal genuine modular mass at every residue for any
specified fixed tolerance. Support saturation alone alternatively follows
from Cauchy–Davenport at the primes in (2). Neither assertion is a
statement about one exact integer representative being the most common.

## 3. Iterating on genuine integer kernels

Let \(B=-B\subset[-N^C,N^C]\), \(0\in B\), and suppose
\[
 |B|=N^{b+o(1)},\qquad |jB|\le N^{b+o(1)}
      \quad\text{for every fixed positive integer \(j\)}.            \tag{4}
\]
For every fixed \(\epsilon>0\) there exist a squarefree \(Q\), a fixed
integer \(k\), and \(e\in[b-\epsilon,b)\) up to vanishing exponent
loss, with
\[
  Q=N^{e+o(1)},\qquad (kB)\bmod Q=\mathbb Z/Q\mathbb Z,\qquad
  |(2kB)\cap Q\mathbb Z|=N^{b-e+o(1)}.                             \tag{5}
\]
If the exponents of the chosen primes vary with \(N\), interpret the
error relative to \(e=\log_N Q\), uniformly in the specified interval.

To prove this, start with \(Q=1,k=1\) and at any stage use
\[
 K=\{z/Q:z\in (2kB)\cap Q\mathbb Z\}.
\]
One \(B\)-fibre modulo \(Q\) has size at least \(|B|/Q\); subtract one
of its actual members to inject it into \(QK\). Conversely distinct
elements of \(QK\) added to one fixed actual \(kB\) representative
for each residue give an injection into \(3kB\). The same upper bound
with \(2k\) replaced by any fixed folding depth follows by this
representative argument. Thus \(|K|=N^{b-e+o(1)}\), its fixed folds
have the same exponent upper bound, and it has polynomial height.

Apply (2) or (3) to uniform \(K\), in a prime bank from
\(N^{(b-e)/2}\) to \(N^{3(b-e)/4}\), discarding the already used
prime factors of \(Q\). Obtain \(q\) in this bank and fixed
\(\ell\) such that \((\ell K)\bmod q\) is full. For **each** residue
\(c\bmod Qq\), choose \(v\in kB\) giving \(c\bmod Q\), then choose an
actual \(z\in\ell K\) giving \((c-v)/Q\bmod q\). Thus
\[
              v+Qz\in (k+2k\ell)B,\qquad v+Qz\equiv c\bmod Qq.
\]
The residual exponent \(b-e\) shrinks by at least half at each step.
Only a fixed number of stages depending on \(\epsilon,b\) are
needed, so every invocation of (4) uses a fixed fold. This proves (5).
An asymmetric alphabet can first be symmetrized by \(B=Y-Y\) when its
fixed signed folds obey (4).

## 4. Exact limitation

This supplies the saturation assumption in the
[small true carry-cocycle cover](original-saturated-modular-small-kernel-cocycle-cover.md)
in a squarefree physical modulus. For the extracted cubic near-sixth
model \(b=2\), (5) pays the terminal cardinality \(N^{\epsilon}\)
for arbitrary fixed \(\epsilon\), not \(o(\log N)\).
The fixed folds and constants may depend on \(\epsilon\). Diagonalizing
them along a sequence only gives a subpower kernel and does not justify
a polylogarithmic kernel, a low-rank lift of all its true square
relations, or bounds on folds of growing depth. Conditions from the
same prime may be used in (3) but not silently substituted for a
prescribed native prime or prime power. None of these necessary
saturation statements gives genuine early secant menus.

The accompanying finite check evaluates the exact weighted divisor
ledger and composes two genuine saturated residue lifts. It does not
infer the asymptotic prime assertion from numerical data.
