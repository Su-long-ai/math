# Native raw-prime marks and one genuine secant read on the two-axis integer rectangles

**Proved in the bottom-saturated sector, with a fixed exponent margin.**
The two directions come from the **same actual** original rectangles of
[the two-chord checkpoint](../checkpoints/original-two-genuine-chord-directions.md).
A prime marks the raw witnesses of one axis, not a guessed target
parameter. Retained adjacent corners give actual equal-\(W\) recuts,
whose lines reduce into one ordinary binary cubic each. This creates a
pointwise one-read decoder, but does **not** furnish an early parameter
menu or the unrestricted fifth moment.

## 1. Claim and the genuine recut

Use the monotone-shell notation of the two-chord checkpoint. In
particular \(S=f(A)\) consists of \(n\) distinct actual cubic scores,
\(R(z)=r_{S+S}(z)\le L=n^{o(1)}\); every nonzero true score chord has
at most \(L\) actual witnesses. Put
\[
 T=T_8=n^{5+\delta+o(1)},\quad
 \lambda=\sqrt T/n^2,\quad g=n/\lambda,\quad
 \mathfrak t=(1-\delta)/2,\qquad T_6\ge n^3\lambda/L.
\]
We may write the actual score exponent in this way on a subsequence;
the assertion with a fixed strict inequality on \(\delta\)
is uniform after the usual small fixed margins are chosen.

For any fixed \(\delta>23/45\), there is a bank of primes on one
power scale \(p=n^{\beta+o(1)}<n\) and a prime in this bank such that
a surviving original two-axis stock of size \(\gg \mathcal R/(Lp)\)
has the properties below. Here \(\mathcal R\) is the lower count
from the winning same-sign or mixed branch, spelled out in §§3--4.
There is polynomial slack over \(n^4 B^2\) in the lower count, where
\(B\le Ln/p\) bounds the number of retained true roots in any raw
residue (not a claim of unique lifting).

* Both true nonzero score chords exist, their two unsigned sizes
  differ, and the two witnesses of **one** chosen axis have equal
  raw residue at this same \(p\). All twelve roots can be kept
  distinct. In the mixed branch one can keep the genuine anchor pair
  as well and ensure fourteen distinct roots.
* Each of the two parallel adjacent recuts along that axis has one
  true integer score \(W\) in common with all four augmented owners.
  The actual two lines, using either order of the target's two corner
  slots, have finite distinct nonendpoint third parameters modulo \(p\)
  and neither line is tangent in either end. The two parameters for
  the two target orders on each recut are also different from one another
  modulo this \(p\).

With true witness scores \(a_i,b_j\) the recut is
\(z_{ij}=W-a_i-b_j\); its \(ij\)-owner is the corner binary pair
together with those two designated witness roots. In a same-sign
matrix \(z_{ij}=y-\sigma a_i-\sigma b_j\), use \(W=y\) when
\(\sigma=1\); when \(\sigma=-1\) reverse both witness indices and use
\(W=y+a_1+a_2+b_1+b_2\). In the mixed graph \(z_{ij}=u+x_i-y_j\),
reverse the \(x\)-witness index and take \(W=u+x_1+x_2\).
Thus these are true equalities of four-root scores, including the
negative sign branch and the genuinely anchored mixed branch.

Along the marked axis one external coordinate is literally common,
and the changing external coordinate agrees in raw residue. These
are **adjacent** common-\(W\) recuts. This is not an assertion that
both binary blocks of every opposite or original recut are geometrically
regular at this prime. Only one axis need be marked for this claim;
marking both via the same method incurs a second modulus cost
(§7).

## 2. Raw caps and field geometry, with the correct integer fibres

