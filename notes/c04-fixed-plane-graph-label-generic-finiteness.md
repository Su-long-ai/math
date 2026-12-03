# C04 checkpoint 52 — fixed alternate plane makes the actual graph-label map generically finite

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED generic fixed-plane quasi-finiteness with a bounded exceptional label menu. This repairs the direction suggested by corrected checkpoint 50 but does not yet prove a uniform matching-cover theorem on the exceptional fibres. Scalar eighth remains OPEN.

The newest mainline source consists of two independent same-carry private record
fans in two distinct alternate pair-score planes. Corrected checkpoint 50
observes that checkpoint 48 cannot simply be imported: its subpower degree is
typed on a fixed-center covariance-edge graph.

This checkpoint proves the first genuinely independent-fan replacement
statement.

Fix:

- one clean source record \(q\);
- one target alternate score plane \(D\);
- the common first prime \(p>3\).

On the target record surface in plane \(D\), the **actual signed graph-voltage
label**
\[
(H_{\rm gr},Q_{\rm act})
\]
is a generically finite rational map on **every irreducible component**.

Here \(Q_{\rm act}\) includes the true reversal row gauge \(-h/g\), not the
ungauged product from a fixed row block.

Consequently, for every fixed source record and target plane:

1. every nonexceptional label value has \(O_P(1)\) residue target records;
2. only \(O_P(1)\) label values can have a positive-dimensional target fibre;
3. those exceptional fibres are bounded-degree algebraic curves.

A crude Bézout bound for a zero-dimensional clean fibre is \(585\).

Thus the independent private-fan problem is no longer an unrestricted
one-parameter loss. It is reduced to a **bounded exceptional half-label
menu per source/plane**.

---

## 1. Source and target record coordinates

Use the depressed cubic
\[
P(X)=X^3+\kappa X.
\]

Write the fixed source record as
\[
q=(x,y,z,w).
\]
Its two original-row chords are
\[
c_1=(x,y),\qquad c_2=(z,w).
\]
Because this is a first-prime same-row record,
\[
g
=
P(x)-P(y)
=
P(z)-P(w)
\pmod p.
\]
Retain the clean branch
\[
g\ne0,
\qquad
j_1=x-y\ne0,
\qquad
j_2=z-w\ne0.
\]

Now write a target record as
\[
r=(a,b,c,d),
\]
with crossed chords
\[
d_1=(a,b),\qquad d_2=(c,d).
\]

Fix its alternate pair-score plane
\[
D.
\]
The plane equations are
\[
\boxed{
P(a)+P(d)=D,
\qquad
P(b)+P(c)=D.
}
\tag{1}
\]
Subtracting them gives
\[
P(a)-P(b)=P(c)-P(d)=:h.
\tag{2}
\]
Thus the two target chords lie in the same original modular row \(h\), but
that row is allowed to vary along the target plane.

The affine target surface is therefore
\[
\boxed{
\mathcal S_D
=
\{P(a)+P(d)=D\}
\times
\{P(b)+P(c)=D\}.
}
\tag{3}
\]

It has dimension two.

---

## 2. Literal graph voltage and actual multiplicative label

For a source chord \(u=(u_1,u_2)\) and target chord \(v=(v_1,v_2)\), write
\[
W_{\rm gr}(u,v)
=
\frac{(v_1-u_1)\bigl(G(u)-G(v)\bigr)}
{j(u)-j(v)}.
\tag{4}
\]

On the finite-voltage chart define
\[
H_{\rm gr}(q,r)
=
W_{\rm gr}(c_1,d_1)-W_{\rm gr}(c_2,d_2).
\tag{5}
\]

Let
\[
\theta(c_i,d_i)
\]
be the genuine B09 quotient phase from checkpoint 47 / f5ffde11.

The actual orientation uses the reversed physical second leg
\[
(d_2,c_2).
\]
Checkpoint 47 gives
\[
\theta(d_2,c_2)
=
-\frac hg\,\theta(c_2,d_2).
\]
Hence the true multiplicative record-block label is
\[
\boxed{
Q_{\rm act}(q,r)
=
-\frac hg\,
\theta(c_1,d_1)\theta(c_2,d_2).
}
\tag{6}
\]

This is the quantity seen by the one physical Mellin character when \(h\)
is not frozen.

---

