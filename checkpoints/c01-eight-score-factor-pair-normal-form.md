# C01 checkpoint — quotient-factor completion of the aligned eight-score divisor chart

**Status: PROVED strengthened exact normal form.  The aligned two-center heavy-derivative parallelogram is encoded by eight affine-translated products, each split into a factor pair, with outside-mask prime support disjoint across every two different score cells.  Scalar eighth remains OPEN at coupling the mod-q derivative equations to this exact factor-pair system.**

The current aligned object has four genuine exact-\(h\) records with upper
pair scores

\[
S,\qquad S+U,\qquad S+V,\qquad S+U+V,
\]

where

\[
U,V,U\pm V\not\equiv0\pmod q
\]

on the retained generic chart, and each record also has its lower pair score
obtained by subtracting \(h\).

Let

\[
\Lambda(T)=A T+B,
\qquad
A=27a^2\ne0.
\]

The previous eight-divisor chart keeps one transformed pair sum

\[
d_{r,\epsilon}
\mid
\Lambda(S+r-\epsilon h),
\]

for

\[
r\in\{0,U,V,U+V\},
\qquad
\epsilon\in\{0,1\}.
\]

This checkpoint adds the exact quotient

\[
\boxed{
m_{r,\epsilon}
=
\frac{\Lambda(S+r-\epsilon h)}
     {d_{r,\epsilon}}
\in\mathbf Z.
}
\tag{1}
\]

Then every score cell is represented by one exact factor pair

\[
\boxed{
d_{r,\epsilon}\,m_{r,\epsilon}
=
L+c_{r,\epsilon},
}
\tag{2}
\]

where

\[
L:=\Lambda(S),
\qquad
c_{r,\epsilon}:=A(r-\epsilon h).
\]

All eight shifts \(c_{r,\epsilon}\) are pairwise distinct on the retained
q-column chart.

The binary root discriminant simplifies to

\[
\boxed{
3\Delta_{r,\epsilon}^2
=
4m_{r,\epsilon}
-
d_{r,\epsilon}^2
-
4\kappa.
}
\tag{3}
\]

Thus the varying exact score \(S\) disappears completely from the root
reconstruction once the common product base \(L\) is retained.

More importantly, the fixed-support coprimality extends from the eight
divisor coordinates to **all sixteen factor coordinates**:

> if \(i\ne j\) are two different score cells, and
> \[
> x_i\in\{d_i,m_i\},
> \qquad
> x_j\in\{d_j,m_j\},
> \]
> then
> \[
> \boxed{
> \gcd(x_i,x_j)\mid(c_i-c_j).
> }
> \tag{4}
> \]

Hence, outside the one fixed polynomial-height mask

\[
\boxed{
\mathfrak M_{\rm fac}
=
\prod_{i<j}(c_i-c_j),
}
\tag{5}
\]

no prime occurs in factor coordinates belonging to two different score
cells.

A prime may divide both \(d_i\) and \(m_i\) **inside the same cell**; that is
the only allowed outside-mask sharing.

This is the natural exact coordinate system for any future
modular-to-integer lift.

---

## 1. Eight affine-translated products

Index the score cells by

\[
i=(r,\epsilon),
\qquad
r\in\{0,U,V,U+V\},
\quad
\epsilon\in\{0,1\}.
\]

Put

\[
T_i=S+r-\epsilon h.
\]

Then

\[
\Lambda(T_i)
=
\Lambda(S)+A(r-\epsilon h)
=
L+c_i.
\]

By the binary-pair divisor identity,

\[
d_i\mid L+c_i.
\]

Define

\[
m_i=(L+c_i)/d_i.
\]

This proves

\[
d_i m_i=L+c_i.
\]

The four horizontal / vertical exact score relations are now just product
differences.  For example,

\[
d_{U,0}m_{U,0}-d_{0,0}m_{0,0}=AU,
\]

\[
d_{0,0}m_{0,0}-d_{0,1}m_{0,1}=Ah,
\]

\[
d_{U+V,0}m_{U+V,0}-d_{U,0}m_{U,0}=AV,
\]

and every other relation is obtained by addition.

So the whole exact score parallelogram is a two-dimensional affine grid in
the **products** \(d_i m_i\).

---

## 2. Discriminant reconstruction loses the quotient \(\Lambda/d\)

For one binary pair with transformed sum \(d\), the existing formula is

\[
\Delta^2
=
\frac{4\Lambda/d-d^2-4\kappa}{3}.
\]

With

\[
m=\Lambda/d,
\]

this becomes exactly (3):

\[
3\Delta^2=4m-d^2-4\kappa.
\]

Hence, after a finite orientation choice,

\[
X=\frac{d+\Delta}{2},
\qquad
Y=\frac{d-\Delta}{2}.
\tag{6}
\]

Every physical root in the four-record parallelogram is therefore a
bounded-degree expression in one factor pair \((d_i,m_i)\) and one square
root satisfying (3).

