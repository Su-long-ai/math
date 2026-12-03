# Support — the isotropic B02 slopes at actual zero offset

This closes the remaining \(a^2=-1\) slopes **at zero offset**
of the true relative two-gap forecast. This is exactly the
slice \(r/t=a\) of the real B02 gap ratio, not a change of
voltage or a second character. The residual \(a^2=-1\)
with nonzero offsets is handled on the score-clean stratum in Section 4 below. Use the same genuine
native fixed nonzero exact-carry/injectivity hypotheses and
old physical weights as the [two-gap argument](support-native-relative-two-gap-projection-b02.md).

## 1. The actual four-sheet target and its controlled matrix exceptions

Assume \(a^2=-1\) in the native field and the two true
forward target gaps \(r=x-y,\ t=z-w\) obey \(r=at\).
Define
\[
  P_\pm=x\pm a w,\quad N_\pm=y\pm a z,\quad
  P_+=N_+=u,\quad S=P_-+N_- .
\]
The equality of the plus coordinates is exactly the
held zero-offset projection; no extra shape is imposed.
The nonzero first gap is \(r=(P_- - N_-)/2\).
After canceling this unit factor, the genuine equality of
the two target cubic scores is
\[
                 (3/4)S^2+r^2+3u^2+3a u S+4a\kappa=0 .
 \tag{1}
\]
This follows by expanding \(f(x)+f(w)\) in \(P_\pm\) and
subtracting its identical expression for \(N_\pm\);
the discarded branch is a repeated-root record.
The actual potentials are \(A=3uP_-\), \(B=3uN_-\).
With
\[
          U=(A+B)/2,\qquad V=(A-B)/6,\qquad X=u^2 ,
\]
(1) gives the native quadratic tower over the potential line:
\[
  B=M_D(A),\qquad
  3X^2+(2aU+4a\kappa)X+U^2/3+V^2=0,\qquad u^2=X .
 \tag{2}
\]
Conversely, for \(u\ne0\) these determine the four ordered
roots by \(P_-=A/(3u)\), \(N_-=B/(3u)\).
Pay the affine graph as before. Outside a constant number of
proper coefficient hypersurfaces in \(M_D\), the two quadratic
extensions in (2) are independent in the needed sequential
sense. Indeed require the discriminant of the first and
the norm of \(X\) to be nonsquares in the geometric field
\(\overline{\mathbb F_p}(A)\). It suffices that their numerators,
after the common **square** denominator is cleared,
be squarefree degree-four polynomials.
These are open finite-degree coefficient conditions:
for \(M_D(A)=c/A\) the two numerators, up to units and a
common square denominator, can be taken as
\[
 \begin{split}
  &A^4+cA^2+c^2,\\
  &-7A^4-24\kappa A^3-(10c+48\kappa^2)A^2
                 -24\kappa c A-7c^2 .
 \end{split}
\]
The first is squarefree for \(c\ne0\).
For the second put \(c=b^2, A=b T\): after scaling its
leading specialization as \(b\to\infty\) is
\(-7T^4-10T^2-7\), squarefree in the stated characteristics.
Hence a generic \(b\) works for fixed \(\kappa\).
The bad conditions are proper matrix coefficient surfaces
and are paid by the [genuine coefficient-surface theorem](support-native-mobius-algebraic-fans-and-fractional-fixed-score.md).
By the norm, \(X\) cannot be square in the first
quadratic field. Thus the ordered true target curve is
geometrically irreducible on the live \(u\ne0\) chart.
There is no vertical component over \(A\) on that chart,
since (2) is finite with monic equations wherever its
nonaffine denominator is a unit. A zero \(u\) would
give \(A=B=0\), not a live target.

## 2. The real source gap poles do not need a long-target expansion

