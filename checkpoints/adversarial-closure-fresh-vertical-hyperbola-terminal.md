# Adversarial closure verifier — fresh vertical primes give a modular hyperbola, but not a CRT exactification

**Audited / corrected after self-stress-test.**

**Status:** the modular identity and fixed-prime carrier bound below are correct.  The earlier version of this checkpoint incorrectly promoted repeated fresh divisors of one row to a characteristic-zero exactification.  That promotion is impossible on this source: every fresh prime already divides the same integer \(d\), and the purported exactification polynomial has \(d\) as an exact factor.

The unrestricted scalar eighth estimate remains **OPEN**.

Let

\[
f(x)=x^3+\kappa x
\]

and let one genuine row at exact nonzero level \(t\) be

\[
R=(a,v;b,u),
\qquad
f(a)+f(v)-f(b)-f(u)=t.
\]

Write

\[
S=a+v,\qquad Z=b+u,\qquad d=S-Z,
\]

and

\[
Q=a^2+v^2-b^2-u^2.
\]

The previous verifier note shows that a fresh prime factor of \(d\) is forced into suitable reduced secant denominators.  Here we identify exactly what such a prime does — and, crucially, what it does **not** do.

---

## 1. A fresh divisor of \(d\) forces a modular hyperbola

Let \(r>3\) be prime and suppose

\[
r\mid d,
\qquad
r\nmid 2t.
\tag{1}
\]

Modulo \(r\),

\[
S\equiv Z.
\tag{2}
\]

Write

\[
A=av,\qquad B=bu.
\]

Since

\[
a^3+v^3=S^3-3AS,
\qquad
b^3+u^3=Z^3-3BZ,
\]

and the linear \(\kappa\)-terms cancel when \(S\equiv Z\), the exact scalar equation gives

\[
t
\equiv
3Z(B-A)
\pmod r.
\tag{3}
\]

Also

\[
Q
=
(S^2-2A)-(Z^2-2B)
\equiv
2(B-A)
\pmod r.
\tag{4}
\]

Therefore

\[
\boxed{
2t\equiv 3ZQ\pmod r.
}
\tag{5}
\]

Because \(r\nmid2t\), both \(Z\) and \(Q\) are units modulo \(r\).

Thus a fresh vertical prime places the actual row on

\[
\boxed{
d\equiv0,\qquad 3ZQ\equiv2t\pmod r.
}
\tag{6}
\]

This modular statement is genuine.

---

## 2. Critical correction: the hyperbola congruence is absorbed by the same factor \(d\)

The exact Newton identity from the true-secant note is

\[
2t
=
d\Bigl(
3(a^2+v^2)+2\kappa-(S^2+SZ+Z^2)
\Bigr)
+
3ZQ.
\tag{7}
\]

Put

\[
\Phi(R)
=
3(a^2+v^2)+2\kappa-(S^2+SZ+Z^2)
\]

and

\[
H(R)=2t-3ZQ.
\]

Then (7) is the exact factorization

\[
\boxed{
H(R)=d(R)\,\Phi(R).
}
\tag{8}
\]

Therefore every prime \(r\mid d\) divides \(H\) for the completely tautological reason that \(d\) is an exact factor.

This kills the earlier proposed CRT exactification.

If

\[
r_1,\ldots,r_J\mid d,
\]

then

\[
\prod_{j=1}^J r_j
\le |d|
\tag{9}
\]

for distinct fresh primes, while if \(H\ne0\),

\[
|H|=|d||\Phi|\ge |d|.
\tag{10}
\]

Hence

\[
\boxed{
\prod_j r_j>|H|
}
\]

cannot occur when \(H\ne0\).  The condition that would have forced \(H=0\) is therefore vacuous on the actual fresh-prime source.

So:

\[
\boxed{
\text{many fresh divisors of }d
\not\Rightarrow
2t=3ZQ
\text{ in characteristic zero}.
}
\tag{11}
\]

This is exactly the kind of common-factor absorption that a cross-prime closure must audit before multiplying prime moduli.

---

## 3. The exact terminal \(H=0\) is thin, but fresh primes do not reach it

For reference, if the exact relation

\[
2t=3ZQ
\tag{12}
\]

is supplied by some **independent** mechanism, then at fixed nonzero \(t\) it contains only

\[
\boxed{
O(n^{1+o(1)})
}
\tag{13}
\]

genuine rows.

Indeed \(Z\mid2t\), giving only subpower many \(Z\).  For fixed \(Z\) there are at most \(n\) negative pairs \((b,u)\).  Then \(Q\) is fixed.  Since \(d\ne0\), (7) and (12) force \(\Phi=0\), a quadratic equation for \(S\); the positive pair \((a,v)\) is then determined up to swapping.

This terminal remains potentially useful if a second, \(d\)-independent physical measurement forces it.

But it is **not** a consequence of accumulating the fresh divisors already contained in \(d\).

---

## 4. Fixed-prime vertical carrier bound survives

Let

\[
\mathcal A_r(t)
=
\{R:\ r\mid d(R),\ d(R)\ne0\}
\]

