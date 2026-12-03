# C02 checkpoint 21 — B04 all-unity voltage extends exactly to multi-level physical paths

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED extension needed after the Cartesian role-switch no-go. Scalar eighth remains open.

B04 checkpoint 10 states its all-unity path voltage for a graph whose edges
share one exact nonzero level \(t\):
\[
\mathcal V(\mathcal P)=\sum_e\varepsilon_e\frac{r_e}{h_e}.
\]
The common \(t\) is only used to factor the first exact-lift coefficient.

The local switch expansion is edgewise.  Therefore the same proof works when
the physical path edges carry **different nonzero exact levels**
\[
t_e.
\]

The correct invariant is
\[
\boxed{
\mathcal V_{\rm multi}(\mathcal P)
=
\sum_{e\in\mathcal P}
\varepsilon_e\,t_e\,\frac{r_e}{h_e}.
}
\]

Its vanishing still fixes a closing defect uniquely once the closing graph
pair and closing exact level are fixed, and the closing companion pair has
absolute multiplicity at most two.

This permits B04's all-unity branch to be used on genuine cross-record B09
transitions without falsely treating the original first prime as a divisor
of their crossed levels.

## 1. Local expansion is edgewise

Let
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0.
\]
For one native physical edge
\[
e=(D,C,A,B)
\]
at its own exact nonzero level
\[
P(A)-P(B)-P(C)+P(D)=t_e\ne0,
\]
put
\[
r_e=C-D,\qquad
j_e=A-B,\qquad
h_e=j_e-r_e.
\]
On B04's generic chart
\[
r_ej_eh_e\ne0.
\]

Checkpoint 10's all-unity branch gives the exact asymptotic form
\[
\boxed{
F_e(W)
=
W+
\frac{\delta_e}{W^2}
+
O(W^{-3}),
\qquad
\delta_e
=
9a^2 t_e\frac{r_e}{h_e}.
}
\tag{1}
\]

Traversing the edge backwards applies the inverse branch, so
\[
F_e^{-1}(W)
=
W-
\frac{\delta_e}{W^2}
+
O(W^{-3}).
\tag{2}
\]

Nothing in (1)--(2) requires a second edge to have the same \(t_e\).

## 2. Near-identity coefficients add under composition

Let
\[
F_i(W)
=
W+\frac{\eta_i}{W^2}+O(W^{-3})
\]
for finitely many fixed maps.  Since
\[
F_i(W)^{-2}=W^{-2}+O(W^{-5}),
\]
composition gives
\[
F_2(F_1(W))
=
W+\frac{\eta_1+\eta_2}{W^2}+O(W^{-3}).
\]
Inductively,
\[
\boxed{
F_m\circ\cdots\circ F_1(W)
=
W+
\frac{\sum_i\eta_i}{W^2}
+
O(W^{-3}).
}
\tag{3}
\]

For an oriented physical path
\[
\mathcal P=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m}),
\qquad
\varepsilon_i\in\{\pm1\},
\]
insert
\[
\eta_i
=
9a^2\varepsilon_i t_i\frac{r_i}{h_i}.
\]
Then
\[
\boxed{
W_{\rm out}
=
W_{\rm in}
+
\frac{
9a^2\,\mathcal V_{\rm multi}(\mathcal P)
}{
W_{\rm in}^2
}
+
O(W_{\rm in}^{-3}),
}
\tag{4}
\]
where
\[
\boxed{
\mathcal V_{\rm multi}(\mathcal P)
=
\sum_{i=1}^m
\varepsilon_i t_i\frac{r_i}{h_i}.
}
\tag{5}
\]

For a constant level \(t_i=t\), this is exactly
\[
t\,\mathcal V(\mathcal P)
\]
from B04 checkpoint 10.

## 3. Common-boundary and closed-cycle form

If two oriented physical paths \(\mathcal P,\mathcal Q\) have the same
graph endpoints, the closed traversal
\[
\mathcal C=\mathcal P\cdot\mathcal Q^{-1}
\]
has
\[
\boxed{
\mathcal V_{\rm multi}(\mathcal C)
=
\mathcal V_{\rm multi}(\mathcal P)
-
\mathcal V_{\rm multi}(\mathcal Q).
}
\tag{6}
\]

