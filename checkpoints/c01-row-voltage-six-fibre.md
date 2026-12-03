# C01 checkpoint — fixed row plus multi-level triangle voltage has absolute closing fibre

**Status: PROVED six-fibre theorem on the clean triangle carrier. Scalar eighth remains OPEN.**

C04 proves that for a clean ordered two-chord prefix
\[
c_1=(X_1,Y_1),\qquad c_2=(X_2,Y_2),
\]
and a prescribed multi-level triangle voltage \(H\), the physical closing
chord \(c_3\) has at most \(4n\) possibilities.

The remaining factor \(n\) comes from allowing the first endpoint \(X_3\)
to vary freely.

On the actual same-prime row-coloured carrier there is a natural second
coordinate: the genuine first-prime chord row
\[
g=P(X_3)-P(Y_3)\pmod p.
\]

This checkpoint proves:

> Fix a clean prefix \(c_1,c_2\), a voltage \(H\), and one nonzero row
> value \(g\in\mathbf F_p^\times\). Then there are at most
> \[
> \boxed{6}
> \]
> geometric closing chords \(c_3=(X_3,Y_3)\) satisfying both the row
> equation and the triangle-voltage equation.

No character cancellation is used.

---

## 1. Chord coordinates

Work over the algebraic closure of one good prime field, with
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For one chord write
\[
J=X-Y,\qquad W=P(X)-P(Y).
\]

Fix a clean prefix
\[
c_i=(X_i,Y_i),\qquad
J_i=X_i-Y_i,\qquad
W_i=P(X_i)-P(Y_i),
\quad i=1,2,
\]
with
\[
\boxed{
J_1\ne J_2,\qquad
W_1\ne W_2,\qquad
X_1\ne X_2.
}
\tag{1}
\]

Let the closing chord be
\[
c=(X,Y),\qquad J=X-Y,\qquad W=P(X)-P(Y).
\]

---

## 2. Row curve is absolutely irreducible for nonzero g

Fix
\[
\boxed{W=g\ne0.}
\tag{2}
\]

Since \(Y=X-J\), the row curve is
\[
\boxed{
F_g(X,J)
=
P(X)-P(X-J)-g
=0.
}
\tag{3}
\]

As a polynomial in \(X\), \(F_g\) is quadratic. Its leading coefficient is
\[
3aJ.
\]

For the depressed cubic the discriminant is, up to a nonzero scalar,
\[
J\left(J^3+\kappa_1J^2+\kappa_2J+\kappa_3 g\right),
\]
and for a general cubic an affine change of \(X\) gives the same
square-class conclusion.

The key point is that because
\[
g\ne0,
\]
the factor \(J\) occurs to odd multiplicity and does not divide the
complementary cubic factor. Hence the discriminant is not a square in
\[
\overline{\mathbf F}_p(J).
\]

Therefore the quadratic in \(X\) is irreducible over
\[
\overline{\mathbf F}_p(J),
\]
and Gauss's lemma gives
\[
\boxed{
F_g(X,J)
\text{ absolutely irreducible of total degree }3.
}
\tag{4}
\]

Equivalently, after depressing \(P\) explicitly,
\[
F_g
=
a\left(3X^2J-3XJ^2+J^3\right)
+\text{lower terms}
-g,
\]
and its quadratic discriminant has a simple \(J\)-factor at \(J=0\)
because \(g\ne0\).

---

## 3. Triangle voltage equation becomes quadratic after W=g is fixed

C04's exact triangle factorization is
\[
\mathcal H(c_1,c_2,c)
=
\frac{A(c)B(c)}
{(J_1-J_2)(J_2-J)(J-J_1)},
\tag{5}
\]
where
\[
A(c)
=
\det
\begin{pmatrix}
X_1&J_1&1\\
X_2&J_2&1\\
X&J&1
\end{pmatrix},
\tag{6}
\]
\[
B(c)
=
\det
\begin{pmatrix}
J_1&W_1&1\\
J_2&W_2&1\\
J&W&1
\end{pmatrix}.
\tag{7}
\]

