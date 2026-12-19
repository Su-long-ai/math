# Two-copy GCD tail at one actual largest root

19 December 2026 UTC. **A structural trimming of the rooted second
moment, not its general upper bound and not a proof of S01.**

Use one frozen palette and its actual stock \(A(U)\) at heights
\(U\le H\le V\), as in the
[cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
Use macroscopic \(H\ge V^{c_0}\), \(c_0>0\) fixed. The stock can
be the squarefree stock throughout. Suppose the same reference
\(\mathcal E\ge H^\beta\) satisfies
\[
 E(A(H/d))\le \mathcal E d^{-\beta},\qquad
 N(H/d)\le H^{\alpha+o(1)}d^{-\alpha}
\]
at actual divided heights \(1\le H/d\le H\). Also assume the
frozen sum of \(d^{-s}\) over palette-supported integers is
\(H^{o(1)}\) for the stated \(s>\alpha\). In the full frozen
family the limiting Rankin exponent is \(1/3\), with any
fixed \(s>1/3\) allowed. The smaller early exponents below
require the actual early palette's uniform Rankin bound.

Orient each strict cross-coprime word so that its actual
largest root \(n\) is on the first shore and the gaps are positive:
\[
 n-x=y-z=h>0,\qquad \gcd(nx,yz)=1.
\]
One can include a fixed \(q\mid h\). All four roots are real and
lie at most \(n\le H\). Write \(C_n\) for the number of these
completions, and \(C=\sum_n C_n\). The orientation costs at most
four when starting from the ordered count. At \(n>1\) the
maximum cannot occur on both shores, and repeats within a word
are impossible: an opposite-shore repeat would have to be
\(1\), and in a strict word such a repeat forces a zero gap
or another opposite-shore repeat greater than \(1\).

## 1. Prune the union of the two genuine divisors

In two completions at the **same** \(n\) put
\(g_i=\gcd(n,x_i)\), \(D=[g_1,g_2]\). Write \(r(h)\) for the
ordinary ordered difference count at height \(H\), and set
\[
 B_g=\sum_{\substack{h>0\\q\mid h,\ g\mid h}}r(h)^2 .
\]
Since \(h\) is nonzero, the true divisor bound and positive
reordering give \(\sum_g B_g\le H^{o(1)}\mathcal E\),
where \(g\) varies only over the frozen palette.
For each fixed \(g_1,g_2\), the actual \(n\)'s are multiples of
\(D\). Sum the first arm over such \(n\), enlarging the red
and blue requirements only positively, to get
\[
 \sqrt{B_{g_1}}\,[E(A(H/D))E(A(H/g_1))]^{1/4}.
\]
Indeed the mixed difference function for
\(D\cdot A(H/D)\) and \(g_1\cdot A(H/g_1)\) has
\(\ell^2\) norm at most the displayed product of fourth roots
by Parseval and Cauchy on the circle. Both dilations preserve
individual additive energy. Cauchy against the unchanged
opposite-shore \(r(h)\) uses \(B_{g_1}\), because the actual
\(h\) is divisible by \(q\) and \(g_1\). The termwise bound
for the other arm is
\(\sqrt{N(H/g_2)B_{g_2}}\): for fixed \(n\), each partner
\(x_2\) determines just one physical \(h\).
Interchange the two arms and take the geometric mean of
these bounds. The result at fixed \(g_1,g_2\) is at most
\[
 \mathcal E^{1/2}H^{\alpha/2+o(1)}
 \sqrt{B_{g_1}B_{g_2}}\,
 D^{-\beta/4}(g_1g_2)^{-\beta/8-\alpha/4}.                  \tag{1}
\]
The argument has not treated a congruence as a second equation.

For \(D\ge J\), multiply the kernel in (1) by
\((D/J)^\delta\) and use its Hilbert--Schmidt bound on the
real vector \((\sqrt{B_g})_g\). With \(g_1=ka,\ g_2=kb\),
\((a,b)=1,\ D=kab\), the squared tilted kernel without
\(J^{-2\delta}\) is
\[
 k^{-\beta-\alpha+2\delta}
 (ab)^{-3\beta/4-\alpha/2+2\delta}.
\]
The frozen Euler bound therefore applies to all three
sums, even dropping \((a,b)=1\), as long as
\(0<\delta<3\beta/8+\alpha/4-s/2\). The \(k\) exponent is
larger than the \(a,b\) exponent. Thus the actual second
moment from the high-\(D\) sector satisfies
\[
 \sum_n \#\{\text{two completions at }n:\ D\ge J\}
 \ \le\ \mathcal E^{3/2}H^{\alpha/2+o(1)}J^{-\delta}.          \tag{2}
\]
No separate full \(D\) menu is paid, and the divisor estimate
is never used on the zero gap. There is no need for two
words to admit a common global coloring.

## 2. What a near-extremal second moment must retain

Suppose the actual \(C\ge\mathcal E H^{-o(1)}\). This can be
arranged for the unmarked case \(q=1\) in a macroscopic
growth test: maximize \(E(A(U))/U^\beta\) on the same frozen
stock, apply the [cross-coprime supremum comparison](polylog-friable-energy-prime-balanced-coprime-envelope.md)
in that same norm, and choose a height where
\(C_\perp(U)/U^\beta\) is within its subpower loss of the
supremum for energy. The diagonal comparison is additive
and is subpower for \(\beta>2/3\). Use that supremum times
\(H^\beta\) as \(\mathcal E\); it then bounds all true lower
heights. A specific imposed \(q>1\) needs its own \(C\) lower
bound; no general capture by a marked slice is asserted.

At any fixed \(\epsilon>0\), discard \(n\le H^{1-\epsilon}\)
first, at cost \(\mathcal E H^{-\beta\epsilon}\) in the first
moment. Jensen on the actual remaining roots then gives
second moment at least \(\mathcal E^2 H^{-\alpha-o(1)}\).
Pairs of completions sharing any of their six non-anchor
roots cost \(O(N(H)E(A(H)))\): fix the shared root and its
two positions; the four remaining roots satisfy a genuine
signed sum with a fixed integer target, counted by at most
\(\int|F_A|^4=E(A(H))\). The actual \(n\) is then forced.
This is smaller by a fixed power if \(\beta>2\alpha\).

Set \(J=H^\sigma\) in (2). Relative to that Jensen scale
the power saving is strict when
\[
 \sigma\delta>(3\alpha-\beta)/2.                             \tag{3}
\]
For a squarefree \(n\) the factor \(n/D\) is exactly the
part of \(n\) whose primes occur in none of the six other
roots: cross-coprimality holds individually in each original
word, hence \(n\) is coprime to all four opposing roots.
No cross-coprimality between the remaining six roots is
asserted. Thus the large rooted second moment still exists
with six distinct other roots and an actual private part of
\(n\) at least \(H^{1-\epsilon-\sigma}\).

At the limiting full-stock \(\alpha=1/3,\ \beta\uparrow3/4\),
one can use \(\delta\) just below \(19/96\), so the limiting
condition is \(\sigma>12/19\). At \(\beta=.748\) the full
threshold is \(.639053\ldots\). In a verified same-height
early palette with \(\alpha=(1-2b)/3\), take \(s\) just above
\(\alpha\). For \(b=.067,\ \beta=.748\), for example, (3)
permits \(\sigma>.2832\) with slack, leaving a much larger
private part. It does not furnish a near-extremal early
palette or a large \(C\) there.

This forces an eligible real private prefix but gives no
upper bound on the small-\(D\) core. Even for a fixed private
prefix \(d\mid n\), the congruence on the two triples is a
consequence of their actual equations. Dropping actual support restrictions
to count a whole \(d\)-grid or paying each
unselected \(d\) separately does not control the needed
nonzero rotations. In particular this does not bound the
whole private-prefix receiver or establish S01.