inside one exact-\(t\) roster.

Assume \(|d|=O(M)\).  There are

\[
O(1+M/r)
\]

possible nonzero exact multiples \(d=kr\).

For each fixed exact \(d\), the existing moment-plane vertical-line receiver gives at most

\[
O(n^{1+o(1)})
\]

true rows.

Hence

\[
\boxed{
|\mathcal A_r(t)|
\le
n^{1+o(1)}(1+M/r).
}
\tag{14}
\]

This is a real fixed-prime incidence bound.  It does not use the spurious exactification.

---

## 5. Denominator-menu anti-compression consequence also survives

Fix an anchor and \(N\) companions whose reduced secant denominators each contain at least one fresh prime

\[
r\in[R_0,2R_0],
\qquad
R_0\ge n^c.
\]

Suppose \(K\) polynomial-height denominator multiples cover those companions.

Each menu integer contains only \(O(1)\) primes from this scale, and for each fixed \(r\) the number of possible companions is bounded by (14).  Therefore

\[
\boxed{
N
\le
K\,
n^{1+o(1)}
(1+M/R_0).
}
\tag{15}
\]

Equivalently,

\[
\boxed{
K
\ge
\frac{N}
{n^{1+o(1)}(1+M/R_0)}.
}
\tag{16}
\]

Thus the fresh-prime recurrence / menu-entropy dichotomy remains valid.

What is withdrawn is only the claim that recurrence across several fresh primes exactifies the modular hyperbola.

---

## 6. Why common-subset synchronization alone also fails here

Suppose a fixed physical subset \(S_*\) lies in

\[
S_r=\{R:r\mid d(R)\}
\]

for several primes \(r\).

For every row \(R\in S_*\), the product of all those common primes divides the same \(d(R)\).  Hence their product is still bounded by \(|d(R)|\).

Applying higher-order primewise subset intersection therefore gives a common **divisibility packet**, but not an exact characteristic-zero carrier beyond the already-known fact that those rows have \(d\) divisible by that packet.

This is another form of the same obstruction:

\[
\boxed{
\text{cross-prime recurrence of one factor}
\ne
\text{cross-prime exactification of an independent relation}.
}
\tag{17}
\]

An evaluation-determinant theorem only helps when the modular relations are not all consequences of one common low-height factor already known to vanish modulo every selected prime.

---

## 7. What a valid cross-prime successor must supply

To turn fresh-prime recurrence into a characteristic-zero payment, one needs a second physical integer

\[
J(R,\text{other records})
\]

such that:

1. every recurrent fresh prime \(r\) divides \(J\);
2. \(J\) is **not** identically divisible by \(d\) on the relevant physical component;
3. the same \(J\) is attached to the same actual records before the prime is selected;
4. its height is low enough that a product of recurrent primes can exceed the primitive quotient
   \[
   J/\gcd(J,d^\infty)
   \]
   or an appropriate resultant after the common \(d\)-factor is removed.

This points directly to the incidence branch's three-record successor: keep a base row and two companions, combine the fresh divisor with the synchronized secant / transverse marks, and form the first determinant or resultant whose primitive part is not swallowed by the individual row defects.

A one-row hyperbola is insufficient.

---

## 8. Prime-scale audit

The correction is strongest at exactly the scales where a naive CRT argument looks most attractive.

Even if there are many candidate fresh primes in a dyadic bank, the primes **actually attached to one row through \(r\mid d\)** have total product at most \(|d|\).

Thus bank cardinality cannot be substituted for the product of genuine same-row divisors.

This is the same quantifier discipline already required for record-dependent secant names.

---

## 9. Weight, outer-record, projection-order and gauge audit

The surviving fixed-\(r\) bound (14) is a physical support statement.  Weighted use requires the original multiplicities or dyadic regularization.

Nothing here identifies the independent outer records of the signed closed walk.

No projection is reordered, and no character is used.

Therefore the correction does not affect the spectral tensor-square theorem; it only prevents an invalid arithmetic shortcut from the fresh-denominator branch into characteristic zero.

---

## 10. Verifier verdict

**SURVIVES**

- fresh \(r\mid d,\ r\nmid2t\) implies
  \[
  d\equiv0,\qquad 3ZQ\equiv2t\pmod r;
  \]
- the exact identity
  \[
  2t-3ZQ=d\Phi;
  \]
- fixed-\(r\) carrier size
  \[
  n^{1+o(1)}(1+M/r);
  \]
- denominator-menu anti-compression based on fresh-prime recurrence.

**RETRACTED SHORTCUT**

\[
\boxed{
\text{many fresh primes dividing the same }d
\Longrightarrow
2t=3ZQ
\text{ exactly}.
}
\]

It is impossible: their product is absorbed by \(d\), and \(2t-3ZQ=d\Phi\).

**LIVE P0**

Construct a multi-record primitive determinant/resultant whose recurrent prime divisibility is not inherited solely from the already-known factor \(d\).  Only then can cross-prime product growth yield a characteristic-zero carrier.

The unrestricted scalar eighth estimate remains OPEN.
