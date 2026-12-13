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


## 5. Smooth squarefree CRT with simultaneous subproduct budgets

A different assertion is useful when many small, independent CRT
axes matter more than entire fixed-fold saturation. Let \(n\) grow.
Take a polynomial scale \(n^\epsilon\le H\le n^C\), and a
polylogarithmic family of arbitrary nonnegative weights \(w(t)\)
supported on \(0<|t|\le n^C\). There are distinct primes
\(p_1,\ldots,p_k\) of size \(n^{o(1)}\), with \(k\) tending to
infinity slowly enough that \(2^k=n^{o(1)}\), and one further
distinct prime \(p_0=n^{o(1)}\), such that their total product
is in \([H,(1+c)H]\) for any fixed \(c>0\). For **every** subproduct
\(D\) of these primes, at the same selection,
\[
             \sum_{D\mid t} w(t)
                 \ \le\ \frac{n^{o(1)}}{D}\sum_t w(t).             \tag{6}
\]
One may restrict every prime to any fixed reduced residue class,
by the prime number theorem in that class. In particular for the
pure cubic one can keep all factors inert. One can incorporate a
fixed native divisor \(d\) simply by starting with the conditional
weights \(w_d(t)=w(dt)\); the existing bound for \(\sum w_d\) is
then multiplied by the new divisor budget \(n^{o(1)}/D\).
This does not improve that existing bound and does not supply a
repeated-prime-power gain.

For the construction take \(P=(\log n)^B\), with \(B\to\infty\)
and \(\log P=o(\log n)\), and choose an ordered sample of
\(k=\lfloor\log H/\log(2P)\rfloor-2\) distinct primes from
\([P,2P]\). The sample size is \(o(\log n/\log\log n)\) and tends
to infinity. A nonzero \(t\) has at most \(C\log n/\log P\) prime
divisors in the bank and the bank has \(\gg P/\log P\) members.
For the product \(D_I\) on any fixed subset \(I\) of the sample
indices, writing \(u=|I|\),
\[
        \Pr(D_I\mid t)\le (C_1\log n/P)^u,\qquad
        \mathbb E\!\left[D_I\sum_{D_I\mid t}w(t)\right]
                 \le (2C_1\log n)^u\sum_t w(t).
\]
The second inequality used \(D_I\le (2P)^u\), not independence
of \(D_I\) and the weight. The right-hand loss, even at \(u=k\),
is \(n^{o(1)}\). Markov and a union bound over the weights and all
\(2^k\) index subsets give a *single* successful selection, with
only subpower loss.

Write \(D_*=D_{\{1,\ldots,k\}}\). The missing factor \(H/D_*\)
is between \(P^2\) and \(n^{o(1)}\): its log is at most
\(3\log(2P)+k\log 2\). In the fixed relative interval
\([H/D_*,(1+c)H/D_*]\), omit the \(k\) used primes. For each of
the already fixed weights \(t\mapsto w(D_I t)\), ordinary divisor
averaging over the remaining primes gives the same budget this
time with one new factor \(1/p_0\) and a factor
\(O((\log n)^{O(1)})\). Another union bound with a subpower Markov
loss handles all weights and all subsets \(I\), gaining (6) for
the products containing \(p_0\) too. Every path took actual
nonzero integer frequencies; nothing was changed by adding a
multiple to a previously supplied location.

