# C01 checkpoint 21 — exact outer-score / \((\Sigma,\Tau)\) quartic fibre

**Status: PROVED exact 16-fibre theorem and dual fourth-scale triple-shift bound. Scalar eighth remains OPEN.**

The latest integrator reduction keeps the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
and the natural coordinates
\[
\Sigma=x+y+z+w,\qquad
h=x-y-z+w,
\]
\[
\Tau=x^2+y^2+z^2+w^2,\qquad
k=x^2-y^2-z^2+w^2.
\]

For one signed record
\[
q=(x,y,z,w)
\]
of exact nonzero scalar level
\[
D=P_\kappa(x)-P_\kappa(y)-P_\kappa(z)+P_\kappa(w),
\]
let
\[
C_+(q)
=
P_\kappa(x)+P_\kappa(w)
\tag{1}
\]
be the exact positive same-sign outer pair score.

Then:

\[
\boxed{
(D,\Sigma,\Tau,C_+)\text{ fixed}
\Longrightarrow
\#\{q\}\le16.
}
\tag{2}
\]

Equivalently, for a fixed base record \(q_0\), fixing the exact three shifts
\[
\boxed{
\tau=\Delta C_+,\qquad
u=\Delta\Sigma,\qquad
z=\Delta\Tau
}
\tag{3}
\]
leaves at most \(16\) target physical records on the same scalar level.

Thus the exact triple shift
\[
(\tau,u,z)
\]
has the same global fourth-scale count as the integrator's complementary
triple
\[
(u,z,y),\qquad y=\Delta k.
\]

---

## 1. Natural-coordinate level identity

The exact scalar level is
\[
\boxed{
8D
=
-h^3
-3h\Sigma^2
+6h\Tau
+6k\Sigma
+8\kappa h.
}
\tag{4}
\]

The positive pair
\[
U=(x,w)
\]
has sum and square-sum
\[
S_+=x+w=\frac{\Sigma+h}{2},
\tag{5}
\]
\[
Q_+=x^2+w^2=\frac{\Tau+k}{2}.
\tag{6}
\]

For the depressed cubic,
\[
P_\kappa(x)+P_\kappa(w)
=
S_+\frac{2\kappa+3Q_+-S_+^2}{2}.
\tag{7}
\]

So
\[
\boxed{
C_+
=
\frac{\Sigma+h}{4}
\left(
2\kappa+\frac32(\Tau+k)
-\frac{(\Sigma+h)^2}{4}
\right).
}
\tag{8}
\]

Both (4) and (8) are exact integer/rational identities.

---

## 2. Eliminate \(k\): a monic quartic in \(h\)

Eliminate \(k\) between (4) and (8).

A direct simplification gives
\[
\boxed{
\begin{aligned}
0
={}&
h^4
-(6\Tau+8\kappa)h^2
+8Dh\\
&-\Sigma^4
+6\Sigma^2\Tau
+8\kappa\Sigma^2
+8D\Sigma
-16C_+\Sigma.
\end{aligned}
}
\tag{9}
\]

The leading coefficient in \(h\) is exactly \(1\).

Therefore
\[
\boxed{\#\{h\}\le4.}
\tag{10}
\]

This conclusion is uniform, including the slice \(\Sigma=0\).

---

## 3. Recover \(k\)

### Case \(\Sigma\ne0\)

Equation (4) is linear in \(k\), so
\[
\boxed{
k
=
\frac{
8D+h^3+3h\Sigma^2-6h\Tau-8\kappa h
}{6\Sigma}.
}
\tag{11}
\]

Thus each quartic root \(h\) gives at most one \(k\).

### Case \(\Sigma=0\)

Equation (4) becomes
\[
8D=-h^3+6h\Tau+8\kappa h.
\tag{12}
\]

Since \(D\ne0\),
\[
h\ne0.
\tag{13}
\]

Now (8) is linear in \(k\) with coefficient
\[
\frac{3h}{8}\ne0.
\]
Hence \(C_+\) determines \(k\) uniquely.

Therefore in every case,
\[
\boxed{
(D,\Sigma,\Tau,C_+)
\Longrightarrow
\#\{(h,k)\}\le4.
}
\tag{14}
\]

---

## 4. Natural-coordinate physical fibre

The integrator's natural-coordinate theorem gives
\[
\boxed{
\#\{
(x,y,z,w):
(\Sigma,h,\Tau,k)\text{ fixed}
\}
\le4.
}
\tag{15}
\]

