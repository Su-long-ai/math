# C02 checkpoint — the proposed J11/J14/J17 codimension-three test is false

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** REFUTED the previous c17 successor; proved a structural codimension-two base-rank component that annihilates every minor of the form \(\det D(c_2,c_5,c_8,c_m)\). Scalar eighth remains OPEN.

The preceding checkpoint
\[
\texttt{c02-c14-removes-codimension-one-two-edge-critical-locus.md}
\]
proved that the two minors
\[
J_{11}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{11})}
{\partial(B_1,L_1,B_2,L_2)},
\]
\[
J_{14}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{14})}
{\partial(B_1,L_1,B_2,L_2)}
\]
have no common live hypersurface component.  Hence their common zero set has
codimension at least two.

It proposed the next test
\[
J_{17}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{17})}
{\partial(B_1,L_1,B_2,L_2)}
\]
and asked whether
\[
\operatorname{codim}\{J_{11}=J_{14}=J_{17}=0\}\ge3.
\]

That statement is false for a simple structural reason.

There is a genuine live codimension-two family on which
\[
\operatorname{rank}
D(c_2,c_5,c_8)\le2.
\]
On that family **every** determinant
\[
\boxed{
J_m
=
\det
\frac{\partial(c_2,c_5,c_8,c_m)}
{\partial(B_1,L_1,B_2,L_2)}
}
\tag{1}
\]
vanishes automatically, for every higher Laurent order \(m\).

Thus no sequence
\[
J_{11},J_{14},J_{17},J_{20},\ldots
\]
sharing the first three rows can ever cut this component below codimension
two.

The correct successor must use at least one four-by-four minor whose row set
does **not** contain all three of
\[
(c_2,c_5,c_8),
\]
or work directly with the full six-output Jacobian ideal.

---

## 1. Remove the ambient cubic parameter from the base-rank question

For an exact all-unity two-edge composite, C01's Heisenberg normalization
gives
\[
E=c_5+c_2^2
\]
and
\[
Z
=
c_8-\frac53c_2^3+\frac72c_2E+D_c^3c_2.
\]

For fixed ambient cubic \(D_c\), replacing \(c_8\) by \(Z\) changes its
gradient only by a linear combination of the gradients of \(c_2,c_5\).
Therefore
\[
\boxed{
\operatorname{rank}D(c_2,c_5,c_8)
=
\operatorname{rank}D(c_2,c_5,Z),
}
\tag{2}
\]
and the base-rank locus is independent of \(D_c\).

Hence we may calculate at
\[
D_c=0,\qquad K=9a^2t=1
\]
without loss for this rank question.

On this normalization one edge has
\[
d_2=\frac1B,
\]
\[
d_5=-\frac{A_1}{B^3},
\]
\[
d_8=\frac{6A_1^2-A_2B}{3B^5},
\]
where
\[
A_1=2(B+1)L+(B+1)^2-1,
\]
\[
A_2=3(B+1)L^2+3(B+1)^2L+(B+1)^3-1.
\]

Exact formal composition gives the two-edge outputs \(c_2,c_5,c_8\).

---

## 2. Exact three-by-three minors of the base map

Let
\[
M_{258}
=
D(c_2,c_5,c_8)
\]
be the \(3\times4\) Jacobian in variables
\[
(B_1,L_1,B_2,L_2).
\]

After removing the already-nonlive chart factors
\[
B_i=0,\qquad B_i+1=0,
\]
two of its four \(3\times3\) minors have the same live factor
\[
\boxed{
\begin{aligned}
P={}&
14B_1^2B_2L_2
+11B_1^2B_2
+16B_1^2L_2\\
&-14B_1B_2^2L_1
-5B_1B_2^2
-16B_2^2L_1.
\end{aligned}
}
\tag{3}
\]

More explicitly, the minors obtained by deleting the \(B_1\)- and \(B_2\)-
columns are opposite unit multiples of
\[
(B_1+1)(B_2+1)P.
\]

Work on the nonempty live open set
\[
\boxed{
B_1B_2(B_1+1)(B_2+1)(7B_2+8)\ne0.
}
\tag{4}
\]

Equation \(P=0\) is linear in \(L_2\), and solves as
\[
\boxed{
L_2
=
\frac{
B_2\bigl(
-11B_1^2+14B_1B_2L_1+5B_1B_2+16B_2L_1
\bigr)
}{
2B_1^2(7B_2+8)
}.
}
\tag{5}
\]

After substituting (5), the two remaining \(3\times3\) minors become opposite
nonzero chart multiples of one quadratic polynomial
\[
\boxed{
R(B_1,B_2,L_1)=0.
}
\tag{6}
\]