No division by the varying score \(S\) remains.

---

## 3. Cross-cell gcd for divisor versus divisor

If

\[
g\mid d_i,\qquad g\mid d_j,
\]

then \(g\) divides both products

\[
d_i m_i=L+c_i,
\qquad
d_j m_j=L+c_j.
\]

Therefore

\[
g\mid c_i-c_j.
\]

This recovers the previous eight-divisor gcd ledger.

---

## 4. Cross-cell gcd for quotient versus quotient

If

\[
g\mid m_i,\qquad g\mid m_j,
\]

then again

\[
g\mid d_i m_i=L+c_i,
\]

\[
g\mid d_j m_j=L+c_j,
\]

so

\[
\boxed{
g\mid c_i-c_j.
}
\tag{7}
\]

Thus the quotient factors inherit the same fixed-support pairwise
coprimality.

---

## 5. Cross-cell gcd for divisor versus quotient

If

\[
g\mid d_i,\qquad g\mid m_j,
\qquad i\ne j,
\]

then

\[
g\mid L+c_i
\]

from \(d_i\mid L+c_i\), and

\[
g\mid L+c_j
\]

because \(m_j\mid L+c_j\).

Hence

\[
\boxed{
g\mid c_i-c_j.
}
\tag{8}
\]

The same argument holds with \(d,m\) interchanged.

Combining Sections 3--5 proves (4).

---

## 6. The fixed factor mask is nonzero

The shifts are

\[
c_{r,\epsilon}=A(r-\epsilon h).
\]

If

\[
(r,\epsilon)\ne(r',\epsilon'),
\]

then

\[
c_{r',\epsilon'}-c_{r,\epsilon}
=
A\bigl[
(r'-r)-(\epsilon'-\epsilon)h
\bigr].
\tag{9}
\]

The retained q-column conditions give

\[
r'-r\not\equiv0\pmod q
\]

whenever \(r\ne r'\), while

\[
q\mid h.
\]

So (9) is nonzero modulo q in that case.

If \(r=r'\) and \(\epsilon\ne\epsilon'\), the difference is

\[
\pm Ah\ne0.
\]

Thus

\[
\boxed{
\mathfrak M_{\rm fac}\ne0.
}
\]

It has polynomial height because there are only \(28\) fixed factors.

---

## 7. q-unit cleanup propagates to all sixteen coordinates

C04/C02 already prove that after deleting the unique zero-\(\Lambda\)
q-column,

\[
q\nmid \Lambda(T_i)
\]

for every retained score cell.

Since

\[
d_i m_i=\Lambda(T_i),
\]

we obtain simultaneously

\[
\boxed{
q\nmid d_i,
\qquad
q\nmid m_i
}
\tag{10}
\]

for all eight cells.

Thus the active native prime q appears in none of the sixteen individual
factor coordinates, even though q divides the formal mask through the
upper/lower differences \(h\).

This sharpens the modulus audit:

- q cannot be blamed on a q-divisible divisor/quotient coordinate;
- but the derivative equations are still only congruences mod q, so
  outside-mask integer prime support does not by itself lift them to exact
  equalities.

---

## 8. Exact two-center derivative system in factor-pair coordinates

For the horizontal edge

\[
r=0\longrightarrow U
\]

the target roots are reconstructed from the four factor pairs

\[
(d_{0,0},m_{0,0}),
\quad
(d_{0,1},m_{0,1}),
\quad
(d_{U,0},m_{U,0}),
\quad
(d_{U,1},m_{U,1})
\]

using (3),(6).

The first fixed center \(e_0\) imposes

\[
\partial_UF_{e_0}=b
\quad\text{in }G_q.
\]

The translated horizontal edge

\[
V\longrightarrow U+V
\]

uses the other four factor pairs and the second fixed center \(f\), with

\[
\partial_UF_f=b.
\]

So the strongest current P0 is a bounded-degree mod-q system on

\[
\boxed{
\{(d_i,m_i,\Delta_i)\}_{i=1}^8
}
\]

subject to

\[
d_i m_i=L+c_i,
\]

\[
3\Delta_i^2=4m_i-d_i^2-4\kappa,
\]

the two fixed derivative equations, and the cross-cell prime-support ledger
(4).

---

## 9. Why this form is useful

The previous divisor chart still carried the varying score through
\(\Lambda(S)/d\).

The factor-pair chart separates the roles cleanly:

- **exact additive structure** lives in the products \(d_i m_i=L+c_i\);
- **binary cubic geometry** lives in the conics
  \[
  3\Delta_i^2=4m_i-d_i^2-4\kappa;
  \]
- **private integer prime support** is separated by score cell;
- **native harmonic information** is confined to the two mod-q derivative
  equations.

This is the correct starting point for either

1. deriving a genuine exact divisibility from the derivative formulas; or
2. proving that a rich mod-q derivative component plus the translated
   product grid must lift to one characteristic-zero carrier.

No global STATUS.md / HANDOFF.md edit is made.
