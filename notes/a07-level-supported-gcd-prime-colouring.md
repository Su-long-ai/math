# A07 — level-supported gcds and unique-side prime colouring

**Status: PROVED elementary arithmetic interface.**  The generic nonzero fixed-level target remains open.

Work in the integral depressed coordinate
\[
f(u)=u^3+\kappa u,
\]
on a fixed nonzero balanced scalar level
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4)\ne0.
\]

Recall the three A07 product coordinates
\[
A=(u_1-u_2)(u_4-u_3),
\]
\[
B=(u_1-u_3)(u_4-u_2),
\]
\[
C=(u_1+u_4)(u_2+u_3).
\]

## 1. Every common factor of the two sides is supported on the scalar level

Since an integral polynomial difference is divisible by the root difference,
\[
u-v\mid f(u)-f(v).
\]
Also \(f\) is odd, so
\[
u+v\mid f(u)+f(v).
\]

Therefore
\[
\gcd(u_1-u_2,u_4-u_3)\mid\tau,
\tag{1}
\]
because
\[
\tau=[f(u_1)-f(u_2)]+[f(u_4)-f(u_3)].
\]

Likewise
\[
\gcd(u_1-u_3,u_4-u_2)\mid\tau,
\tag{2}
\]
from
\[
\tau=[f(u_1)-f(u_3)]+[f(u_4)-f(u_2)].
\]

Finally
\[
\gcd(u_1+u_4,u_2+u_3)\mid\tau,
\tag{3}
\]
because
\[
\tau=[f(u_1)+f(u_4)]-[f(u_2)+f(u_3)].
\]

Thus for all three product coordinates, the gcd of their two genuine linear factors is a divisor of the fixed scalar level.

## 2. Unique-side prime colouring away from the level support

Let \(p\nmid\tau\) be prime.

Then in each of the three factorizations \(A,B,C\), \(p\) can divide **at most one** of the two linear factors.

More precisely, if
\[
e_1=v_p(L_1),\qquad e_2=v_p(L_2)
\]
for either of the two factors of \(A,B\), or \(C\), then
\[
\min(e_1,e_2)\le v_p(\tau).
\tag{4}
\]
Hence when \(p\nmid\tau\),
\[
\min(e_1,e_2)=0.
\tag{5}
\]

So every prime outside the level support has an unambiguous side-colour inside each product coordinate.

For a level prime \(p\mid\tau\), only the common depth
\[
\min(e_1,e_2)
\]
can be shared; all excess depth beyond \(v_p(\tau)\) must again belong to one side.

## 3. Primitive splitting normal form

For one of \(J\in\{A,B,C\}\), write its two linear factors as \(L_1,L_2\) and
\[
g_J=\gcd(L_1,L_2).
\]
Then
\[
g_J\mid\tau,
\qquad
L_1=g_J a_J,\quad L_2=g_J b_J,
\qquad
\gcd(a_J,b_J)=1,
\tag{6}
\]
and
\[
J=g_J^2a_Jb_J.
\tag{7}
\]

Thus all non-level prime powers of \(J\) are partitioned uniquely between the coprime primitive factors \(a_J,b_J\).

Since the divisor count of the polynomial-height integer \(\tau\) is \(M^{o(1)}\), the only ambiguity in the common part is subpower.

This gives a conceptual explanation for the divisor-sized fixed-product fibres proved earlier: after choosing the level-supported common divisor \(g_J\), the remaining factorization is coprime.

## 4. Interface with the latest first-prime secant theorem

The main-branch first-prime theorem retains a mark \(p\mid\tau\) for which all six actual root differences are \(p\)-units and the resultant is a \(p\)-unit.

Thus its retained prime lies in the **level-prime** class but is deliberately excluded from the common factors of the two opposite-sign chord gaps.

The present theorem controls the complementary primes \(p\nmid\tau\): they can never be common in the first place.

Hence every prime is accounted for by one of two mechanisms:

1. \(p\mid\tau\): a level prime, handled by the first-prime / depth machinery when such a mark is useful;
2. \(p\nmid\tau\): a unique-side prime in each A07 factorization.

There is no third class of off-level shared primes.

This does not solve small levels such as \(\tau=\pm1\); there all three factor pairs are simply coprime.  It does, however, give a clean prime-support normal form for combining integer divisor arguments with finite-field secant marks.
