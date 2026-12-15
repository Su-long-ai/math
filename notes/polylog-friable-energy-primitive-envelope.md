# Smooth-energy frontier: an extremal-height primitive reduction

**OPEN** · `L-goldbach-polylog-friable-dyadic-additive-energy`
· Started 2026-12-15 UTC.

For some $0<\delta<1/12$, the frozen target is
$E^+(F_X)\ll X^{3/4-\delta}$, where
$F_X=\{x\text{ even}:X/2<x\le X,\ P^+(x)\le(\log X)^{3/2}\}$.
It is an existential exponent, not a claim for every such $\delta$.
[Official statement and status](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy).
The official text and open status were checked on 2026-12-15 at 06:37 UTC:
no accepted verdict, no active claim or pending verification. Reported
participants are not claims. This repository has not claimed or submitted.

## 1. Two basic controls (PROVED)

Fix $y=(\log X)^{3/2}$ and $y_0=(\log X)^{6/5}$.
Write $\mathcal S(Z;Y)$ for the positive $Y$-smooth integers at most $Z$
and $\Psi(Z,Y)$ for their count. Use
$L=\log X$, $\ell=\log\log X$ and $W=\exp(L/\ell)$.
All bounds with $W^{O(1)}$ below hold for sufficiently large $X$.
Elementary partial summation using $\pi(v)\ll v/\log(2v)$ gives
$\log\prod_{p\le Y}(1-p^{-\sigma})^{-1}
\ll_\sigma Y^{1-\sigma}/\log(2Y)$ at the fixed $0<\sigma<1$ used
here. Hence
$$
\Psi(Z,y)\ll W^{O(1)} Z^{1/3},
\qquad
\Psi(Z,y_0)\ll W^{O(1)} Z^{1/6}
$$
uniformly for $Z\ge1$. Indeed use $\sigma=1/3$ and $1/6$,
respectively, in the elementary Rankin inequality.
For $s>\sigma$, the corresponding reciprocal sum over smooth integers
$u\ge D$ is at most $D^{\sigma-s}\prod_{p\le Y}(1-p^{-\sigma})^{-1}$.
We also use $\max_{1\le a\le2X}\tau(a)\ll W^{O(1)}$.

**Arbitrary progression receiver.** A progression of $J\ge1$ consecutive
indices and arbitrary nonzero integer step contains
$\ll W^{O(1)}J^{1/3}$ positive $y$-smooth integers $\le X$.
Reverse the progression if necessary, and write it as $a+s j$ with
$s>0$. Divide by $g=\gcd(a,s)$. If the set of interest is nonempty then
$g$ is smooth. The resulting values are coprime to the reduced step.
Pay the values below $J$ by $\Psi(J,y)$. From each remaining value, take
the first prime-factor prefix $d$ crossing $J$, so $J\le d\le yJ$,
$d\mid (a+s j)/g$, and $\gcd(d,s/g)=1$. One such $d$ permits at most
one of the $J$ indices. Summing over possible $d$ proves the bound.
In particular the short-displacement contribution for $|h|\le H$ is
$\ll X^{2/3} (1+H)^{1/3}W^{O(1)}$: the total number of such pairs is
at most $\Psi(X,y)$ times the progression receiver, and each fixed
difference has at most $\Psi(X,y)$ representations. The same bound
holds for $h$ restricted to multiples of one fixed step with quotient
of absolute value at most $H$. For rectangles
$(a,a+h,a+k,a+h+k)$ with $|h|\le H$ and $|k|\le J$, fixing $a$,
then the two adjacent vertices, gives at most
$X^{1/3}((1+H)(1+J))^{1/3}W^{O(1)}$ true tuples.

**Odd and untruncated input.** Divide $\mathcal S(X;y)$ into
$O(\log X)$ dyadic pieces. Multiply each separately by a suitable positive
power of two, preserving internal energy and embedding it in the same
frozen even interval for a height $T\asymp X$ slightly above $X$.
For example, if $X\le 2^k<2X$, send $(2^{j-1},2^j]$ to
$(2^k,2^{k+1}]$ by multiplication by $2^{k+1-j}$; put $1$ in its
own piece. The new smoothness bound is larger. The Fourier $L^4$
triangle inequality proves an upper bound for $E^+(\mathcal S(X;y))$
by $O((\log X)^4)E^+(F_T)$. Therefore an exponent saving of the form
in the frozen question is equivalent, with arbitrarily small exponent
slack, to such a saving on the entire smooth alphabet. Do not infer
bounds on mixed cells by counting only within separate pieces.