Thus the all-unity return branch can be the identity only if the two paths
have equal **level-weighted** rational voltage.

No statement that
\[
\sum\varepsilon_i r_i=0
\]
eliminates (5): the coefficients \(t_i/h_i\) vary with the edge.

## 4. Zero voltage fixes the closing defect

Fix the first \(m-1\) oriented edges of a closed physical cycle.  Let the
closing graph pair be fixed, so
\[
r_m=C_m-D_m\ne0
\]
is fixed.  Also fix its actual crossed/native exact level
\[
t_m\ne0.
\]

Put
\[
S
=
\sum_{i<m}
\varepsilon_i t_i\frac{r_i}{h_i}.
\]
The vanishing condition is
\[
S+
\varepsilon_m t_m\frac{r_m}{h_m}
=
0.
\tag{7}
\]

If
\[
S=0,
\]
(7) is impossible because
\[
t_mr_mh_m\ne0.
\]

If
\[
S\ne0,
\]
then
\[
\boxed{
h_m
=
-\frac{\varepsilon_m t_m r_m}{S}.
}
\tag{8}
\]

So the closing ordinary defect is uniquely prescribed as a rational number.
If it is not an attained nonzero integer, there is no physical closing
record.

## 5. Closing physical multiplicity remains at most two

When (8) is integral, the closing companion gap is fixed:
\[
j_m=r_m+h_m\ne0.
\]
Its exact level gives
\[
P(A_m)-P(B_m)
=
t_m+P(C_m)-P(D_m)
=:L_m.
\tag{9}
\]

Writing
\[
A_m=B_m+j_m,
\]
the equation
\[
P(B_m+j_m)-P(B_m)=L_m
\]
is a genuine quadratic in \(B_m\) because \(P\) is cubic and
\[
j_m\ne0.
\]
Hence
\[
\boxed{
\#\{\text{physical closing records on the multi-level all-unity
zero-voltage branch}\}
\le2.
}
\tag{10}
\]

Thus B04 checkpoint 10's bounded-closing theorem survives unchanged.

## 6. Interface with genuine B09 crossed transitions

For an original endpoint-disjoint covariance atom, B09's crossed transition
has level
\[
t_+
=
P(x)-P(y)-P(u)+P(v),
\]
and on the generic cross-row branch
\[
t_+\not\equiv0\pmod p.
\]
Checkpoint 20 correctly forbids calling the original \(p\) an A01 first
prime of this crossed edge.

Checkpoint 21 shows that this does **not** prevent use of B04's all-unity
monodromy:

- keep \(t_+\) as the actual exact integer level of that physical crossed
  edge;
- keep the original \(p\) only as the B09 phase modulus / provenance label;
- on a path of several crossed edges, use (5) with their individual exact
  levels.

So the correct crossed-path invariant is
\[
\boxed{
\sum_e\varepsilon_e
t_e\frac{r_e}{h_e},
}
\tag{11}
\]
not the fixed-level
\[
t\sum_e\varepsilon_e r_e/h_e.
\]

## 7. Scope

Checkpoint 21 only extends the **all-unity** B04 branch.

It does not automatically extend:
- B04's six nontrivial multiplier-resonance tracker polynomials;
- fixed-\(t\) B03 path-fibre statements;
- A01 first-prime divisor colors on the crossed levels.

Those must keep their original hypotheses.

The result is nevertheless sufficient to restore a genuine non-coboundary
multi-edge invariant on any physical multi-level path created from the C04
Cartesian carrier.

## 8. Successor

Construct a bounded-choice cross-record role map for a C04 Cartesian wedge
\[
s-r-u
\]
using **two different center chords sharing exactly one center root**.
On the outer-disjoint sector this produces two crossed four-root transitions
whose supports meet in exactly that graph root.

Then:
1. keep their actual levels \(t_1,t_2\);
2. preserve the original Cartesian product row weight;
3. use (5) as the length-two B04 all-unity path coordinate;
4. classify the sectors where no choice avoids zero level, \(h=0\), or an
   extra shared root.

The last sectors, not level variation, are now the precise role-switch
obstruction.

No scalar-eighth closure is claimed.
