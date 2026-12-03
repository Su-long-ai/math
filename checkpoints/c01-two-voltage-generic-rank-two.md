# C01 checkpoint — the first two all-unity path voltages are generically algebraically independent on a short-theta arm

**Status: PROVED generic rank-two return map on every clean fixed-boundary path component of length at least two. Scalar eighth remains OPEN.**

The previous two checkpoints produced two exact edge coordinates on one fixed
nonzero level:
\[
v_1(e)=\frac rh,
\qquad
v_2(e)=\frac{jr(A+B-C-D)}{h^3}.
\]
The first is B04's all-unity \(W^{-2}\) voltage; after the first path sum
cancels, the second is the \(W^{-5}\) voltage.  Their projective ratio is
the first nontrivial all-unity commutator shape.

This checkpoint proves that they are not merely two presentations of one
one-dimensional edge parameter.

Fix a clean physical graph edge \(D\to C\), its nonzero exact level \(t\),
and let the companion pair \((A,B)\) vary on its irreducible cubic.
Then the tangent ratio
\[
\boxed{
\mathscr T_e
=
\frac{d v_2}{d v_1}
}
\]
is a nonconstant rational function on that cubic, and every prescribed
finite value of \(\mathscr T_e\) has at most nine geometric companion
realizations.

Consequently, on a fixed-boundary clean path of length at least two,
independently varying the companion pairs on any two fixed graph edges
produces a two-dimensional physical subvariety on which
\[
\boxed{
(\mathcal V_1,\mathcal V_2)
}
\]
has generic rank two.

For the length-three C06 arm this implies that, on every generic
irreducible fixed-boundary path component, the two path voltages are
algebraically independent:
\[
\boxed{
\operatorname{trdeg}
\mathbf k(\mathcal V_1,\mathcal V_2)=2.
}
\]

Therefore fixing both return values is generically codimension two in the
physical arm variety.  Via C06's finite refined-turn-code decoder, the same
codimension statement descends to the generic code image.

---

## 1. One fixed graph edge

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]
Fix graph endpoints
\[
D,C,\qquad r=C-D\ne0,
\]
and exact nonzero edge level
\[
P(A)-P(B)-P(C)+P(D)=t.
\]
Put
\[
S=A+B,\qquad j=A-B,\qquad G=C+D,\qquad h=j-r.
\]

The companion pair lies on
\[
\boxed{
F(S,j)
=
j\left[
\frac a4(3S^2+j^2)+bS+c
\right]-\Lambda
=0,
}
\tag{1}
\]
where
\[
\Lambda=t+P(C)-P(D).
\]
On the clean retained tail,
\[
\Lambda\ne0.
\]
Thus \(F=0\) is the standard absolutely irreducible nonzero
cubic-difference curve.

The two normalized edge voltages are
\[
\boxed{
v_1=\frac r{j-r},
}
\tag{2}
\]
and
\[
\boxed{
v_2=
\frac{rj(S-G)}{(j-r)^3}.
}
\tag{3}
\]

Both are rational functions on the irreducible curve (1).

---

## 2. Implicit tangent ratio

On a smooth point of \(F=0\),
\[
\frac{dS}{dj}
=
-\frac{F_j}{F_S}.
\]
Since
\[
\frac{dv_1}{dj}
=
-\frac r{(j-r)^2}
\ne0
\]
on the clean chart, \(v_1\) is a legitimate local parameter.

Define
\[
\boxed{
\mathscr T
=
\frac{dv_2}{dv_1}.
}
\tag{4}
\]

A direct implicit differentiation gives
\[
\mathscr T
=
-\frac{\mathcal N(S,j)}
{2(r-j)^2(3aS+2b)},
\tag{5}
\]
where \(\mathcal N\) has total degree at most three.  Its homogeneous
degree-three part is
\[
\boxed{
\mathcal N_3
=
-3aj(5S^2+j^2)
}
\tag{6}
\]
under the sign convention of (5); equivalently the numerator of
\(\mathscr T\) has top part
\[
3aj(5S^2+j^2).
\]

The denominator in (5) has homogeneous degree-three part
\[
\boxed{
6aSj^2.
}
\tag{7}
\]

The exact lower-degree terms depend on the fixed graph sum \(G\), gap \(r\)
and cubic coefficients, but are irrelevant for nonconstancy.

---

