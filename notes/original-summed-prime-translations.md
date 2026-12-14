# Sum the genuine prime tables before removing the zero fibre

**PROVED.** At height \(M\le n^{2+\mu+o(1)}\), \(0\le\mu<1/2\),
the lower exponent for both square and cubic readings on the true
raw-zero slice at sufficiently large fixed order is at least
\(2-\mu-\epsilon\), not just \(2-2\mu-\epsilon\).
We count **all** the active cofactors, with a divisor charge only
on **nonzero** vertical readings. No assertion about the scalar
eighth-moment upper bound follows without a further argument.

## 1. Local result

Use §2 of [prime translations](original-prime-translation-chords.md)
with its notation: \(n\) integer roots in \([-M,M]\),
\(n^2\le M\le n^{C_0}\), \(\sigma=n^2/M\), \(d\) a positive integer,
\(n^{1+\eta}\sigma^{-3}\le H,\ dH\le 2M\).
For a genuine integral cubic \(f\) of polynomial coefficient height put
\[
 G=\{(x-y,f(x)-f(y)):x,y\in X,\ x-y=dj,\ 1\le j\le H\},\qquad
 Z^f_s=\{v:(0,v)\in sG-sG\}.
\]
The permitted partition and deletion options for the cubic remain
in force. Write \(Z^{[2]}_s\) for **all** square differences of two
ordered \(s\)-tuples of genuine roots with the same raw sum.
For any fixed \(\xi>0\), some sufficiently large fixed \(s\) gives
\[
 \boxed{\quad |Z^f_s|,\ |Z^{[2]}_{2s}|\ge H\sigma^2 n^{-\xi},
              \qquad |(s+1)G-sG|\ge H^2\sigma^3 n^{-\xi}.\quad}       \tag{1}
\]
As before the order can depend on the fixed parameters, not on
the individual set or on \(n\). For the square we really do need
the full root comparisons, not just the restricted signed chords.
For use with the projection theorem, if \(d=1,H=2M\) and
\(V=\{(x,f(x)):x\in X\}\), then
\((s+1)G-sG\subseteq (2s+1)V-(2s+1)V\).
All these longer words are genuine words with repetitions permitted.

## 2. Keep the vertical readings instead of deleting tables

