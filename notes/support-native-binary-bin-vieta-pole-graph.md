# The old-prime Vieta pole graph inside one genuine binary-score bin

This refines the [common-prime triangle bound](support-native-secant-triangle-common-denominator-price.md).
On one original native bin the bound loses no factor
$\sqrt n$. Its scope is a **pole at the same old prime**,
not an ordinary small denominator over $\mathbb Q$.

Use the balanced signed form of $f(x)=x^3+\kappa x$,
with the first two coordinates the positive binary
pair and the last two the negative binary pair in
signed coordinates. A fixed affine integral depression
and its prime-to-$p$ constants do not change the
following arguments. Take a good prime $p>3$ with
$p\mid c\ne0$, and a true bin of $m$ original vertices
having exact score $c$, and reduction
\[
 f(P_1)+f(P_2)=t,\qquad f(P_3)+f(P_4)=-t
                              \quad \text{in }\mathbb F_p.
\]
Assume both projective binary cubics $E_t,E_{-t}$
are smooth, $t\ne0$, and the literal role alphabets
are $p$-injective. In addition assume within a vertex
a signed score cannot equal the negative of a
score in a different slot. In the actual balanced bin
this last property follows from the usual original
score-injective palette and physical distinctness:
within one pair the sum is $\pm t\ne0$; across the
opposite sign pairs a cancellation would identify
the two original score residues. Alternatively
state the within-vertex condition directly.

Put an edge between $P,Q$ if the literal finite
rational secant companion has affine denominator
divisible by this same $p$. Then
\[
                             e\ll m^{3/2}.                       \tag{1}
\]
There is no completion of the finite-field pool
in this count: we apply a pointwise modular bound
to the actual occupied vertices.

## 1. Good source pairs and the only possible bad tag

Let $G(V)=\sum_i V_i^3$, and take two distinct
possible sources $P,Q$, $U=Q-P$. A common pole
neighbor $S=P+V$ has $G(V)=G(V-U)=0\bmod p$.
As in the triangle bound, the original exact
score equality gives one further quadratic, while
subtracting the two cubic equations gives another,
with constant term allowed. Also the first binary
score in the true bin is fixed, so
$f(P_1+V_1)+f(P_2+V_2)=t$ in the same field.
At projective infinity the common-neighbor
system must satisfy
\[
 V_1^3+V_2^3=V_3^3+V_4^3=0,\qquad
 \sum_i U_iV_i^2=\sum_i P_iV_i^2=0.
\]
Over the algebraic closure the first two
equations give the nine projective lines
$V_2=\rho V_1,V_4=\tau V_3$ with
$\rho^3=\tau^3=-1$. On each line the remaining
two equations are diagonal in $V_1^2,V_3^2$.
A nonempty solution at infinity requires
\[
 \det\begin{pmatrix}
    P_1+aP_2&P_3+bP_4\\
    Q_1+aQ_2&Q_3+bQ_4
 \end{pmatrix}=0,\qquad a=\rho^2,\quad b=\tau^2.       \tag{2}
\]
Here $a^3=b^3=1$. For every one of these nine
tag maps $[P_1+aP_2:P_3+bP_4]$, at most a
bounded number of actual vertices have both
entries zero: each entry-zero line meets its
fixed smooth binary cubic in at most three
residue points, and the raw lift is injective.
Delete those vertices at cost $O(m)$ edges.
If (2) fails for all nine tags, the affine common
neighbor variety has empty projective infinity,
hence is zero-dimensional, of bounded degree.
There are only $O(1)$ true neighbors. This also
works when a coordinate of $U$ vanishes; no
separate coordinate gate is needed in this bin.

It remains to bound **neighbors in each bad tag
atom**, not to price all pairs with a repeated
tag. We prove that for any fixed possible target
$S$ each such atom contains only $O(1)$ neighbors
of $S$.

## 2. Fibers of the actual binary projection