## 3. A fixed tangent ratio cuts the companion cubic properly

Fix a finite value
\[
\mathscr T=\kappa_0.
\]
After clearing the denominator in (5), obtain one polynomial
\[
H_{\kappa_0}(S,j)=0
\]
of total degree at most three.

Its degree-three homogeneous part is, up to an overall nonzero sign,
\[
\boxed{
3aj(5S^2+j^2)-6\kappa_0 aSj^2.
}
\tag{8}
\]

The companion cubic (1) has degree-three homogeneous part
\[
\boxed{
F_3
=
\frac a4j(3S^2+j^2).
}
\tag{9}
\]

If \(\kappa_0\ne0\), equation (8) contains the mixed monomial
\[
Sj^2,
\]
whereas (9) does not.  Therefore the two cubics cannot be proportional.

If \(\kappa_0=0\), the coefficient ratio of
\[
S^2j:j^3
\]
in (8) is
\[
5:1,
\]
whereas in (9) it is
\[
3:1.
\]
Again they cannot be proportional.

Since \(F\) is irreducible of degree three, \(F\) cannot divide
\(H_{\kappa_0}\).  Therefore the two curves have no common component.

Bézout gives
\[
\boxed{
\#\{
(A,B):
D,C,t,\mathscr T=\kappa_0
\text{ fixed and clean}
\}
\le9.
}
\tag{10}
\]

In particular
\[
\boxed{
\mathscr T
\text{ is nonconstant on the companion cubic.}
}
\tag{11}
\]

The pole set
\[
3aS+2b=0
\]
is a line and has only \(O(1)\) intersection with the cubic; it is a finite
exceptional chart.

---

## 4. Two independent companion curves inside one path component

Take a clean fixed-boundary physical path of length
\[
k\ge2.
\]
Fix all graph vertices
\[
X_0,\ldots,X_k
\]
at a generic physical point.

Also freeze every companion pair except those on two distinct edges
\[
e_i,\qquad e_j.
\]

For each selected edge, its graph endpoints and exact edge level are now
fixed.  Its companion pair may vary independently on an irreducible
nonzero cubic-difference curve
\[
\mathcal C_i,\qquad \mathcal C_j.
\]

Thus the path variety contains the irreducible product surface
\[
\boxed{
\mathcal S=\mathcal C_i\times\mathcal C_j
}
\tag{12}
\]
through the chosen generic path point.

As in the existing length-three nonconstancy proof, after removing singular
and component-intersection loci this product surface lies in the unique
generic irreducible physical path component containing the point.

---

## 5. Jacobian of the two path voltages

Include the fixed traversal signs
\[
\varepsilon_i,\varepsilon_j\in\{\pm1\}.
\]
On the product surface, all frozen edges contribute constants, so
\[
\mathcal V_1
=
\mathrm{const}
+
\varepsilon_i v_{1,i}
+
\varepsilon_j v_{1,j},
\tag{13}
\]
\[
\mathcal V_2
=
\mathrm{const}
+
\varepsilon_i v_{2,i}
+
\varepsilon_j v_{2,j}.
\tag{14}
\]

Use \(v_{1,i},v_{1,j}\) as local parameters away from their finite critical
sets.  Then
\[
\frac{\partial\mathcal V_1}{\partial v_{1,i}}
=
\varepsilon_i,
\qquad
\frac{\partial\mathcal V_1}{\partial v_{1,j}}
=
\varepsilon_j,
\]
while
\[
\frac{\partial\mathcal V_2}{\partial v_{1,i}}
=
\varepsilon_i\mathscr T_i,
\qquad
\frac{\partial\mathcal V_2}{\partial v_{1,j}}
=
\varepsilon_j\mathscr T_j.
\]

Hence
\[
\boxed{
\det
\frac{\partial(\mathcal V_1,\mathcal V_2)}
{\partial(v_{1,i},v_{1,j})}
=
\varepsilon_i\varepsilon_j
(\mathscr T_j-\mathscr T_i).
}
\tag{15}
\]

By (11), \(\mathscr T_i\) is nonconstant on \(\mathcal C_i\), and
\(\mathscr T_j\) is nonconstant on \(\mathcal C_j\).

Therefore
\[
\mathscr T_j-\mathscr T_i
\]
cannot vanish identically on the product:
if it did, fixing one point of \(\mathcal C_j\) would make
\(\mathscr T_i\) constant on \(\mathcal C_i\), contradicting (11).

