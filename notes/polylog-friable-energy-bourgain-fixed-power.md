# A fixed-power bound for logarithmically smooth additive energy

2026-12-15 UTC · `L-goldbach-polylog-friable-dyadic-additive-energy`

**Proved below with a classical external theorem (independently
cross-checked); not the frozen question.** For some absolute $\eta>0$,
\[
 E^+(\mathcal S(X;(\log X)^{3/2}))\ll X^{1-\eta}.
\]
Here $\mathcal S(X;y)=\{1\le n\le X:P^+(n)\le y\}$ and energy
counts ordered integer quadruples satisfying $a+b=c+d$. The
requested $E^+(F_X)\ll X^{3/4-\delta}$ with a fixed $\delta>0$
remains open. This is a mathematical write-up, not a Lean proof;
the finite CI checks do not verify the analytic theorem.

For comparison, Harper–Matthiesen–Shparlinski
[Theorem 1.1 and §1.3](https://arxiv.org/html/2612.05935v1#S1.SS3)
give a subpower saving over the trivial cube of the smooth count
on this range and explicitly distinguish that from a fixed power
of $X$. Our argument checks the assumptions of the classical
arbitrary-modulus product estimate and keeps the fourth root
unweighted. This is a comparison to the cited benchmark, not a
claim of literature priority.

## 1. Two elementary inputs

Fix $y=(\log X)^{3/2}$ throughout. In the notation $X^{o(1)}$ all
exponents tend to zero as $X\to\infty$, uniformly over the indicated
residues and moduli; constants such as $k$ below are fixed first.
[Rankin and the arbitrary progression receiver](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
give
\[
 \Psi(Z,y)\le X^{o(1)}Z^{1/3},
 \quad \#\{u\le Z:P^+(u)\le y,\ u\equiv r\bmod m\}
 \le X^{o(1)}(Z/m)^{1/3}\quad (1\le m\le Z).
 \tag{1}
\]
For the second bound there are at most $J=\lceil Z/m\rceil$ consecutive
indices. Divide by the common gcd of residue and modulus; in the
nonempty case it is smooth, and the reduced numbers are coprime
to the reduced step. Each reduced number $\ge J$ has a smooth
divisor in $[J,yJ]$ coprime to the reduced step. Each divisor marks
at most one index; smaller reduced numbers cost $\Psi(J,y)$.
In particular there is no unit condition on the original residue.
The Rankin factor at $1/3$ is $\exp(O(\log X/\log\log X))$
by the standard Chebyshev upper bound on primes.

For any fixed $b>0$ and $Z=X^{b+o(1)}$, also
$\Psi(Z,y)=Z^{1/3}X^{o(1)}$ in the two-sided logarithmic sense.
For the lower bound use products of $\lfloor\log Z/\log y\rfloor$
distinct primes in $(y/2,y]$. The prime number theorem and
$\binom{m}{\ell}\ge (m/\ell)^\ell$ give the lower exponent $1/3$.
For every fixed $k$, the ordered $k$-fold divisor count is
$\tau_k(n)=X^{o(1)}$ as an upper bound uniformly for
$1\le n\le X^{1+o(1)}$, by
$\tau_k(n)\le \tau(n)^{k-1}$ and the usual divisor bound.

## 2. Arithmetic dispersion of an enlarged genuine smooth inventory

Use [Bourgain, C. R. Math. 344 (2007), Theorem 2, p. 351](https://www.numdam.org/item/10.1016/j.crma.2007.01.019.pdf),
also [Bourgain–Garaev, Lemma 1](https://arxiv.org/html/1309.1124#S3).
In the form used here, fixing $\gamma>0$ gives constants
$k\in\mathbb N$ and $\epsilon,\tau>0$. For arbitrary large integer
$d$ and sets $A_i\subseteq\mathbb Z/d\mathbb Z$, if all their fibres
over every $m\mid d$, $m>d^\epsilon$, have size $<m^{-\gamma}|A_i|$,
then for $(a,d)=1$,
\[
 \left|\sum_{x_1\in A_1,\ldots,x_k\in A_k}
 e(a x_1\cdots x_k/d)\right|\ll d^{-\tau}\prod_i|A_i|,
 \qquad e(t)=\exp(2\pi i t).
 \tag{2}
\]
We use $\gamma=1/6$, take $0<\epsilon<1$ (decreasing it only
strengthens the hypothesis), and ensure $|A_i|>d^{1/6}$ if using
the Bourgain–Garaev wording: the strict fibre condition at $m=d$
already implies it for nonempty $A_i$. The sets are **not**
required to consist of units, and the modulus is not restricted
to a bounded number of prime factors.

Let $\theta=1/(2k)$, $Q=X^\theta$, $N=yX^{1/k}$, and
$\mathcal B=\mathcal S(N;y)$. Every $y$-smooth $n\le X$ is a
product of exactly $k$ members of $\mathcal B$ including possible
$1$ factors. Indeed, assign successive prime factors with multiplicity
to the factor of smallest current logarithm. Just before each
assignment its logarithm is $\le(\log X)/k$, so after it the
factor is $\le N$. All products in this enlarged inventory are
real smooth numbers up to $H=N^k=Xy^k$. Let $\omega(u)$ count
their representations and set
\[
 P(a;d)=\sum_{u\le H}\omega(u)e(au/d),\qquad
 V=\sum_u\omega(u)=|\mathcal B|^k=X^{1/3+o(1)}.
\]
Pointwise, $\omega(u)\ge1$ on the original smooth set and
$\omega(u)\le \tau_k(u)\le X^{o(1)}$ everywhere.

For $q\in[Q,yQ]$ and $d\mid q$, let $\mu$ be the probability
measure obtained by pushing forward the uniform measure on $\mathcal B$
to $\mathbb Z/d\mathbb Z$. Since $d\le yQ<N$, for any $m\mid d$
equation (1) and the lower count for $\mathcal B$ give
$\mu(r\bmod m)\le X^{o(1)}m^{-1/3}$. To apply (2) to weights,
write $\mu$ as a sum of binary digit layers $2^{-j}1_{A_j}$
using the nonnegative binary expansion of each residue weight.
The tail after $j=\lceil 2\log_2 d\rceil$ has total mass $\le d^{-1}$.
Discard layers of mass $2^{-j}|A_j|<d^{-\nu}$, with
$0<\nu<\epsilon/24$ fixed. Their total mass is
$O(d^{-\nu}\log(2d)+d^{-1})$. On every unremoved layer,
\[
 \frac{|A_j\cap(r\bmod m)|}{|A_j|}
 \le d^\nu \mu(r\bmod m)
 \le d^\nu X^{o(1)}m^{-1/3}<m^{-1/6}\qquad(m>d^\epsilon).
\]
The last inequality is uniform when $d\ge\sqrt q$, as these
$d$ exceed $X^{\theta/2}$. Apply (2) to each ordered $k$-tuple
of unremoved layers and add the (factorised) masses. The missing
part of the full probability product has total mass at most $k$
times the discarded mass. Thus with some
$0<\tau_0<\min(\tau,\nu,1/6)$,
\[
 |P(a;d)|\ll Vd^{-\tau_0}\quad((a,d)=1,\ d\ge\sqrt q).
 \tag{3}
\]
This step estimates Fourier sums of the enlarged inventory only.
It does not assert a pointwise comparison of arbitrary Fourier
sums with the original smooth indicator.

For any $d\mid q$, put $w_d(r)=\sum_{u\equiv r\bmod d}\omega(u)$.
Using the *upper* bound for $\omega$ and (1) on the entire enlarged
height $H$, $\max_r w_d(r)\le X^{1/3+o(1)}d^{-1/3}$. Therefore
\[
 \frac1d\sum_{a\bmod d}|P(a;d)|^2
   =\sum_r w_d(r)^2
   \le (\max_r w_d(r))V\le X^{2/3+o(1)}d^{-1/3}.
 \tag{4}
\]
This includes the zero residue and $d=1$.

## 3. A genuine fourth-root marker and exact conductor sum

Solutions with all four roots $<Q$ cost
$\Psi(Q,y)^3\le X^{\theta+o(1)}$. Otherwise permute the two
sides and swap inside a side, at a cost at most four, so that
$x_4$ is a largest root. It has a divisor $q\in[Q,yQ]$,
obtained by taking the first prime-factor prefix reaching $Q$.
The actual fourth value is completely determined by the first
three. Discarding all constraints on that determined value
except $x_1+x_2-x_3\equiv0\bmod q$ only increases the count.
For each marked $q$ the resulting original triple count is
bounded by
\[
 \sum_{\substack{u,v,w\le H\\u+v-w\equiv0\bmod q}}
    \omega(u)\omega(v)\omega(w)
 =\frac1q\sum_{a\bmod q}P(a;q)^2\overline{P(a;q)}.
 \tag{5}
\]
The domination is on **nonnegative integer counts**; no fourth
weight and no Fourier pointwise domination are used.

A frequency modulo $q$ has a unique additive conductor
$d=q/\gcd(a,q)$, including the zero frequency of conductor one.
At fixed $d$, reducing the frequency yields precisely the
primitive frequencies modulo $d$. By (3)–(4), bounding one factor
by its primitive maximum and the other two using their complete
second moment gives for the absolute contribution
\[
 \begin{cases}
  X^{1+o(1)}q^{-1}d^{2/3},&d<\sqrt q,\\
  X^{1+o(1)}q^{-1}d^{2/3-\tau_0},&d\ge\sqrt q .
 \end{cases}
\]
Since $\tau_0<1/6$, either is $O(X^{1+o(1)}q^{-1/3-\tau_0})$.
The number of conductors is $X^{o(1)}$. The number of possible
smooth markers $q$ is at most $\Psi(yQ,y)\le X^{o(1)}Q^{1/3}$.
Summing (5) and the small sector gives
\[
 E^+(\mathcal S(X;y))\ll X^{\theta+o(1)}
     +X^{1+o(1)}Q^{-\tau_0}\ll X^{1-\eta},
 \qquad \eta=\theta\tau_0/2>0.
\]
The last absorption uses $\theta\le 1/2$. Since
$|F_X|=X^{1/3+o(1)}$, this is also a fixed power saving over
$|F_X|^3$. For the even dyadic lower exponent, take distinct odd
top-prime products $\le X/2$ and multiply each by a power of
two into $(X/2,X]$; the odd parts distinguish the outputs.

## 4. What the argument does not establish

The product theorem supplies an unspecified small loss exponent;
the above does not show $\eta>1/4$. More fundamentally, if we
could bound (5) by its random-residue principal scale $V^3/q$,
summing the true possible markers would give
$X^{1+o(1)}Q^{-2/3}$. This alone needs $Q=X^\theta$ with
$\theta>3/8$ to beat $3/4$. For such a modulus the total
available fibre entropy of a product of small positive factors is
less than one per modulus logarithm: the generic fibre-only
hypothesis in (2) cannot suffice by itself. On prime $d$,
take short intervals $A_i=[1,\lceil 2d^\gamma\rceil]$; their
product phases approach one if $k\gamma<1$, even though the
required nontrivial fibres are small. Genuine smooth factor
dispersion or a different incidence mechanism is therefore
needed, not merely repeating (2) in independent blocks.

Next falsifiable test: average the **signed** nonprincipal
part of (5) over native smooth $q$ at scales $\theta>3/8$,
with all coefficients, conjugations and primitive moduli kept
intact. An estimate that bounds absolute values only by the
maximum possible Fourier coefficient or only by square-root
Jacobi bounds is not equivalent to this signed estimate.