For a bank of primes \(p\asymp P=n^\beta\), every fixed actual root has
on average at most \(L(1+n/P)\) other raw congruent roots, including
itself. Indeed every **nonzero true integer** raw difference has at
most \(L\) bank divisors. Enlarge the cap \(B\) by a suitable diverging
subpower factor to make each fixed root's fraction of bad primes
\(o(1)\). For each actual corner score \(z\) remove primes for which
\(z\bmod p=0\) or the binary curve
\[
                    E_z:\quad f(x)+f(y)=z
\]
has nonsmooth reduction (in the depressed model \(f(x)=x^3+\kappa x\)).
These tests have only finitely many exact exceptional integer levels.
They do not occur on the large positive shell, and each other level
names at most \(L\) bank primes. Discard the finitely many fixed bad
characteristics as well. For each fixed record all these are unary
edge/slot deletions **before** using Jensen. For the mixed branches
we separately check preservation of the incidence degrees below.
No assumption is made about conditional cap failures after a mark.

At an adjacent marked recut the two external coordinates agree in
the field, so the reduced line is the binary chord in \(E_z\).
Write \((x,y)\) for the first field point, \(z\ne0\), and \(U=x+y\);
then \(U\ne0\). There are only \(O(1)\) exceptional target field points
for either ordered orientation:

1. The cubic leading term vanishes only on one of at most three
   lines through \((x,y)\), with directions satisfying
   \(\Delta x^3+\Delta y^3=0\).
2. A tangent at the first end is its tangent line. A tangent at
   the other end whose line passes the first has the other end on
   its polar conic. On \(E_z\) this conic has equation
   \[
       3x X^2+3y Y^2+2\kappa(X+Y)+\kappa(x+y)-3z=0.
   \]
   It is nonzero: if \(\kappa=0\) a nonzero level precludes both
   \(x=y=0\). All these affine intersections are bounded by Bézout
   since \(E_z\) is a smooth irreducible cubic.