## 2. Main new reduction (PROVED; not the target)

Fix any $\beta\in(2/3,3/4)$, keep the cutoff $y$ fixed, and set
$$
K=\max_{1\le t\le X,\ t\in\mathbb N} E^+(\mathcal S(t;y))/t^\beta.
$$
Let $T$ attain the maximum and let $E=E^+(\mathcal S(T;y))$.
For every smooth multiplier $m$ (with an empty slice for $m>T$), identical division of all support
values by $m$ gives
$$
\Big\|\sum_{\substack{x\in\mathcal S(T;y)\\m\mid x}} e(x\theta)\Big\|_4
\le K^{1/4}(T/m)^{\beta/4}. \tag{1}
$$
If $E^+(\mathcal S(X;y))\ge X^{\beta+\nu}$ for a fixed $\nu>0$,
then $E=K T^\beta\ge X^\nu T^\beta$.
The trivial collision bound $E\le \Psi(T,y)^3\ll T W^{O(1)}$
also gives $T\ge X^{\nu/(1-\beta)-o(1)}$.
In particular the cutoff is changed by at most a fixed factor relative
to $(\log T)^{3/2}$ on this genuinely macroscopic height.

For $G=W^C$ with $C$ a sufficiently large fixed constant depending on
$\beta$, the following three deletions have total cost $o(E)$.

1. **Large pair gcd.** Choose any prescribed two slots. Reorient
   the equality so their ordinary sum or nonzero signed difference
   is the fixed true $h$ ($1\le |h|\le2T$). The case of zero signed
   difference here is diagonal, costing at most $2\Psi(T,y)^2=o(E)$.
   Let $R_d(h)$ count pairs in those two slots both divisible by
   $d$, and let $R(h)$ be the unrestricted count for the opposite
   two slots (for sums or for differences with the chosen sign).
   For a fixed nonzero $h$, at most $\tau(|h|)$ candidates $d$
   occur. Therefore
$$
\sum_h\left(\sum_{\substack{d\ge G\\d\ {\rm smooth}}}R_d(h)\right)^2
\ll W^{O(1)}\sum_{d\ge G,\ d\ {\rm smooth}} E^+(\mathcal S(T/d;y))
\ll W^{O(1)} E G^{1/3-\beta}.
$$
   Since $\sum_h R(h)^2\le E$, Cauchy–Schwarz pays at most
   $E W^{O(1)}G^{(1/3-\beta)/2}$ in this slot pairing. Take the union
   over all six choices.
2. **Large square divisor in one root.** For bad $x$ with some
   $u^2\mid x$, $u\ge G$, the Fourier polynomial with nonnegative
   coefficients obtained by summing all such multiplier slices
   coefficientwise majorizes the bad alphabet. Its $L^4$ norm,
   hence that of the bad alphabet, is at most
   $K^{1/4}T^{\beta/4}\sum_{u\ge G,\ u\ {\rm smooth}} u^{-\beta/2}$,
   by (1) and Minkowski. The Rankin tail makes the quotient by
   $E^{1/4}$ at most $W^{O(1)}G^{1/3-\beta/2}=o(1)$.
   Hölder with the other three $L^4$ norms bounds the collision
   contribution with one such root by $o(E)$. A pointwise comparison
   of absolute Fourier sums is not used.
3. **Large small-prime part in one root.** Use the same argument with
   a multiplier $v\ge G$ restricted to $y_0$-smooth integers.
   The tail is now $W^{O(1)}G^{1/6-\beta/4}=o(1)$.

