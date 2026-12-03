# Support — the isotropic B02 slopes at actual zero offset

This closes the remaining \(a^2=-1\) slopes **at zero offset**
of the true relative two-gap forecast. This is exactly the
slice \(r/t=a\) of the real B02 gap ratio, not a change of
voltage or a second character. The residual \(a^2=-1\)
with nonzero offsets is not claimed. Use the same genuine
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
