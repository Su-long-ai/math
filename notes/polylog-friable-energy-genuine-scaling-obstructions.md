# Genuine small scalings preserving a second real equality

18 December 2026 UTC. **Unconditional exclusion of a two-equality
subregion, not an upper bound for the original S01 count.**
Nothing here assumes an original word admits a second genuine scaling.

Fix the actual smooth cutoff \(y\le C(\log V)^{3/2}\) once, and let
\(H\) be at polynomial height in \(V\). All smooth integers below use
that same cutoff, including the weights and the actual shorter
quotients. The notation \(H^{o(1)}\) absorbs the uniform subpower
factors in the [primitive progression envelope](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
In particular, a true translated interval in an integer progression
with at most \(J+1\) indices has at most
\(H^{o(1)}(1+J)^{1/3}\) smooth entries. The nonunit case is included:
divide by the actual gcd of the residue and the step, if this gcd is
smooth, and the number of available indices does not increase.

Let all four \(n_i\in[1,H]\) be genuinely smooth and let
\(\sum_i\epsilon_i n_i=0\), in a fixed two-plus, two-minus sign
order. The estimates below count existence, so they allow overlapping
valid choices of auxiliary weights. All-equal weights are excluded.
Exactly two distinct positive weights, with the same signs in both
real equalities, force each weight class to have its own signed sum
zero. Each class must then contain one plus and one minus; these are
literal diagonal words. In the division case apply this argument to
the quotients first: multiplying each zero subsum by its common
weight leaves a zero subsum of the original roots.

## 1. Two exact relations at real heights

For a nonconstant genuine weight tuple \(d=(d_i)\) write
\[
 d_0=\min_i d_i,\qquad d_*=\max_i d_i,\qquad
 S=d_*-d_0>0,\qquad g=\gcd_i(d_i-d_0),\qquad M=S/g.
\]
Subtract \(d_0\) times the unweighted equality from the weighted
one and divide by the actual \(g\). The resulting unsigned
coefficients \(m_i=(d_i-d_0)/g\) range from \(0\) to \(M\) and have
joint gcd \(1\); the original signs are unchanged.

Choose one minimum slot and one maximum slot, with only a constant
number of possible index choices. On the other two slots let the
coefficients be \(a,b\), and write \(G=(a,M)\). The primitive
coefficient condition gives \((b,G)=1\). The actual root in the
\(b\)-slot must be a multiple of \(G\); given that root, the root in
the \(a\)-slot lies in one true residue class modulo \(M/G\).
The maximum-slot root is forced by the weighted equality and the
minimum-slot root by the unweighted equality. If the \(b\)-slot
height is \(T_b\) and the \(a\)-slot height is \(T_a\), the bound is
\[
 H^{o(1)}
 \left(\frac{T_b}{G}\left(1+\frac{T_aG}{M}\right)\right)^{1/3}.
 \tag{1}
\]
If \(G\) is not smooth, there is no positive smooth multiple.
If the input progression is nonunit, use the genuine progression
cap above. If \(a=0\), the step is \(1\); if \(b=0\), primitivity
gives \(G=1\). A normalized relation with only one nonzero coefficient
has no positive solution. No pivot divides a root unless this is a
consequence of an actual equality.

## 2. Small multiplication weights

Suppose there are nonconstant genuine smooth \(d_i\le D\le H\)
such that \(\sum_i\epsilon_i d_i n_i=0\) as well.
There are at most
\[
 \boxed{H^{2/3+o(1)}D}
 \tag{2}
\]
original words. With exactly three distinct weights the bound
improves to \(H^{2/3+o(1)}D^{2/3}\).

Indeed \(T_a=T_b=H\) in (1). Since \(M\le D\le H\), the two
index factors combine to \(O(H^2/M)\); a fixed normalized direction
costs \(H^{2/3+o(1)}M^{-1/3}\). For a dyad of \(M\), choose the
two true smooth extremes \(d_0,d_*\) in at most \(H^{o(1)}D^{2/3}\)
ways. Recover \(g\) as a divisor of their literal nonzero difference
and choose the remaining weights from the one actual progression
\(d_0+g[0,M]\). Each has at most \(H^{o(1)}M^{1/3}\) entries.
This pays an upper bound for normalized directions too; it need
not uniquely encode their generating weights. Thus a dyad costs
\(H^{2/3+o(1)}D^{2/3}M^{1/3}\), giving (2). When there are
exactly three values, there is just one genuinely new interior
weight to choose, even if it is repeated; its \(M^{1/3}\) cost
cancels the directional saving. At the \(3/4\) threshold these
bounds allow \(D\le H^{1/12-\eta}\) and \(D\le H^{1/8-\eta}\),
respectively, for any fixed positive slack \(\eta\).

## 3. Actual divisor descent: the free heights are shorter

Instead, suppose the nonconstant true smooth \(d_i\le D\le\sqrt H\)
are real divisors of the original roots, and the actual quotients
\(u_i=n_i/d_i\) also satisfy the same signed equality. The original
equality is now the weighted one on these \(u_i\). There are at most
\[
 \boxed{H^{2/3+o(1)}D^{1/3}}
 \tag{3}
\]
original words, and with exactly three distinct divisors the bound
is just \(H^{2/3+o(1)}\) over the whole range \(D\le\sqrt H\).
In particular any non-common such descent through
\(D\le H^{1/4-\eta}\) is paid with a fixed power margin.

At a fixed actual divisor vector use \(T_i=H/d_i\) in (1).
Since \(d_aM\le D^2\le H\), its \(1+\) term can be absorbed.
The count is at most
\[
 H^{2/3+o(1)}(d_a d_b M)^{-1/3}.                         \tag{4}
\]
One must retain the actual heights of both free quotients.
Each tuple of actual quotients and divisors recovers a single
original word. We sum (4) over all choices, not over ideal weights.

Dyadically locate the minimum \(d_0\) at \(L\), the maximum
\(d_*\) at \(U\), and where necessary the actual span at \(S\).
The integer \(g\) spends divisor-many choices per true extreme
pair, all weights of interior slots lie in the actual progression,
and the \(H^{o(1)}\) includes the dyadic counts. In the following
bookkeeping \(S\) can denote a representative of the span dyad.

* **Far extremes**, \(d_*>2d_0\): the actual span satisfies
  \(S\asymp U\), and the extreme-pair menu is
  \((LU)^{1/3}H^{o(1)}\). After the \(M^{-1/3}=(g/S)^{1/3}\)
  factor, this gives \((Lg)^{1/3}\) up to subpower and constants.
  The two free-weight menus are weighted by \(d^{-1/3}\).
  On an actual dyad at \(X\ge L\) their sum is bounded by
  \(H^{o(1)}X^{-1/3}(1+X/g)^{1/3}\), so a full menu is at
  most \(H^{o(1)}(L^{-1/3}+g^{-1/3})\).
  Thus the total remaining factor is at most
  \((g/L)^{1/3}+2+(L/g)^{1/3}\ll D^{1/3}\).
  This bound is uniform for the actual \(g\) attached to each
  extreme pair, before paying its divisor multiplicity.

* **Near extremes**, \(d_*\le 2d_0\): all weights are
  \(\asymp U\). Given the true minimum, the maximum must be
  in its actual \(O(S)\)-wide translated span interval. Thus
  the extreme-pair menu is \(H^{o(1)}(US)^{1/3}\), not the
  full height menu twice. Each free-weight menu is at most
  \(H^{o(1)}(M/U)^{1/3}\). With \(M^{-1/3}\) this leaves
  \((SM/U)^{1/3}\ll D^{1/3}\), since \(M\le S\ll U\).

For exactly three distinct divisors there is a single interior
value \(v\). With the minimum and maximum slots used as pivots,
the free slots carry either the repeated extreme and \(v\), or
the same \(v\) twice. In the far case \(v\ge d_0+g\). Dyadic
sums in the genuine progression give
\[
 \sum_{\rm interior}\!v^{-1/3}\ll H^{o(1)}g^{-1/3},\qquad
 \sum_{\rm interior}\!v^{-2/3}
       \ll H^{o(1)}g^{-1/3}(L+g)^{-1/3}.
\]
For the repeated extreme, its weight is at most \(L^{-1/3}\).
For the repeated interior, apply the second sum once, not the
square of an independent menu. Each case cancels \((Lg)^{1/3}\)
at subpower cost. In the near case the single interior menu
\(H^{o(1)}M^{1/3}\) cancels \(M^{-1/3}\); the two free height
weights give \(U^{-2/3}\) and leave only \((S/U)^{1/3}\).
This proves the asserted three-value refinement.

As a finite arithmetic check in sign order \(+,+,-,-\),
\(u=(16,19,34,1)\) and \(d=(1,3,2,5)\) give the actual
word \(n=(16,57,68,5)\). The two sides sum to \(35\) for \(u\)
and \(73\) for \(n\), and \((n_1n_3,n_2n_4)=1\);
both sets of roots and divisors are smooth for a cutoff of at
least \(19\). This only witnesses that a non-common descent can
occur; it does not force descent on a general word, let alone
one in a macroscopic dyad.


## 4. Short reciprocal maps with no quotient equality

There is also a distinct collision bound for the original primitive
words, with **no condition that the common quotient tuple itself
satisfy an equality**. Here primitive means that the gcd of the
four original positive roots is \(1\), as holds for the strict
cross-coprime family. Use the same fixed signed coordinate order
for two words. If
\[
       n_i=d_i u_i,\qquad n'_i=e_i u_i,\qquad d_i,e_i\le D\le H
\]
are genuine divisor descents from two *distinct* primitive words to
the same literal tuple \(u\), the two coefficient rows
\((\epsilon_i d_i)_i\), \((\epsilon_i e_i)_i\) have rank \(2\).
Rank \(1\) would give \(n'_i=c n_i\) for the same positive rational
\(c\) in all slots. Integrality and gcd \(1\) of both original
tuples then imply \(c=1\), contradicting distinctness.

Dyadically locate \(R_i\asymp\max(d_i,e_i)\) for each slot. The
genuine smooth pair menu in that slot is at most
\(H^{o(1)}R_i^{2/3}\). Fix the actual coefficient rows and choose a
nonzero two-column pivot minor. If the other two slots are \(a,b\),
only the two actual smooth quotients bounded by \(H/R_a,H/R_b\)
need to be chosen. The exact two equations force the pivot
quotients (discard any inadmissible solutions). Thus the count of
ordered collision pairs, allowing all actual divisor choices,
is at most
\[
 H^{2/3+o(1)}
 \prod_{i\notin\{a,b\}}R_i^{2/3}
 \prod_{i\in\{a,b\}}R_i^{1/3}
 \ \le\ H^{2/3+o(1)}D^2 .                                \tag{5}
\]
The choice of pivot and all dyadic subdivisions have been charged.
Projecting all these pairs onto their two original tuples deletes
at most twice the bound. Consequently, when
\(D\le H^{1/24-\eta}\), one can remove a paid set and have
simultaneous **cross-word injectivity** for every genuine division
map bounded by \(D\): no output is shared by two surviving
primitive words. This does not limit how many choices of divisors
a single surviving word has (they can give different outputs).

This is not a saving for the original energy by itself. Without a
second real relation on \(u\) the receiving set is a set of general
four-tuples. For example, even with all four divisor heights
\(\asymp D\), the simple smooth cardinality bound for that space is
\(H^{4/3+o(1)}D^{-4/3}\); to beat \(H^{3/4}\) just by this bound
would require \(D>H^{7/16}\) with fixed slack. That is far outside
the injectivity range proved here.
