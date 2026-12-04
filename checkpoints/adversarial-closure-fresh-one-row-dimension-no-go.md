# Adversarial closure verifier — one fresh row still has a one-dimensional modular family

**Purpose:** test whether the fresh-denominator carrier can be fed directly into the existing adaptive triple-moment selector without paying a sixth physical root.

**Verdict:** no.  At the fifth-scale exposure budget, a fresh modulus on one companion row leaves one genuine algebraic parameter.  A second independent record/constraint is necessary.

The scalar eighth estimate remains OPEN.

---

## 1. Physical row and fresh congruence

Let one companion row be

\[
R'=(a,v;b,u)
\]

at exact nonzero cubic level

\[
f(a)+f(v)-f(b)-f(u)=t,
\qquad
f(x)=x^3+\kappa x.
\]

Write

\[
S=a+v,\qquad
Z=b+u,\qquad
d=S-Z,
\]

and

\[
Q=a^2+v^2-b^2-u^2.
\]

Let \(r>3\), \(r\nmid2t\), and impose the genuine fresh condition

\[
d\equiv0\pmod r.
\]

Then

\[
S=Z=:s
\]

in \(\mathbf F_r\), and the row identity gives

\[
\boxed{
Q=\frac{2t}{3s}
}
\tag{1}
\]

on the live chart \(s\ne0\).

This is the modular hyperbola already isolated by the verifier.

---

## 2. Fixing one physical endpoint does not remove the parameter

Fix the actual/residue value

\[
a=\alpha.
\]

For every nonzero parameter \(s\), put

\[
v=s-\alpha.
\]

Let

\[
A=av=\alpha(s-\alpha)
\]

be the positive pair product.

The scalar equation with equal pair sums says

\[
t=3s(B-A),
\]

where

\[
B=bu.
\]

Hence

\[
\boxed{
B
=
\alpha(s-\alpha)
+
\frac{t}{3s}.
}
\tag{2}
\]

The negative pair \(b,u\) is then the root pair of

\[
X^2-sX+B=0.
\tag{3}
\]

Over the algebraic closure this gives a genuine one-parameter family indexed by \(s\in\mathbf G_m\).

Along that family

\[
\boxed{
Q(s)=\frac{2t}{3s}
}
\tag{4}
\]

is nonconstant.

Therefore the image in the \((d,Q)\)-plane is Zariski dense in the vertical line

\[
d=0
\]

rather than a finite set of moment points.

No extra polynomial relation in \(Q\) is forced after one endpoint is pinned.

---

## 3. Finite-field version

The discriminant of (3) is

\[
\Delta(s)
=
s^2
-
4\alpha(s-\alpha)
-
\frac{4t}{3s}.
\]

After multiplying by \(3s\),

\[
3s\Delta(s)
=
3s^3
-
12\alpha s^2
+
12\alpha^2s
-
4t.
\tag{5}
\]

Thus the physical \(\mathbf F_r\)-points are those \(s\) for which this rational discriminant is a square.

The verifier does not need a lower bound for their number.

The algebraic family already proves the interface obstruction: the fresh congruence plus one endpoint does not algebraically pin \(Q\), and any finite-field saving must use the actual sparse root set or another physical constraint.

One must not silently replace this one-dimensional family by a bounded fibre.

---

## 4. Two pinned endpoints would be enough — but cost the missing root

If, in addition, one opposite-sign endpoint

\[
b=\beta
\]

is pinned, then

\[
v=s-\alpha,\qquad
u=s-\beta.
\]

The fixed level condition becomes a bounded-degree equation in \(s\):

\[
f(\alpha)+f(s-\alpha)
-
f(\beta)-f(s-\beta)
=t.
\tag{6}
\]

Its cubic terms cancel, leaving degree at most two in \(s\) when \(\alpha\ne\beta\).

Hence only \(O(1)\) values of \(s\), and therefore \(Q\), remain.

