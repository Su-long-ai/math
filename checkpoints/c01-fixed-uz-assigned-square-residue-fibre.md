# C01 checkpoint — fixed \((\Delta\Sigma,\Delta\Tau)\) assigned-prime square residue has rooted subpower fibre

**Status: PROVED local \(\beta=0\) residue theorem on the current critical first-prime cell.**  
The scalar eighth remains OPEN because aggregation over the exact \((u,z)\) coordinates is a separate norm problem.

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
and one fixed nonzero exact scalar level
\[
D=t,\qquad p\mid D,
\]
where \(p\) is a genuine first prime in the current critical fixed-ratio cell,
so
\[
M/p=M^{o(1)}.
\]

For a source record \(q_0\), fix exact
\[
u=\Delta\Sigma,\qquad z=\Delta\Tau.
\]
Write
\[
y=\Delta k.
\]
Then for every prescribed residue
\[
w\in\mathbf F_p
\]
the condition
\[
\boxed{y^2-z^2\equiv w\pmod p}
\tag{1}
\]
has only \(M^{o(1)}\) physical target records \(q_1\) per source, except when
the exact target sum
\[
\Sigma_1=0.
\]
That exceptional exact hyperplane contains only
\[
M^{o(1)}n
\]
records on the whole fixed nonzero level \(D\), hence contributes only
fifth-scale mass to a two-record count.

Thus the assigned-prime square coordinate itself has no hidden large rooted
fibre once exact \((u,z)\) are retained.

## 1. Natural-coordinate identities

For one record use
\[
(\Sigma,h,\Tau,k).
\]
The exact level identity is
\[
\boxed{
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
}
\tag{2}
\]

Fix a source
\[
(\Sigma_0,h_0,\Tau_0,k_0)
\]
and exact
\[
u=\Sigma_1-\Sigma_0,\qquad
z=\Tau_1-\Tau_0.
\]
Then the target values
\[
S:=\Sigma_1=\Sigma_0+u,\qquad
T:=\Tau_1=\Tau_0+z
\tag{3}
\]
are fixed.

The only remaining natural coordinates are
\[
h:=h_1,\qquad k_1=k_0+y.
\]

## 2. Case \(S\ne0\), \(p\nmid S\)

Solve (2) for \(y\):
\[
\boxed{
6S(y+k_0)
=
h^3+(3S^2-6T-8\kappa)h+8D.
}
\tag{4}
\]

Modulo \(p\), since \(S\) is a unit,
\[
y
\equiv
\frac{
h^3+(3S^2-6T-8\kappa)h+8D
}{6S}
-k_0.
\tag{5}
\]

Put
\[
c=z^2+w.
\]
Condition (1) is
\[
y^2\equiv c\pmod p.
\]
Substituting (5) gives a polynomial congruence in \(h\) of degree at most six:
\[
\boxed{
\Bigl(
h^3+(3S^2-6T-8\kappa)h+8D-6Sk_0
\Bigr)^2
\equiv
(6S)^2c
\pmod p.
}
\tag{6}
\]

Its leading coefficient is \(1\), so it is never the zero polynomial.
Therefore
\[
\boxed{\#\{h\bmod p\}\le6.}
\tag{7}
\]

Every physical record has
\[
|h|=O(M).
\]
On the current critical first-prime cell,
\[
M/p=M^{o(1)},
\]
so one residue class of \(h\bmod p\) has only \(M^{o(1)}\) exact integer
lifts. Hence (7) leaves
\[
M^{o(1)}
\]
possible exact \(h\)'s.

For each exact \(h\), equation (2) with \(S\ne0\) determines \(k_1\)
uniquely. The natural-coordinate physical fibre
\[
(\Sigma,h,\Tau,k)\mapsto(x,y,z,w)
\]
has size at most four. Therefore
\[
\boxed{
\#\{q_1:
q_0,u,z,w\text{ fixed},\ S\ne0,\ p\nmid S\}
\le M^{o(1)}.
}
\tag{8}
\]

## 3. Case \(S\ne0\), \(p\mid S\)

Now (4) cannot be divided by \(S\) modulo \(p\), but the exact level itself
is stronger.

Because
\[
p\mid D,\qquad p\mid S,
\]
reducing (2) modulo \(p\) gives
\[
0
\equiv
-h^3+6hT+8\kappa h
=
h(-h^2+6T+8\kappa)
\pmod p.
\tag{9}
\]

