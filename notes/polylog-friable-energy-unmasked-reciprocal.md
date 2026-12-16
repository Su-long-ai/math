# Genuine unmasked reciprocal sums and the remaining residue mask

2026-12-16 UTC. A fixed-power input on literal smooth stocks and a
separate averaged old-prime spectrum estimate. Neither is a signed
upper on the true marked Cartesian stock.

## 1. Fixed-power reciprocal cancellation on a genuine smooth dyad

Fix positive height bounds \(T^{a_0}\le V\le T^{a_1}\) and
\(T^{d_0}\le M\le T^{d_1}\), and the frozen cutoff
\(y\ll(\log T)^{3/2}\). For \((A,M)=1\), on actual \(y\)-smooth
units in a dyadic window \([V/2,V]\), the reciprocal phase
\(e_M(A/x)\) has a power-saving sum relative to \(V^{1/3}\).
Multiplicative character twists and genuinely separable bounded
weights on the canonical factor blocks below are allowed. This
does not claim arbitrary weights on the whole root or an arbitrary
progression/energy mask.

First, the proof of [Bourgain–Garaev, Theorem 1](https://arxiv.org/html/1309.1124)
with its rational reciprocal count adapted to actual smooth
denominators gives, for any genuine \(A_0\subset[1,H]\) of
\(y\)-smooth units and any \(Q\),
\[
 \#\{\text{equal \(h\)-fold inverse sums modulo \(Q\) from \(A_0\)}\}
 \ll_h T^{o(1)} H^{h/3}\bigl(1+H^{2h-1}/Q\bigr).                \tag{1}
\]
For each resulting residue \(\lambda\), a tuple yields an actual
denominator \(P=\prod x_i\le H^h\) and numerator of size
\(O_h(H^{h-1})\) in the \(\lambda\)-lattice. In its rank-one
case the congruence cell is a real rational equality cell:
the lcm of the \(2h\) actual denominators divides the square
root of their product, since the highest prime valuation must
occur at least twice. Enumerate the true smooth lcm at height
\(H^h\), then divisor-many tuples. In the rank-two case the
lattice has \(O_h(1+H^{2h-1}/Q)\) packets; square by Cauchy
over packets and sum over the disjoint unit denominators'
\(\lambda\)-readings. Each actual smooth product at height
\(H^h\) owns divisor-many ordered tuples, giving (1).
All constants here fix \(h\) before \(T\).

For a genuine root order its prime factors descending, then
cut a shortest prefix at height \(H=V^{1/r}\) for each of the
first \(r-1\) blocks. Each such block lies between \(H\) and
\(yH\); the last is in \([H/(2y^{r-1}),H]\).
Freeze the actual last primes at the first \(r-1\) cuts.
Sorted-per-block and boundary prime restrictions are then
separable and ensure the cuts are canonical even when a prime
repeats. There are \(T^{o(1)}\) boundary patterns. The product
still must be in the exact literal dyad: choose a large fixed
polynomial \(B_0\) in \(T\), encode each block by
\(\lfloor B_0\log v_i\rfloor\), and use thresholds at logs
of half-integers separating the permitted integer products.
These gaps dominate the \(r\) rounding errors. The exact
integer interval test has normalized Fourier \(\ell^1\)
norm \(O(\log T)\) on a polynomial-size cyclic group without
wrap. Its terms are separable. This does not replace the
signed stock by a larger positive product stock.

Choose the multilinearity \(r\) from Bourgain's composite
modulus product theorem at a fixed small parameter (e.g.
\(\gamma=1/50\)), before fixing \(H\). If a block has fewer
than \(H^{1/3-\epsilon_0}\) elements, that boundary pattern
already saves by absolute count. Otherwise put \(\mu_i\)
uniform on the actual inverses in that block. Choose fixed
\(k\) larger than all ratios \(\log M/\log H\).
For a divisor \(Q\mid M\) with \(Q\ge H\), take
\(h=\lfloor(\log Q/\log H+1)/2\rfloor\le k\).
The inverse-sum moment (1) and convolution contraction give
\[
  \|\mu_i^{*k}*\widetilde\mu_i^{*k}\bmod Q\|_\infty
   \le \|\mu_i^{*h}\bmod Q\|_2^2
   \ll T^{o(1)} Q^{-1/9+O(\epsilon_0)} .
\]
The subpower factor \(y\) in each true block is harmless
for fixed \(h\). For \(Q\le H\) the true smooth AP bound
applies to inverses as well (a residue inverse class is an
original residue class), giving
\(T^{o(1)}H^{\epsilon_0}Q^{-1/3}\).
Choose \(\epsilon_0\) small after the fixed product theorem
constants. The convolved measures therefore have the needed
fiber decay, say \(Q^{-1/20}\), simultaneously at every
divisor above the product theorem's fixed threshold.
Weighted application follows by positive level sets:
discard levels of \(t|A_t|<M^{-\zeta}\) and
\(t<M^{-3}\) at small mass cost, and choose \(\zeta\)
well below the fixed fiber margin.

Finally repeated separate Hölder removes the bounded
per-block weights. For one variable expand the \(2k\)-th
power inside its outer averages, then use the triangle
inequality on its replicas; the resulting variable is a
difference of two \(k\)-fold sums of inverse atoms.
Repeat for all \(r\) variables. The original normalized
sum to the \((2k)^r\) power is bounded by the complete
multilinear phase on those \(r\) positive convolved measures.
The composite product theorem makes this small. Taking
the fixed root gives some fixed \(T^{-\kappa}\), with
constants depending on the original height ranges.
This is an actual reciprocal upper, not a numerical
estimate of \(\kappa\) and not a proof of a large saving.

## 2. A genuine aggregate Fourier tail on future moduli

Use a full fixed old band of primes \(\ell\asymp p\), of
size \(M_0\asymp p/\log p\) with \(p\asymp(\log T)^{3/2}\),
strictly below every prime of the true future tags \(n\).
Write \(A_\chi=M_0^{-1}\sum_\ell\chi(\ell)\), for complete
multiplicative characters modulo \(n\).
For fixed \(\rho>\nu\), take \(k=\lfloor\rho\log T/\log p\rfloor\).
The \(k\)-fold prime product probability is supported on
genuine smooth integers \(\le T^{\rho+o(1)}\); its maximum
atom is \(k!/M_0^k=T^{-\rho/3+o(1)}\) (fixed old band,
so all ordered factorizations of one product have the same
prime multiset). Orthogonality and the actual
[smooth-gap pair inverse](polylog-friable-energy-smooth-gap-pairs.md)
on the tag bank \(n\asymp T^\nu\) give
\[
  \sum_n\mathbb E_{\chi\bmod n}|A_\chi|^{2k}
      \ll T^{-(\rho-\nu)/3+o(1)}+T^{-\eta_c+o(1)}.                \tag{2}
\]
For the physical equal-product term sum the squared
probability weights and number of real \(n\)'s; for the
offdiag use the uniform maximum weight twice with the true
pair count at height \(T^{\rho+o(1)}\). No artificial
independent prime signs are used. For sufficiently small
fixed \(\sigma>0\), Markov at \(|A_\chi|>p^{-\sigma}\)
shows that the *sum* of the exceptional character fractions
over the whole actual bank is already \(T^{-\eta'}\).
This does not by itself match the conditional signed
residue count or pay its exceptional characters: the
reciprocal phase and the actual marks choose the same stock.

## 3. Why the native congruence is not an unmasked input

On the actual Cartesian receiver keep \(n\mid c-b\).
Then \(A=a+b-c\) is a unit modulo \(n\), and on the
first reciprocal axis the physical phase is
\(e_{n^{m+1}}(t A/x-t)\). On literal equality it is zero;
hence this is the genuinely same phase, not a different
signed statistic. Applying §1 to \(x\) with the usual
character expansion of \(x\equiv a\bmod n\), and then
taking absolute values of the complete characters, loses
the necessary residue-density factor. A further complete
mean-square in the reciprocal frequency of
\(\sum_x \chi(x)e_M(t A/x)\), after normalized averaging
over \(\chi\bmod n\), merely gives the exact physical
residue-paired count; when \(M>T\) and complete \(t\) is
taken the second moment collapses to the original number
of \(x\)'s. It is not a conditional gain.

On high \(n\) one cannot fix this by just conditioning
the product boxes on the true same residue. With the
other factors frozen, one short \(x\)-block of size \(<n\)
has only one actual choice at its prescribed residue.
Varying one short \(a\)-block jointly with one short
\(x\)-block and product of their caps \(<n\) forces their
two ratios exactly equal over the integers by no-wrap.
The remaining integer common scale divides the actual
pair gcd and hence \(j_1\); at fixed literal \(j_1\) it
is read, not a free inverse variable. Thus the true
residue mask collapses the short box entropy. Arbitrarily
small auxiliary moduli could be explicitly frozen by
refining every block and paying the thin residue cells,
but this is not the polynomial high-label gate.

For fixed true \(n\)-residue \(r\) there is nevertheless
a direct conditional moment without unmasked factorization.
Write \(x=r+nX\), with real \(X\)-width \(U\ll T/n\).
If \(2h\, U^h<n\) and the native depth is at least
\(n^{h+1}\), expand the true inverse by its finite
geometric series. Successively comparing coefficients
modulo \(n^2,\dots,n^{h+1}\) forces equality of the first
\(h\) genuine power sums of the \(X\)'s (small numerators
cannot wrap). Newton identities over the integers then
make the \(2h\)-moment exactly diagonal in the actual
residue class. At \(h=2\) this holds in the high bank
\(\nu>2/3\) with a strict margin. This is an exact
conditional moment, not a positive coherent source or an
upper for the joint field with both old and marked pairs.


## 4. Genuine polynomial twists

The same fixed-power statement in §1 allows
\(e(P_{\rm arch}(x))\) with any fixed degree \(D\)
and arbitrary real coefficients in \(P_{\rm arch}\),
uniformly over the coefficients. Choose the fixed
number \(r\) of active multilinear variables from the
product theorem **before** increasing the total number
\(R\) of canonical roughly equal real factor blocks.
Freeze all but the first \(r\) blocks in each separable
term of the exact product-window expression. Multiplying
by their true product changes the reciprocal coefficient
by a unit and the real polynomial coefficients by
fixed real multipliers. Set \(H=V^{1/R}\) with
subpower slacks as in §1.

After the same fixed repeated separate Hölder,
on each active block retain the joint real replicas
\[
 D_i=\sum\bar v-\sum\bar v',\qquad
 W_{i,\ell}=\sum v^\ell-\sum(v')^\ell,\quad 1\le\ell\le D.
\]
The phase is then \(e_M(A'\prod_i D_i)\) times
\(e(\sum_\ell\theta_\ell'\prod_i W_{i,\ell})\).
This follows by iterated multiplicative differences of
each actual product monomial. The menu of one whole
integer vector \((W_{i,\ell})_{\ell\le D}\) has
at most \(T^{o(1)}H^{D(D+1)/2}\) choices. Discard
atoms below \(H^{-D(D+1)/2-2}T^{-o(1)}\)
(the total cost saves a fixed power for fixed \(R\)).
Condition on the others separately on each block.
The real phase is fixed after conditioning and the
\(D_i\)'s remain independent. For all the divisors
needed in the product theorem, the cost of conditioning
in each \(D_i\)-fiber is at most \(H^{D(D+1)/2+2}T^{o(1)}\).
Choose \(R\) sufficiently large so this loss is smaller
than the original fixed fiber-decay margin on the
relevant divisors \(Q\ge M^\epsilon\), and then fix
the sufficiently large difference-moment order \(k\).
Applying the same product estimate and taking the
fixed root gives uniform fixed-power cancellation.

The extra independent real polynomial twist does not
produce cancellation under a common high native residue
mask. The [windowed retune](polylog-friable-energy-windowed-moderate-retune.md)
describes a genuine way to remove one such mask without
touching the true zero, but the sum over the remaining
outer stock is not paid by this lemma.