## 3. Every component of the target plane reaches a controlled infinity branch

Projectivize one pair-score curve
\[
P(U)+P(V)=D.
\]
At infinity its leading equation is
\[
U^3+V^3=0.
\]
Because \(p>3\), every infinity point is smooth, and on each branch
\[
V\sim \rho U,
\qquad
\rho^3=-1.
\tag{7}
\]

Take one infinity branch for the first factor of (3),
\[
d\sim \rho a,
\]
and one for the second,
\[
c\sim \sigma b,
\qquad
\sigma^3=-1.
\]
Put
\[
\lambda=\sigma/\rho,
\qquad
\lambda^3=1.
\tag{8}
\]

To inspect the simultaneous infinity cone, write
\[
a=R,
\qquad
b=tR.
\]
Then
\[
d\sim \rho R,
\qquad
c\sim \sigma tR.
\]

Every irreducible component of \(\mathcal S_D\) contains such a product
branch.

---

## 4. Leading term of the graph voltage

The target row score is
\[
h=P(a)-P(b)
=
(1-t^3)R^3+O(R).
\tag{9}
\]

For the first crossed leg,
\[
W_{\rm gr}(c_1,d_1)
=
(1+t+t^2)R^3+O(R^2).
\tag{10}
\]

For the second,
using \(\sigma=\lambda\rho\), \(\rho^3=-1\), and \(\lambda^3=1\),
\[
W_{\rm gr}(c_2,d_2)
=
-\bigl(
\lambda t+\lambda^2t^2+t^3
\bigr)R^3
+O(R^2).
\tag{11}
\]

Therefore
\[
\boxed{
H_{\rm gr}
=
R^3 h_\lambda(t)+O(R^2),
}
\tag{12}
\]
where
\[
\boxed{
h_\lambda(t)
=
1+(1+\lambda)t+(1+\lambda^2)t^2+t^3.
}
\tag{13}
\]

The leading term is independent of \(D,\kappa\) and of the finite source
coordinates.

---

## 5. Leading term of the physical quotient phase

For one fixed clean source chord \((x,y)\) with gap \(j\) and row score \(g\),
the f5 quotient formula has leading form, for a large target chord
\((A,B)\),
\[
\theta
\sim
\frac jg
\frac{A^2(A^2+AB+B^2)}
{B(B-A)}.
\tag{14}
\]

Apply (14) to the two target chords above.

For the first leg,
\[
\theta(c_1,d_1)
\sim
\frac{j_1}{g}
R^2
\frac{1+t+t^2}{t(t-1)}.
\tag{15}
\]

For the second leg, after the branch relations are reduced,
\[
\theta(c_2,d_2)
\sim
C_2
R^2
\frac{t^2(1-t^3)}
{(1-\lambda t)^2},
\tag{16}
\]
where \(C_2\ne0\) is a source/branch scalar.

Thus the ungauged product has the form
\[
R^4 q_\lambda(t)
\]
with, up to a nonzero scalar,
\[
q_\lambda(t)
=
\frac{
t(1+t+t^2)^2
}{
(1-\lambda t)^2
}.
\tag{17}
\]

The actual row gauge in (6) contributes one further factor
\[
-\frac hg
=
C_3(1-t^3)R^3+O(R).
\]
Hence
\[
\boxed{
Q_{\rm act}
=
C\,R^7 r_\lambda(t)+O(R^6),
\qquad C\ne0,
}
\tag{18}
\]
where
\[
\boxed{
r_\lambda(t)
=
(1-t^3)
\frac{
t(1+t+t^2)^2
}{
(1-\lambda t)^2
}.
}
\tag{19}
\]

---

## 6. The leading Jacobian is never identically zero

Use local coordinates \((R,t)\) on the simultaneous infinity cone.

The leading Jacobian of
\[
(H_{\rm gr},Q_{\rm act})
\]
is a nonzero scalar times
\[
R^9
\left(
3h_\lambda r_\lambda'
-
7r_\lambda h_\lambda'
\right).
\tag{20}
\]

