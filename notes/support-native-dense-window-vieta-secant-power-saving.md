# A strict power saving for dense-window integral Vieta secants

This follows the [arbitrary-alphabet fifth-scale receiver](support-native-four-root-secant-third-two-integer-reads.md)
but uses the actual raw window to beat the fifth scale.
It is an upper bound on a source satisfying the integral
third-point test, not a supplier of that test.

Let $P,Q\in\mathbb Z^4$ be original same-level vertices
of one fixed cubic with signs $\sigma_i\in\{\pm1\}$,
and suppose $d_i=Q_i-P_i\ne0$ for all four slots.
In each role all the real points in question lie in a
fixed interval of length $N$ (the intervals may be
translated separately). Raw and coefficient height is
polynomial in $N$. Write $L=N^{o(1)}$ for divisor and
logarithmic losses. The same assertions work for a
fixed common-step progression after passing to its
integer indices; the third integer readings must be
integer in those indices. The coefficients of the
resulting cubic and the translations may have polynomial
height. A rational depression in the coordinates is
permitted: differences and all underlying affine
lattices are still those of the original integer indices.

1. If $R=P+\lambda(Q-P)$, $\lambda\notin\{0,1\}$,
   is on the same cubic level and all four coordinates
   of $R$ are integral, the total number of ordered
   triples is $\ll L N^{5-2/15}$.
2. It suffices for three of the four coordinates of $R$
   to be integral, with the fourth still real inside
   its common length-$N$ interval; in that case the
   bound is $\ll L N^{5-2/25}$.
3. For a single prescribed polynomial-height $\lambda$ the
   upper is $\ll L N^{5-1/5}$; no read of $R$ is needed if
   the two exact Vieta coefficient equations hold. This
   **includes $\lambda=0,1$ with genuine intersection
   multiplicity**. Merely declaring an endpoint as a third
   point does not impose these equations.
4. For a fixed original integral cubic (fixed leading
   coefficient), the stronger bound $\ll L N^{24/5}$
   needs only **two** prescribed integral third coordinates
   inside their common role intervals, with neither of the
   other third coordinates required to be inside any window.
   The original centered signed cubic level must be nonzero
   in this stronger claim (for balanced native signs this is
   just $c\ne0$). See §4.

These statements sum **all** actual exact $c$, allowing
any further fixed native selection or bounded absolute
weights. For old $p\mid c\ne0$, each physical edge has
at most $L$ possible prime names. The estimates do not
cover cases where a designated coordinate difference
vanishes (the original disjoint octet is already safe).
They do not claim a strict fifth-scale saving for
arbitrary sparse alphabets without the raw window.

## 1. The two Vieta equations and a uniform one-direction bound

Use a depressed cubic $x^3+\kappa x$, with rational
translation of the integer indices if necessary.
Write $A(d)=\sum_i\sigma_i d_i^3$. On the actual cubic secant with roots $0,1,\lambda$
counted with multiplicity, equality gives exactly
\[
 3\sum_i\sigma_i d_i^2 P_i=-(1+\lambda)A(d),\qquad
 3\sum_i\sigma_i d_i P_i^2+\kappa\sum_i\sigma_i d_i
                                  =\lambda A(d).                 \tag{1}
\]
If $A(d)=0$, the same two equations assert exactly the
line-contained sector. For $\lambda=0$ the second equation
is actual tangency at $P$; for $\lambda=1$ the derivative
at $Q$ vanishes. In neither case should the equations be
inferred simply from equality at the two endpoints.

When $A(d)\ne0$, the quadratic part restricted to the
linear hyperplane of the first equation is nondegenerate.
Indeed for $D=\operatorname{diag}(\sigma_i d_i)$ and
normal $a=(\sigma_i d_i^2)_i$ its degeneracy criterion is
$a^\top D^{-1}a=\sum_i\sigma_i d_i^3=0$.
Freeze one literal $P_i$ for which
$\sum_{j\ne i}\sigma_j d_j^3\ne0$. Such an index exists:
if every sum were zero, summing them gives $3A(d)=0$.
The remaining binary quadratic after linear elimination
is likewise nondegenerate. Completing squares and
clearing denominators gives an injective integer lift
to a fixed-degree norm equation
$X^2-D_0Y^2=K(P_i)$, with all quantities of polynomial
height. The coefficient of $P_i^2$ in $K$ is nonzero
by the rank-three Schur complement. Thus at most two
values of $P_i$ have zero right side.

