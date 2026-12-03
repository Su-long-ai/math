# C02 checkpoint — exceptional outer conormals have no genuine two-port surface carrier

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED separation/classification of higher-dimensional scalar critical carriers for the CP94-A outer conormal. Scalar eighth remains OPEN only on one-port critical cylinders, curve-scale fibres, and the remaining global operator ledger.

Continue c02-companion-complete-outer-conormal.md.

Fix one physical center e with deterministic source ports

\[
c_1=(x,y_1),\qquad c_2=(x,y_2),
\qquad
j_i=x-y_i\ne0.
\]

Use outer coordinates

\[
s=(A,q_1,q_2)
\]

and the five-coordinate absolute map

\[
\Phi_e(s)
=
\bigl(
C(s),\zeta_1(s),\theta_1(s),\zeta_2(s),\theta_2(s)
\bigr),
\]

where

\[
C(s)=P_\kappa(A-q_1)+P_\kappa(A-q_2).
\]

For a fixed scalar normal

\[
\lambda=(\lambda_0,\lambda_{z1},\lambda_{t1},
\lambda_{z2},\lambda_{t2}),
\]

the scalar conormal function separates exactly:

\[
\boxed{
F_\lambda(A,q_1,q_2)
=
G_1(A,q_1)+G_2(A,q_2),
}
\tag{1}
\]

with

\[
\boxed{
G_i(A,q)
=
\lambda_0 P_\kappa(A-q)
+\lambda_{zi}\zeta(c_i,(A,A-q))
+\lambda_{ti}\theta(c_i,(A,A-q)).
}
\tag{2}
\]

The new structural facts are:

### No globally flat port block

If

\[
\boxed{
\partial_qG_i(A,q)\equiv0
}
\tag{3}
\]

as a rational function of \((A,q)\), then

\[
\boxed{
\lambda_0=\lambda_{zi}=\lambda_{ti}=0.
}
\tag{4}
\]

### No genuine two-port critical surface

Assume \(\lambda\) is not supported on only one port.

Then every irreducible two-dimensional component of

\[
\operatorname{Crit}(F_\lambda)
=
\{\partial_AF_\lambda
=\partial_{q_1}F_\lambda
=\partial_{q_2}F_\lambda=0\}
\]

is a vertical plane

\[
\boxed{
A=A_0.
}
\tag{5}
\]

Such a plane contains at most \(O(1)\) actual records of a root-private synchronized strip, because every record on it uses the same literal physical root \(A_0\).

Therefore:

\[
\boxed{
\text{no power-rich exceptional-normal surface can involve both physical ports.}
}
\tag{6}
\]

The only possible higher-dimensional exceptional-normal carrier is a one-port critical cylinder: \(\lambda_0=0\), one port block vanishes identically, and the remaining scalar one-port function has a positive-dimensional critical locus in its own \((A,q)\)-plane.

Thus the CP94-A exceptional-normal ledger is reduced to:

1. curve-scale two-port critical carriers — already in terminal-curve format;
2. root-private-small vertical planes;
3. one-port critical cylinders.

There is no genuinely two-port surface obstruction left.

---

## 1. One-port formulas

Fix one source chord

\[
c=(x,y),
\qquad
j=x-y\ne0,
\]

and let the target chord be

\[
d=(A,A-q).
\]

Write

\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa.
\]

The genuine weighted voltage is

\[
\zeta(A,q)
=
\bigl(
P_\kappa(x)-P_\kappa(y)
-P_\kappa(A)+P_\kappa(A-q)
\bigr)
\frac{q}{j-q}.
\tag{7}
\]

The B09 quotient phase is

\[
\theta(A,q)
=
\frac{\lambda(A,q)}{\mu(A,q)}
\]

with the integrated physical formulas.

After exact cancellation it can be written

\[
\boxed{
\theta(A,q)
=
\frac{
(x-A)Q_\kappa(x,A)\,N(A,q)
}{
jQ_\kappa(x,y)\,D(A,q)
},
}
\tag{8}
\]

where \(N,D\) are quadratic in \(q\), with leading coefficients

\[
[q^2]N=-j,
\qquad
[q^2]D=A-x.
\tag{9}
\]

Hence

\[
\boxed{
\theta(A,q)
\longrightarrow
\frac{Q_\kappa(x,A)}{Q_\kappa(x,y)}
\quad(q\to\infty).
}
\tag{10}
\]

So \(\theta\) has finite degree-zero growth at infinity.

---

## 2. The quotient phase is regular at the voltage pole

The voltage has the potential pole

\[
q=j.
\]

For the quotient phase, exact substitution in the reduced numerator and denominator gives, up to fixed nonzero source factors,

\[
\boxed{
D(A,j)
=
3j^2(x-A)(y+A)Q_\kappa(x,y),
}
\tag{11}
\]

and

\[
\boxed{
N(A,j)
=
3j(x-A)^2(y+A)Q_\kappa(x,A).
}
\tag{12}
\]

Thus on the live generic chart the quotient phase is regular at

\[
q=j.
\]

In particular it has no pole capable of cancelling the B04 voltage pole there.

By contrast, the residue of the voltage at \(q=j\) is proportional to

\[
j\Bigl(
P_\kappa(x)-P_\kappa(y)
-P_\kappa(A)+P_\kappa(A-j)
\Bigr),
\]

which is not the zero polynomial in \(A\).

Therefore \(\zeta\) has a genuine simple pole along \(q=j\) as a rational function of \((A,q)\).

---

## 3. No globally q-flat scalar port block

Consider

\[
G(A,q)
=
a_0P_\kappa(A-q)
+a_1\zeta(A,q)
+a_2\theta(A,q).
\tag{13}
\]