For each surviving non-diagonal tuple, remove the full part of
each root supported on primes of exponent at least two. This divides
the cube of the maximal square root divisor and thus is at most
$G^3$, since $a\le 3\lfloor a/2\rfloor$ for $a\ge2$. Also remove
any remaining primes $\le y_0$ (product at most $G$) and any remaining
prime dividing another original root (product at most $G^3$ by the
individual pair-gcd caps). This gives $x_i=c_i b_i$ with $c_i\le G^7$;
the $b_i$ are squarefree, pairwise coprime, coprime to every $c_j$,
and supported on $(y_0,y]$. There are at most $G^{28}=X^{o(1)}$ coefficient
quadruples. Some fixed coefficient quadruple therefore preserves
at least $X^{\nu-o(1)}T^\beta$ genuine distinct solutions of
$$
c_1 b_1+c_2 b_2=c_3 b_3+c_4 b_4,\qquad 1\le c_i b_i\le T. \tag{2}
$$
Nothing here replaces an actual integer equality by congruence.
The roots are near the full physical size if desired: configurations
with any $x\le T/G$ contribute $o(E)$ by Hölder and the same envelope
for the short initial interval. For $T\ge X^{\nu/(1-\beta)-o(1)}$,
the parameters in (2) uniformly have $c_i\le T^{o(1)}$ and
$y\ll_\nu(\log T)^{3/2}$.

There is also a single fixed partition of the prime alphabet into
four disjoint colors supporting the four respective residual roots in
$X^{-o(1)}$ of this fixed-coefficient inventory. Independently assign
each prime a uniform color. No prime appears in two different
$b_i$, so a surviving tuple has capture probability
$4^{-\sum_i\omega(b_i)}=\exp(-O(L/\ell))$, since every remaining
prime exceeds $y_0$. Expectation provides one partition. The proof
never uses a hypothetical short list of essential colors for the
original tuples.

Thus a uniform power-saving estimate for this very specific
disjoint, squarefree, fixed-coefficient receiver would attack the
unrestricted frozen target. These properties are **derived at an
extremizing height** and may not be assumed in the original inventory.
This is progress on the difficult branch, not its payment.

## 3. Direct shared-factor sectors (PROVED)

Fix the greatest common divisor $d$ of all four roots and divide it out,
writing $U=X/d$. In a primitive solution every prime divides at
most two of the four roots, since a prime dividing three divides
the fourth. The six pair-gcds $g_{ij}$ are therefore pairwise
coprime. For pair factors $e_{ij}\mid g_{ij}$ write
$P=\prod_{i<j}e_{ij}$ and $D_i=\prod_{j\ne i}e_{ij}$.

For a fixed six-tuple of factors with $P\le U$, choose the roots
$i,j,k$ in order and leave the fourth root $t$ determined by the
signed equation. Besides $D_i\mid x_i$, enforce
$e_{kt}\mid \pm x_i\pm x_j$ when choosing $x_j$; the CRT modulus
for $x_j$ is $D_j e_{kt}$. When choosing $x_k$, additionally require
$e_{it}e_{jt}\mid \pm x_i\pm x_j\pm x_k$; the modulus is
$D_k e_{it}e_{jt}$, since the factors are pairwise coprime.
The three moduli are at most $P$ and their product is $P^2$.
The progression receiver gives at most $W^{O(1)} U/P^{2/3}$ tuples.
This does not suppose that the fourth root readout is smooth: dropping
that requirement only increases the count.

If $\prod g_{ij}\ge U^\kappa$ for a fixed $3/4<\kappa<1$, select
subfactors with $U^\kappa\le P\le yU^\kappa$. This is just the
first prime-factor product crossing $U^\kappa$, assigning each factor
to the edge on which its prime occurs. For $U\ge y^{1/(1-\kappa)}$ the
upper end of that range is at most $U$. Listing smooth $P$ and its
six-way coprime factorizations costs $W^{O(1)}U^{\kappa/3}$. To see the
factorization cost, assign the $\omega(P)=O(L/\ell)$ distinct primes
to six labels, with each full prime power assigned to one label.
Thus these tuples cost $W^{O(1)}U^{1-\kappa/3}$ for the fixed $d$.
If $U<y^{1/(1-\kappa)}$, the trivial $U^3$ count is at most
$W^{O(1)}U^{1-\kappa/3}$. Sum over smooth $d$, using that
$1-\kappa/3>1/3$. The large-overlap sector is globally at most
$W^{O(1)}X^{1-\kappa/3}$, strictly below $X^{3/4}$.
The primitivity is essential; shared edge factors must not be counted
as six fresh moduli without first dividing out the common core.

## 4. Endpoint and limits of the geometric receiver

