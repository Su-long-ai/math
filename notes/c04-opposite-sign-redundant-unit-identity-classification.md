# C04 checkpoint 60 — opposite-sign redundant two-edge unit equations classify to one genuine live identity family

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED classification inside the opposite-level redundant-equation mechanism. Scalar eighth remains OPEN.

The known C02 common-unit-germ merging curve uses two edges with the same exact
unit parameter \(K,K\).  The hard-level native path instead alternates
\[
K,-K.
\]

These two situations are not interchangeable.

This checkpoint classifies the entire **redundant-equation** mechanism for
one opposite-sign two-edge block.

Let the first live edge have shape
\[
(B,L),
\]
the second
\[
(C,M),
\]
with
\[
B,C,B+1,C+1\ne0.
\]

Assume the second canonical unit increment is a scalar multiple of the first,
so that after substitution its implicit cubic equation is exactly a scalar
multiple of the first edge equation.

For exact levels
\[
K_1=K,\qquad K_2=-K,
\]
the complete live redundancy locus has exactly three algebraic components:

\[
\boxed{\text{I}\quad L=0,\qquad M=-C,}
\tag{1}
\]

\[
\boxed{\text{II}\quad C=B,\qquad M=-B-L,}
\tag{2}
\]

\[
\boxed{\text{III}\quad
L=-\frac{B(C+1)}{C},
\qquad
M=\frac CB.}
\tag{3}
\]

Component II is special:

\[
\boxed{
F_{C,M,-K}^{\rm unit}
\circ
F_{B,L,K}^{\rm unit}
=
\operatorname{Id}
}
\tag{4}
\]
identically for every live \(B,L\).

It is a genuine two-dimensional live selected-unit identity family.

On Components I and III, away from their overlaps with II, the effective
one-edge unit-germ map has no positive-dimensional constant fibre.  In
particular the only critical curve on Component III still has a nonconstant
effective \(c_2\)-coordinate.

Therefore:

\[
\boxed{
\text{inside the entire opposite-sign redundant-equation class, the only
positive-dimensional constant unit-germ fibre is the shape-inverse identity
family (2).}
}
\tag{5}
\]

This is a real obstruction, not a finite-jet artefact.

It also explains why a proof cannot simply declare the selected-unit identity
locus to be a removable generic hypersurface: there is a live
two-dimensional inverse-cancellation family.

---

## 1. One-edge unit equation

Use the standard live shape notation
\[
B=\alpha-1,\qquad
A_1(B,L)=2(B+1)L+(B+1)^2-1,
\]
\[
A_2(B,L)
=
3(B+1)L^2+3(B+1)^2L+(B+1)^3-1.
\]

For exact parameter \(K\ne0\), the canonical unit increment
\[
U=W+\Delta
\]
satisfies
\[
\boxed{
A_2(B,L)\Delta^3
+3A_1(B,L)W\Delta^2
+3B(W^2+D_c)\Delta
=
3K.
}
\tag{6}
\]

The second edge has shape \((C,M)\), exact parameter \(-K\), and starts at
\[
U=W+\Delta.
\]

---

## 2. Opposite-sign leading term forces the scale

Suppose the second unit increment has the form
\[
\eta=s\Delta
\]
and its full cubic equation becomes a scalar multiple
\[
\lambda
\]
of the first equation.

The unit leading terms are
\[
\Delta\sim\frac K B W^{-2},
\qquad
\eta\sim-\frac K C W^{-2}.
\]

Hence
\[
\boxed{s=-\frac BC.}
\tag{7}
\]

The coefficient of \((W^2+D_c)\Delta\) in the second equation is then
\[
3Cs=-3B,
\]
so
\[
\boxed{\lambda=-1.}
\tag{8}
\]

Thus the opposite-level redundancy condition is completely rigid at leading
order.

---

## 3. Exact redundancy equations

Substitute
\[
U=W+\Delta,
\qquad
\eta=-\frac BC\Delta
\]
into the second edge equation and require it to equal minus (6).

