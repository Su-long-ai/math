# A01 — determinant norm factorization and primitive first-prime conductor

Status: **PROVED.** The unrestricted scalar eighth moment remains OPEN.

Continue with the exact Type-II coordinates
\[
t=jq-j'q',
\qquad
\Delta=jq'-j'q,
\]
where
\[
j=x-y,quad j'=z-w,quad
q=Q_P(x,y),quad q'=Q_P(z,w).
\]

After the preceding A01 trimming, every retained first-prime-marked record satisfies
\[
p\mid t,qquad p\nmid jj'qq'\Delta.
\tag{1}
\]

## 1. Exact determinant norm identity

A direct subtraction of two squares gives
\[
\boxed{
t^2-\Delta^2
=
(j^2-j'^2)(q^2-q'^2).
}
\tag{2}
\]
Equivalently,
\[
\boxed{
(t-\Delta)(t+\Delta)
=
(j-j')(j+j')(q-q')(q+q').
}
\tag{3}
\]

This is an integer identity, not only a congruence.

Since \(p\mid t\) and \(p\nmid\Delta\),
\[
t^2-\Delta^2\equiv-\Delta^2\not\equiv0\pmod p.
\tag{4}
\]
Consequently every one of the four factors on the right of (3) is a unit modulo \(p\):
\[
\boxed{
p\nmid
(j-j')(j+j')(q-q')(q+q').
}
\tag{5}
\]
Thus the surviving first-prime family is separated not only in the two gap directions, but also in the two cofactor directions.

## 2. Fixed exact \((t,\Delta)\) is divisor-thin

Fix integers \(t,\Delta\) with
\[
t^2\ne\Delta^2.
\]
Then the number of actual ordered four-root records producing these two values is
\[
\boxed{
O_{P,\eta}(M^\eta).
}
\tag{6}
\]

**Proof.**
Put
\[
N=t^2-\Delta^2\ne0.
\]
Every Type-II tuple satisfies
\[
A_0:=j^2-j'^2\mid N,
\qquad
q^2-q'^2=N/A_0.
\]
The number of possible signed divisors \(A_0\) is \(O_\eta(M^\eta)\), since
\(|N|\ll_P M^6\).

For fixed \(A_0\),
\[
A_0=(j-j')(j+j')
\]
determines \((j,j')\) up to divisor-many choices: choose a signed factorization
\(A_0=uv\), impose the parity condition, and recover
\[
j=(u+v)/2,qquad j'=(v-u)/2.
\]
Similarly,
\[
N/A_0=(q-q')(q+q')
\]
determines \((q,q')\) up to divisor-many choices.

Finally, for fixed nonzero integer gap \(j\) and fixed cofactor \(q\), writing \(x=y+j\) gives
\[
q
=
3ay^2+(3aj+2b)y+(aj^2+bj+c),
\]
so there are at most two integer values of \(y\), and then \(x\) is fixed.  The same holds for \((z,w)\).  Absorb the finitely many divisor factors into \(M^\eta\). ∎

For a retained first-prime record, (1) implies \(\Delta\not\equiv0\pmod p\) while \(t\equiv0\pmod p\), so
\[
\Delta\ne\pm t
\]
as integers.  Therefore every retained record falls under (6).

Hence any marked subfamily obeys
\[
\boxed{
\max_{t,\Delta}m_{t,\Delta}\ll_{P,\eta}M^\eta,
\qquad
\sum_{t,\Delta}m_{t,\Delta}^2
\ll_{P,\eta}M^\eta n^4.
}
\tag{7}
\]

In particular the retained \(n^{4-o(1)}\) family occupies
\[
\boxed{n^{4-o(1)}}
\tag{8}
\]
distinct exact determinant cells \((t,\Delta)\), and every retained heavy level realizes within a subpower factor as many distinct exact \(\Delta\)'s as marked records.

## 3. The first prime lives in the primitive scalar conductor

Let
\[
d=\gcd(t,\Delta),qquad
t=dT,qquad
\Delta=dD,qquad
\gcd(T,D)=1.
\tag{9}
\]
Because \(p\mid t\) but \(p\nmid\Delta\),
\[
\boxed{p\mid T,qquad p\nmid D.}
\tag{10}
\]
Thus the actual first prime divides the **primitive scalar conductor**
\[
T=\frac{t}{\gcd(t,\Delta)},
\]
not the common content \(d\).

Moreover (3) becomes
\[
d^2(T-D)(T+D)
=
(j-j')(j+j')(q-q')(q+q'),
\tag{11}
\]
and the marked prime divides none of the four right-hand factors.

This separates two arithmetically different resources:

- the common content \(d\), which can carry repeated ordinary divisors;
- the primitive conductor \(T\), which carries the large real first prime but is coprime to the primitive determinant coordinate \(D\).

A primitive-conductor grouping in A01 should therefore be performed with \(T=t/\gcd(t,\Delta)\), not with the raw scalar level \(t\).

## 4. Exact exceptional cases

The norm factorization degenerates only when
\[
\Delta=\pm t.
\]
Algebraically:

- \(\Delta=t\) forces \(q=q'\) or \(j=-j'\);
- \(\Delta=-t\) forces \(q=-q'\) or \(j=j'\).

But on the retained first-prime family either equality would imply
\(p\mid\Delta\) because \(p\mid t\), contradicting the determinant-zero trimming.  Hence no exceptional norm cell survives.

## 5. Consequence for the remaining signed problem

The fixed-ratio residual may now be regarded as an essentially simple family of exact lattice points
\[
(t,\Delta)
\]
with divisor-thin fibres, each equipped with a large first prime dividing the primitive coordinate
\[
T=t/\gcd(t,\Delta)
\]
but avoiding the primitive determinant coordinate.

This does not yet supply cancellation between different determinant cells.  It does, however, rule out any strategy in which the missing mass is hidden in high multiplicity at a fixed exact determinant or in a common-content prime.
