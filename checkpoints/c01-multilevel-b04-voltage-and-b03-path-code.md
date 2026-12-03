# C01 checkpoint 18 — B04 all-unity voltage extends exactly to multi-level physical paths

**Status: PROVED exact repair of the fixed-level role-switch obstruction. Scalar eighth remains OPEN.**

Checkpoint 17 disproved the naive claim that a same-\((p,t)\) Cartesian
wedge automatically role-switches to a short physical path whose new edges
still share one exact level.

That failure does **not** destroy the B04 all-unity path invariant.

The exact cubic switch correspondence on one physical edge only uses that
edge's own nonzero integer level. Therefore an oriented path whose edges
have arbitrary nonzero exact levels
\[
t_1,\ldots,t_m
\]
has the exact first all-unity Laurent coefficient
\[
\boxed{
\mathcal V_{\rm ml}(\mathcal P)
=
\sum_{i=1}^m
\varepsilon_i\,t_i\,\frac{r_i}{h_i}.
}
\tag{1}
\]

For a common-boundary return, the all-unity branch can be an identity only
if the corresponding weighted voltage difference vanishes.

Moreover, after the first \(m-1\) physical edges, the closing graph pair
and the **closing exact level** \(t_m\) are fixed, one prescribed
multi-level voltage leaves at most two physical closing companion pairs.

Thus the correct C04/C01 repair is:

\[
\boxed{
\text{retain the role-switched exact levels as edge labels;}
\quad
\text{do not force them to coincide.}
}
\]

---

## 1. One exact edge at an arbitrary nonzero level

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For one native B04 edge
\[
e=(D,C,A,B)
\]
put
\[
r=C-D,\qquad
j=A-B,\qquad
h=j-r,
\]
and assume the generic chart
\[
rjh\ne0.
\]

Let this particular edge have exact scalar level
\[
\boxed{
t_e=P(A)-P(B)-P(C)+P(D)\ne0.
}
\tag{2}
\]

B04 checkpoint 09 derives the exact characteristic-zero cubic
correspondence
\[
A_2\Delta^3+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta
=27a^2 t_e,
\tag{3}
\]
where
\[
\alpha=\frac jr,\qquad
W=3aD+b,\qquad
W'=3aC+b.
\]

The extra leading branch
\[
\mu=1
\]
exists over the exact integers/rationals for every \(t_e\ne0\); the
assumption \(p\mid t_e\) is only needed when one further reduces (3)
modulo \(p\) and divides by the graph gap to recover the zero-level modular
switch conic.

On the all-unity branch,
\[
\boxed{
W'
=
W+
\frac{9a^2 t_e}{\alpha-1}\,W^{-2}
+
O(W^{-4}).
}
\tag{4}
\]

Since
\[
\frac1{\alpha-1}
=
\frac r h,
\]
the first coefficient is
\[
\boxed{
c(e)=9a^2 t_e\,\frac r h.
}
\tag{5}
\]

Traversing the same physical edge backwards uses the inverse branch and
changes the sign of \(c(e)\).

---

## 2. Composition with different edge levels

Let
\[
\mathcal P=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m})
\]
be any fixed-length physical path for which the native/inverse
correspondences compose in the usual B04 orientation convention.

The \(i\)-th all-unity branch has the form
\[
F_i(W)
=
W+
c_iW^{-2}
+
O(W^{-3}),
\qquad
c_i
=
9a^2\varepsilon_i t_i\frac{r_i}{h_i}.
\tag{6}
\]

For two such near-identity germs,
\[
\begin{aligned}
F_2(F_1(W))
&=
F_1(W)
+
c_2F_1(W)^{-2}
+
O(W^{-3})\\
&=
W+(c_1+c_2)W^{-2}+O(W^{-3}).
\end{aligned}
\]
Induction gives
\[
\boxed{
F_{\mathcal P}(W)
=
W+
9a^2
\left(
\sum_{i=1}^m
\varepsilon_i t_i\frac{r_i}{h_i}
\right)
W^{-2}
+
O(W^{-3}).
}
\tag{7}
\]

This proves (1).

When all
\[
t_i=t,
\]
equation (7) reduces exactly to B04 checkpoint 10:
\[
9a^2t
\sum_i\varepsilon_i\frac{r_i}{h_i}.
\]

So the fixed-level voltage is simply the common-level specialization of
the multi-level invariant.

---

## 3. Common-boundary paths

Let \(\mathcal P,\mathcal Q\) be two physical paths with the same graph
source and target, but allow their exact edge-level vectors to differ.

The closed return
\[
\mathcal C
=
\mathcal P\cdot\mathcal Q^{-1}
\]
has all-unity coefficient
\[
9a^2
\left[
\mathcal V_{\rm ml}(\mathcal P)
-
\mathcal V_{\rm ml}(\mathcal Q)
\right].
\]

Therefore
\[
\boxed{
\mathcal V_{\rm ml}(\mathcal P)
\ne
\mathcal V_{\rm ml}(\mathcal Q)
\Longrightarrow
\text{the all-unity return branch is nonidentity.}
}
\tag{8}
\]

No common exact level is required.

---

## 4. Bounded closing multiplicity with the exact level retained