Suppose one of the two vertical lower bounds fails; use \(Z\)
for this set, and \(F=f\) or \(F(x)=x^2\) accordingly.
Use \(L=n^{o(1)}\) for changing losses. Choose a fixed
\(0<\rho<\eta\), let \(R=\sigma^{-2}n^\rho\), and take
\(p\in[R,2R]\) prime. The cell count and deletion argument of
[the preceding proof, §2](original-prime-translation-chords.md#2-two-true-vertical-expansions)
gives at least \(\sigma H/L\) incidences
\(x-y=dDp\). In detail there are at most \(LMp/H\) cells for
each \(p\) (short intervals and residues, or classes subdivided
by residues); Cauchy gives \(\sigma H/(Lp)\) positive chords
since \(\sigma H/R\ge n^{1+\eta-\rho}\). Sum over the primes,
charging each forbidden pair divisor-many times. The restriction
to distinct \((D,p)\) costs at most a factor two after discarding
cubic raw multiplicity at least three, or square raw multiplicity
at least two. These discards cost at most \(L|Z|\), negligible:
for the cubic use the nonzero chord factorization in
[(3) here](../checkpoints/original-zero-raw-four-chords.md);
for squares compare with one fixed base per gap as in
[the square proof](original-excess-joint-returns.md#2-a-true-square-vertical-without-counting-repeated-gaps-twice).

Keep **one** actual chord for each remaining \((D,p)\).
Set
\[
       B_D=\{(p,g_p):g_p=(F(x)-F(y))/(dD),\ x-y=dDp\},
       \qquad m_D=|B_D|.
\]
Here the \(g_p\)'s may depend on \(D\). We have \(p\mid g_p\),
all heights \(R^{O(1)}\), at most \(H/R\) tables, and
\(\sum_D m_D\ge \sigma H/L\). Choose \(\zeta>0\) fixed small
enough that \(R^\zeta\le n^{\rho/4}\). The tables with
\(m_D<R^{1/2+\zeta}\) cost at most
\[
        (H/R)R^{1/2+\zeta}\le \sigma Hn^{-\rho/4}.
\]
Only sum over the remaining tables below.

Take a fixed \(0<\lambda<\zeta\) with \(R^\lambda\le n^{\xi/3}\).
In the cubic case the whole \(B_D\) has line cap \(L\).
Indeed a nonzero intercept with integer equation forces its
numerator to be divisible by every corresponding prime. A line
through zero fixes the true cubic slope, costing \(L\) pairs by
[the Eisenstein argument](../checkpoints/original-zero-raw-four-chords.md#4-true-slopes-and-translated-curves).
In the square case keep one point per slope through zero if
at least \(m_D/2\) slopes occur. This retains the line cap,
using the same nonzero-intercept argument. For either such table
the [growth form of the prime-translation lemma](original-prime-translation-chords.md#1-a-prime-translation-lemma)
at loss \(\lambda\), applied to its retained points, yields
\[
                       |uB_D-uB_D|\gg m_D^2 R^{-\lambda}
\]
at a single fixed order \(u\), even without any first-coordinate
injectivity. The first coordinate has \(O_u(R)\) choices.
In one most occupied such fibre subtract **one** representative.
This supplies at least
\[
                c_u m_D^2 R^{-1-\lambda}-1
                      \gg_u m_D^2 R^{-1-\lambda}                       \tag{2}
\]
different **nonzero** vertical readings after restoring \(dD\);
indeed \(m_D^2/R^{1+\lambda}\ge R^{2\zeta-\lambda}\).
They are in \(Z^f_{2u}\) for the cubic or \(Z^{[2]}_{4u}\) for
the square. Their doubled values are multiples of \(dD\).

There is one other possibility: in the square case fewer than
\(m_D/2\) slopes occur. For each slope designate one prime \(q\)
as its anchor. Each other prime \(p\) on that line has
\(x+y=x'+y'\), since the slope is the true sum. Thus
\[
         v=x^2+y^2-x'^2-y'^2=(dD)^2(p^2-q^2)/2
                                  \in Z^{[2]}_2\setminus\{0\}.
\]
There are at least \(m_D/2\) such ordered pairs and at most \(L\)
preimages per nonzero \(v\), by factoring \((p-q)(p+q)\);
the table has only one assigned chord per key. So there are at
least \(m_D/L\ge m_D^2/(2RL)\) distinct nonzero possibilities,
also with \(dD\mid2v\). This handles large common-sum lines
**without discarding the whole table**.

For any nonzero final \(v\) the condition \(dD\mid2v\) leaves
only divisor-many \(D\)'s, whatever table was used. Therefore,
taking \(s\ge 2u\) and padding as necessary, Cauchy gives
\[
       |Z|\ \ge\ \frac1{LR^{1+\lambda}}\sum_D m_D^2
           \ \ge\ \frac{(\sigma H)^2}{L R^{1+\lambda}(H/R)}
           \ \ge\ H\sigma^2 n^{-\xi/3-o(1)}.
\]
This contradicts the assumed failure. For the last bound in (1)
translate the vertical by one genuine chord per raw difference.
There are \(\ge\sigma H/L\) physical chords. If at least a
quarter as many raw values occur, the vertical bound at loss
\(\xi/2\) suffices. Otherwise Cauchy and the cubic repeated-gap
factorization give at least \((\sigma H)^2/L\) distinct joint
readings just as in the last paragraph of the preceding proof.

## 3. A useful diagnostic at critical size

The proof is not limited to one choice of scale. For any
\(R=n^{\beta+o(1)}\), \(\beta>0\) fixed, with
\(\sigma R\ge R^{1/2+\zeta'}\) and \(\sigma H/R\ge n^{1+\eta'}\)
for fixed \(\zeta',\eta'>0\), the same calculation applies.
If the heavy-table construction is supplied, (2) counts
distinct vertical readings **inside each physical sublattice**
\(dD\mathbb Z\) in the cubic case. At \(\sigma=n^{-o(1)}\),
\(\sum m_D\ge Hn^{-o(1)}\) forces
\(\ge(H/R)n^{-o(1)}\) tables of size \(Rn^{-o(1)}\), each
with \(\ge R n^{-\epsilon}\) such nonzero readings at suitable
fixed order. At critical height this need not exceed the available
[low-growth inventory](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md).
The point is to keep track of which readings survive, not to
multiply the total by the number of scales.

[Consequences](../checkpoints/original-summed-prime-translations.md) ·
[finite audit](../experiments/original_summed_prime_translations.py)
