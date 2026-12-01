# A02 — first-prime feature-equality deletion for colored same-level switches

**Status: PROVED.**

This note removes all one-coordinate modular degeneracies from the colored
same-level switch family produced in
\`a02-per-prime-heavy-colored-transfer.md\`.

The key point is simple but useful: once a real first prime \(p\) and an exact
scalar level \(t\) are fixed, prescribing one low-degree feature of the
**outer pair modulo \(p\)** leaves at most \(nM^{o(1)}\) actual records.
Summed over all first-prime colors, equal-feature record pairs are therefore
only fifth scale.

## 1. Colored records

Let
\[
r=(x,y,z,w)
\]
be a \(p\)-marked four-distinct record on exact level
\[
P(x)+P(w)-P(y)-P(z)=t,
\qquad p\mid t.
\]
Write
\[
U=(x,w),\qquad V=(y,z).
\]
The first-prime root cleanup gives at most one selected root in each residue
class modulo \(p\).

All first primes lie in one polynomially large fixed-ratio band.  Hence one
nonzero exact level \(t\) has only \(O(1)\) such prime divisors.  Consequently
the total number of record-prime incidences in any selected colored subfamily
is
\[
O(n^4).
\tag{1}
\]

## 2. Uniform bucket lemma

Let \(\varphi_p(X)\in\mathbf F_p[X]\) have bounded degree \(d=O_P(1)\) and
not be constant modulo \(p\).  Define an outer-pair feature
\[
\Phi(U)=\varphi_p(x)+\varphi_p(w)\pmod p.
\tag{2}
\]

Fix \((p,t,\rho)\).  We claim that the number of actual colored records with
\[
\Phi(U)=\rho
\tag{3}
\]
is
\[
\boxed{O_{P,\eta}(M^\eta n).}
\tag{4}
\]

Indeed, choose the first outer root \(x\in A\).  Equation (3) is a degree
at most \(d\) equation for the residue of \(w\), so the first-prime root
injectivity leaves only \(O_P(1)\) possible actual \(w\)'s.  Thus there are
only \(O_P(n)\) possible outer pairs \(U\).

Once \(U\) is fixed, its exact cubic pair score
\[
G=P(x)+P(w)
\]
is fixed, and the inner pair must satisfy
\[
P(y)+P(z)=G-t.
\tag{5}
\]
The auxiliary two-sum theorem in \`quadratic-projection-lines.md\` gives
only
\[
O_{P,\eta}(M^\eta)
\]
positive integer pairs \((y,z)\) at every attained exact two-sum level.
This proves (4).

The identical statement holds with inner and outer pairs interchanged.

## 3. Global equal-feature collision budget

For every \((p,t)\), group its colored records by the residue \(\rho\) in
(3), with bucket sizes \(m_{p,t,\rho}\).  From (4),
\[
\max_\rho m_{p,t,\rho}\ll M^\eta n.
\]
Hence
\[
\sum_\rho m_{p,t,\rho}^2
\le
(\max_\rho m_{p,t,\rho})
\sum_\rho m_{p,t,\rho}.
\]
Summing over all exact levels and first-prime colors and using (1),
\[
\boxed{
\sum_{p,t,\rho}m_{p,t,\rho}^2
\ll_{P,\eta}M^\eta n^5.
}
\tag{6}
\]

Thus for **any** bounded-degree outer or inner feature of the form (2), the
same-color same-level record pairs whose two feature values agree modulo
their assigned first prime cost only fifth scale.

This statement is adaptive in the sense relevant here: the prime is the
actual color supplied by the inverse, not an auxiliary modulus chosen after
the pair is exposed.

## 4. Apply to the switching increments

Take two same-\((p,t)\) records and cross-switch their outer/inner pairs.

### Pair sums

Use
\[
\varphi(X)=X.
\]
If
\[
a=(x_1+w_1)-(x_0+w_0),
\]
then the equal-feature branch is precisely
\[
p\mid a.
\]
Therefore
\[
\boxed{\#\{p\mid a\}\ll M^\eta n^5.}
\tag{7}
\]
The inner version gives
\[
\boxed{\#\{p\mid b\}\ll M^\eta n^5.}
\tag{8}
\]

### Cubic pair score

Use
\[
\varphi(X)=P(X).
\]
The outer cubic pair-score increment is the cross scalar offset
\[
\Delta
=
[P(x_1)+P(w_1)]-[P(x_0)+P(w_0)].
\]
Hence
\[
\boxed{\#\{p\mid\Delta\}\ll M^\eta n^5.}
\tag{9}
\]

Equivalently, after target-sized deletion, the two original records use
different outer pair-score residues modulo their common first prime.

### A03 quadratic potential

For
\[
P(X)=AX^3+BX^2+CX+D,
\]
A03 uses
\[
\phi(X)=3AX^2+2BX
\]
and the pair potential
\[
\Phi(U)=\phi(x)+\phi(w).
\]
The row increment in the centered rectangle identity is
\[
\xi=\Phi(U_1)-\Phi(U_0).
\]
Since \(p\nmid 6A\) on the first-prime branch, \(\phi\) is a genuine
bounded-degree polynomial modulo \(p\).  Thus
\[
\boxed{\#\{p\mid\xi\}\ll M^\eta n^5.}
\tag{10}
\]
Likewise for the inner increment
\[
\zeta=\Phi(V_1)-\Phi(V_0),
\]
\[
\boxed{\#\{p\mid\zeta\}\ll M^\eta n^5.}
\tag{11}
\]

A03's centered mixed-resultant label is exactly
\[
W_\square=\xi\zeta.
\]
Therefore, after a fifth-scale deletion,
\[
\boxed{
W_\square\in\mathbf F_p^\times
}
\tag{12}
\]
for every surviving colored cross-switch.

For the pure cube,
\[
\xi=3c,\qquad \zeta=3d,\qquad W_\square=9cd,
\]
so (10)--(12) are exactly
\[
p\nmid c,\qquad p\nmid d,\qquad p\nmid W_\square.
\tag{13}
\]

## 5. Combine with the previous A02 deletions

The earlier colored-switching note already pays
\[
p\mid(a-b)=p\mid\Delta\Sigma
\]
at fifth scale.  Combining with (7)--(11), a fixed-ratio high colored branch
may assume simultaneously
\[
\boxed{
p\nmid a\,b\,(a-b)\,\Delta\,\xi\,\zeta\,W_\square.
}
\tag{14}
\]

In the pure-cubic coordinates this becomes
\[
p\nmid a\,b\,(a-b)\,c\,d\,\Delta.
\tag{15}
\]

Thus every linear/vertical/zero-factor degeneration in the colored switching
formula is now removed with no power loss.

## 6. What remains

The exact centered support on the colored family is already
\[
n^{1+\delta/2-o(1)}
\]
at fixed ratio, and every surviving value is nonzero modulo its assigned
prime.

The unresolved concentration is therefore genuinely multiplicative:

> for one assigned prime \(p\), many nonzero exact products
> \(\xi\zeta\) could still fall into a small subset of
> \(\mathbf F_p^\times\).

No zero residue, equal pair-score residue, equal pair-sum residue, or
zero quadratic-potential increment can carry the excess.

The next step should study the nonzero multiplicative correlation of the
two pair-potential increment profiles, not another degeneracy cut.
