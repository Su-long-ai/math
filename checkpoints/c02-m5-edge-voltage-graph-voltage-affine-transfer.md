# C02 checkpoint — on one crossed edge, the m=5 second voltage is an exact affine reparametrization of literal graph voltage once the first voltage is fixed

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact one-edge bridge. This does not by itself identify the three-edge path return with total graph voltage, because the affine coefficient varies with the edge's first-voltage value. Scalar eighth remains OPEN.

C04 checkpoint 54 proves that, at fixed source and target gap, both

- the normalized second additive B04 edge voltage \(E_2\), and
- the literal graph voltage \(W_{\rm gr}\)

are affine and reflection-odd in the target midpoint.

The relation is actually exact and stronger than a parity comparison.

Fix one clean oriented source chord
\[
c=(x,y),
\qquad
j=x-y\ne0,
\]
one clean target chord
\[
d=(z,w),
\qquad
q=z-w\ne0,
\]
and the exact nonzero crossed level
\[
t=G(c)-G(d)\ne0.
\]

Put
\[
h=j-q\ne0.
\]

The first additive B04 edge voltage is
\[
\boxed{
\zeta=t\,\frac qh.
}
\tag{1}
\]

Then, on the clean chart,
\[
\boxed{
E_2
=
-\frac{2jq}{t h^2}\,W_{\rm gr}
-\frac{jq}{h^2}.
}
\tag{2}
\]

Eliminating \(j,q,h\) by (1) gives the more useful universal form
\[
\boxed{
E_2
=
-\frac{\zeta(t+\zeta)}{t^2}
\left(
1+\frac{2W_{\rm gr}}{t}
\right).
}
\tag{3}
\]

Hence for fixed
\[
(t,\zeta),
\]
the labels \(E_2\) and \(W_{\rm gr}\) are affine-equivalent with a nonzero
slope on the live chart:
\[
\boxed{
(t,\zeta,E_2)
\longleftrightarrow
(t,\zeta,W_{\rm gr}).
}
\tag{4}
\]

Notably, the source gap \(j\) cancels completely from (3).

So the m=5 reflection bit and the literal graph-voltage bit are not merely
correlated: at the one-edge level, after retaining the already-existing
first voltage, they are the same one-dimensional physical coordinate up to
an exact affine change of variables.

---

## 1. Midpoint-gap formulas

Write
\[
z=m+\frac q2,
\qquad
w=m-\frac q2.
\]

Let
\[
S_0=x+y.
\]

C01/C04 give the normalized second edge voltage
\[
\boxed{
E_2
=
\frac{jq(S_0-2m)}{h^3}.
}
\tag{5}
\]

The literal graph voltage is
\[
\boxed{
W_{\rm gr}
=
\frac{(z-x)t}{h}.
}
\tag{6}
\]

Since
\[
x=\frac{S_0+j}{2},
\]
\[
z-x
=
m+\frac q2-\frac{S_0+j}{2}
=
-\frac{S_0-2m+h}{2}.
\]

Therefore
\[
\boxed{
W_{\rm gr}
=
-\frac t2
-\frac{t}{2h}(S_0-2m).
}
\tag{7}
\]

Solving (7),
\[
\boxed{
S_0-2m
=
-\frac{2h}{t}W_{\rm gr}-h.
}
\tag{8}
\]

Insert (8) into (5):
\[
\begin{aligned}
E_2
&=
\frac{jq}{h^3}
\left(
-\frac{2h}{t}W_{\rm gr}-h
\right)\\
&=
-\frac{2jq}{t h^2}W_{\rm gr}
-\frac{jq}{h^2},
\end{aligned}
\]
which is (2).

---

## 2. Eliminate the source gap using the first voltage

From (1),
\[
\zeta h=tq.
\]

Since
\[
h=j-q,
\]
\[
\zeta(j-q)=tq,
\]
so
\[
\boxed{
q=\frac{\zeta j}{t+\zeta},
\qquad
h=\frac{tj}{t+\zeta}.
}
\tag{9}
\]

The live chart has
\[
t+\zeta\ne0;
\]
otherwise \(j=0\).

Now
\[
\frac{jq}{h^2}
=
\frac{\zeta(t+\zeta)}{t^2}.
\tag{10}
\]

Substituting (10) into (2) gives (3).

