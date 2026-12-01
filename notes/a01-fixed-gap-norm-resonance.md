# A01 — fixed pair-gap norm classification and the resonant-gap exit

Status: **PROVED.**  The unrestricted scalar eighth remains OPEN.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and fix a nonzero scalar level
\[
t=P(x)-P(y)-P(z)+P(w).
\]
Put
\[
j=x-y,\qquad j'=z-w.
\]
The first-prime residual has \(j,j'\ne0\), but the algebra below only
needs nonzero gaps.

## 1. Exact completed-square equation

For a pair with gap \(j\), put
\[
Y=3a(x+y)+2b.
\]
The elementary identity
\[
12a(P(x)-P(y))
=
j\left[
Y^2+(12ac-4b^2)+3a^2j^2
\right]
\tag{1}
\]
follows by expanding \(x+y\) and \(x-y\).

For the second pair put
\[
W=3a(z+w)+2b,\qquad C_0=12ac-4b^2.
\]
Subtracting the two pair scores gives the exact binary quadratic equation
\[
\boxed{
jY^2-j'W^2
=
K(t,j,j'),
}
\tag{2}
\]
where
\[
\boxed{
K(t,j,j')
=
12at-3a^2(j^3-j'^3)-C_0(j-j').
}
\tag{3}
\]

Thus every fixed pair-gap fibre is a binary norm equation.

## 2. Nonresonant fixed gap pairs are divisor-thin

If
\[
K(t,j,j')\ne0,
\]
then the number of integer pairs \((Y,W)\) of polynomial height in \(M\)
solving (2) is
\[
O_{P,\eta}(M^\eta),
\tag{4}
\]
uniformly in the nonzero gaps.

A standard uniform proof is as follows.  Multiply (2) by \(j\):
\[
(jY)^2-jj'W^2=jK.
\tag{5}
\]
If \(jj'\) is a square, this factors over the integers and the ordinary
divisor bound applies.  Otherwise remove the square part of \(jj'\) and
view the left side as the norm of an algebraic integer in the associated
real quadratic field.  The number of integral ideals of the prescribed
nonzero norm is divisor-bounded: each rational prime supplies at most two
prime ideals above it.  For one principal ideal, generators differ by a
unit; inside polynomial height there are only \(O(\log M)\) relevant
powers of a fundamental unit, since every nontrivial real quadratic unit
has absolute value bounded away from one by an absolute constant.
Passing between the quadratic order in (5) and the maximal order costs
only divisor-many local choices.  All factors are \(M^{O_P(1)}\), so
(4) follows after rescaling \(\eta\).

The linear changes
\[
Y=3a(x+y)+2b,\qquad j=x-y
\]
and their primed analogues recover the four endpoints uniquely.
Consequently
\[
\boxed{
m_{t,j,j'}\ll_{P,\eta}M^\eta
\quad\text{whenever }K(t,j,j')\ne0.
}
\tag{6}
\]

This is a pointwise statement, stronger than the earlier average
\(\sum m_{t,j,j'}^2\ll M^\eta n^4\) on the nonresonant gap pairs.

## 3. The only heavy fixed-gap possibility is a homogeneous resonance

Suppose
\[
K(t,j,j')=0.
\]
Then
\[
jY^2=j'W^2.
\tag{7}
\]
For fixed \(j,j'\), either there are only \(O(1)\) solutions or the ratio
\(j/j'\) is a rational square of the correct sign.  In the latter case
\((Y,W)\) lies on at most two rational lines through the origin.
Since the endpoints are affine-linear functions of \(Y,W\), each such
line contains at most \(n\) actual records: choose one endpoint in \(A\),
and all the other coordinates are determined.

Thus a resonant fixed gap pair contains at most
\[
O(n)
\tag{8}
\]
actual records.

The crucial point is that there are only divisor-many resonant gap pairs
on one nonzero scalar level.

## 4. Resonant gap pairs are divisor-many at fixed \(t\)

Write
\[
h=j-j',\qquad s=j+j'.
\]
Since
\[
j^2+jj'+j'^2=\frac{3s^2+h^2}{4},
\]
the equation \(K=0\) is
\[
\boxed{
48at
=
h\left[
9a^2s^2+3a^2h^2+4C_0
\right].
}
\tag{9}
\]
Because \(t\ne0\), one cannot have \(h=0\).  Hence
\[
\boxed{h\mid48at.}\tag{10}
\]
There are \(O_{P,\eta}(M^\eta)\) possible signed values of \(h\), since
\(|t|\ll_PM^3\).  For a fixed \(h\), (9) determines \(s^2\), hence gives
at most two integer values of \(s\), and therefore at most two gap pairs
\[
j=(s+h)/2,\qquad j'=(s-h)/2.
\]

So
\[
\boxed{
\#\{(j,j'):K(t,j,j')=0\}
\ll_{P,\eta}M^\eta.
}
\tag{11}
\]

Combining (8) and (11),
\[
\boxed{
\sum_{\substack{j,j'\\K(t,j,j')=0}}
m_{t,j,j'}
\ll_{P,\eta}M^\eta n
}
\tag{12}
\]
for every fixed nonzero scalar level \(t\).

Thus the entire homogeneous fixed-gap resonance already has the desired
pointwise linear scale.

## 5. Consequence for A01

After deleting the resonant contribution (12), every surviving exact
gap-pair fibre at a nonzero scalar level is divisor-thin by (6).

Therefore any remaining large active-row count or large fixed level must
come from **many distinct nonresonant gap pairs**, not from a hidden
one-parameter family inside one pair-gap cell.

This sharply narrows the row theorem:

> prove that one exact translation cannot occupy too many distinct
> first-prime score rows while simultaneously using many distinct
> nonresonant gap pairs.

The obstruction is now genuinely cross-cell; all single-cell
multiplicity mechanisms have been classified.
