# The double exchange: all tangents, including the anti-invariant obstruction

**Theorem (receiver).** Keep the [adjacent graph's notation](original-full-source-adjacent-curves.md),
but now \(\tau=(12)(34)\). For every four-root positive source
pick any nonzero bounded-bidegree correspondence on the two true
projective third parameters. The number of passing original
integer-balanced octets, even counting undefined readings, is
\[
                   W\lesssim n^{5/2}\sqrt{T_8}.                     \tag{1}
\]
This covers the other possible relative permutation between the
four independent two-block orientations. It does not assert
capture by these tests. The same-old-prime, same-displacement
consequence with growing degrees is in §6.

Write \(F(Y)=\sum_i (Y_i^3+3cY_i)\),
\(F_3(Y)=\sum_i Y_i^3\), \(D=F(P)\) and
\[
 L_P(Y)=(P^2+c{\bf1})\cdot Y,\quad
 Q_P(Y)=P\cdot Y^2-(P^2-c{\bf1})\cdot Y,\quad
 l_P=L_P-L_P(P),\quad q_P=Q_P-Q_P(P).
\]
Powers and vector products in rows are coordinatewise. Use
\(t=q_P/l_P,\ t'=q_{\tau P}/l_{\tau P}\) (negative
reciprocals of the third parameters). Zero denominators,
including rulings, are covered by the
[one-orientation test](original-source-plane-curve-jets.md).
We do not assume distinct \(t,t'\).

Reflect and discard boundedly many initial roots so \(P_i>0\)
and \(D>0\) is beyond all critical values of \(F\). Indeed
\(Y_i^2=-c\) gives only finitely many possible critical points.
The projective threefold
\[
       X_D:\quad F_3(Z)+3c h^2\sum Z_i-D h^3=0
\]
is smooth: the Fermat section at \(h=0\) is smooth as well.
The cost of the root and bounded-degree exceptional-source
deletions is as in the one-orientation test.

## 1. The infinity labels and a fixed chart

For generic \(P\), with both pair differences nonzero, the
common infinity directions of
\[
                F(Y)=D,\qquad q_P=t l_P,\qquad
                             q_{\tau P}=t' l_{\tau P}                \tag{2}
\]
are twelve simple points. They solve
\(F_3(v)=P\cdot v^2=\tau P\cdot v^2=0\). Normalize \(v_1=1\);
all coordinates, \(L_P(v),L_{\tau P}(v)\) are nonzero. Two
directions are anti-invariant:
\[
 (1,-1,r,-r),\qquad r^2=-S_1/S_2,\qquad
                       S_1=P_1+P_2,\quad S_2=P_3+P_4 .
\]
The other ten form five two-element projective orbits of \(\tau\).
The checks of nonempty genericity are in §5. There are no real
directions by positivity of \(P\).

Argue on a real-defined irreducible common target surface \(U\)
of the \(P\) and \(Z\) tests at \(F=D\) meeting both open charts.
As in [the plane-curve argument](original-source-plane-curve-jets.md#3-a-common-real-surface-forces-two-independent-jet-tests),
finite infinity makes the \(P\)-image a curve \(\Gamma\),
and at a label of a moving fibre of \(U\) the unique local branch is
\[
                     Y=s v+B_v(t,t')+O(s^{-1}),\qquad s=Y_1 .
\]
Here \(B_v\) is affine linear in \(t,t'\). Indeed in (2), the
first correction is an invertible system with rows
\(v^2,2Pv,2\tau P\,v,(1,0,0,0)\).
For a tangent \(u=(\alpha,\beta)=(\dot t,\dot t')\) at a generic
point of \(\Gamma\), \(B=\dot B_v\) satisfies
\[
   B_1=0,\quad v^2\cdot B=0,\quad
   2Pv\cdot B=\alpha L_P(v),\quad
   2\tau P\,v\cdot B=\beta L_{\tau P}(v).                             \tag{3}
\]
All labels used below occur over the generic point, not only in a
special singular fibre. The set of such labels is stable under
conjugation. The local calculation may equivalently be made after
a finite extension of \(\mathbb C(\Gamma)\).

## 2. At least two distinct non-anti orbits must occur

We give the argument because using a label and its swap alone
can make the two Jacobian tests dependent at special slopes.

**Lines with one fixed direction.** If \(v\) has no zero coordinate,
only finitely many lines in \(F(Y)=D\) have this direction.
Write \(Y=s v+b\). The quadratic coefficient requires
\(v^2\cdot b=0\); quotient this three-space by \(\langle v\rangle\)
using any linear complement. On the resulting two-space the
linear-coefficient equation is
\(v\cdot b^2+c\sum v_i=0\), with nondegenerate quadratic part:
\(\operatorname{diag}(v)\) is nonsingular and the restriction
to the orthogonal complement of the isotropic vector \(v\)
has radical exactly \(\langle v\rangle\). Its plane conic
is either irreducible and centrally symmetric or two lines
through zero. Neither an entire symmetric conic nor either
line can satisfy \(F(b)=D\) identically, by oddness and \(D\ne0\).
Thus there are only finitely many possibilities.

**Only anti labels cannot work.** On a fibre component having only
anti directions, the two target sums \(U_j=Y_{2j-1}+Y_{2j}\)
have no poles and so are constant. A nonline component is a
conic: the transverse infinity section consists of at most
two points. On this fixed-sums plane use
\(w_j=Y_{2j-1}-Y_{2j}\). Either anti direction in the leading
term of \(F(Y)=D\) gives \(U_1/U_2=S_1/S_2\) in projective
notation; the sums cannot both vanish. Write \(U_j=kS_j\),
\(k\ne0\). The restricted score conic has no linear terms in
\(w_1,w_2\). On a nonline component the two other quadratics
in (2) must be proportional to this conic. Their linear terms,
with \(d_j=P_{2j-1}-P_{2j}\), are
\[
 \frac{d_j}{2}[U_j-(1+t)S_j] w_j,\qquad
 -\frac{d_j}{2}[U_j-(1+t')S_j] w_j .
\]
This forces \(t=t'=k-1\). In fact on these pair sums and
\(F(Y)=D\), direct expansion yields
\[
          3k\cdot4(q_P-(k-1)l_P)=4D(1-k)^3 .                         \tag{4}
\]
To check, use
\(4D=k^3\sum S_j^3+3k\sum S_j w_j^2+12ck\sum S_j\)
and the corresponding identity for \(P\) with \(k=1\).
So \(k=1\), not a varying image. Lines were already excluded
from moving families: one fixed line meeting the chart can
belong to at most one fibre. Therefore a non-anti label occurs.

**Only one non-anti orbit cannot work either.** Suppose only
\(v,\tau v\) occur outside the two anti labels. Both occur since
there are no real directions and conjugation preserves the list.
Write
\[
   E(Y)=(v_3+v_4)(Y_1+Y_2)-(v_1+v_2)(Y_3+Y_4).
\]
This linear form annihilates all possible labels. By simplicity,
it has no poles on each projective fibre component, so is constant
there. Its value is \(E(B_v(t,t'))\) on a component meeting \(v\).
Crucially, the same value holds on **all moving components**
of \(U\): the product of the finitely many functions
\(E(Y)-E(B_a(t,t'))\), for occurring labels \(a\), vanishes on a
dense open part of \(U\). By irreducibility one factor vanishes
identically; evaluating it at each occurring branch proves the
claim. Consequently all occurring labels have the same
\(E(\dot B_a)\) on the tangent.

The finite checks below ensure that as linear forms of the tangent
variables, \(E(\dot B_v)=l_1\alpha+l_2\beta\),
\(E(\dot B_{\tau v})=l_2\alpha+l_1\beta\), with \(l_1\ne l_2\).
Rescaling a representative only changes a correction by a multiple
of its direction, invisible to \(E\). Hence \(\alpha=\beta\ne0\).
At \((1,1)\) in tangent space the two anti labels give values
different from \(l_1+l_2\). Thus no anti label occurs.

Only \(v,\tau v\) remain. A nonline component is now a conic with
these two directions, lying in an affine plane parallel to their
span. Restrict \(F-D\) to the plane. Its binary top part has three
distinct zeros \(v,\tau v,v-\tau v\): all three are Fermat zeros
by anti-invariance of the last, and \(F_3(v+\tau v)\ne0\) by the
generic check. Hence the residual line after factoring off the
conic is a true line of direction \(v-\tau v\), which has no zero
coordinate. There are only finitely many such lines, each
determining the entire affine plane with this fixed direction
space. Thus only finitely many such conics exist. This again
cannot support a moving base curve, proving the assertion.

## 3. Two equations from one common tangent

For a non-anti \(v\) take \(B=\dot B_v\) from (3). Put
\[
 \begin{split}
   N(Z)&= Z\cdot v^2,\qquad D_v(Z)=L_Z(v),\\
   J(Z)&= Zv\cdot B,\qquad E_v(Z)=L_Z(B),\\
   R(Z)&=N(Z)D_v(Z),\quad S(Z)=2J(Z)D_v(Z)-N(Z)E_v(Z),\\
   G_v(Z;u)&=R(Z)S(\tau Z)-R(\tau Z)S(Z).
 \end{split}
\]
On \(U\) the two output readings at \(Z\) are algebraically
dependent, so
\((l_Z\,dq_Z-q_Z\,dl_Z)\wedge
 (l_{\tau Z}\,dq_{\tau Z}-q_{\tau Z}\,dl_{\tau Z})=0\).
In the first one-form the \(ds\) coefficient starts with
\(s^2 R(Z)\), the coefficient along the base tangent with
\(s S(Z)\). Therefore \(G_v(Z;u)=0\), **even if a leading
denominator vanishes**. The same holds at a label \(w\) from
a different non-anti orbit. Choose the same nonzero tangent
\(u\) for both. It can be fixed once per irreducible image
curve of the first test independently of \(Z\): the resulting
identities hold on its smooth open set, and the polynomial
identities in the tangent extend across any other regular point.
In particular a nonlinear correspondence is not required to have
a prescribed constant slope.

## 4. Why rank 103, not 105, suffices

Write \(G_v^0\) for the degree-six homogeneous part in \(Z\),
i.e. use \(Z^2\cdot v,Z^2\cdot B\) in place of \(D_v,E_v\).
The forms \(F_3,G_v^0,G_w^0\) always vanish on the anti line
\(Z=(a,-a,b,-b)\); a certificate asserting no common point on
a plane would be false. Instead we verify for every tangent
\(u\in\mathbb P^1\) that, restricted to the plane
\(Z_4=2Z_1+3Z_2+5Z_3\), the three forms multiplied by all
complementary monomials span a subspace of **codimension at most
two in degree 13**.

This excludes every surface in the affine common locus
\(F(Z)=D,\ G_v=G_w=0\). Indeed for a fixed tangent the rank
inequality persists on generic planes by openness. Any irreducible
affine surface in that locus has projective closure inside the
smooth cubic \(X_D\). Its section at infinity is a curve of its
degree, counted with scheme multiplicities. A general plane in
the infinity three-space cuts that curve in a scheme of length
the degree of the surface. The three top forms vanish on the
scheme. A scheme of length at least three imposes at least three
conditions in degree 13: after dehomogenizing away from its support,
the spans of monomials through degree \(j\) strictly increase
until they are the full coordinate algebra (equality at one step
implies stability under both coordinates). Thus the surface would
have degree at most two.

But \(X_D\) contains no plane: a cubic containing a plane is a sum
of its two linear equations times quadratics, and the two
quadratics have a common zero on the plane, making a singular
point. An irreducible degree-two surface must lie in a hyperplane
by the [degree versus codimension bound, §13](https://www.numdam.org/item/AST_1982__91__1_0.pdf#page=55)
applied in its linear span. The restricted cubic would have that
quadric as a factor, leaving a plane, also impossible. Therefore
the common locus has dimension at most one, of bounded degree.
As before it contributes \(O(n)\) grid sources for each tangent
and pair of labels.

## 5. Exact certificates over the entire projective pencil

The [finite ledger](../experiments/original_double_swap_jets.py)
uses \(p=227,\ P=(34,54,1,2)\) for both \(c=0,1\). The ten
non-anti labels \(v=(1,y,a,b)\) have triples
\[
\begin{gathered}
 (25,36,180),(36,141,164),(55,159,126),(82,55,212),
 (109,98,65),\\
 (125,109,67),(154,1,178),(158,144,197),
 (194,155,201),(199,10,199).
\end{gathered}
\]
The two anti labels have \(r=\pm24\).
The two diagonal quadrics form a smooth complete intersection:
all two-column minors of their two coefficient rows are nonzero,
so dependent gradients could be supported on at most one
coordinate, impossible. This complete intersection is connected
(for instance by its two-quadric Koszul resolution), hence
irreducible. The cubic is not identically zero on it, as witnessed
by the full Jacobian ranks in (3). Thus the twelve simple points
are complete by Bézout. The ledger checks the nonzero conditions,
all correction comparisons of §2 and the following 40 pairs per
example (all unordered non-anti pairs except the five swap pairs).

There are 105 ternary monomials of degree 13. Multiples of the
restricted cubic span 66 dimensions. In the 39-dimensional
quotient the two sextics times degree-seven monomials give
72 columns of a pencil \(\alpha A+\beta B\). Select 37 rows
independent at \((1,0)\), normalize by constant row and column
operations to
\[
                       [\alpha I+\beta H\mid\beta C].
\]
The check is that the columns of \(C,HC,H^2 C,\ldots\) span
the full 37-space. If \(\beta\ne0\) a nonzero row annihilating
this pencil would be a left eigenvector of \(H\) killing \(C\),
hence killing the entire span; \(\beta=0\) is immediate. This
verifies the rank **for every algebraic slope**, not just the
227 field elements. All 80 tests use the one displayed plane.

These are nonempty open tests. The simple points, minors and
reachability certificates lift to characteristic zero, and
the full-pencil rank condition is open since a failure at
some slope is a closed condition projected from a projective
line. The finitely many labels can be handled on the split
cover. For any other nonzero \(c\), scale the \(c=1\) example
by \(\sqrt c\): \(L_P\) scales by \(c\), both tangent corrections
by \(\sqrt c\), and the top sextic by \(\sqrt c\).
The excluded sources thus lie in a bounded-degree proper
algebraic subset.

## 6. Consequences and limits

For each source, the image curves \(\Gamma\) lie among the
irreducible factors of its chosen test; for bidegree at most
\((d,d)\) there are \(O(d)\) such factors. Thus all exceptional
partners lie on a union of curves and points of **total degree
\(O(d)\)**. Other common real targets lie on curves and points
of total degree \(O(d^2)\), by intersection and conjugation
as in the [old-marked graph](../checkpoints/original-old-mark-actual-curve-graph.md#3-from-a-cell-wide-physical-curve-to-a-test-chosen-per-full-source).
The unmarked graph argument gives (1) for bounded degree.

The graph argument on the original binary mark therefore applies
unchanged with \(O(d^2)\) projected degree. In its notation
\(M\le n^{O(1)},\ K=T_8/n^5\ge1\), even at the same old prime
with bounded weights and the same real displacement we obtain
\[
       \sum_{p\asymp n}V_p\le n^{o(1)} T_8
                  \min(1,d^{2/3}\sqrt J K^{-1/6})
\]
for a shared \(J\)-valued target tag. The independent small-field
table bound in §5 of that note also applies. Taking the bounded
union with the adjacent result now covers any two distinct
orientations of the original two-block family.

This is about actual characteristic-zero tests or a **second**
independent small field as specified. The proof does not turn an
arbitrary prime-specific modular relation into one true curve,
does not force a short cover, and does not bound the unrestricted
eighth moment by the fifth scale.
