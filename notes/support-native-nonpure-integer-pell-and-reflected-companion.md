# Nonpure integer companion moves: genuine Pell supply and a lattice obstruction

This is a companion to
[the rational true stars](https://github.com/Su-long-ai/math/blob/bf37e969/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md).
Here each true column preserves its exact old cubic gap. The two
old rows may remain unchanged so their actual old-prime lag
is retained; preserving all of a changed column's raw residues
is a separate, stronger condition. Nothing below supplies a
polynomial-height integer companion for every point of an
arbitrary deep old $c$-star.

## 1. Arithmetic of the literal two-role gaps

For fixed depressed $f(z)=z^3+\kappa z$ and one actual vertex
$(a,b;x,y)$, write $r=a-x,s=b-y,X=a+x,Y=b+y$. Directly,
\[
 4c=3rX^2+3sY^2+r^3+s^3+4\kappa(r+s).                     \tag{1}
\]
Fixed denominators in an integral depression can be cleared for
these counting arguments. For an opposite sign ratio
$r=g a_0,s=-g b_0$, $(a_0,b_0)=1$, $a_0,b_0>0$,
the bounded-height points for fixed $g$ of nonzero norm
\[
 (a_0X)^2-a_0 b_0Y^2=a_0 K
\]
cost $L=M^{o(1)}$ uniformly in the polynomial-height coefficients.
For nonsquare $a_0b_0$, pass to the actual ring of integers of
$\mathbb Q(\sqrt{a_0b_0})$. The norm gives at most a divisor-power
number of principal ideals (the number of ideals of that norm
is bounded by $\tau(|a_0K|)^2$). Both real embeddings of the
element have polynomial-height upper bounds and a reciprocal
polynomial-height lower bound, by their nonzero norm. In each
principal ideal the allowed logarithmic interval for multiplying
by units has length $O(\log M)$; the first real quadratic unit
greater than $1$ is bounded below by an absolute constant $>1$.
For definite forms the same imaginary-ideal argument has only
finitely many units. The split nonzero case factors over the
integers, and zero norm in the nonsplit case forces $X=Y=0$.
Thus, except for the split zero case below, **one fixed reduced
ratio costs $L$ literal vertices at fixed nonzero $c$**, since
$g\mid4c$ in (1).

For split zero norm write $r=g a_1^2,s=-g b_1^2$ with coprime
positive $a_1,b_1$. Its real zero-norm condition gives
\[
 4c=g(a_1^2-b_1^2)
            [g^2(a_1^4+a_1^2b_1^2+b_1^4)+4\kappa].
\]
The first factor $h=g(a_1^2-b_1^2)$ is a nonzero divisor of
$4c$. Then $g\mid h$, and $(a_1-b_1)(a_1+b_1)=h/g$ gives
$L$ choices. For fixed parameters, the conic consists of two
lines; choosing one actual root ($\le n$ choices) determines the
rest on either line. Thus the *entire* split zero part is
$\ll Ln$ at one fixed $c$. This is an actual c-roster count,
not a bound on arbitrary rational points of the split conic.

One uniform integer Pell matrix for an opposite ratio is
\[
 (X,Y)\mapsto (uX+b_0 vY,\ a_0 vX+uY),\quad
 u^2-a_0b_0v^2=1.
\]
A fixed power handles parity. If one insists on this integer
matrix with a nontrivial $|u|\le B$, then $a_0b_0\mid u^2-1$,
and factoring also gives only $L$ ratios per $u$.
Consequently at most $LB$ original vertices at that exact
$c$ admit such a small matrix. This is not a statement about
every pointwise multiplier in the maximal order; the next
section gives a case where even that freedom fails.

## 2. A true critical-height 2-adic lattice obstruction to Pell action

Fix any nonpure integer depressed cubic, e.g. $x^3+x$.
Let $m=2^j$, $D=2m^2$, choose actual role gaps $r=1,s=-D$,
and take a genuine integral point of (1) with odd $X$
and even $Y$. In the field $\mathbb Q(\sqrt2)$ represent it as
$\alpha=X+mY\sqrt2$. The norm-one units of $\mathbb Z[\sqrt2]$
are $\pm(3+2\sqrt2)^k$. Write this power as
$u_k+v_k\sqrt2$. For $k\ne0$,
\[
                  v_2(v_k)=1+v_2(k);
\]
doubling multiplies $v_k$ by $2u_k$, with $u_k$ odd, and an
odd power has coefficient $2k\bmod4$. To stay in the actual
integer midpoint lattice under a norm-one multiplication of
$\alpha$ or its conjugate, one needs $m\mid Xv_k$, hence
$2^{j-1}\mid k$. This is a restriction for **one physical
starting point**, not just for a matrix that preserves the
entire lattice. For polynomial-height initial physical roots
and nonzero norm, both embeddings have polynomial-height
upper and reciprocal lower bounds. Any nonzero allowed
$k$ gives an embedding bigger than every fixed power of the
original height as $j\to\infty$. Fixing a parity class can only
make the obstruction stronger. The zero exponent and conjugation
only change midpoint signs, not a nontrivial unit progression.

This can be realized by actual positive critical-height
$p$-clean data. Fix $0<\sigma<1$, choose primes
$p\asymp m^{1+\sigma}$ and avoid the finitely many polynomial-height
bad factors $6D(D^2-1)(D^3-1+4\kappa(D-1))$.
The old condition $p\mid c$ is the smooth affine conic
\[
           X^2-DY^2=(D^3-1+4\kappa(D-1))/3\bmod p .          \tag{2}
\]
It has $p+O(1)$ points. Choose one where the four actual
root scores are distinct mod $p$ and the common binary
score is noncentral. Each equality of within-pair scores
is a nonconstant quadratic in one coordinate, and every
cross-pair score equality or centrality has leading form
proportional to $X^3\pm Y^3$. None can contain (2):
its two opposite nonzero slopes cannot both annihilate
such a leading cubic. Bézout removes only a bounded number.
Lift $X$ positive odd and $O(p)$, $Y$ even in $D+O(p)$
with $Y>D$. Then all four true integer roots are positive, at
height $O(D)$; the resulting exact $c$ is nonzero because
the negative terms of order $D^3$ dominate. Add $n\asymp m$
actual raw labels with distinct unused score residues
(there are at least $p/3$ score residues for any cubic in
this characteristic), including a macroscopic high block
at raw scale $D$. This has $M\asymp n^2$ and the genuine old
prime is superlinear. This test is a literal native *column*
obstruction, not automatically a deep star containing
that column. It also does not exclude other norm-ideal
orbits or replacing a different physical role-pairing.

For a related separate index obstruction, keep a fixed
field and fixed norm-one unit $\varepsilon>1$. In a prime
window $p\asymp P$, all primes for which
$\varepsilon^k=1\bmod p$ for some $0<|k|\le K$
divide the products of the nonzero norms of
$\varepsilon^k-1$, whose total logarithm is $O(K^2)$.
Thus except for $O(K^2/\log P)$ bank primes any
raw-congruence-preserving nontrivial unit orbit whose initial
norm is a $p$-unit needs more than $K$ steps. This is
relevant if the **column** is required to preserve its own
old residues (or if one tries to move the old rows);
keeping changed-column gap $c$ exact while leaving the
two real rows alone has no such requirement.

As external context,
[Diao, *On the average of class numbers of indefinite binary quadratic forms*,
Theorem 1.3 and Corollary 1.4](https://arxiv.org/pdf/2610.28001)
has a power saving for the number of positive nonsquare $D<X$
whose integral fundamental unit is $\le D^\theta$, for
fixed $\theta\ge3$, and shows almost all $D$ exceed every
fixed power. This is an ambient discriminant theorem;
it does not make the adaptive actual gap products in a
given old $c$-roster equidistributed. For example it can
be combined with the fixed-ratio cap on a *supplied* narrow
product menu $Q^\nu\le a_0b_0\le Q^{1+\epsilon}$ at column
depth $Q$: a polynomial-height canonical small unit gives a
fixed $\theta$, and then the bound is $LQ^{(1+\epsilon)(1-\eta)}$
for its $\eta>0$. For sufficiently small $\epsilon$ this
is a genuine price in that restricted window. The original
critical raw box alone does not supply that window.
The explicit 2-adic lattice example needs no such external
density input.

## 3. A simultaneous integer reflection is a recut, with precise scope

For a fixed cubic with integral inflection reflection $R$,
e.g. every depressed integral $x^3+\kappa x$,
write its centered score so that $f(R(z))=-f(z)$.
Replace $(a,b;x,y)$ by $(R(x),b;R(a),y)$. This preserves the
exact gap; the new true lower binary score is $f(y)-f(a)$
and the upper is $f(b)-f(x)$. As an original *signed*
eight-root equality this is exactly the old edge with
the two reflected contributions moved to the opposite sides:
it is a universal recut, **not** an independent new equality
or an additional arithmetic constraint. If the reflection
already preserves the alphabet it need not introduce new
raw labels. It requires a signed raw range or a range closed
under the actual reflection; it does not integerize a
nonintegral reflection or keep a strictly positive fixed
raw tail in that tail.

On the original old-prime score-clean proper roster,
each new upper and lower binary score remains noncentral
by old injectivity and distinct actual roots. At fixed $c$
a given new lower score fixes both new pairs up to $L$,
using the exact binary divisor and then reversing the
reflection. Own-root collisions can only arise in the
crossed cases $R(x)=b$ or $R(a)=y$, except for the already
excluded original central pairs or an original raw
repeat. Each crossed case costs $Ln$ per exact $c$:
choose the coincident pair's original raw root, and then
one nonzero true binary score difference determines the
other two original roots up to $L$. A zero difference
there would identify two original actual raw roots by
old score injectivity. Prescribing some new reflected raw
root or prohibiting overlaps with a previously selected
column costs $Ln$ similarly.

Consequently this elementary signed recut provides a common
integer alphabet $A\cup R(A)$ with polynomial height for
any number of actual columns of a deep star. There is
also a sparse version: include each label of $R(A)\setminus A$
with independent probability $\tau=n^{-o(1)}$, keep all
original roots, and transport only columns whose actual
reflected pair is present. If both reflected roots already
belong to $A$, nothing need be added; to avoid giving such
columns artificially different survival probabilities, use a
marked auxiliary copy of every reflected role label and
require that mark even for already present roots. On the
proper column chart each pair of labels is distinct, so
every weighted column has survival probability $\tau^2$.
Two such binary events are independent unless a role label
coincides; their averaged exceptional fraction is $Ln/Q$.
The variance cost after rescaling is at most
$Ln/(Q\tau^2)$, power-small at the given column depth.
Thus a fixed common unweighted $n+O(\tau n)$ alphabet
retains a subpower fraction of genuinely private columns,
their original $p,c$ and same original high angle if
$\tau n=o(V)$. The old true Fourier numerators on the old
band also change by at most $O((\tau n/V)D_E)$; standard
near-full slack allows this to be smaller than the required
relative margin. We do not claim unchanged old
representation denominators. Independent draws from the
retained actual columns and the exact $L$ score fibre bound
give the same fresh-prime entropy and fixed-degree surface
escape as on the rational star, now on an integer alphabet.
This convenience is not the genuinely new Pell action below.


## 4. A genuine positive nonpure Pell portfolio on one common clean integer alphabet

The following is an explicit **positive constructed sector**,
not a structure forced on hypothetical excess. It uses the
fixed nonpure cubic $f(x)=x^3-7x$ on positive raw integers.
Take role gaps $r=g,s=-2g$, even positive $g$, and the
Pell transformation
\[
   T(X,Y)=(3X+4Y,\,2X+3Y),\qquad Q(X,Y)=X^2-2Y^2.
\]
Both parity and $Q$ are preserved. For a given $g$ it gives
literal exact same-gap vertices at every iterate:
\[
  (a_j,b_j;x_j,y_j)=
  \left(\tfrac{X_j+g}{2},\tfrac{Y_j-2g}{2};
        \tfrac{X_j-g}{2},\tfrac{Y_j+2g}{2}\right),
     \qquad (X_j,Y_j)=T^j(X,Y).
\]
Their actual gap is $4c=g(3Q-7g^2-4\kappa)$ with $\kappa=-7$.
Use $j=0,1$ for the two unchanged original rows, $j=3,4$ for
the original columns, and $j=5,6$ for the new companion
columns. This is not an equivalence by reflection or a
regrouping: the new raw roots are additional distinct actual
labels, paired in new exact integer equations of the same cubic.

### A clean old-prime portfolio, rather than repeated lifts of one residue

For $p$ outside a fixed finite exceptional set, modulo $p$
impose $3Q=7g^2+4\kappa$ and equality of the two original
lower scores $u_0=u_1$. By direct expansion of the actual
two binary scores these conditions are exactly
\[
\begin{split}
  H(X,Y)&=164X^3+558X^2Y+603XY^2+207Y^3
                    -4\kappa X+12\kappa Y=0,\\
  g^2&=(3Q-4\kappa)/7.                                      \tag{3}
\end{split}
\]
Indeed the $8u_j$ expression, after using $c\equiv0$, is
$X_j^3+Y_j^3+(3g^2+4\kappa)X_j+(12g^2+4\kappa)Y_j$.
Substitute the displayed $g^2$ and expand $T$ for $j=1$.

Here the fixed plane cubic $H$ is geometrically smooth:
its top homogeneous piece has three simple roots (modulo
$5$ its dehomogenized cubic is coprime to its derivative).
The coefficient of the homogenizing square is a nonzero
multiple of $X-3Y$, not a factor of its homogeneous cubic.
An affine singularity would have $X=3Y$ and hence
$X=Y=0$, where the linear derivative is nonzero.
On $H$, zeros of the rational function
$(3Q-4\kappa)/7$ are the intersections with
$Q=4\kappa/3$. At these intersections $Y\ne0$ and the slope
$t=X/Y$ obeys
\[
 H_3(t)-3(t-3)(t^2-2)=7(23t^3+81t^2+87t+27).
\]
The latter cubic has three simple roots (again check
modulo $5$) and none is a root of $t^2-2$; each gives two
simple transverse intersections. At infinity the function
has only double poles: the homogeneous cubic is simple
and nonzero at slopes $\pm\sqrt2$. Thus the double cover
(3) is geometrically integral, of genus four by
Riemann–Hurwitz. Its smooth projective normalization
has $p+O(\sqrt p)$ points by the Weil bound; deleting the
finitely many points above infinity and degeneracies
leaves $\gg p$ actual affine parameters for all good $p$.

Within each candidate chart require all 24 physical role
scores (old 16 and new 8) distinct modulo $p$ and the
old common row score noncentral. These finitely many
polynomial conditions do not vanish identically on (3).
One explicit characteristic-zero point witnessing this is
$g=2,\ X=\mu t_0,Y=t_0$, $\mu=\sqrt2$ and
$\lambda_*=3+2\mu$, with
\[
 t_0^2=-B/[A(\lambda_*^2+\lambda_*+1)],\qquad
 A=(2\mu+1)/8,\quad B=5/2-2\mu .
\]
Take the positive $t_0$. On this line $u(t)=At^3+Bt$,
and $u(\lambda_*t_0)=u(t_0)\ne0$. To check the individual
distinctness, $0.129<t_0<0.131$ and
$0.751<\lambda_*t_0<0.764$ give respectively the following
disjoint enclosing intervals for the four scores in the
order $(a,b,x,y)$:
\[
 (-6.35,-6.32),\ (6.29,6.32),\ (5.59,5.63),\ (-5.67,-5.62),
\]
\[
 (-7.15,-7.11),\ (7.04,7.13),\ (3.08,3.20),\ (-3.27,-3.13).
\]
For $t=\lambda_*^j t_0$ at $j\ge3$, all raw roots lie
between $0.42t$ and $0.75t$, are distinct, and $f$ is
strictly increasing there; consecutive such positive
ranges are disjoint. Thus all selected $j=0,1,3,4,5,6$
roles have different scores at the witness. Reduction of
the witness in algebraic closures avoids finitely many
bad primes (the nonzero values have nonzero fixed norms),
so on good (3) these are genuine bounded Bézout deletions.

Moreover each raw role is a nonconstant linear function
on (3): it involves $g$ with nonzero coefficient, so
constancy would express $g$ as an affine-linear function
of $X,Y$ on the base cubic, contrary to the nonsquare
branched cover. The same therefore holds for its score.
A specified residue in one role excludes only a bounded
number of points of (3), uniformly by degree.
Greedily select $\gg p$ charts with 24-role score sets
pairwise disjoint; each chosen chart excludes only $O(1)$
candidate points. This is an actual construction of many
old-prime-clean charts, not a second lift of a repeated
residue or an equidistribution assumption on an input.

### Exact integer lifts, shared alphabet and a fresh observable direction

Choose a fixed $0<\sigma<1$ and a large good $p$, set
$n=\lfloor p^{1/(1+\sigma)}\rfloor$ and select
$R=\lfloor n/\log(2n)\rfloor$ disjoint charts. Let $M=n^2$.
On each chart choose positive even integer representatives
$g=O(p)$, and $X$ in a window near $20M$, $Y$ in a window
near $10M$, with lengths comparable to $M$, each in its
specified residue class. The chosen widely separated
windows guarantee $r,s\ne0$, positivity of all roots,
and $c>0$ as $g=o(M)$. Also the actual lower score grows
strictly when passing from $j=0$ to $j=1$, since $X,Y$ are
positive and all roots are beyond the fixed derivative
zeros. Thus $k=u_1-u_0$ and $c$ are nonzero genuine
integers divisible by $p$. Every original $4+4$ edge
and every new edge using $j=5,6$ is exactly equal,
by (1). Within and between charts all the 24 raw labels
are score-injective mod the **same old** $p$.

The original common integer alphabet contains the old
16 labels of every chart, padded to size $n$ by genuine
labels at height $\asymp M$ whose scores avoid the already
used old and new residues. This is possible since a cubic
takes at least $p/3$ residues and an interval of length
$p$ can be used for padding. Adjoin the new 8 labels of
every chart; the one resulting integer alphabet has
$n+8R=n+o(n)$ positive roots, polynomial (indeed
$O(M)$) raw height, and is itself still score-injective
mod $p$. This is one alphabet, not a family of recordwise
denominator clearings. At a sufficiently small common
nonzero real $\theta$, both unweighted Fourier sums are
near-full. On a small symmetric band around zero the
original and new quartet numerators are positive by
termwise positivity of their sinc integrals; the actual
old angular terms there also have positive real part.
This is not a claim that the tiny band is dominant, or
that these explicit charts have the weight scale of
the old unrestricted fixed-power excess source.

Write the two new actual measured quartet scores
$S_j=c+u_0+u_j$ at $j=5,6$. For fixed $g$ they are
polynomials in the two still-free lifts $X,Y$.
Their top cubic forms are
$(X^3+Y^3+X_j^3+Y_j^3)/8$. On the two eigenlines
of $T$ the ratio of the form values differs by the
multipliers $\lambda_*^{3j}$, so the two forms are
not proportional. Two nonproportional homogeneous
binary cubics have nonzero Jacobian (apply the
one-variable ratio derivative after homogenizing).
Thus their leading Jacobian is nonzero with fixed
integer coefficients, independent of $g$. Over all
but finitely many fresh characteristics the two
scores are algebraically independent. This is a
genuine fresh observable two-coordinate direction,
using real integer equality rather than projective
denominator calibration.

In particular one may choose the actual lifts once to
get bounded-degree late-surface escape on **the same
physical portfolio**. At each chart take the available
two product windows of even lifts, of size
$H\asymp M/p=n^{1-\sigma+o(1)}$ each. For fresh
$q\asymp n^{1+b}$, distinct from $p$, they inject
individually mod $q$. Any fixed nonzero $P_q(S_5,S_6)$
of bounded degree has mean vanishing probability
$O_d(1/H)$ on each independently sampled chart by
grid Schwartz–Zippel and algebraic independence.
There are polynomially many fresh primes and degree-$d$
polynomials at these bounded prime sizes. Hoeffding
for the $R$ independent physical choices, and a
union bound, give one single selection of lifts
for which **every** such late surface captures only
a power-small fraction of the unweighted genuine
positive charts. The row and column labels of a chart
are chosen jointly from its one actual Pell orbit; this
is not independent resampling of an endpoint score.
There are only $R$ charts in total, so no claim of
$q^{2-o(1)}$ support is made at superlinear $q$.

This explicit portfolio is spread over actual $c$ values.
For the fixed ratio $1:-2$ each exact $c$ still has
only divisor-many vertices by §1. In particular it
does not supply arbitrary many columns in one original
deep fixed-$c$ star, or prove that arbitrary input's
actual ratios admit bounded-height Pell action.


### Three fresh, jointly independent literal scores by lifting the role gap as well

The portfolio can expose three jointly independent literal
scores on the same fresh prime, still on one actual nonpure
integer alphabet. Use candidate companion columns $j=5,\ldots,9$
and include their roles in the fixed clean-greedy step (36
actual roles including the 16 old ones). The same algebraic
witness separates every role: its positive ranges at
successive $j\ge3$ remain disjoint. Lift the true role parameter
$g$ independently too, in a positive even window of length
a sufficiently small fixed multiple of $M$, while $X,Y$
are much larger. This preserves positivity, $c\ne0$, the old
modular equations, and gives a third product window of size
$H\asymp M/p$. The at most $20R$ new labels still cost $o(n)$.
All old and new raw scores remain distinct mod the same
physical $p$.

The full exact quartic-in-labels formula simplifies to a
cubic polynomial in the three lift variables:
\[
 8S_j=X^3+Y^3+X_j^3+Y_j^3
       +3g^2(X+4Y+X_j+4Y_j)
       +4\kappa(X+Y+X_j+Y_j).                              \tag{4}
\]
The $g^3$ and $gQ$ terms cancel because $S_j=c+u_0+u_j$.
On the two eigenlines set $X=\mu(U-V),Y=U+V$.
Define the four nonconstant mode polynomials
\[
\begin{aligned}
 A_3&=(1+2\mu)U^3,&
 B_3&=(1-2\mu)V^3,\\
 A_1&=U[3(1-2\mu)UV+3(4+\mu)g^2+4\kappa(1+\mu)],&
 B_1&=V[3(1+2\mu)UV+3(4-\mu)g^2+4\kappa(1-\mu)] .
\end{aligned}
\]
Then (4) is their linear combination with coefficients
$1+\lambda_*^{3j},1+\lambda_*^{-3j},
1+\lambda_*^j,1+\lambda_*^{-j}$ respectively.
For $j=5,\ldots,9$ this fixed five-by-four matrix has full
column rank: a vanishing linear combination at five
consecutive $j$ would vanish as a combination of the five
distinct exponential modes $1,\lambda_*^{\pm1},
\lambda_*^{\pm3}$ by Vandermonde, and thus have zero
coefficients. Also $A_3,B_3,A_1$ are algebraically independent:
$U,V$ are algebraic over $A_3,B_3$ and the coefficient
of $g^2$ in $A_1$ is nonzero over their function field.
Therefore some three of the actual fixed $S_j$ are
algebraically independent over $\mathbb Q$, and have a
nonzero integer Jacobian away from finitely many
characteristics. We can take precisely those three new
columns if fewer physical additions are desired.

The same product-grid and Hoeffding argument, now in three
actual lift variables, provides same-$q$ late-surface escape
in those three literal integer readings. Positivity and
all exact $4+4$ equations are unchanged. This is a rank-three
observable direction, not three-dimensional Haar support
from a portfolio of only $R$ actual records. The fourth
independent direction is absent from this particular fixed
Pell ratio model, which has only three lift variables.


## 5. Gluing two true Pell ratios gives four actual fresh directions

The three-coordinate ceiling of the fixed-ratio construction is
not a universal barrier to nonpure integer conservation. Still
with the **same fixed** $f(x)=x^3-7x$, keep the original rows in
the first ratio $(r,s)=(g,-2g)$. Use second-ratio vertices
$(r,s)=(g,-8g)$ for the two original columns and some new ones.
In this second ratio write $(U,V)=(X_2,2Y_2)$, so its norm
coordinate is $U^2-2V^2$ and the same integral Pell matrix
$T$ acts on $(U,V)$. By (1) the two genuine gaps agree exactly
when
\[
                  U^2-2V^2=X^2-2Y^2+168g^2-56.           \tag{5}
\]
This is an exact integer restriction, not just a fresh residue
condition. It has a four-free-coordinate integer chart
respecting every raw parity:
\[
\begin{gathered}
 \mathfrak a=U-X,\quad \mathfrak b=U+X,\quad
 \mathfrak c=V-Y,\quad \mathfrak d=V+Y,\quad
 \mathfrak a\in8\mathbb Z,\quad g\in2\mathbb Z,\\
 \mathfrak c=2+\mathfrak a z,\qquad
 \mathfrak d=-42g^2+14+\mathfrak a w,\qquad
 \mathfrak b=2z\mathfrak d+4w .
                                                               \tag{6}
\end{gathered}
\]
Indeed $\mathfrak a\mathfrak b-2\mathfrak c\mathfrak d
=168g^2-56$. With the displayed parities $X,U,Y$ are
even and $V$ divisible by $4$, so $Y_2$ is even.
The matrix $T$ preserves these parities in each ratio,
including $4\mid V$ in the second ratio. The parameters
$\mathfrak a,z,w,g$ are rationally recoverable from the
five coordinates on the open set $\mathfrak a\ne0$.

### Actual common old-prime roots and positive lifts

Over the old prime take the first-ratio row chart from (3).
Then choose a second-ratio point on the actual conic
\[
                    U^2-2V^2=73Q+616 \pmod p .                \tag{7}
\]
Discard the bounded base points where the right side is zero
or the earlier row conditions fail, and discard $U=X$.
For each remaining base point (7) has $p+O(1)$ points.
There are thus $\gg p^2$ eligible total points of the two
glued ratios before the remaining score-clean deletions.
On $\mathfrak a\ne0$ each mod-$p$ point specifies unique
parameter residues in (6).

Use old rows $j=0,1$ in the first ratio and old columns
$j=3,4$ in the second ratio; potential new columns are
$j=5,\ldots,9$ in the first and $j=5,\ldots,11$ in the
second. The polynomial count of roles is fixed. For the
first-ratio roles, the earlier base deletions still apply.
For each fixed smooth base fibre (7), every second-ratio
root is a nonconstant affine linear function of $U,V$.
At the two opposite slopes at infinity its homogeneous raw
coefficient is respectively of upper/lower type
$\pm\sqrt2\lambda_*^{\pm j}/2$ for $U_j/2$, or
$\lambda_*^{\pm j}/4$ for $V_j/4$. Thus two different
score roles in the second ratio cannot agree identically:
different iterate/type is distinguished by these leading
cubic coefficients on at least one slope, and opposite
roles of a fixed iterate and type differ by a genuine
nonzero quadratic, since $g\ne0$. A first-ratio role
is constant on this fibre and cannot agree identically
with one of its varying second-ratio roles. Likewise
the score of a binary pair in the second ratio is not
identically central (its leading sum on the positive slope
does not vanish). All these deletions cost only $O(1)$
per fibre by Bézout, after excluding finitely many fixed
bad primes. So the $\gg p^2$ good choices above survive.

For any specified old score residue, a first-ratio role
has $O(1)$ possible base points with $O(p)$ points per
fibre; a second-ratio role has $O(1)$ points in each
smooth fibre. Thus any specified score residue rules
out only $O(p)$ complete choices. Greedily choose
$\gg p$ entire role-disjoint charts; they are fully
score-clean across original and new roots on the same
old prime. No small-regulator distribution assumption
on an adaptive input is being used.

Now lift $\mathfrak a,z,w,g$ in the specified residues
in four independent actual integer windows, with the
parities in (6). For instance let $\Lambda=pH$, where
$H$ tends to infinity polynomially in $n$, and take
\[
 \mathfrak a\in[100\Lambda,101\Lambda],\quad
 z\in[10\Lambda,11\Lambda],\quad
 w\in[1000\Lambda,1001\Lambda],\quad g\in[\Lambda,2\Lambda].
\]
Each window has $\gg H$ eligible values and can be
trimmed to the same exact length at fixed step $p$ or
a fixed multiple of $p$. Equations (6) give $X,U$ at
scale $\Lambda^3$, $Y,V$ positive at scale $\Lambda^2$,
and $g$ smaller. Hence $c>0$, the old row's actual
$u_1-u_0>0$, all roots of all iterates are positive,
and both $c$ and this row lag are genuinely divisible
by the same old $p$. Every new column has the old
exact $c$ by (5); both old rows are left unchanged.
All the old and new $4+4$ integer equations now hold,
not merely mod $p$. Heights are polynomial, but
**this four-parameter positive construction does not
assert the critical $M=O(n^2)$ height**.

Select $R=\lfloor n/\log(2n)\rfloor$ charts at a common
$p\asymp n^{1+\sigma}$, pad their original alphabet
with actual distinct-score filler, and adjoin the
bounded number of new roots per chart. The shared old
and enlarged alphabets are both $p$-score-clean; the
enlargement is $o(n)$ roots. Exactly as before one
true short centered arc has both Fourier sums near-full
and positive real old and new quartet numerators on
their actual edges; we only need its original nonzero
angle, not its dominance in the eighth moment.

There is a smaller-height version of the same rational chart.
Set $\Lambda=pH$. Lift $\mathfrak a\in8\mathbb Z$ at scale
$\Lambda$, and $\mathfrak c\equiv2\bmod8$ at a sufficiently
larger constant times $\Lambda$, with their specified old
residues. Among the $\asymp H$ lifts for $\mathfrak c$,
there are at least $H/L$ with
$\gcd(\mathfrak c/2,\mathfrak a)=1$: use inclusion-exclusion
in the progression (the odd prime factors of $\mathfrak a$
are prime to its fixed stride), a lower bound
$\varphi(\mathfrak a)/\mathfrak a\ge L^{-1}$, and an error
$2^{\omega(\mathfrak a)}=L$. Lift the even $g$ at scale
$\Lambda$ as well. Choose $\mathfrak d$ in its specified
old residue and in the unique residue mod $\mathfrak a$
solving
\[
             (\mathfrak c/2)\mathfrak d+42g^2-14=0
                        \pmod{\mathfrak a}.
\]
The two moduli are coprime by the old chart condition
$\mathfrak a\not\equiv0\bmod p$. This automatically
gives $\mathfrak d\equiv6\bmod8$. Define
\[
             \mathfrak b=(2\mathfrak c\mathfrak d
                              +168g^2-56)/\mathfrak a .
\]
It is an integer multiple of four and retains its old
residue; (5) and all raw parities hold exactly. The $H$
choices of $\mathfrak d$ can be at scale $\mathfrak a pH
\asymp\Lambda^2$. Now $\mathfrak b$ is also at scale
$\Lambda^2$ and we can choose it much larger than
$\mathfrak d$ by the choice of the constant for
$\mathfrak c$. Thus all the earlier positivity and
native conditions hold with **raw height $O((pH)^2)$**.
Taking $H=n^\epsilon$, this is $n^{2+2\sigma+2\epsilon}$,
arbitrarily close in exponent to the critical height,
but not a fixed-$\sigma$ critical-height assertion.

This is a birational change of the four lift variables:
$\mathfrak a,\mathfrak c,g,\mathfrak d$ in place of
$\mathfrak a,z,w,g$. Thus after clearing powers of
$\mathfrak a$ any fresh nonzero test in the same four
independent scores is a bounded-degree nonzero polynomial.
Choose fresh $q>\max\mathfrak a$ (for example
$q\asymp n^{1+b}$ with $b>\sigma+\epsilon$) and $q\ne p$.
At each step the available true integer lifts inject
mod $q$, including the last step of stride $\mathfrak a p$.
A successive grid-root argument (first a nonzero
coefficient in the last variable, then back through the
earlier variables) bounds the conditional zero probability
by $L/H$ despite the triangular dependence of the sets.
Independence across genuine charts and the same finite
polynomial union then fix one shared clean portfolio with
the earlier late four-coordinate escape at this reduced
height.

### Four independent true measurements, not four formal hashes

The first-ratio companion scores at $j=5,\ldots,9$
algebraically recover $X,Y,g$ by the four-mode argument
of §4. Hence the actual $c,u_0$ are known algebraically
from them. Each second-ratio companion edge score is
$c+u_0+u^{(2)}_j$, so the latter true lower scores can
be read algebraically as well. On the eigenbasis of
$T$, the expressions $u^{(2)}_j$ are linear
combinations of the seven exponential modes
\[
               \lambda_*^{3j},\lambda_*^{2j},
               \lambda_*^j,1,\lambda_*^{-j},
               \lambda_*^{-2j},\lambda_*^{-3j}.
\]
The coefficient at each of the extreme modes is a
nonzero fixed multiple of the corresponding eigen-coordinate
cubed: the linear root terms on that eigenline are
$\pm\sqrt2/2$ and $1/4$, whose cubes do not cancel.
Seven consecutive $j=5,\ldots,11$ recover these
coefficients by Vandermonde. Thus these genuine
second-ratio scores algebraically recover both $U,V$.

The whole family of actual new edge scores therefore
has transcendence degree four: by (6) the four free
parameters are rational functions of the recovered
coordinates. Some fixed four of those true quartet
scores have nonzero Jacobian in the four integer
lift variables, and the same holds over every good
fresh prime. The fixed polynomials' bounded degrees
allow the same Schwartz–Zippel and Hoeffding argument
as before on the **four** actual lift windows. One
single shared clean integer portfolio can thus be
chosen so that almost no true positive charts lie on
any late bounded-degree hypersurface in these four
genuine same-fresh-prime measurements. Neither
calibration nor formal translations replace their
true equalities. This remains a constructed family,
spread over exact $c$, not four-dimensional total
variation and not a supply of integer successors
for arbitrary deep original fixed-gap stars.


## 6. Going to a different norm-ideal orbit can still give a small true companion

The unit-lattice obstruction of §2 is sharp as an obstruction
to its stated mechanism. It is not an obstruction to every
integral companion at those same role gaps. There is an
explicit genuine cross-orbit family in the same hard order.

Keep $m=2^j$, $D=2m^2$, $r=1,s=-D$ and work with the
same fixed nonpure cubic. Take positive odd integers $B,z$
and factor the norm point in $\mathbb Z[\sqrt2]$:
\[
 \alpha=(B+2m\sqrt2)(z+2m\sqrt2)
        =(Bz+4D)+2m(z+B)\sqrt2 .
\]
Conjugate just one actual factor and then conjugate the product
as necessary to get the new pair of positive midpoints:
\[
        (X_+,Y_+)=(Bz+4D,\,2(z+B)),\qquad
        (X_-,Y_-)=(Bz-4D,\,2(z-B)).
\]
They have identical norm
$(B^2-4D)(z^2-4D)$ after writing $X+mY\sqrt2$; hence by (1)
they give the same exact old $c$ at the same literal $r,s$.
If $B\asymp m$ and $z\asymp10D$, both are positive proper
integral four-root vertices and their eight raw roots are
all different. The two $r$-pair centers are separated by
$4D$ at size $\asymp m^3$; the $s$-pair centers are
separated by $2B\ll D$ at size $\asymp D$ and its
opposite roots cannot meet. The $X$'s are odd and different.
By §2 these two points cannot be joined by a sign or any
norm-one unit multiplication within the polynomial-height
box: either choice of overall conjugation would require a
nonzero lattice-return exponent $\gg m$.
Thus they lie in genuinely different signed norm-ideal
orbits, not merely different representatives of the
same Pell orbit.

These actual companions can be made native and clean
at critical raw height, still without a regulator hypothesis.
Take $1/2<\sigma<1$, and primes $p\asymp m^{1+\sigma}$,
excluding the $O(1)$ divisors of fixed polynomial-height
nonzero bad integers in the following argument. Put
\[
 K=(D^3-1+4\kappa(D-1))/3.
\]
To require $p\mid c$, choose
$(B^2-4D)(z^2-4D)=K\bmod p$.
Assume $p\nmid D$ and $K\ne0,16D^2\bmod p$.
On $B\in[m,2m]$ odd, the relation
\[
                 z^2=4D+K/(B^2-4D)
\]
is soluble for $\gg m$ choices. The bounded-degree
rational function has simple poles and simple zeros
over the algebraic closure, so the complete
multiplicative-character/additive-twist sums
are $O(\sqrt p)$ by the Weil bound. Completion on
the actual odd progression costs $O(\sqrt p\log p)$;
this is $o(m)$ since $\sigma<1$. There are therefore
many true modular choices before excluding the
finitely many non-clean or central cases.

Indeed on the smooth bidegree $(2,2)$ curve at
$B=\infty$ one has $z=\pm2\sqrt D+O(B^{-2})$.
The four $r$-role raw roots have leading slope
$\pm\sqrt D$ in $B$, with different constant terms
$\pm2D\pm1/2$. The $s$-role raw roots instead have
slopes $+1$ or $-1$ and distinct constants within a
given slope. Hence if $p\nmid D^3-1$ and the finitely
many other denominators/differences, no equality
of two distinct raw scores or centrality of either
binary score is an identity on the curve. Each
deletion costs only $O(1)$ Bézout points. Taking
a genuine odd lift $z\asymp10D$ of a remaining
choice gives the two exact positive integral
vertices with polynomial height $M\asymp m^3$.
Their common $c$ is nonzero (both quadratic norm
factors are of opposite sign and the leading
terms in (1) are negative). The eight score residues
are all different, and their exact common gap
satisfies $p\mid c$.

Pad with unused genuine score residues to
$n\asymp m^{3/2}$ roots at height $M$ (a macroscopic
high range contains each old raw residue).
Thus $M\asymp n^2$ and $p$ is superlinear, with both
old and new columns contained in one common positive
integer palette that is still score-clean at that
$p$. The actual two vertices give a proper exact
$4+4$ edge; this does **not** assume their two
lower scores agree modulo $p$ or that they can
be placed as the two native rows of a deep star.
This example separates an actual non-unit integer
mechanism from the fixed-ideal Pell obstruction
without asserting that generic actual elements have
a useful factorization of this shape.


## 7. Critical-height version: select the small split differences before lifting

A further construction reaches the actual critical raw height
$M\asymp n^2$, not merely a nearby exponent. Choose small fixed
positive $\sigma,\epsilon$ with $7\sigma+4\epsilon<1$,
an old $p\asymp n^{1+\sigma}$, and set
\[
         H=\lfloor n^\epsilon\rfloor,\qquad
         L_0\asymp n^{1-\sigma-\epsilon}.
\]
Inspect genuine modular charts of (3),(7) whose **ordinary
integer representatives** satisfy
\[
 \mathfrak a\in[L_0,2L_0]\cap8\mathbb Z,\qquad
 \mathfrak c\in[20L_0,21L_0],\quad
 \mathfrak c\equiv2\bmod8 .
\]
These two small windows contain $\gg L_0^2$ good actual
modular charts. To see this, take the complete additive
Fourier transform of the two split differences
$(U-X,V-Y)$ on the chart pool before deleting role
collisions. At zero frequency the mass is
$p^2+O(p^{3/2})$. At each nonzero frequency, sum over
the $O(p)$ eligible old curve points, and inside each
over its smooth conic (7). The nonzero additive Fourier
coefficient of a smooth central conic is $O(\sqrt p)$,
by quadratic Gauss sums and the usual Kloosterman
bound (as in the original translated-quartet proof).
The extra $X,Y$ translation of the fibre has modulus
one. Completing the two actual small progression
windows therefore gives an error
$O(p^{3/2}\log^2p)=o(L_0^2)$. The entire role-collision
deletion costs only $O(p)$ charts globally, hence
also does not affect this lower.

One may additionally require
$\gcd(\mathfrak c/2,\mathfrak a)=1$ with the same lower.
For any fixed finite set of odd primes, inclusion-exclusion
and the same completion on their fixed subprogressions
pay the correct local product $\prod_\ell(1-\ell^{-2})$.
The tail pairs with a common divisor above a fixed
threshold $B$ are only
$O(L_0^2/B+L_0\log L_0+L_0)$ by counting ordinary
integer multiples in the two windows. Crucially each
prescribed $(\mathfrak a,\mathfrak c)$ has only $O(1)$
genuine base/chart choices: substituting
$U=X+\mathfrak a,V=Y+\mathfrak c$ sets
\[
 2\mathfrak a X-4\mathfrak c Y+\mathfrak a^2-2\mathfrak c^2
                       =72Q+616 ,
\]
a nonzero quadratic which cannot contain the irreducible
plane cubic $H(X,Y)=0$. Bézout and at most two choices for
$g$ give the asserted uniform cap. Thus the tail costs
an arbitrarily small proportion after taking $B$ a
sufficiently large absolute constant.

Do **not** lift the two small split differences. Lift
the even $g$ in its specified old residue in a window
of size $pH$, and lift $\mathfrak d$ exactly as in the
triangular CRT chart above, now at scale
$\mathfrak a pH\asymp n^2$ with $H$ choices. The resulting
$\mathfrak b$ is at scale $n^2$: the leading term is
$2(\mathfrak c/\mathfrak a)\mathfrak d$ and
$g^2/\mathfrak a=O(n^{1+3\sigma+3\epsilon})=o(n^2)$.
The fixed constant of the $\mathfrak c$ window makes
$X,U\gg Y,V$ with all positive, and $g=o(n^2)$.
The fixed finite Pell iterates keep all actual original
and new heights $O(n^2)$. Their same $p$ and all
exact conservation equations remain as before.

Finally choose $R=\lfloor c_0 L_0^2/p\rfloor
=n^{1-3\sigma-2\epsilon+o(1)}$ charts, for sufficiently
small absolute $c_0>0$, sequentially uniformly from the
remaining pool. Removing all score conflicts from each
selected chart deletes $O(p)$ possibilities, so every
stage still has a fixed fraction of the $\gg L_0^2$
pool. This gives one common score-clean original and
integer-enlarged alphabet, after padding, with $o(n)$
new roots and macroscopic original height $\asymp n^2$.
No old root copy with a repeated $p$-score is introduced.

For a fixed nonzero bounded-degree late test in the
four genuine scores of §5, compose with the birational
coordinates and clear the bounded power of
$\mathfrak a$. Inspect a nonzero coefficient of
this polynomial regarded as a polynomial in
$(g,\mathfrak d)$. At the given fresh prime the
exceptional $(\mathfrak a,\mathfrak c)$ pairs in
the two small windows are only $O_d(L_0)$ by the
grid root bound, hence only that many true charts
by the fixed-pair cap. Conditional on a nonexceptional
chart the two actual lift windows give zero
probability $O_d(1/H)$ by the successive grid test,
as $q>\max\mathfrak a,H$ and $q\ne p$.
Thus at each draw of a true chart and its genuine
lifts the conditional probability is $O_d(1/L_0+1/H)$.
The bounded-difference martingale estimate, followed
by the finite polynomial union in the preceding
construction, fixes one actual choice giving the same
four-coordinate late-surface escape on a polynomial
fresh bank, at the **critical** height. This is still
a specific constructed portfolio, not an assertion
about the dominant band or exact-$c$ multiplicity
of an arbitrary excess input.


## 8. A genuine fixed-c nonpure family: the split zero-norm exception can carry a large actual star

This is an explicit positive construction, not a ubiquitous supplier.
Its many columns have **one and the same exact integer** $c$; the
old true prime and the two original rows remain fixed. It goes past
a single new orbit point, but not past the $Ln$ split zero-norm
receiver in §1. In particular it does not account for the
$Q\gg n$ sector of the unrestricted original problem.

Use the one fixed cubic $f(x)=x^3-21x$. For an integer $\ell>1$ put
\[
 (a,b;x,y)=(t+4\ell,\;2t-\ell;\;t-4\ell,\;2t+\ell).
\]
The old positive and negative pair scores are $u(t)+c$ and $u(t)$,
respectively, where direct integer expansion gives
\[
 \begin{split}
 u(t)&=9t^3+(54\ell^2-63)t-63\ell^3+63\ell,\\
 c&=126\ell(\ell^2-1).
 \end{split}                                                      \tag{8}
\]
Changing $t$ moves the two role pairs at unequal speeds, so this
is not a common raw translation. The two gaps are
$(r,s)=(8\ell,-2\ell)$, and the read midpoints $(X,Y)=(2t,4t)$
satisfy $4X^2-Y^2=0$. Thus (8) is a sharp geometric example inside
the genuinely split zero-norm exception, rather than another
orbit of a nonsplit norm form.

### Literal old-prime and privacy gates

Take $0<\sigma<1$, a good $p\asymp n^{1+\sigma}$, and one
common $\ell\asymp n^2$ with $\ell\equiv1\pmod p$ (the implicit
constant can be small and positive). In the long progression
of available choices, at most one residue of the lift index
modulo $p$ makes $p^2\mid c$: its linear coefficient in
$c/p$ is the unit $252\bmod p$. Choose $v_p(c)=1$. Because
$u(t)\equiv9(t^3-t)\pmod p$, take the original row residues
$t_0,t_1$ on
\[
             t_0^2+t_0t_1+t_1^2=1,\qquad t_0\ne t_1.
\]
This smooth affine conic has $p+O(1)$ points. Remove
$u(t_0)=0$ and $3t_1^2-1=0$, and require all eight old role
scores distinct. These are bounded exclusions, not an
independence assumption. Indeed along the conic the
remainder of $f(A t_1+B)$ modulo the monic equation in
$t_1$ has coefficient
\[
             A^3+A(3B^2-21)-3A^2 B t_0
\]
on $t_1$. Each role in (8) has $A\in\{1,2\}$ and
$B\in\{\pm4,\pm1\}$ nonzero. This coefficient is nonzero
in the rational function field of the first projection,
whose quadratic discriminant $4-3t_0^2$ is not a square.
Thus no one of these second-row scores is a function of
$t_0$ alone; in particular none equals any first-row
score identically. Same-row score equalities are
nonidentities of univariate cubics. All the other excluded
polynomials are plainly nonidentities, and Bézout applies
after omitting finitely many small characteristics.

Choose two disjoint, ordered windows of length $\asymp n^2$ for
the real lifts of $t_0,t_1$, both much farther from zero than
$4\ell$. Then $k=u(t_1)-u(t_0)>0$, $p\mid k$ exactly on those
residues, and the nonzero derivative condition at $t_1$ allows
$v_p(k)=1$ by deleting one lift-index residue mod $p$.
Both rows use only positive roots. We can likewise choose
$\asymp n$ original and additional column residues $t$ with
all scores distinct from each other and from both original
rows, since each occupied individual score forbids only
$O(1)$ candidate residues per role and $n=o(p)$. Also remove the
bounded set of within-column same-parameter equalities. Use
separate column lift windows of length $\asymp n^2$.
The individual equality of scores of the original quartets,
and each equality between a row and any new column, are exact:
\[
                    (u(t_i)+c)+u(t)=u(t_i)+(u(t)+c).
\]

If physical properness includes every nonempty strict subset
of the signed scores, it can also be enforced on all these
row-column octets. In a strict column subset, the leading
cubic coefficient can vanish only by including both members
of a same-slope pair (the leading magnitudes are $1$ and $8$).
If exactly one same-slope pair is selected, its quadratic
coefficient is nonzero since $\ell\ne0$. Hence only the empty
and full signed subsets of the four column terms are constant
in $t$. Use this same argument first to give each individual
row no nonempty zero signed subset (the whole signed row has
sum $c\ne0$). An octet subset with full column part then
reduces to the complement of its row part, and one with empty
column part to its row part. Every remaining proper-subset
degeneracy deletes only $O(1)$ available lifts of that column.
All full stars have literal physical privacy, not just
ordinary equality with copies of one raw root.

Choose the number of original columns as a sufficiently
small constant times $n$, and the additional columns to be
a growing $o(n)$ number if desired. Their common positive
alphabet can be padded to cardinality $n$ at raw height
$\asymp n^2$: each unused score residue can be realized in
a padding interval of length $p$ at that height, and at
least $p/3$ residues occur. The extended alphabet has
$n+o(n)$ roots and remains old-$p$ score-injective including
all newly added roots. A single sufficiently small nonzero
actual $\theta$ gives positive relative real parts and a
near-full unweighted spectral band for both alphabets. This
is not a dominant-band or excess assumption.

### Independent readings with the same exact c and same two old rows

Fix any integer $j\ge1$ and keep the two old row lifts and
$\ell$ unchanged. For each block of $j$ different selected
new columns, take its $j$ literal quartet readings
$c+u(t_0)+u(t_l)$, one per column. For every fresh $q\ne p$
outside fixed small characteristics, each of these is a
degree-three polynomial of its own lift index with nonzero
leading coefficient $9p^3\bmod q$ (use step $p$). Thus
composition with any nonzero degree-$d$ polynomial in
the $j$ readings is a nonzero polynomial of degree at
most $3d$. Use $H$ lift choices per column with
$1\ll H\le \min(q,n^2/p)$; deleting the bounded properness
exceptions changes the bound on any fixed hypersurface
to $O_{j,d}(1/H)$. Each of polynomially many disjoint
blocks may choose its own independent genuine lifts. If
the number of blocks and $H$ have fixed positive power
sizes, a concentration bound and the finite union over
all bounded-degree polynomials and a polynomial bank of
such $q$ select one fixed shared positive integer alphabet
on which a power-small fraction of blocks hit any late
surface. There is no assertion that the sparse set fills
the entire $q^j$ grid. The $j$ independent readings require
$j$ actual new columns; the two edges from the old rows
through a **single** new column still differ by the one
known integer $k$.


## 9. One actual small nonsplit unit gives private integral continuations at the original p

The following is a conditional receiver for individual original
columns, not a distribution assertion about their true unit
sizes. Take a positive, already old-$p$ score-injective
physical column with $(r,s)=g(a,-b)$, $a,b>0$ coprime,
$D=ab$ nonsquare, $p\nmid2Dg$, and noncentral lower
binary score modulo $p$. Suppose a genuine positive unit
$u+v\sqrt D$ has norm one. Take it already to a bounded
power so that its actual action
\[
          (X,Y)\longmapsto (uX+bvY,\ avX+uY)
\]
preserves midpoint parity (the determinant is one, so its
reduction modulo two has bounded order).
It preserves the exact norm and hence the exact original
$c$. With $u,v>0$ it preserves positivity of the four
recovered integer raw labels.

Fix a finite set of old rows and forbidden old score residues.
Some bounded number $K$ of iterations suffices for a new
column to be private from all these roles and itself, provided
the eigenvalue of the unit has order greater than $K$
modulo the old $p$. In particular one need not separately
assume this modular order when $(2u)^K<p^2$: norm one
and eigenvalue $1$ at one place would give $u_j\equiv1$,
$v_j\equiv0\pmod p$ and hence
$(u_j-1)(u_j+1)=D v_j^2$ forces $p^2\mid u_j-1$.
But $1<u_j\le(2u)^j$. This uses the original $p$,
not a subsequent change of prime.

Indeed over the algebraic closure of the field of residues
the $j$-th physical role is an affine Laurent-linear function
of the parameter $z=(u+v\sqrt D)^j$. The old noncentral
condition prevents $X,Y$ both vanishing modulo $p$
(the pairs would then be opposite at the depressed center).
Thus every role has a nonzero coefficient in $z$ or
$z^{-1}$, and its cubic score is nonconstant. Each
specified old score forbids only $O(1)$ values of $z$.
For the collision between two distinct roles of the new
column, their Laurent-polynomial difference is nonzero
already at $z=1$, by old $p$-injectivity on the input
column. This argument also works when the old norm is
zero modulo $p$. It does not assert that finite iterates
avoid an entire size-$n$ old palette of residues.

Exact properness can also be enforced against any fixed
number of proper old rows. Over the real quadratic field
a signed nonempty strict subset of the four column scores
cannot be constant on the orbit parameter. Its cubic
coefficient at infinity can vanish only if it includes
both members or neither member at each of the two same-slope
groups: the ratio of the two nonzero real leading slopes
is $\sqrt D/a\ne1$ since $D$ is nonsquare.
Having exactly one complete signed pair then gives a
nonconstant quadratic term, as its actual raw gap is nonzero.
Only the entire signed column is the constant $c$.
Consequently after the trivial all/none column terms,
each strict proper-subset zero against a fixed old row
forbids only a bounded number of exact iterates. If the
old rows have no internal nonempty signed zero subset,
the all/none tests do not cause an obstruction. Enlarging
$K$ by a fixed constant absorbs these further choices.

Every chosen row is unchanged, hence its actual
$p$-divisible original gap remains unchanged. If the input
height is $M$, the new height is at most
$O(M^2(2u)^K)$ for fixed $K$: use $a,b\ll M$ and
$|v_j|<u_j\le(2u)^j$. This does not amount to
keeping the critical $M$ unchanged. The deterministic
construction does not supply a small unit on an arbitrary
physical closed orbit. The hard lattice in §2 rules out
that missing implication.


## Reproducible physical checks

All runs use the repository's GitHub Actions, and the Node
fixture is [pinned here](https://github.com/Su-long-ai/math/blob/43806f735246e65b51eab2dde2965e3576eea26b/experiments/support-original-four-weighted-spectral-chords.js).

- [Run 48866661841](https://github.com/Su-long-ai/math/actions/runs/48866661841/job/150271721131):
  the hard $2$-adic norm lattices at $m=32,64,128,256$,
  the exact first integral raw unit return after parity,
  and the true common two-coordinate Pell portfolio.
- [Run 48867331161](https://github.com/Su-long-ai/math/actions/runs/48867331161/job/150274092383):
  three glued same-gap integer charts, 96 true original/new
  edge comparisons and rank four at the same fresh $q=3001$
  (old $p=2003$; $300$ old and $144$ new roots). These are
  the unrestricted lift windows of §5, not the critical-size argument.
- [Run 48867740479](https://github.com/Su-long-ai/math/actions/runs/48867740479/job/150275546236):
  true cross-ideal companions for $m=16,32,64,128$,
  preserving each actual $p\mid c$ and one clean positive
  critical-scale physical alphabet per experiment.
- [Run 48869243953](https://github.com/Su-long-ai/math/actions/runs/48869243953/job/150280945065):
  the short split-coordinate window of §7 has 897 actual
  coordinate pairs with at most six chart choices per pair
  in this test. Two selected clean charts retain the identical
  old $p=2003$ and exact same integer conservation and
  native row differences, with $500+96$ distinct physical
  labels and maximum uniterated midpoint $21{,}059{,}666$.
  The separate rank-four test from §5 runs in this job too.
- [Run 48869686745](https://github.com/Su-long-ai/math/actions/runs/48869686745/job/150282485688):
  one fixed exact $c=150748595523519840$ and unchanged
  original rows yield 40 old and 40 additional columns,
  all 160 genuine proper edges of §8. The whole padded
  $500+160$ root alphabet remains score-injective at
  $p=2003$; both $c$ and $k$ have valuation one. All
  40 additional columns have unit lift derivative at
  the same fresh $q=3001$, in eight disjoint blocks of
  five genuine readings. Maximum positive raw root
  $3{,}143{,}464$. These are finite physical regressions,
  not checks of asymptotic excess or full residue TV.
