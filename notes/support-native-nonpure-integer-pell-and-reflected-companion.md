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
