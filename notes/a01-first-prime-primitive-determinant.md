# A01 — the genuine first prime lies in the primitive determinant, not a derivative conductor

Status: **PROVED specialization of A07 on the A01 bad cell.**  The fixed-level
target remains OPEN.

This note imports A07's primitive determinant / derivative-conductor normal
form and specializes it to a genuine A01 first prime
\[
p\asymp M^{1-o(1)}
\]
dividing the superlinear bad level.

Work after the fixed integral depression
\[
f(u)=u^3+\kappa u
\]
and the usual \(O_P(1)\) tail cleanup.  A record on the nonzero level
\[
\tau=f(x)+f(w)-f(y)-f(z)
\]
has
\[
s=x+w,\qquad r=y+z,
\]
\[
a=x^2-xw+w^2+\kappa,\qquad
b=y^2-yz+z^2+\kappa,
\]
so
\[
\boxed{\tau=sa-rb.}\tag{1}
\]

Let
\[
g=(s,r),\qquad h=(a,b),
\]
and write
\[
s=gs_0,\quad r=gr_0,\qquad
a=ha_0,\quad b=hb_0.
\]
A07 proves
\[
\boxed{
s_0a_0-r_0b_0=\frac{\tau}{gh}.
}\tag{2}
\]

## 1. Records with the first prime dividing one physical factor are target-sized

Let \(p\) be one genuine first prime attached to this level.  We may assume
\(p\) avoids the fixed normalization constants, and
\[
p=M^{1-o(1)}.
\]

### The pair-sum factors

Suppose
\[
p\mid s=x+w.
\]
For each actual \(x\in A\), the partner \(w\) lies in one residue class
modulo \(p\):
\[
w\equiv-x\pmod p.
\]
The physical interval has length \(O(M)\), so there are
\[
O(1+M/p)=M^{o(1)}
\]
possible integer \(w\)'s for one \(x\).  Hence there are only
\[
M^{o(1)}n
\]
actual outer pairs with \(p\mid s\).

For one such outer pair, the inner pair score is fixed:
\[
f(y)+f(z)=f(x)+f(w)-\tau.
\]
The positive-domain binary cubic two-sum divisor theorem gives only
\(M^{o(1)}\) actual ordered inner pairs.  Therefore
\[
\boxed{
\#\{\text{level-\(\tau\) records}:p\mid s\}
\ll M^{o(1)}n.
}\tag{3}
\]
The same proof gives the identical bound for \(p\mid r\).

### The quadratic pair factors

Suppose
\[
p\mid a=x^2-xw+w^2+\kappa.
\]
For fixed \(x\), this is a genuine quadratic congruence in \(w\), with
leading coefficient \(1\).  It has at most two residue classes modulo \(p\).
Each class has only
\[
O(1+M/p)=M^{o(1)}
\]
physical integer lifts.  Thus there are again \(M^{o(1)}n\) outer pairs, and
the opposite binary cubic score has \(M^{o(1)}\) completions.  Hence
\[
\boxed{
\#\{\text{level-\(\tau\) records}:p\mid a\}
\ll M^{o(1)}n.
}\tag{4}
\]
Likewise for \(p\mid b\).

Combining (3)--(4),
\[
\boxed{
\#\{\text{level-\(\tau\) records}:p\mid srab\}
\ll M^{o(1)}n.
}\tag{5}
\]

## 2. The superlinear A01 cell is completely primitive at its first prime

The A01 bad cell has marked level mass
\[
m_{p,\tau}\ge n^{1+\delta/2-o(1)}.
\]
Equation (5) is negligible against this mass.  After deletion we may impose
\[
\boxed{
p\nmid s r a b.
}\tag{6}
\]

In particular
\[
p\nmid g h.
\tag{7}
\]
Since \(p\mid\tau\), equation (2) gives
\[
\boxed{
p\mid s_0a_0-r_0b_0,
\qquad
p\nmid s_0r_0a_0b_0.
}\tag{8}
\]

Thus the primitive matrix
\[
\mathcal M=
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
\]
has rank exactly one modulo \(p\), with all four entries nonzero.

Equivalently there is one
\[
\lambda\in\mathbf F_p^\times
\]
such that
\[
\boxed{
s_0\equiv\lambda r_0,\qquad
b_0\equiv\lambda a_0\pmod p.
}\tag{9}
\]

## 3. The first prime is absent from both derivative-conductor corners

A07 identifies
\[
c_U=(s,a)=(s,f'(x))=(s,f'(w)),
\]
\[
c_V=(r,b)=(r,f'(y))=(r,f'(z)).
\]
From (6),
\[
\boxed{
p\nmid c_Uc_V.
}\tag{10}
\]

So the actual large first prime is **not** a reusable derivative-conductor
modulus on the final A01 survivor.  It lies only in the primitive determinant
of the two physical same-sign rows.

This rules out a tempting but false successor: the main composite-prefix /
large-derivative-conductor machinery cannot simply absorb the genuine first
prime on the bad cell.

## 4. Relation to the lifted-root endpoint

The preceding A01 lifted-root note writes one exact first-prime score as
\[
P(x)-P(y)=G+pk.
\]
That description says the hard information is the quotient lift \(k\).

The present determinant description says the same large prime makes a
primitive \(2\times2\) physical matrix rank one modulo \(p\), but supplies no
large derivative conductor.

These two forms are complementary:

- lifted-root form: keep the \(p\)-adic quotient digit;
- determinant form: keep the primitive rank-one relation among physical
  pair factors.

Any successful integer/p-adic successor must use one of these two pieces of
primitive information.  Searching for a large shared gcd at the first prime
is now provably the wrong route.
