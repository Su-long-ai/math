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

## 6. The saturated conductor cap and fixed higher moments

Here take \(K=3/2\), so \(\alpha=1/3\), and keep **one fixed**
choice \((k,\varepsilon,\tau)\) from the same arbitrary-modulus
theorem at \(\gamma=1/6\). Write
\[
 \theta_*=\frac{\alpha}{k\gamma}=\frac2k,\qquad
 c=1-\alpha=\frac23,\qquad n=2s-3,\qquad
 a=n\tau,\qquad p=(2s-1)\alpha .
\]
For every fixed \(s\ge2\) there is a fixed \(\zeta_s>0\) such that
\[
          I_{2s}(H,y)\ll H^{p-\theta_*\min(a,c)-\zeta_s}
                   \qquad (y\asymp(\log H)^{3/2}).            \tag{22}
\]
Constants depend on the fixed cutoff multiplier and on the fixed
parameters; the saving can be chosen independently of that
multiplier. This improves the benchmark in §5 for these same
external constants, including at saturation \(a=c\). For \(s=2\)
the non-saturated argument below is the direct fourth-moment
[inverse bootstrap](polylog-friable-energy-inverse-bootstrap.md),
not a new gain over that argument. The higher-order conclusion and
the treatment of the saturated cap do not claim to beat every
later inverse iteration or to give any numerical clock endpoint.

The set theorem permits nonunits. Its fixed number of factors has
\(k\ge7\) at this \(\gamma\): otherwise take prime moduli and all
sets \([1,\lfloor q^{1/6}\rfloor+1]\). They satisfy the fibre
test, whereas the mean of their positive product divided by \(q\)
is \(o(1)\) for \(k<6\), and is \(2^{-6}+o(1)\) for \(k=6\).
Since \(|e(v)-1|\le2\pi |v|\), frequency \(1\) would contradict a
power decay. In particular \(\theta_*<1\).

### Slightly exceeding the fibre-margin scale

