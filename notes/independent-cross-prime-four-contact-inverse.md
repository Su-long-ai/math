# Two independent crossed primes on each true four-contact path

This is a necessary structure at the fifth-moment threshold
for actual cubic collisions, not an upper on the surviving
strata. Unlike [the one-cross-contact inverse](target-scale-mixed-crt-path.md)
or [a common small coherent modulus on both crosses](coherent-third-modulus-crt-path.md),
the two crossed edges here each have their **own independent
prime**. Their product is larger than a critical one-contact
axis, even though each prime is smaller. There is no assumption
that those two primes divide the exact common scalar level.

Take pure cubes, \(A\subset[1,M]\), \(n=|A|\asymp\sqrt M\),
\(F(\alpha)=\sum_{x\in A}e(\alpha x^3)\),
\(T=\int|F|^8\ge n^{5+\delta}\) for a fixed \(\delta>0\).
Let \(P=n^a,Q=n^b,S=n^c\) and choose distinct inert primes
\(p\asymp P,q\asymp Q,s\asymp S\) from full-order dyadic
families. Ranges of the same scale can be disjoint. Suppose
\[
 a+b+c>1,\quad a+b<1,\quad a+c<1,\quad b+c<1,\qquad
 2a<1+\delta,\qquad
 a+b+c<1+\delta,\qquad b,c<\tfrac12+\tfrac{\delta}{2}.
\tag{1}
\]
For instance for \(0<\delta<1/4\) take
\(a=1/2+\delta/8,\ b=c=1/4+\delta/16\).