At the endpoint $\delta=1/12$, even the constant upper bound
$O(X^{2/3})$ is false. Let
$k=\lfloor\log(X/2)/\log y\rfloor$ and choose $k$ distinct odd primes
at most $y$ from $P=(1+o(1))y/\log y$ available primes.
Each product is at most $X/2$, and multiplying by the unique
positive power of 2 placing it in $(X/2,X]$ is injective on these
distinct odd parts. Since $P/k\sim(\log X)^{1/2}$, Stirling gives
$
\log\binom{P}{k}=
\frac{\log X}{3}+\left(\frac23+o(1)\right)\frac{\log X}{\log\log X}.
$
Use this just as an available lower bound on $|F_X|$, not an
asymptotic for all of $F_X$. Its square already lower-bounds energy
by $X^{2/3}\exp((4/3+o(1))L/\ell)$.

A useful combined upper sector comes from prescribing both true
adjacent gaps of the additive rectangle, in intervals of widths
$H,J\ge1$. Use the primitive six-edge construction, selecting
subfactors with product $P$ near the smaller of these widths and
the full pair-gcd product (a multiplicative factor $y$ is harmless,
or select the last factor product below the threshold). Fix the
base vertex, then the two adjacent vertices. Their intervals
have widths $O(U),O(H),O(J)$, and the three appropriate congruence
moduli have product $P^2$. Assume $H,J\le O(U)$, otherwise truncate
to the physical range. CRT and progression occupancy give
$W^{O(1)}(UHJ/P^2)^{1/3}$ before charging the factor labels;
afterward this is $W^{O(1)}(UHJ/P)^{1/3}$ at fixed scales.
The record remains an actual integer rectangle, not two independent
frequency averages.

The same easy prime-support count pays any configuration for which
**three** specified roots have union radical below $X^{9/4-\epsilon}$.
Select the smooth union radical in $W^{O(1)}X^{3/4-\epsilon/3}$ ways.
For the fixed prime list, there are at most $W^{O(1)}$ exponent patterns
for the three roots: assign exponents separately to primes at most
$(\log X)^{1/2}$ (at most $O(L^{1/2})$ coordinates, each $O(L)$),
and use stars and bars for the remaining $O(L/\ell)$ total possible
coordinates and exponent sum. The fourth root is then determined.

## 5. Barriers and next test

- [Harper–Matthiesen–Shparlinski, Theorem 1.1](https://arxiv.org/html/2612.05935v1#S1.SS3)
  applies but only supplies $\Psi(X,y)^3\exp(-c L/\ell)$ at this
  smoothness. The paper keeps the optimal exponent conjectural.
  [Majeed–Shparlinski](https://arxiv.org/html/2506.22192v1#S1.SS3)
  use a materially larger logarithmic smoothness cutoff for their
  improved fourth moment.
- A short genuine modulus supplied by one root and a one-residue
  bound proportional to $(X/q)^{1/3}$ merely repay the number
  $q^{1/3+o(1)}$ of modulus labels, with no power gain.
- Even the full progression receiver does not certify the exponent.
  The genuine non-smooth digit cube $D_r=\{\sum_{j<r}b_j8^j:b_j\in
  \{0,1\}\}$ has energy $6^r$. In an arbitrary progression divide
  the step by the largest power of $8$ dividing it, fixing those
  lower digits if the intersection is nonempty. If the reduced step
  is odd, its first $8^m$ indices give distinct residues modulo
  $8^m$, with at most $2^m$ admissible residues. If its 2-adic valuation
  is 1 or 2, the last digit is determined by parity; restrict indices
  to the sole class modulo $2^{3-v_2(s)}$ passing that digit, divide
  by 8, and use the odd case. This gives $O(J^{1/3})$ occupation. An
  affine shift and dilation places the example in an even dyadic
  interval of size $\asymp 8^r$; $\log_8 6>3/4$.
- A [stronger synthetic construction](polylog-friable-energy-sieve-barrier.md)
  preserves actual long collisions and the AP bound while having
  squarefree primitive root tuples and passing all ordinary prime
  exclusions up to subpower height. It is not smooth. These proxy
  tests do not replace almost full-height positive smoothness.
- **Next falsifiable check:** count actual solutions to (2) before
  and after fixing private-prime factor splits into two comparable
  blocks. A valid CRT/dispersion receiver must provide a power
  saving *after* the split-label inventory is paid. Interval,
  gcd and finite energy ledgers are regression checks only.