For a cube root $a$ of one use
\[
 w=x+a y,\qquad z=x-a y
\]
on $E_T:f(x)+f(y)=T$. Its map by $w$ has degree
two: at the three smooth Fermat points at infinity,
two poles of $w$ are simple; the remaining
canceled point has $w=0$. For instance its tangent
line there is $x+a y=0$, so numerator vanishes
to order at least two whereas the common
projective denominator vanishes to order one.
Direct expansion gives
\[
 3w z^2+2\kappa(1-a^{-1})z+
      w^3+2\kappa(1+a^{-1})w-4T=0.
\]
The squareclass of this double cover is represented by
\[
 D_{a,T}(w)=-3w^4-6\kappa(1+a^{-1})w^2+
                12T w+\kappa^2(1-a^{-1})^2.          \tag{3}
\]
For smooth $E_T$ this quartic is squarefree:
the tame degree-two map of a genus-one curve
has four distinct branch points, and the two
simple poles imply that infinity is unramified.

In a nonzero finite quotient atom $w_1=\mu w_2$,
the two double covers are compared over the
same function field $k(w)$ with $k=\overline{\mathbb F_p}$,
$t_1=t,\ t_2=-t$, $w=w_1$. If their squareclasses
are different, the fiber product has an integral
generic field of degree four, in which
$1,z_1,z_2$ are linearly independent over $k(w)$.
If the squareclasses are equal, the generic field
splits into the two degree-two graph components.
There are no extra curve components over a fixed
$w$: both maps have finite fibers. The arguments
below rule out identically vanishing pole
conditions on every component that can carry
our true vertices.

## 3. The pole sphere cannot contain a live atom component

For fixed actual $S$, on the $F(P)=F(S)$ bin the
pole condition $G(S-P)=0$ implies
\[
 H_S(P)=3\sum_i S_iP_i^2+
         \sum_i(\kappa-3S_i^2)P_i-\kappa\sum_i S_i=0.       \tag{4}
\]
The degree-two polynomial (4) is helpful even
though the original mark is a cubic direction.

**Different squareclasses.** Use the branch variables of
§2. For a first binary pair let
$u=S_1,\ v=a^{-2}S_2,\ \alpha=\kappa-3S_1^2,\
\gamma=a^{-1}(\kappa-3S_2^2)$. Reducing $z_1^2$
from its quadratic, the coefficient of $z_1$
in (4) is
\[
 \tfrac32(u-v) w+\tfrac12(\alpha-\gamma)-
           \frac{\kappa(1-a^{-1})(u+v)}{2w}.
\]
There is the identical formula for the other pair
with its own coefficients and $w_2=w/\mu$.
Independence forces each rational coefficient zero.
First $u=v$; then
$\alpha-\gamma=\kappa(1-a^{-1})$. For a nonpure
reduction $\kappa\ne0$, a nontrivial $a$ or $b$
already contradicts this. In the pure case, or
if $a=b=1$, write $u=S_1,v'=S_3$ after these
relations. The $w^2$ and $1/w$ coefficients in
(4) force
\[
 u+v'\mu^{-2}=0,\qquad u t_1+v' t_2\mu=0.
\]
If one uses the stronger usual original score-injective
palette, there is a shortcut: $S_2=a^2S_1$ in the pure
case identifies the scores of two distinct true roots;
if $a=1$ it identifies the true residues directly.
Either contradiction suffices. For the stated weaker
role-wise hypothesis, continue as follows. If $u=0$
then all four $S$ coordinates are zero,
contrary to $t\ne0$. Hence $t_1=\mu^3t_2$, so
$\mu^3=-1$ in the native bin. In the pure case
this means (3) actually has equal squareclasses.
In the nonpure $a=b=1$ case the $w$ coefficient
further gives
$\kappa(1+\mu^{-1})-3u^2(1+\mu^3)=0$, so
$\mu=-1$ and again the two squareclasses are
equal. Both contradict the assumed distinction.

**Equal squareclasses.** Squarefreeness in (3)
means the polynomials agree after normalizing
the $w^4$ coefficients. Comparing $w$ always
gives $\mu^3=-1$. For pure cubes the two graph
isomorphisms are monomial: one may scale
$x,y$ by cube roots of $-1$ to match the two
projections, and the first deck involution in
the variables $(x,a y)$ simply interchanges them.
Both graph components therefore have opposite
signed score aliases across the true slots and
are excluded.