Fix the first \(m-1\) oriented physical edges of a path and fix the graph
endpoints
\[
D_m,C_m
\]
of the closing edge. Hence
\[
r_m=C_m-D_m\ne0
\]
is fixed.

Also fix the closing exact scalar level
\[
t_m\ne0.
\]

Let
\[
S
=
\sum_{i<m}
\varepsilon_i t_i\frac{r_i}{h_i}.
\]
Prescribe a target multi-level path voltage
\[
V_*.
\]
The closing equation is
\[
S+\varepsilon_m t_m\frac{r_m}{h_m}=V_*.
\tag{9}
\]

If
\[
V_*-S=0,
\]
there is no solution on the generic chart because
\[
t_mr_m/h_m\ne0.
\]

Otherwise
\[
\boxed{
h_m
=
\frac{\varepsilon_m t_m r_m}{V_*-S}.
}
\tag{10}
\]

Thus the ordinary defect \(h_m\) is uniquely determined.

Put
\[
j_m=r_m+h_m.
\]
The exact level equation
\[
P(A_m)-P(B_m)
=
t_m+P(C_m)-P(D_m)
\tag{11}
\]
with
\[
A_m=B_m+j_m
\]
is a genuine quadratic in \(B_m\), because
\[
j_m\ne0
\]
on a clean edge.

Therefore
\[
\boxed{
\#\{
\text{closing physical companion pairs at fixed }
(t_m,V_*)
\}
\le2.
}
\tag{12}
\]

This is the exact multi-level analogue of B04 checkpoint 10's fixed-level
closing theorem.

---

## 5. Direct repair of checkpoint 17

For a C04 Cartesian wedge
\[
r_1-r_0-r_2
\]
in one original same-\((p,t)\) cell, a B09/A01 role choice can glue the
two atom edges through a shared physical graph root.

Checkpoint 17 shows that the two role-switched exact levels
\[
\tau_1,\tau_2
\]
need not agree and may even have disjoint finite role menus.

The correct two-edge all-unity invariant is nevertheless
\[
\boxed{
\tau_1\frac{r_1^\times}{h_1^\times}
+
\varepsilon
\tau_2\frac{r_2^\times}{h_2^\times},
}
\tag{13}
\]
with the sign \(\varepsilon\) fixed by the traversal orientation.

So the direct physical-root gluing can be kept, provided the exact
switched-level vector
\[
(\tau_1,\tau_2)
\]
is retained as part of the path data.

No exact-level collision theorem is needed merely to define the B04
all-unity obstruction.

---

## 6. B03 path decoding also admits a multi-level formulation

B03 checkpoint 04 states its decoder for
\[
t_i\in\{t,-t\},
\]
but its proof uses only that the **individual exact values \(t_i\) are
fixed** and nonzero.

Indeed, after the exact turn vector
\[
D_i=P(d_i)-P(c_{i+1})
\]
recovers the companion pairs, the middle graph-edge score is simply
\[
P(X_{i-1})-P(X_i)
=
t_i+P(c_i)-P(d_i).
\]

Nothing in this step requires
\[
|t_i|=|t_j|.
\]

Therefore the same proof gives, for every fixed length \(k\ge3\),
\[
\boxed{
\#\{
\text{clean physical paths with fixed }
(t_1,\ldots,t_k)
\text{ and fixed exact turn vector}
\}
\le M^{o(1)}.
}
\tag{14}
\]

This is a proof-extension of the existing decoder, not a new arithmetic
input.

It means the role-switched exact-level vector can be retained all the way
through the B03 path code without creating an uncontrolled physical
fibre.

---

## 7. What is still missing

Equation (14) does **not** say that summing over many level vectors
\[
(t_1,\ldots,t_k)
\]
is free.

The exact switched levels are again edge labels.  If they are made into
orthogonal endpoint coordinates, an incidence-copy factor appears exactly
as in the earlier exact-\(t\)/\(K\) audits.

Likewise, many distinct exact turn vectors can still share one multi-level
voltage.

So checkpoint 18 repairs the geometry but does not yet close the
aggregation.

The remaining problem is now:

> transport the C04 row-normalized cross-code wedge mass to fixed-length
> root-private role paths while retaining their exact switched-level
> vector, and then prove that the joint label
> \[
> \bigl(
> (t_i)_i,\,
> (D_i)_i,\,
> \mathcal V_{\rm ml}
> \bigr)
> \]
> has a power-saving aggregate norm, not merely a bounded physical fibre.

This is the correct multi-level replacement for the disproved
same-level gluing target.

---

## 8. Highest-value successor

The next algebraic check should be performed already at length two/three:

1. write each role-switched exact level \(\tau_i\) explicitly as a
   signed difference of the original chord scores;
2. express
   \[
   \tau_i r_i^\times/h_i^\times
   \]
   in the original three-record Cartesian-wedge variables;
3. test whether the two-edge/three-edge multi-level voltage is
   - a graph coboundary (bad),
   - a function of one existing C02 exact code (then paid),
   - or a genuinely new rational invariant with bounded fibres.

That computation decides whether the repaired direct path route is
actually stronger than the existing A05 fixed-level theta route.

No global STATUS.md or HANDOFF.md edit is made.
