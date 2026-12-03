# C01 checkpoint — the second B09 phase breaks the first-phase gap-scale fibre

**Status: PROVED rooted two-sided six-fibre theorem for the second paired phase. Scalar eighth remains OPEN.**

The preceding one-phase checkpoint proves an exact no-go.  For one A04-switched
B09 transition, after writing the original row/gap states as
\[
r=\frac{g}{j^2},\qquad s=\frac{h}{k^2},
\]
the first cofactor character is, up to diagonal source/target units,
\[
\chi(s-r),
\]
and the complete operator contains an all-ones factor in the physical gap-scale
coordinate.

This checkpoint proves that the **second** B09 phase is genuinely transverse
to that coherent gap-scale fibre.

Work after depression,
\[
P_\kappa(X)=X^3+\kappa X,
\]
and on the retained prime progression
\[
p\equiv11\pmod{12}.
\]
Thus \(p>3\) and \(-3\) is a nonsquare modulo \(p\).

Let the two original physical chords be
\[
c=(x,y),\qquad d=(z,w),
\]
with nonzero gaps
\[
j=x-y,\qquad k=z-w,
\]
and nonzero original row values
\[
g=P_\kappa(x)-P_\kappa(y),\qquad
h=P_\kappa(z)-P_\kappa(w).
\]
Put
\[
\delta=g-h.
\]

For the switched pairing define
\[
\rho=P_\kappa(z)-P_\kappa(x),
\]
\[
\Omega^\times
=(z-x)P_\kappa[w,y]-(w-y)P_\kappa[z,x],
\]
and the second B09 phase
\[
\mu=\frac{\Omega^\times}{\rho}
\]
on the generic \(\rho\ne0\) chart.

For the target chord define its first-phase normalized ratio
\[
s=\frac{h}{k^2}.
\]

Then:

> **Theorem.**  Fix the source chord \(c=(x,y)\), a value \(s\in\mathbf F_p\),
> and a second-phase value \(\mu\in\mathbf F_p\).  On the nonzero-gap chart
> there are at most
> \[
> \boxed{6}
> \]
> geometric target chords \(d=(z,w)\) satisfying simultaneously
> \[
> \frac{P_\kappa(z)-P_\kappa(w)}{(z-w)^2}=s,
> \qquad
> \frac{\Omega^\times(c,d)}
> {P_\kappa(z)-P_\kappa(x)}=\mu.
> \]
> The same six-fibre statement holds with source and target interchanged.

At the critical first-prime scale this gives \(M^{o(1)}\) physical lifts on
the cleaned root core.

This is exactly the rooted fibre missing from the one-phase rank-one
obstruction: after the normalized first-phase ratio on the opposite side is
retained, one second-phase value cannot carry a polynomial menu of physical
gap scales.

## 1. Target normalized-ratio conic

Write
\[
q=z-w,\qquad z=w+q.
\]
For the depressed cubic,
\[
P_\kappa[z,w]
=z^2+zw+w^2+\kappa.
\]
The condition
\[
s=\frac{P_\kappa(z)-P_\kappa(w)}{(z-w)^2}
\]
is equivalent, because \(q\ne0\), to
\[
P_\kappa[z,w]=sq.
\]
Hence every target lies on
\[
\boxed{
F_s(q,w)
=
3w^2+3qw+q^2-sq+\kappa
=0.
}
\tag{1}
\]
This is a degree-two plane curve.

Its conic determinant is
\[
\boxed{
\det(F_s)=-\frac34(s^2-\kappa).
}
\tag{2}
\]
So it is a smooth geometrically irreducible conic when
\[
s^2\ne\kappa.
\]

When
\[
s^2=\kappa,
\]
the conic is geometrically the union of two lines.  Its discriminant as a
quadratic in \(w\) is
\[
-3(q-2s)^2.
\]
Because \(p\equiv11\pmod{12}\), \(-3\) is a nonsquare in \(\mathbf F_p\).
Thus the two geometric lines are Frobenius conjugate and \(F_s\) is still
irreducible over \(\mathbf F_p\).

## 2. The second-phase equation is cubic

Let
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]
Then
\[
\rho=(z-x)Q(z,x)
\]
and
\[
\Omega^\times
=(z-x)Q(w,y)-(w-y)Q(z,x).
\]

Fixing \(\mu\) gives
\[
\boxed{
G_\mu(q,w)
:=
\Omega^\times-\mu\rho
=0.
}
\tag{3}
\]
After \(z=w+q\), this is a polynomial of total degree at most three in
\((q,w)\).

It remains only to prove that (1) and (3) have no common geometric
component.

## 3. Reduction modulo the conic

Reduce \(G_\mu\) modulo the quadratic relation \(F_s=0\), using \(w\) as
the elimination variable.  The remainder has the form
\[
\boxed{
G_\mu
\equiv
A(q)w+B(q)
\pmod{F_s},
}
\tag{4}
\]
where
\[
\boxed{
3A(q)
=
-2\mu q^2
+(3x+3y-\mu s)q
-2\kappa\mu-3x^2+3y^2.
}
\tag{5}
\]
The explicit cubic \(B(q)\) is not needed except in one exceptional
subcase below.

