# Adversarial closure verifier — fresh vertical primes lie on a modular hyperbola with a thin exact terminal

**Status:** proved a physical refinement of the fresh-denominator carrier.  This note starts from the genuine cubic row and does not introduce an anonymous modulus.  The unrestricted scalar eighth remains OPEN.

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

The previous verifier note shows that a fresh prime factor of \(d\) is forced into suitable reduced secant denominators.  Here we identify the exact modular geometry carried by such a prime.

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

Thus a fresh vertical prime does not merely put the row on \(d=0\).  It places the same actual row on the explicit modular hyperbola

\[
\boxed{
3ZQ=2t
\quad\text{in }\mathbf F_r.
}
\tag{6}
\]

Equivalently,

\[
B-A\equiv \frac{t}{3Z}\pmod r.
\tag{7}
\]

So modulo \(r\), once the common pair sum \(Z=S\) and the positive pair product \(A\) are known, the negative pair product is fixed.

---

## 2. The same identity follows from the exact Newton formula

The main true-secant note records the exact identity

\[
2t
=
d\Bigl(
3(a^2+v^2)+2\kappa-(S^2+SZ+Z^2)
\Bigr)
+
3ZQ.
\tag{8}
\]

Thus every prime \(r\mid d\) automatically divides

\[
\boxed{
H(R):=2t-3ZQ.
}
\tag{9}
\]

The fresh condition \(r\nmid2t\) only guarantees that (6) is nondegenerate.

This form is useful for cross-prime exactification because \(H(R)\) is one fixed polynomial-height integer attached to the actual row.

---

## 3. Several fresh primes on the same row exactify the hyperbola

Suppose one actual row \(R\) carries distinct fresh primes

\[
r_1,\ldots,r_J
\]

with

\[
r_j\mid d,
\qquad
r_j\nmid2t.
\]

Then every \(r_j\) divides the same integer \(H(R)\).

Consequently, if

\[
\prod_{j=1}^J r_j
>
|H(R)|,
\tag{10}
\]

then

\[
\boxed{
H(R)=0,
\qquad
2t=3ZQ
}
\tag{11}
\]

as an exact characteristic-zero identity.

This is a genuine CRT exactification because the primes divide one fixed physical integer.  It does not interchange any prime-dependent carrier quantifiers.

---

## 4. The exact hyperbola terminal is thin

At fixed nonzero \(t\), the exact relation

\[
2t=3ZQ
\tag{12}
\]

contains only

\[
\boxed{
O(n^{1+o(1)})
}
\tag{13}
\]

genuine rows.

### Proof

Since \(Z,Q\in\mathbf Z\) and \(t\ne0\), (12) implies \(Z\ne0\) and

\[
Z\mid 2t.
\tag{14}
\]

Thus there are only \(n^{o(1)}\) possible exact values of \(Z\).

Fix one such \(Z\).  There are at most \(n\) actual ordered choices of the negative pair \((b,u)\) with

\[
b+u=Z.
\]

For one such pair, (12) fixes

\[
Q=\frac{2t}{3Z},
\]

hence fixes

\[
R_+:=a^2+v^2
=
Q+b^2+u^2.
\tag{15}
\]

Now set

\[
\Phi
=
3(a^2+v^2)+2\kappa-(S^2+SZ+Z^2).
\]

Equation (8) and (12) give

\[
d\Phi=0.
\]

On the live secant rows \(d\ne0\), so

\[
\Phi=0.
\tag{16}
\]

With \(Z\) and \(R_+\) fixed, (16) is the quadratic equation

\[
S^2+ZS+Z^2
=
3R_++2\kappa
\tag{17}
\]

for the integer \(S\).  Thus there are at most two values of \(S\).

For each \(S\) and \(R_+\), the pair \((a,v)\) is determined up to swapping because

\[
av=\frac{S^2-R_+}{2}.
\]

Therefore one negative pair has only \(O(1)\) positive completions.

Summing over the \(n^{o(1)}\) possible \(Z\)'s and at most \(n\) negative pairs per \(Z\) proves (13).

---

## 5. Fixed-prime vertical carrier also has an elementary size bound

Let

\[
\mathcal A_r(t)
=
\{R:\ r\mid d(R),\ d(R)\ne0\}
\]

inside one exact-\(t\) roster.

Assume the physical root height is \(O(M)\), hence \(|d|=O(M)\).

There are

\[
O(1+M/r)
\]

possible nonzero exact multiples \(d=kr\).

For each fixed exact \(d\), the existing all-degree moment-plane/vertical-line receiver gives at most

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
\tag{18}
\]

