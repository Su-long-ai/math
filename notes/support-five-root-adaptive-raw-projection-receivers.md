# Five-root adaptive raw-projection receivers

These are **deletion bounds on the original cubic octets**. They do not
assert that an arbitrary excess lies on one of the deletable sets.
The [fixed-bank energy result](support-original-raw-projected-chord-restricted-hua.md)
already permits arbitrary target lists after four actual roots, or five
with a size restriction. This note instead permits the **projection
itself** to be a completely new map for each revealed source. No
selection depending on an unread root is permitted.

Let \(f\) be a fixed integer cubic with nonzero leading coefficient,
\(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(L=M^{o(1)}\). Let
\(C(E)=C(F)\) be the exact original equal four-root score relation, using
the orientation
\[
C(F)=f(x)-f(y)-f(w)+f(z).
\]
Here \((x,y)\) is the chord to be marked and \(z\) is an optional genuine
fifth known root. The source \(E\) always consists of the full opposite
four actual roots. Write \(T=T_8\).

## 1. Arbitrary new map after the opposite four roots

Permit each source \(E\) to choose an entirely new real map \(H_E(x,y)\)
and at most \(J\) real values of that map. Suppose uniformly in all
allowed maps the raw all-level collision count on \(A^2\) is \(O(Ln^2)\).
This is proved in the companion note for a separated polynomial with
one nonlinear shore, a genuinely rotated polynomial plus an independent
linear term, a quadratic of rank two, a genuinely nonlinear homogeneous
form, and a multivariate integer polynomial with a nonconstant divisor
of all positive-\(y\)-degree coefficients (with the documented bounded
real replacement for linear-in-\(y\) labels).

The chosen \(J\) label groups contain at most \(Ln\sqrt J\) true chords
by raw Cauchy. Once \(E,x,y\) are known, a true nonzero \(f(w)-f(z)\)
has \(O(L)\) ordered pairs by unary gap factoring and a quadratic.
Possible \(f(w)=f(z)\) cost \(O(nT_6)\ll Ln^5\) over the entire stock.
Indeed the two-root canceling pair has at most \(3n\) values and the
remaining six-root equality is bounded by \(\int|F|^6\), also if its
numbers of positive/negative signs are not both three. It follows that
the selected actual octets are at most
\[
Ln^5(1+\sqrt J).
\]
A stronger set of maps allows, after its own bounded integer
replacement, \(O(L)\) pairs at each level **except a bounded number of
levels of \(O(n)\) pairs**: examples are a rank-two quadratic,
a non-pure-power homogeneous form, and a polynomial affine in \(y\)
with nonconstant coefficient. Then the same bound is
\[
L(n^4J+n^5).
\]
The original real groups need not map injectively to replacement
groups: preservation of every actual collision is sufficient because
each selected group maps into a single new level. At \(T\ge n^{5+\delta}\),
these statements delete \(J<n^{2\delta}\) or \(J<n^{1+\delta}\),
respectively, with the requisite power margins. No single global list
of maps is used.

## 2. A literal affine line after five genuine roots

Now fix both \(E\) and \(z\), so \(U=C(E)-f(z)\) is an exact integer.
Suppose the new forecast is an arbitrary real affine line containing
\((x,y)\). If it contains at least two distinct grid points, write them
using integer parameters
\[
x=x_0+a t,\qquad y=y_0+b t,\qquad (a,b)=1,\quad |t|\le 2M,
\]
with one actual \((x_0,y_0)\) as origin. When \(a,b\ne0\) and \(a\ne b\),
a rational linear factor of
\[
f(w)-[f(x_0+a t)-f(y_0+b t)]+U
\]
would require \(w=\alpha t+\beta\) with
\(\alpha^3=a^3-b^3\) by leading coefficient comparison. This is
impossible by Fermat's theorem at exponent three with all three
nonzero rationals. When \(a=b\ne0\) but \(x_0\ne y_0\), the difference
has degree two, so again cannot equal \(f(\alpha t+\beta)+U\).
A vertical line in the \((t,w)\) plane is never a factor since the
leading coefficient on \(w^3\) is fixed and nonzero. Thus the residual
curve is irreducible over the rationals. If it is not absolutely
irreducible, every rational point lies on any two distinct Galois
conjugate components, giving \(O(1)\) points by Bézout. Otherwise
[Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf#page=17)
gives \(M^{1/3+o(1)}\) integral points in the genuine \((t,w)\) box,
uniformly in the line and \(U\).
The equal line \(x=y\) forces a zero cubic chord. A horizontal or
vertical line fixes one raw root, leaving an exact binary score
equation; except at zero it gives \(O(L)\) pairs. Zero binary score
events, including either sign between the two scores, cost
\(O(nT_6)\ll Ln^5\) over the original stock by the same fixed-position
argument as §1. This exceptional price holds even when the location of
the chosen line was adversarially decided after all five known roots.

In particular a fixed-degree polynomial in a two-coordinate affine
label costs \(Ln^5(1+J M^{1/3})\) for the fully adaptive map and
\(J\) level values. For a rank-two adaptive quadratic, the replacement
has only the one exceptional norm-zero level with at most two affine
lines; other levels have \(O(L)\) pairs and at most three \(w\) per pair.
Its charge is therefore \(Ln^5(1+J+M^{1/3})\). These bounds use
the raw height \(M\); they give a power-small deletion at critical
\(M=n^{2+o(1)}\) when the stated powers fit \(T=n^{5+\delta}\).
They are not height-free in a more sparse shell.

## 3. A genuinely rotated parabola: degree six in the true \((x,w)\) box

After \(E,z\) are read, let each source choose any real quadratic
rank-one map whose linear part is not parallel to the quadratic
direction (the actual levels are parabolas). A level is written
\[
P(ax+by)+dx+ey=v,\qquad \deg P=2,\quad D_0=ae-bd\ne0.
\]
The bounded slope-algebraization argument in the companion note
preserves all real label collisions and the genuine parabolic
condition, even when \(H\) is new per source. If the new slope \(b/a\)
is algebraic irrational, compare this level with its field conjugate
under an embedding changing \(b/a\). The top forms are powers of two
distinct linear forms, so the two equations have no common component
and at most four true rational pairs by Bézout. This gives \(O(1)\)
completions after the fifth root. In the rational case, all replacement
coefficients can be rational.

For \(ab\ne0\), put \(t=ax+by\). Solving the two independent affine
equations gives
\[
X(t)=\frac{e t-b(v-P(t))}{D_0},\qquad
Y(t)=\frac{-d t+a(v-P(t))}{D_0}.
\]
These are both genuine quadratics. Set \(g(t)=f(X(t))-f(Y(t))\).
The residual is \(f(w)=g(t)-U\). This polynomial of degree three
in \(w\) is irreducible over \(\mathbb Q(t)\). Otherwise a rational
root is a polynomial \(W(t)\) by integral closure, since the leading
coefficient on \(w^3\) is a nonzero rational constant. If \(a+b\ne0\),
the top coefficient comparison forces \(a^3+b^3\) to be a rational
cube, again forbidden by Fermat. If \(a+b=0\), the difference
\(X-Y\) is linear of degree one and \(X+Y\) has degree two, so \(g\)
has degree five, which cannot be the degree of \(f(W)\).

The field extension
\(\mathbb Q(t)/\mathbb Q(X(t))\) has degree two. Its nontrivial
involution \(t\mapsto c-t\) fixes \(X\) and does not fix \(Y\),
since \(Y\) differs from a multiple of \(X\) by a nonconstant
linear function of \(t\). It cannot fix \(f(Y)\) either:
\(Y(t)\) and \(Y(c-t)\) have the same nonzero quadratic leading
coefficient, so their cubic divided difference has nonzero
quartic leading coefficient. Hence the involution does not fix
\(g=f(X)-f(Y)\). Since \(g=f(w)+U\), the field
\(\mathbb Q(X,w)\) therefore contains \(t\). Its degree over
\(\mathbb Q(X)\) is six. Equivalently the projected rational
irreducible plane curve has \(w\)-degree six. Its total degree is
bounded absolutely (eliminate \(t\) by the resultant of
\(x-X(t)\) and \(f(w)-g(t)+U\)). Crucially, the projected coordinates
are the **true input roots \(x,w\)**, of height \(M\);
the auxiliary \(t\) need not have that height.
Bombieri–Pila, or the finite Galois intersection argument of §2,
bounds this by \(L M^{1/6}\) true \((x,w)\); each gives at most two
actual \(t,y\).

For an axis-aligned parabola, say \(y=P_2(x)\), the exact residual
has degree six immediately in the actual coordinates \((x,w)\).
If it had a rational polynomial root \(W(x)\) in \(w\),
\(f(W)+f(P_2)=f(x)-U\). Leading coefficients give that \(W\) is the
reflection of \(P_2\) about the inflection of \(f\), plus a polynomial
\(\ell\) of degree at most one. For \(\ell\ne0\) the left side has degree
\(4+\deg\ell\) by the leading term of the cubic difference; for
\(\ell=0\) it is constant, both contradictions. If the roles are
reversed one subtracts rather than reflects, with the same
degree argument. Thus the axis case gives the same bound.

It follows that allowing any genuinely parabolic projection and
\(J\) levels **selected independently for each five-root source**
costs \(L n^5 J M^{1/6}\), with no bank-size loss. At
\(M=n^{2+o(1)}\) this is negligible for
\(J\le n^{\delta-1/3-\epsilon}\). For higher fixed degree \(D\) in
\(P\), the same rational nonaxis argument works when \(a+b\ne0\),
or when \(a+b=0,\ D\not\equiv1\pmod3\). Over
\(\mathbb Q(X,w)\) the parameter \(t\) has degree at most three,
since \(Y\) is linear in \(t\) at fixed \(X\) and \(f(Y)\) is known.
The image thus has \(w\)-degree at least \(D\), or \(3D\) when
\(\gcd(D,6)=1\) (the parameter degree also divides \(D\)).
The irrational-slope argument costs only \(D^2\) in each level.
The excluded higher-degree reversal case is not asserted.

## 4. Height-free homogeneous forecasts for a pure cubic

When \(f\) is a pure cubic in coordinates centred at its inflection,
one can choose any non-pure-power homogeneous binary form of fixed
degree after \(E,z\) and even pay its exceptional zero level without
height loss. The integer replacement preserves homogeneity and
non-power (via the Hessian condition). Every nonzero level has \(O(L)\)
pairs by the companion note. The zero level consists of a bounded
number of real lines through the origin. If a line contains a
nonzero true point, represent it by a primitive rational-integer
direction \(x=at,\ y=bt\) (after the fixed denominators are cleared).
For \(U\ne0\) and \(a\ne b\), the remaining equation
\[
A_0[(a^3-b^3)t^3-w^3]=U
\]
is exactly a binary homogeneous cubic level of polynomial height;
its \(O(L)\) bound is the companion norm/divisor argument rather than
the determinant bound. If \(a=b\), the zero chord stock costs \(Ln^5\).
If \(U=0\), each opposite true \(E\) fixes \(z\) up to at most three
choices, and the remaining true triple of zero score has \(O(Ln)\)
solutions: fix one root of nonzero score and apply the exact binary
difference bound, then charge the bounded score-zero roots separately.
This whole extra slice has at most \(Ln^5\) records. Hence the
fully adaptive homogeneous forecast costs \(Ln^5(1+J)\).
With a nonzero depressed linear term in \(f\), the exceptional
homogeneous line produces an inhomogeneous cubic equation instead;
the binary norm argument does not apply. §2 still gives its
height-dependent bound.

The receivers do not force a small menu or a low-degree geometric
shape on the surviving octets. That is an independent global issue.
