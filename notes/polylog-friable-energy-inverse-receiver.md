# True inverse smooth fibres and the half-height signed receiver

2026-12-15 UTC. **The inverse interval bound below is proved.
The half-height signed estimate is not proved.**

Let $y=(\log X)^{3/2}$. If $2\le q\le X$, $b$ is a unit
modulo $q$ and $I$ is any interval of $R$ consecutive residue
classes ($1\le R\le q$), then
\[
 \#\{1\le x\le X:\ P^+(x)\le y,\ (x,q)=1,\ b/x\bmod q\in I\}
 \ll X^{1/3+o(1)}(R/q)^{1/6}. \tag{1}
\]
Equivalently take any unit-step AP as the window: replace $b$
and translate the residues by the inverse of the step.

## Proof using genuine factors and a small lifted box

Write $I=\{z_0+t\bmod q:0\le t<R\}$ and choose
$U=\tfrac{1}{4y}\sqrt{q/R}$. If $U\le1$, (1) follows from the
full smooth count since $(q/R)^{1/6}\ll y^{1/3}$.
Roots $x<U$ cost $\Psi(U,y)\le X^{1/3+o(1)}U^{-1/3}$:
indeed $U^2\le q\le X$. Give every other root an actual smooth
factor $a\in[U,yU]$ and write $x=a c$. There are at most
$\Psi(X/U,y)\le X^{1/3+o(1)}U^{-1/3}$ such complements $c$.
All $a,c$ are units modulo $q$.

Fix $c$, and put $v=at$ for $b c^{-1}/a\equiv z_0+t\bmod q$.
Then the true points $(a,v)$ lie in the affine lattice
$z_0a+v\equiv b c^{-1}\bmod q$ of determinant $q$.
They fit in a box of sides $yU$ and $yUR$ whose area is $q/16$.
The cross product of two difference vectors in this lattice
is a multiple of $q$, while three points in this box have
cross product of magnitude $<q$. Thus the points are collinear.
A vertical line gives one $a$ and one residue $t$ as $R\le q$.
Otherwise write their line as $r v-s a=C$ with coprime
integer direction coefficients and $r\ne0$. The coefficients
and constant are polynomially bounded in $X$ by taking two
true points (or paying a singleton). As $v=at$, if $C\ne0$
then $a\mid C$, allowing only $X^{o(1)}$ possible positive $a$.
If $C=0$ then $t$ is fixed, and $(z_0+t)a\equiv b c^{-1}\bmod q$
implies that $z_0+t$ is a unit, so there is at most one solution
$a$ since $a<q$. This bound is uniform in the unit multiplier.
Multiplying by the actual complement count proves (1).
The same proof gives exponent $(1-1/K)/2$ for fixed
$y=(\log X)^K$, $K>1$, with the corresponding smooth count.
A nonnegative product representation weight bounded by
$X^{o(1)}$ changes only the $o(1)$ at polynomial height.

## True low-height reciprocal moments and the no-wrap boundary

There is also a sharp rational moment input. For fixed $s$,
the number of ordered equalities
$\sum_{i\le s}1/a_i = \sum_{s<i\le 2s}1/a_i$ with positive
$y$-smooth $a_i\le N\le X^{O(1)}$ is
$N^{s/3}X^{o(1)}$. If $L=\operatorname{lcm}(a_1,\ldots,a_{2s})$,
each prime's top exponent has to occur at least twice: multiply
the equality by $L$ and reduce modulo that prime. Hence
$L^2\le\prod_i a_i$ and $L\le N^s$. Enumerate the smooth $L$
and then at most $\tau(L)^{2s}$ divisor words. The same estimate
holds for units satisfying the inverse-residue congruence at
any $q>2sN^{2s-1}$, because the signed integer numerator after
multiplication by $\prod a_i$ is then too small to be a nonzero
multiple of $q$. This is a genuine entropy estimate for small
inverse labels. It does **not** lift reciprocal equalities of
large blocks at a half-height native modulus.

## Exact receiver and missing estimate