Fix
\[
\mathcal H=H.
\]

After clearing denominators:
\[
\boxed{
A(c)B(c)
-
H(J_1-J_2)(J_2-J)(J-J_1)
=0.
}
\tag{8}
\]

Now impose \(W=g\).

Then both \(A\) and \(B\) are affine-linear in \((X,J)\):
\[
A
=
(J_1-J_2)X
+
(X_2-X_1)J
+
A_0,
\tag{9}
\]
and
\[
B
=
(W_1-W_2)J
+
B_0(g).
\tag{10}
\]

Thus (8) is one polynomial
\[
\boxed{
G_{H,g}(X,J)=0
}
\tag{11}
\]
of total degree at most two.

Most importantly, its \(XJ\)-coefficient is
\[
\boxed{
[JX]\,G_{H,g}
=
(J_1-J_2)(W_1-W_2)\ne0
}
\tag{12}
\]
by the clean prefix assumptions (1).

Hence
\[
\boxed{
G_{H,g}\not\equiv0.
}
\tag{13}
\]

---

## 4. No common component

The row curve \(F_g\) is irreducible of degree three by (4).

The voltage curve \(G_{H,g}\) is a nonzero polynomial of degree at most
two by (11)--(13).

Therefore they cannot share a positive-dimensional irreducible component:
an irreducible cubic cannot divide a nonzero quadratic.

Thus
\[
\boxed{
\gcd_{\overline{\mathbf F}_p}(F_g,G_{H,g})=1.
}
\tag{14}
\]

---

## 5. Bézout

Bézout now gives
\[
\#\{
(X,J):
F_g(X,J)=G_{H,g}(X,J)=0
\}
\le
3\cdot2
=
\boxed{6}.
\tag{15}
\]

Every solution determines
\[
Y=X-J.
\]

Therefore:
\[
\boxed{
\#\{
c_3:
\mathcal H(c_1,c_2,c_3)=H,\;
W(c_3)=g
\}
\le6.
}
\tag{16}
\]

Endpoint-disjointness, distinct-gap restrictions, A02/B03 codes and the
physical root-set restriction only delete solutions.

On the first-prime root core the same statement holds for actual physical
closing chords up to the standard \(M^{o(1)}\) lift factor.

---

## 6. Weighted row-voltage incidence consequence

For one fixed clean prefix define the physical incidence multiplicity
\[
m(g,H)
=
\#\{
c_3:
W(c_3)=g,\;
\mathcal H(c_1,c_2,c_3)=H
\}.
\]

Then
\[
\boxed{
m(g,H)\le6M^{o(1)}.
}
\tag{17}
\]

If closing chords in row \(g\) carry the genuine reciprocal row amplitude
\[
N_g^{-1/2},
\]
the prefix-specific row-to-voltage matrix
\[
R(g,H)=\frac{m(g,H)}{\sqrt{N_g}}
\]
has pointwise entries
\[
|R(g,H)|
\le
\frac{6M^{o(1)}}{\sqrt{N_g}}.
\]

The theorem does not yet sum all \(H\)-values or all rows for free. Its
purpose is narrower:

\[
\boxed{
\text{the factor }n\text{ in the fixed-voltage closing fibre disappears
once the genuine row colour is retained.}
}
\]

Thus the remaining cycle-carrier obstruction is again the harmonic-row
aggregation, not a physical closing multiplicity.

---

## 7. Interface with the current C03/C06 frontier

C03 checkpoint 43 reduces the positive two-port carrier to
\[
B_t^2H_p(t)^2,
\qquad
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

Checkpoint (16) explains why the same harmonic quantity is also the only
load left in the non-coboundary triangle-voltage route:

- fixed prefix;
- fixed voltage;
- fixed row

has absolute physical fibre.

So no additional \(n\)-sized geometric fibre remains after row colour is
kept.

The exact successor is therefore not another closing-fibre theorem. It is
a signed or cycle-level estimate that sums the bounded row-voltage cells
with the true \(1/N_g\) weights.

No global STATUS.md or HANDOFF.md edit is made.
