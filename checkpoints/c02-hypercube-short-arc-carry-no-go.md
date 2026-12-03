# C02 checkpoint — broad fixed-t carry planes can all be pure short-arc matchings

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED scalable combinatorial no-go for the carry-topology route. This is not a physical cubic counterexample. Scalar eighth remains OPEN.

The latest native scalar lower supplies rich fixed-\((p,t,C)\) cells whose
integer pair-score carries satisfy
\[
k\longleftrightarrow k-K,\qquad t=pK\ne0.
\]
A tempting successor is:

> many fixed-\(t\) records in many broad planes should force long carry
> chains / long exact pair-score arithmetic progressions.

That implication is false even at the **maximal fixed-\(t\) same-record
budget** and even with exact-score multiplicity one.

There is an explicit family with:

- one prime/modulus \(p\);
- one common nonzero exact level \(t\);
- \(L\) distinct residue score planes \(C\);
- \(N\) exact pair-score vertices in every plane;
- exactly \(N/2\) fixed-\(t\) record edges in every plane;
- every fixed-\(t\) carry component a single edge;
- total exact-score vertices \(LN\);
- total fixed-\(t\) records \(LN/2\).

Taking
\[
L=N\asymp n,\qquad p\ge L,
\]
uses only
\[
LN\asymp n^2
\]
score vertices and gives
\[
\asymp n^2
\]
fixed-\(t\) records, while **all \(n\) broad planes are pure matchings**.

Thus the fixed-level budget
\[
\sum_C U_C(t)\le n^{2+o(1)}
\]
and the one-dimensional carry graph do not force any long-chain branch.
The remaining short-arc route must use information absent from the carry
graph itself: physical cubic realization, original row/cofactor phase,
cross-prime compatibility, or another genuine non-coboundary label.

The same construction also has polynomial additive energy
\[
E^+(S)=|S|^{\log_2 6}
=|S|^{2+\log_2(3/2)},
\]
with
\[
\log_2(3/2)=0.584962\ldots,
\]
despite being three-term-progression-free. Therefore even a fixed-power
local self-energy excess does not, by itself, force long carry chains.

---

## 1. The digit cube

Fix an integer base
\[
B\ge3
\]
and an integer dimension
\[
m\ge1.
\]
Put
\[
\boxed{
S_m
=
\left\{
\sum_{i=0}^{m-1}\varepsilon_i B^i:
\varepsilon_i\in\{0,1\}
\right\}.
}
\tag{1}
\]
Then
\[
|S_m|=N:=2^m.
\tag{2}
\]

Because all digits are \(0\) or \(1\) and \(B\ge3\), every sum of two
elements has digit coordinates in \(\{0,1,2\}\) with no carrying.

---

## 2. \(S_m\) has no nontrivial three-term arithmetic progression

Suppose
\[
x,z,y\in S_m,\qquad x+z=2y.
\tag{3}
\]
There is no carrying in either side of (3). In every digit coordinate,
\[
\varepsilon_i(x)+\varepsilon_i(z)
=
2\varepsilon_i(y),
\]
with all three digits in \(\{0,1\}\).

The only possibilities are
\[
(0,0,0),\qquad (1,1,1).
\]
Hence
\[
x=y=z.
\]

Therefore
\[
\boxed{S_m\text{ is nontrivially 3AP-free}.}
\tag{4}
\]

Equivalently, for every nonzero integer \(d\), the graph on \(S_m\) with
edges
\[
s\longleftrightarrow s-d
\tag{5}
\]
has maximum degree at most one. Indeed two consecutive edges would give
\[
s-d,\ s,\ s+d
\]
as a nontrivial three-term progression.

Thus every nonzero-difference graph is a matching.

---

## 3. One fixed difference already gives a linear-size matching

Choose one coordinate
\[
0\le j<m
\]
and put
\[
d=B^j.
\tag{6}
\]

Every element of \(S_m\) whose \(j\)-th digit is \(1\) has a unique partner
obtained by changing that digit to \(0\). Hence
\[
\boxed{
\#\{(s,s-d)\in S_m^2\}=N/2.
}
\tag{7}
\]

By (4), these \(N/2\) edges are pairwise disjoint components of length one.

So a fixed exact shift can support a **linear fraction of the whole score
plane** while the long-chain count is exactly zero.

---

## 4. Put the same matching into many residue planes at one common exact level

Fix
\[
p\ge L
\]
and choose distinct residues
\[
C=0,1,\ldots,L-1.
\]

For every \(C\), define the exact score set
\[
\boxed{
S_{m,C}=C+pS_m.
}
\tag{8}
\]

All scores in \(S_{m,C}\) lie in the residue plane \(C\bmod p\), and
different \(C\)'s give disjoint exact score sets.