It is convenient to write
\[
R=A\,L_1^2+B\,L_1+C,
\]
with
\[
\boxed{
A
=
-56B_2^2(B_1-B_2)
(7B_1B_2+4B_1+4B_2),
}
\tag{7}
\]
\[
\boxed{
\begin{aligned}
B={}&
-4B_1B_2^2
\bigl(
98B_1^2B_2+35B_1^2
-98B_1B_2^2\\
&\qquad\qquad
-42B_1B_2-48B_1-35B_2^2
\bigr),
\end{aligned}
}
\tag{8}
\]
and
\[
\boxed{
\begin{aligned}
C={}&
B_1^2\bigl(
245B_1^2B_2^2
+208B_1^2B_2
+56B_1^2\\
&\qquad
-140B_1B_2^3
-50B_1B_2^2
-21B_2^4
-98B_2^3
-56B_2^2
\bigr).
\end{aligned}
}
\tag{9}
\]

Thus, on the open chart (4),
\[
\boxed{
P=R=0
\Longrightarrow
\operatorname{rank}M_{258}\le2.
}
\tag{10}
\]

---

## 3. The base-rank locus is genuinely codimension two

Further restrict to the live open set
\[
\boxed{
(B_1-B_2)
(7B_1B_2+4B_1+4B_2)
\ne0.
}
\tag{11}
\]

Then the coefficient \(A\) in (7) is nonzero, so \(R\) is a genuine
quadratic in \(L_1\).

Over the algebraic closure, for every generic pair
\[
(B_1,B_2)
\]
in this open set, equation
\[
R(B_1,B_2,L_1)=0
\]
has one or two values of \(L_1\), and (5) then determines \(L_2\).

Therefore the projection
\[
\{P=R=0\}
\to
(B_1,B_2)
\]
is generically finite and dominant onto a two-dimensional open set.

Hence
\[
\boxed{
\dim\{P=R=0\}=2,
\qquad
\operatorname{codim}=2
}
\tag{12}
\]
inside the four-dimensional live two-edge shape space.

This is not a numerical accident or a finite-field exceptional fibre.

---

## 4. Every shared-base higher minor vanishes on this two-dimensional family

At every point of (12), the first three rows
\[
dc_2,\quad dc_5,\quad dc_8
\]
span a space of dimension at most two.

Appending any one additional row
\[
dc_m
\]
can produce rank at most three.

Therefore
\[
\boxed{
J_m=0
\quad
\text{for every }m
}
\tag{13}
\]
on the whole codimension-two family.

In particular
\[
\boxed{
P=R=0
\subset
\{J_{11}=J_{14}=J_{17}=0\}.
}
\tag{14}
\]

Consequently
\[
\boxed{
\operatorname{codim}
\{J_{11}=J_{14}=J_{17}=0\}
\le2.
}
\tag{15}
\]

This refutes the proposed codimension-three target.

The same argument shows that adding \(J_{20},J_{23},\dots\) with the same
three base rows can never repair it.

---

## 5. Finite-field regression confirms the dimension mechanism

An exact modular automatic-differentiation regression computed the complete
live two-edge shape space for several primes.

At \(D_c=1\):

- \(p=7\):
  - base rank \(\le2\): \(25\) points;
  - \(J_{11}=J_{14}=J_{17}=0\): \(37\) points;

- \(p=11\):
  - base rank \(\le2\): \(64\) points;
  - triple shared-base zero: \(87\) points;
  - full six-output Jacobian rank \(<4\): only \(24\) points;

- \(p=13\):
  - base rank \(\le2\): \(144\) points;
  - triple shared-base zero: \(179\) points;
  - full six-output Jacobian rank \(<4\): only \(35\) points.

The \(p^2\)-scale base-rank counts and \(p\)-scale full-rank-drop counts are
exactly what (12) predicts.

More importantly, most points in the false triple-zero test have
\[
\operatorname{rank}D(c_2,c_5,c_8)=2
\]
but
\[
\operatorname{rank}D(c_2,c_5,c_8,c_{11},c_{14},c_{17})=4.
\]

So the shared-base minors are not merely inefficient: they confuse a
coordinate-choice degeneracy with genuine failure of the full exact-jet map.

---

## 6. Correct successor

Do **not** add another higher coefficient to the determinant
\[
\det D(c_2,c_5,c_8,c_m).
\]

The correct object is the full Jacobian
\[
\boxed{
D\mathcal J_{\rm full}
=
D(c_2,c_5,c_8,c_{11},c_{14},c_{17}),
}
\tag{16}
\]
and its rank-\(<4\) determinantal ideal generated by **all** \(4\times4\)
minors.

The finite-field regression indicates that the genuine full-rank-drop locus
is only codimension about three, while the false shared-base component has
full rank four after higher rows are included.

A smaller falsifiable replacement is to add at least one non-shared-base
minor, for example a determinant using a row set such as
\[
(c_2,c_5,c_{14},c_{17})
\]
or
\[
(c_2,c_8,c_{11},c_{14}),
\]
and test whether it cuts the component (12).

The next useful theorem should be one of:

1. prove
   \[
   \operatorname{codim}
   \{\operatorname{rank}D\mathcal J_{\rm full}<4\}\ge3;
   \]
2. classify the genuine codimension-three components of the full
   determinantal ideal;
3. find a small regular set of non-shared-base minors defining a
   codimension-three superset of the true rank-drop locus.

This is the correct exact-jet successor for the shortest-theta exceptional
branch.

No global STATUS/HANDOFF edit is made.
