# Three actual Markoff conic moves: independent audit, exceptional edges and pointwise score readings

This is a local rational continuation result. It does not
manufacture ordinary integer companions or prove an eighth-moment
upper. Its fresh prime is chosen separately; it is not sampled as
a divisor of the original lag. The existing original prime and
the unchanged original rows are retained.

For $f(x)=x^3+\kappa x$ and actual $(a,b;x,v)$ put
\[
 h=a+b-x-v,\quad u=a+b+x+v,\quad
 y=2(a-v)-h,\quad z=2(a-x)-h,\quad
 t=(16c-h^3-16\kappa h)/3,
\]
where $c=f(a)+f(b)-f(x)-f(v)$. Expanding the four actual
roots from the inverse signed linear change (denominator four)
gives $h(u^2+y^2+z^2)+2uyz=t$. In particular $u$ is
the full raw sum, not the lower raw sum; the latter is
$(u-h)/2$. Work over $q>3$, $h\ne0$, $t\ne h^3$.

## Regularity and the normalized kernel

A retained coordinate $z$ is called regular when
$z^2\ne h^2$ and $hz^2\ne t$. Both conditions matter:
when $hz^2=t$ and $z^2\ne h^2$ the conic may have only
one point or nearly $2q$ points. The symmetric matrix
\[
 N(z,y)=1+\chi((z^2-h^2)y^2+h(t-hz^2)),\qquad
 d(z)=\sum_yN(z,y)
\]
counts actual $u$'s. For regular $z$,
$d(z)=q-\chi(z^2-h^2)$ exactly. For any $z$,
$d(z)\le 2q$; at most four $z$ are irregular.
For a genuine proper original column, $z^2=h^2$ would
force $a=x$ or $b=v$, and the corresponding condition for
$y$ would force $a=v$ or $b=x$. Both $hz^2=t$ and $hy^2=t$
would force $y=\pm z$, which would force $a=b$ or $x=v$.
Hence after excluding the actual prime divisors of $h$,
$t-h^3$ (clear its fixed denominator) and the six raw
differences, some first matching is regular. The other
coordinate of the starting vertex need not be regular.