Each nonzero right side costs $L$: for square $D_0$
factor over the integers, and for nonsquare $D_0$
use the norm ideals in the quadratic field and its units.
There are divisor-many ideals of fixed nonzero norm;
both embeddings of the actual elements have polynomial
size, so at most $O(\log N)$ real units per ideal (the
least nontrivial real unit is uniformly bounded away
from one) and boundedly many imaginary units. For zero
right side, the two-variable norm has at most two
lines, each with $O(N)$ literal grid points. Summing
$P_i$ proves the uniform bound $LN$ for every $(d,\lambda)$
with $A(d)\ne0$. This includes split norm and singular
affine level values, without a nonzero discriminant
assumption on the final curve.

## 2. Typical direction: rank-three lattice saving

Write $d=g v$ with $v\in\mathbb Z^4$ primitive and
$R_0=\|v\|_\infty$. The primitive hyperplane normal is
$(\sigma_i v_i^2)_i$; its kernel lattice $\Lambda$
has rank three and determinant $\asymp R_0^2$.
Take positive constant parameters $\eta,\gamma$.
For directions with $R_0\ge N^{1-\eta}$ exclude those
having a nonzero $w\in\Lambda$ of length $\le N^\gamma$.
There are $\ll N^{3+4\gamma}$ such difference vectors:
for each of $O(N^{4\gamma})$ small $w$,
the nonidentity $\sum\sigma_i w_i d_i^2=0$ has at
most $O(N^3)$ integer $d$ in the difference box,
fixing three to solve for a coordinate whose
coefficient is nonzero. This is an upper on the
actual difference vectors even when their normal is
not primitive before dividing out $g^2$.

