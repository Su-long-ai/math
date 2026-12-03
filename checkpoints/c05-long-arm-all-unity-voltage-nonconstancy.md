# C05 checkpoint 15 — all-unity return voltage is nonconstant on every generic long-arm closing component

**Status: PROVED nonconstancy + theta-arm voltage dispersion. The all-\(\mu=1\) exact identity branch is removed from the long-arm interface. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

B04 checkpoint 10 proves that the exact all-\(\mu=1\) branch of one native
edge contributes the additive path voltage

\[
\mathcal V(e^\varepsilon)
=
\varepsilon\frac r h,
\qquad
r=C-D,\quad
j=A-B,\quad
h=j-r,
\]

and that a closed path can be identity on this branch only if the alternating
sum of these voltages vanishes.

C05 checkpoint 14 proves that every fixed-length common-boundary theta arm is
algebraic with bounded branching over

\[
(X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1})
\]

and that any **nonconstant** bounded-degree return invariant may be forced to
avoid a subcritical menu of levels.

This checkpoint verifies the missing nonconstancy for the all-unity voltage.

In fact the statement is stronger:

> Fix every edge of a common-boundary arm except the companion pair on the
> closing graph edge.  On every generic positive-dimensional closing
> component, the exact voltage is nonconstant, and each prescribed voltage
> value has at most two physical closing companion pairs.

Therefore a polynomial A05/B03 arm family cannot concentrate on a
subcritical menu of all-unity voltages.  Two arms with distinct voltages
give a common-boundary closed traversal with nonzero exact \(W^{-2}\)
coefficient, so the all-\(\mu=1\) branch is not the identity.

The remaining B04 identity mechanism is only the nontrivial
leading-multiplier resonance.

---

## 1. Fix a long-arm prefix and its closing graph pair

Use B04 native-edge notation on the closing edge:

\[
e=(D,C,A,B)
\]

at exact nonzero level

\[
P(A)-P(B)-P(C)+P(D)=t.
\]

Fix:

- the entire preceding path prefix;
- the common terminal graph vertex;
- hence the closing graph pair \((D,C)\);
- the traversal orientation \(\varepsilon\).

Put

\[
r=C-D\ne0.
\]

The closing exact level fixes the companion score

\[
\boxed{
P(A)-P(B)
=
t+P(C)-P(D)
=:L.
}
\tag{1}
\]

On the retained physical tail, \(A\ne B\) and \(P\) is injective, so

\[
\boxed{L\ne0.}
\tag{2}
\]

Write

\[
j=A-B,
\qquad
A=B+j.
\]

The closing companion curve is

\[
\boxed{
F(B,j)
:=
P(B+j)-P(B)-L
=
0.
}
\tag{3}
\]

---

## 2. The closing curve has no constant-gap component

Let

\[
P(X)=aX^3+bX^2+cX+d_0,
\qquad
a\ne0.
\]

Expanding (3),

\[
\boxed{
\begin{aligned}
F(B,j)
={}&
3aj\,B^2
+
(3aj^2+2bj)B\\
&+
aj^3+bj^2+cj-L.
\end{aligned}
}
\tag{4}
\]

Suppose an irreducible positive-dimensional component of \(F=0\) had

\[
j=j_0
\]

constant.

Then

\[
F(B,j_0)
\]

would vanish identically as a polynomial in \(B\).  Its quadratic
coefficient is

\[
3aj_0.
\]

Since \(p>3\) on the live first-prime chart and \(a\) is a unit,

\[
j_0=0.
\]

But at \(j=0\),

\[
F(B,0)=-L\ne0
\]

by (2), contradiction.

Hence:

\[
\boxed{
j\text{ is nonconstant on every positive-dimensional component of }F=0.
}
\tag{5}
\]

This is a componentwise statement, not merely one finite witness.

---

## 3. The all-unity voltage is therefore nonconstant

The fixed prefix contributes one exact rational constant

\[
S
=
\sum_{i<k}
\varepsilon_i\frac{r_i}{h_i}.
\]

On the closing edge,

\[
h=j-r,
\]

so the full arm voltage is

\[
\boxed{
\mathcal V
=
S+\varepsilon\frac r{j-r}.
}
\tag{6}
\]

The live generic chart has

\[
r(j-r)\ne0.
\]

The Möbius function

\[
j\longmapsto\frac r{j-r}
\]

is nonconstant.  Combining with (5),

\[
\boxed{
\mathcal V
\text{ is nonconstant on every generic positive-dimensional closing component.}
}
\tag{7}
\]

Thus the all-unity voltage cannot be an algebraic identity on the long-arm
code variety.

---

## 4. Stronger fixed-voltage closing fibre

Fix a prescribed voltage value

\[
\mathcal V=\lambda.
\]

Equation (6) becomes

