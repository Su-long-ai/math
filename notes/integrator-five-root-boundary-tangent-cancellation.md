# Five-root derivative boundary residual: cancellation is one explicit target tangent polynomial

**Status: PROVED structural reduction / exact symbolic identity.**
The unrestricted scalar eighth remains OPEN.  This note sharpens the live
boundary-cancellation lane left by
\`notes/five-root-split-additive-components-paid.md\`.

After the already-paid gap and \(\lambda_q\) collisions, the only genuinely
new boundary failure is first-order tangency between

1. the additive common-component curve, and
2. the one-port self-denominator divisor.

That tangency is one fixed bounded-degree polynomial condition in the four
literal target chords.  On the physical horizontal score-parallelogram it is
**affine in the fourth target gap**.  Its leading coefficient is independent
of the cubic parameter \(\kappa\) and is not the zero polynomial.

So the supplier residual is no longer an unspecified denominator chart: it
is one explicit finite target-tangent carrier.

---

## 1. Gap-sum coordinates

Write the depressed cubic as
\[
P_\kappa(X)=X^3+\kappa X.
\]

For a source chord put
\[
j=x-y,\qquad s=x+y,\qquad
Q_c=\frac{j^2+3s^2+4\kappa}{4}.
\]

For a target chord \(d=(r,t)\) in gap-sum coordinates put
\[
Q_{r,t}
=
\frac{r^2+3t^2+4\kappa}{4}.
\]

The additive one-port coordinate is
\[
\zeta_{r,t}(j,s)
=
\frac{r(jQ_c-rQ_{r,t})}{j-r}.
\tag{1}
\]

Take two target edges
\[
E=((r_1,t_1),(r_2,t_2)),
\qquad
F=((u_1,z_1),(u_2,z_2)).
\]

Set
\[
B_E=\zeta_{r_2,t_2}-\zeta_{r_1,t_1},
\qquad
B_F=\zeta_{u_2,z_2}-\zeta_{u_1,z_1}.
\]

Near the \(d_1=(r_1,t_1)\) boundary define the regularized additive equation
\[
\boxed{
G_1(j,s)
=
(j-r_1)(B_E-B_F).
}
\tag{2}
\]
On the pairwise-distinct-gap chart all denominators other than \(j-r_1\)
are nonzero there.

At the literal boundary point
\[
(j,s)=(r_1,t_1)
\]
one has
\[
G_1(r_1,t_1)=0.
\]

The reflected point \((r_1,-t_1)\) is treated identically.

---

## 2. Exact self-denominator divisor

For a fixed target chord
\[
d_1=(a,v),
\qquad
r_1=a-v,\quad t_1=a+v,
\]
the nontrivial denominator factor in the physical one-port coordinate is
\[
D_1(c)
=
(a-x)Q_\kappa(v,y)
-
(v-y)Q_\kappa(a,x).
\]

In gap-sum coordinates:
\[
\boxed{
\begin{aligned}
4D_1(j,s)
={}&-j^3-4\kappa j
+j s^2-2jst_1-2jt_1^2\\
&+4\kappa r_1+r_1^3
+2r_1s^2+2r_1st_1-r_1t_1^2.
\end{aligned}
}
\tag{3}
\]

In particular
\[
\boxed{
4D_1(r_1,s)
=
3r_1(s-t_1)(s+t_1).
}
\tag{4}
\]

Thus the denominator passes through both literal/reflected boundary points.

At the literal point:
\[
\boxed{
\partial_jD_1
=
-\frac{4\kappa+3r_1^2+3t_1^2}{4},
\qquad
\partial_sD_1
=
\frac{3r_1t_1}{2}.
}
\tag{5}
\]

---

## 3. The true cancellation condition is a tangent determinant

The self numerator of \(\nu(c,d_1)\) contains
\[
(a-x)\bigl(jQ_{d_1}-r_1Q_c\bigr),
\]
which has generic order two at \(c=d_1\), while \(D_1\) has generic order
one.  Hence the usual simple boundary gives one net zero and therefore the
pole/zero argument used by the q-side \(\lambda\)-supplier.

That zero can be cancelled at first order only if the additive component is
tangent to the divisor \(D_1=0\).  Equivalently:
\[
\boxed{
\mathcal B_{1,+}(E,F)
:=
\left.
\left(
\partial_jG_1\,\partial_sD_1
-
\partial_sG_1\,\partial_jD_1
\right)
\right|_{(j,s)=(r_1,t_1)}
=0.
}
\tag{6}
\]

At the reflected point use
\[
\boxed{
\mathcal B_{1,-}(E,F)
:=
\left.
\left(
\partial_jG_1\,\partial_sD_1
-
\partial_sG_1\,\partial_jD_1
\right)
\right|_{(j,s)=(r_1,-t_1)}.
}
\tag{7}
\]

After multiplying by the nonzero other-gap denominators, each
\(\mathcal B_{1,\pm}\) is a bounded-degree integer polynomial in the four
target gap-sum pairs and \(\kappa\).

There are analogous \(\mathcal B_{2,\pm}\) at the \(d_2\) boundary and the
two corresponding \(F\)-edge boundaries.  Thus the entire first-order
cancellation residual is a **fixed finite polynomial list**.

---

## 4. Degeneracies already paid before the tangent condition

The tangent determinant need only be considered after the following lanes
are deleted.

### Equal target gaps

Any equality among
\[
r_1,r_2,u_1,u_2
\]
is already the q-gap five-root terminal.

### Zero target sum

If
\[
t_1=0,
\]
then the literal and reflected boundary point coincide and the target mate is
exactly
\[
v=-a.
\]
This is an exact one-root completion, not a new supplier obstruction.

### Other target chord vanishes at the same boundary

On the globally q-root/q-score injective clean chart,
\[
\nu(d_1,d_2)=0
\]
for distinct physical chords is equivalent to
\[
\lambda_q(d_1)=\lambda_q(d_2),
\qquad
\lambda_q(d)=Q_\kappa(d)/\operatorname{gap}(d).
\]
That is precisely the already-proved internal \(\lambda_q\) five-root
terminal.

Therefore the only unremoved first-order failure is (6)--(7).

---

## 5. Physical score-parallelogram makes the tangent condition affine in the fourth gap

The four target chords come from two horizontal copies of the same physical
strip transition.  Hence their exact cubic scores obey
\[
\boxed{
\operatorname{sc}(d_2)-\operatorname{sc}(d_1)
=
\operatorname{sc}(e_2)-\operatorname{sc}(e_1),
}
\tag{8}
\]
where
\[
\operatorname{sc}(r,t)
=
\frac{r(r^2+3t^2+4\kappa)}4.
\tag{9}
\]

Equation (8) is linear in \(z_2^2\) on the live nonzero-gap chart:
\[
z_2^2
=
\text{a rational polynomial expression in }
(r_1,t_1,r_2,t_2,u_1,z_1,u_2,\kappa).
\tag{10}
\]

Substitute (10) into the cleared tangent polynomial
\(\mathcal B_{1,\pm}\).  Exact symbolic reduction gives
\[
\boxed{
\mathcal B_{1,\pm}
=
A_\pm(r_1,t_1,r_2,t_2,u_1,z_1)\,u_2
+
C_\pm(r_1,t_1,r_2,t_2,u_1,z_1,\kappa),
}
\tag{11}
\]
after removing only the already-nonzero fixed denominators.

Most importantly,
\[
\boxed{
A_\pm
\text{ is independent of }\kappa.
}
\tag{12}
\]

For the literal \(+\) boundary one may take, up to one nonzero scalar factor,
\[
\begin{aligned}
A_+
={}&
4r_1^4
-5r_1^3r_2
-5r_1^3u_1
+6r_1^2r_2u_1\\
&+r_1r_2^3
-3r_1r_2t_1^2
+3r_1r_2t_2^2
-3r_1t_1^2u_1\\
&+r_1u_1^3
+3r_1u_1z_1^2
-r_2^3u_1
+6r_2t_1^2u_1\\
&-3r_2t_2^2u_1
-r_2u_1^3
-3r_2u_1z_1^2.
\end{aligned}
\tag{13}
\]

The reflected coefficient \(A_-\) is another explicit polynomial of the
same bounded degree.

Thus, outside the coefficient-degenerate target carrier
\[
A_\pm=0,
\]
three target chords determine the **fourth target gap** modulo the measuring
field with \(O_P(1)\) ambiguity; then (8) determines the square of its sum,
leaving at most two sum signs.

This is a genuine finite-field fourth-chord fibre statement.

---

## 6. The tangent polynomial is not a formal identity for any cubic parameter

Take the fixed target data
\[
(r_1,t_1,r_2,t_2,u_1,z_1)
=
(2,3,5,7,11,13).
\tag{14}
\]

For the literal boundary the reduced tangent condition becomes
\[
\boxed{
922104\,u_2
-
5184(9\kappa+1789)
=
0.
}
\tag{15}
\]

For the reflected boundary:
\[
\boxed{
-957096\,u_2
+
2592(18\kappa+3605)
=
0.
}
\tag{16}
\]

Hence neither \(A_+\) nor \(A_-\) is the zero polynomial, and the boundary
tangent condition is not a formal identity for any specialization of
\(\kappa\).

---

## 7. Updated supplier residual

The high-center q-exceptional branch has now been reduced to:

1. generic / split / nonvertical common components: q-side \(\lambda_q\)
   five-root terminal;
2. vertical components: q-gap five-root terminal;
3. equal-gap, internal-\(\lambda_q\), and zero-sum boundary lanes: already
   paid;
4. the only new boundary lane:
   \[
   \boxed{\mathcal B_{i,\pm}=0\pmod q}
   \]
   for one of a fixed finite list of explicit tangent polynomials;
5. inside that lane, either the fourth-gap coefficient \(A_{i,\pm}\ne0\),
   giving a bounded fourth-chord modular fibre, or
   \[
   A_{i,\pm}=0,
   \]
   a still lower-dimensional bounded-degree target carrier.

What remains is the **global physical use** of this fourth-chord fibre /
coefficient-degenerate carrier on the synchronized book.  No split-curve or
unspecified denominator residual remains.

The main scalar eighth remains OPEN.
