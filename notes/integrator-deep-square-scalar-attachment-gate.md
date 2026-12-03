# Main integrator — deep-square lift-index overlap requires scalar-attached square primes

**Status: proved arithmetic typing / no-go on the clean cofactor branch. The unrestricted scalar eighth remains OPEN.**

The current deep-square supplier program reduces a desired second square matching to equality of two \(q^2\)-lift indices.  There is an additional exact constraint which should be imposed **before** searching for such an overlap: on the clean branch, equal lift index is equivalent to the second prime square dividing the same exact scalar level.

This is important because the existing common-depth-two theorem selects rich primes from root residue cells; it does not attach their squares to the hard scalar.

## 1. Setup

Work in depressed integral coordinates
\[
P(X)=X^3+\kappa X.
\]

Let
\[
Q=q^2,\qquad S=s^2,\qquad (q,s)=1,
\]
and assume the carry-free depth condition
\[
QS>2M.
\tag{1}
\]

Take an actual nonzero \(s^2\)-contact
\[
x\equiv y\pmod S
\tag{2}
\]
and actual \(q^2\)-mates
\[
x'=x+kQ,\qquad y'=y+\ell Q,
\tag{3}
\]
all roots lying in an interval of length \(O(M)\).

Orient the four roots as
\[
(x,y';\,y,x')
\]
and write its exact scalar
\[
t=P(x)+P(y')-P(y)-P(x').
\tag{4}
\]

Because \(x'\equiv x\pmod Q\) and \(y'\equiv y\pmod Q\),
\[
\boxed{Q\mid t.}
\tag{5}
\]
Thus a genuine \(q^2\) positive/negative matching already forces the square prime to be attached to the exact scalar.

## 2. Exact congruence for the lift-index difference

Put
\[
T=t/Q\in\mathbf Z.
\]

Modulo \(S\), equation (2) lets us replace \(x\) by \(y\). Hence
\[
t
\equiv
P(y+\ell Q)-P(y+kQ)
\pmod S.
\]

For the cubic divided difference
\[
\mathcal D_\kappa(U,V)
=
U^2+UV+V^2+\kappa,
\tag{6}
\]
we have
\[
P(U)-P(V)=(U-V)\mathcal D_\kappa(U,V).
\]

Therefore
\[
\boxed{
T
\equiv
(\ell-k)\,
\mathcal D_\kappa(y+\ell Q,\ y+kQ)
\pmod S.
}
\tag{7}
\]

This identity is exact modulo \(s^2\); no probabilistic or asymptotic input is used.

## 3. Clean cofactor branch

Assume
\[
s\nmid
\mathcal D_\kappa(y+\ell Q,\ y+kQ).
\tag{8}
\]
Then the cofactor in (7) is a unit modulo \(S=s^2\), so
\[
S\mid T
\quad\Longleftrightarrow\quad
S\mid(\ell-k).
\tag{9}
\]

The carry-free bound from (1) gives
\[
|\ell-k|
\le \frac{2M}{Q}
<S.
\tag{10}
\]
Hence
\[
\boxed{
k=\ell
\quad\Longleftrightarrow\quad
q^2s^2\mid t
}
\tag{11}
\]
on the clean cofactor branch.

The forward implication in (11) does not need (8): if \(k=\ell\), then
\[
y'-x'=y-x,
\]
so the target has an \(s^2\)-matching as well and \(s^2\mid t\).

The reverse implication is where the unit cofactor and carry-free range are used.

## 4. Consequence for the lift-index statistic