\[
S+\varepsilon\frac r{j-r}=\lambda.
\tag{8}
\]

If

\[
\lambda=S,
\]

there is no solution because \(r/(j-r)\ne0\).

Otherwise (8) determines \(j\) uniquely:

\[
\boxed{
j
=
r+\frac{\varepsilon r}{\lambda-S}.
}
\tag{9}
\]

With this \(j\ne0\) fixed, the exact companion equation (4) is a genuine
quadratic in \(B\), because its leading coefficient is

\[
3aj\ne0.
\]

Therefore

\[
\boxed{
\#\{(A,B):
\text{fixed prefix, closing graph pair, and }\mathcal V=\lambda\}
\le2.
}
\tag{10}
\]

This recovers B04 checkpoint 10's bounded closing multiplicity and places it
directly in the long-arm theta setting.

---

## 5. Pullback to the long-arm turn code is a nonzero hypersurface

C05 checkpoint 14 gives a finite algebraic decoder from

\[
\mathfrak T
=
(X_1,D_1,Q_1,\ldots,D_{k-1},Q_{k-1})
\]

to the full common-boundary arm.

For a fixed voltage value \(\lambda\), take the bounded norm/resultant of

\[
\mathcal V-\lambda
\]

over all decoder branches.

This yields a bounded-degree polynomial

\[
F_\lambda(\mathfrak T).
\]

By (7), the voltage is not constant on any generic closing component.
Therefore

\[
\boxed{
F_\lambda\not\equiv0
}
\tag{11}
\]

on every live long-arm component.

So the long-arm hypersurface-avoidance theorem applies to voltage levels
without an additional nonconstancy assumption.

---

## 6. Polynomial voltage dispersion in a common-boundary arm family

Let the A05/B03 properized theta extraction retain the usual
root-private common-boundary arm family with extension exponent
\(\gamma>0\).

Fix any \(\varepsilon>0\).

Suppose the retained arms used at most

\[
n^{\gamma-\varepsilon}
\]

all-unity voltage values.

Use those values as the pre-supplied menu

\[
\{\lambda_1,\ldots,\lambda_S\}.
\]

By (11), every level pulls back to a nonzero bounded-degree hypersurface in
the long-arm code.

Checkpoint 14 then retains the original path exponent while avoiding all
those hypersurfaces, contradiction.

Hence:

\[
\boxed{
\#\{\mathcal V(\mathcal P):
\mathcal P\text{ retained common-boundary arm}\}
\ge
n^{\gamma-\varepsilon}.
}
\tag{12}
\]

In particular there are two arms

\[
\mathcal P,\mathcal Q
\]

with the same graph boundary and

\[
\mathcal V(\mathcal P)\ne\mathcal V(\mathcal Q).
\]

---

## 7. The resulting theta cycle kills the exact all-unity branch

Traverse

\[
\mathcal C
=
\mathcal P\cdot\mathcal Q^{-1}.
\]

B04 checkpoint 10 gives

\[
\boxed{
\mathcal V(\mathcal C)
=
\mathcal V(\mathcal P)-\mathcal V(\mathcal Q)
\ne0.
}
\tag{13}
\]

On the exact all-\(\mu=1\) branch, the return map has

\[
W_{\rm out}
=
W_{\rm in}
+
\frac{9a^2t\,\mathcal V(\mathcal C)}
     {W_{\rm in}^2}
+
O(W_{\rm in}^{-3}).
\tag{14}
\]

Since

\[
t\ne0,
\qquad
\mathcal V(\mathcal C)\ne0,
\]

the \(W^{-2}\) coefficient is nonzero.

Therefore:

\[
\boxed{
\text{the all-}\mu=1\text{ exact return branch is not the identity.}
}
\tag{15}
\]

This is a growing-family statement, not a finite-cycle witness.

---

## 8. What remains from B04

B04 checkpoint 09 identifies two characteristic-zero identity mechanisms:

1. the all-\(\mu=1\) branch with zero additive voltage;
2. a nontrivial leading-multiplier resonance.

Checkpoint 15 removes mechanism 1 on the long-arm common-boundary route.

The remaining algebraic target is therefore:

\[
\boxed{
\text{nontrivial leading-multiplier resonance only.}
}
\]

For a \(C_4\), B04 checkpoint 08 compresses this to the pair-product
resultant

\[
\operatorname{Res}_z(\widehat\Pi_{13},\widehat\Pi_{24})=0.
\]

For a fixed longer theta cycle, the analogous condition is still a
bounded-degree algebraic relation in the long-arm code because the cycle
length is fixed.

The next task is to prove that this multiplier-resonance relation is
nonconstant on the retained long-arm component, or factor its identity
components into already-paid selector/multiplier lanes.

No further all-unity voltage analysis is needed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
