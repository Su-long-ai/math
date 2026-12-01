# A09 — exact quotient-lift decomposition via polynomial quotients

Status: **PROVED arithmetic interface / direct Chen--Winterhof theorem rejected at the sparse critical scale.**

The live A01 zero mode is now an exact quotient-lift problem.  This note
identifies its first \(p\)-adic digit with the polynomial quotients of
Chen--Winterhof and records precisely why their existing character-sum
theorem does not yet control the residual.

## 1. Exact score-row lift

Fix a good genuine first prime \(p\).  Choose least nonnegative residues
\[
r_x\in\{0,\dots,p-1\},
\qquad
r_x\equiv P(x)\pmod p.
\]
Write the exact Euclidean decomposition
\[
\boxed{
P(x)=r_x+pQ(x),
}
\tag{1}
\]
where \(Q(x)\in\mathbb Z\).

For a chord \(c=(x,y)\), let
\[
g=g(x,y)\in\{0,\dots,p-1\}
\]
be the least residue of
\[
P(x)-P(y)\pmod p.
\]
Then
\[
r_x-r_y=g+p\varepsilon_{xy},
\qquad
\varepsilon_{xy}\in\{0,-1\}.
\tag{2}
\]
Indeed \(\varepsilon_{xy}=0\) when \(r_x\ge r_y\), and
\(\varepsilon_{xy}=-1\) when \(r_x<r_y\).

Hence the exact score is
\[
P(x)-P(y)
=
g+p\,k(x,y),
\]
with
\[
\boxed{
k(x,y)
=
Q(x)-Q(y)+\varepsilon_{xy}.
}
\tag{3}
\]

This is exactly A01's hard row-lift coordinate.

For two chords in the same score row \(g\),
\[
c=(x,y),\qquad c'=(z,w),
\]
their exact carry is
\[
t
=
[P(x)-P(y)]-[P(z)-P(w)]
=
pK,
\]
where
\[
\boxed{
K
=
Q(x)-Q(y)-Q(z)+Q(w)
+\varepsilon_{xy}-\varepsilon_{zw}.
}
\tag{4}
\]

Thus the final zero mode is an additive-energy problem for the exact quotient
function \(Q\), with only a bounded one-bit borrow correction.

## 2. First \(p\)-adic digit = Chen--Winterhof polynomial quotient

Decompose
\[
Q(x)=q_0(x)+p q_1(x),
\qquad
0\le q_0(x)<p.
\tag{5}
\]
By (1),
\[
q_0(x)
\equiv
\frac{P(x)-r_x}{p}
\pmod p.
\]
Therefore
\[
\boxed{
q_0(x)
=
q_{P,p,R}(x),
}
\tag{6}
\]
for the complete residue system
\[
R=\{0,1,\dots,p-1\}
\]
in the notation of Chen--Winterhof.

Their polynomial quotient is defined by
\[
q_{f,p,R}(u)
\equiv
\frac{f(u)-f_{p,R}(u)}p
\pmod p.
\]

Reducing (4) modulo \(p\),
\[
\boxed{
K
\equiv
q_0(x)-q_0(y)-q_0(z)+q_0(w)
+\varepsilon_{xy}-\varepsilon_{zw}
\pmod p.
}
\tag{7}
\]

So the first digit of the hard exact carry is a four-term additive
combination of a **single polynomial-quotient function**, plus one of only
three possible borrow differences
\[
\varepsilon_{xy}-\varepsilon_{zw}\in\{-1,0,1\}.
\]

This is a genuine external-theorem interface, not an analogy with Fermat
quotients.

## 3. At critical height there is a second quotient digit

In the live range
\[
M\asymp p\asymp n^2
\]
and \(P\) is cubic, so
\[
|P(x)|\ll_P p^3.
\]
Hence
\[
|Q(x)|\ll_P p^2,
\qquad
|q_1(x)|\ll_P p.
\tag{8}
\]

Substituting (5) into (4),
\[
K
=
[q_0(x)-q_0(y)-q_0(z)+q_0(w)]
+
[\varepsilon_{xy}-\varepsilon_{zw}]
+
p[q_1(x)-q_1(y)-q_1(z)+q_1(w)].
\tag{9}
\]