This is a genuine cubic with leading coefficient \(-1\), hence
\[
\boxed{\#\{h\bmod p\}\le3.}
\tag{10}
\]

Again each residue has only \(M^{o(1)}\) physical integer lifts.

Since \(S\ne0\) as an exact integer, equation (2) determines \(k_1\)
uniquely over \(\mathbf Q\), regardless of the fact that \(p\mid S\).
The natural-coordinate fibre is at most four. Thus
\[
\boxed{
\#\{q_1:
q_0,u,z,w\text{ fixed},\ S\ne0,\ p\mid S\}
\le M^{o(1)}.
}
\tag{11}
\]

Notice that the residue condition (1) is not even needed in this subcase.

## 4. The exact hyperplane \(S=0\) is globally fifth-scale

The only remaining case is
\[
\Sigma_1=0.
\]

Write a target record as
\[
(x,y,z,w),\qquad
x+y+z+w=0,
\]
so
\[
w=-x-y-z.
\]

Put
\[
s=y+z.
\]
For the depressed cubic, direct expansion gives the exact factorization
\[
\boxed{
D
=
-s\left(
2\kappa+2s^2+3sx-3sy+3x^2+3y^2
\right).
}
\tag{12}
\]

Since
\[
D\ne0,
\]
we have
\[
s\ne0,\qquad s\mid D.
\tag{13}
\]

The polynomial-height divisor theorem gives only
\[
M^{o(1)}
\]
possible exact values of \(s\).

Fix one such \(s\) and one physical \(x\in A\).
Equation (12) is a genuine quadratic equation in \(y\), with leading
coefficient
\[
-3s\ne0.
\]
Thus there are at most two possible \(y\)'s, and then
\[
z=s-y,\qquad
w=-x-s
\]
are determined.

Therefore the entire exact hyperplane satisfies
\[
\boxed{
\#\{q:
D(q)=D,\ \Sigma(q)=0\}
\ll
M^{o(1)}n.
}
\tag{14}
\]

Consequently, in any two-record collision count, pairing this exceptional
target sector with at most \(n^4\) source records costs
\[
\boxed{M^{o(1)}n^5,}
\tag{15}
\]
which is already at the scalar-fifth target scale.

The symmetric source-\(\Sigma=0\) sector is paid identically.

## 5. Rooted assigned-prime square-residue theorem

After deleting the fifth-scale exact-\(\Sigma=0\) sector, combine (8) and
(11):

\[
\boxed{
\#\left\{
q_1:
\begin{array}{l}
D(q_1)=D(q_0)=D,\quad p\mid D,\\
\Delta\Sigma=u,\quad \Delta\Tau=z,\\
(\Delta k)^2-z^2\equiv w\pmod p,\\
\Sigma(q_1)\ne0
\end{array}
\right\}
\le M^{o(1)}.
}
\tag{16}
\]

This holds uniformly in the source \(q_0\), exact \((u,z)\), and assigned
residue \(w\).

It is stronger locally than fixing the exact \(y=\Delta k\): one may collapse
all exact \(y\)'s in the same assigned-prime square bucket with no polynomial
rooted multiplicity.

## 6. Relation to the affine-center \(\beta=0\) obstruction

The integrator identity is
\[
W_\square
=
\frac94(y^2-z^2).
\tag{17}
\]

Therefore, at fixed exact \((u,z)\), every prescribed assigned-prime value
of
\[
W_\square\bmod p
\]
has rooted physical fibre \(M^{o(1)}\) after the paid \(\Sigma=0\) sector.

So the \(\beta=0\) obstruction cannot be blamed on a large local
square-residue fibre.

The only remaining loss can come from aggregation over many exact
\[
(u,z)
\]
cells and/or from repetition of the same physical source/endpoint
coefficients across those cells.

This matches the existing C01 zero-mode warning: exact coordinate
decomposition is not automatically a free Hilbert direct sum after endpoint
compression.

## 7. Successor

The next target is now an **\((u,z)\)-replication norm** rather than another
assigned-prime residue estimate.

A useful sufficient statement would bound, with the genuine row-normalized
weights, the embedding
\[
q_0
\longmapsto
\{(u,z,w,q_1)\}
\]
after the rooted fibre (16) has been collapsed.

Any proof must explicitly charge how many exact \((u,z)\) cells can reuse one
source/endpoint coefficient; simply declaring \((u,z)\) orthogonal would
repeat the already-audited exact-\(t\) mistake.

No global STATUS.md or HANDOFF.md edit is made.
