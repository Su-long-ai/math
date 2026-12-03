# C03 checkpoint 93 — order 10 is a genuine independent return coordinate

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED correction to the proposed active-order list. Scalar eighth remains OPEN.

A current high-order-return suggestion was to prove that, through Laurent
order \(17\), every passive coefficient is determined by the six selected
three-edge Jacobian coordinates
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17}),
\]
so that the first differing order of two arms could only lie in
\[
\{2,5,8,11,14,17\}.
\]

That statement is false.

On the **actual native alternating three-edge family**
\[
(+t,-t,+t)
\]
used by C08, the coefficient \(c_{10}\) is already algebraically independent
of
\[
(c_2,c_5,c_8).
\]

More precisely, at the same exact rational fixture used in C08's six-jet
Jacobian certificate,
\[
(B_1,L_1)=(1,1),\qquad
(B_2,L_2)=(2,1),\qquad
(B_3,L_3)=(3,1),
\]
with
\[
D_c=1,\qquad K=1,
\]
the differential of
\[
(B_1,L_1,B_2,L_2,B_3,L_3)
\longmapsto
(c_2,c_5,c_8)
\]
has rank \(3\), while
\[
\boxed{
(B_1,L_1,B_2,L_2,B_3,L_3)
\longmapsto
(c_2,c_5,c_8,c_{10})
}
\tag{1}
\]
has rank \(4\).

An explicit \(4\times4\) minor, using columns
\[
(B_1,L_1,B_2,L_2),
\]
is
\[
\boxed{
\det
\frac{\partial(c_2,c_5,c_8,c_{10})}
{\partial(B_1,L_1,B_2,L_2)}
=
\frac{1791}{32}\ne0.
}
\tag{2}
\]

At the same point,
\[
\det
\frac{\partial(c_2,c_5,c_8)}
{\partial(B_1,L_1,B_2)}
=
\frac{875}{4}\ne0.
\tag{3}
\]

Thus, on a Zariski-open part of the true alternating path variety, the fibre
of
\[
(c_2,c_5,c_8)
\]
still has positive dimension and \(c_{10}\) is nonconstant on it.

So two algebraic physical-path states may agree in the first three active
coordinates but differ at order \(10\).

## 1. Orders below 10 really are forced once \(c_2,c_5,c_8\) agree

The rank calculation alone would not establish that \(10\) can be the
**first** differing order unless coefficients \(3,4,6,7,9\) are already
forced by the lower active coordinates.

For \(3,4,6,7\), C01 already proves universally on every finite all-unity
path composite:
\[
\boxed{c_3=0,}
\tag{4}
\]
\[
\boxed{c_4=-D_c\,c_2,}
\tag{5}
\]
\[
\boxed{c_6=D_c^2\,c_2,}
\tag{6}
\]
\[
\boxed{c_7=-3D_c\,c_5.}
\tag{7}
\]

The missing order \(9\) also has a universal path identity:
\[
\boxed{
c_9=6D_c^2\,c_5.
}
\tag{8}
\]

Hence equality of
\[
(c_2,c_5,c_8)
\]
forces equality of **every Laurent coefficient through order \(9\)**.

Combined with (1)--(3), this proves that order \(10\) is a genuine possible
first-return order on the generic alternating three-edge family.

## 2. Proof of the universal \(c_9\) identity

For one exact all-unity edge, the B04 recurrence gives
\[
c_9=6D_c^2c_5.
\tag{9}
\]

Now let two arbitrary path germs \(F_1,F_2\) already satisfy (8), and write
their lower active coefficients as
\[
C_i=c_2(F_i),\qquad
F_i^{(5)}=c_5(F_i).
\]

The universal composition laws give
\[
c_5(F_2\circ F_1)
=
F_1^{(5)}+F_2^{(5)}-2C_1C_2,
\tag{10}
\]
while direct Laurent composition through order \(9\) gives
\[
c_9(F_2\circ F_1)
=
c_9(F_1)+c_9(F_2)-12D_c^2C_1C_2.
\tag{11}
\]

Insert the induction hypothesis:
\[
\begin{aligned}
c_9(F_2\circ F_1)
&=
6D_c^2F_1^{(5)}
+
6D_c^2F_2^{(5)}
-
12D_c^2C_1C_2\\
&=
6D_c^2
\bigl(
F_1^{(5)}+F_2^{(5)}-2C_1C_2
\bigr)\\
&=
6D_c^2c_5(F_2\circ F_1).
\end{aligned}
\]

The identity element satisfies (8), so closure under composition also gives
it for inverses. Induction proves (8) for every finite physical path word.

## 3. Why this refutes the six-order shortcut

Suppose, contrary to (1), that \(c_{10}\) were a function of
\[
(c_2,c_5,c_8)
\]
on the generic alternating three-edge path variety.

Then the differential rank of
\[
(c_2,c_5,c_8,c_{10})
\]
could not exceed \(3\).

Equation (2) gives rank \(4\), contradiction.

Therefore the implication
\[
c_2,c_5,c_8\text{ fixed}
\Longrightarrow
c_{10}\text{ fixed}
\]
is false even locally on the genuine path variety.

Since (4)--(8) force all intervening lower coefficients, the possible
first-difference list below \(11\) is at least
\[
\boxed{
m\in\{2,5,8,10\}.
}
\tag{12}
\]

So the proposed list
\[
\{2,5,8,11,14,17\}
\]
cannot be used as a complete return classification.

## 4. Interpretation

The six coordinates
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\]
remain a perfectly valid full-rank coordinate system for the six-dimensional
generic three-edge shape variety.

But **full-rank coordinate system** does not mean **triangular return
filtration**.

The coefficient \(c_{10}\) is another independent rational function of the
same six path-shape variables. It may replace one of the selected six
coordinates in a local parameter system, and it can become the earliest
coefficient at which two paths separate.

This distinction matters for return-Sidon arguments, which are ordered by
the **first** differing Laurent coefficient.

## 5. Operator consequence

Do not route every \(m\ge9\) return-Sidon branch directly to
\[
m=11,14,17.
\]

In particular a legitimate \(m=10\) branch must now be classified before
using any higher selected jet as a deterministic conflict colour.

The next useful task is to identify the algebraic meaning of \(c_{10}\):

1. derive a normalized coordinate obtained from \(c_{10}\) after subtracting
   the universal polynomial in \((c_2,c_5,c_8)\);
2. test whether that normalized coordinate is additive, central, or another
   Heisenberg-module coordinate under composition;
3. only then ask whether it matches an already-existing physical
   operator/cycle coordinate.

A new Fourier projector in \(c_{10}\) is not licensed merely by this
checkpoint.

## 6. Verdict

**PROVED:** \(c_9=6D_c^2c_5\) universally on all-unity path composites.

**PROVED:** the genuine alternating three-edge map
\[
(c_2,c_5,c_8,c_{10})
\]
has generic rank four.

**REFUTED:** through order \(17\), first differences are restricted to the
six selected Jacobian coordinates
\[
2,5,8,11,14,17.
\]

**NEW EXACT FRONTIER:** classify the normalized order-10 return coordinate
before proceeding to orders \(11+\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
