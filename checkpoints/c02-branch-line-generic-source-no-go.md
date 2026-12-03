# C02 checkpoint — branch-line one-port cylinders are nongeneric in the physical source chord

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED exact genericity certificate: the branch-line exceptional-normal phenomenon is supported on a proper algebraic source-chord locus. Scalar eighth remains OPEN on that proper exceptional source locus and the label-dispersed branches.

Continue c02-one-port-critical-cylinder-branch-lines.md.

For a fixed live source chord
\[
c=(x,y),
\qquad x\ne y,
\]
let
\[
F_c(A,q)
=
\bigl(
\zeta_c(A,q),\theta_c(A,q)
\bigr)
\]
be the finite target-label map.

A one-port scalar critical curve can exist only if some irreducible ramification component is mapped into a line. Equivalently, on that component the projective branch-line normal slope
\[
\boxed{
R_c(A,q)
=
-\frac{\partial_q\theta_c(A,q)}
{\partial_q\zeta_c(A,q)}
}
\tag{1}
\]
is constant.

Let
\[
H_c(A,q)=0
\]
be a ramification component. The slope is constant on \(H_c\) only if \(H_c\) divides the tangential derivative numerator
\[
\boxed{
T_c
=
H_{c,q}\,\partial_A R_c
-
H_{c,A}\,\partial_q R_c.
}
\tag{2}
\]

An exact witness shows this divisibility does not hold generically.

Take
\[
\boxed{
P(X)=X^3,
\qquad
c=(5,3).
}
\tag{3}
\]

For this source:

1. after clearing only the standard live denominators, the ramification numerator has one primitive residual factor
   \[
   \boxed{
   H(A,q)
   }
   \]
   of total degree \(11\);

2. exact factorization over \(\mathbf Q[A,q]\) leaves this residual irreducible;

3. for the slope (1), exact polynomial gcd gives
   \[
   \boxed{
   \gcd_{\mathbf Q[A,q]}(H,T)=1.
   }
   \tag{4}
   \]

Therefore the witness source has **no** live ramification component on which the branch-line normal slope is constant.

Hence it has no one-port critical curve for any nonzero scalar combination
\[
\alpha\zeta+\beta\theta.
\]

Since the ramification polynomial, slope, tangential derivative, and all required gcd/subresultant conditions depend algebraically on
\[
(x,y,\kappa),
\]
the source parameters for which a branch-line component exists form a proper algebraic exceptional locus
\[
\boxed{
\mathcal E_{\rm line}
\subsetneq
\{(x,y,\kappa):x\ne y\}.
}
\tag{5}
\]

For every source chord outside \(\mathcal E_{\rm line}\),
\[
\boxed{
\text{there are no one-port critical cylinders at all.}
}
\tag{6}
\]

Thus the finite branch-line menu from the previous checkpoint is itself a nongeneric source phenomenon.

---

## 1. Ramification slope criterion

Suppose an irreducible live ramification curve
\[
C=\{H=0\}
\]
is the source of a critical scalar combination
\[
G_{\alpha,\beta}
=
\alpha\zeta+\beta\theta.
\]

Along \(C\),
\[
dG_{\alpha,\beta}=0.
\]

If \(\beta\ne0\), then wherever \(\partial_q\zeta\ne0\),
\[
-\frac{\partial_q\theta}{\partial_q\zeta}
=
\frac{\alpha}{\beta}
\]
is constant on \(C\).

If \(\beta=0\), then \(\partial_q\zeta=0\) on \(C\); this is included by using the projective slope
\[
[\partial_q\theta:\partial_q\zeta]\in\mathbf P^1.
\]

So a branch-line component forces the projective slope to be constant on the ramification component.

For an affine chart with finite slope this is equivalent to
\[
H\mid T
\]
with \(T\) from (2).

The infinite-slope chart is treated symmetrically by interchanging \(\zeta,\theta\).

---

## 2. Exact witness

Set
\[
x=5,\qquad y=3,\qquad \kappa=0.
\]

With target chord
\[
(A,A-q),
\]
compute the genuine physical functions
\[
\zeta(A,q),\qquad\theta(A,q).
\]

The ramification numerator is
\[
\operatorname{num}
\left(
\partial_A\zeta\,\partial_q\theta
-
\partial_q\zeta\,\partial_A\theta
\right).
\]

After removing only nonzero scalar units, exact factorization over
\[
\mathbf Q[A,q]
\]
returns one residual polynomial
\[
H(A,q)
\]
with
\[
\boxed{\deg_{\rm tot}H=11}
\]
and exponent one.

No further polynomial factor occurs.

Now put
\[
R=-\frac{\partial_q\theta}{\partial_q\zeta}
=\frac{N_R}{D_R}
\]
in reduced form.

Form the exact numerator of the tangential derivative
\[
H_q R_A-H_A R_q.
\]

Euclidean polynomial gcd gives
\[
\boxed{
\gcd(H,T)=1.
}
\]

Thus the unique live residual ramification component does not have constant finite slope.

The same exact calculation on the reciprocal slope excludes the infinite-slope possibility.

---

## 3. Algebraicity of the exceptional source condition

All coefficients of the cleared ramification polynomial are polynomial functions of
\[
x,y,\kappa.
\]

The existence of a branch-line component means that, after some factorization of the ramification polynomial, one nonconstant factor also divides a tangential-slope numerator.

This is a common-factor condition.

It is detected by vanishing of finitely many subresultant minors after homogenization and finite chart splitting.

Therefore the set of source parameters satisfying it is Zariski closed after adjoining the standard denominator/repeated-root charts.

The witness (3)--(4) shows this closed set is not the whole source parameter space.

Hence (5).

---

## 4. Consequence for CP94-A and mixed-center rank drop

The previous ledger had one possible higher-dimensional score-free carrier:

\[
\operatorname{Crit}(G_{\alpha,\beta})
\times
\mathbf A^1_{\rm other\ port}.
\]

For a source chord outside
\[
\mathcal E_{\rm line},
\]
this object does not exist.

So for a generic fixed physical center:

- score-bearing scalar critical sets are curve-scale;
- genuine two-port score-free surfaces are absent;
- vertical planes are root-private-small;
- one-port score-free cylinders are absent.

Therefore every power-rich fixed-normal algebraic residue is curve-scale and already in the terminal-curve payment format.

Only centers whose relevant source port lies in the proper algebraic set
\[
\mathcal E_{\rm line}
\]
need any additional branch-line analysis.

---

## 5. What remains

This checkpoint does not yet prove that a synchronized heavy-center pool cannot concentrate on
\[
\mathcal E_{\rm line}.
\]

The next legal options are:

1. show a power-rich family of physical center chords on
   \[
   \mathcal E_{\rm line}
   \]
   is itself a paid bounded-degree characteristic-zero carrier;

2. compute the exceptional source locus explicitly and identify repeated/reflection/zero-phase factors;

3. use the existence of two distinct heavy centers with the same derivative state to show they cannot both lie on the same exceptional branch-line locus unless a lower-complexity carrier is already present.

No operator claim is involved.

No global status or handoff file is edited.