There is marked mixed mass
\[
                   \gg_\delta \frac{T}{P(\log n)^{O(1)}}
\tag{2}
\]
on actual eight-distinct collisions, full public exclusions,
and genuinely unequal nonzero resultants. The inner block,
in orientation \((x,y';y,x')\), has the four **actual** edges
\[
 p\mid x-y,\ y'-x',\qquad q\mid x-x',\qquad s\mid y'-y .
\tag{3}
\]
All eight roots can be in the same actual retained set
\(Z_{p,q,s}\subset A\), on which \(x^2\bmod pqs\) (hence
\(x\bmod pqs\)) is injective. The separate and pair-product
classes used below are light. The common score \(d\) is
nonzero and \(p\mid d\), while \(q,s\) are independent of
one another and their relation to \(d\) is not prescribed.
The true inner resultant satisfies \(p^2qs\mid R\).
When \(q\nmid d\), the actual other crossed gap \(y'-y\)
is a \(q\)-unit; if \(q\mid d\) it is divisible by \(q\).
The symmetric alternatives hold for \(s\) on \(x-x'\).
This concerns actual cross-factor positions, not an
assertion \(v_q(R)=v_s(R)=1\).

## 1. Common retained sets and positive two-axis splitting

We use the actual positive eighth-norm deletion, not a
pointwise estimate for the omitted Fourier amplitudes.
For each fixed \(x\ne y\), a nonzero \(x-y\), \(x+y\),
or \(x^2-y^2\) of polynomial height has boundedly many
eligible prime divisors in each band. Thus the bad set
of roots sharing a squared \(pqs\)-cell with another
root has
\[
          \sum_{p,q,s}\|F_{\mathrm{bad}(p,q,s)}\|_8^8
                         \ll_\delta nT .
\]
The label population is \(\gg PQS/(\log n)^3\), so
\(a+b+c>1\) makes almost every omitted norm arbitrarily
small relative to \(T\). The same argument gives light
single and pair-product classes \(p,q,s,pq,ps,qs\), with
caps \(B_k\ll n^{1+\nu}/\operatorname{scale}(k)\), for
arbitrarily small \(\nu>0\). Indeed for a fixed root and
label \(k\) at which its row is heavy there are \(\gg
B_k\) distinct actual mates with \(k\mid x-y\); a mate
supports only boundedly many such labels. Extra
independent prime labels simply multiply both the
omitted norm bound and the number of available labels.
The prime-unit root deletion has the same small-norm
property (a fixed nonzero root has boundedly many
prime factors in any band). Intersect the retained
sets by Minkowski, and take \(\nu\) and divisor losses
small in terms of (1). If desired take the typical
raw count \(W_p\ll n^{2+\nu}/P\) as well, using
\(\sum_p W_p\ll n^2\) by actual nonzero gap divisors.
No removal is made separately from each desired
individual collision.

For one good triple take its actual \(Z=Z_{p,q,s}\). Define
a real sum of the nonzero ordered \(p\)-strides
\[
 U_p(\alpha)=\sum_{\substack{x,y\in Z\\x\ne y,\ p\mid x-y}}
                     e(\alpha(x^3-y^3)).
\]
The full same-row sum, including repeated equal roots, is
\(\sum_{u\bmod p}|F_{Z\cap (u+p\mathbb Z)}|^2\), so
\(U_p\ge |F_Z|^2/p-n\).
For each \(q\)-class \(i\) and independently \(s\)-class
\(j\), restrict the top \(x\) to \(i\) and bottom \(y\)
to \(j\), defining \(U_{i,j}\) by the same genuine chords.
Then
\[
     C_{p,q,s}(\alpha)=\sum_{i\bmod q,j\bmod s}|U_{i,j}|^2
                         \ \ge\ |U_p|^2/(qs).
\tag{4}
\]
The nonnegative Fourier coefficients of \(C_{p,q,s}\) are
**exact** integer counts with (3); this is not merely a
congruence on the variable \(d\).

On \(|F_{A\setminus Z}|\le |F|/2\) and
\(|F|^2\ge C n P\), we have \(U_p\gg |F|^2/P\).
The complement of the first condition has arbitrarily
small eighth mass by the omitted eighth norm.
For the low-amplitude complement,
\[
   \int_{|F|^2<C nP}|F|^8\ll n^2P^2 B,\qquad
                      B=\int|F|^4\ll_\eta M^\eta n^2.
\]
This is \(o(T)\) by \(2a<1+\delta\). The fourth moment
bound is elementary: a nonzero cube difference has
divisor-many actual representations, and zero difference
is just a repeated root. Therefore (4), integrated against
\(|F_Z|^4\) (using the **retained** outer roots too), gives
\(\gg T/(P^2QS)\) per good triple. Sum over good triples
to obtain (2) at this preliminary stage.

## 2. Zero level and repeated roots

Let \(R_4(d)\) be the unrestricted exact four-root profile
of \(A\). Write \(D\ll_\eta M^\eta\) for the binary
nonzero difference multiplicity used below. We have
\(R_4(0)=B\), \(\sup_{d\in\mathbb Z}R_4(d)\ll D n^2\)
(by completing the second actual nonzero difference,
with the separately counted zero difference), and
\(\sum_{x,y}R_4(x^3-y^3)=T_6=\int|F|^6\le\sqrt{BT}\).

* The entire \(d=0\) inner coefficient costs
  \(O(D W_p)\) before the two crossed labels: choose
  one genuine stride, then complete the same nonzero
  stride score. Summing all \(p,q,s\) and multiplying
  by \(R_4(0)\) costs \(O(M^\eta n^4 QS)\), because
  \(\sum_p W_p\ll n^2\). This includes the ubiquitous
  repetitions \((x,y)=(x',y')\); the strict
  \(a+b+c<1+\delta\) makes this negligible against (2).
  In particular taking **both** crossed primes of
  critical square-root size with the own prime also near
  that size would not be justified by this argument;
  their trivial zero coefficient could exceed the lower
  scale. With smaller own prime use the
  [supercritical combined-score variant](forced-both-open-supercritical-crossed-product.md).
* If \(x=x'\) and \(d\ne0\), then \(d=y'^3-y^3\)
  and the two distinct actual \(y,y'\) have both
  \(p,s\) dividing their own nonzero difference.
  These labels are boundedly multiple. For each
  such pair the chosen \(x\)'s have at most
  \(B_p\) possibilities and \(q\) is arbitrary
  in its band. The total is \(\ll B_p Q T_6
  \ll M^\eta (n^2 Q/P)\sqrt T\). For \(y=y'\)
  use \(\ll M^\eta(n^2S/P)\sqrt T\). Both are
  negligible by \(b,c<1/2+\delta/2\).
* If \(x=y'\) or \(y=x'\), both crossed labels come
  from genuine nonzero gaps (the coinciding chord
  endpoints within each original stride are excluded).
  With the repeated root fixed, choose its two actual
  \(p\)-partners in \(B_p^2\) ways. The number of such
  genuine marked triples over all \(p\) is
  \(\ll M^\eta n^3/P\). Multiplying by \(\sup R_4\)
  gives \(\ll M^\eta n^5/P\). This includes further
  same-sign repeats, if any.

After these deletions, each actual nonzero inner block
has at most \(O_\delta(1)\) possible label triples, by
divisors of its actual marked gaps. For root sharing
between the four inner and four outer slots, fix a
matched shared actual root and its same-sign outer
mate, then complete a prescribed binary cube **sum**;
if signs are exchanged, swap the orientation. The
sum of two positive cubes has divisor-many lifts
by its ordinary sum factor. This gives
\(O_\eta(M^\eta n)\) forbidden outer completions
per marked inner block. Equivalently the existing
[full public per-path estimate](target-scale-mixed-crt-path.md#5-full-public-predicate-and-the-off-diagonal-resultant)
includes this pruning; its argument uses a known nonzero
actual inner score, not a specific residue relation.

The raw true marked inner count is
\[
 \ll \sum_{p,q,s} n B_p B_q B_{ps}
                      \ll M^\eta n^4/P .                \tag{5}
\]
In fact choose \(x\), its \(p\)-mate \(y\), its \(q\)-mate
\(x'\), and then \(y'\) in the actual joint \(ps\)-class
of \(x'\bmod p,y\bmod s\). If the whole inner ordinary defect vanishes, the two
own strides have one common signed length \(h\). Then
\[
 d=3h(y-y')(y+y'+h)
\]
and the nonzero exact \(d\) gives divisor-many true inner
blocks by the factors (then recover the two bases).
The same bound includes their possible \(p,q,s\).
Pairing with \(R_4\) therefore gives
\(O(M^\eta n^4)\) for this branch. Use the cited
per-inner proof to remove the other ordinary and
designated triple exclusions in \(O(M^\eta n^5/P)\).
For the **square** \(2+2\) comparisons, instead use
the absolute fourth-scale argument from the same
note: fixed two positive roots prescribe the squared
sum of the matched pair; find those two by signed
binary norm/divisor counting. Choose two of the
remaining roots and complete a genuine nonzero
binary difference. This costs \(O(M^\eta n^4)\)
without any local claim on square comparisons at a
fixed inner block. Equal-resultant nonzero levels
have the separately
[proved fourth-scale mixed upper](resultant-diagonal-energy.md).
Every four-distinct actual marked block has boundedly
many true gap labels so neither absolute estimate
loses a prime-scale factor. This proves (2).

Here and below the public triple is the prescribed selected
subset of actual roots in the orientation in the cited proof;
it is not an assertion for every possible reorientation at
all nonsymmetric public predicates. The CRT conclusions
follow directly from (3). For example pure cubing is a
permutation modulo an inert prime, so the exact scalar
solution \(d\equiv0\bmod q\) when \(x\equiv x'\bmod q\)
forces \(y\equiv y'\bmod q\). The resultants use the true
signed cross-factor product from the same actual roots.

## 3. Conditional exact square mean and closed classifications

Aggregate the genuine marked inner profiles over the two
cross labels at each \((p,d)\), writing \(I_p(d)\).
It suffices to take all actual nonzero four-distinct
marked blocks (the mixed-public pruning was a
lower on their comparison with the outer). At
a nonzero \(d\) only boundedly many \(p\) divide it.
Thus Cauchy applied to their actual mixed comparison gives
\[
                \sum_{p,d\ne0} I_p(d)^2
                     \gg_\delta T/(P^2(\log n)^{O(1)}).
\tag{6}
\]
If one closure behavior among \(q\mid d\) or not and
\(s\mid d\) or not carries a positive fraction of (2),
apply (6) just to that behavior. Closed-axis labels can
also be kept **fixed across both profiles** by retaining
them in the index through Cauchy; they divide actual \(d\)
so the cost remains bounded. Unclosed-axis labels are not
pinned by this inference.

At a fixed \(d\ne0,p\) and prescribed actual vertex, the
first true \(p\)-mate can be chosen in \(B_p\) ways. The
complementary genuine nonzero binary difference completes
by divisors, and each actual gap has boundedly many
\(q,s\)-labels. Thus each such genuine profile has
\(O(M^\eta B_p)\) labelled completions. Multiply by
(5): in the square mean, a second block meeting any
list of \(K\) actual roots specified from the first
costs \(O(M^\eta K n^5/P^2)\). Hence one may demand
distinct actual vertices and also remove rank
neighborhoods of total size \(n^{\delta-\xi}\) for
any fixed \(\xi>0\), without claiming disjoint
residue rows in the fully open branch.

If both \(q,s\mid d\), both true crossed gaps are
\(qs\)-strides. These are proper rectangles in the
actual simple \(p\times(qs)\)-grid, since equality
of one opposite graph vertex in such a proposed
rectangle would repeat an actual \(pqs\)-cell.
Their aggregate raw total is only \(O(M^\eta n^3)\):
choose one actual root and its \(p\)- and actual
\(qs\)-neighbors, then the last cell is uniquely
determined. Thus all exact binary closed-square cuts
with a \(qs\) second axis apply when their occupancy,
inertness, and normalization hypotheses hold. For
one-axis closed, e.g. \(q\mid d\) but \(s\nmid d\),
the raw total improves to \(O(M^\eta n^3 S)\):
choose \(x,y,x'\) as in (5), then \(y'\) is in a
prescribed \(pqs\)-cell (\(q\) and \(s\) from \(y\)),
so there is at most one actual completion. The
reversed case gives \(O(M^\eta n^3 Q)\). The
normalizations are not asserted to prove an upper
on the corresponding unrestricted square means.

As a crude but useful comparison, \(\sup_d R_4(d)\ll
M^\eta n^2\) and these raw totals show that both-closed
mass is at most \(M^\eta n^5\), and a one-axis
closed mass at most \(M^\eta n^5S\) or \(M^\eta n^5Q\).
Thus at a sufficiently large exponent excess
(\(\delta>a+\max(b,c)\) in the unstrided outer version)
one can force **both** axes truly open. This observation
does not force their opening at the intended arbitrarily
small \(\delta\).

[Exact finite checks](../experiments/independent_cross_prime_four_contact_checks.py)
verify the literal phase expansion and all four actual closure patterns.
The integer resultant divisibility also compiles in
[Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).

## 4. A smaller independent stride on the actual outer block

The same split supports the actual extra outer
\(m\)-stride on each side, rather than a factor
\(|F_Z|^4\). Take a full-order family of squarefree products of odd
inert primes \(m\asymp L=n^\kappa\) (for example a dyadic
family of inert primes), coprime to the three inner
labels, of size \(\gg L/(\log n)^{O(1)}\). Use \(U_m^2 C_{p,q,s}\) on
the common retained set and the positivity
argument of [the independent outer-stride inverse](mixed-crt-path-with-independent-stride.md).
The \(m\)-light cap and omitted-norm bound are
added as before by noise from actual nonzero
gap divisors. For each good quadruple, its true
mixed count before pruning is
\(\gg T/(P^2QS L^2)\), giving
\[
                    \gg T/(P L(\log n)^{O(1)})
\tag{7}
\]
on averaging. Assume \(\kappa<a\) and strengthen
the strict margins to \(a+b+c+\kappa<1+\delta\),
\(b+\kappa,c+\kappa<1/2+\delta/2\),
\(\kappa<\delta\). The diagonal bound retains
exactly the order \(O(M^\eta n^4QS)\), because
the outer zero coefficient now costs \(O(M^\eta W_m)\)
and \(\sum_m W_m\ll M^\eta n^2\). For a nonzero
\(d\) only divisor-many \(m\)’s divide \(d\), so
the other prune numerators above are unchanged
and the displayed strengthened conditions make
them negligible relative to (7). The two crossed
primes of the inner block remain **independent**:
this variant does not place \(m\) on its gaps.

## 5. Density and fixed-polynomial scope

The positive splitting, true coefficient extraction, and raw
and fixed-actual-vertex counts need only \(M^\sigma\le n\le M\)
for a fixed \(\sigma>0\), not the critical density. All uses
of ambient height there are divisor bounds, and the same
strict inequalities (1) refer to exponent powers of \(n\).
The same proof of the four true contacts and mixed lower also
holds for any fixed integral cubic on its injective one-sign
tail, replacing \(x^3\) by the fixed polynomial throughout.
The finite head is harmless in the large moment lower by
\(L^8\) Minkowski; the public exclusions and equal-resultant
bound on the tail are precisely the ones in the cited
fixed-cubic note. Ordinary \(H=0\) then factors as
\(h(y-y')[3a_3(y+y'+h)+2a_2]\) for polynomial coefficients
\(a_3,a_2\) in degrees three and two, again divisor-bounded.
The closure implications using cubing as a permutation
are asserted here only for pure cubes, or for a prime
known separately to make the score map a permutation.
The basic simultaneous \(p,p,q,s\) actual labels do not
require that extra finite-field assertion.

## 6. Lock both crossed primes without losing all integer information

There is a second, different exact Cauchy consequence of (2):
retain the full \((p,q,s,d)\) label in **both** competing
profiles. Write \(K_{p,q,s}(d)\) for actual four-distinct
inner blocks on \(Z_{p,q,s}\) with nonzero ordinary defect
and \(d\ne0\). One may first restrict to any one of the
four closure flags if it carries a positive fraction of
the mixed lower. The actual outer coefficient is at most
\(R_4(d)\). Only boundedly many \(p\)'s divide \(d\),
and there are at most \(O(QS)\) possible crossed prime
labels altogether. Hence its squared norm over all retained
labels is \(O_\delta(QS T)\), and the true square mean
satisfies
\[
               \sum_{p,q,s,d} K_{p,q,s}(d)^2
                   \gg_\delta \frac{T}{P^2QS(\log n)^{O(1)}}.
\tag{8}
\]
Unlike (6), the lower locks **both** crossed primes even
when neither divides \(d\). It is weaker in magnitude
by \(QS\), so it does **not** give fully vertex-disjoint
pairs by the one-root degree bound of §3.

That loss does not reduce (8) to its single-block baseline.
Let
\[
                  \gamma=1+\delta-a-b-c>0 .
\]
The lower (8) is at least \(n^\gamma n^4/P\) up to
logarithms, while the total of all actual first blocks
with their labels is \(O(M^\eta n^4/P)\) by (5). Fix a
first block, its labels and exact score. Any two prescribed
distinct **actual** roots for the second block, in any
two specified slots, leave only an exact binary difference
or same-sign sum. Its genuine difference is nonzero by
four-distinctness, or its sum nonzero on the positive
tail; either is divisor-bounded. Consequently all pairs
sharing two or more actual roots cost \(O(M^\eta n^4/P)\)
in (8). More generally one can remove any list of
\(n^{\gamma-\xi}\) actual **pairs of roots** selected from
the first block and its labels, for fixed \(\xi>0\).
The same budget removes all pairs with equal genuine
resultants by the [fixed resultant fibre bound](fixed-resultant-shapes.md),
or lists of that size of prescribed resultants. In particular
one can require the two true \(R\)'s to differ despite both
being divisible by \(p^2qs\). One can also remove
\(\min(|R|,|R'|)/\gcd(|R|,|R'|)\le n^{\gamma-\xi}\):
orient so \(|R'|\) is the smaller side, choose its common
divisor from the fixed \(R\), then choose the small reduced
cofactor and apply the same fibre bound.

It follows that there is a single exact \((p,q,s,d)\)
supporting \(\gg_\eta M^{-\eta}n^\gamma\) actual
representations with pairwise distinct \(R\) and with any
two blocks sharing at most one actual root. Indeed the ratio
of the lower square sum to the total count gives one such
large full-label coefficient. In that fibre, prescribed two
roots or a prescribed resultant each cost only \(M^\eta\)
actual points, so a fixed-arity greedy deletion retains the
stated order after reassigning subpower losses. In this
family either there is a power-size vertex-disjoint
matching, or some one fixed actual root occurs in a
power-size subfamily whose remaining three roots are
mutually disjoint across blocks. To see this, use threshold
the square root of the family size for the maximum
vertex degree; below it a greedy disjoint matching wins,
above it the star gives the second conclusion by the
at-most-one overlap property. This provides a concrete
fixed-corner exact surface alternative. It is not a bound
on that surface or a way to discard fixed-root stars.

The outer \(m\)-stride version also locks \(m\) for this
argument: since \(m\mid d\), its counting multiplicity
is subpower, the Cauchy lower becomes
\(M^{-\eta}T/(P^2QS L^2)\), and the positive margin is
\(\gamma-2\kappa\) when this is strictly positive. No
extra \(m\)-contact on the inner lengths is assumed.

## 7. Small own prime, fully disjoint combined crossed cells

For pure cubes there is an additional exact consequence of
locking \(p,q,s,d\). If any one actual endpoint is known,
then its *crossed mate* lies in a unique specified class
modulo \(qs\), whether the axes are open or closed.
For example, if \(x\) is known then
\[
                x'\equiv x\pmod q,\qquad
                (x')^3\equiv x^3-d\pmod s .
\]
The second congruence uses the actual bottom \(s\)-contact,
not a divisibility assumption on \(d\). Since \(s\) is
inert, cubing is a permutation and these two residues
specify one actual \(qs\)-class. Likewise \(y'\) starts
from the actual \(y\), with
\(y'\equiv y\bmod s\) and
\((y')^3\equiv y^3+d\bmod q\). The reverse completions
are the inverse residue maps. Choose a crossed mate
in its light \(qs\)-class in at most \(B_{qs}\) ways,
then complete the other true nonzero binary score by
divisors. Thus any prescribed actual first root in a
specified role gives at most
\[
                         O_\eta(M^\eta B_{qs})
\]
completions at a fixed \((p,q,s,d)\). If instead a
prescribed \(qs\)-class is supplied, there are at most
\(B_{qs}\) actual choices for its root first, giving
\(O_\eta(M^\eta B_{qs}^2)\). This argument also bounds
any supplied subgroup translate of one combined cell,
provided it is still a single \(qs\)-class.

Choose
\[
 a=\delta/8,\qquad
 b=c=1/2-\delta/32 ,
\]
for \(0<\delta<1/4\). These satisfy (1) and
\(PQS=n^{1+\delta/16}\),
\(QS=n^{1-\delta/16}\). Hence
\(B_{qs}\ll n^{\delta/16+\nu}\) while the locked
mean margin in (8) is \(\gamma=15\delta/16\).
Now even a list of \(n^{13\delta/16-\xi}\) combined
cells supplied after the first block and all labels
has negligible total second-block count, since its cost
is only \(M^\eta B_{qs}^2 n^4/P\) times the list size.
In particular the two actual blocks in (8) can be
required not to share **any \(qs\)-class** in any roles,
hence to share no actual roots. Signed or other
constant-size actual class transforms of any
coordinate of the first can be pruned by the same
argument. This is stricter than just the unlabelled
root-disjointness in (6), and does not use a supplied
algebraic chart.

At a single fibre of size at least
\(M^{-\eta} n^{15\delta/16}\) from (8),
greedy deletion of all blocks meeting any of the four
combined cells of a chosen block costs at most
\(M^\eta B_{qs}^2\) per step. Thus one can retain
\(\gg_\eta M^{-\eta} n^{13\delta/16}\) actual
blocks in the **same** full label and exact score,
with pairwise disjoint occupied \(qs\)-cells, and
distinct genuine \(R\)'s (their fixed-score
multiplicity is subpower). If a closure flag is
known to carry a positive mixed fraction, the
whole family can be taken in that flag. The
two true crossed axes are now each of almost
critical size although the own prime is small.
This does not imply that all four cells are
different *within each* block: some repeats
are required by the closed flags. Nor does it
provide an upper on this new rich exact sector.

**Remaining task:** even at this target normalization,
no generic true scalar upper is known for the two
independent unclosed crossed axes, or for the
remaining separated closed shapes. Neither a
modular fourth moment nor bounds at a fixed
supplied algebraic chart close these exact counts.