Comparing the \(W\Delta^2\) coefficient gives
\[
\boxed{
A_1(C,M)\frac{B^2}{C^2}
-2B
=
-A_1(B,L).
}
\tag{9}
\]

Comparing the \(\Delta^3\) coefficient gives
\[
\boxed{
-A_2(C,M)\frac{B^3}{C^3}
+3A_1(C,M)\frac{B^2}{C^2}
-3B
=
-A_2(B,L).
}
\tag{10}
\]

On the live chart, (9) is linear in \(M\) and yields
\[
\boxed{
M
=
-\frac{
C(B^2C+B^2+BCL+CL)
}{
B^2(C+1)
}.
}
\tag{11}
\]

Insert (11) into (10).

After removing the live units
\[
B,\ C,\ B+1,\ C+1,
\]
the remaining redundancy equation factors exactly as
\[
\boxed{
L(B-C)(BC+B+CL)=0.
}
\tag{12}
\]

Equations (11)--(12) give precisely the three components (1)--(3).

---

## 4. Component II is exact shape-inverse cancellation

Put
\[
C=B.
\]

Then (11) gives
\[
M=-B-L.
\]

Equation (7) gives
\[
\eta=-\Delta.
\]

Therefore after the first edge
\[
U=W+\Delta,
\]
the second edge outputs
\[
F(W)=U+\eta=W.
\]

Hence
\[
\boxed{
F_{B,-B-L,-K}^{\rm unit}
\circ
F_{B,L,K}^{\rm unit}
=
\operatorname{Id}
}
\tag{13}
\]
as an exact formal germ, to all orders.

No Laurent truncation is used.

The family has free live parameters
\[
(B,L),
\]
so it is genuinely two-dimensional.

This is the opposite-sign analogue of a backtracking/inverse-shape relation.

The full multivalued correspondence is still nontrivial in general; checkpoint
58 already shows that a nonempty live word retains nonunit projective branches.
Equation (13) concerns only the selected canonical unit branch.

---

## 5. Effective germ on the nonidentity components

Assume
\[
C\ne B.
\]

The total composite increment is
\[
\delta
=
\Delta+\eta
=
\frac{C-B}{C}\Delta.
\]

Rewrite the first equation (6) in \(\delta\).  It has the form of one effective
unit-edge equation with
\[
\boxed{
B_{\rm eff}
=
\frac{BC}{C-B},
}
\tag{14}
\]
and normalized germ invariants
\[
\boxed{
c_{\rm eff}
=
\frac{K}{B_{\rm eff}}
=
K\frac{C-B}{BC},
}
\tag{15}
\]
\[
\boxed{
u_{\rm eff}
=
\frac{A_{1,\rm eff}}{B_{\rm eff}}
=
\frac{A_1(B,L)C}{B(C-B)},
}
\tag{16}
\]
\[
\boxed{
v_{\rm eff}
=
\frac{A_{2,\rm eff}}{B_{\rm eff}}
=
\frac{A_2(B,L)C^2}{B(C-B)^2}.
}
\tag{17}
\]

A fixed exact unit germ fixes
\[
(c_{\rm eff},u_{\rm eff},v_{\rm eff})
\]
up to the already-proved one-edge finite ambiguity.

So positive-dimensional common-germ fibres inside Components I and III can
occur only if the corresponding effective map has rank \(<2\) along a curve
and is constant there.

---

## 6. Component I has rank two everywhere on its live open set

On
\[
L=0,\qquad M=-C,
\]
set \(K=1\) for the rank calculation.

Equations (15)--(17) become
\[
c_{\rm eff}
=
-\frac{B-C}{BC},
\]
\[
u_{\rm eff}
=
-\frac{C(B+2)}{B-C},
\]
\[
v_{\rm eff}
=
\frac{C^2(B^2+3B+3)}{(B-C)^2}.
\]

