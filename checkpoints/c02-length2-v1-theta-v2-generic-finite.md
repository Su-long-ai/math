# C02 checkpoint — on the generic shortest theta, (V1, B09 quotient holonomy, V2) is a finite path colour

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED generic finite-map theorem for the length-two physical path state. This is a deterministic path-colour result, not a new spectral projector. Scalar eighth remains OPEN.

The current \(m=5\) return branch has a genuine three-edge obstruction:
C01 exhibits a clean fixed-level three-edge path family on which
\[
(V_1^{\rm path},\Theta_{\rm B09})
\]
has one-dimensional fibres and
\[
V_2^{\rm path}
\]
varies along them.

The shortest common-boundary theta has one fewer physical degree of freedom.
After fixing its two graph boundaries, a clean two-edge arm has dimension
three.  On that actual three-dimensional path variety, the three genuine
coordinates
\[
\boxed{
\Phi
=
\bigl(
V_1^{\rm path},
\Theta_{\rm B09},
V_2^{\rm path}
\bigr)
}
\tag{1}
\]
are generically independent.

Consequently:

> There is one fixed nonzero bounded-degree polynomial
> \[
> \Delta_{\rm joint}(X_1,D,Q)
> \]
> in the existing length-two augmented code such that, after deleting
> \(\Delta_{\rm joint}=0\), every prescribed live triple
> \[
> (V_1,\Theta,V_2)
> \]
> has only \(O_P(1)\) residue arms for fixed common boundary and signed edge
> levels.

The polynomial is **fixed before** the theta is extracted.  Therefore C06's
anchor-augmented / B03 hypersurface-avoidance theorem may legally include it
in the conflict menu.  No adaptive menu of observed \(V_2\)-values is used.

At physical scale, the standard large-first-prime lift gives
\[
M^{o(1)}
\]
arms per fixed triple.

This does not turn \(V_2\) into an existing additive Fourier coordinate.
It proves instead that on the generic shortest theta it is an honest
two-sided locally bounded **deterministic path colour** when adjoined to the
already-physical first voltage and B09 quotient state.

---

## 1. Shortest-path variety

Work after the usual affine normalization
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix two graph boundary roots
\[
X_0,\qquad X_2
\]
and two prescribed signed nonzero exact levels \(t_1,t_2\) belonging to the
same retained hard-level pattern.

A length-two physical path is
\[
e_1=(X_0,X_1,A_1,B_1),
\qquad
e_2=(X_1,X_2,A_2,B_2),
\]
with
\[
P(A_1)-P(B_1)-P(X_1)+P(X_0)=t_1,
\tag{2}
\]
\[
P(A_2)-P(B_2)-P(X_2)+P(X_1)=t_2.
\tag{3}
\]

Modulo the genuine first prime in the \(p\mid t_i\) hard-level chart, the
two right sides are zero.  The fixed quotients \(K_i=t_i/p\) remain as the
nonzero level scalars in the all-unity jet coordinates.

With \(X_0,X_2\) fixed, (2)--(3) cut a three-dimensional clean path variety
in the five variables
\[
X_1,A_1,B_1,A_2,B_2.
\]

