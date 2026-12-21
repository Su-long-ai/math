# A strict four-word receiver for the entire singleton prime band

18 December 2026 UTC. **A sufficient estimate on the same actual
old library, not a proof of that estimate or of S01.** This
is a positive alternative to the cubic projection in the
[random-order increment](polylog-friable-energy-private-mellin-random-order.md).
Its remaining divisor weight counts only an excess supported
on actual nontrivial four-root words, with the prime-label
diagonal removed separately.

## 1. Remove the two genuine additive diagonals

Freeze \(y\le C(\log V)^{3/2}\) and \(2/3<\lambda<3/4\);
write \(L=\log V\). Fix an actual old squarefree palette
\({\cal B}\), and let \(A=A_{\cal B}(H)\) be its stock at
the true height \(H\). Put \(N=|A|\), \(r(h)=r_{A-A}(h)\),
and
\[
 Q(A)=E(A)-(2N^2-N)
      =\sum_{h\ne0}r(h)(r(h)-1).                              \tag{1}
\]
This is the standard ordered **strict** four-word count:
remove the zero \(h\) term \(N^2\), then the identical
witnesses at nonzero \(h\), numbering \(N^2-N\).
It is nonnegative and monotone under inclusion. Consequently,
for \(e_A(h)=(r(h)-1)_+\) at \(h\ne0\),
\[
 \sum_{h\ne0}e_A(h)^2\le Q(A),\qquad
 \sum_s(r_{A+A}(s)-2)_+^2\le Q(A).
\]
For the second assertion work at an actual \(s\). The
trivial word count is \(2r_{A+A}(s)-1_{\{s/2\in A\}}\),
so the local nontrivial count is nonnegative and dominates
the square of the indicated positive excess. In particular
a sum row of size one is an actual repeated-root pair,
not a negative term.