For each fixed nonzero physical gap label \(r_0\), for a
generic actual nonaffine matrix \(M_D\), the true target
curve of Section 1 has eight distinct geometric points
at \(r=r_0\), with \(u\ne0\).
Indeed (1) is a conic in the variables \(u,S\) at fixed
\(r_0\), possibly two lines. Its two distinct infinity
directions have both \(u,S\) poles of order one.
For \(M_D(A)=c/A\), the function
\[
              AB=(9/4)u^2(S^2-4r_0^2)
\]
has order four at each of these directions. A generic
\(c\ne0\) gives eight distinct finite intersection points:
the map is separable in characteristic \(>720\), also
on each line in the split case, and one avoids their
node. Moreover \(u=0\) cannot occur there.
Equivalently one can use transversality of the conic
and cleared quartic. Non-transversality or an intersection
at \(u=0\) is a proper bounded-degree algebraic
condition on \(M_D\) (eliminate using these bounded-degree
equations); their leading homogeneous quartic has no
intersection with the conic at infinity for a nonaffine
graph. Thus each known source gap label needs only a
bounded-degree exceptional coefficient surface, prescribed
from the actual source alone. This suffices whether the
target points themselves are rational over the native field.

For source \(q\) let \(j,s,m,n,g\) be its actual two
gaps, two midpoints and active score, and let \(u_1,v_1\)
be the target's two true chord midpoints. In this
chart \(v_1=a u_1-a u\), so its genuine voltage is
\[
 H_q=(g-h)\left[
       \frac{u_1-m}{j-r}+
       \frac{u_1-u+a n}{a s-r}
            \right], \qquad h=f(x)-f(y).
\]
Its gap-pole labels are exactly the candidates \(j,a s\).
They are genuine on the irreducible target away from the
specified matrix exceptions. At the first label,
\(g-h=3j(m^2-u_1^2)\), so the first-port residue can
vanish on only those fibre points with \(u_1=\pm m\).
Each fixed \(u_1\) admits at most two geometric points on
the native fixed-gap conic (the other midpoint has a
nonzero quadratic coefficient). For the second label
use \(t=s,\ g-h=3s(n^2-v_1^2)\) in the same way.
If the labels coincide, combine their bracket numerators
to \(S/2-m+a n\). This further vanishes on at most two
points of the conic (fixed \(S\) fixes \(u\) up to degree
two), besides the at most four points from \(g-h=0\).
Hence at least one of the eight target places is an
actual pole at each listed label, even when labels merge.
The point may be over the algebraic closure: it tests
the same absolutely irreducible native curve, not an
unrelated geometric component.

Apply this simultaneously to the actual \(q\) and \(q_0\).
Their two exceptional matrix lists can each be paid with
that source fixed, interchanging the two sources for the
second list. Then if their label sets differ, some genuine
pole of \(H_q-H_{q_0}\) cannot cancel, since neither
source has any other denominator there. Any constancy
of the actual relative voltage implies
\[
                         \{j,a s\}=\{j',a s'\}.
\]
For fixed actual \(q,a\) this prescribes at most two
complete native gap pairs for \(q_0\). The actual native
midpoint conic at each pair gives a proper bounded-degree
potential image, which is paid by the same coefficient
argument. The source sets need not have common native
score or identical actual gaps.

## 3. Interface and evidence

Outside those matrix and source-curve payments the true
relative level cuts the irreducible target properly.
The native cubic, cleared quartic Möbius equation and
cleared relative level (degree at most seven) after
linear elimination of one root give at most 84 actual
closing residue possibilities. Raw residue injectivity
makes this the count on the original physical support.
If the closure really supplies the same native ratio as
a known source, it can be read from that source in the
three-corner freeze and from \(d_0\) itself in the
other freeze, as in [Section 6 of the two-gap note](support-native-relative-two-gap-projection-b02.md).
This applies also to these two isotropic slopes:
all matrix exceptions may depend on that read ratio;
for the exceptions anchored to \(q_0\), use \(q_0,d_0\)
as the fixed source and target in the coefficient-surface
proof. The needed matrix surfaces concerning fixed gap
fibres depend on the source and the read slope, not on
the remaining actual target. This is compatible with the
target-dependent surface rule: on the plane through
\(d_0\) any generic \(M_D\) can be used, so the main
polynomial exceptions are charged as below if that
plane itself is a component. For a fixed slope, the
original source-only form needs no extra rule.
For the moving same-ratio case here the slopes are the
two globally specified roots of \(a^2=-1\), so they
can instead simply be split as a constant global menu;
no need to invoke the target-dependent exception rule
for a surface that might contain the target plane.

