# No-go: the rooted secant-Haar contraction does not imply an \(S_4\) / rectangle bound

Date: 2026-12-04.  This is a proof-order guardrail for the rational-Haar
entropy transfer.  The rooted \(S_2\) theorem is genuine; the corresponding
two-anchor \(S_4\) fibre is a different arithmetic problem.

Fix three distinct shifts and write

\[
 P_\Lambda(X)=\prod_{\nu=1}^3(X+\lambda_\nu),\qquad
 \Xi(s)=[P_\Lambda(s)].
\]

For one fixed source moment point \(E\), a fixed squareclass
\(\Xi(s(E,F))\) leaves only \(M^{o(1)}\) physical targets \(F\).  This is
the input behind the dimension-free Hilbert row contraction.

## 1. What the fourth Haar moment actually asks

For the scalar kernel

\[
 K_\chi(E,F)=\chi(P_\Lambda(s(E,F))),
\]

a rectangle term indexed by \(E_1,E_2,F_1,F_2\) survives rational
quadratic Haar averaging exactly when

\[
 \boxed{
  \Xi(s(E_1,F_1))\,
  \Xi(s(E_1,F_2))\,
  \Xi(s(E_2,F_1))\,
  \Xi(s(E_2,F_2))
   =1.
 }                                                                      \tag{1}
\]

After fixing \(E_1,E_2,F_1\), condition (1) prescribes only the
**product class**

\[
 \boxed{
   \Xi(s(E_1,F_2))\Xi(s(E_2,F_2))=\Delta
 }                                                                      \tag{2}
\]

for one known squareclass \(\Delta\).

It does not prescribe either factor separately.  Therefore the one-anchor
fibre theorem cannot be applied twice.

## 2. The algebraic dimension is genuinely different

Write the two fixed anchors as rational moment points

\[
 E_i=(x_i,y_i)
\]

in the \((d,\rho)\)-plane and let the unread target be \(F=(x,y)\).  Then

\[
 s_i(F)=\frac{y-y_i}{x-x_i}.
\]

After clearing the fixed denominators, (2) is represented over the
squareclass \(D\) by

\[
 Z^2
 =
 D\,
 P_\Lambda\!\left(\frac{y-y_1}{x-x_1}\right)
 P_\Lambda\!\left(\frac{y-y_2}{x-x_2}\right).                            \tag{3}
\]

Equation (3) is one equation in the three variables \((x,y,Z)\).  Over the
algebraic closure it defines a surface, generically of dimension two.
Its projection to the \((x,y)\)-plane is dominant away from the poles and
zeros: every generic \((x,y)\) has a square root in the algebraic closure.

This is completely different from the one-anchor equation

\[
 Z^2=D\,P_\Lambda(s),
\]

which is a genus-one curve in the single rational variable \(s\) and is
paid by the uniform rational two-torsion point theorem.

Consequently no one-dimensional elliptic point bound can be reused on
(3) without an additional physical relation cutting the target moment
point to a curve.

## 3. Why existing fixed-product theorems do not automatically apply

The repository contains strong fixed-product and Möbius fibre theorems for
special virtual invariants \(J(a)\).  Those arguments exploit that each
factor is a univariate bounded-degree rational function of its own integer
parameter, with rigid numerator/pole factorization.

Here the two factors in (2)

\[
 P_\Lambda(s_1(F)),\qquad P_\Lambda(s_2(F))
\]

are two rational functions of the **same two-dimensional target moment
point**.  Their product does not separate into independent univariate
integer variables from the current secant interface.

Therefore a citation to a generic “fixed product of two rational values”
lemma is insufficient.  One must first supply a lawful physical
one-dimensional parametrization or another exact equation.

## 4. What would make \(S_4\) payable

Any one of the following additional inputs would be enough to restart a
curve argument:

1. a fixed exact level/prefix theorem placing the target moment points on a
   bounded-degree characteristic-zero curve independent of the final target;
2. a genuine third-record determinant/resultant which adds a second
   algebraic equation to (3);
3. a B09/C4 transition restriction fixing enough of
   \((A,m,p_0,\sigma)\) that the target becomes one-dimensional;
4. an independent two-anchor arithmetic theorem proving directly that one
   product squareclass in (2) has subpower physical fibre.

Without such an input, the only proved rational-Haar statement is the
rooted \(S_2\) / Hilbert row contraction.  It must not be promoted to a
fourth-Schatten or rectangle upper by formal character orthogonality alone.

## 5. Consequence for the current bridge

The present entropy branch has therefore reached a sharp division:

- \(S_2\): paid, dimension-free, with exact original weights allowed in the
  Hilbert coefficients;
- \(S_4\): open and genuinely two-anchor;
- native-B09 versus rational-Haar character intertwining: also open.

The highest-value successors are precisely the multi-record objects
identified by the incidence-closure branch, because they can provide the
extra physical equation missing from (3).

Main scalar eighth remains OPEN.
