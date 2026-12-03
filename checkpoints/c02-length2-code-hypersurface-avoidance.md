# C02 checkpoint — any fixed bounded-degree hypersurface in the length-two code can be avoided with subpower local cost

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED length-two analogue of C06 anchor-augmented B03 hypersurface avoidance. This rigorously validates pre-deletion of the fixed joint-rank-drop polynomial \(\Delta_{\rm joint}\). Scalar eighth remains OPEN.

The shortest-path joint-state theorem produces one fixed nonzero bounded-degree
polynomial
\[
\Delta_{\rm joint}(X_1,D,Q)
\]
in the existing length-two code.  Previous checkpoints stated that it may be
pre-deleted before theta extraction by analogy with C06.

This note proves the exact \(k=2\) avoidance theorem.

Work after the usual affine normalization
\[
P_\kappa(Z)=Z^3+\kappa Z
\]
over a retained good prime of characteristic different from \(2,3\).

For a length-two path
\[
e_1=(X_0,X_1,A_1,B_1),
\qquad
e_2=(X_1,X_2,A_2,B_2),
\]
use the internal turn code
\[
\boxed{
D=P_\kappa(B_1)-P_\kappa(A_2),
\qquad
Q=P_\kappa[B_1,A_2].
}
\tag{1}
\]

Let
\[
F(X,D,Q)
\]
be any nonzero polynomial of fixed total degree \(d=O(1)\).

Then, in the properized hard-level graph used by the B03/A05 theta
construction:

1. at most \(d\) middle graph vertices \(X_1\) make
   \[
   F(X_1,\cdot,\cdot)\equiv0;
   \]
2. after deleting those vertices, at each surviving \(X_1\) there are only
   \(O_d(1)\) exceptional values of the first companion endpoint \(B_1\)
   for which the whole turn curve is contained in \(F=0\);
3. every nonexceptional first edge has only
   \[
   M^{o(1)}
   \]
   second-edge extensions with \(F(X_1,D,Q)=0\);
4. every exceptional \(B_1\) supports only \(M^{o(1)}\) first edges at the
   fixed middle graph vertex.

Hence one fixed bounded-degree length-two code hypersurface adds only a
subpower local conflict parameter after deleting \(O_d(1)\) graph anchors.

The same holds for any pre-supplied menu
\[
S\le n^{\gamma-\varepsilon}
\]
of such hypersurfaces, exactly as in C06: delete \(O_d(S)\) anchor vertices
and retain subcritical local forbidden degree at every extension.