Uniformly resample each *whole* conic with fixed coordinate,
first $z=z_0$, then $y$, then $z'$. This is not uniform
choosing of its projected $y$ or $z'$ values. The two-step
distribution of $z'$ is
\[
 P_2(z')=\sum_{y:d(y)>0}
              \frac{N(z_0,y)N(z',y)}{d(z_0)d(y)} .
\]
The at most four irregular $y$ have total first-step mass
$O(1/q)$. In the regular $y$ sum, replacing all denominators
by their common leading sizes costs $O(q^{-2})$ per $z'$.
For regular $z'\ne\pm z_0$ the two Legendre factors have
two distinct nonzero root squares: the function
$h(hz^2-t)/(z^2-h^2)$ is a nonconstant Möbius function
of $z^2$. Consequently the nonconstant product has four
distinct roots over the algebraic closure. The elementary
quadratic sum formula and the
[Weil character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/)
then give $P_2(z')=q^{-1}+O(q^{-3/2})$ uniformly after
removing irregular $y$. There is no assumption about a
uniform originally sampled field point. The finitely many
other $z'$ carry $O(1/q)$ mass after ignoring the exceptional
$y$. The target uniform surface measure has $z'$ marginal
$d(z')/\sum_z d(z)=q^{-1}+O(q^{-2})$ off the irregular
coordinates. Step three is its exact conditional law,
so the total variation comparison is $O(q^{-1/2})$.

### Stronger pointwise lower-score comparison

One may simply condition the middle $y$ to be regular
(losing $O(1/q)$). In this conditional chain,
$P_2(z')\ll d(z')/q^2$ for **all** $z'$. Thus after step
three the mass of any surface point is $O(q^{-2})$;
on regular $z'\ne\pm z_0$ it is
$|\mathcal S_q|^{-1}+O(q^{-5/2})$.

The ordinary lower binary score $\beta$ has $q+O(\sqrt q)$
surface preimages outside a bounded set. More explicitly,
at lower raw sum $S$ and upper raw sum $S+h$, the two
ordered differences have independent squares
\[
 \frac{4\beta-S^3-4\kappa S}{3 S},\qquad
 \frac{4(\beta+c)-(S+h)^3-4\kappa(S+h)}{3(S+h)} .
\]
The single Legendre sums have simple poles at their
respective centers away from $\beta=0,-c$. For their
product, also omit the at most two $\beta$ for which
the other function has a zero at the first center:
$4(\beta+c)-h^3-4\kappa h=0$ or
$4\beta+h^3+4\kappa h=0$. This leaves a private
simple pole and justifies the character bound for the
product. The exceptional fibers, including the freedom
of one difference at $S=0,-h$, have only $O(q)$ points.

Each exceptional $z'$ lives on a union of at most two
plane conic components. Even if the literal cubic
$\beta$ is constant on one, there are only boundedly
many such constant values. After deleting these further
values, Bézout bounds the $\beta$ fiber on each exceptional
$z'$ by $O(1)$. Summing the pointwise surface error above
now gives the stronger
\[
                 \mathbb P(\beta=b)=q^{-1}+O(q^{-3/2})
\]
outside $O(1)$ values of $b$, in the middle-regular chain.
In particular every generic specified ordinary fresh
score residue is attained by a true rational continuation
of **a single** original seed, not an average of unrelated
seeds. This comparison is not strong approximation
for the fixed integral Vieta orbit (compare the precise
integral-orbit question in
[Bourgain–Gamburd–Sarnak](https://comptes-rendus.academie-sciences.fr/mathematique/item/10.1016/j.crma.2015.12.006.pdf)).

## Simultaneous actual lifts and a genuinely necessary singular guard

A conic move fixing $z$ from true rational $(u,y)$
uses direction $(Q,P)$ with quadratic coefficient
$A=h(P^2+Q^2)+2zPQ$ and linear coefficient
$B=2[h(uQ+yP)+z(yQ+uP)]$. Its second intersection
is $(u-QB/A,y-PB/A)$. The true tangent has $B=0$,
$A\ne0$ on a smooth conic. The analogous formula
fixes the other matching. One affine $q$-point determines
a line through the reduced starting point, with unit
$A$; for the same reduced point use its tangent.
A nonzero leading coefficient follows from the two
finite intersections, or from the absence of a line
component for a smooth tangent.

Represent the actual rational tangent direction by
coprime integers $(Q_0,P_0)$. Choose directions
$(RQ_0+e_1,RP_0+e_2)$ with $R=1\bmod p^a q$ and
$e_i=0\bmod p^a$, also prescribing the fresh direction
modulo $q$. Large $R$ makes the true real movement
arbitrarily small. At the old $p$ take $a$ beyond
the valuation of the actual $A$ on the tangent and
the desired accuracy. This does **not** assume the
old-$p$ conic has good reduction. The coordinates
remain $p$-integral, and stay in the same actual
$p^v$ classes if requested. All three exact rational
moves preserve $c,h$; since the real change can be
power-small, the same actual angular values are changed
by a power-small amount in any fixed bounded real band.
Fixed three moves, polynomial-height data and
polynomial precision use polynomial rational height.
This does not identify the enlarged rational Fourier
sum with an integer-frequency torus moment. Returning
a companion in its original residue class also does
not make several companions from that one seed
simultaneously score-injective at the old $p$.

The singular guard $t\ne h^3$ is real. When $t=h^3$,
the discriminant factors as
$(z^2-h^2)(y^2-h^2)$. Outside $y=\pm h$ the walk
never changes between the two signs of
$\chi(z^2-h^2)$, so a regular initial $z$ has
three-step TV at least $1/2-O(1/q)$ from the
uniform surface. An honest positive integer example
is $f(x)=x^3-21x$ at $(314,470;506,170)$: $h=108$,
$c=312660$, and the actual old $p=193$ divides $c$
with four distinct score residues $175,167,60,89$.
The singular branch is still separately budgeted in
the original problem: fix three actual raw roots and
$4\sum\sigma_i\,x_i^3=h^3$ is a degree-three condition
on the last one with nonzero leading coefficient.
So this is not an obstruction from an uncharged part
of an excess family.


## Physical GitHub receipt

[The narrow GitHub run passed](https://github.com/Su-long-ai/math/actions/runs/48872746918/job/150293314899)
on the [exact JS source and workflow head](https://github.com/Su-long-ai/math/blob/7cccf761eca12ec1a68dbb4ccc32da8be9431d99/experiments/support-native-markoff-three-matchings.js).
The unchanged integer rows have actual old $p=2003$,
$c=8106409626336$ and $k=2941672487995586124$.
The fixture checks exact mass and the whole raw inverse
against the two independent binary-square counts for
$q=101,211,431,997$. At those primes the actual surface
TVs are $0.04820,0.03131,0.02409,0.01462$, and the
corresponding actual lower-score TVs are
$0.08692,0.05115,0.03666,0.02299$. Nine three-move
rational certificates, making eighteen exact physical
old-row/new-column edges, retained the actual $p^3$
raw classes and near-original real angles. In addition
the script exercises same-$q$-point tangent lifts. The
overprecise finite fractions here have up to 16560 bits;
they are not certified to land in the integer alphabet.
On the actual old-$193$ Cayley seed the third-step
surface TV at $q=431$ is $0.497674$.