For the remaining direction fix $d,\lambda$ and
consider the affine lattice intersection of the first
equation with the actual $N$-box for $P$. Its differences
lie in the span of all vectors of $\Lambda$ in an
$O(N)$ ball. Let this span have rank $r\le3$ and take
its saturated lattice. In that rank choose independent
vectors at its successive minima $\mu_1\le\cdots\le\mu_r$.
Their span has bounded index by
[Minkowski's second theorem, in the standard volume/determinant form](https://link.springer.com/content/pdf/10.1007/BF02189316.pdf): determinant of these vectors is at most
$\prod\mu_i$, and the saturated determinant is
comparable to $\prod\mu_i$ in fixed rank. The dual
vectors have length $O(1/\mu_i)$ by the adjugate
formula. Within each of the boundedly many cosets
use a point of the box as origin. Thus the coordinates
of the remaining points are in a rectangular box with
side sizes $L_i\asymp 1+N/\mu_i$ decreasing in $i$.
All $L_i\ll N^{1-\gamma}$.

For $r\le1$ the desired bound is immediate. For $r=2$
the nondegenerate rank-three restricted form cannot
vanish quadratically on a two-dimensional subspace:
a totally isotropic plane is impossible in a
nondegenerate ternary form. A nonzero bivariate
polynomial of bounded degree has $O(L_1+L_2)$
zeros on the literal Cartesian index box. For $r=3$,
the lattice determinant gives
$L_1L_2L_3\ll N^{1+2\eta}$.
If the quadratic coefficient in the longest direction
is nonzero, fix the other two coordinates and solve
quadratically. Otherwise its linear coefficient is a
nonzero affine linear form in the other coordinates
(by nondegeneracy). On the corresponding affine line,
the residual constant term has nonzero quadratic
coefficient: the orthogonal complement of the null
longest direction modulo that direction is a
nondegenerate one-dimensional form. Thus only $O(1)$
remaining pairs have an entire longest-direction
line of solutions. Consequently the bound per
$(d,\lambda)$ is
\[
 O(L_2L_3+L_1)
           \ll N^{2/3+4\eta/3}+N^{1-\gamma}.          \tag{2}
\]
This last step does not assume definite curvature or
absence of rational isotropic directions.

## 3. Sum differences and actual parameters

If all four coordinates of the third point are integral,
$\lambda g$ is an integer by primitivity. Its length
window allows $O(N/R_0)$ values for any $d$ (since
$R_0\ll N$). In a dyadic primitive-size shell $R_0\asymp R$
there are at most $O(N R^3)$ actual differences,
including their possible positive gcd multiples.
For small $R\le N^{1-\eta}$, the uniform $LN$ above,
times $O(N/R)$ parameters, sums to
$L N^3 R^2\le L N^{5-2\eta}$.
For large $R$, at most $O(N^\eta)$ parameters are
possible. The exceptional small-kernel vectors
cost $L N^{4+4\gamma+\eta}$; the remaining ones use (2).
With $\gamma=1/5$ and $\eta=1/15$ all terms are
$\ll L N^{5-2/15}$. With just a **fixed** $\lambda$,
omit the parameter factor throughout; the same choices
give $\ll L N^{5-1/5}$.

With three integral third coordinates, put
$h=\gcd(|v_1|,|v_2|,|v_3|)$ (after permuting the
three reads). Then $\lambda g$ has denominator
dividing $h$. The real fourth coordinate is still
bounded to its interval, so the range of the scalar
$\lambda g$ has length $O(N/R)$ even if the coordinate
of maximum difference is the fourth. Thus there are
$O(Nh/R)$ possible values. In a dyadic primitive
shell the weighted count is
\[
 \sum_{\|v\|_\infty\asymp R} h\ll R^4,\qquad
 \sum_{\|v\|_\infty\asymp R:\,h>G}h\ll R^4/G.
\]
For exact $h$ bound the three divisible coordinates
by $O((R/h)^3)$ and the fourth by $O(R)$; sum
$R^4/h^2$. Include the at most $O(N/R)$ gcd weights
for the actual difference vectors. Thus small $R$
has the same bound as before; the $h>N^\tau$ tail
costs $L N^{5-\tau}$ by the uniform norm estimate.
For $h\le N^\tau$ the large-$R$ argument acquires
at most $N^\tau$. Choosing
$\gamma=1/5,\eta=1/25,\tau=2/25$ gives
$\ll L N^{5-2/25}$. With two projective reads this
gcd-weight tail calculation would only be harmonic;
no claim of the same gain is made there.

Finally, on the contained line sector $A(d)=0$,
there are $L R^2$ possible primitive directions
per shell (the ordinary pure cubic binary energy
bound on the four $v_i$). There are $O(N/R)$
gcd multiples. All $d_i$ are nonzero; restricting
the diagonal $D$ to the linear hyperplane has rank
two when $A(d)=0$, so after eliminating one literal
coordinate the nonidentity quadratic grid count is
$O(N^2)$ uniformly. With three integral readings,
$h$ divides all four $v_i$ by the pure cubic equality,
hence $h=1$ by primitivity. Thus at most $O(N/R)$
actual third parameters occur in either reading model.
In total this sector costs $\ll L N^4$ over the
dyadic shells, including genuine positive contained
examples rather than formally declaring them impossible.


## 4. Fixed actual cubic: two reads already save a full fifth of a power

Return to the original integer coordinates of a **fixed**
cubic of leading coefficient $a\ne0$. Fix the two read
roles as 1 and 2. Keep $d=g v$ primitive, and now write
the actual third step $s=\lambda g=m/b$ in lowest terms,
$b>0$. Its numerator need not be bounded from either
unread coordinate. The two actual read coordinates give
$b\mid v_1,v_2$. The primitive-coordinate Vieta identity
for the original integer polynomial gives
\[
 b\ \bigm|\ a\sum_i\sigma_i v_i^3:
\]
indeed the coefficient on the primitive directional
square equals $-(g+s)a\sum_i\sigma_i v_i^3$ and is an
integer. This statement applies to a genuine cubic
secant; on a contained line the displayed divisibility
holds trivially. Let $b_1=b/\gcd(b,a)$ and set
$R=\|v\|_\infty$ and $U=\max(|v_1|,|v_2|)$ on dyadic
scales. In particular $b\le O(U)$, $U\le O(R)$, and
$b_1\gg_f b$. Necessarily
\[
            \sigma_3 v_3^3+\sigma_4 v_4^3=0\bmod b_1 .
\]
At every prime in $b_1$, both $v_3,v_4$ are units:
if either vanished modulo that prime so would both,
contrary to primitivity as $b\mid v_1,v_2$.
For fixed $v_3$ there are at most $3^{\omega(b_1)}$
unit classes for $v_4\bmod b_1$ by the cube roots
in the unit group (including the prime 3).
Consequently, for a given $b$, the number of genuine
possible primitive directions is $\ll L U^2 R^2/b^3$.
Weighting by $b$ and summing gives
$\sum_v\sum_{\text{admissible }b}b\ll L U^2 R^2$.

The two read windows bound the length of the interval
for $s$ by $O(N/U)$, independently of the unrevealed
two coordinates. At any denominator $b$ there are
therefore $O(N b/U)$ choices of $s$. Multiplying the
weighted count by $O(N/U)$ and by $O(N/R)$ for the
possible gcd multiples $g$, the number of $(d,s)$
names on this shell is
\[
                      \ll L N^2 U R\le L N^2 R^2 .
\]
This is just an upper on the names of actual ordered
configurations, not an extra label supply. Use the
uniform $LN$ for small $R\le N^{1-\eta}$ as before,
giving $L N^{5-2\eta}$. The same dyadic estimates
give at most $L N^4$ names in total, so typical
directions use (2) **without** multiplying by
any $N^\eta$ bound on an individual direction.

The short kernel vector exceptions can also be summed
without a loss. Fix one small nonzero $w$ in the linear
kernel and fix $b$. The relation
$\sum\sigma_i w_i v_i^2=0$ is quadratic in at least one
active coordinate. If some $w_3$ or $w_4$ is nonzero,
solve in that coordinate: the first two have
$O((U/b)^2)$ choices and the other unread coordinate
$O(R)$. If only the read coefficients occur, solve
in one read coordinate using the other in $O(U/b)$
choices, then use the cube congruence on the unread
pair for $\ll L R^2/b$ choices. Both cases give at
most $L U R^2/b^2$ directions since $U\ll R$.
Sum with weight $b$ and include $O(N/U)$ and
$O(N/R)$ as before. This costs $L N^2 R$ names
per $w$ and shell, and then $L N^4$ records per $w$
by the uniform norm bound. The $O(N^{4\gamma})$
vectors $w$ therefore cost $L N^{4+4\gamma}$.
Now choose $\eta=1/10,\gamma=1/5$; small, typical,
and exceptional bounds are all $L N^{24/5}$.

For completeness this stronger two-read argument also
handles the actual contained lines at nonzero centered
level. On $A(v)=0$ and nonzero read pure subtotal,
fixing $v_1,v_2$ determines a nonzero binary pure target
for $v_3,v_4$, with $L$ solutions. Thus the weighted
primitive count is only $L U^2$; including the step
and gcd factors gives at most $L N^2$ names per shell,
and the crude $O(N^2)$ rank-two grid bound on $P$ wins.

If the read pure subtotal vanishes, absorb the fixed
signs into the depressed coordinates, so
$v=(e,-e,\ell,-\ell)$, $\gcd(e,\ell)=1$. Write
$S_1=P_1+P_2$, $S_2=P_3+P_4$ and
$\Delta_1=P_1-P_2,\Delta_2=P_3-P_4$ in those signed
coordinates. The two zero coefficients in (1) give
\[
            e^2S_1=-\ell^2S_2,\qquad
                      \ell\Delta_1=e\Delta_2
\]
unless $S_1=S_2=0$, in which case the centered
signed cubic level is exactly zero. The latter
is excluded here. The sums therefore run in a
common lattice of spacing $\gg_f R^2$ in the
coordinate having the larger step; the differences
run in one of spacing $\gg_f R$. Consequently
there are $O_f((1+N/R^2)(1+N/R))$ original bases
per direction. These assertions remain true after
clearing the fixed denominator of depression.
Since $b\mid e$, the weighted count over these
directions is at most $L U^2 R$ by
$\sum_{b\mid e}b\ll L|e|$. Including gcd and third
step makes the record count at most
\[
       L N^2 U(1+N/R^2)(1+N/R)\ll L N^4 .
\]
This closes the contained branch without discounting
actual nonzero levels. The more modest estimates of
§3 remain useful for varying polynomial-height
coefficient transformations (such as varying
progression strides), for which $b_1\gg_f b$ with a
fixed constant need not be available.


## Finite real evidence

[The GitHub run passed](https://github.com/Su-long-ai/math/actions/runs/48876226196/job/150305553326)
on [the pinned exact fixture](https://github.com/Su-long-ai/math/blob/7fbc608b017cb3a614a589dbe0e81b5ff0b1ba58/experiments/support-native-four-root-secant-third-two-reads.js).
It checks tangent multiplicities $0,1$ on the actual
same-level integer endpoints, an actual null kernel
direction and eight exact lattice solutions in the
nondegenerate ternary section, four primitive
noninteger steps whose two genuine reads are integers,
and a contained line at nonzero centered level
$-166239500$ whose other two coordinates of the
third point are genuinely nonintegral. A separate
strict proper native witness at old $p=127$ keeps
both its exact $p$-divisible level and its exact
$p$-divisible row lag while giving twelve distinct
positive integer roots. These are identity and
integrality tests, not experiments purporting to
prove the asymptotic exponents.