Combining (14) and (15),
\[
\boxed{
\#\{
q:
D(q)=D,\ 
\Sigma(q)=\Sigma,\ 
\Tau(q)=\Tau,\ 
C_+(q)=C_+
\}
\le16.
}
\tag{16}
\]

No first-prime, row, endpoint-disjoint, genericity, or interval-lift
assumption is needed.  Any of those restrictions only thin the fibre.

---

## 5. Dual exact triple-shift theorem

Fix one base record \(q_0\) on scalar level \(D\).

Fix exact integers
\[
\tau,u,z.
\]
A target record \(q_1\) with
\[
C_+(q_1)-C_+(q_0)=\tau,
\]
\[
\Sigma(q_1)-\Sigma(q_0)=u,
\]
\[
\Tau(q_1)-\Tau(q_0)=z
\]
has the fixed target data
\[
D,
\quad
\Sigma_1=\Sigma_0+u,
\quad
\Tau_1=\Tau_0+z,
\quad
C_{+,1}=C_{+,0}+\tau.
\]

By (16),
\[
\boxed{
\#\{q_1\}\le16.
}
\tag{17}
\]

There are at most \(n^4\) ordered base records.  Therefore
\[
\boxed{
N(\tau,u,z)
:=
\#\left\{
(q_0,q_1):
\begin{array}{l}
D(q_0)=D(q_1),\\
\Delta C_+=\tau,\ 
\Delta\Sigma=u,\ 
\Delta\Tau=z
\end{array}
\right\}
\le16n^4.
}
\tag{18}
\]

Thus every exact
\[
(\tau,u,z)
\]
triple is globally fourth-scale.

Any menu
\[
\mathcal M\subset\mathbf Z^3
\]
of such triples satisfies
\[
\boxed{
\sum_{(\tau,u,z)\in\mathcal M}
N(\tau,u,z)
\le16|\mathcal M|\,n^4.
}
\tag{19}
\]

In particular a menu of size
\[
n^{1-o(1)}
\]
or smaller is already at scalar fifth scale.

---

## 6. Duality with the integrator's \((u,z,y)\) theorem

The latest integrator checkpoint proves
\[
\boxed{
N(u,z,y)\le12n^4,
\qquad
y=\Delta k.
}
\tag{20}
\]

Checkpoint 21 gives the complementary theorem
\[
\boxed{
N(\tau,u,z)\le16n^4.
}
\tag{21}
\]

So after the common exact shifts
\[
(u,z)
\]
are retained, neither

- exact outer-score shift \(\tau\), nor
- exact square coordinate \(y=\Delta k\)

can concentrate on a small menu in a scalar-fifth counterexample.

A surviving \(\beta=0\) obstruction must be simultaneously broad in the
two competing exact coordinates.

This is stronger than saying only that “many exact \(\tau\)'s aggregate”:
the aggregation has to coexist with broad exact \(y\)-support on the same
natural-coordinate difference geometry.

---

## 7. Relation to the affine-center square residue

The integrator identity is
\[
W_\square
=
\frac94(y^2-z^2),
\tag{22}
\]
and
\[
\Theta
=
\tau+\frac{3(y^2-z^2)}{8u}
\qquad(u\ne0).
\tag{23}
\]

Equation (21) says that fixing
\[
(\tau,u,z)
\]
already leaves only \(O(1)\) physical targets per base record.

Equation (20) says the same after fixing
\[
(y,u,z).
\]

Therefore the only way the assigned-prime residue
\[
y^2-z^2\pmod p
\]
can carry a fixed-power \(\beta=0\) excess is by a genuinely two-dimensional
spread in
\[
(\tau,y)
\]
over the common \((u,z)\) coordinates.

No one-coordinate positive fibre theorem remains to be found.

---

## 8. Highest-value successor

The next object should be the exact bipartite shift graph at fixed
\[
(u,z):
\]
left vertices \(\tau\), right vertices \(y\), with one edge for each
physical same-level record pair.

Per base record, both coordinate fibres are now constant-degree:
\[
\deg_\tau\le16,\qquad
\deg_y\le12.
\]

The live question is an aggregate operator/codegree bound after summing
over base records with the genuine row-normalized weights.

A high common-neighbour count in the \((\tau,y)\) graph would force two
record pairs sharing both
\[
(u,z)
\]
but exchanging their exact outer-score and \(k\)-shifts.  That is the
natural place to use:

- C04's two-label \(K_{2,5}\) rigidity;
- A02's hybrid exact-shift energy;
- or the signed factor
  \[
  \chi_p(y^2-z^2)
  =
  \chi_p(y-z)\chi_p(y+z).
  \]

No global STATUS.md or HANDOFF.md edit is made.
