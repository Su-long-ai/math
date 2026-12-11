# What can conserve the original cubic rectangle under raw translation?

This addresses the equality gap in
[the actual translated quartet construction](https://github.com/Su-long-ai/math/blob/a647ab204e048c414b8e28401f6b85bc53a1bcb7/checkpoints/original-five-reading-genuine-translated-quartet-receiver.md).
It retains the original native prime and actual raw rectangle.
The results below do not infer conservation from the new Fourier
numerators, and do not prove the unrestricted scalar upper.

Use the fixed depressed cubic normalization $f(x)=x^3+\kappa x$;
this is a fixed rational affine change of the original scores
and raw positions, so denominators below are fixed, and height
remains polynomial. The **same actual** $4$-root vertex has upper
pair $(a,b)$ and lower pair $(x,y)$, with
\[
 c=f(a)+f(b)-f(x)-f(y),\quad
 h=a+b-x-y,\quad D=a^2+b^2-x^2-y^2 .
\]
All four raw roots in each vertex are distinct, and binary
central-score degeneracies are already removed in the old source.
The $K_{2,2}$ rectangle has the same nonzero exact $c$ at all its
vertices; the two row vertices also use the same residue of their true
lower score modulo the old $p$. A translated rectangle still has
its four corresponding $4+4$ equations if and only if its four
new vertex gaps agree. Keeping just a numerical rectangle of the
four measured whole scores is not this assertion.

## 1. An exact proper vertex has only divisor-many realizations of $(c,h,D)$

Put $B=x+y$, $A=B+h$. The binary identities for cubes give
\[
 2c=3(B+h)D+h[-6xy-3h B-h^2+2\kappa].                    \tag{1}
\]
If $h\ne0$, this gives
\[
 (6hx-3(D-h^2))(6hy-3(D-h^2))
              =9D^2+3h^4+12\kappa h^2-12hc .              \tag{2}
\]
On a nonzero right-hand side, divisors determine the two lower
roots up to $L=M^{o(1)}$ ordered choices. The upper pair is then
determined up to order by its sum and sum of squares. A zero
right-hand side must have one lower root, say $x=(D-h^2)/(2h)$.
Then the upper pair is exactly $\{x+h,y\}$, because those roots
have the required sum and sum of squares. This shares an actual
root with the lower pair and is excluded, not an exceptional
$n$-fold proper branch.

For $h=0$, equation (1) is $2c=3BD$. Since $c\ne0$, this fixes
$B=A$ and gives $D\ne0$. The upper and lower raw gaps have square
difference $2D$, so factor its difference of squares and recover
both pairs in $L$ ways. Thus the cap $L$ holds with no exception
in the actual proper source, for arbitrary fixed real forecasts
of $h,D$ too: only genuine integer or fixed-denominator values
can occur.

## 2. One unshifted vertex, upper-only shifts, and genuine common spreads

A full common raw shift $s$ of all four roots of a vertex changes
its gap by
\[
                3sD+3s^2h.                                \tag{3}
\]
If some reference vertex is left unchanged, a free vertex shifted
by a specified $s\ne0$ must have $D=-sh$. In the coordinate system
where all its raw roots are first increased by $s/2$, the new
moment difference $D_*=D+sh$ is zero, $h$ is unchanged, and the
old original gap equals the gap for the fixed-in-that-receiver
cubic $x^3+(\kappa+3s^2/4)x$. Equation (1) then has $h\ne0$,
and $h$ divides $2c$ after a fixed clearing of denominators.
For each divisor use (2) in this coordinate system. The zero
product is still excluded by distinct original raw roots.
Hence only $L$ true proper vertices in the entire old $c$-stock
can conserve the gap at one specified nonzero full shift.
The shift can be chosen after the old prime, the gap, and the
frozen reference row; it cannot be chosen after seeing the
otherwise free column for this bound.

The eight independent **upper-root-only** translations used
to hash true quartets have a different but simple bound.
Freeze a full physical reference vertex and its chosen shifts,
so the required common new gap is known. On a second vertex
with unchanged lower pair and specified upper shifts $s_1,s_2$,
the upper roots satisfy
\[
   f(a+s_1)-f(a)+f(b+s_2)-f(b)=d
\]
for this fixed correction $d$. If at least one shift is nonzero,
fix the other raw root in at most $n$ ways, and solve a true
nonconstant quadratic for the shifted root. The old lower pair
then has its fixed noncentral exact score and costs $L$. Hence
the cap is $Ln$ even for arbitrarily correlated shifts chosen
after the physical reference, provided they do not see the free
column. If $d=0$ and the upper shifts are exact opposites $s,-s$
in depressed coordinates, the condition is
$(a+s/2)^2=(b-s/2)^2$. Either the new pair is just the old pair
with its two roots exchanged, or $a+b=0$ is the removed central
pair. This opposite shift supplies no new proper changed upper pair.

For a true common parameter spread, let the complete vertices move
by full shifts $m_i s$, with fixed velocities $m_i$ and any
common real or integer parameter $s$ in a set of $H$ distinct
nonzero values. The oppositely directed groups $m_i=1,-1$
are allowed. Freeze a physical reference vertex. A second vertex
matching the reference gap error at two distinct $s$ must satisfy
\[
       m_iD_i=m_0D_0,\qquad m_i^2h_i=m_0^2h_0 .
\]
For $m_i\ne0$ there are only $L$ such persistent proper vertices,
by §1. Each nonpersistent vertex matches at at most one nonzero
$s$. The same conclusion, with at most two for nonpersistent
vertices, holds for full shifts $a_i+m_i s$ with separate fixed
starting positions $a_i$: subtract the two quadratic errors and
compare their leading and linear coefficients if it has three
roots. A zero-velocity column is not a source of a new
translation direction and must be counted separately.

For example take two actually moving columns from a real
dyad with at most $Q$ vertices apiece, and condition on a
physical row with total fixed-bin positive column weight
$\gg\lambda Q^2/(Lt^8)$ as in the original source. The average
fraction of that original weight that can conserve both columns
at a uniformly chosen $s$ is
\[
             \ll \frac{Lt^8}{\lambda}
                         \left(\frac1H+\frac1{Q^2}\right).       \tag{4}
\]
Freeze reference and shifts of the two rows before the two
column choices. The nonpersistent column pools over the $H$
parameters have total size at most $2Q$ each; their mixed
sum of products is at most $4Q^2$, and each persistent pool
contributes at most $L$ vertices per parameter. Absolute
weights stay bounded by $L$; no sign change is counted as a
new positive record. With only one moving column the analogous
bound is $Lt^8\lambda^{-1}(H^{-1}+Q^{-1})$.
This permits late choice of the parameter bank after the fixed
row, but not an adaptive choice of the parameter separately
for every free column pair. It is a quantitative obstruction to
a spread of common/opposite translations, not a pointwise
claim about every prescribed exceptional parameter.

If the common vertex shifts instead have a true multiparameter
grid, $s_i=a_i+\mathbf m_i\cdot\mathbf t$, conservation between
one vertex and reference is a quadratic equation on that grid.
For nonparallel nonzero directions $\mathbf m_i,\mathbf m_0$ it
cannot be an identity: its top rank-one quadratic coefficient
forces both $h_i,h_0=0$, after which the linear coefficient would
force both $D_i,D_0=0$, impossible for nonzero $c$. Thus on an
$H$-point Cartesian grid in each coordinate it holds on at most
a $2/H$ fraction by the elementary bounded-degree grid
Schwartz–Zippel bound. If after freezing the reference shift the
two actual moving columns have independent one-dimensional shift
menus of size $H$, then each column can match the required
gap at at most two shifts (its own $h,D$ are not both zero).
Their simultaneous fraction is at most $4/H^2$. This is about
parameter sampling before free vertices or with the actual
vertices frozen, not a prohibition on selecting a sole surviving
shift using all completed data.


## Adaptive polynomial speeds still force actual moment concentration

There is a stronger restriction when the proposed *same path* is
required to conserve at many parameter values, even if the path is
chosen after seeing the entire physical rectangle. Let each vertex
be fully shifted by $s_i(t)\in\mathbb Q[t]$ of degree at most $d$.
Suppose at least one trajectory is nonconstant and there are
at least $2d+1$ distinct parameters at which the new gaps coincide.
Then the entire four gap-error polynomials coincide. In particular
all four are moving: a stationary vertex would make the common
error constant, which is impossible since $c\ne0$ implies that
$(h_i,D_i)$ is not $(0,0)$ at any vertex.

For two nonzero-$h$ moving vertices, completing squares in (3)
gives an identity
\[
 h_i\big(s_i(t)+D_i/(2h_i)\big)^2
 -
 h_j\big(s_j(t)+D_j/(2h_j)\big)^2
       =D_i^2/(4h_i)-D_j^2/(4h_j).                         \tag{7}
\]
If the constant is nonzero, factor the left hand side as a product
of two polynomials over $\overline{\mathbb Q}$. Both factors must
then be constant, forcing both trajectories to be constant.
Thus all nonzero-$h$ vertices have the same $D_i^2/h_i$.
For a common nonzero ratio, the $h_i$ belong to a fixed signed
squareclass; at raw height $M$ there are only $O(\sqrt M)$
such integral $h_i$, each permitting at most two $D_i$.
Section 1 gives at most $L\sqrt M$ true proper vertices in
any one fixed ratio class. If the ratio is zero, $D=0$
and (1) gives $h\mid 2c$ after fixed clearing, so the cap is $L$.
Also the entire $h=0$ class costs $L$: $2c=3BD$ fixes a
divisor list of $B,D$, then §1 applies.

This controls all trajectories without counting their coefficients.
After fixing a complete old physical row, if it has a
nonzero-$h$ vertex, then each free column is in the one fixed
ratio class, or in the already paid $h=0$ class. The conditional
original positive weight fraction is at most
\[
          \frac{L t^8}{\lambda}\,\frac{M}{Q^2}.              \tag{8}
\]
If both fixed row vertices have $h=0$, either a free column
is in the $L$-size $h=0$ class, or the two free columns both
have nonzero $h$ and must match their ratios. Use the maximum
$L\sqrt M$ class size and at most $Q$ choices in the first
column, for a uniform bound
\[
          \frac{L t^8}{\lambda}\,\frac{\sqrt M}{Q}.            \tag{9}
\]
For degree-one nonconstant trajectories the leading coefficients
in (3) prohibit mixing zero and nonzero $h$ in the same
conserving rectangle. Thus (8) then holds in both cases
(and the all-zero case actually uses $L$ instead of $\sqrt M$).
The same argument applies to opposite and arbitrary nonzero
affine velocities, even chosen using all sixteen actual roots.
At $M=n^{2+o(1)}$ and $Q\ge T/(Ln^4)$, (9) is already
power-small in the near-full source at every fixed excess and in
the all-dominant-amplitude source at $\delta>2/3$, with small
enough color exponent. At greater height retain the displayed
$M$ thresholds; no claim is made if $Q\lesssim\sqrt M$.

There is a true integer rigidity for rational parametrizations as
well. Let the rational trajectories have bounded degree and
polynomial coefficient height, and require their values to be
genuine integer raw shifts at polynomial-height integer parameter
values. Write each as coprime integer polynomials $P/Q$,
clearing coefficients by a common scale. Any allowed parameter
with $Q(t)\ne0$ has $Q(t)\mid P(t)$, and hence
$Q(t)\mid\operatorname{Res}(P,Q)\ne0$. If the denominator is
nonconstant, divisor counting and its fixed degree give only $L$
integer parameters. Thus a conserving rational trajectory on any
fixed-power number of such parameters has polynomial trajectories
and falls in (8)–(9). This does not treat allowing a fresh
trajectory at each parameter, or a discrete nonrational motion.

## Upper and lower moving oppositely, including mixtures of the two modes

A different meaning of “opposite translation” is to send both
upper roots by $+s$ and both lower roots by $-s$ within a vertex.
Write $J=a^2+b^2+x^2+y^2$, the *sum* rather than difference
of squared raw roots. The new gap correction is
\[
                P_{\rm rev}(s)=4s^3+3h s^2+(3J+4\kappa)s .
\]
A fixed exact $(c,h,J)$ has at most $L$ proper vertices as well.
With $w=A+B$ and $D=Q_{\rm upper}-Q_{\rm lower}$,
\[
      w(6D-3h w)=8c-6hJ+h^3-8\kappa h.                       \tag{10}
\]
A nonzero right-hand side gives divisor-many $w$, then fixes
$D$ and the two pairs via their sums and square sums. If it
is zero and $w\ne0$, then $D=h w/2$ and the two raw gaps have
the same absolute value $g$. The positive quadratic
norm $w^2+4g^2=4J-h^2$ has divisor-many possibilities. If
$w=0$, the two raw gaps instead have fixed sum of squares
$2J-h^2/2$, again a positive quadratic norm count. Here and
in (1)–(2) any needed denominator is fixed independently of
the actual heights or targets.

Suppose now each moving vertex has either a full shift or a
reverse shift along an arbitrarily postselected polynomial
trajectory of degree at most $d$. More than $3d$ relevant
parameter values imply an identity of all four correction
polynomials. For two reverse-mode vertices this yields
$P_i(s_i(t))=P_0(s_0(t))$. Their trajectories have equal
degree and leading coefficient, by the common leading
coefficient $4$ of the outer cubics and rational inputs.
If their difference had positive degree $e$, the difference
of cubes would have degree $2\deg(s_i)+e$, higher than
the other terms; hence $s_i=s_0+d_i$ for a constant.
Now $P_i(X+d_i)=P_0(X)$ and $P_0(-d_i)=0$.
There are at most three offsets, each prescribing $(h_i,J_i)$.
This gives a true $L$-size matching vertex class in every
reverse-to-reverse comparison, even with all original roots
known when choosing the trajectory. For pure cubic proper
data, $h^2<4J$ by strict Cauchy; hence $P_{\rm rev}'$ is
positive everywhere and the only real offset is zero.

If an old vertex is left unshifted and a second vertex is supposed
to use this reverse mode nontrivially, its correction must be
zero. For the pure cubic the strict monotonicity just shown
makes this impossible. For a general fixed cubic a nonzero
real root of $P_{\rm rev}(s)/s$ implies
$9h^2-16(3J+4\kappa)\ge0$. As $h^2\le4J$, this forces
$J\le-16\kappa/3$, a bounded actual-root exception depending
only on the fixed cubic. This is a pointwise statement even
when that one reverse shift was selected late.

For a full-mode vertex with $h\ne0$, its error polynomial is
a square times $3h$ plus the constant
$C_*=-3D^2/(4h)$. It can agree with a reverse-mode trajectory
only if $C_*$ is a critical value of $P_{\rm rev}$.
Indeed if $P_{\rm rev}(Y)-C_*$ had three distinct complex
roots, their pairwise coprime factors after substituting the
nonconstant $s_{\rm rev}(t)$ would each have to be squares
over $\mathbb C[t]$. The difference of two such nonconstant
squares cannot be a nonzero constant. For a fixed reverse
vertex there are at most two such critical values, each of
which limits $D^2/h$ of the full vertices to one of the
$L\sqrt M$ classes of the previous argument. Pure cubic
proper data have no real critical values in reverse mode;
hence this particular mixed case is absent for them.

In fact the reverse vertices admitting any rational critical
value of this kind already cost $O_f(1)$ per fixed old $c$,
independent of the whole-mode reference. A repeated root $r$
of a rational cubic at rational value $C_*$ is rational:
otherwise its conjugates would give at least two double
roots. By the rational root test on the derivative
$12Y^2+6h'Y+(3J'+4\kappa)$, its denominator is bounded in
terms of the fixed cubic. But the derivative vanishing says
\[
 3\big((a+r)^2+(b+r)^2+(x-r)^2+(y-r)^2\big)+4\kappa=0 .
\]
Thus the four actual raw roots after this opposite shift are
one of a fixed finite list of lattice profiles. If
$\kappa\ge0$, none is proper. For $\kappa<0$, given any
one of these finite profiles, undoing the shift and imposing
the actual old $c$ is a cubic in $r$ with nonzero leading
coefficient $\pm4$; there are at most three actual choices.
Hence this whole exceptional reverse class is bounded
without enumerating any early prime, score or new angle.