3. Equality of the two one-block swap parameters is also a bounded
   exceptional field set. Require the within-corner raw differences
   to be nonzero in the field (otherwise the second ordering is not
   distinct). In [the exact polar identity, (6)](support-astra63-true-two-chord-pair-sum-divisor-receivers.md#4-equality-of-the-two-actual-one-block-swap-secants-with-no-given-parameter),
   the witness differences vanish at this prime. Thus \(P_0,Q_0,R_0,h_0\)
   vanish and equality forces \(z(V-U)^3=0\). It follows \(V=U\),
   and the two binary points have the same unordered field roots
   by \(4z=U(U^2+3r^2+4\kappa)\). A target within-corner repeated
   residue is itself only \(O(1)\) points on the binary curve.
   If the first point has repeated residue, delete that edge before
   marking: its true first roots are distinct on the proper stock,
   so it names at most \(L\) primes. One can do this at every corner.

The true record cost of each type after the mark is
\[
                              \ll L n^4 B^2.                         \tag{1}
\]
Choose the first actual corner in \(n^2\) ways. The exceptional second
field point has at most \(B^2\) raw lifts. The difference of the two
**actual** corner scores now fixes the marked axis chord and its actual
witnesses up to \(L\); the other axis witness pair costs \(n^2\).
All remaining true binary decompositions cost \(L\). The weight
of a repeated witness or anchor fibre is not silently multiplied:
given these witnesses, the centre \(W\), and the first corner, all
other score values are fixed, and a mixed anchor is also fixed.
Apply the bound at both parallel sides, a bounded factor.

## 3. The same-sign stock

Use \(d,e\) for the two true triple heights from the sixth ledger.
Put
\[
 \mathfrak u=\log_n(d/\lambda),\qquad
 \mathfrak v=\log_n(e/\lambda),
\]
ignoring subpower errors, and interchange the names so
\(0\le\mathfrak u\le\mathfrak v\), \(\mathfrak u+\mathfrak v\le\mathfrak t\).
The last inequality is the genuine mixed inlet \(de\le Ln\lambda\).
The better same-sign supply gives
\[
                  \mathcal R_s\ge T n^{-2\mathfrak u}/L .
\]
For a good prime, remove unsafe slots as in §2 from the corresponding
weighted matrices. Averaging full original unmarked twelve-slot
rectangles over the p-bank preserves \(1-o(1)\) of their absolute weight
at some prime; every deleted slot in an otherwise genuine record
names a small fraction of the bank. Improper unmarked rectangles
can be left out of this comparison and only increase the matrices
afterwards. For each fixed ordered row pair \(i,i'\) put
\(s_b=B_y(i,b)B_y(i',b)\). Split the columns by their **actual raw**
root residue. Jensen gives
\(\sum_c(\sum_{b\bmod p=c}s_b)^2\ge(\sum_b s_b)^2/p\).
After summing over the same true books, the raw-axis mark therefore
keeps at least \((1-o(1))\mathcal R_s/p\) before repetitions.

Repeated rows or columns cost \(LnT_6\) as in the original weighted
matrix proof. Repeated roots in the genuine twelve slots can be
paid by the three exact octet recuts: original opposite-corner
equality, the common-\(W\) equality for one opposing pair, and that
for the other opposing pair. Any pair of slots occurs together
in at least one of these three. Each recut has actual fibre \(L\)
back to twelve slots (known scores and true chord divisors).
Its repeated-root price is \(LnT_6\), whether the repetition is
on opposite shores or is a doubled term on one shore.
The axis equality up to sign costs \(LT_4^2\), even with witnesses.
Thus the marked proper lower survives if
\[
             \beta<1-\mathfrak t-2\mathfrak u
             \quad\text{with a fixed margin}.
\]
Bound (1) is power-small if \(\beta>2\mathfrak t+2\mathfrak u\).
There is therefore a same-sign choice whenever
\(4\mathfrak u<1-3\mathfrak t\), strictly.

## 4. The mixed true-anchor stock

When the preceding inequality is unavailable, use the mixed graph
at each of the \(n^2/L\) genuine anchors \(u\), with the true
bounds from the original mixed section:
\[
   E\ge n\lambda/L,\qquad
   |A'_u|\le \mathcal A=L n\lambda/d,\qquad
   |B'_u|\le \mathcal B=L n\lambda/e .
\]
Discard anchor \(u\)'s of form \(2s\) with \(s\in S\); there are at
most \(n\) of these. Choose a genuine distinct binary representation
at each remaining anchor. At an anchor discard columns \(y\) with
\(u-y\in S\). There are at most \(L\) of those, costing
\(L\mathcal A=o(E)\); this deletion will be important for nonzero
chord differences below. For every edge initially choose one true
binary corner representation. It may be chosen canonically.

First suppose columns are to be marked and start with common
neighbourhood sizes \(N^0_{xx'}\) for distinct rows of the initial
graphs. They satisfy
\(\sum N^0_{xx'}\gg E^2/\mathcal B\).
By Cauchy the contribution to \(\sum (N^0_{xx'})^2\) from
\[
                     N^0_{xx'}<c E^2/(\mathcal A^2\mathcal B)
\]
is at most a small constant times the total, for \(c\) small:
its upper is the threshold times \(\sum N^0\), and the
total is at least \((\sum N^0)^2/\mathcal A^2\).
The original \(N^0(N^0-1)\) sum is comparable to the square
sum, since the mean is itself a power. In particular the retained
row pairs account for \(\gg\mathcal R_m\) true unmarked rectangles,
where
\[
              \mathcal R_m\ge T n^{-2(\mathfrak t-\mathfrak u-\mathfrak v)}/L .
\]

Now remove edges whose chosen corner has a repeated root. Every
unmarked rectangle lost that way is an original repeated-root octet,
so the loss is \(LnT_6=o(\mathcal R_m)\), by the genuine fibre bound.
Before marking, additionally remove unsafe roots and corner fields
from §2. Each fixed surviving unmarked rectangle names only a
small fraction of the bank, so choose \(p\) where the residue deletions cost an \(o(1)\)
fraction of the actual high-codegree witnessed mass (which may
exceed the lower bound \(\mathcal R_m\)). Among the previously
selected high-codegree row pairs, a decrease of the common
neighbourhood below half its old value costs a positive fraction
of that pair's former unmarked C4 contribution. Thus such pairs
can be discarded too while keeping \(\gg\mathcal R_m\) total
unmarked rectangles. The remaining common neighbourhoods still
have sizes \(N\gg E^2/(\mathcal A^2\mathcal B)\). For each of these,
marking the two columns by their actual raw residue keeps at least
\(N^2/p-N\) ordered distinct pairs. This gives
\(\gg\mathcal R_m/(Lp)\) marked rectangles when
\(p\ll E^2/(\mathcal A^2\mathcal B)\) by a fixed power.
There is a symmetric argument for marking rows, using common row
neighbourhoods and \(E^2/(\mathcal B^2\mathcal A)\).
Choosing the better direction permits
\(\beta<1-2\mathfrak t+\mathfrak u+2\mathfrak v\).

We must still pay repetitions **after** the mark in this larger
window, because the global \(LnT_6\) estimate may now be too
large. Use \(B_{\rm raw}\le Ln/p\) for the largest retained raw
class, distinct from the incidence cap \(\mathcal B\).
For the \(y\)-mark, local bad counts at one anchor are at most
\[
                 L(n\mathcal B+\mathcal A^2+
                      \mathcal A\mathcal B)B_{\rm raw}.              \tag{2}
\]
Here are the integer prices in \(z_{ij}=u+x_i-y_j\), writing the
variables in this display as actual scores.

* With a same-row repeated root, fix \(y,y'\) in one raw class.
  The nonshared roots are a fixed nonzero true chord \(y-y'\)
  and hence have only \(L\) possibilities. If one of these is
  \(c\) in the \(y\)-corner, the shared score \(s\) satisfies
  \(s-x=u-y-c\ne0\) by preliminary deletion. This fixes the
  row and shared root up to \(L\); the other row costs \(\mathcal A\).
  With a same-column repeated root instead fix the two rows:
  after the same true chord choice, the shared root and its column
  satisfy \(s+y=u+x-c\), a positive true binary sum. The other
  column has only \(B_{\rm raw}\) choices.
* For diagonal repeated roots, fix \(y_1,y_2\) in one raw class and
  the common score \(s\) (at most \(n\) choices). In each of the two
  opposing corners the row \(x\) and the other root \(c\) satisfy
  \(x-c=s+y-u\ne0\), giving \(L\) choices in each corner.
* If a corner contains its own row witness, then \(u-y\in S\),
  already deleted. If it contains any other witness or an anchor
  root \(c\), the remaining corner root \(s\) satisfies
  \(s-x=u-y-c\ne0\). Fix \(y\) and the witness \(c\) if it is
  from the other row, or the two \(y\)'s in their raw class if \(c\)
  is a column witness; the missing row and root now cost at most
  \(L\), and the remaining variables have the sizes in (2).
  If \(c\) is an anchor root, it is fixed at this anchor.
  Repetition between row and column witnesses, or between a
  witness and an anchor root, has the same bound by fixing the
  repeated variable. Roots within one binary corner were already
  made distinct before marking.

For the \(x\)-mark the bound is
\(L(n\mathcal A+\mathcal B^2+\mathcal A\mathcal B)B_{\rm raw}\).
There is no need to reflect a score or silently exchange the
two triple height definitions. The same same-row argument
fixes \(y,y'\) now without a residue condition, and then the
other \(x'\) costs only \(B_{\rm raw}\). The same-column argument
now begins with \(x,x'\) in one raw class, with the other column
free. For diagonal repeats fix \(x,x'\) in their class and the
common corner root \(s\); the column \(y\) and other corner root
\(c\) satisfy the positive binary sum \(c+y=u+x-s\).
For a corner containing the other row witness, use this same
positive binary equation after fixing the two row witnesses in
their raw class. If it contains a column witness or anchor root,
the nonzero difference above fixes \(x\) given the relevant
columns and \(c\), and the other \(x'\) costs \(B_{\rm raw}\).
These bound every case at the stated sizes.
For either orientation, dividing the uniform marked lower
\(E^4/(\mathcal A^2\mathcal B^2p)\) by the displayed local prices
saves at least the power from \(\lambda^4/n^3\), since
\(d,e\ge\lambda/L\). This is polynomial for \(\delta>1/2\).
The global \(LT_4^2\) price for equal unsigned axes also remains
negligible: the mixed marked exponent is at least
\(5-2\mathfrak t+\mathfrak u-o(1)>4\).
Thus the marked mixed rectangles remain genuine and disjoint,
even including the two fixed anchor roots.

## 5. Optimizing the one-mark statement

For the mixed branch (1) is power-small if
\(\beta>4\mathfrak t-2\mathfrak u-2\mathfrak v\).
Its window is thus nonempty if
\(3\mathfrak u+4\mathfrak v>6\mathfrak t-1\).
If the same-sign branch fails, then
\(\mathfrak u\ge(1-3\mathfrak t)/4\).
Since \(\mathfrak v\ge\mathfrak u\), the mixed inequality holds
whenever \(\mathfrak t<11/45\), equivalently
\(\delta>23/45\), with a fixed margin. An exponent \(\beta<1\)
can be chosen inside either window. This proves the one-mark
claim. Smaller exponents or an additional linear read have not
been inferred from these stocks.

## 6. One early reader on an adjacent native secant

At the fixed chosen prime and a first actual corner, let \(P=(x,y)\)
be its field binary point on \(E_z\). The two external coordinates
are frozen in the adjacent recut modulo \(p\). For a specified
\(\lambda\ne0,1\), a target binary point additionally satisfies
a quadratic with leading part
\(\lambda(x X^2+y Y^2)\), as in the ordinary third-point formula.
It is nonzero because \(z\ne0\) excludes both \(x=y=0\).
It has at most \(3\cdot2=6\) field intersections with the
smooth cubic \(E_z\), by affine Bézout. No residue bound is
treated as a count of actual roots without the lift factor \(B^2\).

Thus \(J\) early candidate parameter values cover at most
\[
                               LJ n^4 B^2
\]
of the true marked rectangles. The menu may use \(p\), the entire
first actual binary corner and the parallel-edge choice. It may
also use the two actual **source-side** corners along the
unmarked axis: choose those four original roots in \(n^4\)
ways in advance, and then the unmarked witness pair has only \(L\)
choices since its true score gap is known. Equivalently one may
supply the first actual corner and the unmarked true witness pair;
the second source-side binary score is then known, with \(L\)
representations. These inputs can be used together at that same
cost. For each first target field point the raw lift count is
\(B^2\); its exact score fixes the marked true chord, its witnesses
up to \(L\), and the remaining true corner. The menu must **not**
inspect the target, the true marked axis witness pair, or an
unpriced true centre \(W\) which reveals a marked witness once
the original data are known. Giving the actual marked chord
would already fix the target score and trivialize the question.
The estimate is at the fixed prime, not a free summation
over an unannounced bank or after-the-target menus.

## 7. Optional two independent raw marks, with their cost

If \(\delta>5/7\), one can instead take the winning generic
\(\mathcal R\ge T g^{-2/3}/L\) and mark both axes by two distinct
primes \(p,q<n\), in disjoint banks if their exponents coincide.
Pre-prune both banks' unary gates and raw caps. Jensen in the two
directions successively gives \(\gg\mathcal R/(Lpq)\); the original
three-recut diagonal cost \(LnT_6\) suffices when
\(\log_n(pq)<(1+5\delta)/6\), by a fixed margin.
In the \(p\)-axis bad-field bound the other witness pair now
has at most \(Ln^2/q\) choices because of its \(q\)-raw mark.
Thus each prime need only exceed \(n^{(4-4\delta)/3+\epsilon}\).
The two inequalities are compatible for \(\delta>5/7\).
This retains both genuine directions, simultaneously at different
ordinary primes, and exact native finite distinct readings on all
four adjacent common-\(W\) recuts. It is a separate two-mark
statement, not a free augmentation of the one-mark threshold.

None of this forces any early scalar or affine relation on
the actual readouts, and no equality at a field prime is
mistaken for an exact rational equality.