For $\kappa\ne0$ put $\xi=\mu^2$, a cube root of
one. The $w^2$ and constant coefficients of (3)
give
\[
 1+a^{-1}=\xi(1+b^{-1}),\qquad
 (1-a^{-1})^2=\xi^2(1-b^{-1})^2.
\]
Subtract from the square of the first relation
to obtain $a^{-1}=\xi^2b^{-1}$. Thus either
$\mu=-1,a=b$, or $a=\xi^2,b=\xi,\mu=-\xi^2$.
One component is the negative identity between
the binary pairs in the first case and the
negative swap in the second, so it is excluded
by the same score alias. The remaining graph
uses the deck involution followed by that map.
If $a=1$ the deck simply swaps the two roots,
again excluded. If $a\ne1$, the first canceled
infinity point has $w=0$, and its second
point over $w=0$ is affine: at $x=-a y$
the exact equation is $\kappa(1-a)y=t_1$.
Thus on the remaining graph at that place the
first pair has a pole while the second pair
is finite. At this place the double pole in
(4) would force $S_2=-a^{-1}S_1$. The remaining
quadratic expression from the first pair
is then a multiple of $(x-a y)w$, which is
regular since $w$ vanishes there. But the
coefficient on its linear pole is now
$\kappa(1-a)\ne0$:
\[
 -a(\kappa-3S_1^2)+(\kappa-3S_2^2)
                    =\kappa(1-a).
\]
Hence (4) does not vanish identically there either.

**Zero or infinite projective tag.** One binary
pair belongs to a bounded finite intersection
with its $w=0$ line. On the other binary cubic,
the three Fermat pole directions in (4) force
both associated $S$ coordinates zero if (4)
is constant on that whole curve: the second-
order coefficients $S_i+\zeta^2 S_j$ would
vanish at every ratio $\zeta^3=-1$. Both
coordinates being zero contradicts the nonzero
binary score. Thus this case also has bounded
intersection.

In each case finite algebraic intersections have
uniform bounded degree by Bézout. The true raw
$p$-injection turns these residue-point bounds
into bounded actual neighbors in every tag atom.

## 4. The book budget and the actual native weights

At each target vertex of degree $d$, the number
of unordered pairs of its neighbors with a
repeat in any of the nine tags is $O(d)$ by
the bounded atom-neighbor count. All the other
endpoint pairs have bounded codegree by §1.
Therefore $\sum d^2\ll m^2+\sum d$, giving
(1) by Cauchy. The bounded deleted basepoint
vertices also cost only $O(m)$.

For all the **actual accepted bins** let
$W_{\rm full}=\sum_{c,p,t}m_{c,p,t}^2$ be the
whole matched-bin squared population, including
diagonals. The original condition $p\mid c\ne0$
gives only $L$ marks for each actual vertex,
so $\sum_{c,p,t}m_{c,p,t}\le L n^4$.
The total pole loss is consequently
\[
                  \le L n^2\sqrt{W_{\rm full}}.      \tag{5}
\]
This is $o(W_{\rm full})$ whenever the actual
matched-bin population has $W_{\rm full}\ge
n^{4+\epsilon}$ for fixed $\epsilon>0$. An external
positive supplier of size $T/P$ can be inserted
here **only if it supplies this same native
matched population**; (5) is not an inference
that arithmetic conditioning always gives $T/P$.
For an arbitrarily thinned or signed selected
subgraph use (5) as an absolute bound in its
underlying full bins; there is no automatic
comparison to a smaller net signed mass.