Let \(J'\subset [P,2P]\) be the actual missing primes in
the current receiving band, with \(m=|J'|\).
For the one occupied slot of the exact increment, collect
all marked values \(pa\), with \(a\in A_{\cal B}(H/p)\).
Positively enlarge this set at this **same** old palette to
\[
 A_0=A_{\cal B}(H/P),\quad N_0=|A_0|,\qquad
 U=\bigcup_{p\in J'}pA_0,\quad N_U=mN_0.
\]
The union is disjoint because distinct marked primes are absent
from \({\cal B}\). An enlarged value can exceed \(H\);
this is only a positive upper bound on the original increment,
not a change of its inventory or of its conditional arrival law.
For one specified occupied slot, the pointwise count \(S\)
summed over the band is therefore bounded by
\[
 \begin{split}
 S&\le 2NN_U+\{Q(A)E(U,A)\}^{1/2}\\
  &\le 2NN_U+
     \{Q(A)(NN_U+N_U^2)\}^{1/2}
       +Q(A)^{3/4}E(U)^{1/4}.                               \tag{2}
 \end{split}
\]
Here \(E(U,A)=\sum_h r_{U-U}(h)r_{A-A}(h)\) is also the
square norm of the actual sum coefficients for \(U+A\).
The first inequality uses the **same physical sum**, subtracting
the baseline two there before Cauchy. For the second, the
literal zero difference is \(NN_U\); off zero use \(r(h)\le
1+e_A(h)\) and \(\sum_{h\ne0}r_{U-U}(h)\le N_U^2\).

## 2. The strictly nontrivial missing-prime ledger

For each actual \(h\ne0\) put
\(d_{J'}(h)=\#\{p\in J':p\mid h\}\), and set
\[
 B_P(A_0;J')=\sum_{h\ne0}d_{J'}(h)e_{A_0}(h)^2.
\]
The **pointwise** marked energy in (2) satisfies
\[
 E(U)\ll m^4 N_0^2 + m^3 Q(A_0) + m^3 B_P(A_0;J').          \tag{3}
\]
To see this, Cauchy on the sum of the actual \(m\) Fourier
polynomials \(F_{A_0}(p\theta)\) bounds \(E(U)\) by \(m^2\)
times the sum over \(p,q\in J'\) of their mixed energies.
The zero difference costs \(m^2N_0^2\) **before** this factor
\(m^2\). For \(p=q\) the nonzero differences give
\(m\sum_{h\ne0}r_{A_0-A_0}(h)^2\), not a native
\(p\)-divisor condition; this pays \(m^3Q(A_0)\) and a
trivial term. For \(p\ne q\) orthogonality of the real
dilations gives the genuine common quotient \(j\ne0\)
with the two differences \(qj,pj\). Thus
\[
 \sum_{p\ne q}\sum_{j\ne0}r_0(qj)r_0(pj)
  \le m\sum_{h\ne0}d_{J'}(h)r_0(h)^2,\qquad r_0=r_{A_0-A_0}.
\]
Use \(r_0^2\le2\mathbf1_{\{r_0>0\}}+2e_{A_0}^2\),
and \(d_{J'}\le m\) on the first term. There are at most
\(N_0^2\) nonzero occupied differences. This proves (3).
In particular the literal weight \(d_{J'}\), without a
synthetic \(+1\), belongs only to the **distinct** prime branch.
Also \(e_{A_0}(h)^2\le r_0(h)(r_0(h)-1)\) word by word
in the row variable: an isolated difference is not charged.

Write \({\cal Q}_{\cal B}\) and \({\cal D}_{\cal B}\) for
the integrals of \(Q(A)\) and \(N(H)^2\) respectively,
against \(H^{-\lambda}dH/H\) on \([1,V]\), and define
\[
 {\cal T}_{P,{\cal B},J'}=
      \int_1^{V/P}B_P(A_{\cal B}(z);J')z^{-\lambda}\frac{dz}{z}.
\]
An empty interval contributes zero. Substituting (3) into (2)
and using Hölder in the original height gives the final
band upper bound, up to constant factors,
\[
 \begin{split}
 \int_1^V S H^{-\lambda}\frac{dH}{H}\ll{}&
    mP^{-\lambda/2}{\cal D}_{\cal B}
   +(mP^{-\lambda/2}+m^2P^{-\lambda})^{1/2}
                       ({\cal Q}_{\cal B}{\cal D}_{\cal B})^{1/2}\\
 &+mP^{-\lambda/4}{\cal Q}_{\cal B}^{3/4}{\cal D}_{\cal B}^{1/4}
   +m^{3/4}P^{-\lambda/4}{\cal Q}_{\cal B}\\
 &+m^{3/4}P^{-\lambda/4}
             {\cal Q}_{\cal B}^{3/4}{\cal T}_{P,{\cal B},J'}^{1/4}.
                                                               \tag{4}
 \end{split}
\]
In particular \(z=H/P\) supplies the exact \(P^{-\lambda}\)
with upper endpoint \(V/P\) for the shortened \(Q\), \(N^2\)
and \(B_P\) integrals before taking their fourth or square roots.
The physical prime cutoff and both old inventories are unchanged
by the height substitution.

## 3. What would close the cutoff recurrence

The diagonal terms of (4) are payably **additive**, even when
the old strict count vanishes. Choose fixed
\(\tfrac32(1-\lambda/2)<\kappa_d<1\) and a positive
deterministic \(D_*=e^{L^{\kappa_d}}\), enlarging it by a
constant if needed. Rankin at any sufficiently close
\(\sigma<\lambda/2\) with \(\sigma>1/3\) gives
\({\cal D}_{\cal B}/D_*\ll L^{-A}\) for any fixed \(A\),
uniformly in the actual palette, for large \(L\).
Indeed \(2\sigma<\lambda\) makes the height integral finite
and the frozen Euler log is \(O(L^{\frac32(1-\sigma)})\),
with exponent strictly below \(\kappa_d\).
Normalize by the actual \(X_{\cal B}={\cal Q}_{\cal B}+D_*\).
After division by \(X_{\cal B}\), all explicit diagonal terms
in (4) become arbitrarily small inverse powers of \(L\)
times the indicated powers of \(m\) and \(P^{-\lambda/4}\).
They are summable over the actual bands. In particular the
\(m^4N_0^2\) term in (3) has no unpaid relative contribution,
despite its larger prime power. The equal-mark strict term
in (4) pays by itself: its top \(L\)-exponent is
\((9-3\lambda)/8<1\). The old multi-slot increments still
cost \(O(p^{-\lambda/2})\) in the normalized ledger
(every actual such increment is bounded by the old total
Mellin norm times this factor, up to a constant).
Their total is \(o(L)\).

For definiteness, a sufficient remaining assertion, uniform
in the true receiving palettes of the high bands, is
\[
 {\cal T}_{P,{\cal B},J'}\ \ll\
       L^{(3\lambda-1)/2-\varepsilon}\,X_{\cal B}             \tag{5}
\]
for a fixed \(\varepsilon>0\). To check the random denominator,
condition on each **actual** palette at time \(t\).
Divide (4) by its own \(X_{\cal B}\) first; only then take
the random-order expectation. Equivalently sum
\(\log(X_{{\cal B}\cup\{p\}}/X_{\cal B})\) using
\(\log(1+x)\le x\) for these true positive strict increments.
The terminal palette, hence its log, is deterministic.
The hazard for a still-missing receiving prime is
\(dt/(1-t)\). If \(N_P\) is the full count of receiving
primes in the band, the expectation of the actual
\(m^a\) for \(a=1/2,3/4,1\) is at most
\(((1-t)N_P)^a\), so these integrals converge.
No ratio of expectations replaces this relative log ledger.

With (5), the hard term contributes per band at most
\[
 P^{-\lambda/4}N_P^{3/4}
       L^{((3\lambda-1)/2-\varepsilon)/4}.
\]
At \(P\asymp L^{3/2}\) this has exponent
\(1-\varepsilon/4\) in \(L\) before the prime-count logarithm.
At lower \(P\le L^{b_0}\), where \(b_0<3/(3-\lambda)\)
is fixed, the literal bound \(d_{J'}(h)\ll L/\log P\)
already pays by the old band exponent. Summing the bands
would then give \(X_{\rm final}=e^{o(L)}\) and, by the
positive \(H\)-integral with \(V=2T\) and the same frozen
\(y\), the desired fixed exponent below \(3/4\).

The near-\(3/4\) threshold in (5) is \(L^{5/8-\varepsilon}\),
but it is now needed only on the genuine strict four-word
excess at the actual shorter height. A bound for the total
first pair mass with a rich smooth divisor of \(h\), as in
an application of the [HMS unit progression bound](https://arxiv.org/html/2612.05935v1#S2.SS3),
does not bound this weighted thick-row moment. The required
correlation with strict row multiplicity and the full frozen
old palette is still unproved.

## 4. A relative squarefree progression bound pays the thin part of (5)

This section removes a portion of the distinct-label term, including
at early times and in bands with small actual menus. It does not bound
the remaining thick rows of (5). All stocks are actual squarefree
stocks with a frozen upper prime cutoff \(y\).

**Relative progression lemma.** Fix \({\cal B}\), \(V\), and an
integer \(2\le q\le V\) coprime to every prime of \({\cal B}\). Let
\[
 D_{\min}(q;{\cal B})=
 \min_{\substack{R\subseteq{\cal B}\\\prod_{p\in R}p\le V}}
       |A_{{\cal B}\setminus R}(q)|.
\]
The deletion constraint is essential; the minimum over all
subpalettes would in general only be 1. For every such \(R\),
\(B'={\cal B}\setminus R\), and \(q\le x\le V/\prod_{p\in R}p\),
\[
 \max_{a\bmod q}|\{n\in A_{B'}(x):n\equiv a\bmod q\}|
 \ll (y+\log q)\log(2x)\,\frac{|A_{B'}(x)|}{D_{\min}(q;{\cal B})}.
 \tag{6}
\]
It suffices to consider unit classes since all stock is coprime to
\(q\). This is a squarefree, actual-palette adaptation of the
logarithmic recursion for progressions. In particular the numerator
is not enlarged to all smooth numbers with prime cutoff \(y\).

For a proof write \(U_{B'}(x;a)\) for the progression count and \(N_{B'}(x)\)
for the unrestricted count. The exact squarefree logarithmic recursion is
\[
 U_{B'}(x;a)\log x
  =\int_1^x U_{B'}(u;a)\frac{du}{u}
    +\sum_{\substack{p\in B'\\p\le x}}\log p\,
                U_{B'\setminus\{p\}}(x/p;ap^{-1}).
\]
It follows by summing \(\log n=\sum_{p\mid n}\log p\) and
\(\log(x/n)=\int_n^xdu/u\). The unrestricted count satisfies the
same identity. Simultaneously induct on integer \(x\) for all the
displayed descendants; the count is constant between integers so
previous bounds extend to every real \(u<x\). If \(q\le x\le yq\),
there are at most \(y+1\) integers in the class and
\(N_{B'}(x)\ge D_{\min}(q;{\cal B})\). For \(x>yq\) all prime children
have \(x/p\ge q\) and satisfy the new product bound, since
\((x/p)\prod_{r\in R\cup\{p\}}r=x\prod_{r\in R}r\).
Use the trial upper bound \(K\log x\,N_{B'}(x)/D_{\min}(q;{\cal B})\).
For \(u\ge q\) in the integral use \(\log u\le\log x\);
for \(u<q\) there is at most one count per class, contributing at most \(\log q\).
In the prime sum the exact \(\log(x/p)=\log x-\log p\) saves
\[
 \frac{K}{D_{\min}(q;{\cal B})}
 \sum_p(\log p)^2 N_{B'\setminus\{p\}}(x/p)
 \ \ge\
 K(\log 2)^2\,\frac{D_{\min}(q;{\cal B})-1}{D_{\min}(q;{\cal B})}.
\]
Here the unshifted prime sum with one \(\log p\) counts the actual
\(\sum_{n\in A_{B'}(x)}\log n\).
If \(D_{\min}(q;{\cal B})\ge 2\), \(K\gg y+\log q\) pays the low
integral and completes the induction by the unrestricted identity.
If \(D_{\min}(q;{\cal B})=1\), the claim is trivial. For \(H<q\) there is
no nonzero difference divisible by \(q\); we will not use (6) there.

**Actual receiving palettes.** Here is one fixed admissible
choice of parameters:
\[
 \lambda=.748,\quad b_0=1.30,\quad \xi=.11,\quad a=.60,\quad \rho=.40.
\]
Let \(J\subset [P,2P]\) be the full actual receiving menu of
potential primes, \(N_P=|J|\), \(J'=J\setminus{\cal B}(t)\), and
\(m=|J'|\). The old palette is the actual Bernoulli-revealed
\({\cal B}(t)\). The low bands \(P\le L^{b_0}\) already pay
via §3. Write \(b=\log P/\log L\) and \(\tau=\log N_P/\log L\) for
the other nonempty bands. With the literal bound
\(d_{J'}(h)\le L/\log P\), the normalized distinct-label term of
(4) is bounded by
\[
 C P^{-\lambda/4}m^{3/4}(L/\log P)^{1/4}.                      \tag{7}
\]
As always this bounds the term after division by the same actual
\(X_{\cal B}\), because \({\cal Q}_{\cal B}\le X_{\cal B}\) and
\({\cal T}_{P,{\cal B},J'}\le (L/\log P){\cal Q}_{\cal B}\).
Thus \(\tau\le 1+b\lambda/3-.02\) pays with fixed \(L\)-power
margin \(.015\) after integrating \(dt/(1-t)\), by
\({\bf E}m^{3/4}\le [(1-t)N_P]^{3/4}\).
An empty menu contributes nothing. For all remaining bands
\(b>b_0\) and
\[
 \tau-\xi>1+b_0\lambda/3-.02-.11>1.19 .
\]
For \(t<L^{-\xi}\), using \(N_P\le 2P\) and \(P\ll L^{3/2}\)
in (7) gives \(O(L^{(11-3\lambda)/8})=O(L^{1.0945})\);
the early segment contributes \(O(L^{.9845})\) per band.
For \(t\ge L^{-\xi}\), the event of fewer than \(tN_P/2\)
old primes from \(J\) has probability at most
\(\exp(-c tN_P)\) by the binomial tail bound. This pays even
with the late hazard:
\[
 {\bf E}[m^{3/4}\mathbf1_{\rm bad}]
 \le ((1-t)N_P)^{3/4}{\bf P}({\rm bad})^{1/4}.
\]
The resulting singularity is only \((1-t)^{-1/4}\).
In particular no lower bound on the random strict energy, or ratio
of expectations, was used to discard this event.

**First pair mass in a good palette at any real height.**
For the remaining actual old palettes fix \(H\in[1,V]\), put
\(N=|A_{\cal B}(H)|\), and keep \(d(h)=d_{J'}(h)\) and the
actual \(r(h)\). Set \(j=\lfloor L^\rho\rfloor\). The exact
factorial moment of the first pair mass is
\[
 \sum_{h\ne0}\binom{d(h)}j r(h)
 =\sum_{\substack{q=\prod_{p\in I}p\\ I\subset J',\ |I|=j}}
            \ \sum_{\substack{h\ne0\\q\mid h}} r(h).
\]
A relevant \(q\) lies in \([P^j,(2P)^j]\) and is coprime to
every old prime. For \(q\le H\) its inner sum is at most
\(N\max_c U_{\cal B}(H;c)\) by using the actual residue of the
first endpoint, and for \(q>H\) it is zero. Every descendant
in (6) has deleted at most \(L/\log P\) primes in this
band by its true product constraint. It retains at least
\(M=\lfloor tN_P/3\rfloor\) old primes from \(J\). Thus with
\(k_q=\lfloor\log q/\log(2P)\rfloor\),
\[
 D_{\min}(q;{\cal B})\ge \binom{M}{k_q},
 \qquad j-O(j/\log L)-1\le k_q\le j.
\]
Indeed every such actual squarefree product is distinct and at
most \(q\). The bound holds uniformly over descendants, not only
at the original stock or a typical time.

The \(q\) menu costs at most \(\binom{N_P}j\).
Using \((M/k)^k\le\binom Mk\le(eM/k)^k\) gives uniformly
\[
 \frac{\binom{N_P}j}{\binom{M}{k_q}}
       \le \exp((\xi+o(1))j\log L).
\]
The replacement of \(k_q\) by \(j\) in the exponent costs
\(O(j+\log L)\), since \(b\) is bounded below and all stock
counts in this expression are powers of \(L\).
The prefactor in (6) is polynomial in \(L\) and does not
affect this comparison at the given \(j\). Dividing by
\(\binom{\lceil L^a\rceil}j\), whose logarithm is
\((a-\rho+o(1))j\log L\), proves
\[
 \sum_{\substack{h\ne0\\d(h)\ge L^a}} r(h)
    \ll N^2\exp(-c_1 L^\rho\log L).                           \tag{8}
\]
The fixed slack here is \(a-\rho-\xi=.09>0\).

**Paid strict rows, and the remaining thick target.**
For each same \(({\cal B},H)\) define the threshold
\[
 R_H=\left(1+\frac{Q(A_{\cal B}(H))}{N^2}\right)
          \exp(c_1 L^\rho\log L/3).
\]
This threshold is computed with that same old palette and at
that same height, including when used at the shortened height
\(z\le V/P\) in (4). Since \(e_A(h)^2\le r(h)^2\),
on the part \(d(h)\ge L^a,\ r(h)\le R_H\), the literal
\(d(h)\le L/\log P\) and (8) give the pointwise bound
\[
 \sum_{\substack{h\ne0\\d(h)\ge L^a,\ r(h)\le R_H}}
               d(h)e_A(h)^2
 \ll \bigl(Q(A_{\cal B}(H))+N^2\bigr)
                    \exp(-c_2 L^\rho\log L).
\]
The extra factor \(L/\log P\) is absorbed into \(c_2>0\).
The part \(d(h)<L^a\) contributes at most \(L^aQ(A_{\cal B}(H))\).
The actual \(N^2\) Mellin integral is paid by the same diagonal
regularizer, with no change of cutoff. Since
\(a=.60<(3\lambda-1)/2=.622\), both parts fit (5) with a fixed
positive margin. The only undischarged part of this receiver is
therefore, in the nontrivial bands and late good actual palettes,
\[
 \int_1^{V/P}\ \sum_{\substack{h\ne0\\
              d(h)\ge L^a,\ r_{A_{\cal B}(z)-A_{\cal B}(z)}(h)>R_z}}
       d(h)e_{A_{\cal B}(z)}(h)^2\,z^{-\lambda}\frac{dz}{z}.
\]
It is not controlled by (8).

For comparison, [HMS Lemma 2.4](https://arxiv.org/html/2612.05935v1#S2.SS3)
uses [Granville, Theorem 4](https://doi.org/10.1007/BF02392787) for a
ratio with the full unrestricted coprime smooth stock in its
numerator. Enlarging to that numerator does not give (8) relative to
the actual squarefree old palette; the lost prime stock need not be
comparable at the required stretched-exponential precision. The
[fixed-power gap result](polylog-friable-energy-smooth-gap-pairs.md)
starts with polynomial-sized smooth divisors. Here \(q\) has
\(\log q=O(L^\rho\log L)=o(L)\), with the whole missing-prime
menu counted and the first-pair estimate normalized by the same
current \(N^2\). Neither comparison gives the thick strict
second moment needed to conclude S01.


### Stronger first-pair saving from true short factors

Keep the actual squarefree palette and the same \(X_B\). Here
\(y\asymp L^{3/2}\), \(H\in[V^{a_0},V]\) for fixed \(a_0>0\),
and write \(t=L^{-b}\) with \(b\) in a fixed compact subinterval
of \((0,1/2)\). Fix \(0<\sigma<1\), set \(T=\exp(L^\sigma)\),
and write
\[
 s=2b/3,\quad \alpha=1/3-s,\quad
 \iota=2(1-\sigma)/3,\quad
 \xi=1-2\sigma/3,\quad \beta=\xi-s=\alpha+\iota .
\]
Take a fixed \(\theta>0\) small enough that \(2\theta<1\) and
\(2\theta\xi<\inf_b\beta\). For the actual receiving bank
\(J\subset[P,2P]\), with \(\log P\asymp\log L\), set
\(J'=J\setminus B\) and \(j=\lceil\theta\log T/\log P\rceil\).
There is \(c>0\) such that, off an event of probability
\(O(\exp(-cL^\sigma))\) at each fixed actual time, simultaneously
for all these macro heights,
\[
 \sum_{\substack{h\ne0\\d_{J'}(h)\ge j}} r_{A_B(H)}(h)
          \ll N_B(H)^2\exp(-cL^\sigma).                         \tag{8a}
\]
In particular, this is a first-pair estimate, not the squared
estimate on all thick rows.

**The short count at its own cutoff.** At height \(T\), the
unchanged cutoff has fixed logarithmic exponent
\(K'=3/(2\sigma)\), not \(3/2\). Use the
[fixed logarithmic cutoff energy bound](polylog-friable-energy-general-cutoff.md)
at this fixed exponent. Its Rankin and progression bounds
have exponent \(\xi\); its fourth energy is at most
\(T^{3\xi-\eta_0}\) for a fixed \(\eta_0>0\). The same bounds
hold at fixed polynomially shorter heights of \(T\), since
the constant multiplying the logarithmic cutoff is fixed and
changes only subpower terms in the proof.

The [full-cutoff pair inverse](polylog-friable-energy-smooth-gap-pairs.md#statement)
works with that \(\xi\) in place of \(1/3\).
In its proof at \(Q_0=T^{1/m}\), the smooth label scale is
\(Q_0^\xi\), and the heavy residue threshold is
\((T/Q_0)^\xi T^{-3\varepsilon}\). In the simultaneous
projection, labels with a true pair gcd at least \(T^\zeta\)
cost a factor \(T^{-\xi\zeta+o(1)}\). The unit permutations,
CRT reconstruction and the final short-interval cuts are
unchanged. The same low-doubling restriction on the actual
graph yields a true root subset of size
\(T^{\xi-O_m(\varepsilon)-o(1)}\) with integer sumset at
most \(T^{\xi+O_m(\varepsilon)+o(1)}\). Its integer energy is
at least \(T^{3\xi-O_m(\varepsilon)-o(1)}\), which is the
contradiction for sufficiently small fixed \(\varepsilon\).
Fix \(m\) for the lower polynomial divisor scale before
choosing \(\varepsilon\). Thus the short full-cutoff pair
bound has exponent \(2\xi-\delta\) for some fixed \(\delta>0\),
without assuming a random residue distribution.

Apply the [squarefree weighted first-pair argument](polylog-friable-energy-smooth-gap-pairs.md#12-a-frozen-smooth-divisor-need-not-be-an-old-flag)
at \(T\) with \(\xi\) as the full exponent and \(\beta\) as
the sparse exponent. To spell out the change, for primitive
pairs the union price is \((ab)^{-s}T^{o(1)}\); splitting the
smaller endpoint at \(T^{1-\mu}\) balances the savings
\(\delta-2s\mu\) and \(\beta\mu\). Divide a true pair gcd
\(g\) when \(g\le T^{\theta/2}\); the reduced divisor still has
size at least \(T^{\theta/2}\), at the true polynomially
shorter height. Its weight is paid once, and the small-\(g\)
sum converges at exponent \(2\beta+s-\eta>\xi\) for small
fixed \(\eta<\beta\). Larger \(g\) is paid by the genuine
Rankin tail at exponent \(\xi+\beta/2\). Multiple moduli
on a nonzero short difference only cost the subpower
divisor count at \(T\). The **true zero short difference**
is separate: its expected cost is at most
\(T^{\beta+2\theta\xi+o(1)}\). No nonzero long difference
is used to exclude this short diagonal. By Markov, outside
probability \(O(\exp(-c_1L^\sigma))\), the full actual short
residue-square sum obeys, for some fixed \(\eta_1>0\),
\[
 \sum_{\substack{T^\theta\le q\le T^{2\theta}\\q\ {\rm smooth}}}
        \sum_{r\bmod q}|A_B(T)\cap(r\bmod q)|^2
                  \le T^{2\beta-\eta_1}.                       \tag{8b}
\]
This event is about one actual \(B\) and one actual \(T\).

**Return to the two long roots.** On the event that the
actual old top half of the cutoff contains
\(\gg t y/\log y\) flags, extend each real old root through
\(H/U\) using \(\lfloor\log U/\log y\rfloor\) old top
primes not dividing it. The output stays squarefree and
through \(H\). Each initial root forbids only
\(O(L/\log L)\) primes, and each output admits at most
\(\binom{O(L/\log L)}{\lfloor\log U/\log y\rfloor}\)
reversals. Comparing the two binomials gives
\[
                 N_B(H/U)\le N_B(H)U^{-\alpha+o(1)}
\]
for \(U=H^{1/2}\) or \(U=T^{1-\epsilon}\) with fixed
\(0<\epsilon<1\). In the latter case the logarithmic error
is \(o(\log T)\). The binomial bad event is smaller than
\(\exp(-c_1L^\sigma)\). Pairs with a root below \(H^{1/2}\)
are thereby paid directly, before summing any moduli.

Every genuine squarefree \(n\ge H^{1/2}\) has at least
\(T^{(1-\epsilon)\iota-o(1)}\) actual divisors
\(d\in[U,T]\), \(U=T^{1-\epsilon}\). Indeed independently
sample each prime of \(n\) with probability
\((1-\epsilon/2)\log T/\log n\). The sampled logarithmic
weight has the prescribed mean and variance
\(O(\log y\log T)\); with probability bounded below it
lies in \([\log U,\log T]\). Each such outcome has at least
\(\log U/\log y\) selected primes and therefore probability
at most \(T^{-(1-\epsilon)\iota+o(1)}\). This uses no
top-prime concentration assumption on the individual root.

For an actual \(q\) made of \(j\) primes of \(J'\), fix the
two actual cofactors after dividing the long roots by
these true short divisors. Both cofactors are units
modulo \(q\) because all its flags are absent. The
congruence of the two long roots becomes a permutation
of the short residues. Cauchy bounds the resulting short
pair count by its same-\(q\) residue square in (8b).
Divide by the above actual multiplicities for both long
roots, and use the cofactor count at \(H/U\). The exponent
in \(T\) after division by \(N_B(H)^2\) is
\[
         2\beta-\eta_1-2(1-\epsilon)(\alpha+\iota)+o(1)
                           =2\epsilon\beta-\eta_1+o(1)<0
\]
on choosing \(\epsilon\) sufficiently small. The actual
\(q\)'s lie in \([T^\theta,T^{2\theta}]\). Each nonzero \(h\)
with \(d_{J'}(h)\ge j\) has at least one such divisor;
the upper sum over \(q\) covers it. This proves (8a).

**Same normalized thin or near-saturated rows.** Restrict
to those actual \(h\)'s whose ordinary row count is at most
\((1+Q_B(H)/N_B(H)^2)\exp(cL^\sigma/3)\), decreasing \(c\)
if needed. Multiplying (8a) by this actual cap and by the
literal \(d_{J'}(h)\ll L/\log L\) gives
\(\ll (Q_B(H)+N_B(H)^2)\exp(-c' L^\sigma)\) for the
weighted strict second moment on these rows. The same
bound applies to the positive subcount with the original
cross-coprime mask. Integrate in the original \(d\nu/X_B\):
the \(Q_B\) budget is at most one and the unchanged floor
pays \(N_B^2\). On bad palettes charge only the original
source by these same budgets and the literal
\(O(L/\log L)\) weight. This does not automatically pay
a stretched factorial multiplier on the bad palettes.

At the same factor-count scale \(D\asymp L^\sigma/\log L\),
the earlier factorial argument for (8), with a receiving
bank of typical retained size, has the cost \(t^{-m+o(m)}\)
for \(m\) labels against \(\binom{D}{m}\). Its optimized
stretched exponent is \(\sigma-b+o(1)\) at that scale.
The true short-factor comparison in (8a)
therefore enlarges that same-palette row cap, without
asserting that the remaining thick rows enter it. It is
neither a fixed-power improvement at a particular clock
nor a proof of S01.

### A frozen subpower divisor on a unit book

Keep \((8a)\)–\((8b)\)'s \(T=\exp(L^\sigma)\), fixed \(\theta\),
compact clock band, macro-height range and actual palette \(B\).
A literal nonzero difference or positive sum is now marked if it
has a genuine divisor \(q\in[T^\theta,T^{2\theta}]\) supported on
the full frozen cutoff, and the two roots are \(q\)-units. In
particular the unit gate is automatic for a primitive book:
a prime of its reading that divides one root divides both. The
modulus need not be squarefree or come from missing flags; it can
be fully supported on \(B\). Equivalently for primitive books,
one can require a frozen smooth part of size at least \(T^\theta\):
a genuine prime-factor prefix, with multiplicity, then lies in
\([T^\theta,yT^\theta]\subset[T^\theta,T^{2\theta}]\) for large \(V\).

On the same simultaneous good event the first-pair count for this
larger mark is still \(\ll N_B(H)^2\exp(-cL^\sigma)\). Indeed the
short pair bank in (8b) already includes **all** frozen smooth
\(q\) in this window. First pay roots below \(H^{1/2}\) once, as in
(8a). Each actual short divisor and its cofactor from either
remaining root is a \(q\)-unit. For fixed true cofactors \(a,b\), the
short factors \(u,v\) must satisfy \(v\equiv ab^{-1}u\bmod q\) for
a difference and \(v\equiv-ab^{-1}u\bmod q\) for a positive sum.
These are unit permutations, so Cauchy uses the full same-\(q\)
square in (8b), including its genuine short diagonal. The same
multiplicities of actual short divisors and the same cofactor
inventory estimate apply. Sum over the existing bank once; a
marked pair has at least one eligible \(q\). No conditioning on
flag absence, change of palette, or second short diagonal estimate
is used.

For an original strict word use its actual difference \(h\), or
its actual positive sum \(S\) on the two sum books. Both books
on either of these axes are primitive under the original
cross-coprimality condition. This is positive counting of the same
words, not interchange of the cross-coprime mask. On the actual
row gate
\[
 r_B^\pm(m)\le (1+Q_B(H)/N_B(H)^2)\exp(cL^\sigma/3)
\]
for the marked reading \(m\), fixing the first book leaves at most
that many choices for the second, up to fixed orientation factors.
Thus the marked source is \(\ll (Q_B(H)+N_B(H)^2)\exp(-c'L^\sigma)\)
on the original good event. Integrate against the original
\(d\nu/X_B\), using \(\int Q_B\,d\nu/X_B\le1\) and the same \(N_B^2\)
floor. On bad palettes charge only the original unweighted source
by \(Q_B/X_B\) and the original uniform bad-palette probability.
This is a local stretched payment under the stated row gate,
not a result for general thick rows.

For a finite arithmetic separation, let \(V=2^{20}, H=2^{11}\),
take the full frozen palette, and use \(\sigma=.8,\theta=.2\).
The actual strict word \((1073,1081,1147,1155)\) has \(h=q=8\):
\(1073=29\cdot37\), \(1081=23\cdot47\),
\(1147=31\cdot37\), and \(1155=3\cdot5\cdot7\cdot11\).
The modulus lies in the stated short window, and \(2\) is present,
so there is no missing-prime mark on this difference. This only
separates the arithmetic hypotheses; it does not test the good
event, the row gate or asymptotic mass.

## 5. A same-clock payment from the true whole-word donor support

There is a separate paid part of the **strict second moment**,
including arbitrarily thick individual rows. It is measured by a
joint product on the actual four-root words, not by a first-pair
estimate. It does not control the remaining large-product words.

Fix the actual old palette \({\cal B}\) at one time. The donor
interval is \(I=[P/2,P)\), disjoint from the actual missing
receiving band \(J'\subset[P,2P]\). Put
\[
 {\cal I}=I\cap{\cal B},\quad m_0=|{\cal I}|,\qquad
 k(g)=\#\{p\in{\cal I}:p\mid g\}.
\]
Let \({\cal W}(Z)\) consist of the actual ordered distinct
witness pairs to the same nonzero \(h\) in the old stock at height
\(Z\), so the number on that row is \(r_Z(h)(r_Z(h)-1)\).
For \(w\in{\cal W}(Z)\) write \(h(w)\) for its true difference,
\(g(w)\) for the gcd of all four roots, and \(d(h)=d_{J'}(h)\).
Thus on every nonzero row \(e_Z(h)^2\le r_Z(h)(r_Z(h)-1)
\le 2e_Z(h)^2\). We may partition this genuine strict word count
without assigning a word-level decomposition to \(e_Z(h)^2\).

For fixed \(W>0\) let
\[
 B_{\le W}(Z)=
 \sum_{\substack{w\in{\cal W}(Z)\\
           d(h(w))(k(g(w))+1)\le W}} d(h(w)).
\]
For the squarefree old stock set
\(m_*=(m_0-4L/\log(P/2))_+\), for \(P>2\).
For the full old stock one may instead take \(m_*=m_0\).
At every actual \(1\le H\le V\) one has
\[
          m_* B_{\le W}(H/P)\le W Q(A_{\cal B}(H)).            \tag{9}
\]
Indeed multiply all four roots by any actual donor \(p\in{\cal I}\)
with \(p\le P\). In the squarefree case require it to be absent
from **all four** source roots, not just from their common gcd.
There are at least \(m_*\) such choices by the bound on prime
divisors of the four sizes. The image is in the same actual old
stock at height \(H\); its difference is \(h'=ph\ne0\), and the two
ordered witnesses are still distinct. Its gcd is \(g'=pg\).
The missing weight satisfies \(d(h')=d(h)\). Any inverse donor is
a literal prime divisor of \(g'\) in \({\cal I}\) and determines the
ordered source word. Thus there are at most \(k(g')\) inverses.
If any inverse is admitted, \(k(g')\le k(g)+1\) implies
\(d(h')k(g')\le W\); this pays all the incoming weights at once.
No extra divisor sum or allocation into dyads is needed.
The same proof restricts both sides to \(q\mid h\) for any fixed
\(q\) coprime to the old palette, since \(q\mid ph\) if and only
if \(q\mid h\). Only the \(q=1\) version is needed in the clock
estimate below.

For comparison, replacing the joint cutoff by a weight gives
\[
 m_*\sum_{w\in{\cal W}(H/P)}
       \frac{d(h(w))}{k(g(w))+1}
 \le \sum_{w'\in{\cal W}(H)}d(h(w')).                         \tag{10}
\]
Each inverse of an output with \(k(g')>0\) contributes at most
\(d(h')/k(g')\). In (9) the combined cutoff can be sharper than
bounding \(d\) by its maximum before the donor argument.
These comparisons use the unweighted potential:
the normalizing energy below has no factorial gcd weight. Compare the different [factorial
potential](polylog-friable-energy-dormant-gcd-donor.md) and the
[two-donor own-mark sectors](polylog-friable-energy-gcd-mixed-receiver.md#4-prime-local-own-mark-sectors-of-the-two-donor-comparison).

To apply (9) in (2)–(4), majorize the troublesome
\(d(h)e_{A_0}(h)^2\) by its ordered strict word count and split
the latter at the joint threshold \(W\). This does not reintroduce
the thin rows of §4, by the factor-two comparison above. The part
of the normalized distinct-label term attributable to (9) is
at most a constant times
\[
           m^{3/4}(W/m_*)^{1/4}                              \tag{11}
\]
when \(m_*>0\). For this step integrate
\(B_{\le W}(H/P)\) in the **original** \(H\) variable and bound it
by \(W{\cal Q}_{\cal B}/m_*\); then use the \(1/4\) term in (2)
with the \(m^3\) coefficient from (3), and divide by the same
\(X_{\cal B}\). Do not take another factor \(P^{-\lambda/4}\).
The other pieces of (4), including both diagonals, are unchanged.
The fourth root of a sum can be bounded by the sum of fourth
roots, so the complementary strict words remain a separate
upper-bound requirement.

For example set \(\lambda=.748\), use \(P>L^{1.30}\), and
assume that the allowed initial donor menu in \([P/2,P)\)
has \(\gg P/\log P\) primes, as it does for the full allowed
cutoff when the receiving band is nonempty. The receiving menu
only needs the upper bound \(N_P\ll P/\log P\). At the actual
Bernoulli opening time \(t\ge L^{-.11}\), the event
\[
           m_0<c_0tP/\log P
\]
with a sufficiently small fixed threshold \(c_0\) has probability
\(\le \exp(-c tP/\log P)\). On its complement \(m_*\gg tP/\log P\)
also in the squarefree case, since \(tP\gg L\). The rare event
is paid by (7): the actual donor and missing receiving counts
are independent at fixed \(t\) by disjointness of the two menus,
and \({\bf E}m^{3/4}\le ((1-t)N_P)^{3/4}\).
The early interval \(t<L^{-.11}\) uses (7) directly, as in
§4, and costs \(O(L^{.9845})\) per band. The lower bands
\(P\le L^{1.30}\) already pay by §3.

On good palettes, normalize before the random expectation as
in §3. With the hazard \(dt/(1-t)\), (11) costs at most
\[
   C W^{1/4}(P/\log P)^{1/2}
       \int_0^1 t^{-1/4}(1-t)^{-1/4}\,dt.
\]
The integrable endpoint weights come from the actual donor and
missing receiving menus. Geometric summation over the high
bands and \(P\ll L^{3/2}\) shows that the choice
\(W=L(\log L)^{2-\eta}\), for fixed \(\eta>0\), contributes only
\(O(L(\log L)^{-\eta/4})=o(L)\). In particular the joint
power sectors \(d(h)\ll L^a,\ k(g)+1\ll L^\omega,\ a+\omega\le1\)
are paid by this argument. Taking \(d(h)\ll L/\log L\) yields
the special case \(k(g)+1\ll (\log L)^{3-\eta}\).
The donor palette density is an explicit hypothesis, not a
claim about an arbitrary sparse predetermined palette.

What is left here is the positive strict receiver on thick
rows with \(d(h)(k(g)+1)>W\), after the already paid reductions.
A donor multiplying all roots preserves the primitive
four-root word. In the unbounded-height Mellin norm, conditional
on a given primitive word, its available common scales have old
Euler weights \(g^{-\lambda}\) (with primes already present in
that word disallowed in the squarefree case). Thus a full
old donor bank can itself give a common-scale support of mean
order \(m_0P^{-\lambda}\) on the allowed primes, not bounded
by a fixed logarithmic power in the late top band. The finite
cutoff changes these scale weights; (9) makes no assertion that
it places the actual thick receiver below the cutoff \(W\).
This payment does not complete S01.

## 6. Finite donor support and hereditary true-height thickness

Two further positive pieces of the large-product remainder can be
discarded. Neither controls its central donor support.

**Finite upper tail.** At any finite ceiling \(U\), including
\(V/P\), fix a genuine primitive strict word \(w_0\) of largest
entry \(M_0\). Scaling by an old \(g\) gives finite Mellin weight
\[
 \frac{M_0^{-\lambda}}{\lambda}\,
   g^{-\lambda}\big(1-(gM_0/U)^\lambda\big)_+ .
\]
For squarefree stocks \(g\) avoids the union of the four primitive
prime supports. The missing count \(d(h)\) and any fixed
\(q\mid h\) with \(q\) coprime to the old palette do not change.
The base Euler weight \(g^{-\lambda}\) is a product law with
prime inclusion at most \(p^{-\lambda}\); the finite taper is
coordinatewise decreasing. Harris's inequality gives, conditional
on this word whenever its total weight is nonzero,
\[
 {\bf P}(k(g)\ge K\mid w_0)
 \le \exp((e^\vartheta-1)\mu-\vartheta K),\qquad
 \mu=\sum_{p\in{\cal I}}p^{-\lambda}\ll m_0P^{-\lambda},
 \quad\vartheta>0.                                             \tag{12}
\]
Thus \(K=C(m_0P^{-\lambda}+A\log L)\) makes the omitted shortened
integral at most \(m L^{-A}{\cal Q}_{\cal B}\), using \(d(h)\le m\).
This estimate is conditional on the same actual palette and
also holds with its fixed-\(q\) strict norm. In (4) the total
power of \(m\) is then one, so \({\bf E}m=(1-t)N_P\) pays
the hazard. No independence of primitive roots and missing
labels is asserted.

**All divisors and all containing subheights.** In the good
palettes of §4, use (8) on high \(d\) with its constant \(c_1\).
Write \(Q_q(s)\) for the strict count on \(q\mid h\) and
\(R_q(s)=(1+Q_q(s)/N(s)^2)\exp(c_1L^{.4}\log L/3)\);
take \(q=1\) for the original clock.
At height \(U\), count a high-\(d\) word if it is thin at
some real subheight \(s\le U\) containing its four roots,
that is, \(r_s(h)\le R_q(s)\).
Partition subheights by the two dyads of \(N(s),1+Q_q(s)\).
There are \(O((1+L)^2)\) bins, each with an attained maximal
actual stock at \(s_*\le U\).
For fixed \(h\) the admitted rows within a bin are nested,
each of size \(O(R_q(s_*))\) by the dyads. Their union of
strict words therefore costs \(O(R_q(s_*)r_{s_*}(h))\);
the largest stock's row need not itself be thin.
Restrict (8) positively to \(q\mid h\), multiply by the
literal \(d(h)\ll L/\log P\), and sum the bins. The weighted
cost is at most
\[
             e^{-c_2L^{.4}\log L}\big(Q_q(U)+N(U)^2\big).        \tag{13}
\]

In the shortened receiver at \(Z=H/P\), suppose any actual
\(b\mid g(w)\) has such an ever-thin divided word. For each
fixed \(b\), divide all four roots, preserving strictness,
the missing count, and \(q\mid h/b\) when present. Apply (13)
in the actual stock at \(Z/b\), then the finite Mellin change
with weight \(b^{-\lambda}\) and ceiling \(V/(Pb)\).
The old Euler menu has log \(O(L^{.378}/\log L)\) at
\(\lambda=.748\), absorbed in (13); \(N^2\) remains the old
additive term. Consequently each surviving word is thick
for **every** true common divisor and every real subheight
containing the divided word, including its exact largest root.
No interpolation at a fictitious stock or independently
divided shores is used.

In the top band with typical dense donors, (12)–(13) and
§5 leave a central donor count \(k\ll tL^{.378}/\log L\),
a missing count \(d\gg t^{-1}L^{.622}(\log L)^{3-\eta}\),
and the hereditary condition. This is not a new power
beyond \(.622\) or a bound on the remaining correlation.

## 7. A grouped power-shape payment at the two exact old heights

This pays a shaped part of the distinct-label receiver, not its
general thick rows. Use the same \(V,L,y,\lambda\)
and \(X_B(V)=\mathcal Q_B(V)+D_*\) as above. Let \(E_B(U)\) be
the full additive energy and put
\[
 \mathcal M_B(W)=\int_1^W E_B(U)\,U^{-\lambda}\frac{dU}{U}
 \ll X_B(V)\qquad(W\le V),
\]
since the two additive diagonals are paid by the same \(D_*\).
The interval is empty for \(W<1\). At clock state \(B\), take
\(J'\subset[P,2P)\) to be the actual missing menu, of size \(m\),
and \(N_P\) the size of the full fixed band. In the initial
Cauchy step of (3) one can keep the original disjoint union
\(\bigcup_{p\in J'} pA_B(H/p)\). The nonzero, distinct-label
mixed term is then exactly
\[
 Z_{B,P}=\int_1^V \sum_{\substack{p,q\in J'\\p\ne q}}
                 \ \sum_{j\in\mathbb Z\setminus\{0\}}
       r_{B,H/p}(qj)\,r_{B,H/q}(pj)\,H^{-\lambda}\frac{dH}{H}.
 \tag{9}
\]
Here \(r_{B,U}\) is the ordered difference count of the actual
stock at height \(U\). The two marked pairs have the same
physical difference \(pqj\), which carries at least two marks.
The literal \(j=0\) and \(p=q\) terms remain separate and are
bounded by the existing diagonal estimates. As in (2) and (4),
the contribution of a nonnegative part \(Z\) of (9) after
normalizing the singleton drift is
\(m^{1/2}(Z/X_B)^{1/4}\), up to an absolute constant. Thus a
sufficient bound for that part is
\[
 \sum_P N_P^{1/2}
      \left(\int_0^1\mathbf E_t[Z/X_B]\,dt\right)^{1/4}=o(L).
 \tag{10}
\]
In fact the \(B\)-Hölder step uses
\((\mathbf E_t m^{2/3})^{3/4}\le((1-t)N_P)^{1/2}\).
The hazard leaves \((1-t)^{-1/2}\), and Hölder in \(t\)
uses \(\int_0^1(1-t)^{-2/3}\,dt<\infty\).
The common denominator stays inside the expectation.

The older [weighted Johnson ledger, §1](polylog-friable-energy-weighted-johnson-singleton-receiver.md#1-replace-the-literal-worst-multiplicity-by-a-true-quotient-norm)
pays its repeated-quotient square in the larger same-\(H/P\)
receiver and reduces to its singleton sector. The payment below also applies when \(p,q\nmid j\).

**Recover the scalar label from a two-edge count.**
Fix an actual stock \(A\subset[1,H]\), a positive integer \(q\),
and a single integer \(a\ge2\). A fixed menu of \(K\) distinct
positive integer labels \(\ell\) gives positive gap sets
\(S_\ell=\{q\ell n^a\le H:n\in\mathbb N,\ n\ge1\}\). Then
\[
 \sum_\ell\sum_{h\in S_\ell}r_A(h)^2
 \ll_\epsilon K|A|^2+H^\epsilon\sqrt K\,|A|E(A)^{1/2}.
 \tag{11}
\]
The sum over labels is a positive upper bound for any union;
there is no need for unique representations of a covered gap.

To prove (11), transpose the two actual witnesses of \(h\) by
their true transverse difference \(k\). For \(P_k=A\cap(A+k)\)
the left side is \(\sum_k B_k\), where \(B_k\) counts
\((x,z,\ell)\) with \(x,z\in P_k\) and \(x-z\in S_\ell\).
Here \(k=0\) is legitimate, and \(h=0\) is absent.
Write \(M=|P_k|\), and for fixed \((z,\ell)\) let \(b_{z,\ell}\)
be the number of its possible \(x\). If \(x\ne x'\) share this
same \((z,\ell)\), then \(q\ell\mid x-x'\). The nonzero true
difference recovers \(\ell\) at divisor cost. Once \(\ell\)
is fixed, \(n-n'\) divides \((x-x')/(q\ell)\) and is nonzero;
with this signed difference prescribed, the difference of
the two positive \(a\)-th powers is strictly monotone in the
smaller argument. Thus \(n,n'\), and then \(z\), are recovered
with \(H^\epsilon\) choices per distinct ordered pair
(after reducing \(\epsilon\) in the divisor bounds). This
charges \(\sum_{z,\ell}b_{z,\ell}(b_{z,\ell}-1)\ll_\epsilon
H^\epsilon M^2\) on the **whole** menu, not once per label.
Cauchy over at most \(MK\) boxes gives
\(B_k\ll KM+H^\epsilon\sqrt K\,M^{3/2}\).
Finally \(\sum_k M=|A|^2\) and
\(\sum_k M^{3/2}\le |A|E(A)^{1/2}\).

**Application to the actual common quotient.**
Every positive \(y\)-smooth squarefull integer has the
form \(u^3w^2\), with \(u\) squarefree, \(u,w\) both
\(y\)-smooth and not required to be coprime. We pay the
portion of (9) where \(|j|=b u^3w^2\) with these conditions
and any integer \(1\le b\le H^{.01}\). In particular this
pays every actual \(y\)-smooth squarefull common quotient
(take \(b=1\)). It does not assert that either physical gap
\(qj,pj\), or the marked physical difference \(pqj\),
is squarefull.

Since \(b u^3 w^2\le H\), one has
\(\min(u,w)\le H^{1/5}\). Split into two positive upper
bounds, with scalar \(\ell=b u^3\) and exponent \(a=2\),
or \(\ell=b w^2\) and exponent \(a=3\). Each menu of
distinct actual scalar values has size at most
\[
 K(H)\le H^{.01}\zeta_y(\sigma)H^{\sigma/5},\qquad
 \zeta_y(\sigma)=\prod_{\substack{r\le y\\r\text{ prime}}}
                            (1-r^{-\sigma})^{-1}.
\]
The initial factor is omitted when \(b=1\). The power variable
in each receiver may be enlarged to all positive integers;
each original quotient is still covered at its literal value.

Apply \(2ab\le a^2+b^2\) to each actual product in (9).
The two sides give the same upper estimate after swapping
the ordered labels; negative \(j\) is counted by symmetry.
On the first side keep exactly \(A=A_B(H/p)\) and the gaps
\(qj\); on the second keep \(A=A_B(H/q)\) and \(pj\).
With \(\sigma=.334,\ \lambda=.748\) and
\(\kappa_d=.9995\), the Rankin bound on \(N_B(H/p)\) yields
an absolute \(K(H)N_B(H/p)^2\) integral of size
\(\exp(O(L^{.999}))\). Its height exponent before subtracting
\(\lambda\) is \(2\sigma+\sigma/5=.7348\) for \(b=1\),
and \(.7448\) with the full \(b\)-menu. For the second
term of (11), Cauchy in the same \(H\) measure uses this
same absolute integral (with \(H^{2\epsilon}\), still
subcritical) and the actual energy integral
\(p^{-\lambda}\mathcal M_B(V/p)\). The absolute integrals
begin at 1 and are bounded after extracting the frozen
Euler factors, not small in themselves. After division
by \(X_B(V)\), the first term uses \(X_B^{-1}\) and the
second \(X_B^{-1/2}\); the same \(D_*\) absorbs these Euler
factors and the whole \(m^2\) label menu. Thus (10) holds
for this sector. This also includes the former cubic
predicate \(|j|=v n^3\) with \(v,n\) both \(y\)-smooth
and \(v\le H^{.01}\), by taking \(b=v\) and splitting \(n\)
into its squarefree and square parts.

For a finite nonrepeat, noncube example take \(V=10^8,\ y=79\)
and omit \(p=5,\ q=7\) from the old squarefree palette.
The two old pairs \((1541,533)=(23\cdot67,13\cdot41)\) and
\((1349,629)=(19\cdot71,17\cdot37)\) have differences
\(7\cdot144\) and \(5\cdot144\). At \(H=9443\) both true
shortened stocks admit them, and \(j=144\) is squarefull
and contains neither label. This only shows non-emptiness.

**A joint menu for the once-occurring factor.**
More generally, take a true representation \(|j|=b u^3w^2\);
one can use the actual once-occurring prime part for \(b\).
It suffices that one of \(T=bu,bw\) is \(y\)-smooth and at most
\(H^{.23}\), or is an arbitrary integer at most \(H^{.07}\).
For \(T=bu\), choose the actual product \(T\) once, and enumerate
\(u\mid T\) to recover the scalar \(\ell=T u^2\), with \(a=2\).
For \(T=bw\), recover \(\ell=T w\) in the same way, with \(a=3\).
The other factor is an unrestricted positive integer power
base and may contain rough primes. The distinct menu in (11)
is at most \(H^\epsilon\zeta_y(\sigma)H^{.23\sigma}\) or
\(H^{.07+\epsilon}\), respectively. Thus the two absolute
height exponents (before the arbitrarily small divisor loss)
are \(2\sigma+.23\sigma=.74482\) and \(2\sigma+.07=.738\),
both below the same \(\lambda=.748\). The proof uses the
same \(H/p,H/q\), finite \(X_B(V)\) and regularizer as above.

For a finite example outside the \(b\le H^{.01}\) cutoff,
keep \(V=10^8,\ y=79,\ p=5,\ q=7\) as above. Take
\((162073,65627)=(41\cdot59\cdot67,29\cdot31\cdot73)\) and
\((84323,15433)=(37\cdot43\cdot53,11\cdot23\cdot61)\).
At \(H=810365\) the two old-stock differences are \(7j\)
and \(5j\) with \(j=13778=2\cdot83^2\); \(T=2\) and the
power base \(83>y\). This does not give an asymptotic
coverage statement.

The exponent tests in [the power-full gaps note](polylog-friable-energy-power-full-gaps.md)
use a maximum row cap or a first-moment progression estimate.
In (11) the two-edge count reduces the actual scalar menu
in a second-moment bound. No argument here forces the remaining
thick quotients into this representation.

## 8. Transverse and square-class payments without a shape on the quotient

Keep (9) and the same finite clock and menu budgets of §7.
Fix the actual distinct missing labels \(p,q\) and define the
two scaled sets
\[
 U=pA_B(H/p),\qquad W=qA_B(H/q).
\]
It suffices to count \(j>0\); reversing both directed pairs
takes \(j<0\) to \(j>0\) and preserves the transverse difference
and common sum below. For the literal \(h=pqj>0\), write the
two pairs as \((x,x-h)\in U^2\) and \((z+h,z)\in W^2\).
Thus \(z\) is the actual lower endpoint in the second book,
and the two additional readings are
\[
 k=x-(z+h)=(x-h)-z,\qquad S=x+z=(x-h)+(z+h).
\]
In particular \(S>0\); also \(k\ne0\), since the two scaled
sets are disjoint for distinct old-missing \(p,q\).

**A power shape on either alternate reading.** Restrict
\(|k|\) or \(S\) to a menu \(\ell n^a\), for one fixed integer
\(a\ge2\), with \(K(H)\) actual positive scalar labels.
For \(|k|\) treat the two signs separately.
At each fixed real \(h\) use
\(X_h=\{x\in U:x-h\in U\}\) and
\(Y_h=\{z\in W:z+h\in W\}\).
Group usable edges by \((z,\ell)\). Two distinct first
endpoints with the same group give a literal nonzero
difference \(x-x'=\pm\ell(n^a-n'^a)\). As in (11), this
recovers the scalar and the power pair at divisor cost,
and then recovers \(z\) from the fixed reading. Thus the
factorial moment over all the groups is at most
\(H^\epsilon |X_h|^2\), and Cauchy bounds their edge count by
\[
 K(H)|Y_h|+O_\epsilon(H^\epsilon\sqrt{K(H)}\,|X_h|\sqrt{|Y_h|}).
\]
Now sum over the original \(h=pqj>0\).
The first marginal is bounded by \(N_B(H/q)^2\); for the
second use Cauchy and
\(\sum_h |X_h|^2\le E(U)=E_B(H/p)\).
The resulting two terms are bounded by
\[
 K(H)N_B(H/q)^2+
 O_\epsilon\!\left(H^\epsilon\sqrt{K(H)}\,
                     N_B(H/q)E_B(H/p)^{1/2}\right).
 \tag{12}
\]
In the finite \(H\) integral, Cauchy in the second term
uses the literal energy shift \(p^{-\lambda}\mathcal M_B(V/p)\).
Thus the same scalar menu conditions of §7 pay these actual
words. For example, either \(|k|\) or \(S\) may be
\(y\)-smooth and squarefull, with no such hypothesis on \(j\).
The small joint product menus of §7 apply to either reading
as well; the bound \(S\le 2H\) changes only a constant in
the menu estimate. This is a mixed second-moment estimate at one
alternate axis, not a requirement for simultaneous large
blocks on different axes.

**A small square class of the quadratic radius.** Let
\(S^2+k^2=\ell n^2\) for an eligible positive integer
\(\ell\) in a menu of size at most \(K(H)\), without restricting
\(n\) or prescribing the numerical value of the radius.
For each actual \(h,z\), fix these scalar choices independently
of the still unknown \(x\). Put \(C=2x-h>0\) and \(D=2z+h>0\).
Then
\[
 (S+k)^2+(S-k)^2=2(S^2+k^2),\qquad
 C^2-2\ell n^2=-D^2.
\]
After fixing the actual second book and \(\ell\), there are
only \(H^{o(1)}\) possible \(C\), uniformly in the eligible
label. If \(2\ell\) is a square, factor the nonzero right
side as a difference of squares. Otherwise write
\(2\ell=b^2 d\) with \(d>1\) squarefree. The integer
\(\alpha=C+bn\sqrt d\) in the quadratic ring of integers
has norm \(-D^2\), so \((\alpha)\mid(D^2)\).
The ideal divisor count is \(H^{o(1)}\) uniformly: if
\(r^e\parallel D\) for a rational prime \(r\), the split
case gives at most \((2e+1)^2\) local choices, the ramified
case \(4e+1\), and the inert case at most \(2e+1\).
Both embeddings of \(\alpha\) have absolute size \(O(H)\)
because \(bn\sqrt d=\sqrt{C^2+D^2}\), and each is bounded
below by \(\gg H^{-1}\) by the nonzero norm. Real units are
uniformly separated in log absolute value, by the integral
trace and norm (the smallest possible nontrivial absolute
value above one is at least the golden ratio).
There are only \(O(\log(2H))\) eligible associates per ideal.
Finally \(x=(C+h)/2\); the actual height, integrality and
old-stock tests can only decrease the count.

The result after summing real \(h,z\) is
\[
       O_\epsilon\!\left(H^\epsilon K(H)N_B(H/q)^2\right).
 \tag{13}
\]
Hence the same absolute auxiliary budget pays the square-class
menus in §7, e.g. smooth \(\ell\le H^{.23}\) or arbitrary
\(\ell\le H^{.07}\). This differs from a
[menu of exact radius values](polylog-friable-energy-radius-fourth-content.md#1-real-gap-and-radius-jointly-address-the-words):
one literal label here permits variable \(n\), and the norm
comes from fixing the true second book.

For two finite checks, omit \(5,7\) from the actual old palette.
At \(V=10^8,y=79,H=43005\), the pairs
\((8601,3127),(5183,1273)\) give \(j=782,\ h=27370,\ k=82^2\).
At \(V=10^9,y=94,H=13735\), the pairs
\((2747,1333),(1081,71)\) give \(j=202,\ h=7070,\ k=6168,\
S=14232\), with \(S^2+k^2=2\cdot10968^2\).
The once-occurring factors of \(k,S\) in the latter example
are \(771,1779\), respectively; neither meets the small-factor
cutoffs of §7 applied to that reading. Both quotients are squarefree and contain
neither label. These are non-emptiness checks, not a measure
estimate for the general macro-scale squarefree remainder.
Neither (12) nor (13) forces it into the paid sectors.

### The square class of a cubic jump, not of the quadratic radius

In the same distinct-label receiver (9), take the positive real gap
\(h=pqj\) and write the two scaled books in lower-first order
\((x,x+h)\in U^2\), \((z,z+h)\in W^2\); \(U=pA_B(H/p)\) and
\(W=qA_B(H/q)\) are unchanged. Define the genuine positive
cubic jump
\[
 K=(x+h)^3-x^3+(z+h)^3-z^3 .
\]
Let an eligible menu for the square class \(K=\ell n^2\),
\(\ell,n\ge 1\), have at most \(M(H)\le H^{.07}\) scalar
labels after the second actual book \((z,z+h)\) and the true
\(p,q\) are fixed, independently of the unknown first book.
No test in this condition substitutes a residue for a root.

Set \(C=2x+h\), \(D=2z+h\). Direct expansion gives
\[
 4K/h=3(C^2+D^2)+2h^2,\qquad
 (3hC)^2-12h\ell n^2=-h^2(9D^2+6h^2).                     \tag{*}
\]
The right side is nonzero and of size \(O(H^4)\). For fixed
\(h,z,\ell\), equation (*) has \(H^{o(1)}\) admissible
\(C\), uniformly, since \(\ell\le K\le 2H^3\) when it occurs.
If \(12h\ell\) is a square, take ordinary divisors of the
nonzero right side. Otherwise write \(12h\ell=b^2d\), \(d>1\)
squarefree, and use the algebraic integer \(3hC+bn\sqrt d\)
in the real quadratic field. Its ideal divides the ideal of
its nonzero norm. The number of eligible ideal divisors is
\(H^{o(1)}\) uniformly by factoring that rational norm. The
positive real embedding is \(O(H^2)\) and at least \(1\);
for a fixed ideal, distinct eligible generators have positive
unit quotients of norm \(1\). The integral trace of a unit
\(u>1\) of this sign and norm is at least \(3\), so there are
only \(O(\log(2H))\) associates in the required range. The
physical first root is \(x=(C-h)/2\); parity, old-stock tests
and the strict gates can only remove candidates.

Choose \(q\) from its actual menu and the true second book in
\(qA_B(H/q)\), recovering \(h>0\). Then \(p\ne q\) is a prime
divisor of \(h\) because the first book is in \(pA_B(H/p)\).
There are divisor-many such choices, not an independent
second menu. The choice of \(q\) costs at most \(y=H^{o(1)}\)
on every fixed macro range \(V^a\le H\le V\).
Thus the literal restricted integrand of (9) is \(\ll
H^{2/3+.07+o(1)}\); the negative orientation costs at most a
factor two. At \(\lambda=.748\) there is a fixed gap
\( .748-2/3-.07=.011333\ldots\).
Integrating on that **actual macro range** and dividing by
the **same** \(X_B\ge D_*\ge1\) pays this part, with the
polylogarithmic hazard budget (10). No new short-height
bound is asserted.

For a finite example take \(L=46\), \(V=e^L\), \(y=311\),
the full eligible old palette with \(p=5,q=7\) removed, and
\[
 (x,z,h,H)=(13515,11046,26915,40430),\qquad j=769 .
\]
The four old quotients, in the displayed books, are
\(3\cdot17\cdot53,\ 2\cdot13\cdot311,\ 2\cdot3\cdot263,\ 
11\cdot17\cdot29\), all squarefree and using neither mark.
Here \(K=70\cdot1292689^2\), whereas the old radius
\(S^2+k^2=769\cdot3453673\) has two distinct prime factors
and its squarefree part is the full radius. This checks that
the cubic predicate is genuinely different, even when the
true \(j\) is a rough prime. It does not force the genuine
main remainder into these menus.

## 9. A common Mellin height window from the actual denominator

**An outside-window payment, not a bound for the aligned main
mass.** Here all receiving bands in the same old palette can use
the center of that palette's own denominator. For a true band
\(J\subset[P,2P]\), put \(J'=J\setminus B\), \(m=|J'|\), and
keep the exact distinct-mark integral
\[
 Z_B(\lambda)=\int_1^V
    \sum_{\substack{p,q\in J'\\p\ne q}}
    \sum_{j\ne0} r_{B,H/p}(qj)r_{B,H/q}(pj)\,
                                     H^{-\lambda}\frac{dH}{H}.
\]
In the positive Cauchy bound preceding (3) this receiver can be
kept without enlarging both inventories to \(A_0\).
The normalized distinct-mark term is then
\(O(m^{1/2}(Z_B/X_B)^{1/4})\). The zero difference, equal-mark and
explicit additive diagonals are bounded as before. The arrival
hazard remains \(dt/(1-t)\).

Fix a compact interval \(\Lambda_1\subset(2/3,3/4)\) with
nonempty interior and sweep \(\lambda\) in a smaller compact
interval \(\Lambda\) in its interior. Choose one \(D_*\) using
the lower endpoint of \(\Lambda_1\), sufficient for the true
diagonal throughout. Uniformly on \(\Lambda_1\),
\[
              Z_B/X_B\ll P^{-\lambda}m\,L/\log P.               \tag{14}
\]
Indeed, apply \(2xy\le x^2+y^2\) and swap \(p,q\) on one
square. For each fixed \(p\) the contribution is at most
\(O(L/\log P)E(A_B(H/p))\), using only actual \(q\mid h\ne0\)
in the other label sum. The substitution \(H=pU\) gives
\(p^{-\lambda}\) and endpoint \(V/p\), and the full Mellin energy
at \(V\) is \(O(X_B)\). This proves (14) with the original two
cofactor heights. In particular its right side is bounded by
\(L^{C_1}\) for a fixed \(C_1\).

Let \(F_B=\log X_B\), with \(D_*\) included as an atom at
\(\log H=0\). Put \(\mu_B=-F_B'(\lambda)\) and
\[
 R_B(s)=F_B(\lambda+s)-F_B(\lambda)-sF_B'(\lambda)\ge0.
\]
The derivative of \(F_B\) lies in \([-L,0]\), and differentiation
gives \(F_B''=\operatorname{Var}_{X_B}(\log H)\ge0\). For either
sign, Taylor's formula with integral remainder gives, for fixed
small \(\delta>0\),
\[
       \int_\Lambda \big(R_B(\delta)+R_B(-\delta)\big)\,d\lambda
                                              \le L\delta^2 .
\]
The two shifted parameters are taken in \(\Lambda_1\). This uses
one and the same actual \(B\) and the same \(D_*\).

Put \(W=L^a>0\) with \(a>0\). For the upper height tail of the
literal \(Z_B\), positivity and (14) at the shifted parameter give
\[
 \frac{ Z_B(\lambda;\ \log H>\mu_B+W) }{ X_B(\lambda) }
 \le \frac{e^{-\delta(\mu_B+W)}Z_B(\lambda-\delta)}{X_B(\lambda)}
 \le L^{C_1}\exp\!\big(R_B(-\delta)-\delta W\big).
\]
The lower tail has the same bound with \(R_B(\delta)\). Use
\(\delta=C_2\log L/W\), with \(C_2\) large enough that both tails
are \(O(L^{-A_0})\) on the **same** good event
\(R_B(\delta)+R_B(-\delta)\le\delta W/2\), for any prescribed
fixed \(A_0\). Taking the positive measure \(X_B\) itself in place
of \(Z_B\) gives the same conclusion for its tail. Thus on a
good palette one may also restrict the denominator's ordinary
height integral to \(|\log H-\mu_B|\le W\), retaining \(D_*\);
its mass is between \((1-O(L^{-A_0}))X_B\) and \(X_B\).
Positive submasks, including ones chosen afterward, inherit
the full receiver's outside bound. No masked function is used
in the cross-parameter comparison.

Use time dyads \(I=[t_0,2t_0]\subset(0,1/2]\) with
\(t_0=L^{-b}\ge L^{-C_0}\) up to fixed factors and \(P=L^c\).
Average each Taylor inequality over the actual palette law and
normalized time in \(I\). For any fixed \(\eta>0\), Markov and
a union bound over the polylogarithmic number of dyads give an
exceptional \(\lambda\)-measure \(O(L^{-\eta}(\log L)^{O(1)})\)
for the mean Taylor remainder to exceed \(L^{1+\eta}\delta^2\).
On \(\log V_n=n^D\), \(D\eta>1\), Borel--Cantelli therefore
permits **one fixed** \(\lambda\) for all sufficiently large
\(n\), for almost every \(\lambda\in\Lambda\). This does not
specify a particular numerical \(\lambda\) in advance.
For that choice the bad palette/time probability in each dyad
is \(O(L^{1+\eta}\delta/W)=L^{1+\eta-2a+o(1)}\).

On the bad event, use the deterministic normalized bound (14)
**inside** the original fourth root. The resulting pointwise
bound \(m^{3/4}P^{-\lambda/4}O((L/\log P)^{1/4})\) is
multiplied by the event probability itself when taking
expectation. On the good event the outside term is arbitrarily
small by the positive tail comparison. Thus the bad payment
has exponent
\[
         \frac{c(3-\lambda)}4+\frac54-b+\eta-2a
\]
before logarithmic factors. The outside of the common window is
paid with a fixed margin if
\[
        a>\frac{1+c(3-\lambda)}8-\frac b2+\frac\eta2.            \tag{15}
\]
For example near \(\lambda=.748\), at \(c=1.5,b=.067\),
the nominal bound is \(a>.51375+\eta/2\), so \(a=.52\) works
with a small positive slack and a narrow parameter interval.
This uses \(dt/(1-t)\ll dt\) on the stated dyads, not a claim
for the terminal hazard.

One can also discard an actual scaled endpoint less than
\(H e^{-u}\), taking \(u\) a sufficiently large constant times
\(\log L\). For fixed \(p,q\), positive enlargement to the
full four-slot count and then joint Hölder at the true
shortened heights cost at most
\(O((pq)^{-\lambda/2}e^{-\lambda u/4}X_B)\).
The genuine prime menu costs only powers of \(L\). The
retained four scaled roots are thus within \(O(\log L)\)
of \(H\) in logarithmic height. Their four old cofactors'
log-product is within \(4L^a+O(\log L)\) of
\(4\mu_B-4\log P\). No restriction on their actual prime
support is inferred from that comparison.

The common interval is not a preassigned absolute window.
Its inside mass remains unbounded by this argument. The
subsequence is sufficiently dense on the relative logarithmic
scale to interpolate a final monotone frozen-cutoff estimate
if the remaining bound were proved; adaptive local drift
bounds are not interpolated by that step.

## 10. Keep the exact marked fourth moment and open its real labels

**All words with at most three distinct marks are paid in the
whole clock. The new sufficient remainder has four distinct,
slot-private marks; no bound for that remainder is claimed.**
In (2) keep the true set
\[
   U_B(H)=\bigsqcup_{p\in J\setminus B}pA_B(H/p)
\]
instead of applying the \(m^2\) Cauchy step in (3).
Here \(J\) can be any fixed eligible prime menu, including all
allowed primes at once. The union is disjoint: an old cofactor
is divisible by no prime in \(J\setminus B\). The same-sum proof
of (2) works with this \(U_B(H)\). Use \(|U_B(H)|\le mN_B(H)\)
only in its explicit size terms. In \(E(U_B(H))\) remove the
two literal additive diagonals using (1). Their contribution
is bounded by \(2|U_B(H)|^2\); after height Hölder, these and
the explicit size terms are absorbed by \(D_*\) exactly as
in §3 (a positive power of \(m\) remains for hazard
integrability at \(t=1\)). On the strictly nontrivial part
height Hölder, followed by \({\cal Q}_B\le X_B\), leaves
the fourth root of its integral divided by the actual \(X_B\),
without any outside power of \(m\).

Let \(\mathcal U_r(B)\) denote the integral of the strict
ordered words in \(U_B(H)\) whose four positions
carry exactly \(r\) different prime marks, \(1\le r\le4\).
An individual value has exactly one missing prime, so a word
determines its actual set \(S\subset J\setminus B\) of \(r\)
marks. Pass to \(B^+=B\cup S\), without changing the word or
the actual height \(H\). The inverse uses precisely an
ordered strict word \(w=(n_i)_{i=1}^4\) in \(A_{B^+}(H)\)
and a set \(S\subseteq B^+\cap J\) such that each slot
contains exactly one prime of \(S\), and each prime of \(S\)
occurs. With \(p_i\) the actual prime in slot \(i\),
\(n_i/p_i\in A_{B^+\setminus S}(H/p_i)\) is equivalent
to the original condition. This uses squarefreeness, and
applies without imposing that all the physical roots differ.
The strict word condition, including the nonzero difference,
is unchanged. In particular no \(H/\min J\) upper stock
is substituted in this bijection.

Let \(G_r(w)\) be the number of these inverse choices for a
word already in the present stock. All selected primes already
divide the word. Uniformly, \(G_r(w)\ll D^r\), where
\(D=C L/\log L\) bounds the number of distinct prime divisors
of the actual four-root product \(\le V^4\).
For \(r=4\) there is an exact formula
\[
       G_4(w)=\prod_{i=1}^4 s_i(w;J),\qquad
       s_i(w;J)=\#\{p\in J:p\mid n_i,\
                                    p\nmid\prod_{j\ne i}n_j\}.
                                                               \tag{16}
\]
In fact precisely one distinct private prime is selected
from each physical slot; the set \(S\) recovers these slots
without another permutation factor.

In the real Bernoulli law at \(0<t<1\), passing from \(B\)
to \(B^+\) multiplies the probability of the state by
\((t/(1-t))^r\). The [true finite log-jump estimate](polylog-friable-energy-reciprocal-tilt-terminal-clock.md#4-backward-charging-pays-the-actual-late-clock)
gives \(1\le X_{B^+}/X_B\le C\) for at most four insertions,
uniformly with the same \(D_*,V,y\); if \(J\subseteq[P,y]\),
the upper is \(1+O(P^{-\lambda/4})\). Indeed the true
single-prime height change and joint Mellin Minkowski
bound the increment of full energy by \(O(p^{-\lambda/4}X_B)\);
the strict increment is at most the full increment. Thus
\[
 {\bf E}_t\frac{\mathcal U_r(B)}{X_B}
 \asymp
 \left(\frac{1-t}{t}\right)^r
 {\bf E}_t\frac{1}{X_B}\int_1^V
          \sum_{w\ \mathrm{strict\ in}\ A_B(H)}G_r(w)
                          H^{-\lambda}\frac{dH}{H}.           \tag{17}
\]
Here the right-hand expectation is of the *normalized
integral* in the actual present palette, not a quotient
of two expectations. More precisely the exact reverse
formula on the right uses \(X_{B\setminus S}^{-1}\) for
each inverse \(S\); comparing it to \(X_B^{-1}\) gives
(17). The same upper works with positive selections of
words, keeping their actual inverse labels.

For \(r<4\), Jensen applied **after** normalization,
(17), and the true hazard yield the entire cost
\[
       \ll D^{r/4}\int_0^1
              t^{-r/4}(1-t)^{r/4-1}\,dt=o(L).               \tag{18}
\]
The \(r=2\) class includes all the true distinct two-label
parallel words of (9), but here they are counted as part
of the exact fourth moment **without** the extra \(m^2\)
of that previous upper. This does not improve (9) with
its old normalization. Besides the earlier paid end
intervals of the *original* singleton drift, the new
sufficient target is now the integral of the fourth
root of the normalized right-hand word moment (16)
against \(dt/t\), with \(r=4\). Its cutoff and all four
preimages are the original physical ones.

**This four-label moment retains the common height
window.** Use the same compact \(\lambda\)-sweep and
\(D_*\) for all points of the slightly larger interval
as in §9. The positive unnormalized \(\mathcal U_4\)
has a polynomial bound relative to \(X_B\) throughout
this interval: true joint Minkowski gives
\(\int E(U_B(H))\,d\nu\ll m^4 P^{-\lambda}X_B\)
with \(P=\min J\) if \(J\ne\varnothing\).
This rough upper is used only for the good-palette tail.
The Taylor test of §9 localizes the positive source
\(\mathcal U_4/X_B\) to \(|\log H-\mu_B|\le W=L^a\)
there, with an arbitrarily small inverse-log error.

On the Taylor-bad event \(A_t\), instead use (17)
before taking a root:
\[
 {\bf E}_t[{\bf1}_{A_t}(\mathcal U_4/X_B)^{1/4}]
 \le {\bf P}_t(A_t)^{3/4}
        ({\bf E}_t[\mathcal U_4/X_B])^{1/4}
 \ll {\bf P}_t(A_t)^{3/4}D\,\frac{1-t}{t}.
\]
On each real middle time dyad \(dt/t\) is comparable
to its normalized \(dt\) measure. Jensen and the
\(L^{1+\eta-2a+o(1)}\) bad-average bound of §9 therefore
pay all such dyads with any fixed \(a>1/2\) and strict
\(0<\eta<2a-1\), on the same type of dense log sequence
and for a fixed almost-everywhere \(\lambda\). The
polynomial slack absorbs the polylogarithmic number
of dyads. No independence of the bad event and the
normalized mass was used.

For good \(B\), opening \(S\) in the same word does
not move \(H\). Put \(F_B(s)=\log X_B(s)\).
At the three arguments \(s=\lambda,\lambda\pm\delta\),
\(0\le F_{B^+}(s)-F_B(s)\ll1\), uniformly, by the same
finite jump estimate; \(\delta W\) is a large multiple
of \(\log L\). The two \(B\)-chords in §9 lie within
\(W/2\) of \(F'_B(\lambda)\). By convexity the two
\(B^+\)-chords bracket \(F'_{B^+}(\lambda)\), so
\[
             |\mu_{B^+}-\mu_B|\le W/2+O(1/\delta)<W .
\]
Consequently every retained source word in the original
\(W\)-window goes to the **same actual height** in the
\(2W\)-window of the reverse denominator. No condition
on whether \(B^+\) itself is Taylor-good is required.
We may now drop the source-good mask in a positive
upper and restrict the moment (16) in (17) to this
actual enlarged window, still using the full \(X_B\)
on its right-hand side.

For example, on the residual middle interval, whose
logarithmic length is \(O(\log L)\), the words with
some \(s_i\le L^{1-\epsilon}/\log L\) in (16) pay
\(O(L^{1-\epsilon/4})\) for any fixed \(\epsilon>0\):
their product is at most \(D^3 L^{1-\epsilon}/\log L\)
and the remaining strict normalized word mass is at
most one. The all-four-high private-label moment in
the common window has not been bounded. In particular
the true end-interval estimates concern the original
increments, not the new fourth-moment receiver on
those endpoints. This is a different sufficient
reduction of S01, not a proof of it.

## 11. Four CRT rotations pay the relative low and extreme angle ranges

This is a bound for pieces of the **actual signed angle integral**
in §10, not a partition of its positive integer words. In
particular it does not pay the middle relative amplitudes.

Keep the same finite \(V,y,\lambda,D_*,X_B\) and height weight.
Fix an ordered tuple of four distinct primes \(p_i\in J\setminus B\),
write \(P=\min J\), \(m=|J\setminus B|\), and put
\[
 F_i(\theta)=\sum_{a\in A_B(H/p_i)}e(p_i a\theta),\qquad
 D_i=\prod_{j\ne i}p_j,\qquad X_i=P_{D_i}|F_i|^2,
\]
where \(P_d f(\theta)=d^{-1}\sum_{v\bmod d}f(\theta+v/d)\).
All of these functions refer to the same \(B,H\). One may
restrict \(H\) to any prescribed measurable set depending on
\(B\), in particular the source height window of §10, without
changing \(X_B\). At \(X_i=0\) the function \(F_i\) vanishes
on that finite orbit.

At each slot take one of three angle pieces: a lower piece
supported on \(|F_i|\le\Lambda_i\sqrt{X_i}\), an upper piece
supported on \(|F_i|>\Lambda_i\sqrt{X_i}\), or no further
restriction. Here the thresholds \(\Lambda_i\ge1\) are fixed,
and any additional angle mask can be dropped from the
nonnegative absolute majorant before the rotation argument.
Write \(u\) for the number of lower slots and \(v\) for the
number of upper slots; the sets of slots are disjoint.
Let \(D=C L/\log L\) be the true nonzero-gap divisor cap as in
§10, and set \(\sigma=1+u/2-v/4\). The sum over these actual
tuples of the absolute integrated pieces, divided by \(X_B\),
is at most a constant times
\[
 P^{-\lambda}m^{4-\sigma}D^\sigma
   \prod_{\rm lower}\Lambda_i^{1/3}
   \prod_{\rm upper}\Lambda_i^{-1/6}                       \tag{19}
\]
plus an \(\exp(-cL^{\kappa_d})\)-small diagonal bound times
\(P^{-\lambda}m^4\prod_{\rm lower}\Lambda_i^{1/3}\).
The sum is zero if \(m<4\).

To prove (19), introduce independent uniform shifts
\(u_j/p_j\) in the **common original angle**. The \(i\)-th
factor and its own relative-amplitude mask ignore the \(i\)-th
shift: \(F_i\) is \(1/p_i\)-periodic, and \(X_i\) is invariant
under both \(1/p_i\) and the \(D_i\)-orbit. Repeated Hölder
with exponent three, once in each independent coordinate,
bounds the conditional integral of the four nonnegative
factors by the product of their \(L^3\) norms on their own
foreign-label orbits. The CRT identifies each such average
with \(P_{D_i}\), with no residue multiplicity. Taking the
absolute value of the original integral is legitimate; no
Fourier positivity of an angle mask is asserted.

On its orbit an ordinary factor has \(L^3\) norm at most
\(X_i^{1/6}(P_{D_i}|F_i|^4)^{1/6}\). A lower factor has norm
at most \(\Lambda_i^{1/3}X_i^{1/2}\), since its third moment
is at most \(\Lambda_i X_i^{3/2}\). An upper factor has norm
at most \(\Lambda_i^{-1/6}(P_{D_i}|F_i|^4)^{1/4}\):
its orbit occupancy is at most \(\Lambda_i^{-2}\) by the
actual second moment, and Hölder uses that occupancy together
with the fourth moment. Thus joint Hölder in angle and the
original height measure gives the numerical weights
\[
  \begin{array}{c|c|c}
      & \text{full energy }{\cal E}_i
      & \text{orbit energy }{\cal Z}_i\\ \hline
    \text{ordinary}&1/6&1/12\\
    \text{lower}&0&1/4\\
    \text{upper}&1/4&0 .
  \end{array}
\]
Here \({\cal E}_i=\int E(A_B(H/p_i))\,d\nu(H)\), and the exact
Parseval identity is
\[
 {\cal Z}_i=\int\!\sum_{D_i\mid h}
            r_{A_B(H/p_i)}(h)^2\,d\nu(H),\qquad
 d\nu(H)=H^{-\lambda}dH/H.
\]
Indeed \(p_i\) is invertible modulo \(D_i\); the coefficient
\(h\) is the actual difference of the unscaled cofactors.
The weight of each slot sums to \(1/4\).

After the true substitution \(H/p_i\), positivity bounds
\({\cal E}_i\) by \(O(P^{-\lambda}X_B)\). The same substitution
applies to \({\cal Z}_i\) without changing the congruence on
\(h\); a cutoff can now be dropped from this positive bound.
For a fixed actual nonzero \(h\), each of the three other
distinct labels in \(D_i\) is an actual prime divisor of
\(h\). There are at most \(D^3\) ordered choices. Consequently
\[
 \sum_{\boldsymbol p}{\cal E}_i\ll m^4 P^{-\lambda}X_B,\qquad
 \sum_{\boldsymbol p}{\cal Z}_i^{\ne0}
     \ll mD^3P^{-\lambda}X_B.
\]
Hölder on the tuple sum with the same numerical weights now
gives (19), since the total orbit weight is \(\sigma/3\).
This counts the divisor saving only once per incidence with
its indicated Hölder weight. It does not factor any expectation
in the random palette. For \({\cal Z}_i^{h=0}\) the real
coefficient is \(N_B(H/p_i)^2\). Expanding the finitely many
zero alternatives by subadditivity of fractional powers gives
the asserted negligible diagonal term: the integral of
\(N_B(H)^2\) is at most \(\log V\cdot\zeta_y(\lambda/2)^2\),
where \(\log\zeta_y(\lambda/2)=O_\lambda(L^{(3/2)(1-\lambda/2)})\).
This is exponentially smaller than the fixed \(D_*\).
The literal angle norm diagonal is not deleted from a signed
expression.

For example take \(P\asymp L^{3/2}\) and use \(m\le M=|J|
\ll L^{3/2}\). At \(\lambda=.748\), the ordinary exponent
in (19) is \(4.378\). One lower slot with \(\Lambda=L^{.3}\)
gives \(4.228\), hence a cost \(O(L^{.990+o(1)})\) on a true
\(t\asymp L^{-.067}\) dyad after the fourth root and the original
\(dt/(1-t)\) hazard. Four upper slots with \(\Lambda=L\)
likewise give \(4.211333\ldots\) before the root, and pay dyads
with \(b>.052833\ldots\) when \(t\asymp L^{-b}\) with a fixed
strict margin. Two lower slots with \(\Lambda=L^{.1}\) give
\(3.944666\ldots\) and are paid on the **whole clock**: after
taking the root in (19), Jensen bounds the actual remaining
\(m^{1/2}\) by \((M(1-t))^{1/2}\), which is integrable against
the original hazard. The diagonal error keeps a factor \(m\)
after the root and is integrable too. All margins persist on
a sufficiently small fixed interval around the indicated
\(\lambda\). A min-prime cutoff \(P\ge L^{1.5-\epsilon}\)
adds at most \(\lambda\epsilon\) before the fourth root, and
requires the corresponding strict margin.

For a description of what these bounds leave, split the
relative amplitudes into dyads \( |F_i|/\sqrt{X_i}\asymp
L^{\rho_i}\) (combine all ratios at most one). The range above
one has only \(O(\log L)\) ordinary dyads, since the ratio is
at most \(\sqrt {D_i}\). Relative to \(4.378\), the best
slotwise improvements from (19) are
\[
    \sum_i \max\{0,\ (3/4-\rho_i)/3,\ (\rho_i-3/4)/6\}.
\]
Thus on the displayed \(b=.067\) dyad a strict margin above
\(.110\) is paid, with the dyad menu absorbed. There is no such
margin at the central scale \(\rho_i=3/4\) in all four slots.
This is an intrinsic angle partition of the same four-label
receiver: no rational arc, common center, or single-prime
cancellation is needed. No assertion is made that the original
mass must leave the central regime. The remaining angle integral
is still signed; it cannot be put through the positive
backward word charging of (17) as if it were a positive set of
integer words.


## 12. A filtered cross-coprime receiver on the same middle clock

**A narrower sufficient receiver, not an estimate for that receiver
or a proof of S01.** The finite cross-coprime comparison can be used
*after* the positive four-mark reversal in §10, but not by carrying
a particular original four-word or its exact labels through Cauchy.
The physical height changes in the comparison are retained.

Use the same frozen \(V,y\), \(\lambda\), \(D_*\), true clock, and
\(X_B,\mu_B\) as in §10. Put
\[
 \kappa=(5-3\lambda)/4,\qquad Z=L^\kappa/\log L.
\]
Fix \(\kappa<a<1\), \(0<\epsilon<1-\kappa\), and
\(K=\lfloor L^{1-\epsilon}/\log L\rfloor\). Let \(J\) be an
eligible menu contained in \([L^{a_0},y]\) for some fixed \(a_0>0\).
For example one can take all primes above \(L^{a_0}\) for fixed
\(0<a_0<3/(3-\lambda)\), paying lower original singleton bands
by §3. This uses a restriction of the original prime menu before
forming §10's \(U_B(H)\), not a change of inventory or law.

For \(1\le U\le V\) use the genuine ordered books
\((x,z),(x',z')\in A_B(U)^2\) with
\(x-z=x'-z'>0\) and \((x,z)\ne(x',z')\). Add the two restrictions
\[
             \gcd(xx',zz')=1,\qquad
             s_i(w;J)\ge K/2\quad(1\le i\le4),
\]
where \(s_i\) is the four-slot private count in (16), now for
the **output** word \(w\). Write \(\mathcal C_B\) for the
integral of this filtered cross-coprime count with the same
finite Mellin weight and
\(\lvert\log U-\mu_B\rvert\le3L^a\).
The coprime orientation is the one in
\(\texttt{crossCoprimeGapEnergy}\) in
[the finite Lean comparison](../GoldbachResearch/SmoothEnergy/CrossCoprime.lean).
This section does not change that formal theorem or its
unproved pointwise hypothesis.

Let \(\mathcal R_B\) be the positive **reverse** moment in (16),
restricted to \(s_i(w;J)\ge K\) for all four slots and to
\(\lvert\log H-\mu_B\rvert\le2L^a\), with the actual
\(\prod_i s_i(w;J)\) weight. For fixed \(C,\lambda,a,a_0,\epsilon\)
there are fixed \(C_1,c_1>0\) such that
\[
       \mathcal R_B
       \ll D^4\big(e^{C_1 Z}\mathcal C_B+e^{-c_1 Z}X_B\big),
       \qquad D\ll L/\log L .                                \tag{20}
\]
The constants and estimate are uniform in the real palette.
Here the regularizer in §10 has exponent strictly above
\(\tfrac32(1-\lambda/2)\), and serves for the color diagonals
as well.

**A filter which survives the first Cauchy.** At fixed actual
\(H,h>0\) call a book eligible if *each* endpoint has at least
\(K\) primes of \(J\) absent from its own mate.
Both books of any word counted in \(\mathcal R_B\) are eligible.
Drop the original matching of their private labels and bound its
weight by \(D^4\). Up to the two orientations of \(h\), the
remaining positive count is bounded by the square of the number of
eligible books; the added identical books are dealt with below.

Use the deterministic prime weights \(w\), the divisor maximum
\(\mathcal A_\delta\), and the Euler budget \(\mathcal B_\delta\)
of the [prime-balanced comparison](polylog-friable-energy-prime-balanced-coprime-envelope.md#1-the-literal-divisor-and-true-height-budgets).
In particular \(\mathcal A_\delta,\mathcal B_\delta\le e^{O(Z)}\)
for \(\delta=0,1/\log L\). If \(n_g\) is the true eligible
book count with actual internal gcd \(g\mid h\), weighted Cauchy
bounds its square over all gcds by
\(\mathcal A_0\sum_{g\mid h}w(g)^{-1}n_g^2\).
It is this **positive right-hand side**, not a proposed
wordwise injection preserving a mixed-gcd pair, that is used.

Every book after division by \(g\) is primitive. The two
within-book private sets are unchanged, because a prime dividing
only one endpoint cannot divide \(g\). For each fixed \(g\)
the gap is \(h/g>0\) and the height is \(H/g\); the quotient book
belongs to the old stock at that true height. We can positively
allow the entire same palette \(B\) at the shortened height.
The upper height endpoint is \(V/g\le V\), and the
substitution costs \(g^{-\lambda}\). There is no term of
height below one. Put \(G=\exp(C_2 L^\kappa)\), with a large
fixed \(C_2\). For \(g>G\) simply enlarge to the entire
shortened energy, so the tail is at most
\[
       \mathcal A_0\mathcal B_{1/\log L}
                 G^{-1/\log L}\,O(X_B).
\]
For \(g\le G\), the true shortened height stays in the output
window because \(2L^a+\log G\le3L^a\) for large \(L\).
The center is still \(\mu_B\) of the same palette and original
finite denominator.

**Retain private counts after coloring, not before transposition.**
In the fixed primitive eligible book row, apply the fair prime
coloring with compensation \(2^{\omega(x)+\omega(z)}\)
to the books whose first endpoint is red and second endpoint
blue. Each eligible book has mean compensated weight \(1\);
Jensen bounds the square of their total count by the colored
second moment. Expanding gives precisely the compatible
cross-coprime pairs and weights \(2^{\omega(r)+\omega(s)}\),
where \(r=\gcd(x,x')\), \(s=\gcd(z,z')\) in the actual shortened
row. Neither the eligibility filter nor Jensen requires retaining
the original four-slot labels. For identical books the color
weight is \(2^{\omega(x)+\omega(z)}\); the integrated diagonal
is bounded using \((\sum_{n\in A_B(U)}2^{\omega(n)})^2\).
Weighted Rankin at a fixed \(1/3<\sigma<\lambda/2\) with
\(\tfrac32(1-\sigma)\) strictly below the floor exponent,
even after the outer \(e^{O(Z)}\) loss, pays this diagonal
relative to the same \(X_B\).

For distinct compatible books \(r,s\) are coprime and the
true transverse difference is a nonzero multiple \(rsj\).
Pay \(rs>G\) by the positive tail (3) of the prime-balanced
comparison, enlarging out of the eligibility and window masks
only there. It costs at most
\(G^{-1/\log L}e^{O(Z)}X_B\) **including** the outer comparison
loss. Choose the common fixed \(C_2\) large enough to pay both
tails. For \(rs\le G\), the weight \(2^{\omega(rs)}\) is
\(e^{O(Z)}\). A within-book private prime can lose four-slot
privacy only in the same-shore mate of the other book:
cross-shore sharing is now excluded. Thus at most
\(\log G/(a_0\log L)=O(L^\kappa/\log L)=o(K)\) such primes can
be lost per endpoint. Each remaining output slot has at least
\(K/2\) true private \(J\)-primes. Its actual shortened positive
count is bounded by \(\mathcal C_B\) with its finite upper limit,
and summing the \(g^{-\lambda}/w(g)\) weights costs
\(\mathcal B_0\), not a new gcd menu. This proves (20).

**What is still required.** Use the good-palette/source-window
argument of §10 for the true positive fourth-moment source,
including its separate bad-palette payment, then reverse to the
same \(2L^a\) window defining \(\mathcal R_B\). With this choice
of \(K\), the weak-slot part of (16) already costs
\(O(L^{1-\epsilon/4})\) by §10. A sufficient new estimate on each
actual remaining middle time dyad \(I\), with the common
\(\lambda\) and sequence of §10, is for some fixed \(\nu>\kappa\)
\[
    \frac1{|I|}\int_I {\bf E}_t\!
         \left[\frac{\mathcal C_B}{X_B}\right]dt
             \ll \exp(-L^\nu).                               \tag{21}
\]
For example a sufficiently large constant in \(\exp(-C_3 Z)\)
would also suffice. After (20), Jensen on the already normalized
expectation and then on each real time dyad pays the fourth root.
On these dyads \(dt/t\) is comparable to the normalized time
measure; the \(O(\log L)\) total logarithmic length, \(D\), and
the loss in (20) are all absorbed. The end intervals remain
paid by the *original* drift estimates, not by extending (21)
to them. No ratio of expectations is used.

Thus this clock route needs the joint bound only on actual random
middle-clock palettes, in a window centered by their own finite
norm, and on cross-coprime words rich in genuine four-slot
private primes. Neither the original nonzero gap nor its exact
explicit labels are asserted to survive the two comparisons.
In particular (21) is a proposed normalized contraction of
this narrower receiver, **not** a proved bound or a claimed
consequence of the existing formal pointwise implication.


**A smaller loss in actual squarefree clock expectation.** A
different version of (20) uses real gcd deletion *and* free prime
flags on primitive differences. It is not a pointwise comparison
between palettes. Take a small compact \(\lambda\)-interval near
\(.748\), \(t\le1/2\), and \(\rho=t/(1-t)\) with
\(b=-\log\rho/\log L\in[0,.11]\). Now put
\[
 Z_t=\rho\,L^\kappa/\log L,\qquad
 G_t=\exp(C_4\rho L^\kappa)
\]
with a sufficiently large fixed \(C_4\). Without height-window masks,
let \(\mathcal R_B^{\rm all},\mathcal C_B^{\rm all}\) be the same two
integrals as before but on every real height through \(V\). Then
\[
 {\bf E}_t\frac{\mathcal R_B^{\rm all}}{X_B}
 \ll D^4\left(e^{O(Z_t)}{\bf E}_t
                   \frac{\mathcal C_B^{\rm all}}{X_B}
                     +e^{-c_2 Z_t}\right).                    \tag{22}
\]
The statement uses true squarefree stocks throughout.

Use the original deterministic weight \(w\) of the prime-balanced
comparison, without rebalancing it in \(t\). For the two budgets
\(\mathcal A_\delta,\mathcal B_\delta\) restrict to squarefree
divisors and insert \(\rho^{\omega(v)}\) on each divisor or
Euler term \(v\). Both logarithms are \(O(Z_t)\), for
\(\delta=0,1/\log L\): in the squarefree local factors the
additional multiplier on each prime term is exactly \(\rho\),
so the original first-order local log bounds in (2) of that
comparison acquire a full factor \(\rho\). Denote these two
budgets by \(\mathcal A_{\delta,t}\) and \(\mathcal B_{\delta,t}\).
These are estimates for literal divisors and the frozen Euler
product; no prime independence within a row is assumed.

**The outer free divisors.** Do not take the literal divisor
maximum at the original gap \(h\) before primitive division.
At a fixed \(B,H,h\), Cauchy gives the factor
\(\sum_{d\mid h,\ d\ {\rm in}\ B}w(d)\) times the sum of squared
true \(g\)-book counts with weights \(w(g)^{-1}\).
Here \(d\) is squarefree and supported on \(B\).
For each exact \(g\), with \(k=h/g>0\), this first factor is
\[
 \prod_{p\mid g}(1+w(p))\,
 \sum_{\substack{v\mid k,\ v\ {\rm squarefree}\\
               \operatorname{supp}(v)\subset B\setminus\operatorname{supp}(g)}}
                  w(v).                                      \tag{23}
\]
After dividing by \(g\), both books in the square are primitive
and have the same actual gap \(k\). A prime dividing \(k\)
cannot divide either endpoint of a primitive book: it would then
divide both. Thus every prime of \(v\) is absent from **all four
actual divided slots**, including in the coincident-book term.
The true shortened books and their eligibility are preserved by
deleting \(v\); they already avoid the primes of \(g\) by
squarefreeness. The physical height changes by \(g\) only.

For fixed such \(g,v\), reverse their actual flags jointly:
the factor is \(\rho^{\omega(g)+\omega(v)}\), not \(t\) or the
square root of either factor. Use
\(1/X_B\le1/X_{B\setminus\operatorname{supp}(gv)}\).
The resulting palette is given its own true \(X\) and the
same Bernoulli-\(t\) law, with genuine absence conditions
that can be discarded on the positive upper. The finite
height factor is \(g^{-\lambda}\), and
\(\prod_{p\mid g}(1+w(p))\le2^{\omega(g)}\).
Recover \(v\) from the **original primitive row gap** \(k\)
in the divisor budget and sum \(g\) with the Euler budget.
For \(g>G_t\) or \(v>G_t\) insert the corresponding
\(\delta=1/\log L\) weight and enlarge the primitive-square
norm on the shortened palette. These tails cost at most
\(G_t^{-1/\log L}e^{O(Z_t)}\).
Recover the outer free-divisor menu *before* the inner
transposition. Its gap cannot be reused as the address
of a different squared arm.

**The inner free divisors.** Color Jensen now applies on
the genuinely shortened palette. In the high \(rs\)-tail use
the positive weighted squaring of the two transposed arms as
in (3) of the prime-balanced comparison, but keep the exact
primitive counts in the square. In the \(r\)-arm we divided
both same-shore endpoints by their actual gcd \(r\), so each
resulting book is primitive in \(B'\setminus\operatorname{supp}(r)\),
at real height \(U/r\) and true gap \(sj\ne0\). Here \(B'\)
is the palette after the outer deletions. The labels \(r,s\)
are coprime. Every prime of \(s\) divides this nonzero gap,
and is therefore absent from **both squared primitive
witnesses** as well. This would not hold if the shortened
arm had already been enlarged to ordinary, possibly
nonprimitive books.

Reverse the \(r,s\) flags on this positive squared receiver,
with its actual own-normalization after deletion, leaving
\(r^{-\lambda}\) in the height weight. Now \(s\) is recoverable
from the literal \(sj\), using \(\mathcal A_{\delta,t}\), and
\(r\) uses \(\mathcal B_{\delta,t}\). There is no shared flag
between the two stages: the previous deletions have already
been accounted for and the inner pair \(r,s\) is in the
remaining palette. The large \(rs\)-tail including the
outer loss thus costs \(G_t^{-1/\log L}e^{O(Z_t)}\).
For \(rs\le G_t\) the color weight is \(e^{O(Z_t)}\)
and the four slots keep at least \(K/2\) true private marks
as in (20); the weighted color diagonals are still paid by
\(D_*\). This proves (22).

**The output's wider own-center window.** Take \(W=L^{.81}\)
and chord step \(d=L^{.81-1-.04}\) in the source Taylor test of
§10. The exceptional probability, averaged on real time
dyads on the usual common dense sequence and for a common
almost-everywhere \(\lambda\), is \(O(L^{-.04+\eta'})\) for a
fixed \(0<\eta'<.04\), by the same sweep at level \(dW/2\).
On good palettes \(dW=L^{.58}\) pays the source window tail.
Both source costs are charged by §10 before the later
comparison loss.

At the true opened palette \(C=B^+\) retain the Boolean
condition that some four deletions from \(C\) have a
Taylor-good predecessor. This does not cost another menu.
Such a predecessor witnesses that the two chords at \(C\)
bracket its own center within an interval of width \(W+o(W)\):
opening four labels changes the three log-norm values by
\(O(1)=o(dW)\). The original words from good predecessors
have \(\lvert\log H-\mu_C\rvert\le2W\). For any of the
retained \(g,v\le G_t\), the true finite log-jump bound at
those three parameters, applied successively, bounds the
log-norm change on deleting \(\operatorname{supp}(gv)\) by
\[
 \ll \sum_{p\mid gv}p^{-\lambda_{\min}/4}
 \ll \bigl(1+2\log G_t\bigr)^{1-\lambda_{\min}/4}
       =o(dW).
\]
The middle bound uses the actual number of distinct primes
and the sum over the smallest possible distinct integers.
By convexity the change of the center is at most \(W+o(W)\);
the new palette need not itself be Taylor-good.
Since \(\log g=o(W)\), the real shortened height \(H/g\)
is within \(4W\) of \(\mu_{C-\operatorname{supp}(gv)}\).
Keep the Boolean until this height change and then drop it
positively when reversing the flags. Thus (22) also has a
variant with the good-source window on the left and the
actual own-center \(4W\) window of the filtered receiver on
the right. The deletion of the free \(v\) is a palette change,
not an additional height shortening.

For \(t\asymp L^{-b}\) the sufficient stretched comparison
scale is now \(L^{\kappa-b}/\log L\); for \(\lambda=.748,\ b=.067\)
its numerator exponent is \(.622\) rather than \(.689\).
A dyadic-time mean contraction of the filtered receiver
exceeding this comparison loss (for example exponent
\(\nu>\kappa-b\) on that clock scale) pays the corresponding
fourth root. Neither the free deletions nor the window
transfer proves such a contraction.

## 13. An annealed comparison for the same arbitrary positive receiver

**A denominator comparison, not the missing count.** At the sample
\(\lambda=.748\), \(t\asymp L^{-.067}\) of §12 put
\(U=L^{.6194}/\log L\). In the same squarefree stock, for every actual
nonnegative receiver \(Y_{\cal B}\le X_{\cal B}\) (including the
height-windowed one of (22)), 
\[
 \begin{split}
 {\bf E}_t\frac{Y_{\cal B}}{X_{\cal B}}
 &\le e^{O(U)}\frac{{\bf E}_tY_{\cal B}}{{\bf E}_tX_{\cal B}}
          +e^{-cL^{.62247}/\log L},\\
 {\bf E}_t\frac{Y_{\cal B}}{X_{\cal B}}
 &\ge e^{-O(U)}\frac{{\bf E}_tY_{\cal B}}{{\bf E}_tX_{\cal B}}
          -e^{-cL^{.62247}/\log L}.
 \end{split}                                                   \tag{24}
\]
Here \(c>0\) is fixed and the estimates are uniform on the indicated
time dyad. A fixed polynomial-in-\(L\) bound instead of \(Y_{\cal
B}\le X_{\cal B}\) only changes \(c\) in the additive errors. Thus
the normalization cost in (24) is \(e^{o(Z_t)}\) and the errors
are \(e^{-\omega(Z_t)}\) at this sample. No small annealed ratio
on the right of (24) is proved. All strict margins persist for a
sufficiently small fixed interval around the sample exponents.

### Present jumps, projected energies, and three free flags

Let \(J\) consist of allowed primes at least \(P\), and initially
freeze the flags outside \(J\). Write \(X=X_{\cal B}\),
\(f=\log X\), \(\rho=t/(1-t)\), and \(D=C L/\log L\).
For a present \(p\in J\) put
\[
 d_p=f({\cal B})-f({\cal B}\setminus\{p\}),\qquad
 a_p=1-e^{-d_p}.
\]
Use zero for absent \(p\). The probability \(a_p\) counts literal
strict words whose support contains \(p\), with the original
\(X_{\cal B}\) in the denominator; \(D_*\) makes no contribution.
Consequently \(\sum a_p\le D\). The true finite jump bound of §10
gives \(0\le d_p\le K\ll P^{-\lambda/4}\).
Use the probability tilt \(d{\bf P}_s=X^s d{\bf P}_t/{\bf E}_tX^s\).

Fix any actual selection \(S=S({\cal B})\subseteq{\cal B}\cap J\)
of size at most \(M\), and put \(G_S=\sum_{p\in S}P_pF_{\cal B}\)
at the actual height \(H\), with \(P_p\) the additive projection
of §11. Its literal coefficient is the number of marks in \(S\)
on that root. Each arm \(P_pF_{\cal B}\) is the true dilation of
the squarefree stock in \({\cal B}\setminus\{p\}\) at \(H/p\).
Positivity of the single-slot count and joint Hölder give
\[
 \left(\sum_{p\in S}a_p\right)^4\ll
        X^{-1}\int|G_S|^4\,d\theta\,H^{-\lambda}dH/H.
\]
This holds with the strict numerator, since its support incidence
is bounded by the sum of the four slot incidences and the full
energy differs from the strict one only by the separately paid
diagonals.

Apply the unrestricted four-shift argument of §11 to the distinct
ordered marks in \(G_S\). Present marks still give own-slot
periodicity; no condition of absence is needed for this step.
The ordinary energy sums are \(O(P^{-\lambda}M^4X)\). After actual
height change \(H/p_i\), each projected energy counts a squared
row at a literal cofactor difference \(h\) divisible by the other
three distinct marks. The true \(h=0\) term is handled by the
\(N^2\) bound and \(D_*\), not by the divisor cap. Orders with a
repeated mark cost \(O(P^{-\lambda}M^3X)\) by joint Hölder.

In a literal nonzero squared row, distinguish these two cases.

* **All three external flags are free.** If none of the four
  cofactor roots uses any of these marks, remove their three
  distinct flags \(R\) jointly. The original pair of cofactor
  books with its true \(h\) is still present. With
  \({\cal B}'={\cal B}\setminus R\), the Bernoulli ratio is
  \(\rho^3\). In the tilted normalized integral the weight is
  \(X_{\cal B}^{s-1}\). This is bounded by \(X_{{\cal B}'}^{s-1}\)
  for \(s\le1\); for \(s>1\) it costs only \(e^{3(s-1)K}\).
  Enlarge positively, after the actual substitution \(H/p_i\),
  to the full \({\cal B}'\)-stock with upper cutoff \(V\).
  The recovered \(h\ne0\) gives at most \(D^3\) choices of ordered
  \(R\). For each such choice the own mark \(p_i\) has at most
  \(M\) choices in the **original** \(S({\cal B}'\cup R)\);
  the enlarged integral is already independent of \(p_i\).
  Thus there is no menu over the possible adaptive sets \(S\).
  The cost in expected projected energy divided by \(X\) is
  \(O(P^{-\lambda}M D^3\rho^3)\) under \({\bf P}_s\) for
  \(|s|K\le c_1\).

* **Some external flag is occupied.** Specify one such position.
  Its prime \(p\mid h\) divides both ends of one of the two actual
  cofactor pairs. With \(r_p(h)\) denoting that subcount, use
  \(2r_p(h)r(h)\) and count the other two external labels by
  \(D^2\). Cauchy over \(p,h,H/p_i\) uses
  \(\sum_p\int\sum_h r_p(h)^2\ll |J|P^{-\lambda}X\),
  by genuine further division of the occupied pair, and
  \(\sum_p\int\sum_{h\ne0:p\mid h}r(h)^2\ll DX\).
  Its relative cost against \(P^{-\lambda}M D^3X\) is therefore
  \(O(P^{-\lambda/2}\sqrt{|J|/D})\), pointwise in the actual
  palette. This is \(O(\rho^3)\) in the range used here.

Applying the weights \(1/6,1/12\) of the ordinary row in §11,
now also in the same tilted expectation, gives
\[
 {\bf E}_s\left(\sum_{p\in S}a_p\right)^4
       \ll P^{-\lambda}M^3 D\rho.
\]
The repeated-mark terms fit since \(D\rho\gg1\); the true
projected zero terms are exponentially smaller by the displayed
regularizer budget in §11. Take \(S\) to be the largest \(j\)
actual incidences. The \(j\)-th ordered incidence satisfies
\[
 {\bf E}_s a_{(j)}^2 \ll
 \min\{D^2/j^2,\ P^{-\lambda/2}D^{1/2}\rho^{1/2}j^{-1/2}\}.
\]
Sum at the crossover \(j=D P^{\lambda/3}\rho^{-1/3}\) and use
\(d_p\le(1+O(K))a_p\). The result is
\[
 {\bf E}_s\sum_{p\in J}d_p^2
       \ll D P^{-\lambda/3}\rho^{1/3}.                         \tag{25}
\]
This is a tilted *present* jump bound obtained from the whole
fourth moment before sorting, rather than from the first moment
of the incidences.

### Whole-palette comparison

For (24), first freeze only the primes up to \(L^{1/2}\), and use
\(P=L^{1.455}\) in (25). Its top contribution is
\(O(L^{.6148867}/\log L)\). The occupied alternative above is
indeed smaller than \(\rho^3\), since
\(-1.455\lambda/2+1/4<-.201\). Bound the complement between
\(L^{1/2}\) and \(P\) by the *absent* squared-jump ledger (2) of
[the marked clock](polylog-friable-energy-squared-marked-clock.md),
at \(q=1\), summing its genuine dyads below \(P\). The sum with
the entropy factor \(t\) is
\[
 O\left(t\,L^{1/2}P^{(1-\lambda)/2}/\log L\right)
       =O(L^{.61633}/\log L).
\]
Here the squared-valuation sum and polynomial errors in that
ledger are smaller. No absent ledger is used to replace a
present one in (25).

For clarity, two-point entropy gives the conditional bound by
\(\operatorname{Cov}(e^{sf},sf)\). With the present derivative
this costs
\(O((1-t)s^2)\,{\bf E}[e^{sf}d_p^2]\); with the absent
derivative it costs \(O(t s^2)\) times its corresponding
expectation. These forms use
\(|1-e^{-s d_p}|\le |s|d_p e^{|s|K_0}\), where all nonfrozen
primes have \(K_0\ll L^{-\lambda/8}\). Tensorize and use (25),
first conditioning on the flags off \(J\) and then taking their
true \(X^s\)-tilted average. Herbst integration yields, with
\(m={\bf E}f\) in the law conditional on the frozen micro-flags,
\[
 \log{\bf E}e^{s(f-m)}\ll s^2 v,\qquad
 v=L^{.61633}/\log L,\qquad |s|\le c_2 L^{\lambda/8}.
\]
In particular \(\log{\bf E}X-m=O(v)\). The tails at \(U\) have
exponent \(U^2/v=L^{.62247}/\log L\); the optimizing tilt is
within the stated range. For the upper ratio comparison use
\(f\ge m-U\) and bound \(Y/X\) by \(1\) on the bad set. For the
lower comparison use \(f\le m+U\); the omitted \({\bf E}Y\)
is at most \({\bf E}[X{\bf1}_{f>m+U}]\), with the same
exponential bound relative to \({\bf E}X\) by the tilt at
\(s=1+O(U/v)\). This proves both inequalities conditionally.

Finally the true log-jump bound gives maximum log change
\(O(\sum_{p\le L^{1/2}}p^{-\lambda/4})
=O(L^{.4065}/\log L)\) when the frozen micro-flags are
changed. Couple the other flags unchanged; the conditional
means of \(X\) are thus equivalent within the exponential of
this range. Average the two conditional inequalities using
this comparison to the same unconditional \({\bf E}_tX\).
This yields (24) with the actual \(Y_{\cal B}\), even if its
window depends on the palette. It does not identify different normalizers, or bound the resulting
positive integer annealed numerator.

### A prescribed height window at the sample middle dyad

The output center in the version of (22) with \(4W\), \(W=L^{.81}\),
can also be replaced in a positive **upper** by a deterministic center
at each actual \(t\), on the same dense log sequence and for almost
every fixed \(\lambda\) in a sufficiently small interval around the
sample value. This is a statement about the true \(H\) of each word,
not a replacement of \(H\) by a central height.

Keep the single \(D_*\) of §9 through the parameter sweep. Let
\[
 A_t(\lambda)=\log {\bf E}_tX_{\cal B}(\lambda),\qquad
 \overline\mu_t=-A_t'(\lambda),\qquad d=L^{-.1903}.
\]
The mean before the logarithm is a finite Laplace integral of positive
mass on \([0,L]\), including the atom at zero. Thus \(A_t\) is convex
with slopes in \([-L,0]\), and the integral in \(\lambda\) of its
two-sided chord defect
\(A_t(\lambda+d)+A_t(\lambda-d)-2A_t(\lambda)\) is \(O(Ld^2)\)
on a compact interior interval, by the same convexity calculation as
in §9. Average over the actual normalized \(dt/t\) measure of the
sample dyad. Markov in the \(\lambda\)-sweep and Borel--Cantelli on
\(\log V_n=n^A\) give, for almost every fixed \(\lambda\), a mean defect
\(O(L^{1+\eta}d^2)\) for a fixed \(0<\eta<.0003\) and sufficiently
large fixed \(A\). Choose this same sequence large enough for the
earlier sweeps. Times with defect greater than \(dW\) thus have
relative measure \(O(L^{-.0003+\eta})\) in the dyad. These times are
paid **before** (22), using (17) and the raw fourth root with its
original hazard, bounded in expectation by \(O(D)\,dt/t\).
They are not multiplied by the stretched comparison cost.

At each remaining \(t\), apply the two-sided concentration proved
above at the three deterministic parameter points
\(\lambda,\lambda-d,\lambda+d\). Outside a probability
\(\exp[-\omega(Z_t)]\) (the sample tail exponent in §13 is \(.62247\)), the three actual log normalizers are
within \(O(U)\) of \(A_t\) at their respective parameters. Both
\(-\mu_{\cal B}\) and \(-\overline\mu_t\) lie between their own
secant slopes. The annealed secant spread is at most \(W\); the
actual secants differ from the annealed ones by at most \(O(U/d)\),
which is \(o(W)\). Hence the original \(4W\)-window is contained in
\[
                  |\log H-\overline\mu_t|\le 6W
\]
at the *same* true height. The bad-palette normalized cost is bounded
using \(\mathcal C_{\cal B}\le X_{\cal B}\); its stretch exponent
remains larger than the \(Z_t\) loss in (22). Let \(Y_{\cal B}\)
be the original filtered positive count with the deterministic
window in place of the original one, leaving every other word
condition in force. By (24) it suffices to use the ratio of its
actual means. In this output receiver the cross-coprime and private
tests depend only on the word and the fixed prime menu. Its
deterministic-window annealed numerator therefore weights each
eligible full-palette squarefree word by exactly
\(t^{|\operatorname{supp}(w)|}\) in the original finite height
measure. This is not a product of four independent endpoint
weights. No small bound for that weighted numerator is obtained.

### Coverage of the remaining logarithmic clock range

The numerical sample is not needed to leave a gap in the allowed
times. Write \(b=-\log\rho/\log L\),
\(c_0=\kappa-b\), and assume for the comparison that
\(0\le b\le b_*<3(1-\lambda)/8\), with fixed strict margin.
For each actual \(t\) take the proof's top prime split at \(L^c\),
where
\[
 c=(3+4b)/(3-\lambda).
\]
This is a split of the **estimates of the jumps** only; no prime is
added to or removed from the clock, the receiver, or \(X_{\cal B}\).
The top proxy (25) and the complementary absent-jump proxy have
the same log exponent
\[
 v_0=1-c\lambda/3-b/3
       =\tfrac12+c(1-\lambda)/2-b,\qquad
 c_0-v_0=(1-\lambda)(3/4-c/2)>0.
\]
The occupied-mark loss against the free odds \(\rho^3\) has
positive exponent \(c\lambda/2-1/4-3b\): at the upper limiting
time \(b=3(1-\lambda)/8\) this is \((15\lambda-11)/8>0\)
near the sample \(\lambda\), and it is larger at smaller \(b\).
The micro-prime error and the bounded-jump restrictions
remain smaller uniformly. For instance use log-width
\(L^{(3c_0+v_0)/4}/\log L\). The entropy proxy and width
are \(o(Z_t)\), while the tail exponent is larger than \(c_0\)
by \((c_0-v_0)/2\). Both comparisons of (24) thus have the
same strict form \(e^{o(Z_t)}\) with additive
\(\exp[-\omega(Z_t)]\) on compact subranges. Representatives of
the real time dyads change the displayed exponents by at most
\(O(1/\log L)\).

For a uniform prescribed height window in this range one can use
width \(O(L^{.85})\) and chord \(d=L^{-.155}\). The same
\(\lambda\)-sweep has bad-time fraction \(O(L^{-.005+\eta'})\)
with fixed \(\eta'<.005\), paid before (22). On good times
the log-width divided by \(d\) is \(o(L^{.85})\),
since \(c_0\le\kappa\) and \(\lambda\) is near \(.748\).
Full \(X_{\cal B}(s)\), with the same regularizer and frozen
\(V,y\), is used in the sweep; there is no differentiation of
the auxiliary prime split. The deterministic window again
contains the actual \(4W\) output window at the same \(H\).

In [the proven initial bound](polylog-friable-energy-annealed-initial-clock.md#2-what-this-pays-in-the-actual-clock)
the fixed frozen energy saving \(\beta=1-\eta\), \(\eta>0\),
pays \(b\ge3(\beta-\lambda)/8\). Take one sufficiently narrow
fixed \(\lambda\)-interval and a common fixed \(b_*\) strictly
between this early threshold and \(3(1-\lambda)/8\).
The early payment and the range of this comparison overlap.
The [late clock payment](polylog-friable-energy-reciprocal-tilt-terminal-clock.md#4-backward-charging-pays-the-actual-late-clock)
also overlaps at the other end (it pays, in particular,
\(t\ge\exp[-(\log L)^a]\) for fixed \(0<a<1\)).
Thus all remaining time dyads can use the **annealed weighted
integer receiver with a preassigned height window at each actual
time** just described.
A sufficiently small ratio there, for example
\(\overline Y_t/\overline X_t\ll \exp(-C Z_t)\) with a
sufficiently large fixed \(C\) on the good dyads, would close
this middle-clock route. That ratio remains unproved.

## 14. One actual slot with few primes beyond the old band boundary

This is a payment for a positive subregion of the middle-clock word
receiver. It is not a bound for the all-high remainder. Write
\(L=\log V\), \(b=-\log t/\log L\), and
\[
 c_{\rm band}(b,\lambda)=\frac{3+4b}{3-\lambda}.
\]
In the sample regime \(b=.067,\lambda=.748\), this boundary is
\(1.4511545\ldots\). One can choose a fixed \(c>c_{\rm band}\)
with a strict, not explicitly numerical margin, on sufficiently
small fixed neighborhoods of both sample parameters. Put \(z=L^c\).
For example fix any \(\xi<1\), and set \(M=\lfloor
L^\xi/\log L\rfloor\). The words with at most \(M\) distinct primes
above \(z\) in **any one actual slot** contribute
\[
 \mathbf E_t\big[Y_{\cal B}/X_{\cal B}\big]
       \ll \exp(-c_1 L^{\kappa_d})
\]
for some fixed \(c_1>0\). Here \(Y_{\cal B}\) is their positive
count in the same finite height integral. Any additional original
positive gates or height masks are allowed. Choose the admissible
floor \(D_*=\exp(L^{\kappa_d})\), with \(\kappa_d<1\) sufficiently
close to one, **at the outset**, fixed across the original
parameter sweep. This is not a floor replacement in an existing
normalized random variable.

**Low-bank energy with a fixed gap.** For \(K\) in a small fixed
compact neighborhood of \(1.4511545\ldots\), the proof of
[the general-cutoff bound](polylog-friable-energy-general-cutoff.md#5-sharp-native-height-margin-with-the-same-weighted-transfer)
gives one common \(\eta>0\) in the exponent
\(3(1-1/K)-\eta\). Indeed choose one Bourgain input parameter
strictly below half the minimum \(1-1/K\), then use its same
\(k,\tau\) and one strict admissible marking scale. The progression,
product-cover and Euler estimates there have uniform subpower
errors on this compact interval; in the product-count lower bound
the number of available primes divided by the number selected
grows by a uniform positive power of the logarithm. Thus the
common gap can be chosen before \(c\) or the height separator.

Choose \(u<1\) close to one and \(c>c_{\rm band}\) close to
the sample boundary so that \(c\) and \(c/u\) lie in this
neighborhood. Set \(\beta=3(1-u/c)-\eta\), weakening \(\eta\)
if necessary. One can arrange simultaneously, with fixed margins
on the indicated time and parameter neighborhoods,
\[
 \beta-4b/c<\lambda,\qquad
 0<\beta/4-b/c<1/2,\qquad
 c(1-\beta/2)+b<1.
\]
At \(u=1,c=c_{\rm band}\) the first left side is
\(\lambda-\eta\), and the last exponent is less than \(.90\)
for a sufficiently weakened \(\eta\). This shows the parameter
choices in order and does not require continuity of any
unspecified Bourgain constant. For \(\log U\ge L^u\), the actual
\(z\) has effective logarithmic exponent in \([c,c/u]\).
For smaller \(U\) bound the energy by \(U^3\). Uniformly at all
actual cofactor heights \(1\le U\le V\) this gives the unweighted
energy bound \(\exp(O(L^u))U^\beta\) for the full stock up to \(z\).

Let \(I_{{\cal B},z}\) be the full fourth moment of the actual
stock with the flags of \({\cal B}\) at primes \(\le z\), integrated
against the same \(d\nu(H)=H^{-\lambda}dH/H\) on \([1,V]\).
Use the positive valuation expansion of the
[initial-clock estimate](polylog-friable-energy-annealed-initial-clock.md#1-positive-expansion-of-shared-and-repeated-valuations)
on this smaller bank, with \(s=-\log t/\log z=b/c\).
For squarefree slots, if \(S\) is the set of actual slots using
a prime \(p\), the exact local \(t^{\mathbf1_{|S|>0}}\) is at most
\[
 p^{-s|S|}\Big(1+t\sum_{J\subseteq S,\ |J|\ge2}p^{s|J|}\Big).
\]
This accounts for repeated flags without replacing the joint
annealed weight by independent root weights. Upon expansion, each
slot has a genuine divisor \(D_i\); the \(n_i^{-s}\) weighted
dilated stock at height \(H/D_i\) has fourth-norm at most
\(\exp(O(L^u))H^{\beta/4-s}D_i^{-\beta/4}\).
This follows by partial summation of the unweighted fourth-norm
bound, using \(\beta/4-s>0\), and by the integer dilation
isometry. A single circle Hölder preserves the actual equality.
The enlarged label product has local factor at most
\(1+t\sum_{j=2}^4\binom4j p^{-j(\beta/4-s)}\). Its logarithm
summed over \(p\le z\) is \(O(L^{c(1-\beta/2)+b})\).
Since \(\beta-4s<\lambda\), the original height integral gives
\[
  \mathbf E_t I_{{\cal B},z}
     \le \exp\!\big(O(L^u+L^{c(1-\beta/2)+b})\big).
\]
This is a norm of the genuinely smaller random stock, not a
replacement of the four-word source by a smaller palette.

**Transfer on the actual denominator.** At fixed \({\cal B}\)
the restricted slot is a disjoint union by its exact high-prime
product \(d\), with at most \(M\) prime factors. The product menu,
including \(d=1\), has at most \(\exp(O(L^\xi))\) elements.
Each true arm is a dilation of the low stock at \(H/d\).
The joint angle–height fourth norm of this arm is at most
\(d^{-\lambda/4}I_{{\cal B},z}^{1/4}\) by the actual height change
with endpoint \(V/d\) (zero when \(d>V\)). Minkowski therefore
bounds the fourth moment \(I_{{\cal B},{\rm exc}}\) of the
restricted slot by \(\exp(O(L^\xi))I_{{\cal B},z}\) pointwise.
No independence of high and low flags is used for this step.

The positive word expansion and mixed Hölder in angle and
height bound the specified-slot count by
\(I_{\cal B}^{3/4}I_{{\cal B},{\rm exc}}^{1/4}\), where the
full unweighted \(I_{\cal B}\ll X_{\cal B}\) includes the old
separately bounded diagonals. Drop extra gates only as a positive
upper bound. Divide by the **same** \(X_{\cal B}\) before averaging,
use \(X_{\cal B}\ge D_*\), and apply Jensen. The cost is at most
\(O((\mathbf E_t I_{{\cal B},{\rm exc}}/D_*)^{1/4})\).
Choose \(\kappa_d\) strictly above \(u,\xi,c(1-\beta/2)+b\)
and the uniform diagonal exponent; the claimed decay follows.
The union over four positions and the bounded-power mark weight
in (16) preserve it.

In contrast, the trivial divisor cap in (4) on a true prime band
of exponent \(c\) gives integrated power
\(c(3-\lambda)/4+1/4-b\), which ceases to pay by a fixed exponent
at \(c_{\rm band}\). This proof goes beyond that boundary for the
**actual endpoint condition**, not for an arbitrary receiving mark
and not by changing the time law. No hypothesis here forces an
original word to have such a slot. In particular the remaining
central words may have more than \(M\) primes above this improved
cutoff in every position.

### Fixed-proportion private marks at actual macro heights

There is a stronger statement on the **real** height range
\(V^a\le H\le V\), for any fixed \(0<a<1\). Keep the same \(c\),
time neighborhood, \(\lambda\) range, and original \(X_{\cal B}\).
For a fixed \(\epsilon=\epsilon(a)>0\), sufficiently small, the
sector with at most \(\epsilon L/\log L\) primes \(>z=L^c\) in
any one slot now has exponentially small normalized mean in \(L\).

Indeed the pointwise estimate before integration above is
\(\mathbf E_t E_{{\cal B},z}(H)\le\exp(o(L))H^{\lambda-\delta}\)
for one fixed \(\delta>0\), where \(E_{{\cal B},z}(H)\) is the
unintegrated fourth moment. On this macro range the exact high-part
menu with at most \(\epsilon L/\log L\) primes has size
\(\exp(O(\epsilon L))\). At each actual \({\cal B},H\), use the
same integer dilations at heights \(H/d\) and positive
fourth-moment monotonicity \(E_{{\cal B},z}(H/d)\le
E_{{\cal B},z}(H)\). This bounds the restricted fourth moment by
\(\exp(C\epsilon L)E_{{\cal B},z}(H)\) for a fixed \(C\).
Integrating on the genuine range \(H\ge V^a\) pays the menu if
\(C\epsilon<a\delta/2\). Mixed Hölder on that range, the original
\(X_{\cal B}\), and Jensen give the claimed mean bound. The
argument does not treat a shorter genuine \(H\) as macro.

Use the [six-pair trim, sparse-clock version](polylog-friable-energy-marked-six-pair-gcds.md#4-a-smaller-gcd-trim-in-the-actual-sparse-clock)
with \(q=1\) on the same original finite norm. Except for a
stretched-small normalized mean, each of the six true pair gcds
is at most \(\exp(L^\nu)\) for a fixed \(\nu<1\) above the
trim threshold. In any one slot the number of its nonprivate
primes \(>z\) is then at most \(3L^\nu/(c\log L)\). Thus in
the surviving macro words **each slot** has at least
\(\epsilon L/(2\log L)\) genuinely private primes \(>z\).
This is a consequence of the two payments, not a hypothesis on
the signs or on the independence of the four supports.

For (16) this comparison requires that its eligible menu \(J\)
contain **all allowed primes above \(z\)**, not merely one
prescribed dyadic band. For any common positive word selection
on the macro heights let \(Q_{\cal B}^{\rm macro}\) be its
ordinary strict integral, and \(G_{\cal B}^{\rm macro}\) the
same integral with weight \(\prod_i s_i(w;J)\). For a fixed
uniform \(D\asymp L/\log L\) bounding the actual \(s_i\), we get
\[
 C_a^{-1}{\bf E}_t(Q_{\cal B}^{\rm macro}/X_{\cal B})
               - O(e^{-L^{\nu_1}})
 \ \le\ {\bf E}_t(G_{\cal B}^{\rm macro}/(D^4 X_{\cal B}))
 \ \le\ {\bf E}_t(Q_{\cal B}^{\rm macro}/X_{\cal B})
\]
with fixed \(C_a\) and some \(\nu_1>0\). The lower bound is in
the same actual averaged norm; it does not establish any positive
value of that norm. It shows why diluting private labels alone
cannot remove macro mass on this choice of \(J\).

**The original short-height source is separate.** The singleton
drift from \(1\le H<V^a\) can be bounded by using the true
truncated potential \(D_*+\int_{H<V^a}Q(A_{\cal B}(H))\,d\nu(H)\)
in its denominator, which is no larger than the original
\(X_{\cal B}\). Each positive singleton increase is part of that
potential's true increase. The uniform finite log-jump comparison
with the same floor bounds its hazard sum by a constant times
the telescope of its actual log-jumps. The crude upper
\(Q(A_{\cal B}(H))\le H^3\) gives total \(O(aL)+o(L)\),
without any change of cutoff or clock. One can choose \(a\)
small against a genuine order-\(L\) source lower bound.
This is **not** an estimate of short-height reverse \(G_4\).
No bound on the surviving macro strict mass, or proof of S01,
is supplied by these comparisons.

## 15. A collective weighted prime profile in the four actual slots

**An absolute payment for a collective profile, not a bound
for the low-score, near-top-bank remainder.** This concerns
the literal annealed integer numerator of §13. It needs no
near-critical energy hypothesis, no pair-gcd trim, and no
squarefree restriction. Keep the fixed \(V,\ L=\log V,\ y\ll
L^{3/2}\), time \(t=L^{-b}\), \(b\in[.0669,.0671]\), and
the same actual height and original \(X_B\). Put
\[
 r=\tfrac43,\qquad \sigma=1-\tfrac23(1+rb)+.0001,
 \qquad c_0=1.15,\qquad \rho=.816.
\]
On the allowed actual primes put
\[
 g(p)=\rho\Big(\min\{\log p/c_0,\log L\}
                         -\tfrac23\log p\Big)_+,\qquad
 \psi(n)=\exp\!\Big(\sum_p v_p(n)g(p)\Big).
\]
For every literal four-root word define its collective score
\(U=\sum_{i=1}^4\log\psi(n_i)\). The sum of its genuine weights
\(t^{|\bigcup_i\operatorname{supp}(n_i)|}\) over the source
words at height \(H\) with \(U\ge .0748\log H\) is at most
\[
                      e^{o(L)}H^{.7471}.                   \tag{26}
\]
In particular this holds for the actual strict common-gap
words and for any further positive restrictions. The exponent
is uniform over the displayed time range.

### The arithmetic weight and its positive upper bound

Use the completely multiplicative *auxiliary* function
\(f(n)=t^{\Omega(n)}\psi(n)\). Its Rankin sum satisfies
\[
 \sum_{n\le U_0,\ n\ {\rm allowed}} f(n)^r
                    \le e^{o(L)}U_0^\sigma\quad(1\le U_0\le V).
\]
To check the Euler product, let
\(\mu_0=\rho(1/c_0-2/3)\), so that the three prime ranges
have \(\psi(p)=p^{\mu_0}\), \(L^\rho p^{-2\rho/3}\),
and \(1\), respectively, with endpoints \(L^{c_0},L^{3/2}\).
The sums of the local ratios \(t^r\psi(p)^rp^{-\sigma}\)
on these ranges have logarithmic powers bounded by
\[
 c_0(1-\sigma+r\mu_0)-rb,\quad
 r(\rho-b)+\tfrac32(1-\sigma-2r\rho/3),\quad
 \tfrac32(1-\sigma)-rb .
\]
The second sum uses \(\sigma+2r\rho/3<1\).
The maxima are at most \(.999605,.99985,.99985\);
a fixed multiple in the upper cutoff changes only constants.
The local ratios are uniformly bounded away from one.
Thus the log Euler product is \(o(L)\).

The **original** prime factor of the literal word weight is
\(t^{\mathbf1_{v>0}}\), where \(v=\sum_i v_p(n_i)\), not
\(t^v\). Use the positive valuation expansion of the
[initial-clock bound](polylog-friable-energy-annealed-initial-clock.md#1-positive-expansion-of-shared-and-repeated-valuations):
\[
 t^{\mathbf1_{v>0}}\le
 t^v\left(1+\sum_{\substack{0\le j_i\le v_p(n_i)\\
                            J=\sum_i j_i\ge2}}t^{1-J}\right).
\]
For \(v\ge2\) the term with the full actual vector proves
the inequality. Multiply by the score factors and expand.
For fixed labels \(D_i=\prod_p p^{j_i}\mid n_i\), complete
multiplicativity gives the true \(\ell^r\) norm bound
\(e^{o(L)}f(D_i)(H/D_i)^{\sigma/r}\) in slot \(i\), with
cofactor at actual height \(H/D_i\). For these very same
four slots use discrete Young
\(\ell^{4/3}*\ell^{4/3}\to\ell^2\) and Cauchy on the
true common sum (or on the true signed difference).
This is a bound on the original integer equality, not on
two independent leg events. Dropping a strictness or other
source gate for this positive upper is harmless.

The four height factors give \(H^{3\sigma}\).
For every selected prime the \(t^{1-J}\) label coefficient
cancels the \(t^J\) in the four \(f(D_i)\), leaving \(t\).
The remaining Euler factor is at most
\[
 1+t\sum_{J\ge2}\binom{J+3}{3}
                       \big(\psi(p)p^{-\sigma/r}\big)^J .
\]
In all ranges \(\psi(p)p^{-\sigma/r}\le p^{-.0397}\),
so the sum over \(J\) is bounded by a uniform constant
times its quadratic term. In the middle range
\(2(\sigma/r+2\rho/3)>1\), so the prime sum is dominated
by its lower endpoint. The low and middle correction
exponents coincide at \(c_0\); across the time band they
are at most \(.991415\). The upper range exponent is at
most \(.816875\). Hence this second log Euler product is
also \(o(L)\). Requiring \(U\ge .0748\log H\) removes the
factor \(H^{.0748}\) from the positive weighted bound.
The maximum \(3\sigma-.0748\) is \(.7471\), proving (26).

### The original finite weight and the boundary

On any actual macro range \(V^{a_0}\le H\le V\), with
fixed \(a_0>0\) and \(\lambda>.7471\), (32) gives an
exponentially small original finite Mellin numerator:
integrate it against \(H^{-\lambda}dH/H\). Equivalently
one may first retain any predetermined height window of
§13. In the random old palette the expectation of the
unweighted count of a fixed word is its literal union
weight above. For a normalized positive sector the same
original \(X_B\ge D_*\ge1\) can be used before expectation;
no random normalizer is replaced by its mean. Additional
deterministic polylogarithmic mark factors do not change
this macro payment.

This condition is not a one-slot cutoff as in §14. For
example, a *scalar profile* in which each near-full-height
slot has about nine tenths of its logarithmic height from
primes around \(L^{1.44}\) and the rest near the top can
already exceed the collective cutoff, even with many
private top marks in every slot. This is an illustration
of the profile inequality, not a construction of such
equal-sum words. The positive valuation expansion itself
is the one in the initial-clock note; the new input is
the collective logarithmic reward compatible with its
weighted Young norms. We do not bound the low-score
near-top-bank remainder or prove S01 here.


### An asymmetric log-degree profile for the squarefree strict receiver

This is a second absolute subregion, not a sign comparison of two
degree distributions and not a bound for the low-score remainder.
Now assume squarefree roots and the original strict cross-shore
gate. Keep the actual order \((x,x+h,z,z+h)\), \(h>0\), and the
same \(H,y,t,X_B\). In particular every repeated prime occurs
in exactly one of the two pairs \((1,3),(2,4)\). No upper bound
on the two actual same-shore gcds is required.

For one choice of physical slot and its same-shore mate use
\[
 w=(1,2/3,2/3,2/3),\qquad
 \rho=(1.066,.633,.533,.633),\qquad
 d_i(n)=\sum_{p\mid n}\big(\log L-\tfrac23\log p\big)_+ .
\]
The two vectors can be rotated together to another prescribed slot
while keeping the smaller coefficient on its same-shore mate.
If the actual score \(\sum_i\rho_i d_i(n_i)\ge .075\log H\)
on the macro source, its literal union-weighted count is
\[
                     \ll H^{.7469+o(1)}
                   \quad (b\in[.0669,.0671]).                \tag{26a}
\]
The new \(d_i\) uses all actual primes, not a low-prime band.
At the frozen cutoff it equals
\(\omega(n)\log L-\tfrac23\log n+O(\omega(n))\) on squarefree
\(n\): only primes between \(L^{3/2}\) and its fixed constant
multiple contribute to the error.

Put \(r_i=1/w_i,\ \eta=.0001\) and
\(a_i=1-\tfrac23(1+r_i b)+\eta\).
In slot \(i\) take the positive squarefree function
\(f_i(n)=t^{\omega(n)}e^{\rho_i d_i(n)}\). Rankin gives
\(\|f_i{\bf1}_{n\le U}\|_{r_i}\le U^{w_i a_i}e^{o(L)}\)
uniformly for the frozen stock. Indeed on primes at most
\(L^{3/2}\) the exponent of \(p\) in the base Euler
prime sum is \(a_i+2r_i\rho_i/3<1\)
(the maximum is \(.9995\)). The upper endpoint therefore
gives the log-power \(1-1.5\eta\); primes above it to the fixed
cutoff multiple have the same bound with the reward set to zero.

Before enlarging any strict gate, the weight \(t^{|\cup S_i|}\)
is \(t^{\sum_i\omega(n_i)}\) times \(t^{-1}\) for each repeat.
Overcover by the positive product of
\(1+t^{-1}\sum_{(i,j)\in\{(1,3),(2,4)\}}
{\bf1}_{p\mid n_i,n_j}\) over the primes. Each nonempty
selection assigns that prime to one actual same-shore pair.
For each resulting divisor vector, divide each marked slot by
its own true divisor \(D_i\), at height \(H/D_i\).
On actual squarefree roots the slot weight splits exactly;
only then enlarge the quotient stocks. Young on the two true
sum convolutions \((1,4)\) and \((2,3)\) gives exponents \(3/2\)
and \(3\), which are dual. The product of the four slot norms
costs \(H^{1-8b/3+3\eta}e^{o(L)}\) before the marked factors.

The two slot weights at each marked prime cancel one factor of
\(t\) against \(t^{-1}\), leaving \(t\) in its genuine pair
correction. At \(c=\log p/\log L\le1.5\) the corresponding
prime-sum exponent for \((i,j)\) is
\[
 E_{ij}(c)=c(1-w_i a_i-w_j a_j)-b+
                           (\rho_i+\rho_j)(1-2c/3).
\]
On \([1-.0001,1.5]\) the maxima are at most \(.999698\) and
\(.999809\), respectively; above \(1.5\) the fixed multiplicative
margin in \(y\) changes only constants. For \(p<L^{1-.0001}\)
bound the log of each local factor by \(O(\log L)\), rather than
summing the possibly large local factors. There are at most
\(L^{1-.0001}\) such primes, so the total log correction is still
\(o(L)\). Removing the real score subtracts \(.075\) from the
absolute exponent, proving (26a). Any further positive input
mask remains admissible. Integration uses the original
\(H^{-\lambda}dH/H\), and the same \(X_B\ge1\), so this pays a
fixed-power macro sector for fixed \(\lambda>.7469\).

For an exact finite distinction, take \(L=22,\ y=151\) (an
allowed fixed cutoff multiple), \(H=1133927\), and the roots
\((588997,902983,819941,1133927)\). They are squarefree and
pairwise coprime, with \(h=313986,\ k=230944\), and no prime
below \(L^{1.30}\). Their new normalized score is \(.075514\);
the preceding uniform score is \(.072924\), insufficient even
at \(b=.0671\) with its base exponent \(1-8b/3\), and a
single-slot reward of at most \(1.067d_i\) gives only \(.050560\).
This is an actual arithmetic instance of the difference
between the score tests, not an asymptotic density assertion.
The proof does not force a general word into this subregion.

### From high total score to one heavy book in a true difference row

There is a relative payment for a larger sector on the same clock
band, without an upper envelope for \(Q_B(H)\). Keep the actual
squarefree source, the original strict cross-shore gate and the
original positive difference \(h\). Write \(D(n)\) for the
log-degree deficit \(d_i(n)\) above (the function of \(n\) is the
same in all slots). Call a real book \((u,u+h)\) heavy of the
first type if
\[
 .7995D(u)+.633D(u+h)\ge .0375\log H,
 \qquad .7995=(1.066+.533)/2 ,
\]
and heavy of the second type if the two coefficients are
interchanged. Let \(Y_B(H)\) count strict cross-coprime words
with at least one such book. Use the positive horizontal
orientation for the pair of books; other orders cost only a
constant. Let \(Z_B(H)\) count actual strict words in the
union of the four rotations in (26a), so that
\({\bf E}_t Z_B(H)\ll H^{.7469+o(1)}\).

Fix the actual \(B,H\). Fairly color the primes in \(B\) once,
requiring the actual lowers red and actual uppers blue. Each
original strict word survives with probability exactly
\(2^{-\omega(n_1n_2n_3n_4)}\) since its shores are coprime;
this probability is uniformly \(V^{-o(1)}\) or larger by
\(n_1n_2n_3n_4\le V^4\). No separate coloring on each book
is used. At a fixed true \(h>0\), let \(m_h\) be the number
of surviving heavy books of one fixed type and \(r(h)\)
the ordinary uncolored book count. Two distinct such
colored books make an original strict cross-coprime word.
For the first type average the two score rotations that
favor a lower slot: their average is the sum of the two
first-type book scores, at least \(.075\log H\).
For the second type favor the upper slots instead. Thus
at least one rotation lies in \(Z_B(H)\); this does not
swap the physical gap and horizontal difference.
Summing \(m_h(m_h-1)\) costs at most \(2Z_B(H)\),
and the excluded identical books cost
\(\sum_{h>0}m_h\le N^2\). The incident colored words
are bounded by \(\sum_{h>0} r(h)m_h\). By Cauchy and (1),
then by recovering the original \(Y_B\) from its fair-color
expectation and summing the two types, we obtain
\[
 Y_B(H)\ll V^{o(1)}
       [(Q_B(H)+N^2)(Z_B(H)+N^2)]^{1/2}.
\]

For a fixed macro window \([V^a,V]\), \(0<a<1\), first
apply Cauchy in the *original* height measure
\(d\nu(H)=H^{-\lambda}dH/H\) for each actual \(B\), dividing
both factors by its same finite \(X_B\). The first integrated
factor is \(O(1)\) pathwise because \(X_B\) contains the
full ordinary strict integral; \(N^2\le H^{2/3+o(1)}\)
pays the macro diagonal. Only then take the palette
expectation, apply Jensen, and bound the second integrated
factor using \(X_B\ge1\) and (26a). For fixed
\(\lambda>.7469\) this proves
\[
 {\bf E}_t\left[\frac{\int_{V^a}^{V}Y_B(H)\,d\nu(H)}{X_B}\right]
       \ll V^{-a(\lambda-.7469)/2+o(1)} .                    \tag{26b}
\]
The error is uniform on the stated \(b\)-band, so its
logarithmic clock factors are harmless. The terminal
height is not removed, and the estimate is relative,
not a new unconditional pointwise exponent for \(Y_B(H)\).

For a finite distinction take \(L=22\), \(y=293\), \(H=2^{21}\).
The ordered roots are \(2069467,2083943,2077267,2091743\),
with respective prime supports \((31,241,277)\), \((61,127,269)\),
\((101,131,157)\), \((107,113,173)\). They are squarefree and
pairwise coprime, with \(h=14476\) and \(k=7800\). All four
old rotated scores divided by \(\log H\) are below \(.075\)
(the maximum is \(.074477\) to six decimal places), but the
first-type score of the first book is \(.059275\). This only
distinguishes the predicates; it proves no asymptotic coverage.
The main S01 estimate remains open.

### The four other physical half-books

The two tests in (26b) now refer to the two actual endpoints
of the specified half-book. The same relative bound pays
incidence to a heavy **sum book**: for a word
\((x,x+h,z,z+h)\) use \((x,z+h),(z,x+h)\) of actual sum
\(S=x+z+h\). Fairly color the original shores as above.
In the colored \(S\)-row, two different same-type heavy
sum books have red entries \(u<v\) and blue entries
\(S-u,S-v\). Put \(d=S-u-v\). If \(d>0\), they form
the actual strict word \((u,S-v,v,S-u)\); if \(d<0\),
they form \((S-v,u,S-u,v)\). Its positive gap is \(|d|\)
and its transverse gap is \(v-u>0\). In the second case
red and blue swap physical shores. The case \(d=0\)
would give both colors to each of \(u,v\), impossible
for distinct positive roots (only \(1\) has empty support).
Favor the original red shore for the first score type and
the original blue shore for the second; averaging the two
rotations on that shore gives the sum of the two book
scores, so these words are in \(Z_B\). The new word recovers
its real \(S\) and the two original books up to a choice
of shore. The original incidence count after coloring is
bounded by \(\sum_S r_{A+A}(S)m_S\) per type; equal books
cost only \(N^2\). Its first squared norm is bounded by
the same full \(E(A)=Q_B+2N^2-N\). Recovery of the original
incidence from its fair-color expectation, height Cauchy
and then palette Jensen give exactly the relative bound
in (26b).

For the two genuine **transverse books** \((x,z),(x+h,z+h)\),
there is no claim that swapping \(h\) and \(k=z-x\) preserves
the original coprimality. Instead the original incidence
is at most \(\sum_{k>0}r(k)m_k\) per type, with \(m_k\)
counting all heavy books of true gap \(k\) in the same stock.
Split \(m_k\) by the actual internal gcd \(g\mid k\); divisor
Cauchy costs \(V^{o(1)}\). Now fix \(g\) and divide the two
endpoints of each book by \(g\). The quotient books are
primitive in the same frozen palette at the true height
\(H/g\) and gap \(k/g\). This positive norm comparison is
not an injection sending a particular original strict
word to an auxiliary word.

Write \(\delta_\lambda=\lambda-.7469>0\),
\(\varepsilon=\delta_\lambda/10\), and \(G=V^{a\varepsilon}\).
For \(g\le G\), squarefree division subtracts \(D(g)\)
from each endpoint score. Uniformly,
\(D(g)\le(\log g)/.99+o(L)\): the primes up to \(L^{.99}\)
together give \(O(L^{.99}\log L)=o(L)\), and each remaining
prime costs at most \(\log p/.99\). The total loss on two
same-type books is \(2(1.4325)D(g)<(\delta_\lambda/2)\log H\)
for large \(V\). Each primitive book survives a single fair
coloring of the quotient row with probability \(V^{-o(1)}\)
or larger. Jensen on the squared number of surviving books
bounds the uncolored square after a \(V^{o(1)}\) loss; it does
not require every pair of quotient books to be jointly
colorable. Distinct surviving books are genuine strict words
with some rotation of score at least
\((.075-\delta_\lambda/2)\log(H/g)\); identical books cost
only \(N(H/g)^2\). Re-running the score removal in (26a)
at this lowered threshold gives exponent
\(.7469+\delta_\lambda/2\), with the same Euler ledger.

First take the original height Cauchy with the same \(X_B\).
In its second squared norm change \(H\) to \(U=H/g\) on
the actual finite window, at cost \(g^{-\lambda}\).
For small \(g\), \(U\ge V^{a(1-\varepsilon)}\). The
positive enlargement to all frozen smooth \(g\) has
\(\sum_g g^{-\lambda}=V^{o(1)}\); the inclusion \(g\in B\)
need not be conditioned on in the score expectation.
For \(g>G\), drop the heavy test and bound the shortened
square of book counts by the ordinary \(Q_B(U)+N(U)^2\)
up to constants. After the true change of variable extend
only positively to \([1,V]\), using the diagonal floor from
§3 so its normalized integral is \(O(1)\) pathwise.
For any fixed \(1/3<\sigma<\lambda\), the smooth tail is
\(\sum_{g>G}g^{-\lambda}\le G^{-(\lambda-\sigma)}V^{o(1)}\).
Both Euler estimates follow by Rankin at the indicated
fixed exponent above \(1/3\). Finally palette Jensen yields
the relative bound \(V^{-c+o(1)}\) for transverse-book
incidence with
\[
 c=\tfrac12\min\{a(1-\varepsilon)\delta_\lambda/2,\,
                       a\varepsilon(\lambda-\sigma)\}>0.     \tag{26c}
\]
Thus on the stated clock band all six actual half-books
may be required to be light. No pointwise \(Q_B\) gate or
asymptotic claim about the frequency of these filters is used.

For two finite distinctions use \(L=22,\ y=293,\ H=2^{21}\).
The squarefree roots \(2075687,2075789,2091641,2091743\)
have \(h=102,\ k=15954\), are pairwise coprime, and have
maximal old word, original gap-book and sum-book scores
\(.0678621,.0337972,.0565964\), normalized by \(\log H\).
For the transverse distinction the roots
\(2077717,2080909,2090359,2093551\) have \(h=3192,\ k=12642\)
and true transverse gcds \(43,1\); their four prime supports
are \((43,211,229),(89,103,227),(43,173,281),(97,113,191)\).
They satisfy the original strict gate. The respective maximal
old word, original gap-book, sum-book and transverse-book
scores are \(.0702413,.0363950,.0363950,.0574311\).
These examples only distinguish the actual predicates.
The all-light contribution remains open.

## 16. A genuinely long alias with a low-prime quotient

**A positive term of the average-modulus upper bound, not a
bound for general long aliases or the original source.**
Keep the clock band, true height \(V^{a_0}\le H\le V\), and
fixed bank of §15. In the squarefree, small-pair-gcd source
complement, use only words with all actual roots at least
\(H^{.999}\). If they fail the score threshold of §15, the
sum of their endpoint log parts below \(L^{1.15}\) is
\(<.452\log H\): on these primes the score per unit of
logarithmic mass is \(.816(1/1.15-2/3)\). Consequently the
actual completed root has a prime divisor product of size
at least \(H^{.547}\) from the bank above \(L^{1.15}\).
The genuine pair-gcd cut \(H^{.00003}\) allows removal of
all three other root supports without losing the ability to
select a true, private divisor \(q\in[H^{.54},yH^{.54}]\).
Selection is made from the actual completed root, not from
an independent stock. For a positive upper bound permit the
whole preassigned smooth menu \(\mathcal Q\) in this range,
of size \(H^{.18+o(1)}\), only after that selection is valid.

Here is the norm ledger for this application. Put
\(f(n)=t^{\omega(n)}\) on the actual full-bank squarefree
macro roots through \(H\) and zero elsewhere, and let \(F\)
be its true additive Fourier polynomial. Write
\(\alpha=(1-2b)/3\), \(s_0=.999(2b/3)\).
The source's literal union weight is bounded by the product
weight times \(H^{.00002+o(1)}\) on its stated true gcd cut
(\(6b\cdot.00003<.00002\)). In the selected completion, the
fourth root's own \(f\)-weight is at most \(H^{-s_0+o(1)}\).
After these two bounds, drop the fourth-root selection and
the other source gates only as a **positive** enlargement
to three completely smooth roots satisfying the actual
congruence modulo their true \(q\). The original equality,
including its same-gap condition, justified that inclusion;
this step is not an equality of signed sums with the
selection still inside. Discrete orthogonality gives the
ternary sum with \(F(a/q)^2\overline{F(a/q)}\).
Cauchy bounds its absolute value by \(B_2^{1/2}B_4^{1/2}\),
where
\[
             B_\ell=\sum_{q\in\mathcal Q}\frac1q
                            \sum_{a\bmod q}|F(a/q)|^\ell .
\]
The genuine nonzero pair differences in \(B_2\) recover
\(q\) only on their \(H^{o(1)}\) divisor lists; the zero
difference contributes \(|\mathcal Q|\sum_n f(n)^2\).
Thus \(B_2\ll H^{2\alpha+o(1)}\), since the zero term is
at most \(H^{.18+(1-4b)/3+o(1)}\). In \(B_4\) the alias is
the *physical*, signed defect of the four auxiliary roots,
\[
                 \Delta=n_1+n_2-n_3-n_4=qj .
\]
It is not a replacement for the original same gap. These
four auxiliary factors have the product weight from the
displayed Fourier norm; the stronger literal union
weight may bound them positively.

### Use the actual low-prime part of the quotient

In the indicated part of \(B_4\), require \(\Delta\ne0\) and
require the \(L^{1.005}\)-smooth part of the real \(|j|\) to
be at least \(H^{.458}\). From that part choose an actual
divisor \(d\) in \([H^{.458},L^{1.005}H^{.458}]\), and put
\(j_0=j/d\) with its real sign. The bounds \(|\Delta|\le2H\)
and \(q\ge H^{.54}\) give \(0<|j_0|\le2H^{.002}\), and
\(|\Delta|\ge H^{.998}\). These are **long** physical aliases,
not aliases in a shrinking interval about zero. The true
\(q,d,j_0\) menus have total exponent at most
\[
                .18+.006\cdot .458+.002=.184748.
\]
For \(d\) use Rankin at \(.006\), whose log Euler product
is \(O(L^{1.005(1-.006)})=o(L)\). A greedy prefix is just
a choice of one positive divisor of the genuine \(j\);
enumerating all such triples is a positive overcount.
After the choice of these labels the signed integer
\(\Delta=q d j_0\ne0\) is determined.

For a fixed signed \(\Delta\), the same true valuation
expansion as §15 with \(\psi=1\) bounds the literal union
weight of the shifted four-root count by \(H^{3\sigma+o(1)}\).
Indeed after fixing the genuine divisibility labels, take
the \(\ell^2\) pairing of the two \(\ell^{4/3}*\ell^{4/3}\)
convolutions with **one actual integer translation by
\(\Delta\)**. Translation preserves that norm. The Rankin
and repeat Euler powers are at most \(.99985\) and \(.816875\)
as in the uncharged prime range of §15. This auxiliary
bound needs no pair-gcd trim, squarefreeness, or individual
long-root cutoff. It is not a progression estimate.

The indicated part of \(B_4\) is therefore at most
\(H^{1.006648+o(1)}\) uniformly in the time dyad. Taking
its positive Cauchy contribution with \(B_2\), then applying
the actual completion weight and the **source** gcd debit
above, gives exponent at most
\[
         \alpha+\tfrac12(1.006648)-s_0+.00002
                          \le .747522\ldots < .748 .
\]
This pays this term of the sufficient macro receiver under
the original finite measure and the unchanged \(X_B\),
using its lower bound \(D_*\ge1\) for the absolute annealed
upper. It is not a decomposition assigning a positive
portion of the original source to particular aliases.
The quotient condition is not forced, and general long
aliases with a larger residual \(j_0\) are not paid. This
condition also does not require a high perfect power in
\(j\), and is different from §7's two tagged genuine old
legs with a common quotient. S01 remains unproved.

## 17. An asymmetric occupancy payment retaining the actual cofactor

**An unconditional sector at the original height, not a cover of all
three thick residue classes.** Keep the macro height, clock range,
squarefree source, and pair-gcd cutoff \(H^\zeta\), \(\zeta=.00003\),
of §16. Here the positive equal-sum equality is kept as an integer
equality: write
\[
 n_1+n_2=n_3+n_4,\qquad n_4=qj,\qquad
 H^{.54}\le q\le y H^{.54}.
\]
The selected \(q\) is a genuine private divisor of the completed
root. For this section \(j\) is the **actual smooth cofactor**,
not the possibly rough alias quotient of §16. In particular
\(H^{.999}/q\le j\le H/q\), and \(f(n_4)=f(q)f(j)\) in the
squarefree product upper with \(f(n)=t^{\omega(n)}\).
As before the literal union weight costs at most
\(H^{.00002+o(1)}\) relative to this product on the source.

For the three other slots first dyadize their actual positive
\(f\)-weights, before considering any \(q\)-residue. For each
modulus and slot their actual residue classes are then separated
by the dyadic bins of their cardinality (equivalently of mass
within the fixed root-weight dyad). Write \(H^{\rho_i+o(1)}\)
and \(H^{w_i+o(1)}\) for the cardinality and total \(f\)-mass
of a class in the chosen bins. Put \(\rho_{\max}=\max_i\rho_i\)
and \(w_{\min}=\min_i w_i\). The first moment of each
actual root-weight substock is at most \(H^{\alpha+o(1)}\),
where \(\alpha=(1-2b)/3\). At most \(H^{2\alpha-w_{(3)}-w_{(2)}+o(1)}\)
class triples in the three bins satisfy \(c_1+c_2=c_3\bmod q\):
choose the two labels with the largest mass exponents and determine
the third. This uses no joint uniformity or independence.
All the dyad choices together cost \(H^{o(1)}\).

For each such residue triple, write \(n_i=c_i+q u_i\) with
the true representative \(0\le c_i<q\). The equation is
\(j=u_1+u_2-u_3+(c_1+c_2-c_3)/q\), including the actual
integer carry. Group two of the \(u\)-legs into a signed
convolution \(G\), including a class of exponent \(\rho_{\max}\).
Group the remaining leg \(k\) and the true \(j\)-sequence into
the other signed convolution \(B\). Signs reflect a sequence,
and the carry is a translation; no cross-coprime shore is exchanged.
Apply Cauchy on the *same* integer sum.
If \(i,\ell\) are the legs of \(G\), Young gives
\[
 \|G\|_2^2\ll H^{2w_i+2w_\ell-\rho_{\max}+o(1)}
\]
by using the largest class in \(\ell^2\). Write
\(s_0=.999(2b/3)\) and \(s_q=.54(2b/3)\).
Since \(j\) has the above real lower bound, each of its weights
is at most \(H^{-s_0+s_q+o(1)}\).
For the square of \(B\), the actual index difference \(d\) on the
remaining leg pairs with the **same** difference up to sign on
the true smooth \(j\)-stock. Use the [uniform smooth nonzero
difference bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
with a fixed exponent \(0<\epsilon_2<1/3\), valid at
\(H/q=H^{.46+o(1)}\) with the frozen cutoff (change its fixed
cutoff constant if necessary). This gives
\[
 \|B\|_2^2\ll
 H^{2w_k-2(s_0-s_q)+\tau_k+o(1)},\qquad
 \tau_k=\max\{.46(1/3-\epsilon_2),\ .46/3-\rho_k\}.
\]
The first exponent inside the maximum bounds the nonzero-difference
mass by the true shorter pair cap times the square of the remaining
class mass. The second is the actual zero difference, which uses
the squared \(\ell^2\) mass of that class and the shorter cardinality.
No smallness of the zero difference is presumed.

The external \(f(q)\le H^{-s_q+o(1)}\) cancels \(s_q\) once.
After the genuine \(H^{.18+o(1)}\) modulus menu, the resulting
source exponent, with the terms above, is at most
\[
 .18+2\alpha-s_0+w_{\min}
       -\tfrac12(\rho_{\max}-\tau_k)+.00002+o(1).             \tag{27}
\]
In particular define
\[
 w_*(b)=.748-.18-2\alpha+s_0-.00002 .
\]
Without the last saving in (27), the thin-class calculation only
pays \(w_{\min}<w_*(b)\) with fixed slack (the smallest \(w_*\)
in this time band is \( .035068733\ldots\)). If
\(\rho_{\max}\ge .46/3-.23\epsilon_2\) and
\(\rho_k\ge .46\epsilon_2\), (27) also pays
\(w_{\min}\le w_*(b)+.10\epsilon_2\). This gain uses the full
short smooth cofactor in the integer norm; the earlier
[fixed occupancy moments and cubic-residue menus](polylog-friable-energy-cubic-residue-fibres.md)
do not use that cofactor in this norm.

### A larger allowance from a genuine descending private prefix

In the low-score support of §16 one may choose \(q\) by taking
the eligible actual private primes of \(n_4\) in **decreasing**
order and stopping when their product first reaches \(H^{.54}\).
The menu and all scales above still apply. Suppose this **actual**
prefix satisfies \(P^-(q)\le L^c\), for fixed \(1<c<3/2\).
Every private factor above \(L^c\) of the completed root was
then used by \(q\). Consequently the actual part \(g\) of \(j\)
above \(L^c\) divides \(\prod_{i=1}^3\gcd(n_4,n_i)\) and is
at most \(H^{3\zeta}\). There are at most \(H^{\zeta+o(1)}\)
actual smooth choices for \(g\). For each fixed \(g\), keep
\(j=gu\) with \(u\) completely \(L^c\)-smooth through \(H/(qg)\).
The shorter true cardinality is at most
\(H^{.46(1-1/c)+o(1)}\) by Rankin. Apply Young to \(B\) with
this true fixed-\(g\) \(j\)-stock in \(\ell^2\), and sum the
separate estimates over the genuine \(g\) menu. This bounds both
zero and nonzero differences; the weight and the physical
lower endpoint are those of \(j=gu\), not of \(u\).
It gives (27) with \(\tau_k\) replaced by \(.46(1-1/c)\) and
an additive \(\zeta\) in the exponent.

For example \(c=1.45\) gives the shorter exponent
\(.1427586206\ldots\). With \(\rho_{\max}\ge .151\), the
net gain is at least \(.0040906896\ldots\) after the \(g\) menu.
Thus this actual asymmetric sector pays
\(w_{\min}\le w_*(b)+.0040\) with fixed positive slack.
The bounds integrate against the original finite
\(H^{-\lambda}dH/H\) for \(\lambda=.748\) on macro heights,
and use the same \(X_B\ge D_*\) for the positive normalized
numerator. No clock, stock, or denominator is changed.
Neither the asymmetric occupancy profile nor the shorter cutoff
for the actual cofactor is forced in general. In particular the
balanced high-occupancy, top-cofactor sector and S01 remain open.

## 18. A circular prime cover of one actual completion

**A genuine small-projection sector, not a bound for the remaining
weighted fourth moment.** Use the macro squarefree source and the
clock and gcd parameters of §16. Keep the integer equation
\[
 n_1+n_2=n_3+n_4 .
\]
Fix the **actual** completed root \(n_4\), and fix the divisor \(g_0\)
which is the product of its primes shared with at least one of the
three other roots. This gives divisor-many groups per \(n_4\).
Inside a group take \(M\) to be the product of the private primes of
\(n_4\) in a specified eligible prime bank, and put
\(\gamma=\log_H M\). These choices, including the prime order below,
are common to the whole group, not changed with the projected word.
Allow a bank consisting of all primes: in that case
\(M=n_4/g_0\ge H^{.99891}\) on the macro source, since
\(g_0\mid\prod_{i=1}^3\gcd(n_i,n_4)\).
For a restricted high bank a lower bound on \(\gamma\) is an
additional hypothesis on the actual completion.

Put the intervals of lengths \(\log p\) for \(p\mid M\), in a fixed
order, on a circle of circumference \(\log M\). If \(\gamma>.54\),
choose an arc of length \(.54\log H\) with uniformly distributed
start, and let \(q\) be the product of primes whose intervals it
meets in positive length. Apart from zero-measure endpoints,
\[
 H^{.54}\le q\le y^2 H^{.54},\qquad q\mid M.
\]
There are at most \(2\omega(M)\) states for the endpoints moving
past interval boundaries; use their **actual arc probabilities**.
Every prime is included with probability at least \(.54/\gamma\),
as is seen by asking whether any fixed interior point of its
interval belongs to the arc. The selected \(q\) is a true private
divisor and \(n_4/q\) remains its true smooth cofactor.

Let \(P\) be the probability law of words in the above fixed group
proportional to their literal weights \(t^{|\cup_i\operatorname{supp}(n_i)|}\).
For each \(p\mid M\) let \(X_p\) be the three actual residues of
\(n_1,n_2,n_3\bmod p\). Denote by \(X_q\) their projection in
modulus \(q\); this is equivalent by CRT to the coordinates
\(X_p\) with \(p\mid q\). In particular its residue triples satisfy
the true \(c_1+c_2=c_3\bmod q\). Define the dimensionless mean
\[
 \sigma=\mathbb E_{\rm arc}\big[\operatorname{Ent}_{P}(X_q)\big]/\log H .
\]
One can upper bound it by
\(\mathbb E_{\rm arc}\log_H|\operatorname{supp}_P X_q|\).
In a fixed order of the prime indices, use the entropy chain rule
inside each \(q\). A conditional entropy given the preceding
indices inside \(q\) is at least the entropy given **all** preceding
indices. Averaging and using the inclusion probabilities yields
\(\operatorname{Ent}_{P}(X_M)\le(\gamma/.54)\sigma\log H\).
This is a fractional cover of the same actual projection vector;
no prime digits are assumed independent.

Given all residues modulo \(M\), the actual \(n_4\) is still fixed.
Only \(n_1,n_2\) need to be lifted, in their genuine unit progressions
modulo \(M\), with at most \(1+H/M\) indices apiece.
The [arbitrary progression shortage bound](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
gives at most \(H^{2(1-\gamma)/3+o(1)}\) choices of their
actual smooth lifts. The third root is determined by the original
integer equation. This bounds the entropy within each full
projection fibre, including the real carry.

For a fixed \(n_4,g_0\) group divide its word weights by \(f(n_4)\);
this changes no probabilities. With \(Z\) the resulting mass,
the entropy identity \(\log Z=\operatorname{Ent}_P(\mathrm{word})
+\mathbb E_P\log(\mathrm{weight}/f(n_4))\) applies.
The last term is at most \((-3s_0+.00002+o(1))\log H\):
all three old roots are macro and the actual gcd cut gives the
literal union debit of §16. Summing the true \(n_4\)-weights
and their divisor-many \(g_0\)'s therefore bounds the indicated
source sectors with exponent at most
\[
 \alpha-3s_0+.00002+
       \sup_{\rm groups}
       \left\{\frac23(1-\gamma)+\frac{\gamma}{.54}\sigma\right\}
       +o(1).                                                \tag{28}
\]
For example the two assumptions \(\gamma\ge.995\) and
\(\sigma\le.318\) give \(.74436492\ldots\) as an upper
exponent before \(o(1)\), uniformly on the actual time band.
Even \(\gamma\ge.95\) gives \(.74786492\ldots\) under the same
entropy bound. Both pay under the original finite
\(H^{-.748}dH/H\) with the unchanged \(X_B\ge D_*\).
All conditionally weighted word laws used here were formed
before averaging over the old palette. This is not an inference
from an entropy of the independent one-root stock, a single
favorable \(q\), or separately reselected sources for each \(q\).
The needed small projection entropy is not forced by the
preceding results; this does not prove S01.

## 19. A top-prime dictionary determined by earlier actual roots

**An absolute payment for a prime-support condition, not for the
general high-projection sector.** Retain the frozen \(L=\log V\),
\(y\ll L^{3/2}\), \(V^{a_0}\le H\le V\), \(t=L^{-b}\),
\(b\in[.0669,.0671]\), and the macro, squarefree, small-pair-gcd
source of §16. In particular every true root is in
\([H^{.999},H]\) and every pair gcd is at most \(H^{.00003}\).
The word still has its original integer equation and its original
literal \(t^{|\cup_i\operatorname{supp}(n_i)|}\) weight.

Expose three specified slots in any fixed order. At step \(i\) let
\(\mathcal B_i\) be a set of primes in
\([cL^{3/2},CL^{3/2}]\cap[2,y]\), where \(0<c<C\) are fixed.
The bank can depend on all the earlier **actual** exposed roots and
on the fixed clock and height, but not on the current or any later
root. Uniformly over histories assume
\(|\mathcal B_i|\ll L^{3/2-\sigma_i}\), with fixed
\(0\le\sigma_i<3/2\); an uncharged slot has \(\sigma_i=w_i=0\).
Require for each charged slot
\[
 \log\!\prod_{\substack{p\mid n_i\\p\in\mathcal B_i}}p
          \ \ge w_i\log H,\qquad 0\le w_i\le1 .
\]
Indices here refer to the exposure order, not the signs in the
original equation. The absolute annealed source mass on this
sector is at most
\[
 H^{\,3\alpha-s_0+.00002-\frac23\sum_{i=1}^3\sigma_iw_i
                  +\epsilon'+o(1)},\qquad
 \alpha=(1-2b)/3,\quad s_0=.999(2b/3),                         \tag{29}
\]
for any fixed \(\epsilon'>0\). As throughout this positive
source bound, the parameter \(o(1)\) is uniform over macro heights
and the given time band.

To see the bound, use the §16 literal-weight debit first.
At a fixed preceding history apply squarefree Rankin to the
current old root with the extra factor
\(\prod_{p\mid n_i,\,p\in\mathcal B_i}p^{\mu_i}\).
For charged slots take \(a=\alpha+\epsilon\) and
\(\mu_i=2\sigma_i/3-\epsilon\ge0\), with \(\epsilon>0\) sufficiently
small; for uncharged slots set \(\mu_i=0\).
The current-slot \(f=t^\omega\) mass is bounded by
\[
 H^{a-\mu_i w_i}
 \prod_{p\le y}\bigl(1+t p^{-a+\mu_i1_{p\in\mathcal B_i}}\bigr).
\]
The unmodified portion of the Euler log is
\(O(L^{1-3\epsilon/2})\), using
\(a=(1-2b)/3+\epsilon\); the bank portion is
\(O(L^{3/2-\sigma_i-b-\frac32(a-\mu_i)})
=O(L^{1-3\epsilon})\) in a charged slot, by the actual cardinality
and the comparability of its primes to \(L^{3/2}\).
This is a uniform \(H^{o(1)}\) bound on each Euler factor product.

Only then sum from the last exposed slot back to the first,
using each uniform conditional upper bound on its own history.
The unexposed fourth root is recovered uniquely, if it exists,
using its coefficient \(+1\) or \(-1\) in the true original
equation. Its own \(f\)-weight is at most \(H^{-s_0+o(1)}\).
This retains the same physical equal sum for all source words
and only enlarges positively when dropping the other selection
gates. It requires neither independent roots nor an enumeration
of the set of possible banks. A bank selected after seeing the
current root would not justify this summation. The three
Rankin margins contribute at most \(6\epsilon\), which can be
taken below \(\epsilon'\). This proves (29).

For one application, from an earlier genuine root \(z\) form the
bank of top primes within real distance \(L^{.35}\) of any
actual top prime factor of \(z\). There are \(O(L/\log L)\)
such factors of \(z\) and \(O(L^{.35})\) candidate integers
per neighbourhood, so the bank has size
\(O(L^{1.35}/\log L)\). No common prime divisor of the two
roots is needed. A later exposed root having at least
\(.8\log H\) of its logarithmic height in this bank gives
\(\sigma_i=.15,\ w_i=.8\) in (29), hence exponent at most
\(.7416646+\epsilon'+o(1)\), uniformly at the worst \(b=.0669\).
This is paid under the same finite \(H^{-.748}dH/H\)
with the original \(X_B\ge D_*\), not a comparison to a new
normalizing expectation. The at most 24 slot orders cost only an absolute
factor; more than one dependence on earlier roots is also
allowed by the same conditional summation.

For a finite example take \(L=60,\ y=464,\ H=59835467\) and
the true strict word
\[
 59299813+59835467=59536201+59599079.
\]
The four prime triples, in this displayed order, are
\((307,419,461),(311,421,457),(359,383,433),(349,389,439)\).
They are pairwise disjoint, all four roots lie in
\([H^{.999},H]\), and \(H\ge V^{.29}\).
After exposing \(59835467\), the entire top support of
\(59299813\) lies in its \(60^{.35}\) neighbour bank,
with logarithmic fraction \(>.9994\); the §15 score is
\(<.0635\log H\). This just checks that close supports of
distinct primes are compatible with the actual gates even
on the low-score side. It is not an asymptotic coverage
claim. Unlike the preset bank tail, the dictionary here is
indexed by earlier true roots, and unlike the §15 reward
it need not privilege smaller primes. No prime-neighbour concentration is known to be forced
on the general survivor, and S01 remains open.

## 20. Two real divisor families in a single physical fibre

**Uniform same-stock stretched improvement, not a fixed-power estimate
for S01.** Take any fixed palette \(\mathcal P\) of primes at most
\(y\), with \(2\le y\ll L^{3/2}\), \(L=\log V\), and
\(V^{a_0}\le H\le V\).
Use its squarefree stock and put
\[
 N_f(U)=\sum_{\substack{n\le U,\ n\ {\rm squarefree}\\
                         \operatorname{supp}(n)\subseteq\mathcal P}}
                   t^{\omega(n)},\qquad
 \ell_y=\frac{\log(1/t)}{\log y},\qquad
 J=H/q,\quad\lambda=\log_H J .
\]
Here \(t=1\) or \(t=L^{-b}\) on the fixed time band. Fix a modulus
\(1\le q\le H^{1-\delta_0}\) with fixed \(\delta_0>0\), actual unit
classes of \(x,z\) modulo \(q\), and one physical equation
\(x\pm z=S\) with \(S\) fixed. Both roots have height in
\([H^{.999},H]\). Restrict to \(\gcd(x,z)\le H^\zeta\), where
\(\zeta=.00003\) (or \(\zeta=0\) for the strictly coprime pair).
Set \(s=.999-\zeta\) and
\(\mathsf h(u)=-u\log u-(1-u)\log(1-u)\). Their actual pair mass
with weight \(f(x)f(z)\), \(f(n)=t^{\omega(n)}\), is at most
\[
 N_f(J)(J/H^{1.998})^{\ell_y}
 \exp\left\{-\big[2s\mathsf h(\lambda/(2s))-\lambda\log 2\big]
                    \frac{\log H}{\log y}
                    +o(L/\log L)\right\}.                   \tag{30}
\]
The error is uniform over the palette, classes and fixed signed
equation. In particular it does not depend on prime density in
the palette. With \(\log y\sim(3/2)\log L,\ \zeta=.00003\), the
two explicit savings in units of \(\log H/\log L\) at
\(\lambda=.46\) and \(\lambda=1\) are \(.5061108\ldots\) and
\(.4611454\ldots\). The theorem can be applied to far-support
pairs: there is no near-support hypothesis.

Here is the joint count. For one real pair delete its **actual**
common divisor from both squarefree roots. Each remaining
product has log height \(r_i\log H\) for \(s\le r_i\le1\), with
disjoint true prime supports. On each support take independently
selected primes with probability \(\theta_i\) chosen so the
logarithmic mean of the selected product is
\(\frac12\log J+C\sqrt{L\log L}\), where \(C\) is a sufficiently
large fixed constant. These probabilities concern subsets of
a fixed pair, not random old roots. We have
\(\theta_i=\lambda/(2r_i)+o(1)\), bounded away from zero and
one. The log variance is at most \(\log y\log H=O(L\log L)\)
and the selected count variance is \(O(k_i)\), with \(k_i\)
the number of available primes. By Chebyshev, a fixed positive
mass gives real divisors
\[
 \sqrt J\le D_i\le\sqrt J\,\exp(O(\sqrt{L\log L})),\qquad
 |\omega(D_i)-\theta_i k_i|=O(\sqrt{k_i}).
\]
Every such configuration has probability at most
\(\exp(-k_i\mathsf h(\theta_i)+O(\sqrt{k_i}))\).

For each selected labelled split \(D=D_1D_2\) use weight
\(2^{-\omega(D)}\). Thus the weighted multiplicity at a pair
is at least
\[
 \exp\Big(\sum_i k_i[\mathsf h(\theta_i)-\theta_i\log2]
                         -o(L/\log L)\Big).
\]
The brackets are positive on the given range. Use
\(k_i\ge r_i\log H/\log y\) and that
\(r\mapsto r\mathsf h(\lambda/(2r))\) is increasing, with
derivative \(-\log(1-\lambda/(2r))\), to obtain the exponent
in (30). The size and count truncation errors here are
\(O(\sqrt{L\log L})+O(\sqrt L)=o(L/\log L)\).

In the other direction \(q,D_1,D_2\) are pairwise coprime.
The real signed equation and the label split impose one true
class on \(x\bmod qD_1D_2\); because \(qD_1D_2\ge H\), at
most two \(x\)'s, hence pairs, are possible. On each squarefree
\(D\) the split weights total at most \(2^{\omega(D)}2^{-\omega(D)}=1\).
By removing actual prime factors deterministically until
\(E\le J\), the range
\(J\le D\le J\exp(O(\sqrt{L\log L}))\) has recovery menu
\(\exp(O(\sqrt L(\log L)^{3/2}))=\exp(o(L/\log L))\) per
true \(E\) in the **same palette**: at most \(O(\sqrt{L\log L})\)
primes were removed. Moreover
\[
 f(x)f(z)
 \le f(D)(J/H^{1.998})^{\ell_y}\exp(o(L/\log L)),
 \qquad f(D)\le f(E).
\]
This uses the real two cofactors and
\(\omega(m)\ge\log m/\log y\) for squarefree old \(m\).
Double counting proves (30).

Taking only one divisor family reaching \(J\) proves the
corresponding single-root unit-AP comparison against \(N_f(J)\),
with coefficient \(.999\,\mathsf h(\lambda/.999)\log H/\log y\)
and cofactor factor \((J/H^{.999})^{\ell_y}\) when \(\lambda\)
stays in a compact subinterval of \((0,.999)\). This is not
the \(\Psi_q(H,y)/\Psi_q(q,y)\)-type comparison in
[HMS §2.3](https://arxiv.org/html/2612.05935v1), which cites
[Granville, Theorem 4](https://doi.org/10.1007/BF02392787).
The comparison here is to the genuine shortened stock in the
same arbitrary squarefree palette; no claim is made that
counting more than one divisor is itself new.

For \(q=1\), (30) uses both genuine full smooth legs of each
fixed real sum or nonzero difference. For example, if \(m_h\)
is the product-weight count of macro primitive pairs of
difference \(h\) in the given palette, then
\(\sum_{h\ne0}m_h^2\le(\sup_{h\ne0}m_h)N_f(H)^2\), giving
\(N_f(H)^3 H^{-.998\ell_y}\exp(-cL/\log L)\) for this
particular receiver. This is a product-weight statement;
it is not an uncharged estimate for literal union weights
with shared prime supports.

### A fixed-power bank charge inside the same true fibre

Return to the actual \(n_4,g_0,q\) of §§16–18, with
\(H^{.54}\le q\le y^2H^{.54}\), and fix its genuine three residues.
First expose one old root \(z_0\), leaving two actual unit roots
\(x,z\) satisfying a single \(x\pm z=S\).
Each of their top-prime banks, as defined in §19, must now be
fixed **before either** of those two roots is exposed. They may
depend on the real \(z_0\) or on an earlier true word in the
same fibre. Suppose their true log bank fractions are at least
\(w_1,w_2\). Choose private bank factors on the two legs up to
prescribed fractions \(v_i\le(w_i-\zeta)_+\) with
\(v_1+v_2\le\lambda\); only their mutual gcd is discarded.
Fill with additional real private factors of \(x\) until
\(D_1D_2\ge J\). The product is at most \(y^2J\); there is
enough private supply since \(.999-\zeta>\lambda\).
The same CRT bounds the count per labelled pair. Rankin on
the labelled products now charges both banks inside the short
menu, with local factor
\(1+p^{-a+\mu_1 1_{\mathcal B_1}}+p^{-a+\mu_2 1_{\mathcal B_2}}\),
\(a=1/3+\epsilon,\ \mu_i=2\sigma_i/3-\epsilon\) for charged
slots, and zero reward for any uncharged slot. Its Euler log
is sublinear as in §19. The resulting pair exponent is
\(\lambda/3-\frac23(\sigma_1v_1+\sigma_2v_2)+O(\epsilon)+o(1)\).
This counts the two actual legs jointly, not two independent
occupancy probabilities.

If the bank of \(z_0\) is fixed before \(z_0\), its genuine AP
lift similarly has exponent
\(\lambda/3-\frac23\sigma_0\min(w_0,\lambda)+O(\epsilon)+o(1)\):
take from its bank up to \(\min(H^{w_0},J)\), then fill its
true divisor to \(J\). Thus three modest bank charges can
coexist in the **same** two-degree physical fibre.

Concretely let \(Z\) be the true §18 group mass divided by
\(f(n_4)\), and let \(P\) be its actual Gibbs probability.
Assume \(Z\ge H^{.748-\alpha}\) and that the fixed residue
fibre has \(P\)-probability at least \(H^{-.321}\).
All three chosen banks can be the \(\sigma_i=.15\) neighbour
banks of a preceding true word in that very fibre. The
conditional mass having \(w_i=.12\) or greater in all
three satisfies
\[
 \frac{\text{literal mass of the indicated words in the fibre}}
      {\text{literal mass of that same fibre}}
 \ \le H^{-.00123+O(\epsilon)+o(1)} .
\]
Indeed their joint gain is
\((2/3)(.15)(.12+2(.12-.00003))=.035994\), while the cost
against the actual group and fibre thresholds is at most
\(2(.46)/3-3s_0+.00002-(.748-\alpha-.321)
=.0347538\) at \(b=.0669\). This applies pointwise to
the preceding true word before drawing the next target;
it needs no independence between roots. The compensation
for shared support is the original §16 debit in the
numerator, and the denominator here is the mass of the same
actual fibre, not a new normalization.

Neither a large-projection group nor a word of the original
source is known to be forced into these near-bank conditions.
The far-support conclusion (30) is stretched relative to the
actual shortened stock, and does not fill the fixed-power
deficit in the main receiver. S01 remains open.

## 21. A pure-prime receiver and a paid long numerator progression

Keep the predetermined macro height of §13, \(V^{a_0}\le H\le V\).
Let \(f(n)=t^{\omega(n)}\) on the actual allowed squarefree
\(y\)-friable roots in \([H^{.999},H]\), and zero otherwise.
Here this is the **deterministic** product-weight upper, not a new
independent draw for either book. Write \(F(\theta)=\sum_n f(n)e(n\theta)\),
\(N=\sum f\), \(E=\int|F|^4\), and \(I_2=\sum f^2\).
Uniformly for \(b=-\log t/\log L\in[.0669,.0671]\), set
\(\alpha=(1-2b)/3\), \(s_0=.999(2b/3)\). Frozen Rankin and the macro
lower bound give \(N\le H^{\alpha+o(1)}\) and
\(I_2\le H^{\alpha-s_0+o(1)}\).

### Exact averaging below the physical height

Let \(D=H^\nu\), with fixed \(0<\nu<1\), and let \({\cal P}\) be
any nonempty set of ordinary primes in \([D/2,D]\). In this section
the positive discrete mass is averaged with weight \(1/(|{\cal P}|p)\)
at a **nonzero** numerator \(a\bmod p\). Then for \(j=1,2\),
\[
 T_j:=|{\cal P}|^{-1}\sum_{p\in{\cal P}}p^{-1}
         \sum_{a=1}^{p-1}|F(a/p)|^{2j}
 =\left(1-|{\cal P}|^{-1}\sum_{p\in{\cal P}}p^{-1}\right)
       \int|F|^{2j}+O_\nu\big(N^{2j}/|{\cal P}|\big).               \tag{34}
\]
Indeed the coefficient at the genuine integer defect \(k\) is
\(p^{-1}c_p(k)=\mathbf1_{p\mid k}-p^{-1}\). For \(k=0\) this is
\(1-1/p\). A nonzero \(|k|\le jH\) has only \(O_\nu(1)\) prime
divisors in the band. The \(\ell^1\) mass of the physical defect
coefficient sequence is \(N^{2j}\). No limit in the angular
variable or identification of a modulo-\(p\) equality with an
integer equality is made.

For all primes of the band at \(\nu=.41\), the fourth-moment error is
\(H^{.744934+o(1)}\), and the second-moment error is at most
\(H^{.167467+o(1)}\). On the *same* grid the portion of \(T_2\)
with \(|F(a/p)|\le H^{.2517}\) is at most \(H^{.5034}T_1\), hence
at most \(H^{.747578+o(1)}\). These exponents use the largest values
over the stated \(b\)-interval. The sample union-to-product debit
\(H^{.00002}\) still leaves both absolute errors strictly below
\(H^{.748}\). Thus the high-amplitude receiver may use only this
finite family of exact prime grids, including the real alias cost.

### Removal of a long translated numerator progression

Fix \(M\ge1\), a positive margin \(\delta\), and coprime positive
integers \(A,B\) of polynomial height in \(H\), with
\[
       1\le M\le D,\qquad A\ge(D/M)H^\delta.
\]
These data can depend on \(H\) but the slope \(A/B\) is fixed across
the prime sample. For every \(p\nmid AB\) take arbitrary \(a_p\bmod p\)
and retain only numerators in
\[
 \mathcal U_p=\{a_p+bAB^{-1}\bmod p: 1\le b\le M\}.
\]
An omitted \(p\mid AB\) can be discarded entirely at cost
\(O(N^4/|{\cal P}|)\), since there are \(O(1)\) such primes.
The positive mass of the retained portion, with the normalization
in (34), is at most
\[
        O\!\left((M/D)E+N^4/|{\cal P}|\right).                   \tag{35}
\]
The constant depends on the fixed heights and margins, not the
translations. To see this, majorize the true progression with a
nonnegative smooth compactly supported \(\psi(b/M)\ge1\) for
\(0\le b\le M\), summing over integer \(b\). Include numerator zero
if it occurs in this positive enlargement. The discrete coefficient
at actual \(k\) in the majorant at \(p\) is
\[
  {e(ka_p/p)\over p}\sum_{b\in\mathbb Z}
      \psi(b/M)e(kbAB^{-1}/p).
\]
Poisson summation, with the other periods included, bounds its
absolute value by \(O_J((M/D)(1+M|r_p|/D)^{-J})\) for any fixed
\(J>1\), where \(r_p\) is the least absolute representative of
\(kAB^{-1}\bmod p\). The zero defect costs \(O(M/D)\).
For \(k\ne0\), every fixed integer \(r\) with \(Br-Ak\ne0\) is
\(r_p\) for \(O(1)\) primes, by divisibility of the nonzero
polynomial-height integer \(Br-Ak\). Summing the decaying bound in
\(r\) costs \(O(1+D/M)\) before the factor \(M/D\) and the prime
average. In the equality case \(Br_p=Ak\), coprimality gives
\(B\mid k\) and \(|r_p|\ge A\); hence this part costs
\(O_J((M/D)H^{-J\delta})\). Choose \(J\delta>\nu\).
Expanding the same \(|F|^4\) against this positive majorant and
summing the nonzero coefficients proves (35).

For example \(D=H^{.41}\), \(M=\lfloor H^{.395}\rfloor\),
\(A=\lceil H^{.025}\rceil\), \(B=1\) meet the conditions with
\(\delta=.009\). This pays a full \(H^{.395}\)-length discrete
numerator progression per prime, allowing its own translation:
the \(E\) coefficient is \(O(H^{-.015})\) and the other term is
\(H^{.744934+o(1)}\). The relative term can be absorbed into the
full moment using (34), before applying the literal-union debit.
Equivalently, in the §13 normalized macro integral the strict
part of the deterministic product-weight \(E\) is bounded by
the expectation of the same literal strict \(Q_{\cal B}(H)\).
Its two repeated-book diagonals cost only \(O(I_2^2)\), absolutely
small on that scale. Thus the comparison uses the **same**
\({\bf E}_t X_{\cal B}\); it does not replace that denominator by
a weighted stock cardinality or assert a ratio of random variables
equals a ratio of expectations.

This is a removal from the positive full-moment upper for the
strict source, not a pointwise localization of the cross-coprime
gate. It does not force the remaining high numerators into any
such progression, allow arbitrary \(p\)-dependent slopes, or bound
the general high-amplitude grid receiver. S01 remains open.

### Arbitrary slope at each prime: two physical defects

For this extension let \(Z(\theta)=\sum_k R(k)e(k\theta)\) be
nonnegative on the circle, with finitely supported nonnegative
coefficients of polynomial physical height in \(H\). Put
\(I=\int Z=R(0)\) and \(S=Z(0)=\sum_kR(k)\); then \(R(k)\le I\).
The example \(Z=|F|^4\) has \(I=E\), \(S=N^4\).
Keep the prime grid weight of (34). At each prime one may now choose
a completely arbitrary unit \(d_p\bmod p\) as well as a translation
\(a_p\). Retain \(a_p+d_p b\bmod p\), \(1\le b\le M\).
With \(J=D/M\ge1\), the positive retained mass is at most
\[
   O\!\left({M\over D}I+{S\over\sqrt{|{\cal P}|}}\right)
                +H^{o(1)}(SI/J)^{1/2}.                          \tag{36}
\]
Neither the slopes nor their ratios have a common menu here.

**Baseline limitation.** Since \(0\le Z(\theta)\le S\), the direct
bound for any \(M\) numerators per prime is already \(O((M/D)S)\).
The complete prime grid also bounds a positive subset by
\(I+O(S/|{\cal P}|)\) by the integer-coefficient argument of (34).
The mixed term in (36), even before its subpower factor, is
\(\sqrt{((M/D)S)I}\), at least \(\min((M/D)S,I)\).
Thus (36) as stated does not improve the better of these direct
scales. The two-defect expansion is a tool for a further, genuinely
weighted estimate of its determinant-zero part, not a new payment
by itself.

For the same positive smooth majorant as above let \(j_p(k)\)
be the least absolute representative of \(d_pk\bmod p\).
For \(U\ge1\) put
\[
        W_p(U)=\sum_{k\ne0}R(k)\mathbf1_{|j_p(k)|\le U}.
\]
In the square on the same prime sample, a pair of genuine nonzero
defects \(k,l\) with representatives \(j,j'\) satisfies
\(p\mid k j'-l j\). If this determinant is nonzero, the
\(O(U^2)\) signed pairs of representatives give at most \(O(U^2)\)
possible primes: each determinant is a nonzero integer of
polynomial height. Here one may cap \(U\) at \(D\).
For \(j=j'=0\), there are \(O(1)\) primes dividing the actual \(k\);
one zero and one nonzero representative cannot give determinant zero.
In the remaining determinant-zero case write \(k=g u,l=g v\)
with \(g>0\), \((|u|,|v|)=1\). Then \((j,j')=m(u,v)\) with a nonzero
integer \(m\), and \(\max(|u|,|v|)\le U\). For fixed \(k\), the
actual divisor \(|u|\mid |k|\) and the signed \(v\) give at most
\(2U\tau(|k|)\) possible \(l\), not a new slope menu. Thus
\[
   |{\cal P}|^{-1}\sum_p W_p(U)^2
       \ll {U^2\over|{\cal P}|} S^2+H^{o(1)}U I S.
\]
Apply Cauchy on this prime sample and use the Poisson decay at
\(U=J,2J,4J,\ldots\), stopping when the representative range
saturates. The nonzero coefficients are multiplied by \(M/D\)
and a summable geometric decay, and the actual zero coefficient
costs \(O((M/D)I)\). This proves (36). A union of progressions can
be upper bounded by adding (36) with its actual multiplicity
cost; no growing menu is free.

For the deterministic \(F\) take the full band at
\(D=H^{.82}\), \(M=\lfloor H^{.41}\rfloor\). The second term is
\(H^{.744934+o(1)}\). Young's inequality changes the last term to
\(O(H^{-.001}E+H^{.745934+o(1)})\).
However, direct volume already gives \(H^{.744934+o(1)}\)
for the whole portion, better than that Young bound. This example
shows no improvement from (36). It also does not give unrestricted
slopes at the earlier \(.41\) denominator exponent: the general
\(S/\sqrt{|{\cal P}|}\) term there is too large. The fixed-slope
estimate (35) is unaffected: in its \(.41/.395\) sample the direct
volume exponent is \(1.139934\), not \(.744934\).

For a separate application to the actual old stock \(A_{\cal B}\),
work on the good macro event of the
[fixed-shape estimate](polylog-friable-energy-sparse-fixed-shape-stars.md#2-uniform-fixed-shape-counts-by-sequential-low-overlap),
so \(N_{\cal B}\le H^{\alpha+o(1)}\) and the true nonzero row cap is
\(r(k)\le H^{.254+o(1)}\). Take the true nonzero \(.22\) dyad of
\(h\), with \(P_h=A_{\cal B}\cap(A_{\cal B}+h)\);
put \(Y=\sum_h|\widehat{1_{P_h}}|^2\) and \(Z=|F_{\cal B}|^2Y\).
Writing \(C_R(k)=\sum_h r_{P_h}(k)\), the true strict \(Q=Q_{\cal B}(H)\)
gives \(\sum_k C_R(k)\ll Q\), \(C_R(0)\ll QH^{-.22}\).
Thus \(S\ll N_{\cal B}^2 Q\), and
\[
    I=\sum_k r(k)C_R(k)\ll H^{.254+o(1)}Q.
\]
The genuine \(k=0\) term in this last estimate is
\(N_{\cal B}C_R(0)\), not an application of the nonzero row cap.
No term is subtracted from the positive \(Z\) in (36).

With \(D=H^{.75}, M=\lfloor H^{.34}\rfloor\), the retained
progression mass divided by \(H^{.22}Q\) is bounded by the sum
of \(H^{-.376+o(1)}\), \(H^{-.017533+o(1)}\), and
\(H^{-.009266+o(1)}\) (exponents rounded). The \(.22\) divisor
comes from the genuine second-axis dyad in the
[positive test](polylog-friable-energy-fourth-arc-boxes.md#5-a-conditional-box-for-the-actual-light-difference-rows).
The direct bound \((M/D)S\) divided by \(H^{.22}Q\) in this
example already has exponent \(2\alpha-.41-.22\le-.052533\),
stronger than (36); this is not an additional paid sector.
The all-numerator prime-grid transfer for \(Z\) is (34) with
error \(O(S/|{\cal P}|)\) by the same exact coefficient proof.
The comparison uses the same actual \(Q\) and finite \(X_{\cal B}\)
on the good palette. An exceptional palette is not paid using
the crude unrestricted grid norm. Neither estimate is an exact
angular decomposition of physical \(C_\perp\) words. No
concentration of the general high-amplitude receiver in these
progressions, or main S01 bound, is proved.

### The forced near-saturation sector on the same prime grid

Keep the full deterministic macro squarefree stock of (34), with
\(y\asymp L^{3/2}\) and the genuinely available top prime band.
There is a fixed sufficiently small \(\eta>0\), independent of \(H\)
and \(b\) in the stated range, for which the **whole** sector
\[
                    |F(a/p)|\ge (1-\eta^2)N                       \tag{37}
\]
on the full prime band \(D=H^{.41}\) has positive fourth mass
at most \(E/4+H^{.744934+o(1)}\) in that grid's normalization.
The \(E/4\) is absorbed in (34), **before** the literal union
weight debit. There is also a fixed-power version:
\[
 |F(a/p)|\ge(1-H^{-.04})N
 \quad\Longrightarrow\quad
 T_2\text{ restricted to this sector}
       \ll H^{-.005}E+H^{.744934+o(1)}.                            \tag{38}
\]
Unlike a preassigned numerator progression, these sectors are
specified solely by the actual Fourier magnitude. Neither is
the ordinary high-amplitude layer above \(H^{.2517}\).
For comparison the unrestricted amplitude estimate \(T_2\le N^2T_1\)
has main exponent \(3\alpha-s_0\), up to \(.821645\); it does not
pay this amplitude sector. No small geometric volume for (37)
is assumed.

Let \(\rho(h)=r_f(h)/N^2\) be the probability of the actual
difference of two roots independently drawn with scalar weight \(f/N\).
This is an exact normalization of the two-root Fourier coefficient:
\[
  \sum_h \rho(h)\{1-\cos(2\pi a h/p)\}
                    =1-|F(a/p)|^2/N^2 .
\]
If \(|F|\ge(1-w^2)N\), a fixed fraction of the actual \(\rho\)-mass
has \(\|a h/p\|\le2w\), by \(1-\cos(2\pi x)\ge8\|x\|^2\).
Suppose the actual long differences \(|h|\ge J_0\) have \(\rho\)-mass
at least \(3/4\). Intersect the two conditions and multiply the
resulting pointwise positive domination by \(|F|^4\). Average in
the **same** \(\rho\), independent of the choice of \(p,a\);
there is no sum over a menu of slopes.

For fixed genuine \(h\), the mask is an inverse-step numerator
progression \(|b|\le 2p w\) with \(a=b/h\bmod p\), when \(p\nmid h\).
Use the positive smooth majorant of (35) at scale \(M\asymp Dw\).
For a true fourth defect \(k\) the exceptional equality in the
integer divisor argument is \(hj=k\) with \(j\) the actual signed
residue. Off this equality the same proof bounds the averaged
coefficient by \(O(\log D/D)\). On it there are only
\(O(1+H/|h|)\) **physical** \(k\), each with coefficient mass
at most \(O(M/D)R(k)\), \(R(k)\le E\).
The \(O(1)\) primes \(p\mid h\) for this fixed nonzero \(h\)
cost \(O(N^4/|{\cal P}|)\) directly and are not assigned an inverse.
Thus the forced sector costs
\[
           O\big(w(1+H/J_0)E+N^4\log D/D\big).                  \tag{39}
\]
The genuine zero frequency is included, not artificially canceled.
For (38), take \(J_0=H^{.985}\), \(w=H^{-.02}\). The actual top
prime products give \(N\ge H^{\alpha-o(1)}\), uniformly on the
macro range: choose \(\lfloor\log H/\log y\rfloor\) different
primes in a constant top dyad. All products lie in the macro stock.
An interval of length \(O(J_0)\) contains weight at most
\(J_0^\alpha H^{o(1)}\), by choosing a true smooth prefix
between \(J_0\) and \(yJ_0\) and using only \(O(1)\) multiples of
each prefix; the weight of the root is at most the unrestricted
weight \(t^{\omega(d)}\) of the prefix \(d\), not its macro truncation.
Roots below \(J_0\), if needed, are covered by the full Rankin
bound at \(J_0\). Thus the actual short-difference probability
is \(o(1)\), and (39) proves (38).

For (37) one needs a true **relative** interval estimate at
fixed proportional lengths, not a Rankin \(H^{o(1)}\) loss.
Here is the one-root scalar argument for the full bank.
Put \(\ell=\log H\), and choose \(\sigma\in[.2,.4]\) by
\(\sum_{p\le y}\vartheta_p\log p=\ell\) with
\(\vartheta_p=t p^{-\sigma}/(1+t p^{-\sigma})\).
The prime number theorem and monotonicity bracket the target,
uniformly for the stated \(b,H\), and give
\(t y^{1-\sigma}\asymp L\).
With \(S=\sum_{p\le y}X_p\log p\) for independent scalar flags of
probabilities \(\vartheta_p\), put
\(W=\operatorname{Var}(S)\asymp L\log L\).
The weight identity at a squarefree integer is exactly
\(t^{\omega(n)}=\prod_{p\le y}(1+t p^{-\sigma})\,n^\sigma
\Pr(S=\log n)\). This describes one scalar stock, not a law
asserting independence conditional on an additive equality.

For \(\chi(\tau)={\bf E}e^{i\tau(S-\ell)}\), Taylor at
\(|\tau|\le\log L/\sqrt W\) gives
\(e^{-W\tau^2/2}(1+o(1))\) uniformly; the third logarithmic
cumulant bound is \(O(W\log L)\). Up to \(.1/\log y\) the
modulus is at most \(e^{-cW\tau^2}\). From there to any fixed
\(T\), choose two narrow fixed subbands of the top prime interval
with their log positions separated by a fixed \(d\ll 1/T\).
Their cross-phase distances modulo \(2\pi\) are
\(\asymp_T|\tau|\) and at most \(1/2\). Either all phases in
the first subband are separated from \(2\pi\mathbb Z\) by
\(c_T|\tau|\), or all phases in the second are. Each subband
has total flag mass \(\gg_T L/\log L\); hence
\(|\chi|\le \exp(-c_T L/\log^3 L)\) there.

Fourier inversion for a translated squared-sinc majorant
now gives a probability upper \(O(u/\sqrt W)\) for every
fixed log-window length \(u>0\), uniformly in its position
(the large-\(H\) threshold can depend on \(u\)).
For a lower bound near \(\ell\), with
\(\operatorname{sinc}(x)=\sin x/x\), the integrable band-limited
function \((1-4x^2)\operatorname{sinc}^4(Cx)\) lies below
\(\mathbf1_{[-1/2,1/2]}\) pointwise and has positive integral for
large fixed \(C\). Its integral is a positive constant times
\(C^{-1}\) minus a constant times \(C^{-3}\). The band limit follows
by differentiating the compactly supported Fourier transform
of the fourth sinc power twice. Inverting for this test centered
at \(\ell-1/2\) gives a positive multiple of \(W^{-1/2}\):
the Gaussian interval contributes its positive integral divided
by \(\sqrt{2\pi W}\), and the other frequencies are \(o(W^{-1/2})\).
In particular \(N\gg Z_\sigma H^\sigma/\sqrt W\), with
\(Z_\sigma=\prod_{p\le y}(1+t p^{-\sigma})\); the lower window
is in the original macro stock.

For fixed small \(c>0\), the total weight below \(\sqrt c H\)
is \(O(c^{\sigma/2}N)\), by the uniform unit log-window bound
and geometric summation of \(n^\sigma\). Above that cutoff an
additive window of length \(cH\) has log length \(O(\sqrt c)\),
so its weight is \(O(\sqrt c N)\). These bounds give
\(\sup_{|I|\le cH}\sum_{n\in I}f(n)\ll c^{.1}N\), for sufficiently
large \(V\) depending on the fixed \(c\), uniformly throughout
the macro range and time band. Take a fixed small \(c_0>0\)
so that \(J_0=c_0H\) leaves at least \(3/4\) of the true \(\rho\)
mass in long differences, then take \(w=\eta\) fixed and small
enough for the coefficient of \(E\) in (39) to be at most \(1/4\).

Consequently (37) may be deleted by absorption from (34) on
the same prime grid. The underlying upper is the complete
deterministic \(E\) before the §13 literal-union debit, so the
denominator remains \({\bf E}_tX_{\cal B}\) in that comparison.
There is no assertion of an angular decomposition of the
physical cross-coprime words. The intermediate amplitudes
between the low cutoff and this near-saturation band remain
uncontrolled; S01 is not proved.

## 22. True second-moment control of ordinary amplitudes on numerator progressions

Keep the deterministic macro \(f\), \(N,E,I_2\) of §21, and its
pure-prime sample \(p\asymp D=H^\nu\), with discrete weight
\(1/(|{\cal P}|p)\). Put \(s=2b/3\), so \(s_0=.999s\) and
\(\alpha+s=1/3\).
Here use the **two-root** coefficients \(r_f(k)\) of \(|F|^2\),
not the four-root defect coefficients of \(|F|^4\), and not a
parallel six-root moment. On the same retained sites with
\(|F(a/p)|\le H^\sigma\), their fourth mass is bounded by
\(H^{2\sigma}\) times their second mass.

### Weight of the true AP resonance

For a fixed actual root \(x\), any positive integer \(g\), and \(U\ge1\),
the total weight of the genuine roots \(n=x+gv\), \(|v|\le U\), is
\[
                  \ll H^{-s_0+o(1)}U^{1/3}.                     \tag{40}
\]
To see this put \(G=(x,g)\). Every candidate \(n/G\) lies in the
**unit** progression of step \(g/G\); if \(G\) is not supported or
not squarefree there is no root. When \(n/G\ge U\), take a true
smooth divisor \(d\mid n/G\) between \(U\) and \(yU\) by a prefix.
It is coprime to \(g/G\), so each choice determines \(v\bmod d\)
and hence \(O(1)\) values in the actual interval. By squarefreeness
the unrestricted prime weight of the remaining \(n/d\) is at most
\(H^{-s_0+o(1)}U^s\), using \(n\ge H^{.999}\) and \(d\le yU\).
The weighted prefix menu has size \(U^\alpha H^{o(1)}\) by the
same frozen Rankin bound. When \(n/G<U\), the true macro lower
bound instead gives \(G\ge H^{.999}/U\); factor out its weight
\(O(H^{-s_0+o(1)}U^s)\) and count the actual cofactor through \(U\).
This proves (40) in both branches, including the original nonunit
or short-cofactor case. Consequently
\[
          \sum_{|v|\le U}r_f(gv)\ll N H^{-s_0+o(1)}U^{1/3}.       \tag{41}
\]
The weights here are from the same two actual roots in the same
frozen stock.

### Arbitrary unit slope at each prime

Take \(M\le D\) numerators in an actual progression of step
\(d_p\in\mathbb F_p^\times\), with arbitrary starts and steps
depending on \(p\). Write \(J=D/M\). Use the same smooth positive
majorant and two-defect argument as (36) but for the actual
coefficients \(r_f(k)\ge0\), whose total mass is \(N^2\).
For joint hits at a dyadic residue scale \(U\ge J\), the nonzero
integer determinant and the true double-zero aliases still give
\(O(U^2)\) possible primes for each genuine pair \(k,l\ne0\).
If the determinant is zero and the residues are not both zero,
write \(k=g u,l=g v\) in lowest terms with \(g>0\),
\(\max(|u|,|v|)\le U\). For each fixed \(k\), every possible
\(g\) is an actual divisor of \(|k|\); use (41) for **all** such
\(g\), at total divisor cost \(H^{o(1)}\).
Thus the weighted resonant term of the squared average is at
most \(N^3 H^{-s_0+o(1)}U^{1/3}\).
Cauchy in the same prime sample and dyadic Poisson summation give
\[
 T_{1,\mathrm{AP}}\ll (M/D)I_2+
       {N^2\over\sqrt{|{\cal P}|}}+
       H^{o(1)}N^{3/2}H^{-s_0/2}(M/D)^{5/6}.                    \tag{42}
\]
In particular no list of possible slopes was counted. Frequencies
with \(k=0\) enter only through \(I_2\); nonzero \(k\) with
\(p\mid k\) are genuine aliases in the determinant calculation.

For the full prime bands, at \(D=H^{.82},M=\lfloor H^{.527}\rfloor\),
even multiplication by \(N^2\) bounds the fourth mass by terms
of exponents at most \(.528645,.744934,.744123\), up to \(o(1)\).
The corresponding direct fourth-volume and full-grid amplitude
bounds have exponents \(.861934,.821645\), respectively. At
\(D=H^{.82},M=\lfloor H^{.58}\rfloor\), on the actual sites
\(|F|\le H^{.267}\), the largest term is the mixed term
\(.744823+o(1)\), compared with \(.828\) by direct fourth volume
and \(.778178\) by full-grid amplitude. These improvements do not
follow from the fourth-coefficient geometric-mean term of (36):
the true two-root progression sum (41) is essential, as is applying
the amplitude upper only *after* bounding the second mass.

### Contiguous numerators at the smaller prime scale

There is also a one-defect version with ordinary numerator intervals
of length \(M\), with arbitrary translation at each prime. For the
Poisson coefficient at actual \(k\), write \(j\) for its least residue
modulo \(p\). If \(j\ne k\), the nonzero integer \(j-k\) gives only
\(O(1)\) primes per residue, so its average coefficient costs
\(O(1/|{\cal P}|)\). The exceptional equality is \(j=k\) as
integers; sum its true coefficients \(r_f(k)\) using (41) with
\(g=1\) and the dyadic decay in \(|k|/J\).
Including \(k=0\) in that bound gives
\[
 T_{1,\mathrm{interval}}\ll
       H^{o(1)}N H^{-s_0}(M/D)^{2/3}+N^2/|{\cal P}|.             \tag{43}
\]
At \(D=H^{.41}, M=\lfloor H^{.315}\rfloor\), even a menu of up to
\(H^{.03}\) translated intervals per prime, on \(|F|\le H^{.267}\),
has positive fourth mass at most
\(H^{.744845+o(1)}+H^{.731467+o(1)}\).
This uses a positive sum of the indicated majorants; no overlap
sign is claimed. Direct fourth volume with that menu would give
\(H^{1.003}\), and the all-grid amplitude bound \(H^{.778178+o(1)}\).
The old large-numerator hypothesis on the fixed slope in (35)
does not include this contiguous slope.

Each stated absolute exponent stays below \(.748\) after the
\(.00002\) source debit, uniformly in the stated \(b\)-interval.
Integrating over the same predetermined macro heights against the
original finite weight and using \({\bf E}_t X_{\cal B}\ge1\)
pays these portions of the positive prime-grid upper. No different
normalizer is introduced. They apply also if the progressions or
interval starts are chosen from the actual Fourier magnitudes;
they do not force a cover of the remaining high sites by such
progressions or decompose physical cross-coprime words by angle.
The unmarked general high-amplitude receiver and S01 remain open.

## 23. Two paid multiplicative modes of the literal square sieve

**Signed components only.** Work at a prescribed \(V^\eta\le H\le V\)
with fixed \(\eta>0\), the same frozen \(y\), \(L=\log V\),
\(t=L^{-b}\), and \(\alpha=(1-2b)/3\). Here \(b\) is in the
usual middle dyad near \(.067\). No actual energy hypothesis or
replacement of \(X_B\) is used. Let \(f(n)=t^{\omega(n)}\)
on the allowed squarefree stock, zero otherwise.

In an original strict word with true \(0<h\le H\), each book
\((x,x+h)\) is primitive. Keep the first complete book and put
\(P=z(z+h)\) on the second. The latter is a squarefree smooth
integer, \(P\le H^2\), and \(h^2+4P=(2z+h)^2\).
For a given \(h,P\), a positive completion \(z\) is unique.
If the two actual same-shore gcds have product \(H^{o(1)}\)
uniformly, the literal union weight is at most \(H^{o(1)}\)
times the four-fold product of \(f\) (the correction is exactly
\(t^{-\omega(AB)}\), with \(A,B\) the same-shore gcds).
Use nonnegative weight \(w(h,P)\), bounded above by
\(f(P)\sum_x f(x)f(x+h)\), preserving any original gate on genuine
squares by a prime-selector-independent positive extension.
In particular \(\sum_{h,P}w(h,P)\ll H^{4\alpha+o(1)}\).
Neither the zero \(h\) nor a substitute modular difference is used.

Take the same bank of primes \(\mathcal P\subset[H^\nu,2H^\nu]\),
\(\nu=.41\), with \(|\mathcal P|=H^{\nu+o(1)}\).
For \(p\in\mathcal P\) let \(\eta_p\) be its quadratic character and
\(K_p(h,P)=\eta_p(h^2+4P)\). A true square misses only \(O(1)\)
of the prime tests, since \(0<h^2+4P\le5H^2\).
The usual positive upper is therefore \(1+O(|\mathcal P|^{-1})\)
times the weighted square of the prime average of \(K_p\).
**The old \(p=q\) diagonal** is at most
\(\sum w/|\mathcal P|\ll H^{4\alpha-\nu+o(1)}\), already paid.
Without further estimates the distinct-prime term has only the
trivial absolute upper \(H^{4\alpha+o(1)}\).

There are two exceptional multiplicative modes, not just a scalar
mean. For \(P\bmod p\) a unit (always true for \(p>y\)), write
\[
 K_p=L_p+U_p,\qquad
 L_p(h,P)=\frac{-{\bf1}_{p\nmid h}+c_p(h)\eta_p(P)}{p-1},
 \qquad c_p(h)=
   \begin{cases}p-1,&p\mid h,\\ -1,&p\nmid h.\end{cases}
\]
These are the exact projections of \(K_p(h,\cdot)\) on \(1,\eta_p\).
For \(p\nmid h\), the two complete sums over \(P\ne0\bmod p\)
are both \(-1\): the first is a translated character sum with
one missing point, the second the quadratic-character sum of
\(P(h^2+4P)\) with two distinct roots and square leading coefficient.
For \(p\mid h\), \(K_p=\eta_p(P)\) and \(U_p\equiv0\).
In particular, even when \(p\nmid h\) the nonconstant term
\(-\eta_p(P)/(p-1)\) is removed, not merely the scalar bias.

Each actual nonzero \(h\) has \(O(1)\) prime divisors in this bank.
Consequently the distinct-pair averages of \(|L_pU_q|\) and
\(|U_pL_q|\) are \(H^{-\nu+o(1)}\) pointwise, and of
\(|L_p L_q|\) are \(H^{-2\nu+o(1)}\); use \(|U_p|\le O(1)\).
The multiplier \(w\) does not depend on the sampled pair.
At \(b=.067\) this pays these actual off-diagonal terms with
exponents \(.744666\ldots\) and \(.334666\ldots\), respectively,
strictly below \(.748\). The \(p=q\) diagonal of a version expanded
with \(U\) is also \(O(\sum w/|\mathcal P|)\), not an additional
payment. As a separate truncation, the product of two
subpower-sized menus of nonexceptional multiplicative characters
has the same upper \(H^{4\alpha-\nu+o(1)}\): for \(p\nmid h\)
the normalized coefficient at \(\chi\ne1,\eta_p\) is
\(\overline\chi(-h^2/4)J(\overline\chi,\eta_p)/(p-1)\), of
magnitude \(\sqrt p/(p-1)\), with \(J(A,B)=\sum_u A(u)B(1-u)\).
This last bound does not pay a
single small menu against an unrestricted other side.

For the original sharp-height positive count the signed term still
required is
\[
 \frac1{|\mathcal P|(|\mathcal P|-1)}
  \sum_{p\ne q}\ \sum_{0<h\le H,\ P\le H^2}
         w(h,P)U_p(h,P)U_q(h,P).
\]
A fixed-power upper below \(H^{.748}\) for this **whole**
remaining term would suffice in this small-gcd absolute route.
It is not obtained by the preceding projections. In particular
the exact identity from averaging over \(p\ne q\) still leaves
the full weighted prime-sign variance after the explicit
diagonal; splitting off these modes does not give a bound on it.