Suppose

\[
\partial_qG\equiv0.
\]

Then \(G\) is independent of \(q\) as a rational function.

### Step 1: kill the voltage coefficient

At \(q=j\),

- \(P_\kappa(A-q)\) is regular;
- \(\theta(A,q)\) is generically regular by Section 2;
- \(\zeta(A,q)\) has a genuine simple pole.

Hence

\[
\boxed{a_1=0.}
\tag{14}
\]

### Step 2: kill the score coefficient

Now

\[
G(A,q)
=
a_0P_\kappa(A-q)+a_2\theta(A,q).
\]

As \(q\to\infty\),

\[
P_\kappa(A-q)
=
-q^3+O(q^2),
\]

while by (10),

\[
\theta(A,q)=O(1).
\]

A \(q\)-independent rational function cannot contain the cubic term. Therefore

\[
\boxed{a_0=0.}
\tag{15}
\]

### Step 3: kill the quotient-phase coefficient

It remains to show \(\theta\) is not globally \(q\)-constant.

Exact differentiation gives

\[
\operatorname{num}\partial_q\theta
=
(x-A)(y-A)Q_\kappa(x,A)\,R(A,q),
\tag{16}
\]

where \(R\) is quadratic in \(q\), and its leading coefficient is

\[
\boxed{
[q^2]R
=
\kappa+x^2+2xy+2A(x-y).
}
\tag{17}
\]

Since

\[
x-y=j\ne0,
\]

the polynomial (17) is not identically zero in \(A\).

Thus

\[
\partial_q\theta\not\equiv0.
\]

Hence

\[
\boxed{a_2=0.}
\tag{18}
\]

Combining (14)--(18) proves the no-flat-port statement (4).

---

## 4. Separation of the scalar critical equations

From (1),

\[
\partial_{q_1}F_\lambda
=
p_1(A,q_1),
\qquad
\partial_{q_2}F_\lambda
=
p_2(A,q_2),
\tag{19}
\]

where, after clearing live denominators, \(p_1,p_2\) are bounded-degree polynomials in the displayed variables.

Also

\[
\partial_AF_\lambda
=
r_1(A,q_1)+r_2(A,q_2).
\tag{20}
\]

Assume \(\lambda\) is not supported on only one port.

By Section 3 neither \(p_1\) nor \(p_2\) is identically zero.

Let \(Y\) be an irreducible two-dimensional component of the critical set.

Since the ambient outer space has dimension three, \(Y\) is a hypersurface. Let

\[
H(A,q_1,q_2)
\]

be its irreducible defining polynomial.

Then

\[
H\mid p_1(A,q_1)
\]

in

\[
\overline{\mathbf Q}[A,q_1,q_2].
\]

Because \(p_1\) is independent of \(q_2\), irreducibility forces \(H\) to be independent of \(q_2\).

Similarly

\[
H\mid p_2(A,q_2)
\]

forces \(H\) to be independent of \(q_1\).

Therefore

\[
\boxed{
H=H(A).
}
\tag{21}
\]

Over the algebraic closure an irreducible univariate polynomial is linear, so

\[
\boxed{
Y=\{A=A_0\}.
}
\tag{22}
\]

Equation (20) can only delete such planes; it cannot create another two-dimensional component.

This proves (5).

---

## 5. Root privacy pays the vertical planes

The coordinate \(A\) is a literal physical root of the full outer record.

The synchronized strip is root-private: one literal physical root cannot occur in two distinct retained records.

Therefore

\[
\boxed{
\#\{s\in\mathcal B:A(s)=A_0\}\le1
}
\tag{23}
\]

up to the fixed finite role/orientation multiplicity.

Thus a vertical critical plane cannot carry a polynomial fraction of the CP94-A family.

No incidence theorem is needed for this branch.

---

## 6. What happens if one q-derivative vanishes identically

Suppose

\[
p_1\equiv0.
\]

Section 3 gives

\[
\lambda_0=\lambda_{z1}=\lambda_{t1}=0.
\]

Therefore the scalar normal is supported entirely on port 2:

\[
F_\lambda(A,q_1,q_2)
=
G_2(A,q_2),
\]

independent of \(q_1\).

Its critical set is

\[
\boxed{
\operatorname{Crit}(G_2)
\times\mathbf A^1_{q_1}.
}
\tag{24}
\]

The same holds with ports reversed.

Hence every nonvertical higher-dimensional exceptional-normal carrier is exactly a one-port critical cylinder.

This is a much smaller object than an arbitrary outer-record rank-drop hypersurface.

---

## 7. Updated CP94-A exceptional ledger

Combine this checkpoint with the outer conormal theorem.

For a heavy companion-complete fixed derivative fibre:

### Generic relative fibre

A bounded-degree characteristic-zero curve. Power-rich components are already in terminal-curve / cross-prime payment format.

### Generic conormal rank drop

Codimension at least two in the six-dimensional record-pair source.

### Exceptional scalar normal

Its positive-dimensional critical set is one of:

1. a curve — terminal-curve format;
2. a vertical plane \(A=A_0\) — root-private-small;
3. a one-port critical cylinder (24).

Therefore

\[
\boxed{
\text{the only higher-dimensional algebraic residue of CP94-A is one-port again.}
}
\tag{25}
\]

But this one-port residue is now much more specific than the original P0: it is a critical locus of one fixed scalar linear combination of the genuine one-port physical coordinates, not a heavy arbitrary derivative fibre.

This is the correct next local classification target if CP94-A still carries exponent-relevant mass.

No global status or handoff file is edited.