Put \(Q=H^\theta\) and keep the true positive product inventory:
\(k\) genuine factors up to \(yH^{1/k}\), with product weights
\(w\) at physical heights at most \(Hy^k\). Their mass is
\(\mathcal M=H^{\alpha+o(1)}\) and \(w\le H^{o(1)}\). For \(d\mid q\)
and real \(q\in[Q,yQ]\), let \(\mu\) be the uniform factor
stock pushed to \(\mathbb Z/d\mathbb Z\). The AP bound and the
one-integer bound beyond the factor height give
\[
       \mu(u\bmod m)\le H^{o(1)}
              m^{-\min(\alpha,\alpha/(k\theta))}
                         \qquad(m\mid d).
\]
If \(\theta<\theta_*\) with fixed margin, use §2 unchanged and
write \(\tau'=\tau\). Otherwise take
\(\theta=\theta_*(1+\ell)\), where \(\ell>0\) is a sufficiently
small fixed constant, and put \(\tau'=\tau-k\ell>0\).
For any fixed lower conductor scale \(d\ge q^\lambda\),
mix \(\mu\) with the uniform probability \(\nu_d\):
\[
   \widetilde\mu=d^{-\ell}\mu+(1-d^{-\ell})\nu_d.
\]
Because \(m\le d\), the first term gains \(m^{-\ell}\).
Its fibre exponent is at least \(\gamma/(1+\ell)+\ell\)
up to the subpower error, strictly greater than \(\gamma\).
The uniform term has exponent 1. For \(m>d^\varepsilon\)
the margin survives the error, for the fixed \(\ell,\lambda\)
and all sufficiently large \(H\). Both probabilities therefore
satisfy the weighted transfer in §2. Now expand
\(\mu=d^\ell\widetilde\mu-(d^\ell-1)\nu_d\) multilinearly
in the \(k\) factors. Apply that transfer to **every** mixed
term, including those containing \(\nu_d\); such terms are not
asserted to vanish at composite nonunit conductors. The sum
of the absolute coefficients is at most \(2^k d^{k\ell}\).
Consequently the primitive additive coefficient of the same
physical product stock is \(O(\mathcal M d^{-\tau'})\) on this range.
No random replacement of the original smooth roots is made.

### Three positive conductor bounds

Use the actual largest root as the genuine \(q\)-marked root,
uniquely determined by the other \(2s-1\) roots. Use the positive
product overcover **only** on their congruence count and do not
identify a Fourier sum of original roots with the larger one.
For the \(n=2s-3\) primitive factors put \(a'=n\tau'\).
Keep one fixed large-conductor threshold \(q^{\lambda_0}\).
For \(d\ge q^{\lambda_0}\), the complete Parseval second
moment has its literal physical equality part
\(D_0=\sum_u w(u)^2\ll H^{\alpha+o(1)}\) and its ordered
nonzero part
\[
 C_d=\sum_{\substack{u\ne v\\d\mid u-v}}w(u)w(v).
\]
Take \(\theta\) in a fixed neighbourhood of \(\theta_*\) with
\(\theta\ge\theta_*/2\). All these actual smooth conductors
are at least \(H^{\theta_*\lambda_0/2}\). The previously proved
[true gap-pair bound](polylog-friable-energy-smooth-gap-pairs.md#statement),
used at the enlarged physical product height with the same
cutoff, gives
\[
        \sum_{\substack{d\ {\rm smooth}\\d\ge Q^{\lambda_0}\\
                         d\le yQ}} C_d\ll H^{2\alpha-\delta+o(1)}
\]
with one fixed \(\delta>0\) depending on the lower scale, not on
\(\theta\) in this range. Divide the conductors into ordinary
dyads or use the smooth-divisor truncation in that theorem.
The \(w\)'s cost only \(H^{o(1)}\). This input is from the old
fixed-power proof and is not derived from (22).

For fixed \(d\), the number of actual marks divisible by \(d\)
is at most \(H^{o(1)}(Q/d)^\alpha\), by their actual smooth
cofactors, with the factor \(y\) absorbed at the upper boundary.
Thus the large-conductor off-diagonal contribution, including
\(1/q\) and \(d\) from the original coefficient and Parseval,
is at most
\[
 H^{n\alpha+o(1)}Q^{-c}
                 \sum_{d\ge Q^{\lambda_0}} d^{c-a'} C_d
 \ll H^{p-\delta+o(1)} Q^{-\min(a',c)}.                       \tag{23}
\]
The large-conductor physical diagonal, using divisor-many
conductors for each actual \(q\), costs
\[
                  H^{p-\alpha+o(1)}Q^{\alpha-\min(a',1)} .
                                                               \tag{24}
\]
This includes every possible additive conductor, not only its
unit-coordinate cases. Below \(q^\lambda\), bound all the \(n\)
remaining factors trivially, and use the ordinary complete
second moment. After summing the true marks this gives
\(H^{p+o(1)}Q^{-c(1-\lambda)}\).
In the middle \(q^\lambda\le d<q^{\lambda_0}\), use the
primitive estimate and the same ordinary second moment;
the bound is
\[
                  H^{p+o(1)}Q^{-c+\lambda_0(c-a')_+}.         \tag{25}
\]
The words with every root below the marker threshold cost
\(H^{p\theta+o(1)}\) by the literal free-root count. For
\(\theta\) close to \(\theta_*\le2/7\) this is strictly below
the target benchmark.

### Strictness in the two regimes

* If \(a<c\), take a fixed \(0<\lambda_0<(c-a)/(2c)\), use
  \(\theta<\theta_*\), \(\lambda=\lambda_0\) and \(\tau'=\tau\).
  There is no middle band. At the limiting marker scale,
  the small-conductor saving is strictly greater than
  \(\theta_*a\). So are the respective gaps in (23) and
  (24), by \(\delta>0\) and \(\alpha(1-\theta_*)>0\).
  Take a fixed \(\theta<\theta_*\) sufficiently close, leaving
  fixed power slack.
* If \(a\ge c\), take a fixed
  \(0<\lambda_0<c/(8nk)\) **before** choosing \(\ell\),
  then \(\theta=\theta_*(1+\ell)\) and
  \(\lambda=\ell/4<\lambda_0\). The low-conductor saving
  \(\theta c(1-\lambda)\) exceeds \(\theta_*c\).
  Because \((c-a')_+\le nk\ell\), (25) gives a strict
  saving beyond \(\theta_*c\) as well, for small fixed
  \(\ell>0\). In (23) the old positive \(\delta\) was
  obtained with the fixed \(\lambda_0\), so continuity as
  \(\ell\) decreases gives strict room even at \(a=c\).
  The diagonal (24) has positive limiting room
  \(\alpha(1-\theta_*)\) or more.

After absorbing the subpower errors this proves (22). For the
**fixed constants in §5**, its fourth-moment interpolation
benchmarks from individual even orders were
\(\theta_*\min((2s-3)\tau,c)/(s-1)\); their positive maximum
is attained at a finite \(s\), since they tend to zero.
Applying (22) at such an order strictly improves that
benchmark via the same interpolation with \(I_2\). This does
not compare to arbitrary later iterations of the
inverse-bootstrap argument, nor give numerical values for the
gain or prove S01.

## 7. Factorized conductor moments in the padded receiver

Keep the same \(K=3/2\), \(\gamma=1/6\), and the same \(k,\tau\)
as in §6. Suppose the existing frozen full-stock energy estimate is
\(I_4(H,y)\ll H^{1-\eta+o(1)}\), \(0<\eta<1/4\); we may use
\(\eta\ge\theta_*\tau\) by the strict fourth-moment improvement
in the [inverse bootstrap](polylog-friable-energy-inverse-bootstrap.md).
For a fixed integer \(j\ge2\), put
\[
 B=\frac{(1-1/j)\eta}{4-3\eta},\qquad
 a=(2s-3)\tau,\qquad n=2s-3,\qquad c=\frac23 .
\]
For every fixed \(s\ge3\) the gain below \((2s-1)/3\) in \(I_{2s}\)
can be any fixed number strictly below
\[
 G_s(\eta,j)=
 \begin{cases}
  \theta_*(a+B), & a+B\le c,\\[2mm]
  \displaystyle \theta_*c\left(1+\frac{a+B-c}{nk}\right),
          & a+B>c .
 \end{cases}                                                   \tag{26}
\]
In particular a gain strictly below \(G_s(\eta,j)/(s-1)\)
feeds back into the same frozen fourth moment. The \(j\to\infty\)
value of \(B\) is interpreted only through strict bounds and a
sufficiently large **fixed** \(j\). No lower bound for the
external \(\tau\) is supplied.

### Complete moments on the same conductor bank

Use the actual positive product polynomial \(P\) of §6, and mark
the actual largest root by a divisor \(q\in[Q,yQ]\), \(Q=H^\theta\).
The original equality determines that root from the other
\(2s-1\) physical roots. We use a positive product overcover of
the other slots in the marked congruence, not a pointwise
comparison of Fourier polynomials.

At fixed \(D\asymp d\), apply the primitive bound for \(n\)
factors, leaving the same two factors for the actual complete
second moment. The
[factorized conductor bound (1)](polylog-friable-energy-factorized-conductor-second-moment.md)
is on that entire moment over actual smooth \(d\asymp D\),
including its physical diagonal and all nonunit cases:
\[
 \sum_{d\asymp D}\frac1d\sum_{u\bmod d}|P(u;d)|^2
             \ll H^{2/3+o(1)}D^{-B} .
\]
It applies with the cutoff fixed, for polynomial \(D\) up to
\(H^{1/3}\), to the same positive polynomial of support
height \(H^{1+o(1)}\) and subpower weights. Its proof uses the
assumed previous \(\eta\) at shorter polynomial heights.
For each actual \(d\), there are at most
\(H^{o(1)}(Q/D)^{1/3}\) allowed multiples \(q\), by counting
their genuine smooth cofactors. Thus for \(d\ge q^\lambda\),
with fixed \(\lambda>0\), the contribution at \(D\) is bounded by
\[
          H^{p+o(1)}Q^{-c}D^{c-a'-B},
          \qquad p=\frac{2s-1}{3},\quad a'=n\tau'.                \tag{27}
\]
The factor \(D/Q\) in this ledger is from the complete sum
at actual conductor \(d\) and the original \(1/q\). The
genuinely small conductors cost \(H^{p+o(1)}Q^{-c(1-\lambda)}\)
as before, without invoking the factorized estimate.
Consequently the gain is any strict margin below
\(\theta\min(a'+B,c)\), taking \(\lambda\) sufficiently small
and fixed, and then \(H\) sufficiently large.
The all-small physical roots cost \(H^{p\theta+o(1)}\), which
is smaller since every chosen \(\theta<1/3\) and the gain
is at most \(2/9\).

For \(a+B\le c\), take \(\theta<\theta_*\) and approach it
with strict fibre margin. Otherwise take
\(\ell=(a+B-c)/(nk)\), \(\theta=\theta_*(1+\ell)\)
and \(\tau'=\tau-k\ell\) by §6. This use of padding is allowed:
\(0<\ell<\tau/k\), \(\tau'=(c-B)/n>0\), and
\(\theta< (2/7)(1+1/42)<1/3\), using \(k\ge7\) and
\(\tau\le1/6\). The fibre inequality in §6 has strict margin
for any such fixed \(\ell\) and fixed \(\lambda>0\); the
separate smallness conditions there were for its former
three-band ledger. Now \(a'+B=c\), and (27) and the
small-conductor term prove (26). A logarithmic sum of dyads
is absorbed by the fixed slack. Neither the fourth-moment
feedback nor this padding changes the clock's inventory or
its normalizer.

### A strict comparison in the saturated range

For \(a\ge c\), (26) with \(j>4/(3\eta)\) strictly improves
the §6 **one uniform high-band saving** receiver, even if
its middle/high split is reselected and the uniform
off-diagonal saving is taken as large as that bound can
possibly allow. Here is a direct comparison rather than
an estimate of an unspecified constant in the old proof.

On the original product stock, \(\sum_{d\asymp D}C_d
\ge H^{2/3-o(1)}D^{-1/3}\) at each fixed polynomial
\(D=H^\kappa\) used there. Indeed, take at least
\(D^{1/3-o(1)}\) odd smooth integers \(\le D\), and
multiply each by a power of 2 to put it in \([D,2D)\).
This is injective by the odd part. For each resulting
actual \(d\), take ordered, distinct smooth multiples
\(d u,d v\le H\). There are
\((H/D)^{2/3-o(1)}\) such pairs, and each physical root
has product-cover weight at least one. Thus a uniform
off-diagonal saving \(\delta\) in (23), with high band
starting at \(Q^{\lambda_0}\), is at most
\(\theta\lambda_0/3\) (use the first actual dyad).
This is only a ceiling on that complete congruence sum;
it is not a lower estimate for the desired energy.

Write \(\theta=\theta_*(1+\ell)\),
\(C=1+(a-c)/(nk)\), and \(R=nk\ell-(a-c)=c-a'\).
For \(R\le0\), the old gain is at most the principal
\(\theta c\le\theta_* Cc\), strictly below (26).
For \(R>0\), the middle-band and uniform high-band terms
of §6 bound its gain from above by the smaller of
\(\theta(c-\lambda_0 R)\) and \(\theta(c-R+\lambda_0/3)\).
These two affine bounds give, even with arbitrary split,
\[
             G_{\rm old}\le
             \theta\left(c-\frac{R^2}{R+1/3}\right).
\]
Since \(\theta/\theta_*=C+R/(nk)\), for \(0<R\le B\)
this is strictly less than (26). For \(R>B\) the
difference is still strictly positive: \(C\ge1\) and
\[
  \frac{C R}{R+1/3}>\frac{B}{B+1/3}>2B
          >\frac{\tau}{k}\ \ge\ \frac{c}{nk}.
\]
Here \(B<1/6\) and \(B>\eta/4\ge\theta_*\tau/4=\tau/(2k)\).
The strict comparison extends to the compact parameter
range \(0\le\ell\le\tau/k\) used for this budget, so it
leaves fixed slack when choosing a valid exponent.
This comparison does not rule out other bounds on the
off-diagonal sum with a varying saving at each \(D\), or
a new estimate using how actual fourth-root marks weight
the conductors. Nor does it give a numerical endpoint for
any specific prime-clock range or prove S01.

## 8. Fejér packets for a true popular-difference band

Fix \(V^\kappa\le H\le V\) with \(\kappa>0\) fixed, and keep the
cutoff \(y\ll(\log V)^{3/2}\) frozen. Let \(A\) be any actual
subset of the \(y\)-smooth integers in \([1,H]\), \(N=|A|\), and
\(F(\theta)=\sum_{a\in A}e(a\theta)\), \(e(t)=e^{2\pi i t}\).
Write \(E=\int_{\mathbb T}|F|^4\) and
\(r(h)=\#\{(a,b)\in A^2:a-b=h\}\). Take the actual dyadic band
\[
 D=\{0<h<H:R\le r(h)<2R\},\quad M=|D|>0,\quad
 J=\sum_{h\in D}r(h).
\]
One may keep any specified subfamily of these real differences. Use
\(G(\theta)=\sum_{h\in D}e(h\theta)\); then
\(J=\int_{\mathbb T}|F|^2\overline G\) with no modular aliases and
no \(h=0\) in \(D\). A dominant band in the estimates below means
\(E\le H^{o(1)}R^2M\); the integral bounds themselves require no
dominance hypothesis.

For integers \(q,W\ge1\) and any center \(\theta_q\), let
\[
 \Omega_q=\{\theta:\|q(\theta-\theta_q)\|_{\mathbb T}
                           \le 1/(4W)\},\qquad U_q=\min(W,1+H/q).
\]
With all integrals in normalized circular measure, one has
\[
 \int_{\Omega_q}|G|^2
 \ll \frac{M}{W}
   \min\left(M,\ U_q,\ H^{o(1)}\frac NR U_q^{1/3}\right).       \tag{28}
\]
For a set of at most \(\Lambda\) **distinct positive integer** moduli
with this common \(W\), and one center per modulus,
\[
 \int_{\bigcup_q\Omega_q}|G|^2
           \ll \frac{\Lambda M+H^{o(1)}M^2}{W}.                \tag{29}
\]
The centers and the set of moduli can be chosen from the actual
band. Repeating the same \(q\) with several centers is not free in
(29).

For the proof, the normalized Fejér kernel
\[
 K_W(u)=\left|W^{-1}\sum_{j=0}^{W-1}e(ju)\right|^2
\]
is at least \(1/2\) on \(\|u\|\le1/(4W)\), by rotating the
terms by their middle phase. Its Fourier coefficients are at most
\(1/W\), supported on \(|j|<W\). Majorize the mask by
\(2K_W(q(\theta-\theta_q))\). After integration the **literal**
difference \(h_1-h_2\) must be \(qj\); the center contributes a
unit phase, which is bounded in absolute value. For fixed \(h_1\),
the possible \(h_2\)'s lie in one actual progression of \(O(U_q)\)
indices. On any such progression \(P\),
\[
 R|D\cap P|\le\sum_{h\in P}r(h)
   \le N\,U_q^{1/3}H^{o(1)}.
\]
The last bound fixes a genuine endpoint and applies the
[arbitrary progression receiver](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
to the other, including nonunit steps. This proves (28). For
(29), sum the nonnegative kernel majorants before estimating:
\(h_1=h_2\) contributes \(O(\Lambda M/W)\), while each nonzero
\(\Delta=h_1-h_2\) occurs for at most \(\tau(|\Delta|)=H^{o(1)}\)
distinct \(q\) since \(q\mid\Delta\). This pays the nonzero term
without counting a menu of centers.

### Strict comparison on the same receiver

For any of these masks \(\Omega\), its removal from the **actual**
\(J\) costs at most
\[
 \left|\int_\Omega |F|^2\overline G\right|
 \le\int_\Omega |F|^2|G|
 \le E^{1/2}\left(\int_\Omega |G|^2\right)^{1/2}.              \tag{30}
\]
In particular an \(L\)-mask sum of individual square bounds costs
\(\sqrt L\), not \(L\), here. At the illustrative dominant exponents
\(E=H^{.75+o(1)}, R=H^{.22+o(1)}, M=H^{.31+o(1)}\),
the real target scale is \(J=H^{.53+o(1)}\).

* For \(q\asymp H^{.6}\), \(W=\lfloor H^{.18}\rfloor\),
  (28) and (30) cost at most \(H^{.526666\ldots+o(1)}\).
  Direct area gives \(\int_{\Omega_q}|G|^2\ll M^2/W\) and
  would require \(W>M\) with a fixed margin. The bare Fejér
  alternative \(M\min(M,W,1+H/q)/W\) gives only \(O(M)\) here,
  i.e. no fixed saving in (30).
* For distinct \(q\asymp H^{.6}\), \(W=\lfloor H^{.36}\rfloor\),
  and \(\Lambda\le H^{.35}\), (29) gives at most
  \(H^{.30+o(1)}+H^{.26+o(1)}\) for the square integral, hence
  \(H^{.525+o(1)}\) in (30). The union can have measure of order
  \(\Lambda/W\) (average over independent uniform centers to
  see this). At \(\Lambda\asymp H^{.35}\), the area estimate for
  the square integral has exponent \(.61\), and summing (28)
  separately has exponent \(.533333\ldots\); neither beats the
  full Parseval scale \(.31\).

These are examples of strict increments, not endpoints or a cover
of the actual spectrum. The earlier
[prime-numerator bounds](polylog-friable-energy-strict-singleton-band-feedback.md#22-true-second-moment-control-of-ordinary-amplitudes-on-numerator-progressions)
estimate the original \(|F|^2\) on sampled prime sites. Here the
controlled object is \(G\) from the whole true nonzero-difference
band, on continuous periodic angular masks. If the removed part
costs at most \(J/2\), the remaining signed integral still implies
\[
  (J/2)^4 \le N^2 E\int_{\mathbb T\setminus\Omega}|G|^4,
\]
by Hölder with exponents \(2,4,4\) for \(|F|,|F|,|G|\).
All comparisons are pointwise at the original stock and height;
dividing by a common positive original normalizer does not change
them. They do not bound the remaining tail, decompose physical
cross-coprime words by angle, or prove S01.

### Automatic cover from fine phase contacts of the same band

For \(M\ge2\), count only **unequal** true difference labels:
\[
 p_W(\theta)=
 \frac{\#\{(h,h')\in D^2:h\ne h',\
               \|(h-h')\theta\|_{\mathbb T}\le 1/(4W)\}}{M(M-1)},
 \qquad S_\tau=\{\theta:p_W(\theta)\ge\tau\},\quad 0<\tau\le1 .
\]
There is a menu of \(O(\tau^{-1}\log(2H))\) distinct integers
\(q=|h-h'|\) from this very \(D\) for which the zero-center packets
\(\Omega_q\) from (28) cover **all** of \(S_\tau\). In particular
(29) and (30) give
\[
 \int_{S_\tau}|F|^2 |G|
 \ll \left(\frac{EM}{W}
         \left(\tau^{-1}\log(2H)+H^{o(1)}M\right)\right)^{1/2}.     \tag{31}
\]

To construct the menu, give \(q\) the probability with which it
arises from a uniform ordered unequal pair in \(D^2\). At each
\(\theta\) the probability that its packet covers \(\theta\) is
exactly \(p_W(\theta)\). The packets for all candidate \(q\le H\)
have \(O(H^2)\) boundary points in total. Partition the circle
into the intervening open arcs and the boundary singletons.
Membership in every closed packet is constant on each such
cell. At any step, average over the above probability law: one
actual \(q\) covers at least a \(\tau\) fraction of the remaining
cell representatives in \(S_\tau\). Previously chosen \(q\)'s
cover none of the remaining representatives. After
\(O(\tau^{-1}\log(2H))\) steps no such cells remain. This
deterministic cover keeps one center per actual integer \(q\);
there is no assumption on rational approximability of the
angles in \(S_\tau\).

At the same dominant exponents \(E=H^{.75+o(1)},R=H^{.22+o(1)}\),
\(M=H^{.31+o(1)}\), choose \(W=\lfloor H^{.36}\rfloor\) and
\(\tau=H^{-.34}\). The cost in (31) is \(H^{.52+o(1)}\), a
power \(.01\) below \(J\). Every nonzero integer difference of
labels has uniform phase under circular measure, so
\(\int_{\mathbb T}p_W=1/(2W)\) exactly. The resulting Markov
measure bound \(1/(2W\tau)=H^{-.02+o(1)}\) alone is insufficient
for this receiver by direct area: the square bound available
from it has exponent \(.60\), larger than the full Parseval
scale \(.31\). The actual pair-weighted cover, not that measure
bound, supplies the saving.

For a finite check take \(H=262144\), \(y=88\), the complete
squarefree smooth subset of \([1,H]\), and the entire positive band
\(256\le r(h)<512\). Enumerating squarefree products of the primes
at most \(88\) and then the positive differences gives \(N=7117\)
and \(M=11574\). For \(W=89\) and \(\theta=1/71\), the contact
test is precisely \(h=h'\bmod 71\); the residue counts give
\(1{,}986{,}640\) ordered unequal contacts and
\(p_W=1{,}986{,}640/133{,}945{,}902>H^{-.34}\).
This angle is outside all zero-center packets with
\(q\le\lfloor H^{.34}\rfloor=69\); all those inequalities
are strict in a neighborhood. It is not an extreme-amplitude
example: Parseval on the 71 residues, excluding the constant
frequency, gives
\[
 |G(1/71)|^2
 \le 71(1{,}986{,}640+11574)-11574^2
 =7{,}915{,}718 < M^2/16 .
\]
This check only separates the finite angular mechanisms; it
does not witness a dominant band at the illustrative asymptotic
exponents or exclude arbitrary shifted packets.

The contact threshold depends on the **original** \(D\), with
no new height or normalization. A moderate Fourier amplitude
alone does not give a lower bound of this size for fine contacts:
it measures one harmonic, not clustering at scale \(1/W\).
Thus (31) does not force all the remaining contribution into
\(S_\tau\) or give a physical four-root upper bound.
