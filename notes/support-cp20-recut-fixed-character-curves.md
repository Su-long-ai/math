# Fixed Kummer character on the actual CP20 additive recut-level curve

**Local result, not a physical book completion.** For two directed
literal CP20 source chords with distinct regular head scores, and
excluding at most \(O(1)\) possible additive recut differences, the
actual target receiver has one geometrically integral fixed-degree
curve on which the literal relative Mellin factor has a private
simple zero. Thus every fixed nonprincipal multiplicative character
has square-root cancellation on the **complete curve**. This keeps
the actual recut and its old quotient. It does not imply cancellation
on an arbitrary subset of true book targets or provide a centered
off-diagonal lower.

## Exact relative recut receiver

Use the source and target variables and literal functions from
[the actual CP20 relative recut note](support-cp20-recut-relative-book.md).
For algebra below depress and divide the fixed leading coefficient
of the cubic so \(f(z)=z^3+\kappa z\);
this is a fixed nonzero scaling of the additive coordinate and
depends on no target. Let the two sources be \(c=(x,y),c'=(x',y')\),
gaps \(j,j'\ne0\), nonzero scores \(G,G'\); assume
\(f(x)\ne f(x')\) and \(f'(x)\ne0\). For candidate \(d=(a,b)\), set
\(r=a-b\ne0\), \(D=f(a)-f(b)\). The same literal port is
\[
 \zeta(c,d)=\frac{r(G-D)}{j-r},\qquad
 \theta(c,d)=\phi(c,d)/G .
\]
Indeed \([j^2Q(a,b)-Gr]/(jG)=[jQ(a,b)-rQ(x,y)]/G\);
there is no alternate phase interpolation in this identity.

For \(j\ne j'\), the true fixed difference
\(h=\zeta(c,d)-\zeta(c',d)\) gives
\[
 D=\frac{G(j'-r)-G'(j-r)-h(j-r)(j'-r)/r}{j'-j}
        =A r+B+C/r .
\]
Its coefficient \(A\) varies affinely in \(h\) with nonzero slope,
as do \(B,C\) (allowing zero slopes). Put \(q=r(a+b)\). On the live
\(r\)-chart the target curve is
\[
 3q^2=-r^4+4(A-\kappa)r^2+4Br+4C .                               \tag{1}
\]
The quartic on the right is a square over the geometric field only
for \(O(1)\) values of \(h\). In a square its fixed coefficient of
\(r^3\), zero, forces the linear coefficient of its degree-two square
root to be zero. Its \(r^2\) coefficient fixes the root's constant
term as a genuinely affine function of \(h\). The constant term of
the square would then be quadratic in \(h\), whereas the one in
(1) is at most linear. Thus (1) is absolutely irreducible away
from a bounded \(h\)-list (singular irreducible curves remain
permitted). Its normalization has genus at most one.

## Literal private zero on that same curve

Put \(a=x,\ b=x-r\) without claiming this point belongs to the
physical dictionary. The actual \(D\) there is
\(r^3-3xr^2+(3x^2+\kappa)r\). In the first recut numerator
\(G-D=f(x-r)-f(x-j)=(j-r)Q(x-r,x-j)\). It follows either directly
or by expanding at \(r=\infty\) that \(h(x,r)\) is a nonconstant
rational function of bounded degree, with leading term
\((j-j')r^2\) when the gaps differ. Its characteristic is
sufficient for separability. The forbidden \(r=0,j,j'\) and the
other literal vanishing/pole factors form a bounded set on this
\(a=x\) line. For the first source the switch denominator is
\(-(j-r)f'(x)\); the ordinary numerator is a nonzero quadratic in
\(r\). For the second, the head factor is the nonzero
\(f(x)-f(x')\), and the other literal polynomials in \(r\) are
quadratic with nonzero leading coefficients (use \(x\ne x'\)).
Exclude also the finitely many critical values of the nonconstant
\(h(x,\cdot)\). Therefore for every remaining \(h\) one may choose a
geometric \(r\)-preimage avoiding all these flags, with
\(\partial_r h(x,r)\ne0\). On the actual curve this ensures \(a-x\)
is a local parameter, so
\(\theta(c,\cdot)/\theta(c',\cdot)\) has a **simple zero** from the
first head factor. The remaining factors are all units there.

For \(j=j'\) but \(G\ne G'\), \(h=r(G-G')/(j-r)\) is Möbius.
On a live \(h\)-level the true receiver is a fixed-gap line,
\(b=a-r\); the same \(a=x\) proof excludes only \(O(1)\) possible
levels and gives a private simple zero. If \(j=j'\) and \(G=G'\),
there are only \(O(1)\) distinct physical comparison sources per
initial source in a native injective dictionary, by the quadratic
equation for the other head at fixed gap and score. This degenerate
pair is not included in the square-root claim.

A simple zero makes the relative quotient geometrically not a power
of the order of any nonprincipal \(\chi\). By the
[Artin character bound on normalized curves](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf#page=8)
(§4 Lemma 1), for the original live complete \(\mathbf F_p\)-points
of each good level,
\[
 \left|\sum_{d:\,\zeta(c,d)-\zeta(c',d)=h}
          \chi\!\left(\frac{\theta(c,d)}{\theta(c',d)}\right)\right|
       \ll\sqrt p .
\]
All rational degrees, conductors, and excluded affine chart
points are bounded. The \(O(1)\) exceptional \(h\)'s each have
\(O(p)\) complete points by the same plane-curve equation.
Normalizing an additive Fourier average only, the complete
two-source Gram entry therefore has second moment \(O(p^2)\) at
each fixed nonprincipal \(\chi\), compared to the trivial
\(O(p^3)\) obtained from the unweighted level sizes. This concerns
the complete plane of candidate target chords; it does not justify
completion of a \(K\)-book into that plane.

## An independent fixed receiver score check

If instead the **target score \(D\ne0\)** is fixed originally, use
the actual score cubic \(d(a,b)=D\). Its map to \(r=a-b\) has
degree at most two. Whenever \(j\ne j'\) and at least one of
\(G-D,G'-D\) is nonzero, the relative recut has a private pole at
one of the two gaps; when \(j=j'\) but \(G\ne G'\) it retains a
nonzero simple rational recut pole there. As an Artin–Schreier
function on the normalized score curve the pole has order one
or two, prime to \(p>3\). Thus at any fixed nonzero additive
frequency it is geometrically wild, and the tame \( \theta \)
character ratio cannot cancel it. If \(G=G'=D\), the additive
ratio is zero and the
[same-score private literal Mellin cut](support-b09-real-c4-transposition-and-fixed-site-character.md#3-the-literal-character-on-one-genuinely-fixed-score-site-axis)
handles all but a bounded-degree source exception graph.
Consequently a complete **fixed \(D\)** target curve has the usual
\(O(\sqrt p)\) mixed row correlations for all but \(O(K)\) bad pairs
of \(K\) actual sources, for every fixed double-nonprincipal mode.
Its Schatten-fourth upper is \(O(K^2p+Kp^2)\) before true original
weight normalization. The dense \(K\asymp p\) bound is on the
ordinary repeated-center \(K^3\) scale, not a below-diagonal CP20
cut. No fixed-score-rich receiver or arbitrary-mask transfer has
been supplied.

[Literal finite-field regression](https://github.com/Su-long-ai/math/blob/1bdac1be72d3dcc603702df39e696e39bd8b81ed/experiments/check_support_cp20_recut_fixed_character.js):
1315 eligible source pairs, including 675 same-gap pairs, and 23427
recut levels at which a base-field simple private point was directly
found. Nine primes and three cubic coefficients, maximum observed
complete quadratic-character sum divided by \(\sqrt p\) about 3.60.
The proof allows geometric private points in extensions and all
nonprincipal multiplicative characters. The actual unrefined book
centered-diagonal obstruction is logically separate.