For fixed even dyadic support $A$ and a genuine divisor $q$
of a fourth root, put $W_q(r)=\#\{a\in A:a\equiv r\bmod q\}$.
It is legal to restrict $A$ to units when the fourth marker
comes from the private palette in the
[primitive reduction](polylog-friable-energy-primitive-envelope.md),
with the other true coefficients coprime to it. Otherwise use
the original stock, including nonunits. No replacement of the
fourth root by an unrelated modulus is implicit.
Let $P_q(t)=\sum_r W_q(r)e(tr/q)$, $n_q=P_q(0)$, and
\[
 M_j^\circ(q)=\frac1q\sum_{t=1}^{q-1}|P_q(t)|^j.
\]
Then the signed nonprincipal triple contribution satisfies
\[
 \left|\frac1q\sum_{t=1}^{q-1}P_q(t)^2\overline{P_q(t)}\right|
 \le (M_2^\circ(q)M_4^\circ(q))^{1/2}.
\]
For separate support/coefficients use mixed Cauchy–Schwarz of
the corresponding second and two fourth moments. At
$q=X^{1/2+o(1)}$, the all-residue principal contribution summed
over $X^{1/6+o(1)}$ smooth markers is at most $X^{2/3+o(1)}$.
A sufficient same-bank missing estimate is
\[
 \sum_q M_2^\circ(q)\ll X^{1/2+o(1)},\qquad
 \sum_q M_4^\circ(q)\ll X^{1-2\delta+o(1)}
\]
for some fixed $\delta>0$, on the support used in the proof.
A direct estimate of the signed sum is also possible in
principle and need not imply either variance bound.

When all three roots are units, one can reparametrize the
primitive frequency at its own conductor by multiplying it
by $(x_1x_2)^{-1}$. With $Y_i=x_i^{-1}$ the new phase is
$Y_1+Y_2-Y_1Y_2x_3$. This is an equality of the **complete signed
frequency sums for each conductor**, not a pointwise identity.
Box differences in independent real factor blocks of $Y_1,Y_2$
cancel their linear terms and leave a mixed product. This can
only help after one establishes corresponding signed or moment
decay. Bounding the new kernel just by a supremum loses the
original separate Parseval factor and is not a proof of the
receiver. The inverse interval bound (1) alone is not a
Fourier smallness theorem; e.g. biased uniform mass on a fixed
fraction of a cyclic group has robust short-AP bounds but a
primitive low-frequency coefficient of constant relative size.

## Reproducible finite diagnostic

The [exact ledger](../experiments/polylog_friable_energy.cpp)
enumerates odd smooth $q\in[\lfloor\sqrt X\rfloor,2\lfloor\sqrt X\rfloor]$
that divide at least one actual even dyadic root. It restricts the
other slots to true units and reports coverage, stock sizes, signed
versus absolute nonprincipal totals, and the two nonprincipal
moments. For each $q$ it checks the inequality above with exact
integer numerators after multiplication by $q$.
As a diagnostic it also computes the uniform-**unit** triple
reference: the ratio to the unrestricted $n_q^3/q$ reference is
$\prod_{p\mid q}p(p-2)/(p-1)^2$ by CRT. This is not the
single additive zero-frequency contribution.

The numerical marker bank is intentionally only a factor-two
slice. Some roots have no mark in this slice; no numerical
coverage percentage is used as a theoretical coverage claim.
At modest heights the actual smooth stocks may be much larger
than their $X^{1/3+o(1)}$ limiting size relative to the module;
finite sign or density data do not prove an exponent.

The pinned [Actions replay](https://github.com/Su-long-ai/math/actions/runs/49486590052/job/152342695347)
passed all 280 native-modulus cases across five tested heights.
All 280 signed nonprincipal terms were negative **relative to the
all-residue reference**. At $X=2^{20}$, 124 native markers in the
slice covered 5,915 of 7,238 roots; their unit-stock sizes ranged
from 600 to 6,248. The counted triples summed to approximately
$2.81092\cdot10^9$, versus $2.81138\cdot10^9$ from the separate
CRT unit reference. The large all-residue bias is not itself
residual cancellation around the unit model. No exponent fit is used.