The current criterion writes
\[
\mathcal K_q(x)
=
\{(x'-x)/q^2:\ x'\text{ is an actual }q^2\text{-mate of }x\}
\]
and seeks
\[
\mathcal K_q(x)\cap\mathcal K_q(y)\ne\varnothing.
\]

For a target constrained to one fixed exact scalar \(t\), equation (11) says:

> on the clean cofactor branch, the desired equal-index overlap is possible only when the **same fixed hard scalar** already satisfies
> \[
> q^2s^2\mid t.
> \]

So an arbitrary pair of rich square primes from the common-depth-two root intersection is not a legal candidate pair for this target scalar.

The common-depth-two extraction proves that many roots belong to rich \(q^2\)- and \(s^2\)-cells. It does **not** prove
\[
q^2\mid t,\qquad s^2\mid t
\]
for the exact scalar of the original target quartet.

This is a new provenance gate.

## 5. The singular cofactor branch

The only escape from the reverse implication is
\[
\boxed{
s\mid
\mathcal D_\kappa(y+\ell q^2,\ y+kq^2).
}
\tag{12}
\]

This is a genuine bounded-degree algebraic condition on the actual roots/lift indices. It should be separated and counted, not folded into the generic lift-index overlap problem.

In particular, a future deep-square proof has two honest branches:

1. **clean:** force/select two square primes whose product divides the same exact scalar \(t\);
2. **singular:** pay the divided-difference locus (12) by its own finite-field/integer incidence estimate.

A statement that only says “\(x,y\) are rich at both \(q^2\) and \(s^2\)” addresses neither branch.

## 6. Divisor-budget implication

At critical height the band primes have
\[
q,s\asymp n^{1/2+\beta},
\qquad
q^2,s^2\asymp n^{1+2\beta}.
\]
For one fixed nonzero polynomial-height scalar \(t\), only \(O_{P,\beta}(1)\) distinct band primes can satisfy
\[
r^2\mid t,
\]
simply by multiplying their square factors.

Therefore the many-prime richness supplied by the deep-cell inverse cannot by itself create many scalar-attached square tests. The selection must be coupled to the exact scalar before the target completion is counted.

This is the square-depth analogue of the prefix/projection-order warning for depth-one prime suppliers.

## 7. Updated deep-square P0

The highest-value version of the route is now:

\[
\boxed{
\text{extract a fixed pair }q,s
\text{ with }q^2s^2\mid t
\text{ on a power-dense original scalar subfamily,}
}
\]
and then use the existing deep-cell root richness to realize the two physical matching roles.

Equivalently, prove a scalar-coupled incidence theorem in which the selected rich square primes are already factors of the same exact level.

If that cannot be forced, the generic rich-square intersection should not be advertised as being one mate-index collision away from the five-root terminal.

**Main theorem remains open.**


## 8. The regular-derivative escape is actually depth-two

There is a sharper form of the singular branch.

Assume the scalar-attached condition
\[
q^2s^2\mid t
\]
and put
\[
m=\ell-k,\qquad
D=\mathcal D_\kappa(y+\ell q^2,\ y+kq^2).
\]
Then
\[
s^2\mid mD.
\tag{13}
\]

Suppose the base point is derivative-regular,
\[
s\nmid P'(y+kq^2).
\tag{14}
\]

If \(m\ne0\) and \(s\mid m\), then \(\ell\equiv k\pmod s\), hence
\[
D\equiv
\mathcal D_\kappa(y+kq^2,\ y+kq^2)
=
P'(y+kq^2)
\not\equiv0\pmod s,
\]
contradicting (13).

Therefore every nonzero lift-index escape on the derivative-regular branch satisfies
\[
\boxed{
s\nmid(\ell-k),
\qquad
s^2\mid
\mathcal D_\kappa(y+\ell q^2,\ y+kq^2).
}
\tag{15}
\]

Equivalently, if
\[
a=y+\ell q^2,\qquad b=y+kq^2,
\]
then
\[
a\not\equiv b\pmod s,
\qquad
P(a)\equiv P(b)\pmod{s^2}.
\tag{16}
\]

So after scalar attachment the only generic obstruction to the desired second square matching is a **depth-two same-score collision between distinct \(s\)-rows**.  The derivative-critical rows remain a separately payable exceptional bank.

This is a much narrower successor than arbitrary overlap of the lift-index sets:
count the physical collisions (16), with the original scalar/witness weights retained.  If they are power-small, the scalar-attached deep-square branch closes by the exact \(k=\ell\) alternative.