The Jacobian minor of
\[
(c_{\rm eff},u_{\rm eff})
\]
with respect to \((B,C)\) is
\[
\boxed{
\det
\frac{\partial(c_{\rm eff},u_{\rm eff})}
{\partial(B,C)}
=
-\frac{2}{BC(B-C)}.
}
\tag{18}
\]

For the retained primes \(p>3\) and on
\[
BC(B-C)\ne0,
\]
this is nonzero.

Hence Component I is everywhere rank two away from its overlap with the
identity component.

It has no positive-dimensional constant unit-germ fibre.

---

## 7. Component III has no positive-dimensional constant fibre

On
\[
L=-\frac{B(C+1)}C,
\qquad
M=\frac CB,
\]
the effective invariants are
\[
c_{\rm eff}
=
-\frac{B-C}{BC},
\]
\[
u_{\rm eff}
=
\frac{BC+2B+2}{B-C},
\]
\[
v_{\rm eff}
=
\frac{
B^2C^2+3B^2C+3B^2+3B-3C
}{
(B-C)^2
}.
\]

The three \(2\times2\) Jacobian minors have the common factor
\[
BC+B+C.
\]

More precisely one minor is
\[
\boxed{
\det
\frac{\partial(c_{\rm eff},u_{\rm eff})}
{\partial(B,C)}
=
\frac{
2(BC+B+C)
}{
B^2C^2(B-C)
}.
}
\tag{19}
\]

So away from
\[
BC+B+C=0
\]
the map has rank two.

On the critical curve
\[
C=-\frac{B}{B+1},
\]
the effective first coordinate becomes
\[
\boxed{
c_{\rm eff}
=
\frac{B+2}{B}.
}
\tag{20}
\]

Its derivative is
\[
-\frac{2}{B^2},
\]
nonzero on the live chart in characteristic \(p>3\).

Thus the effective unit germ still varies along the only positive-dimensional
critical curve.

Therefore Component III has no positive-dimensional constant unit-germ
fibre.

Finite exceptional points may remain, but no curve-sized merger does.

---

## 8. Exact conclusion for alternating native paths

Inside the complete mechanism where two consecutive opposite-level unit-edge
equations become scalar copies of one another, there is exactly one
curve/surface-sized common-germ obstruction:

\[
\boxed{
(B,L,K)
\longmapsto
(B,-B-L,-K)
}
\tag{21}
\]
with exact unit cancellation.

The same-sign C02 zero-gap translation curve and the opposite-sign identity
family are therefore genuinely different phenomena:

- same-sign \(K,K\): reciprocal shapes can merge to one non-live zero-gap
  translation germ;
- opposite-sign \(K,-K\): inverse shapes can cancel to the identity germ.

The hard theta uses the second sign pattern.

---

## 9. Impact on checkpoints 58--59

Checkpoint 59 reduced selected-unit identity on a generic-cubic return word to
an edge-like-prefix algebraic condition.

Checkpoint 60 shows that this exceptional condition is not merely an
accidental finite-jet rank-drop set: even at length two there is a full
two-dimensional live family of exact selected-unit identities.

So a global closure must use physical path information to control (21), for
example:

- root/edge reuse forced by the physical realization of inverse shapes;
- a bounded conflict degree for the shape-inverse relation inside the hard
  theta;
- or retention of nonunit branch/full-correspondence data.

One may not simply delete the whole selected-unit identity locus by generic
hypersurface avoidance.

---

## 10. Successor

Pull the exact shape-inverse relation
\[
B_2=B_1,\qquad L_2=-B_1-L_1
\]
back to the physical B04 edge variables on the fixed
\[
(p,t_*,T,\eta)
\]
hard-level cell.

The next falsifiable target is:

> for one physical hard-theta edge, the number of root-private opposite-level
> physical edges realizing its inverse shape is \(M^{o(1)}\), and the resulting
> inverse-shape conflict graph has subpower degree.

If true, the genuine positive-dimensional germ identity family is harmless
inside the physical theta even though it is large in abstract shape space.

If false, the counterfamily is the exact selected-unit identity carrier that
must be handled by full-correspondence/nonunit branch data.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