Finally the full-mode class $h=0$ has only $L$ vertices at
each old $c$, independently of the trajectory. Thus fix an
actual old row and count the two columns, permitting any
mixture of the two modes. If either column is of this
$h=0$ full type, its cap can be used directly. Otherwise
pair the two columns: a reverse pair is limited by the
$L$-size translated-polynomial classes; a full pair lies
in one ratio class; a mixed pair can first name the reverse
vertex and then use its two possible full critical-value
classes. In all cases at most $LQ\sqrt M$ original choices
remain. The genuine conditional weight fraction is bounded
by (9) with the same critical-height threshold. As in the
preceding section, bounded-degree rational trajectories with
polynomial height and a fixed-power number of genuine
integer-shift parameters reduce to polynomial trajectories.
Unrelated shifts of all four individual roots, or a newly
elected trajectory at each parameter value, are not claimed
to obey this classification.

## 3. A bank-wide conservative translation is priced at the $n^5$ scale

For any true original $4+4$ edge octet, suppose a specified
assignment of raw shifts to its eight slots keeps the exact equality.
Then the actual original octet satisfies the additional separable
equation
\[
           \sum_{i=1}^8\epsilon_i
                   \big(f(x_i+s_i)-f(x_i)\big)=0 .              \tag{5}
\]
Each term is of degree at most two, and a genuinely shifted
free slot is a nonconstant quadratic. The
[two-anchor exact receiver](https://github.com/Su-long-ai/math/blob/625633fc/checkpoints/original-two-anchor-arbitrary-cubic-separable-readings.md)
therefore pays $Ln^5$ for all original edges conserving such
a rule. The rule can be chosen in a $J$-element menu after
reading two designated actual roots of that edge, provided it
does not use the old prime or any additional free roots, and at
least one free slot is genuinely shifted. The cost becomes
$LJn^5$. For a globally fixed nonzero shift rule one can of
course choose the two anchors away from a moved slot. The
same holds if the transformation is a true fixed raw labeling
on the whole alphabet and (5) then has the stated separable
polynomial form; an arbitrary lookup on raw values is not
silently treated as a polynomial.

Here one can cancel the **actual** edge-to-rectangle multiplicity
without the loss from the largest possible old row cell. On the
old bank, within each actual column dyad $Q$, further dyadize
the size $K$ of its actual native row cells, before choosing
the angle or positivity mask. On a dyad retaining
$E\gg T/(LP)$ true active edges, the original density/proper
gate provides $R\gg EKQ/L$ private rectangles, since there
are $K$ original rows and $Q$ original columns in each
charged dense cell, up to the dyad factors. This is the same
relative Gram; its positivity gives at the original chosen
angle a subpopulation of weight $\gg\lambda EKQ/L$ with
positive sign margin. This refinement uses only the actual
old cell labels and does not replace the original weights.
For each fixed prime and true edge, in this retained dyad
at most $LKQ$ rectangles contain it: choose the other actual
row and other actual column in the same $c$ and old row
residue. Divide the same summed nonnegative weights by this
bound, not by an estimate on a different stock.

Suppose on a bank of $\gg P/L$ old primes a fraction $\rho$
of this total positive dyad weight (or the corresponding
$KQ$-normalized bank weight for nonconstant $K,Q$) has a true
conserving translated rectangle under such a shared rule.
If the chosen conserving edge can vary among four edges, use
a first admissible one; this is just a constant list of slot
charts. Each genuine chosen edge has nonzero exact $c$ and so
has at most $L$ eligible old primes. Reversing the rectangle
count gives
\[
                       \rho\lambda T\ll L J n^5 .              \tag{6}
\]
Here the prime-bank rule or menu is fixed before its primes
are chosen; unrestricted late shifts after entire true rows
are read do **not** fall under (6).
Equation (6) rules out subpower conservation loss/menus for
every fixed excess in the near-full regime. With the original
all-amplitude $\lambda\ge n^{-2(1-\delta)-o(1)}$ margin it
does so for $\delta>2/3$, exactly the already verified proper
Gram regime. A statement about one old prime and one specially
chosen true head need not have this bank mass; the assertion
does not forbid such an isolated proof-of-concept.

## 4. Universal coordinatewise raw recuts give no hidden degree of freedom

For this algebraic observation consider all complex original raw
tuples on the true parallel-gap equations, not an arbitrary
finite subset of that algebraic set. The original score
coordinates are independent except for the linear relations
$G_i=G_j$ between the four actual disjoint signed blocks. A
fixed coordinatewise affine raw map sending the full algebraic
source to conserving rectangles must, on each coordinate,
replace $f$ by $\alpha_i f+\beta_i$: hold the original scores
and all other raw coordinates fixed, and independently choose
any of the three generic roots of that coordinate's score.
In a conserving output equation containing this coordinate,
its transformed score must remain the same on the three points.
Divide its degree-$3$ polynomial by $f$; the remainder
has degree at most two, and is constant by these three values.
At fixed roles the new equal-gap linear forms on the score
space force a common nonzero $\alpha_i$ across all slots
(ignore degenerate maps collapsing a slot to an actual repeated
root). For a depressed cubic, the quadratic coefficient then
forces every affine intercept to be zero. For pure cubic the
only surviving continuous affine family is common centered
raw dilation; in the nonpure case the linear term forces
unit dilation or centered reflection. None changes joint
fresh-prime coverage by a fixed common invertible dilation.

Even allowing a fixed permutation and sign reassignment into
four new disjoint proper vertices does not genuinely mix the
old 4-root blocks. The difference of any two new vertex-gap
forms has eight nonzero positions. It lies in the span of the
original gap differences, in which every supported old
block occurs whole. Its support is therefore precisely the union
of two old blocks. Were one new block to meet two old blocks,
its union with each of the other three would be confined to
these same eight old positions, impossible by disjointness.
Thus only whole old blocks can be permuted, with role sign flips
compatible with the scalar relation. There is no large supply
of independently translated new vertices in this universal
coordinatewise class. These linear-algebra observations do not
by themselves bound concentration on a special finite genuine
root stock; §§1–3 give actual payments where applicable.

## 5. A genuine conserving subtype at the critical height

Conservation is possible on an actual endpoint, so the restrictions
above cannot be made pointwise. For the pure cubic take an odd prime
$p\equiv2\bmod3$, common raw pair sum $A=2p$, and four pairs of
positive raw gaps
\[
 (R_i,S_i)=(64,56),(46,34),(38,22),(32,8).
\]
The upper roots are $(A\pm R_i)/2$, and the lower ones
$(A\pm S_i)/2$. For $p>64$ all sixteen roots are distinct
and individually score-injective mod $p$. Every vertex has
$(h,D)=(0,480)$ and gap $c=720A$. Differences between the
lower scores are multiples of $p$; the original four exact
edges are proper and have distinct scores for these four gap
choices. At common full shift $s\in p\mathbb Z$, write $A_s=A+2s$.
The four genuine new gaps coincide at $720A_s$, so all four
new real equalities and the original native $p$ condition survive.
The four literal whole-vertex quartet scores are
\[
                    W_i(s)=\tfrac12 A_s^3
                             + A_s(3S_i^2/2+720).
\]
Thus these true translated values move in an explicitly
two-dimensional linear span rather than supply unrestricted
four-dimensional coverage.

For a growing avatar with the critical actual raw height, fix
$0<\sigma<1$, let $p$ run through primes $2\bmod3$, and take
$N=\lfloor p^{1/(1+\sigma)}\rfloor$. Build an original alphabet
from the preceding $16$ roots plus the two macroscopic families
$[1,\lfloor N/3\rfloor]$ and
$N[\lfloor N/3\rfloor+1,\lfloor2N/3\rfloor]$.
Remove their collisions with the motif residues, at most a
constant number in each family. Remove intersections of the
high family with residues of the low one: there is at most one
such high root per interval of length $p$, because its stride
is $N$ and the low residue interval has length $<N$.
This removes $O(N^2/p+1)=o(N)$ roots. Hence the true original
alphabet is $p$-score-injective, has cardinality $n\asymp N$
and both low and critical-height $M\asymp n^2$ macroscopic
populations. Its original pure-cubic eighth moment is
$n^{5+o(1)}$: the two families each embed in a dilation of
a complete interval of length $O(N)$, so Hua and the triangle
inequality give the upper; Cauchy on the low family's possible
four-sum range of length $O(N^3)$ gives the lower.

For $1\le j\le H=\lfloor N^2/(20p)\rfloor$, add the actual
translated motif at $s=jp$. These $16H=o(n)$ additional
raw roots lie at height $O(M)$, and each gives a genuine
proper native rectangle with all exact edge equalities.
The enlarged alphabet is **not** globally $p$-score-injective
(the motif copies repeat old residues); every individual
physical rectangle uses distinct old residues by role as
before, and the original alphabet used to state the example
is score-injective. This is not a rerun of the original
$p$-clean Gram on the enlarged alphabet. At one nonzero angle
$\theta$ in a sufficiently short arc centered at zero, both
unweighted alphabet sums are near-full. On that same arc all
relevant literal old and new Fourier numerators are positive
by termwise positivity of the exact sinc integral, and at
$\theta$ all the relevant real lag factors are positive.
The tiny arc need not be a dominant moment shell.

For every fresh $q\asymp n^{1+b}$, $b>0$, outside fixed
coefficient primes and $p$, these actual $H$ quartet vectors
give $H$ distinct same-$q$ joint cells: a difference of two
coordinates reads the nonzero constant $3(S_i^2-S_j^2)/2$
times $A_s$, and the different $A_s$ are distinct mod $q$
because $H<q$. This is a scalable **one-parameter physical
conserving direction with $o(n)$ enlargement**, but it is a
sparse moment-persistent type at the genuine endpoint, not
the positive excess population or a full four-dimensional
receiver.


For an explicit nonempty mixed exception before the full rectangle
assembly, take the fixed nonpure depressed cubic $x^3-12x$.
A proper whole-mode vertex has upper roots $(-76,-74)$,
lower roots $(-70,-68)$, and a proper reverse-mode vertex
has upper roots $(-38,-34)$, lower roots $(34,38)$.
They have the same exact old gap $-186624$. The whole
vertex has $h=-12,D=1728$; the reverse vertex has critical
profile $(\pm2;\pm2)$ after its reverse shift by $36$.
The real polynomial shifts $72+9t^3$ in the whole vertex
and $36-9t^2$ in the reverse vertex give the **same**
exact new gap $-2916t^6$. For example both are still
proper and all eight roots distinct at $t=2,3$.
A fixed raw origin shift and the corresponding fixed depressed
cubic put the actual finite test in the positive raw interval.
This is a genuine two-vertex mixed path, not a full-native
rectangle or a dense counterexample to the conditional upper.


## Finite original checks

[GitHub Actions 48861246512](https://github.com/Su-long-ai/math/actions/runs/48861246512/job/150252425936)
checks 155,076 actual cubic vertex factorizations (pure and
two nonpure cubics): all 27,720 zero products are nonproper,
and none is proper. It also replays the actual sixteen
$p=107$ roots at four conserving translates on an enlarged
unweighted high-angle input. On 45 real vertices in the
same exact gap stock, positive and reverse velocities with
different base shifts give five persistent cases and 69
transient hits; all 34 continued opposite shifts of just the
upper pair are only swaps.

The growing critical-height construction has a separate
[actual Actions replay](https://github.com/Su-long-ai/math/actions/runs/48861700421/job/150254044154):
674 original roots with 325 low and 333 high population
roots, raw height $666000$, old prime $10007$, fresh prime
$10009$. It checks four distinct literal same-$q$ readings
through four actual conserving translations, 64 added
unweighted roots, exact old \(p\) gaps, and one common
nonzero high angle. The actual original input is uniquely
scored mod $p$; the enlarged input is not asserted to be.
This finite replay checks the arithmetic, not the asymptotic
growth exponents or a dominant-band phase assumption.


The [mixed-mode regression](https://github.com/Su-long-ai/math/actions/runs/48862685880/job/150257568302)
checks 69,458 genuine proper reverse-mode factorizations,
including 7,374 zero-norm-constraint branches and 23,160
pure cubic checks of strict monotonicity. It verifies the
explicit nonpure mixed pair for seven integer parameters
with eight distinct true shifted roots and finds exactly
one bounded critical profile and one compatible old reverse
vertex in its checked range at old gap $-186624$.