Use the common exact nonzero level
\[
\boxed{
t=pd=pB^j.
}
\tag{9}
\]

Inside every plane,
\[
(C+ps)-(C+p(s-d))=pd=t.
\]
Therefore (7) becomes
\[
\boxed{
U_C(t)=N/2
}
\tag{10}
\]
with exact-score multiplicity one.

Since affine scaling and translation preserve the 3AP-free property, the
fixed-\(t\) carry graph in every plane is still a matching.

Hence simultaneously for all \(L\) planes:
\[
\boxed{
\begin{aligned}
\#\text{ exact score vertices} &= LN,\\
\#\text{ fixed-}t\text{ records} &= LN/2,\\
\text{long carry chains} &=0.
\end{aligned}
}
\tag{11}
\]

Taking
\[
L=N\asymp n
\]
makes (11)
\[
\boxed{
\#\text{vertices}\asymp n^2,\qquad
\#\text{fixed-}t\text{ records}\asymp n^2,
}
\tag{12}
\]
which saturates the scale of C02's fixed-level same-record budget.

This is the key multi-plane no-go: even maximal fixed-\(t\) record supply
can be distributed over polynomially many broad planes with **only isolated
carry arcs**.

---

## 5. Exact additive energy is polynomially superquadratic

Let
\[
E^+(S_m)
=
\#\{(a,b,c,d)\in S_m^4:a+b=c+d\}.
\tag{13}
\]

Again there is no carrying between base-\(B\) digit coordinates. In one
coordinate the number of quadruples
\[
(\alpha,\beta,\gamma,\delta)\in\{0,1\}^4
\]
with
\[
\alpha+\beta=\gamma+\delta
\]
is
\[
1+4+1=6.
\]
The coordinates are independent, so
\[
\boxed{
E^+(S_m)=6^m.
}
\tag{14}
\]

Since
\[
N=2^m,
\]
\[
\boxed{
E^+(S_m)
=
N^{\log_2 6}
=
N^{2+\log_2(3/2)}.
}
\tag{15}
\]

The zero difference contributes only
\[
N^2,
\]
so the nonzero-difference energy is
\[
6^m-N^2\asymp6^m.
\tag{16}
\]

Thus a 3AP-free score support whose every nonzero carry graph is a matching
can still have a fixed polynomial additive-energy excess
\[
\boxed{
\sigma_0=\log_2(3/2)=0.584962\ldots.
}
\tag{17}
\]

In particular, no theorem of the form

> \(E^+(S)\ge |S|^{2+\sigma}\) with fixed small \(\sigma>0\)
> forces a long carry chain

can hold from additive energy and carry topology alone, at least throughout
the range
\[
0<\sigma\le\sigma_0.
\]

---

## 6. What this model does and does not satisfy

It exactly preserves the combinatorial data used by the current carry-only
branch:

1. one genuine common \(p\);
2. one common nonzero exact \(t\) with \(p\mid t\);
3. one deterministic residue plane \(C\) per score set;
4. exact-score fibre multiplicity \(1\);
5. the fixed-\(t\) same-record budget;
6. polynomially many broad \(C\)-planes;
7. large fixed-\(t\) matching fans;
8. no long carry component at all.

It is **not** claimed that the abstract score vertices are simultaneously
realized as
\[
P(u)+P(v)
\]
by one physical cubic root set \(A\), nor that the same construction can be
replicated over a polynomial bank of different primes while keeping
polynomial-height physical scores.

Those missing requirements are precisely the information a successful
successor must exploit.

---

## 7. Consequence for the live C02 routing

The latest native support theorem gives, in each surviving physical
\((p,t,C)\) cell, a large private fixed-\(t\) matching. The present model
shows that the following inference is unsafe:

\[
\boxed{
\text{many private fixed-}t\text{ carry edges}
\Longrightarrow
\text{one long exact-score AP}.
}
\tag{18}
\]

It remains false even when:

- many score planes are simultaneously broad;
- the total fixed-\(t\) record count is maximal;
- exact score multiplicity is one;
- local additive energy is polynomially superquadratic.

Therefore the short-arc branch is genuine and should not be treated as an
error term.

The highest-value next theorem must add at least one of:

1. **physical cubic realization:** show that a digit-cube-like short-arc
   support cannot occur for actual pair scores \(P(u)+P(v)\) at the required
   density;
2. **cross-prime compatibility:** exploit that the same physical pair-score
   set is seen by many good primes, while an abstract per-prime digit cube
   is free to change with \(p\);
3. **non-coboundary phase:** on the private matching fans, retain the actual
   B09/cofactor/B04 phase and prove cancellation or a paid structural
   concentration;
4. **original-row coupling:** use the true row weights/labels that the
   abstract exact-score model intentionally omits.

Carry topology alone is exhausted.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