So the fresh row does become a bounded modular fibre after **two** suitable endpoints of that row are pinned.

But in the eighth-moment exposure this is exactly one physical root too many for a naive fifth-scale argument.

---

## 5. Why the adaptive triple-moment selector does not automatically close this

Rewrite equality of two true rows

\[
(a,v;b,u),
\qquad
(a',v';b',u')
\]

of common level \(t\) as the original eight-root scalar equality

\[
f(a)+f(v)+f(b')+f(u')
=
f(b)+f(u)+f(a')+f(v').
\]

If an outer opposite chord \((a,b)\) is fixed, the remaining \(3+3\) sextuple has shifted score

\[
L=f(b)-f(a).
\]

Its ordinary and squared defects satisfy

\[
h=(v-u)-d',
\tag{7}
\]

\[
K=(v^2-u^2)-Q'.
\tag{8}
\]

Therefore, **if the first row were fully known**, \((h,K)\) would be an affine copy of \((d',Q')\).

The adaptive triple-moment theorem can pay a bounded-degree curve forecast in \((h,K)\) at the correct exposure order.

But to know the first-row level \(t\) after fixing the outer chord \((a,b)\), both remaining first-row endpoints \(v,u\) must be known.

That uses the remaining two cheap physical pins.

At fifth-scale exposure there is then room for at most one further endpoint from \(R'\).

Section 2 shows that one endpoint plus the fresh modulus still leaves the one-dimensional family (2)--(4).

Thus no bounded list of exact \((h,K)\) curves has been produced.

This is the precise projection-order obstruction.

---

## 6. What a second companion can supply

A second companion row \(R''\) sharing an original anchor can add an independent condition without pinning another arbitrary endpoint.

Examples of potentially useful same-source data are:

- equality/collision of a true secant projection;
- a shared separated-prime transverse mark;
- a common exact outer record;
- a triangle/cycle relation among the three row moment points;
- a switched/hollow incidence relation already present in the physical source.

The needed condition must cut the free parameter \(s\) in Section 2.

Once it does, the resulting bounded-degree relation in the true \((h,K)\) variables can be passed to the existing adaptive triple-moment selector, which already has fifth-scale payment.

This makes the three-record successor concrete: it is not enough to build any determinant; it must eliminate the last \(s\)-parameter **without exposing a sixth root**.

---

## 7. Primitive-product receiver already available after such a cut

The adaptive selector contains the exact identity

\[
\mathcal D(h,K)
=
6(c-d)(c-y)(c-z).
\tag{9}
\]

On the genuine opposite-disjoint branch this is nonzero.

If the new three-record condition supplies a bounded-degree curve

\[
F(h,K)=0
\]

whose virtual specialization is not swallowed by the selector's intrinsic cubic, the resultant mechanism forces the true gap product (9) into a polynomial-height divisor menu and gives subpower completion fibre.

Therefore the existing selector is already a suitable **terminal receiver** for P0.

The missing step is only the same-source second constraint.

---

## 8. Adversarial verdict

**SURVIVES**

- fresh \(d'\)-divisibility;
- modular hyperbola \(3Z'Q'=2t\);
- adaptive triple-moment curve payment;
- primitive true-gap product receiver.

**FALSE SHORTCUT**

\[
\boxed{
\text{fresh modulus}
+
\text{one pinned companion endpoint}
\Longrightarrow
\text{bounded moment forecast}.
}
\]

There remains a one-dimensional family with

\[
Q'(s)=2t/(3s).
\]

**LIVE P0, sharpened**

Retain the five-root exposure budget and find one independent relation from a **second original record** which cuts the free pair-sum parameter \(s\).

If that relation becomes a bounded-degree exact curve in the remaining \((h,K)\) state, the existing adaptive triple selector is already capable of paying the resulting sector at fifth scale.

The unrestricted scalar eighth estimate remains OPEN.