The [finite test](../experiments/check_support_native_relative_isotropic_ratio.js)
checks the two quadratic tower identities on genuinely
ordered residue roots in both orientations, the
squarefree-model polynomials, live nonzero native
gap-pole numerators, and direct zero-offset relative
fibres. It does not supply a fixed literal carry,
a short ratio menu in the scalar excess, or a signed
lower of the right original operator. In particular
none of the above adds a ratio-agreement constraint to
an untagged trace. The scalar eighth is open.

## 4. Nonzero offsets on the actual score-clean source

The same conclusion holds for \(a^2=-1,\ \mu\ne0\)
provided the two source **active native scores are nonzero**.
This is automatic on the true score-injective
[common-mask stratum](https://github.com/Su-long-ai/math/commit/2fd3d0c8db04b2c226a504b5822635ef23462eea)
with distinct chord endpoints. We keep this condition explicit;
unlike the zero-offset proof, a candidate pole in the following
case can have the opposite target gap zero. Such a geometric
boundary pole is tested on the algebraic curve, even though the
actual counted target rows have both native gaps nonzero.

Write \(P_+=u+\mu,\ N_+=u\) on the closing target, which is
exactly its observed \(r-at=\mu\). Put \(v=P_-,z_*=N_-\)
for two free isotropic coordinates, using a subscript so that
\(z_*\) is not an individual physical root. The native row is
\[
 G(u+\mu,v)-G(u,z_*)=0,\qquad
 G(U,V)=(1-a)V^3+3(1+a)UV^2+3(1-a)U^2V+(1+a)U^3
                  +4\kappa((1+a)V+(1-a)U).
 \tag{3}
\]
This affine cubic surface is geometrically irreducible.
Its top part is the \(\mu=0\) factorization into \(v-z_*\)
and the nondegenerate homogeneous conic of (1). The latter
is irreducible (determinant \(9/2\) in the \(r,u,S\) variables).
If the cubic were reducible, a linear factor would therefore
have leading part \(v-z_*\), giving a plane \(v=z_*+h\) for
constant \(h\). The two quadratic coefficients of
\(G(u+\mu,z_*+h)-G(u,z_*)\) would require
\[
 (1+a)\mu+(1-a)h=0,\qquad
 (1-a)\mu+(1+a)h=0 .
\]
Their determinant is \(4a\ne0\), impossible for \(\mu\ne0\).
The live open keeps \(A=3(u+\mu)v\ne0,\ B=3u z_*\ne0\).
On it the map to \((A,B)\) is finite and dominant:
substitution in (3) and multiplication by \(u^3(u+\mu)^3\)
give a polynomial in \(u\) of degree eight with leading
coefficient \(3(1+a)\mu\ne0\). Neither \(u=0\) nor
\(u=-\mu\) is a root at nonzero \(A,B\). Thus fibres
are finite there and the image contains the two-dimensional torus.

**The passing-through-\(d_0\) condition is essential.** Fix
the actual \(d_0\) as well as the actual source \(q\),
so \(\mu=r(d_0)-a\,t(d_0)\) is known. Map (3) to the
Segre surface \([AB:A:B:1]\subset\mathbf P^3\) and
project from the actual potential point of \(d_0\).
Off its finite fibre the resulting projective-plane
map still has two-dimensional image.
Apply the morphism version of Bertini irreducibility
[Jouanolou, Theorem 6.3(4), stated precisely in Charles--Poonen §1.2](https://www.imo.universite-paris-saclay.fr/~francois.charles/bertini_irred.pdf),
over the infinite **algebraic closure** of the native field.
It gives geometric irreducibility for a generic line in
this \(\mathbf P^2\), hence for a generic \(M_D\) in
the actual matrix plane through \(d_0\).
We are not invoking a density-one theorem about native
field choices. The finite base fibre cannot supply extra
one-dimensional components; a nonzero hyperplane cut on
the irreducible affine surface has pure dimension one on
the live chart. Thus geometric irreducibility holds there
for a nonempty open subset of the desired matrix plane,
not merely an open of full matrix space that could miss
this particular plane.

The bad family is contained in a hypersurface of bounded
degree **not containing this plane**. To detail uniformity,
the parameters \((a,\kappa,\mu,A_{d_0},B_{d_0})\), the
matrix coordinates and the defining equations above form
one fixed finite-type family over \(\mathbf Z[1/6]\).
The count of geometric fibre components is constructible
by [Stacks, Tag 055B](https://stacks.math.columbia.edu/tag/055B).
Write its bad locus as a finite union of locally closed
pieces in affine patches. After specializing the actual
parameters, any nonempty piece has proper closure in the
matrix plane by the generic Bertini claim. It therefore
has at least one surviving polynomial equality not
identically zero on that plane. A product of one such
equality per nonempty piece, made homogeneous on the
projective patches with their patch boundaries, gives a
nonzero bounded-degree surface containing every bad
matrix in the actual plane. Equivalently use a single
matrix affine chart containing a dense open of the plane
and add the chart boundary as a linear factor.
The finite presentation fixes the degree bound. This is
a geometric open-condition payment on the old carrier,
not a new matrix or score tag.

**Genuine source poles on this new target.** On the held
nonzero-offset chart \(t=(r-\mu)/a\), the actual source
labels are \(j\) and \(\mu+a s\). As before the second
bracket is written using \(a s+\mu-r\), and if the
labels coincide its combined numerator is still
\(S/2-m+a n=u_1-a v_1-m+a n\), with
\(S=P_-+N_-\). For a fixed label \(r_0\), the true
target midpoints satisfy their fixed-gap conic at
\((r_0,t_0=(r_0-\mu)/a)\). We claim at least one of
its components has a generically nonzero numerator
for the true source pole and has nonconstant \(A,B\).

For \(r_0,t_0\) both nonzero, each of the two midpoints
is nonconstant on every conic component. A single-port
numerator then does not vanish identically:
\(g-h\) is the nonconstant quadratic difference
at that port, and the midpoint-minus-source factor is
linear and nonconstant. In the merged-label case the
extra combined linear factor cannot vanish identically
on every component; the conic's two leading directions
are distinct, even when it splits. If one target gap
is zero, the other is a nonzero source gap at a single
pole label, so \(h=0\) on the fibre and the actual
source score \(g\ne0\) ensures both the prefactor and
the relevant midpoint-minus-source numerator are nonzero.
In this case the other midpoint is free on each line.

Also both \(A\) and \(B\) are nonconstant on the chosen
component. If \(r_0,t_0\) are nonzero and \(r_0+t_0\ne0\),
both potentials have their common quadratic pole at infinity.
If \(r_0+t_0=0\), \(A+B\) is constant but
\(A-B=6r_0(u_1+v_1)\) is nonconstant, even on either
possible isotropic split line. If one gap is zero,
both potentials are nonconstant quadratics in the free
midpoint. Thus projection of this component's Segre image
from the actual \(d_0\) stays a curve: only the two rulings
through \(d_0\) are contracted, and each ruling would
hold one of \(A,B\) constant. A generic line in the
projective-plane image therefore meets this curve in
the good open where the numerator and live potential
coordinates are nonzero. This gives a genuine pole on
the generic irreducible target section through \(d_0\).
The failure locus is constructible by eliminating
geometric existence of the point (Chevalley), and the
same bounded-complexity argument gives a bounded-degree
coefficient surface not containing the \(d_0\) matrix
plane. No positive finite-field incidence lower is
needed for this pole argument.

Apply the construction to each actual source, with
\(q,d_0\) or \(q_0,d_0\) respectively fixed, and pay
the proper surfaces by the legal target-dependent
coefficient-surface argument. Outside these cuts,
constancy of the relative voltage implies equality
of the label sets
\[
                     \{j,\mu+a s\}
                     =\{j',\mu+a s'\};
\]
otherwise the unmatched genuine pole cannot cancel.
With \(q,d_0\) fixed this gives a finite menu of
actual \(q_0\) gap pairs, and by the native conic
a proper source-potential curve. Those surfaces are
paid as in the zero-offset proof. The remaining
relative fixed-offset fibre has the same degree
84 upper. This completes **all prescribed two-gap slopes
and offsets on the actual score-clean source**, with the
same two-freeze menu rules. No additional scalar signed
supplier is assumed.

The [nonzero-offset regression](../experiments/check_support_native_relative_isotropic_nonzero_offset.js)
checks the actual affine isotropic coordinates, the
finite potential fibre bound of eight, the leading-plane
nonidentity and the true nonzero-offset native buckets.
It is not a finite-field proof of the geometric open
claim. Together with the zero-offset test above, this
gives separate direct checks on the two distinct
geometric branches.
