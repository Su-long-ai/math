# C01 checkpoint — the symmetric-completion \(\ell^{4/3}\) HBL bound is sharp

**Status: PROVED sharpness / route termination for completion-only improvements. Scalar eighth remains OPEN.**

The preceding checkpoint uses the cyclically symmetric CP33 theorem to prove
\[
\mathcal W_{\rm hol}
\ll
M^{o(1)}
J_t^2
\left(\sum_qm_q^{4/3}\right)^3
\le
M^{o(1)}A_t^2J_t^3.
\]

A natural next attempt is to iterate the same four closing-edge bounds and
try to replace another factor of \(A_t\) by \(J_t\).

That cannot follow from bounded three-coordinate completion alone.

The \(\ell^{4/3}\) HBL inequality is exactly sharp already for a Latin-cube
relation with **unique** fourth completion in every position.  The same model
saturates the repeated-center two-port scaling
\[
J_t^2\left(\sum m^{4/3}\right)^3.
\]

Thus any further power gain must use genuine physical structure beyond CP33:

- synchronized CRT origin;
- common exact level;
- native character / voltage;
- boundary-root ownership;
- or another algebraic relation among the four outer records.

No further abstract “use the fourth closing direction too” argument can
improve the exponents.

---

## 1. The sharp four-variable relation

Let
\[
G=\mathbf Z/N\mathbf Z
\]
and define
\[
\mathcal R
=
\{(x_1,x_2,x_3,x_4)\in G^4:
x_1+x_2+x_3+x_4=0\}.
\tag{1}
\]

Fix any three coordinates.  The fourth is uniquely determined.  Hence the
three-coordinate fibre degree is
\[
\boxed{D=1}
\tag{2}
\]
in **every** position.

The relation has
\[
\boxed{|\mathcal R|=N^3.}
\tag{3}
\]

Take
\[
f_i\equiv1.
\]

Then the left side of the HBL inequality is
\[
\sum_{\mathcal R}\prod_i f_i
=
N^3.
\tag{4}
\]

For each coordinate,
\[
\sum_{x_i}f_i(x_i)^{4/3}
=
N.
\]
Therefore the right side is
\[
\prod_{i=1}^4N^{3/4}
=
\boxed{N^3.}
\tag{5}
\]

So the entropy/HBL inequality is attained with equality.

---

## 2. Equal weights also saturate the weighted exponent

Now take
\[
f_i\equiv \beta.
\]

The relation mass is
\[
\boxed{
N^3\beta^4.
}
\tag{6}
\]

The \(4/3\)-mass is
\[
L_{4/3}
=
N\beta^{4/3},
\]
hence
\[
L_{4/3}^3
=
\boxed{
N^3\beta^4.
}
\tag{7}
\]

Thus the exponent \(4/3\) and the cube on \(L_{4/3}\) are both sharp even
under:

- exact symmetry among the four positions;
- degree one completion;
- completely uniform weights.

No dyadic irregularity is responsible for the bound.

---

## 3. Repeated-center two-port sharpness

To match the physical two-port bookkeeping, introduce a center set
\[
\mathcal C
\]
of size \(R\), with center mass
\[
m_r=\alpha
\qquad(r\in\mathcal C).
\]

For every ordered center pair
\[
(r,\bar r)
\]
attach an independent copy of the relation (1) on four outer coordinates,
each outer mass \(\beta\).

The exact repeated-center word weight is
\[
\alpha^4\beta^4.
\]

There are
\[
R^2N^3
\]
allowed words, so the total mass is
\[
\boxed{
R^2N^3\alpha^4\beta^4.
}
\tag{8}
\]

For the center masses,
\[
J_{\rm ctr}
=
\sum_r m_r^2
=
R\alpha^2,
\]
so
\[
J_{\rm ctr}^2
=
R^2\alpha^4.
\]

For the outer masses,
\[
\sum_xm_x^{4/3}
=
N\beta^{4/3},
\]
whose cube is
\[
N^3\beta^4.
\]

Hence
\[
\boxed{
\mathcal W
=
J_{\rm ctr}^2
\left(\sum_xm_x^{4/3}\right)^3.
}
\tag{9}
\]

This is exactly the structural form of the CP33 symmetric-completion upper.

---

## 4. The \(A^2J^3\) interpolation is also sharp for flat row weights

Take \(N\) outer records of equal mass
\[
m_x=\beta.
\]

Then
\[
A=N\beta,
\qquad
J=N\beta^2.
\]

Therefore
\[
A^{2/3}J^{1/3}
=
N\beta^{4/3}
=
\sum_xm_x^{4/3}.
\tag{10}
\]

So the interpolation
\[
\sum_xm_x^{4/3}
\le
A^{2/3}J^{1/3}
\]
is also equality.

Consequently
\[
J_{\rm ctr}^2
\left(\sum_xm_x^{4/3}\right)^3
=
J_{\rm ctr}^2A^2J.
\]

When center and outer populations are drawn from the same flat record
family, this is exactly
\[
\boxed{
A^2J^3.
}
\tag{11}
\]

Thus neither the HBL step nor the \(A,J\) interpolation contains an abstract
power slack on the homogeneous complete-book model.

---

## 5. Why repeated applications of CP33 cannot help

Any argument whose only combinatorial input is

> fixing any three edge/outer positions leaves at most \(D\) choices for the
> fourth

must also apply to the Latin-cube model (1).

But that model already has the strongest possible form
\[
D=1
\]
and saturates (1)–(11).

Therefore no universal consequence of four symmetric completion statements
can improve
\[
\prod_i\|f_i\|_{4/3}
\]
to an expression with a strictly smaller homogeneous exponent.

In particular one cannot, from CP33 alone, justify a bound of schematic form
\[
J_t^{3+\eta}A_t^{2-\eta}
\qquad(\eta>0)
\]
uniformly over nonnegative physical weights.

---

## 6. What extra physical input could break the sharp model

The Latin-cube saturator deliberately omits every piece of synchronized
cubic geometry now available on the CRT reservoir.

A strict gain must visibly use at least one of:

1. **same exact q-native level for all book leaves;**
2. **the complete-book origin:** every pair of leaves is a physical
   covariance edge;
3. **boundary ownership:** for fixed outer pair, all boundaries lie among
   at most \(16\) literal root pairs;
4. **the exact C02 cross-code, retained at constant loss;**
5. **the one actual native multiplicative character;**
6. **the genuine relative graph-voltage coordinate;**
7. **a bounded-degree characteristic-zero carrier forced by spectral
   concentration.**

Those are exactly the data absent from (1).

---

## 7. Consequence for the current strictness frontier

The new \(A^2J^3\) bound is the endpoint of the
**completion-only weighted route**.

It is worth retaining because it is strictly stronger than the old
\(J^2A^3\) scalar ledger, but there is no reason to spend more work trying to
iterate the same CP33 closing theorem.

The live problem is now genuinely geometric/spectral:

\[
\boxed{
\text{synchronized complete-book structure}
+
\text{native phase/voltage}
\Longrightarrow
\text{strictness?}
}
\]

or else construct a physical synchronized saturator and terminate that route.

No global STATUS.md or HANDOFF.md edit is made.