Thus
\[
\boxed{
d\mathcal V_1\wedge d\mathcal V_2
\not\equiv0
\quad\text{on }\mathcal S.
}
\tag{16}
\]

The map
\[
\mathcal S\to\mathbb A^2,
\qquad
\mathcal P\mapsto
(\mathcal V_1(\mathcal P),\mathcal V_2(\mathcal P))
\]
is therefore dominant and generically finite.

---

## 6. Every generic fixed-boundary path component has rank two

Take any generic irreducible component
\[
\mathcal X_0
\]
of the fixed-boundary clean path variety.

Choose a smooth point outside all finite denominator/component-intersection
loci and construct the two-companion product surface (12) through it.

The surface lies in \(\mathcal X_0\), and (16) holds on a dense open
subset of that surface.  Hence
\[
\boxed{
d\mathcal V_1\wedge d\mathcal V_2
\not\equiv0
\quad\text{on }\mathcal X_0.
}
\tag{17}
\]

Equivalently,
\[
\boxed{
\mathcal V_1,\mathcal V_2
\text{ are algebraically independent on }\mathcal X_0.
}
\tag{18}
\]

Thus a fixed value pair
\[
(\mathcal V_1,\mathcal V_2)=(u,v)
\]
is generically codimension two in every retained physical path component,
not merely a single hypersurface cut.

---

## 7. Descent to the C06 refined turn code

For fixed path length, C06 now proves that after fixing

- the two graph boundary roots;
- one internal graph anchor;
- all signed exact levels;
- the refined turn vector
  \[
  (D_\ell,Q_\ell)_{\ell=1}^{k-1},
  \]

the physical residue path has an absolute finite fibre
\[
O_{k,P}(1).
\]

Therefore the projection from the physical path variety to the augmented
turn-code image is generically finite.

Finite maps preserve dimension.  Consequently (18) descends branchwise:
on every generic code component,
\[
\boxed{
(\mathcal V_1,\mathcal V_2)
\text{ has two-dimensional algebraic image.}
}
\tag{19}
\]

After clearing the finite branch denominators, a prescribed pair
\[
(\mathcal V_1,\mathcal V_2)=(u,v)
\]
is contained in a bounded-degree codimension-two algebraic subset of the
generic code image.

No hidden path-lift power is introduced.

---

## 8. Impact on the short-theta identity branch

For two common-boundary arms \(\mathcal P,\mathcal Q\), an all-unity return
which is identity through \(W^{-5}\) requires
\[
\mathcal V_1(\mathcal P)=\mathcal V_1(\mathcal Q),
\]
and
\[
\mathcal V_2(\mathcal P)=\mathcal V_2(\mathcal Q).
\]

Previously these looked like two possibly dependent cancellation equations.
Equation (19) shows they are **genuinely independent algebraic path
coordinates** on every generic short-theta code component.

So the equal-first-voltage residual is not a flat one-parameter family
forced by the B04 algebra: it incurs a second independent algebraic
constraint before any higher commutator jet is used.

---

## 9. Scope

Codimension two does not by itself give a power saving on an arbitrary
sparse set of physical code points.  A sparse code family can lie inside a
codimension-two variety.

Therefore this is not a scalar closure or an automatic collision-energy
bound.

What is now removed is the local algebraic degeneracy:

- \(\mathcal V_2\) is not a function of \(\mathcal V_1\);
- their joint equality is not one hidden hypersurface;
- C06's finite decoder carries this rank-two fact to the actual turn-code
  space.

The remaining task is combinatorial/weighted: show that the hard-level
theta cannot concentrate a power fraction of its arms in one joint
\((\mathcal V_1,\mathcal V_2)\) fibre without creating one of the already
paid rooted/repeated-code structures.

---

## 10. Successor

Use the theta's existing global rainbow colours and C02 boundary-code
dispersion to bound the arm collision energy
\[
\sum_{u,v}
\#\{\mathcal P:
(\mathcal V_1,\mathcal V_2)=(u,v)\}^2.
\]

A high joint collision fibre is now forced into a **proper codimension-two
B03/C06 code locus**.  The next step is to combine this with the
root-private path conflict/avoidance theorem, rather than searching for a
third local fibre coordinate.

No global STATUS.md or HANDOFF.md edit is made.