The affine slope is
\[
-\frac{2\zeta(t+\zeta)}{t^3}.
\]
On the clean nonzero-gap/nonzero-level chart,
\[
\zeta\ne0,
\qquad
t+\zeta\ne0,
\]
so this slope is nonzero.

This proves the bijective affine transfer (4).

---

## 3. Exact reflection audit

For a reflected target pair
\[
m\leftrightarrow -m
\]
at fixed \(q\), both \(t\) and \(\zeta\) are unchanged.

Equation (3) therefore gives
\[
\boxed{
E_2(m)-E_2(-m)
=
-\frac{2\zeta(t+\zeta)}{t^3}
\left(
W_{\rm gr}(m)-W_{\rm gr}(-m)
\right).
}
\tag{11}
\]

Using
\[
W_{\rm gr}(m)-W_{\rm gr}(-m)
=
\frac{2mt}{h},
\]
equation (11) reduces exactly to
\[
E_2(m)-E_2(-m)
=
-\frac{4mjq}{h^3},
\]
the C04 checkpoint-54 formula.

So the previous parity theorem is a direct corollary of the stronger affine
identity.

---

## 4. Consequence for the p=47 reflection fixture

C01's clean fixture has fixed
\[
t=36,\qquad \zeta=45
\]
for both reflected targets.

Therefore the map (3) is one fixed affine map on the two target sheets.

C04 computes
\[
W_{\rm gr}(d_+)=26,
\qquad
W_{\rm gr}(d_-)=19.
\]

Equation (3) necessarily sends these to the two distinct second-voltage
values
\[
E_2(d_+)=46,
\qquad
E_2(d_-)=28
\]
under the checkpoint's normalization.

Thus the fixture is not an obstruction to graph-voltage transfer; it is an
example of the exact transfer.

It is only an obstruction to using the smaller
\[
(t,\zeta,\nu)
\]
state which omits \(W_{\rm gr}\).

---

## 5. Why this does not yet solve the m=5 path branch

For one physical path
\[
\mathcal P=(e_1,\ldots,e_k),
\]
the normalized second return coordinate is additive:
\[
E(\mathcal P)
=
\sum_i \varepsilon_i E_2(e_i).
\]

Equation (3) gives, edgewise,
\[
E_2(e_i)
=
-a_i
-
\frac{2a_i}{t_i}W_{\rm gr}(e_i),
\qquad
a_i
=
\frac{\zeta_i(t_i+\zeta_i)}{t_i^2}.
\tag{12}
\]

The literal graph-voltage path coordinate is instead the unweighted signed
sum
\[
H_{\rm gr}(\mathcal P)
=
\sum_i\varepsilon_iW_{\rm gr}(e_i).
\tag{13}
\]

Although every hard-theta edge has an exact level from a fixed finite
signed pattern, the individual first-voltage values
\[
\zeta_i
\]
are not fixed by knowing only the total first path voltage
\[
C(\mathcal P)=\sum_i\varepsilon_i\zeta_i.
\]

Hence the coefficients \(a_i\) in (12) can vary from edge to edge.

Therefore the invalid inference is
\[
C(\mathcal P)\text{ fixed}
+
E(\mathcal P)\text{ broad}
\Longrightarrow
H_{\rm gr}(\mathcal P)\text{ broad}
\]
without another edgewise constraint.

The one-edge bridge (3) removes the local reflection/fibre problem, but the
remaining m=5 issue is genuinely **path-level weighted aggregation**.

---

## 6. Updated m=5 interface

The useful exact statement is now:

\[
\boxed{
\text{on every edge, }
(t,\zeta)
+
E_2
\text{ is equivalent to }
(t,\zeta)
+
W_{\rm gr}.
}
\tag{14}
\]

Thus any path argument which already fixes the individual edge
first-voltage vector
\[
(\zeta_1,\ldots,\zeta_k)
\]
may replace the m=5 second-voltage vector by the literal graph-voltage
vector at no multiplicity cost.

In particular, after such a refinement, no additional reflection sheet or
determinant ambiguity remains before invoking C04's legally placed
graph-voltage machinery.

What remains is to determine whether the current hard-theta/B03 full path
state fixes this individual \(\zeta\)-vector at subpower cost, or whether
dispersion in that vector is itself the next exploitable physical colour.

No new Fourier projector is introduced here.

No global STATUS/HANDOFF edit is made.
