# Fixed logarithmic smoothness: all fixed exponents and higher moments

2026-12-15 UTC. This extends the [fixed-power partial proof](polylog-friable-energy-bourgain-fixed-power.md), not the acceptance exponent of the active task.

For every fixed $K>1$ and integer $s\ge2$, there is a constant
$\eta_{K,s}>0$ such that
\[
  I_{2s}(X,y):=\int_0^1\left|\sum_{n\in\mathcal S(X;y)}e(tn)\right|^{2s}dt
   \ll_{K,s} \Psi(X,y)^{2s-1}X^{-\eta_{K,s}},
 \qquad y=(\log X)^K .
\]
In particular this supplies the fixed-power form discussed in
[Harper–Matthiesen–Shparlinski, §1.3](https://arxiv.org/html/2612.05935v1#S1.SS3)
for each fixed $K>1$. There is no assertion of uniformity as
$K\downarrow1$ or of literature priority. The original $K=3/2$,
$s=2$, $X^{3/4-\delta}$ target remains open.

## 1. Inputs and slightly wider native marker range

Set $\alpha=1-1/K$ and freeze $y$ at the original height. Rankin's
Euler factor at $\alpha$ is $\exp(O_K(\log X/\log\log X))$.
Counting products of distinct primes in $(y/2,y]$ gives the
matching lower exponent at each fixed polynomial height.
Thus $\Psi(X^{b+o(1)},y)=X^{b\alpha+o(1)}$ for fixed $b>0$,
and the arbitrary progression bound is
$X^{o(1)}(Z/d)^\alpha$ for $1\le d\le Z$ at height $Z$.
The proof is exact positive divisor marking as in the earlier note
and works for nonunits as well. For $d>Z$, a residue fibre at that
height has at most one positive integer.

Use [Bourgain's arbitrary-modulus theorem](https://www.numdam.org/item/10.1016/j.crma.2007.01.019.pdf#page=3)
with $\gamma=\alpha/2$, yielding fixed $k,\varepsilon,\tau>0$.
Take
\[
 \theta=\min(1/2,3/(2k)),\quad Q=X^\theta,\quad
 N=yX^{1/k},\quad H=N^k,\quad \mathcal B=\mathcal S(N;y).
\]
Write $w$ for the true $k$-fold product representation weight
on $[1,H]$ and $P(a;d)=\sum_m w(m)e(am/d)$.
Each original smooth $m\le X$ is covered, each weight is $X^{o(1)}$
at most, and its total mass is $V=X^{\alpha+o(1)}$.

Fix any constant $\lambda\in(0,1)$. For $q\in[Q,yQ]$ and
$d\mid q$ with $d\ge q^\lambda$, let $\mu$ be the uniform
block projected to $\mathbb Z/d\mathbb Z$. For every $m\mid d$
and every fibre,
\[
 \mu(r\bmod m)\le X^{o(1)}\max(m^{-\alpha},N^{-\alpha})
                 \le X^{o(1)}m^{-2\alpha/3}.
 \tag{A}
\]
Indeed $\log m\le\log(yQ)\le (3/2)\log N$ since $k\theta\le3/2$,
and the two cases are the AP bound and the one-integer bound.
Since $d$ is polynomially large, for $m>d^{\varepsilon}$ the
right side of (A) is at most $m^{-\gamma-c}$ for a fixed $c>0$
(for example $c=\alpha/12$ for sufficiently large $X$).

## 2. The weighted theorem can keep the original decay exponent

The following independent sampling gives a loss-free weighted
version under a strict fibre margin. Set $B=1/\max_r\mu(r)$,
so $B\ge d^{\gamma+c}$ by (A) at $m=d$. In each independent
factor, include each residue $r$ independently with probability
$B\mu(r)$. Expected set size is $B$, and every large-divisor fibre
has expected size $\le Bm^{-\gamma-c}$. Simultaneously, with
probability $1-O(\exp(-d^{c'}))$ for some $c'>0$,
the random set has size $\ge B/2$ and every required fibre has
cardinality $<Bm^{-\gamma}/2$. In fact the fibre threshold
is $\ge d^c/2$, and its ratio to the expectation is at least
$m^c/2>d^{\varepsilon c}/2$; apply elementary Chernoff bounds
and a union bound over at most $d^2$ divisor/residue pairs and
the fixed number $k$ of sets.

On this event (2) of the previous note applies to the sets.
The product of the set sizes has expectation $B^k$ because
the sets for different factors are independent. On the bad event
bound the entire sum by $d^k$. Its unconditional expectation
is $B^k$ times the original normalized product sum, by linearity
and independence across factors (also when sampled residues happen
to coincide). Dividing recovers
$|P(a;d)|\ll Vd^{-\tau}$ for primitive $a$. The original
Bourgain decay exponent is preserved because the bad probability
is exponentially small. Separately, Parseval,
$0\le w(m)\le X^{o(1)}$ and true AP counting over $H$
give for all $d\mid q$
\[
 \frac1d\sum_a|P(a;d)|^2\le X^{2\alpha+o(1)}d^{-\alpha}.
 \tag{B}
\]

## 3. Higher even moments and the external benchmark

A non-small $2s$-term equality has one largest actual root
$\ge Q$; by symmetries place it last at an $O_s(1)$ cost.
It has a true smooth divisor in $[Q,yQ]$ and is uniquely
determined by the other $2s-1$ roots. As before, use the
positive product cover only on that congruence count and drop
the rest of the constraints on the marked slot. At additive
conductor $d\mid q$, bound $2s-3$ of the remaining Fourier
factors by their primitive maximum and apply (B) to two factors.
The contribution is at most
\[
 X^{(2s-1)\alpha+o(1)}q^{-1}
  \begin{cases}
   d^{1-\alpha} & d<q^\lambda,\\
   d^{1-\alpha-(2s-3)\tau} & d\ge q^\lambda.
  \end{cases}
\]
Thus after summing the $X^{o(1)}$ divisors and $Q^{\alpha+o(1)}$
smooth marks, then adding the all-small contribution,
\[
 I_{2s}(X,y)\le X^{(2s-1)\alpha+o(1)}Q^{-g_s}
                 +X^{(2s-1)\alpha\theta+o(1)},\qquad
 g_s=\min((2s-3)\tau,(1-\lambda)(1-\alpha)).
\]
When the large-conductor displayed power of $d$ is negative,
bounding it by one is enough; the formula for $g_s$ already
allows this. All the savings in the displayed estimate are
fixed positive constants. Passing from $X^{\alpha}$ to
$\Psi(X,y)$ and absorbing $X^{o(1)}$ proves the theorem.

Furthermore, Hölder between $I_2=\Psi(X,y)$ and this $I_{2s}$
gives a saving in $I_4$ equal to the above fixed saving divided
by $s-1$. If the small-root and large-conductor caps do not
bind, the ratio of the savings to the direct $s=2$ estimate
is $(2s-3)/(s-1)$, not $2s-3$. The need for a qualitatively
stronger same-marker estimate to reach $3/4-\delta$ remains.

## 4. Off-diagonal pair consequence (not a bootstrap)

For the original $K=3/2$, suppose $E(X,y)\ll X^{1-\eta}$
(the proved partial bound). For $D\in[1,X]$, let $B_D$ be any
set of $y$-smooth divisors in $[D,yD]$, and let
$r(h)$ count ordered differences of two smooth roots at height
$X$. For $h\ne0$ put $b(h)=\#\{d\in B_D:d\mid h\}$.
Then $b(h)\le X^{o(1)}$, while
$\sum_{0<|h|\le X} b(h)\ll X^{1+o(1)}D^{-2/3}$.
Cauchy gives
\[
 \sum_{\substack{0<|h|\le X}}r(h)b(h)
   \le X^{1-\eta/2+o(1)}D^{-1/3}.
\]
For $D=X^{1-3\eta/4}$ this is $X^{2/3-\eta/4+o(1)}$.
The diagonal is also at most $X^{2/3-\eta/4+o(1)}$ at that
scale: $\#B_D\cdot |\mathcal S(X;y)|\le
X^{1/3+o(1)}D^{1/3}$. This gives a genuine average pair
saving over its trivial $X^{2/3+o(1)}$ scale, but does not
amplify the energy saving by simply feeding it back into the
four-root receiver.


## 5. Sharp native-height margin with the same weighted transfer

Section 2 already removes the artificial binary-layer decay loss.
Independently, its convenient \(\theta\) can be replaced by
**any** fixed \(\theta<\theta_*=\min(1,\alpha/(k\gamma))\), where
\(0<\gamma<\alpha\) and \(k,\varepsilon,\tau\) are the constants
from the theorem at that \(\gamma\). For clarity this only changes
the admissible fibre margin, not the sampling argument.
In particular for \(\gamma=\alpha/2\) the new range approaches
\(\min(1,2/k)\).

At a genuine largest-root dyad of height \(T\), use
\(N=yT^{1/k}\) and \(q\asymp T^\theta\) up to factors of \(y\).
Let \(d\mid q\) with \(d\ge q^\lambda\) for any fixed \(\lambda>0\).
For \(m\mid d\), \(m>d^\varepsilon\), the AP cap in the \(m\le N\)
case gives \(X^{o(1)}m^{-\alpha}\).
For \(m>N\), each fibre has at most one integer and the
normalized mass is at most \(T^{-\alpha/k}X^{o(1)}\).
Since \(m\le yT^\theta\), the strict choice of \(\theta\)
gives one fixed \(c>0\) with \(\mu(r\bmod m)\le m^{-\gamma-c}\)
in both cases. All constants and subpower errors are uniform
for \(X^\zeta\le T\le X\), with fixed \(\zeta>0\) and the
original ambient cutoff \(y\). Apply §2 on this enlarged range.

The previous all-small-root term is unnecessary: classify the
largest **actual** root first into these dyads, then take its true
mark at that dyad's scale. For \(\theta<1\) and large \(T\) this mark
exists even when the root lies at the bottom of the dyad. The
conductor bound of §3 applies with \(T\) instead of \(X\) in the
powers and with \(X^{o(1)}\) losses, not with a changed smoothness
cutoff. Hence this dyad contributes
\(T^{(2s-1)\alpha-\theta g_s}X^{o(1)}\)
with \(g_s=\min((2s-3)\tau,(1-\lambda)(1-\alpha))\).
Choose \(\lambda\) small, sum the logarithmic number of dyads and
use the literal free-root bound \(X^{\zeta(2s-1)\alpha+o(1)}\)
below the smallest treated dyad. Thus any
\[
     \eta_{K,s}<\theta_*\min((2s-3)\tau,1-\alpha)
\]
can be taken in the theorem of this note. This is a quantitative
sharpening in the **same** external constants, not explicit
numerical values for \(\tau\) and not the desired energy exponent.

There is a ceiling for this generic product-supremum and complete
second-moment recipe. At prime moduli, interval sets of size
slightly above \(p^\gamma\) have every product \(o(p)\) if
\(k\gamma<1\), contradicting a uniform positive decay exponent.
Also the generic theorem as stated allows zero in the sets.
Taking sets of size \(\asymp p^\gamma\) strictly above \(p^\gamma\)
and containing zero makes the average normalized Fourier sum over
nonzero frequencies at least \(\gg p^{-\gamma}\): the contribution
is the probability of a zero product minus the probability of
a nonzero product divided by \(p-1\).
Therefore \(k\gamma\ge1\) and \(\tau\le\gamma\) for the exact
theorem inputs used here. At \(K=3/2\) and \(s=2\), the above
recipe permits at most \(1/(3k)\le1/12\) in the saving.
Even interpolating any \(s\ge3\) with \(I_2\) permits at most
\((1/3)(2/3)/(s-1)\le1/9\).
These are limits of this specific recipe; they do not bound the
cancellation at an actual smooth unit stock.
