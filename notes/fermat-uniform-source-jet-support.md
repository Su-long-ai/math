# A source-only finite-prime witness for integral physical jets

In the pure genus-one one-place degree-nine setting, there is one
fixed integer polynomial \(\Gamma(X,Y,Z,L)\), independent of the
chosen chart through the actual signed point \(P=(X,Y,Z)\), with the
following property outside one fixed finite prime set. If
\[
          p>3,\qquad p\nmid L\Gamma(P,L),
\]
then for **every** such rational chart through \(P\):

1. Its normalization \(E\) has good reduction over \(\mathbf Q_p\).
2. The three original physical coordinate functions have integral
   local expansions at \(P\) in a minimal smooth parameter; \(P\)
   stays off the residue of the marked pole \(O\). The physical
   functions themselves extend regularly to the complement of
   \(\bar O\) on the smooth model.
3. The special elliptic component maps birationally to its
   positive-genus image, with multiplicity one in the special
   image cycle. At original source points smooth on the reduced
   local complete intersection, a true \(p^2\) physical-coordinate
   match therefore enters the same minimal smooth disc modulo
   \(p^2\).

The conclusion controls **support of bad-prime jet factors**; it
neither controls depths at the indicated primes nor supplies the
global archimedean/jet bound in
[the varying-prime jet detector](sheared-degree-nine-source-jet-detector.md).
The exceptional equation \(\Gamma(P,L)=0\) is proper on each
nonzero score surface.

## 1. All possible rational special image curves have a fixed inventory