In particular the fixed polynomial
\[
\boxed{
\Delta_{\rm joint}(X_1,D,Q)
}
\]
from
\`c02-length2-v1-theta-v2-generic-finite.md\`
is a **legitimate pre-theta conflict condition**.  The generic
\((V_1,\Theta_{\rm B09},V_2)\) finite-map theorem may therefore be used on a
polynomial-arm shortest theta without an adaptive-menu error.

---

## 1. Only O(d) middle anchors can annihilate F identically

Expand
\[
F(X,D,Q)
=
\sum_{a,b}
f_{a,b}(X)D^aQ^b.
\tag{2}
\]

Because \(F\ne0\), at least one coefficient polynomial
\[
f_{a_0,b_0}(X)
\]
is nonzero.

If
\[
F(x,D,Q)\equiv0
\]
as a polynomial in \(D,Q\), then
\[
f_{a_0,b_0}(x)=0.
\]

Therefore there are at most
\[
\boxed d
\tag{3}
\]
such values of the middle graph root \(x\).

Delete them before the path/theta extraction.

In an \(n\)-vertex simple graph this removes at most
\[
dn
\]
edges, negligible compared with any
\[
n^{1+\gamma-o(1)}
\]
hard-level graph.

---

## 2. The exact turn curve for fixed B1

Fix a surviving middle graph root
\[
X_1=x
\]
and one first-edge companion endpoint
\[
B_1=b.
\]

Put
\[
A_2=a,
\qquad
h=b-a.
\]

For the depressed cubic,
\[
D=P_\kappa(b)-P_\kappa(a)
=hQ,
\tag{4}
\]
and
\[
Q=P_\kappa[b,a]
=b^2+ba+a^2+\kappa.
\tag{5}
\]

Since
\[
a=b-h,
\]
\[
Q
=
3b^2-3bh+h^2+\kappa.
\tag{6}
\]

Eliminate
\[
h=D/Q.
\]

Multiplying (6) by \(Q^2\) gives
\[
Q^3
=
(3b^2+\kappa)Q^2
-3bDQ
+D^2.
\]

Thus every live turn code with fixed \(b\) lies on
\[
\boxed{
\Gamma_b(D,Q)
:=
D^2-3bDQ+(3b^2+\kappa)Q^2-Q^3
=0.
}
\tag{7}
\]

---

## 3. Gamma_b is irreducible and different b give different curves

View \(\Gamma_b\) as a quadratic polynomial in \(D\) over
\[
\overline{\mathbf F}_p(Q).
\]

Its discriminant is
\[
\begin{aligned}
\Delta_b(Q)
&=
9b^2Q^2
-4\bigl((3b^2+\kappa)Q^2-Q^3\bigr)\\
&=
Q^2
\bigl(
4Q-3b^2-4\kappa
\bigr).
\end{aligned}
\tag{8}
\]

The factor
\[
4Q-3b^2-4\kappa
\]
has degree one in \(Q\), hence is not a square in
\[
\overline{\mathbf F}_p(Q).
\]

Therefore
\[
\boxed{\Gamma_b\text{ is irreducible}.}
\tag{9}
\]

Moreover the coefficient of \(DQ\) is
\[
-3b.
\]
Since the retained characteristic is not \(3\),
\[
\boxed{
b\ne b'
\Longrightarrow
\Gamma_b\ne\Gamma_{b'}.
}
\tag{10}
\]

So the fixed-\(B_1\) turn curves form a genuinely distinct one-parameter
family of irreducible cubics.

---

## 4. Only O(d) B1-values can be whole-curve exceptions

Fix a surviving anchor \(x\), and put
\[
F_x(D,Q)=F(x,D,Q).
\]
By construction
\[
F_x\ne0.
\]

If the whole turn curve
\[
\Gamma_b=0
\]
is contained in
\[
F_x=0,
\]
irreducibility implies
\[
\Gamma_b\mid F_x.
\]

Each \(\Gamma_b\) has degree three and different \(b\)'s give different
irreducible factors.

Therefore
\[
\boxed{
\#\{b:\Gamma_b\mid F_x\}
\le
\lfloor d/3\rfloor.
}
\tag{11}
\]

Call these the exceptional first-companion values at anchor \(x\).

---

## 5. A nonexceptional first edge has only O(d) bad turn codes

Take
\[
b
\]
outside the menu (11).

Then
\[
F_x
\]
and
\[
\Gamma_b
\]
have no common irreducible component.

Projective Bézout gives at most
\[
\boxed{
3d
}
\tag{12}
\]
intersection points
\[
(D,Q)
\]
over the algebraic closure, counting multiplicity.

On the live B03 turn chart
\[
DQ\ne0,
\]
equation
\[
D=(b-a)Q
\]
recovers
\[
\boxed{
a=b-D/Q
}
\tag{13}
\]
uniquely.

Thus one nonexceptional first companion endpoint \(b\) admits only
\[
O_d(1)
\]
second companion values \(A_2=a\) which can place the length-two code on
\[
F=0.
\]

---

## 6. Fixed X1 and A2 leave only subpower second-edge completions

Fix
\[
X_1=x,
\qquad
A_2=a.
\]

The second edge has fixed signed exact level \(t_2\):
\[
P_\kappa(A_2)-P_\kappa(B_2)
-P_\kappa(X_2)+P_\kappa(X_1)
=
t_2.
\]

Rearrange:
\[
\boxed{
P_\kappa(B_2)+P_\kappa(X_2)
=
P_\kappa(a)+P_\kappa(x)-t_2.
}
\tag{14}
\]

The project's uniform binary cubic two-sum theorem gives
\[
\boxed{
\#\{(B_2,X_2)\text{ physical satisfying (14)}\}
\le
M^{o(1)}
}
\tag{15}
\]
uniformly in the right-hand side, including the standard exceptional
depressed level.

Combining (12)--(15), every nonexceptional first edge has only
\[
\boxed{
M^{o(1)}
}
\tag{16}
\]
second-edge extensions lying on \(F=0\).

---

## 7. Exceptional B1 values support only subpower first edges

Now fix one of the \(O_d(1)\) exceptional values
\[
B_1=b
\]
at the middle graph root
\[
X_1=x.
\]

The first edge equation is
\[
P_\kappa(A_1)-P_\kappa(b)
-P_\kappa(x)+P_\kappa(X_0)
=
t_1.
\]

Rearrange:
\[
\boxed{
P_\kappa(A_1)+P_\kappa(X_0)
=
t_1+P_\kappa(b)+P_\kappa(x).
}
\tag{17}
\]

Again the uniform cubic two-sum theorem gives only
\[
M^{o(1)}
\]
physical pairs
\[
(A_1,X_0).
\]

Thus all exceptional-\(b\) first edges incident to \(x\) together number
\[
\boxed{
M^{o(1)}.
}
\tag{18}
\]

Delete those first edges as an ordinary local conflict.

---

## 8. One hypersurface has subpower local conflict degree

After:

1. deleting the at most \(d\) fully exceptional middle graph vertices from
   Section 1;
2. deleting the \(M^{o(1)}\) exceptional first edges from Section 7 at every
   remaining middle vertex;

every surviving first edge has only
\[
M^{o(1)}
\]
forbidden second-edge extensions by Section 6.

Therefore a fixed bounded-degree condition
\[
F(X_1,D,Q)=0
\]
is compatible with the exact local-conflict format used by the
A05/B03 theta extraction:
\[
\boxed{
s_F=M^{o(1)}.
}
\tag{19}
\]

The reverse-orientation proof is identical.

---

## 9. A pre-supplied polynomial menu

Let
\[
\mathscr F=\{F_1,\ldots,F_S\}
\]
have:

- every \(F_j\ne0\);
- degree at most fixed \(d\);
- size
  \[
  S\le n^{\gamma-\varepsilon}.
  \]

Across the whole menu:

- at most \(dS\) middle graph vertices are fully exceptional;
- at a surviving middle vertex, at most \(O(dS)\) first-companion values
  define whole-curve exceptions;
- every remaining first edge has at most
  \[
  O(dS)M^{o(1)}
  \]
  forbidden extensions.

Since
\[
S=o(n^\gamma),
\]
the standard degree pruning / theta construction retains the original
extension exponent.

Thus:
\[
\boxed{
\text{a pre-supplied subcritical menu of length-two code hypersurfaces can
be avoided at no fixed-power loss.}
}
\tag{20}
\]

This is the exact \(k=2\) counterpart of C06's anchor-augmented theorem.

---

## 10. Apply to the joint rank-drop polynomial

The polynomial
\[
\Delta_{\rm joint}(X_1,D,Q)
\]
is:

- nonzero, by the clean F47 rank witness;
- bounded-degree, because it is the cleared norm of the Jacobian over the
  fixed 18-sheet decoder field;
- fixed by the cubic and the signed two-edge level pattern before any theta
  or return colour is observed.

Therefore (20) applies with
\[
S=1.
\]

Hence the shortest common-boundary theta may be extracted so that every
retained two-edge arm satisfies
\[
\boxed{
\Delta_{\rm joint}\ne0,
}
\tag{21}
\]
while preserving its polynomial arm exponent and all existing
root-private/rainbow conditions.

On that legally extracted theta,
\[
(V_1,\Theta_{\rm B09},V_2)
\]
is a two-sided locally \(M^{o(1)}\)-bounded deterministic path colour.

This makes the generic finite-map theorem fully proof-order safe.

---

## 11. Scope

This theorem avoids one **fixed** rank-drop condition.  It does not allow an
adaptive list of all \(V_2\)-levels observed after extraction.

So it does not create a new Fourier coordinate or solve aggregation over
the structural \(m=5\) return colour.

What it removes is the last ambiguity about whether the generic shortest
path state can actually be placed on a large physical theta.

It can.

The live obstruction is now only weighted synthesis across the surviving
\(V_2\) colours / return states, not concentration on
\(\Delta_{\rm joint}=0\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