The smoothness condition itself costs only
$L n^4$ original matched pairs globally on the
$p$-injective roster. If the two signed cubic
scores are singular then the true reduced score
$\beta$ of either corresponding binary pair obeys
$p\mid J(\beta)$ where
$J(T)=T(27T^2+16\kappa^3)$. Indeed a finite
singularity has both partial derivatives zero;
there are no projective singularities at the
Fermat boundary for $p>3$. Fix that one actual
pair in at most $n^2$ ways. If $J(\beta)\ne0$
as an integer, it names at most $L$ actual
primes; for each $p$ the other pair in the same
row has at most $O(n)$ true completions at the
forced binary residue. If $J(\beta)=0$ as an
integer, there are boundedly many exact scores,
with at most $Ln$ actual pairs altogether;
choose the other pair freely and retain its
actual $p\mid c\ne0$ marks, again $Ln^3$ row
marks at most. Finally every fixed $(c,p,t)$
roster has size $Ln$ even at singular residues:
choose one pair from its forced residue (at
most $O(n)$), then count the other at its exact
nonzero score by divisors. If the latter exact
score is centered, the first exact score is
nonzero since $c\ne0$, so exchange this bound.
Thus the exceptional $Ln^3$ rows cost $Ln^4$
ordered true pairs. This argument is directly
on the original stock, independent of the
size and distribution of the prime bank.


## 5. Exact existing source interface, not an additional supply assertion

In [the verified early colorful native rectangle source,
§§1–2](https://github.com/Su-long-ai/math/blob/9784e6204be61de69803c318dae9a28ef67cc92c/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md),
the **row word** has four actual binary scores
$u,u+c,u+k,u+c+k$ and all four coincide modulo the
same old $p$. Thus its two true vertex rows belong
to one of the bins counted here. The unconditioned
row-column edge stock in that source is different;
its stated $T/P$ scale cannot be substituted for
the matched row-word squared stock at one prime.

More precisely, for each qualifying prime its
pre-angle true private rectangle weight is
$R\gg TQ^2/(LP^2)$ in the selected dense-cell
dyad. A fixed actual row pair can carry at most
$LQ^2$ total column-pair weight. Hence those actual
dense-cell full row-bin squares have
$W_p\gg T/(LP^2)$, not $T/P$ per prime. On a real
bank with at least $P/L$ such primes this implies
$\sum_p W_p\gg T/(LP)$ on **those same bins**.
The stated dense-cell capacity upper there also
gives $W_pQ^2\le LR$. When the normalized positive
row-word weight is within a subpower factor of
these full row blocks (as assumed for its near-full
positive mask), the absolute bound (5) transfers
to that weighted original subpopulation. Otherwise
(5) stays an absolute bound on the full blocks;
one must not infer a relative bound after arbitrary
sign cancellation. The
[all-amplitude roster interface](https://github.com/Su-long-ai/math/blob/45da1997b64e7466c6db02db7747fad01d32c033/checkpoints/original-all-amplitude-multiangle-native-sector-and-signed-transpose.md)
explicitly starts with the actual old score-injective
palette. On that palette the signed anti condition
is as in the opening paragraph, and the singular
$Ln^4$ deletion costs a power-small proportion
whenever this genuine aggregate $W\gg T/(LP)$ and
$P<n^{1+\delta-\epsilon}$. No newly sampled modular
vertices or relocated prime are used in this comparison.


## Independent GitHub evidence

[The native-bin regression passed](https://github.com/Su-long-ai/math/actions/runs/48879149818/job/150315764532)
on the [pinned source](https://github.com/Su-long-ai/math/blob/d1373c32d4e7d490d81437d4245f7f355c49b96a/experiments/support-native-binary-bin-vieta-pole-graph.js).
The finite algebra test enumerates the signed anti-clean
residue vertices at $p=31,37,43,61$, with one pure and
three nonpure profiles. Across those checks the maximum
tag-atom neighbor count was ten and the maximum sampled
good codegree was twelve. The pure matched graphs were
all excluded as predicted; each nonpure profile retains
four matched atoms on which the nonlinear deck analysis
is genuinely needed. These are finite residue tests.

A separate construction inside the same run finds six
actual integer original octets, all with eight distinct
old raw and score residues, a common exact nonzero $c$
and a nonzero row-score lag both divisible by the same
old prime. Three have a genuine rational Vieta pole
there and three do not: at $p=29$ the pure denominators
are $4031,5$, the $\kappa=-7$ denominators are $58,21$,
and at $p=41$ the $\kappa=1$ denominators are
$6519,10220$. This explicitly verifies that the native
matching does not imply pointwise absence of poles.