Use
[the stable Fermat boundary theorem](fermat-boundary-stable-leading-reduction.md)
and its characteristic-zero fixed boundary inventories spread out
at good primes. Write the original primitive section as
\[
              \alpha s^3+TQ_2+T^2L_1+dT^3 ,
\]
with prescribed boundary flex \(F\) cut out by \(s\) on the Fermat
cubic at infinity. At score-unit primes, normalize to score one
using \(T'=\sqrt[3]{L}\,T\), an unramified change defining a
good split geometric score model.

If the leading \(\alpha\) drops, the elliptic boundary occurs in the
special image, and all other geometric components are rational
with boundary points in the fixed torsion menu. If \(\alpha\) is a
unit, every special image curve meets the boundary only at \(F\).
In either case all **rational** image components lie, outside one
fixed finite prime set, in the respective fixed rational-image
inventory of the linked theorem, even if some other component of
the image is elliptic. Both inventories can therefore be combined
into one geometric finite list. For the \(\alpha\)-unit case this
uses the fixed-flex inventory with up to nine boundary places, not
only the one-place rational list. The degrees never exceed nine.

Choose one homogeneous polynomial \(G(X,Y,Z,T')\) over a fixed
number field that vanishes on that entire combined list, but is
not identically zero on the score-one surface. For example take a
product of one separating equation per component. Include the
finitely many prescribed flex choices by taking their product.
The field norm, after clearing fixed integer denominators, of
\[
         \operatorname{Res}_u\bigl(u^3-L,G(X,Y,Z,u)\bigr)
\]
is the desired integer \(\Gamma(X,Y,Z,L)\). As usual the norm
multiplies coefficient conjugates of the whole polynomial.
For each nonzero fixed geometric \(L\), every resultant and
norm factor is a nonzero pullback of a proper equation along a
fixed projective score scaling; the score is integral, so their
product is not identically zero. At score-unit \(p\), membership
of the true special affine point in any listed rational curve
forces \(p\mid\Gamma(P,L)\), regardless of the choice of the
cube root or the normalized chart component.

It follows immediately that if \(p\nmid L\Gamma(P,L)\), no chart
through \(P\) can have leading drop: its true special affine point
would have to lie on one of the rational components rather than on
the boundary. With leading coefficient a unit, \(P\) must lie on a
nonrational image component, by properness of specialization and
the same witness. The
[original-field descent theorem](elliptic-normalization-good-reduction-descent.md)
gives good reduction of the normalization; after any extended
regular semistable resolution there is exactly one genus-one
source component \(E_0\), all other components are rational and
the graph is a tree. The component \(E_0\) maps nonconstantly,
generically into the affine locus.

## 2. The hyperplane series is integral after smooth stabilization

Let \(f:\mathcal C\to\mathcal E\) be stabilization to the good pointed
elliptic model over an admissible extended DVR. As in the
[score-ramified calibration argument](fermat-score-ramified-good-reduction-and-jets.md),
the pulled-back hyperplane line bundle is
\[
 f^*\mathcal O_{\mathcal E}(9\bar O)
       \otimes\mathcal O_{\mathcal C}\Big(\sum_i b_iE_i\Big),
                          \qquad b_{E_0}=0 .
\]
This is just generic agreement plus a vertical divisor on the
regular model, after a common vertical scale. Every outward
subtree from \(E_0\) is contracted under \(f\). Its total
hyperplane degree is \(b_{\rm parent}-b_{\rm child}\ge0\),
by intersection and cancellation against the reduced principal
fibre. Thus \(b_i\le0\) for every component. The inclusion of the
twisted line bundle into \(f^*\mathcal O(9\bar O)\) makes all four
target coordinate sections integral on the smooth model:
\(f_*\mathcal O_{\mathcal C}=\mathcal O_{\mathcal E}\).
The generic \(T\)-section is a constant \(c\) times the canonical
section \(\sigma\) with divisor \(9\bar O\). Here \(c\) is a unit:
\(b_{E_0}=0\) and \(E_0\) is generically affine, so the order
of \(T\) along \(E_0\) is zero. Work in original physical
coordinates, or use \(T'\) and the unit factor \(\sqrt[3]L\);
either gives regular integral physical functions off \(\bar O\).

Let \(x\) be the stabilized reduction of the actual \(P\).
It cannot be the stabilized mark \(O_0\). If no subtree lies
over \(O_0\), the point \(O_0\) itself maps to the fixed boundary
flex, not to the actual affine reduction. If a subtree lies there,
there is exactly one attachment on \(E_0\) at \(O_0\): distinct
nodes have distinct points on that smooth component. On the
entire outward subtree every nonconstant component has rational
image. If \(P\) lies on one of them, or on a chain of contracted
components joined to one of them, its image is on a listed
rational curve. If the entire outward subtree is contracted,
its common image is the fixed boundary flex because it contains
the marked section. These contradict respectively
\(p\nmid\Gamma(P,L)\) and the actual affine reduction. If the
actual section initially meets a stable node after a field
extension, resolve that node; a section of the resulting regular
semistable \(uv=\pi\) model does not meet a crossing, and the same
argument applies to its selected component. The mark cannot lie
on \(E_0\) at an attachment node.

We conclude that the physical functions are integral near \(x\).
Expansion in an original smooth parameter at the rational
\(P\) descends integrality, since its coefficients lie in
\(\mathbf Q_p\) and have nonnegative extended valuation. Changing
to invariant time costs only denominators among factorials of the
fixed jet order (integrate an integral differential with unit
initial coefficient and invert its formal series). In particular
there is no jet cost at all at these primes exceeding the jet
order.

## 3. The elliptic image is not an isogeny cover

Reduction of the stabilized physical functions gives meromorphic
functions on \(E_0\) with their only possible pole at \(O_0\).
At least one is nonconstant. A point of \(E_0\) over the
infinite section of its projective image must be a pole of some
physical function, and is therefore \(O_0\) alone. The
map \(E_0\to C^\nu\) to the normalization of its positive-genus
image is an isogeny after choosing origins, of degree at most
three by hyperplane degree. It is separable and unramified
for \(p>3\). Its one point over the boundary forces degree one.
There are no other source components dominating this image,
as they are rational. Thus the image appears with multiplicity
one in the special pushforward cycle.

At the true reduction of \(P\) off the rational inventory, the
original primitive complete intersection therefore has this
one geometric reduced irreducible component through it, possibly
with several analytic branches at a singular point. If the
two defining affine gradients are independent at the reduction,
it is smooth over the original local ring there. Its finite
birational normalization is a local isomorphism, also on
\(p^2\) discs. Concretely, choose a physical coordinate whose
minor in the implicit equations is a unit; it is a smooth
integral parameter, with inverse integral formal series.
Consequently true \(p^2\) matching in all physical coordinates
puts the partner in the same minimal smooth parameter class
modulo \(p^2\). The singular reduction exceptions here attach
to any chosen nonzero original cross-Jacobian minor at \(P\);
that minor may depend on the chart.

## 4. A loss of elliptic image degree forces a leading lower-term drop

Suppose the generic chart has the genuine pole pattern
\((6,8,9)\) for \((s,z,t)\), with fixed flex expressed as
\(s=z=0\) in the affine ratios against \(t\). Then the coefficient
of \(t^2\) in its affine section is nonzero, because it is the
only term able to cancel the pole order eighteen of \(s^3\).

At a prime as above, let \(d_0\) be the degree of the positive
genus special image. Its normalized \(t\) function has pole
order \(d_0\) at \(O_0\): the projective denominator vanishes
only there and \(t\) is a nonvanishing homogeneous coordinate at
the prescribed flex. Both \(s,z\) have strictly smaller pole
order (allow a constant). The \(s\)-function cannot be
identically zero, since the score would then make \(z\) constant
and the image rational. In
\[
                    4z^3+s(3t^2+s^2)=4L
\]
the order \(2d_0+\operatorname{pole}(s)\) must therefore
match the order \(3\operatorname{pole}(z)\) at \(O_0\).
Here a nonzero constant has pole order zero, and a nonconstant
meromorphic function with only possible pole \(O_0\) must have
strictly positive pole order. Writing \(g=d_0-\operatorname{pole}(z)>0\)
gives \(\operatorname{pole}(s)=d_0-3g\).
For \(d_0<9\), \(s^3\) then has strictly smaller pole order
than \(2d_0\). As all other lower terms have strictly smaller
pole order as well, the coefficient of \(t^2\) must vanish
modulo \(p\). The same is true for \(d_0=9\), \(g>1\).

In particular if that coefficient is a unit, the special
elliptic image is degree nine of the same genuine pole pattern,
with no other nonconstant image component; the linear series
has no reduced basepoint. Independently, a fixed moving
characteristic-zero normalized shape component of the genuine
type can meet the exact \(t^2=0\) hyperplane at only finitely many
points. This does not yet convert proximity to those shape
points into a quantitative global jet bound.