For example (6) gives, for any fixed polynomial-height nonnegative
trigonometric polynomial \(G\), with \(m=\int G\) and \(U=\int G^2\),
\[
              \|C_D G\|_2^2\le m^2+n^{o(1)}U/D,\qquad
              C_DG(v)=D^{-1}\sum_{a\bmod D}G(v+a/D).
\]
With \(H=U/m^2\) in the polynomial range this is the RMS input for
a true CRT grid at its actual amplitude-dependent scale, without
a low-fold condition on the roots. It applies simultaneously to
the fixed smoothed squared-level weights used in the
[uniform real-shift bank](../checkpoints/original-truncated-level-native-angle-bank.md#4-joint-high-bank-at-a-real-displacement-selected-after-the-primes);
the Jensen step there still allows all real translates of a fixed
level. For a nonzero frequency divisible by a prescribed native
factor first normalize by that factor as above. Markov and bin
Cauchy therefore retain actual teeth, not selected new phases.
The lower occupancy of a separate fine numerator block remains
\(1/n^{o(1)}\), not near-full in all conditional coordinates.
The lemma does not certify a high autocorrelation at each lag
or make the selected higher digits independent.

As an integer-only corollary, apply (6) to the difference counts
of any set \(Y\subset[-n^C,n^C]\). At the full product \(D\asymp H\),
Cauchy gives
\[
                   |Y\bmod D|\ \ge\
               n^{-o(1)}\min(|Y|,H)
\]
regardless of doubling. If the actual fixed folds at this scale
already have small growth, one obtains a subpower terminal
difference kernel by adding one representative per residue as
before. This does not force full congruence-class saturation
and cannot replace (5) where exact coverage is required.


## 6. Paths and short closed CRT cycles on the same original true level

Here is a support consequence stronger than one good center.
Let \(G\ge0\) be a polynomial-height smoothed cutoff supported
on the true joint high level up to a negligible uniform tail,
with \(m=\int G\), \(C=\int G^2/m^2\), and
\(\|G\|_\infty\le n^{o(1)}mC\). The two slots of the level are
at \(v\) and \(v+d\), at **one fixed actual** \(d\).
Let \(\mathcal D\) be a subpower-size set of actual moduli with
\(D\ge Cn^\epsilon\) and
\(\|C_DG-m\|_2^2\le m^2 n^{-\epsilon+o(1)}\) for every \(D\).
For example use the subproducts in §5 in this size range.
The positive smoothing and negligible true-level tail can be
handled exactly as in the truncated bank; no true angle is
replaced by a smoothed neighbor below.

The \(G\)-mass of the bad set
\(\mathcal B_D=\{|C_DG-m|>m/2\}\) is at most
\[
     \int_{\mathcal B_D} G
        =\int_{\mathcal B_D} C_DG
        \le 6 m^{-1}\|C_DG-m\|_2^2.                                \tag{7}
\]
The equality uses invariance under the whole \(1/D\) grid, and
the inequality is pointwise on \(\mathcal B_D\). Hence the
initial removal of all these bad sets and the negligible tail
loses at most \(G\)-mass \(m n^{-\epsilon+o(1)}\). Denote its
true complement support by \(E_0\).
Inductively remove from \(E_j\) every \(v\) for which some
\(C_D(G1_{E_j})(v)<m/4\), obtaining \(E_{j+1}\).
If the removed-so-far mass is \(\delta_j m\), the new offending
event for a given \(D\) inside \(E_j\) is contained in the
grid-invariant event \(C_D(G1_{E_j^c})>m/4\).
This event has Lebesgue measure at most \(4\delta_j\) by its mean.
Integrating \(G\) on its intersection with \(\mathcal B_D^c\)
equals integrating \(C_DG\) on that intersection, and costs at
most \(6\delta_j m\). Thus
\[
                     \delta_{j+1}\le(1+6|\mathcal D|)\delta_j.
\]
For \(j\log(2+|\mathcal D|)=o(\log n)\) the removed mass is still
power-small. From **any actual** \(v_0\in E_j\) and any next chosen
\(D\), there are \(\gg D/(n^{o(1)}C)\) bright teeth \(v_0+a/D\)
in \(E_{j-1}\). One can proceed through a sequence of \(j\)
moduli, chosen even as a function of the previous true teeth.
Every vertex witnesses the same \(d\), not a difference that
has been chosen afresh between the two original slots.

If one wishes each step to have primitive denominator \(D\),
suppose its squarefree prime factors satisfy
\(\sum_{q\mid D}1/q=o(1)\) and all \(D/q\) satisfy the good RMS
condition, with \(n^{-\epsilon/2+o(1)}\) in place of
\(n^{-\epsilon+o(1)}\) allowed for these auxiliary tests.
Include the auxiliary bad sets in the initial deletion. From
a retained vertex, teeth with a nonunit numerator have weighted
mass at most
\(\sum_{q\mid D}q^{-1}C_{D/q}G\le(3m/2)\sum_{q\mid D}1/q=o(m)\),
in the normalized \(D\)-grid. This leaves the same count of
primitive steps. This conclusion is about actual high angle
paths, not their lower-bound autocorrelation at a fixed lag.

There is also a simple **closed** version, not requiring an
RMS selection. Suppose a literal bright set \(E\) has measure
\(|E|\asymp_{n^{o(1)}} C^{-1}\) with \(1\le C\le n^{C_0}\);
it can be the level in the preceding paragraphs. Fix any two
different primes \(D_1,D_2\asymp Cn^\epsilon\).
For a coset representative \(\theta\in[0,1/(D_1D_2))\) draw
the bipartite graph whose \((a,b)\) edge is present exactly when
\(\theta+a/D_1+b/D_2\in E\). A simple even cycle of length \(2r\)
then consists of distinct true bright angles, with consecutive
moves alternately nonzero modulo \(D_1\) and \(D_2\). They are
primitive because the two moduli are prime. The cycle closes on
the real circle, and the increments on each separate axis sum
to zero on that axis, with the original \(d\) unchanged.

In every coset, remove cycles of length at most \(2\ell\) greedily
until none remain. The remaining graph has \(O_\ell(V^{1+1/\ell})\)
edges on \(V=D_1+D_2\) vertices: otherwise prune to half the original
average degree and a breadth-first tree of depth \(\ell\) contradicts
girth \(>2\ell\). It follows just by integrating over the coset
representative that the exceptional subset of \(E\) not covered
by the chosen edge-disjoint true cycles has measure at most
\[
           O_\ell\big((D_1+D_2)^{1+1/\ell}/(D_1D_2)\big)
                 \le |E|\,n^{-\epsilon+
                                     (C_0+\epsilon)/\ell+o(1)} .
\]
Choose any fixed \(\ell>(C_0+\epsilon)/\epsilon\). This gives short
alternating cycles through almost all genuine bright angles, at
any amplitude level having the stated mass. It does not assert
that a four-cycle exists at the same cost, or remove arbitrary
complex phases on the original books.