Suppose first that \(F_s\mid G_\mu\) in
\(\mathbf F_p[q,w]\).  Then the remainder in (4) vanishes identically.

From the \(q^2\)-coefficient of (5),
\[
\mu=0.
\]
The \(q\)-coefficient then gives
\[
x+y=0.
\]
With
\[
\mu=0,\qquad y=-x,
\]
the remaining polynomial \(B(q)\) has nonzero cubic coefficient:
\[
\boxed{
[q^3]\,B(q)=\frac13.
}
\tag{6}
\]
Hence \(B\not\equiv0\), a contradiction.

Therefore
\[
\boxed{
F_s\nmid G_\mu
}
\tag{7}
\]
for every source chord, every \(s\), and every \(\mu\).

## 4. No geometric component, including the split conic

If \(s^2\ne\kappa\), \(F_s\) is geometrically irreducible, so (7) already
implies
\[
\gcd_{\overline{\mathbf F}_p}(F_s,G_\mu)=1.
\]

If \(s^2=\kappa\), the two geometric line components of \(F_s\) are
Frobenius conjugate because \(-3\) is a nonsquare.  Since \(G_\mu\) has
\(\mathbf F_p\)-coefficients, sharing one of those lines would force it to
share its Frobenius conjugate as well.  Then \(F_s\mid G_\mu\) over
\(\mathbf F_p\), contradicting (7).

Thus in every case
\[
\boxed{
F_s\text{ and }G_\mu
\text{ have no common geometric component.}
}
\tag{8}
\]

## 5. Bézout

The degrees are
\[
\deg F_s=2,\qquad \deg G_\mu\le3.
\]
By Bézout,
\[
\boxed{
\#\{(q,w)\in\overline{\mathbf F}_p^2:
F_s=G_\mu=0\}
\le6.
}
\tag{9}
\]
Every \((q,w)\) determines
\[
z=w+q.
\]
This proves the six-fibre theorem.

The conditions
\[
q\ne0,\qquad \rho\ne0,
\]
endpoint-disjointness, exact level, A02 code, and all existing generic
deletions only remove solutions.

## 6. Reverse degree

Interchange the two original chords:
\[
(x,y)\leftrightarrow(z,w).
\]
Then
\[
\rho\mapsto-\rho,
\qquad
\Omega^\times\mapsto-\Omega^\times,
\]
so
\[
\boxed{\mu\mapsto\mu.}
\tag{10}
\]

Therefore the same proof gives the reverse statement:

> fixed target chord \(d\), fixed source normalized ratio
> \[
> r=\frac{g}{j^2},
> \]
> and fixed \(\mu\) leave at most six source chords.

Thus the second phase has bounded rooted degree in both orientations once
the opposite first-phase normalized ratio is retained.

## 7. Relation to the one-phase rank-one no-go

The first-phase character has the exact normal form
\[
\chi(\lambda_+)
=
\text{(diagonal units)}
\cdot
\chi(s-r).
\]
Its complete operator is
\[
\mathcal P_\chi\otimes J,
\]
where \(J\) is all-ones in the gap-scale coordinate.

The theorem above proves that this \(J\)-direction is **not** also invisible
to the second B09 phase:

\[
\boxed{
\text{source chord fixed}
+
s\text{ fixed}
+
\mu\text{ fixed}
\Longrightarrow
O(1)\text{ target gap scales}.
}
\tag{11}
\]

Symmetrically,
\[
\boxed{
\text{target chord fixed}
+
r\text{ fixed}
+
\mu\text{ fixed}
\Longrightarrow
O(1)\text{ source gap scales}.
}
\tag{12}
\]

So the exact rank-one obstruction of the first phase disappears after the
second phase is retained as a genuine edge coordinate.

This does **not** yet justify summing the \(\mu\)-slices by triangle
inequality, nor does bounded \(\mu\)-fibre alone imply character
cancellation.  The correct next step is an operator/trace statement for the
paired kernel.

## 8. Exact successor

Use the coordinates
\[
r=\frac{g}{j^2},
\qquad
s=\frac{h}{k^2}
\]
for the first phase and retain the second phase \(\mu\).

The next target is a paired-phase \(TT^*\) or character-averaged fourth
trace in which:

1. the first character supplies the additive-difference kernel
   \[
   \chi(s-r);
   \]
2. equal-\(r\) / equal-\(s\) holonomy branches are refined by the rooted
   six-fibre theorem (9)--(12) for \(\mu\);
3. the genuine row weights remain attached through the new
   potential-point row/phase transfer.

A successful trace bound would remove the complete-field all-ones factor
identified by the one-phase no-go without assuming pseudorandomness of the
physical root set.

No scalar-eighth closure is claimed.