Reduce using
\[
\lambda^3=1.
\]
A direct exact simplification gives
\[
\boxed{
3h_\lambda r_\lambda'
-
7r_\lambda h_\lambda'
=
\frac{
(1+t+t^2)^3
E_\lambda(t)
}{
(\lambda t-1)^3
},
}
\tag{21}
\]
where
\[
\begin{aligned}
E_\lambda(t)
={}&
-\lambda^2t^3+\lambda^2t^2
+3\lambda t^5-\lambda t^4-\lambda t^3
-11\lambda t^2+\lambda t\\
&-t^4+11t^3+t^2+t-3.
\end{aligned}
\tag{22}
\]

Most importantly,
\[
\boxed{
E_\lambda(0)=-3\ne0
}
\tag{23}
\]
because \(p>3\).

Therefore the Jacobian is not identically zero on any product infinity
branch.

If the rational map were rank \(<2\) identically on an irreducible component
of \(\mathcal S_D\), every initial form of its Jacobian on every boundary
branch would vanish. Equation (23) rules this out.

Hence:

\[
\boxed{
(H_{\rm gr},Q_{\rm act})
:
\mathcal S_D
\dashrightarrow
\mathbf A^2
\text{ is generically finite on every irreducible component.}
}
\tag{24}
\]

This is uniform in the target plane \(D\) and the depressed-cubic parameter
\(\kappa\), on the retained clean source chart.

---

## 7. Bounded generic fibres

Clear the finite-voltage denominators.

On \(\mathcal S_D\):

- each pair-score equation has degree \(3\);
- the cleared equation
  \[
  H_{\rm gr}=H_0
  \]
  has degree at most \(5\);
- each quotient phase has numerator degree at most \(5\) and denominator
  degree at most \(3\);
- after the extra target-row factor \(h\), the cleared equation
  \[
  Q_{\rm act}=Q_0
  \]
  has degree at most \(13\).

Therefore any zero-dimensional clean fibre has, by Bézout,
\[
\boxed{
\#\text{ residue records}
\le
3\cdot3\cdot5\cdot13
=
585
}
\tag{25}
\]
counting algebraic multiplicity.

All exact integer-level, root-set, endpoint-disjoint and lift restrictions
only delete residue candidates or add the standard subpower physical lift
multiplicity.

---

## 8. Only a bounded exceptional label menu can support curves

Because (24) is generically finite on each two-dimensional irreducible
component, a positive-dimensional fibre can occur only on the exceptional
quasi-finite locus.

The source surface and rational map have absolute bounded degree.
The critical/Jacobian locus therefore has only \(O_P(1)\) irreducible curve
components. A curve contracted by a generically finite map is sent to one
label point.

Consequently, for every fixed source record \(q\) and target plane \(D\),
there is a set
\[
\boxed{
\mathcal X(q,D)
\subset
\mathbf F_p\times\mathbf F_p^\times,
\qquad
|\mathcal X(q,D)|=O_P(1),
}
\tag{26}
\]
such that every clean label
\[
(H,Q)\notin\mathcal X(q,D)
\]
has only
\[
\boxed{
O_P(1)
}
\tag{27}
\]
residue target records, and every exceptional positive-dimensional fibre is
contained in a bounded-degree algebraic curve.

This is the strongest statement justified without classifying the
contracted curves.

---

## 9. Exact impact on the private-fan route

Corrected checkpoint 50 could not use CP48 to give a subpower degree on the
independent fan.

Checkpoint 52 replaces that false statement by a genuine dichotomy.

For fixed source record and fixed opposite private plane:

1. **regular half-labels:** the independent target-record fibre is
   \(O_P(1)\) already at residue level, hence \(M^{o(1)}\) physically;
2. **exceptional half-labels:** only \(O_P(1)\) values can carry a
   positive-dimensional fibre, and each such fibre lies on a bounded-degree
   algebraic curve.

Thus any failure of the desired independent-fan matching-cover theorem must
concentrate on a bounded algebraic exceptional menu.

This is exactly the kind of structural output needed for the next
stress/inverse step; there is no longer an arbitrary free root on the
regular branch.

Checkpoint 51 independently pays the graph-voltage pole \(j=q\) lane.

---

## 10. Successor

The live C04 target is now sharply finite:

> classify the contracted curves in
> \[
> \mathcal X(q,D),
> \]
> or prove that a polynomial private same-carry matching cannot concentrate
> on them without entering an already-paid affine/reflection/equal-gap/
> low-height carrier.

Do **not** claim the full independent-fan matching cover until those
exceptional fibres are paid.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