This does not close the root-scale case, but it shows that very large fresh primes cannot support an arbitrarily large vertical carrier.

---

## 6. Consequence for a denominator-multiple menu at one fresh scale

Fix an anchor row and \(N\) companions whose reduced secant denominators are each divisible by at least one fresh prime

\[
r\in[R_0,2R_0],
\qquad
R_0\ge n^c.
\]

Suppose a menu of \(K\) polynomial-height integers \(B\) covers those denominators.

One such \(B\) contains only \(O(1)\) primes from this scale.

For every fixed \(r\), the number of possible companion rows is at most (18).

Therefore

\[
\boxed{
N
\le
K\,
n^{1+o(1)}
(1+M/R_0).
}
\tag{19}
\]

Equivalently,

\[
\boxed{
K
\ge
\frac{N}
{n^{1+o(1)}(1+M/R_0)}.
}
\tag{20}
\]

Thus a subpower denominator menu on a high-degree anchor can only be dominated by fresh-prime scales satisfying roughly

\[
R_0
\lesssim
\frac{nM}{N}
\]

up to subpower factors, unless \(R_0\gg M\) makes the \(+1\) term dominant.

At the critical-height heuristic \(M\asymp n^2\), an anchor with \(N\asymp n^2\) companions can only obtain a subpower menu from essentially root-scale-or-smaller fresh factors.

This is a scale localization, not scalar closure.

---

## 7. Cross-prime common-subset exactification

For a bank \(\mathcal R\) of fresh primes, define

\[
S_r
=
\{R:\ r\mid d(R),\ r\nmid2t\}.
\]

Every row in \(S_r\) satisfies

\[
H(R)\equiv0\pmod r.
\]

If a fixed actual subset \(S_*\) lies in \(S_r\) for primes

\[
r_1,\ldots,r_J
\]

whose product exceeds the height of \(H\), then every row in \(S_*\) lies on the exact terminal

\[
H=0.
\]

By Section 4,

\[
\boxed{|S_*|\le n^{1+o(1)}.}
\tag{21}
\]

Therefore a power-large common physical subset cannot recur across enough fresh primes.

This is exactly the kind of statement that may be combined with the verifier's existing higher-order primewise-subset intersection theorem:

\[
\text{primewise rich vertical subsets}
\Longrightarrow
\text{common subset at several primes}
\Longrightarrow
H=0
\Longrightarrow
n^{1+o(1)}\text{ terminal}.
\]

The missing quantifier is again the same one: the rich subsets must live in one common physical universe with enough weighted recurrence.

---

## 8. Relation to the current incidence branch

The current incidence branch correctly shows that a pure two-row secant-line incidence theorem is saturated: generic thin secants can number \(U^{2-o(1)}\).

The fresh-prime carrier is different.

It is a **one-row modular state**

\[
d\equiv0,\qquad 3ZQ\equiv2t\pmod r,
\]

which arises before forgetting the physical row.

So a denominator failure can create exactly the kind of shared modular carrier that two-row secant incidence lacked.

However this carrier is not automatically one of the already-paid native one-port affine profiles: \(d,Q,Z\) use the complete row, not one prescribed raw chord plane.  A new physical pushforward or a common-carrier theorem is still required.

---

## 9. Weight and outer-record guardrails

The bounds above count genuine physical rows.

A weighted scalar application must either retain the original positive multiplicities as actual occurrences or dyadically regularize before converting weight into support.

Nothing in this note identifies the independent outer records of the signed closed walk.

Thus the hyperbola is an arithmetic/incidence terminal, not automatically a nonprincipal spectral mode.

---

## 10. Verifier verdict

**PROVED**

A fresh prime \(r\mid d,\ r\nmid2t\) forces the actual row onto

\[
\boxed{
d\equiv0,\qquad 3ZQ\equiv2t\pmod r.
}
\]

Enough such primes on the same row exactify to

\[
\boxed{
2t=3ZQ,
}
\]

and the exact terminal has only

\[
\boxed{
n^{1+o(1)}
}
\]

physical rows at fixed \(t\).

A fixed fresh prime also supports at most

\[
n^{1+o(1)}(1+M/r)
\]

rows.

**SURVIVING OBSTRUCTION**

One fresh prime per row is not enough.  Primewise rich subsets may vary with \(r\), and the signed outer-record placement is still absent.

**LIVE P0**

Exploit denominator failure by proving weighted/common-physical recurrence of the modular hyperbola carrier across a sufficiently large fresh-prime bank, or by directly paying the fixed-\(r\) carrier on the original positive stock.

The scalar eighth estimate remains OPEN.