C02's
\`c02-length2-voltage-norm-hypersurface.md\`
proves more: after adjoining the existing refined turn code
\[
D=P(B_1)-P(A_2),
\qquad
Q=P[B_1,A_2],
\tag{4}
\]
the generic decoder is one irreducible extension of degree
\[
\boxed{18=2\cdot3\cdot3}
\tag{5}
\]
over
\[
\overline{k}(X_1,D,Q)
\]
once the common boundary and signed levels are fixed.

Thus there is one generic irreducible shortest-path component on which it is
enough to prove that (1) has differential rank three somewhere.

---

## 2. The three genuine path coordinates

For one oriented B04 edge
\[
(D_g,C_g,A,B)
\]
put
\[
j=A-B,
\qquad
r=C_g-D_g,
\qquad
h=j-r.
\]

On the fixed \(p\)-divisible exact-level chart, strip only the common
nonzero constants and use the normalized first and second additive voltages
\[
\boxed{
V_1(e)=K\,\frac r{j-r},
}
\tag{6}
\]
\[
\boxed{
V_2(e)=K^2
\frac{jr(A+B-C_g-D_g)}{(j-r)^3}.
}
\tag{7}
\]

For a two-edge path,
\[
V_\nu^{\rm path}=V_\nu(e_1)+V_\nu(e_2),
\qquad \nu=1,2,
\tag{8}
\]
with the fixed traversal signs absorbed into the signed \(K_i\)'s.

For the actual B09 quotient phase on one \(p\mid t\) edge, put
\[
\alpha=\frac{A-B}{C_g-D_g},
\qquad
\beta=\frac{C_g-A}{D_g-B},
\tag{9}
\]
\[
\lambda=\alpha-\alpha^{-1},
\qquad
\mu=\beta-\beta^{-1},
\qquad
\theta=\lambda/\mu.
\tag{10}
\]

The physical multiplicative path state is
\[
\boxed{
\Theta_{\rm B09}=\theta_1\theta_2.
}
\tag{11}
\]

All of (6)--(11) are bounded-degree rational functions on the live
denominator chart.

---

## 3. A clean F_47 rank-three witness

Take
\[
P(X)=X^3+X,
\qquad
p=47,
\qquad
K_1=K_2=1.
\]

Fix
\[
\boxed{
X_0=0,\qquad X_1=2,\qquad X_2=1,
}
\tag{12}
\]
and companion pairs
\[
\boxed{
(A_1,B_1)=(4,42),
\qquad
(A_2,B_2)=(5,39).
}
\tag{13}
\]

The graph and companion score differences agree edgewise modulo \(47\):
\[
P(A_1)-P(B_1)=P(X_1)-P(X_0),
\]
\[
P(A_2)-P(B_2)=P(X_2)-P(X_1).
\]

The seven roots are distinct, and their \(P\)-values are
\[
0,\ 10,\ 2,\ 21,\ 11,\ 36,\ 44
\]
respectively, also all distinct.

The internal turn is live:
\[
\boxed{
D=P(B_1)-P(A_2)=22,
\qquad
Q=P[B_1,A_2]=26.
}
\tag{14}
\]

All gaps, ordinary defects, B09 denominators and both B09 phases are
nonzero.

At this point
\[
\boxed{
V_1^{\rm path}=17,
\qquad
\Theta_{\rm B09}=35,
\qquad
V_2^{\rm path}=43.
}
\tag{15}
\]

---

## 4. Tangent coordinates and implicit derivatives

Use
\[
(A_1,A_2,X_1)
\]
as local coordinates.

Along the first fixed-level companion curve,
\[
P(A_1)-P(B_1)=P(X_1)-P(X_0),
\]
implicit differentiation gives
\[
\frac{\partial B_1}{\partial A_1}
=
\frac{P'(A_1)}{P'(B_1)},
\tag{16}
\]
\[
\frac{\partial B_1}{\partial X_1}
=
-\frac{P'(X_1)}{P'(B_1)}.
\tag{17}
\]

For the second edge,
\[
P(A_2)-P(B_2)=P(X_2)-P(X_1),
\]
so
\[
\frac{\partial B_2}{\partial A_2}
=
\frac{P'(A_2)}{P'(B_2)},
\tag{18}
\]
\[
\frac{\partial B_2}{\partial X_1}
=
\frac{P'(X_1)}{P'(B_2)}.
\tag{19}
\]

All four denominators are units at the witness.

Differentiate the three coordinates
\[
V_1^{\rm path},
\quad
\log\Theta_{\rm B09},
\quad
V_2^{\rm path}
\]
using (16)--(19).

With columns ordered as
\[
(A_1,A_2,X_1),
\]
the exact Jacobian modulo \(47\) is
\[
\boxed{
J=
\begin{pmatrix}
25&37&38\\
19&42&40\\
30&16&37
\end{pmatrix}.
}
\tag{20}
\]

Its determinant is
\[
\boxed{
\det J=23\ne0\pmod{47}.
}
\tag{21}
\]

The use of \(\log\Theta\) is only shorthand for
\[
d\Theta/\Theta;
\]
since \(\Theta=35\ne0\), it has the same differential rank as \(\Theta\).

Thus the rational map (1) has rank three at a clean point.

---

## 5. Generic finiteness on the irreducible decoder component

Because the shortest-path component is three-dimensional and the map (1)
has rank three at one point,
\[
\boxed{
\Phi
\text{ is dominant and generically finite on the generic decoder
component.}
}
\tag{22}
\]

All equations and rational functions have degree bounded solely in terms of
the fixed cubic and path length two.  Therefore the generic degree of
\(\Phi\) is an absolute constant.

In particular, away from the ramification/rank-drop locus, every geometric
fibre
\[
\Phi^{-1}(v_1,\vartheta,v_2)
\]
is zero-dimensional of uniformly bounded degree.

No asymptotic parameter occurs in this degree.

---

## 6. Push the rank-drop locus to the existing B03 code

Let
\[
\mathscr J
\]
be a cleared numerator of the Jacobian determinant on the 18-sheet decoder
field.

Equation (21) proves
\[
\mathscr J\ne0
\]
in that irreducible function field.

Take its field norm down to the code field
\[
K_0
=
\overline{k}(X_1,D,Q).
\]

After clearing the fixed live denominators,
\[
\boxed{
\Delta_{\rm joint}(X_1,D,Q)
=
\operatorname{Norm}_{L/K_0}(\mathscr J)
}
\tag{23}
\]
is a **nonzero bounded-degree polynomial**.

Every code value which admits a ramified/rank-drop physical branch lies on
\[
\Delta_{\rm joint}=0.
\]

Therefore on
\[
\boxed{
\Delta_{\rm joint}(X_1,D,Q)\ne0,
}
\tag{24}
\]
all 18 decoder branches are in the finite-map regime, and for every fixed
live triple
\[
(V_1,\Theta,V_2)
\]
the number of residue arms is
\[
\boxed{O_P(1).}
\tag{25}
\]

---

## 7. The exceptional set is legal to remove before theta extraction

The crucial proof-order point is that
\[
\Delta_{\rm joint}
\]
does **not** depend on an adaptively observed \(V_2\)-value.

It is one fixed rank-drop polynomial determined only by:

- the ambient cubic;
- the two-edge path pattern;
- the already-fixed exact-level signs.

Hence it can be supplied to C06/B03 hypersurface avoidance **before** a
common-boundary theta is selected.

C06's anchor-augmented theorem accepts any pre-supplied subcritical menu of
bounded-degree conditions in
\[
(X_1,D,Q)
\]
(on the length-two code the same sequential argument is simpler).

A menu of size one costs no power.

Thus the shortest theta can be chosen so that every retained arm satisfies
(24).

This avoids the adaptive-menu error which prevented one from deleting the
eventual collection of observed \(V_2\)-levels after the theta was formed.

---

## 8. Physical fibre

On the large-first-prime chart, one fixed residue path has only
\[
M^{o(1)}
\]
integer lifts under the standard fixed-length divisor/lift bookkeeping.

Therefore (25) gives
\[
\boxed{
(X_0,X_2,t_1,t_2,V_1,\Theta,V_2)
\Longrightarrow
M^{o(1)}
\text{ physical generic length-two arms}.
}
\tag{26}
\]

The reverse orientation gives the same theorem with source and target
boundary roles exchanged.

So the joint triple is a two-sided locally subpower deterministic path
colour on the generic shortest theta.

---

## 9. What this does and does not solve for m=5

This theorem repairs the **local path multiplicity** problem at length two.

It shows that the three-edge rank-three escape found by C01 is not intrinsic
to the shortest common-boundary carrier: on a generic two-edge arm, the old
physical state plus \(V_2\) already fills the full path dimension.

However:

\[
\boxed{
V_2\text{ is still not an existing normalized Fourier coordinate.}
}
\]

Thus one may use (26) for:

- deterministic conflict/rainbow extraction;
- weighted collision bounds in a trace which already imposes the relevant
  equalities;
- bounded-charge synthesis of a joint path state.

One may **not** insert
\[
p^{-1}\sum_{\xi_2}e_p(\xi_2V_2)
\]
and count the \(p^{-1}\) as a new saving unless the scalar operator itself
supplies a physical \(V_2\)-equality delta.

The live m=5 successor is now narrower:

> use the bounded joint shortest-path colour (26) inside the existing
> common-boundary / one-character trace, or show that the hard-level
> extraction can be routed to the shortest theta with a polynomial fraction
> of the relevant weighted mass.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