Thus the exact hard variable contains **two \(p\)-adic quotient digits**.
Controlling only (7) cannot distinguish all exact carries \(K\).

## 4. What Chen--Winterhof actually proves

For a fixed integral polynomial \(f\) of degree at least two, their
small-degree theorem bounds interval sums of shifted polynomial quotients
\[
\sum_{u=M+1}^{M+N}
\psi\!\left(
\sum_{j=0}^{s-1} a_j q_{f,p,R}(u+j)
\right)
\]
by
\[
O\!\left(\deg(f)\,s\,p\log p\right)
\tag{10}
\]
for the stated range \(1\le N\le p^2\), with
\(1\le s<\deg(f)\) and a nontrivial coefficient vector modulo \(p\).

They also use the exact shift identity
\[
\boxed{
q_{f,p,R}(v+kp)
\equiv
q_{f,p,R}(v)+k f'(v)
\pmod p.
}
\tag{11}
\]

For a cubic \(P\), (10) is nontrivial only once the summation length exceeds
roughly
\[
p\log p.
\tag{12}
\]

## 5. Direct application is impossible at the live scale

The physical root set is an arbitrary
\[
A\subset[1,M],
\qquad
|A|=n\asymp p^{1/2}.
\]
It is not an interval of length \(p\), and the A01 bad cell is localized even
further by genuine first-prime row conditions.

Therefore (10) misses the residual in three independent ways.

### (i) Length

Even on a complete interval of length
\[
N\asymp p,
\]
the upper bound \(p\log p\) is not nontrivial.  The physical support has only
\(p^{1/2}\) points.

### (ii) Sparse arbitrary support

The theorem is an unweighted consecutive-interval character sum.  It gives no
uniform estimate for arbitrary coefficients supported on an adversarial
\(A\) of size \(\sqrt p\).

### (iii) Only the first quotient digit

The theorem controls \(q_0(x)\bmod p\), while the exact carry (9) also
contains the second digit \(q_1(x)\) and the borrow from the first digit.
The live \(\beta=0\) problem is precisely sensitive to that exact lift.

Hence the Chen--Winterhof theorem is **rejected as a direct closing
black box**.

## 6. Why the interface is still valuable

The quotient decomposition identifies the smallest arithmetic object which a
successful external theorem must control.

The row covariance is no longer an unspecified \(p\)-adic lift.  It is the
two-digit polynomial-quotient energy
\[
Q(x)-Q(y)-Q(z)+Q(w),
\]
restricted by
\[
r_x-r_y\equiv r_z-r_w\pmod p,
\]
with a bounded borrow correction.

So a useful theorem may attack either

1. the first digit \(q_0\) on sparse physical subsets, followed by a separate
   second-digit fibre theorem; or
2. the full quotient \(Q=(P-r)/p\) modulo \(p^2\); or
3. simultaneous congruence classes modulo \(p^2\), retaining the physical
   cubic roots.

The exact shift identity (11) also shows that polynomial quotients are
\(p\)-derivative objects, suggesting \(p\)-adic/Hensel rather than pure
finite-field harmonic analysis.

## 7. Exact next target

The best external target is now:

> a sparse-set energy / character-sum theorem for polynomial quotients,
> or a higher polynomial-quotient theorem controlling
> \[
> \frac{P(x)-r_x}{p}\pmod{p^2}
> \]
> on arbitrary sets of size \(p^{1/2+o(1)}\).

Any theorem only for full intervals of length \(p^{1+o(1)}\), or only for
\(q_{P,p,R}\bmod p\), is not sufficient.

## NEXT

1. Search higher-order polynomial quotients / \(p\)-derivations modulo
   \(p^2\).
2. Search sparse-set additive energy of polynomial/Fermat quotients.
3. If no such theorem exists, derive the second-digit transformation law
   directly and test whether A01's tiny score rows force a low-degree
   \(p^2\)-congruence with divisor-sized fibres.
