# C02 checkpoint — zero-holonomy supersaturation contains a polynomial equal-sum petal matching

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED deterministic additive extraction from the supersaturated zero-holonomy branch. Scalar eighth remains OPEN.

Continue from checkpoint c02-rainbow-carry-supersaturation-energy.md.

Let \(\mathcal D\) be the set of \(R\) distinct exact carry colours. Fix \(k\ge2\) with

\[
R^k\ge K^{1+\sigma}
\tag{1}
\]

for some fixed \(\sigma>0\).

If the zero exact-holonomy branch dominates, the previous checkpoint gives a distinct-entry \(k\)-fold additive energy lower

\[
E_k^{\rm rb}(\mathcal D)
\ge
R^{2k}K^{-1-o(1)}.
\tag{2}
\]

Hence there is one exact integer sum \(s_*\) with at least

\[
R^kK^{-1-o(1)}
\tag{3}
\]

ordered \(k\)-tuples of pairwise distinct carries summing to \(s_*\).

After forgetting order, the family of \(k\)-element carry subsets of sum \(s_*\) has size

\[
F\ge \frac1{k!}R^kK^{-1-o(1)}.
\tag{4}
\]

By the fixed-uniformity Erdős--Rado sunflower lemma, this family contains a sunflower with

\[
\boxed{
r\ge c_k F^{1/k}
\ge
R\,K^{-1/k-o(1)}
}
\tag{5}
\]

petals.

Because all sunflower members have the same exact integer sum, after deleting the common core the petals themselves all have the same exact integer sum. The petals are pairwise disjoint.

Moreover their common petal size \(t\) satisfies

\[
\boxed{2\le t\le k.}
\tag{6}
\]

Thus the zero-holonomy broad-carry branch contains

\[
\boxed{
r\ge R K^{-1/k-o(1)}
}
\]

pairwise disjoint \(t\)-subsets

\[
P_1,\dots,P_r\subset\mathcal D,
\qquad |P_i|=t,
\]

with

\[
\boxed{
\sum_{D\in P_1}D
=
\cdots
=
\sum_{D\in P_r}D
=
S_0
}
\tag{7}
\]

for one literal exact integer \(S_0\).

Under (1),

\[
r\ge K^{\sigma/k-o(1)},
\tag{8}
\]

so this is a genuine fixed-power matching of bounded-length exact equal-sum carry blocks.

This is stronger and more structured than a high-order energy statement. It still does not by itself identify a characteristic-zero root-coordinate carrier; the next arithmetic task is to exploit the physical matching attached to each carry colour.

---

## 1. Popular exact k-sum

Let

\[
r_k^{\rm dist}(s)
=
\#\{
(D_1,\dots,D_k)\in\mathcal D^k:
D_i\text{ pairwise distinct},
\ D_1+\cdots+D_k=s
\}.
\]

The restricted rainbow energy is bounded above by the ordinary distinct-entry energy:

\[
E_k^{\rm rb}(\mathcal D)
\le
\sum_s
\bigl(r_k^{\rm dist}(s)\bigr)^2.
\tag{9}
\]

Also

\[
\sum_s r_k^{\rm dist}(s)
\le
R^k.
\tag{10}
\]

Therefore

\[
\max_s r_k^{\rm dist}(s)
\ge
\frac{
\sum_s(r_k^{\rm dist}(s))^2
}{
\sum_s r_k^{\rm dist}(s)
}
\ge
R^kK^{-1-o(1)}.
\tag{11}
\]

Fix such an integer sum \(s_*\).

---

## 2. Pass from ordered tuples to a k-uniform set family

Every \(k\)-element subset of \(\mathcal D\) has at most \(k!\) orderings.

Hence the family

\[
\mathcal F
=
\left\{
A\subset\mathcal D:
|A|=k,\quad
\sum_{D\in A}D=s_*
\right\}
\]

satisfies

\[
|\mathcal F|
\ge
\frac1{k!}
R^kK^{-1-o(1)}.
\tag{12}
\]

All members of \(\mathcal F\) are honest sets because the tuples in (11) have pairwise distinct carries.

---

## 3. Fixed-k sunflower extraction

Use the classical Erdős--Rado sunflower lemma in its fixed-\(k\) form:

> if a \(k\)-uniform family contains more than
> \[
> k!(r-1)^k
> \]
> members, it contains an \(r\)-sunflower.

Choose

\[
r
=
\left\lfloor
c_k |\mathcal F|^{1/k}
\right\rfloor
\]

with \(c_k>0\) sufficiently small depending only on \(k\).

Then \(\mathcal F\) contains sets

\[
A_1,\dots,A_r
\]

with one common core \(C\) such that

\[
A_i\cap A_j=C
\qquad(i\ne j).
\tag{13}
\]

Write

\[
P_i=A_i\setminus C.
\]

The petals \(P_i\) are pairwise disjoint and all have the same size

\[
t=k-|C|.
\tag{14}
\]

From (12),

\[
r
\gg_k
|\mathcal F|^{1/k}
\ge
R K^{-1/k-o(1)}.
\tag{15}
\]

This proves (5).

---

## 4. Equal total sum passes to the petals

Every \(A_i\) has the same exact integer sum \(s_*\). Therefore

\[
\sum_{D\in P_i}D
=
s_*-\sum_{D\in C}D
=:S_0
\tag{16}
\]

for every \(i\).

So (7) holds exactly in \(\mathbb Z\), not only modulo \(p\), \(q\), or \(pq\).

---

## 5. Petal size cannot be 0 or 1

Since the \(A_i\) are distinct, \(t\ne0\).

If \(t=1\), write

\[
P_i=\{D_i\}.
\]

Equation (16) gives

\[
D_i=S_0
\]

for every \(i\), so all singleton petals are the same set. This contradicts pairwise disjointness once \(r>1\).

Under (1), (15) gives \(r\to\infty\), so for large \(K\),

\[
\boxed{t\ge2.}
\]

Of course \(t\le k\).

---

## 6. Power size

Assume (1):

\[
R^k\ge K^{1+\sigma}.
\]

Then

\[
R\ge K^{(1+\sigma)/k}.
\]

Substitute into (15):

\[
r
\ge
K^{(1+\sigma)/k}
K^{-1/k-o(1)}
=
\boxed{
K^{\sigma/k-o(1)}
}.
\tag{17}
\]

So the petal matching has fixed-power cardinality.

---

## 7. Arithmetic forms of the terminal petal object

There are only finitely many possible \(t\in\{2,\dots,k\}\). After a finite refinement, one may fix \(t\).

The terminal exact-carry structure is then:

\[
\boxed{
P_1,\dots,P_r
\text{ pairwise disjoint},\qquad
|P_i|=t,\qquad
\sum_{D\in P_i}D=S_0.
}
\tag{18}
\]

Two cases are especially concrete.

### t = 2

Each petal is an unordered pair

\[
P_i=\{D_i,D_i'\}
\]

with

\[
D_i+D_i'=S_0.
\]

Thus the carry set contains a polynomial-size exact reflection matching under

\[
D\longmapsto S_0-D.
\tag{19}
\]

All \(2r\) carries are distinct.

### t >= 3

There are polynomially many pairwise disjoint bounded-size carry blocks with exactly the same integer sum.

This is an exact characteristic-zero additive matching, not a modular energy statistic.

---

## 8. Physical interpretation and remaining gap

Every carry colour \(D\in\mathcal D\) already comes with a \(K^{1-o(1)}\)-sized physical boundary matching from the fixed-label multicarry fan.

Therefore (18) supplies \(r\) pairwise colour-disjoint bounded packets, each packet consisting of \(t\) heavy physical carry matchings, with one common exact integer total carry.

What is **not** yet proved is a simultaneous choice of one physical edge from every colour in a petal which forms a common boundary path or a bounded root-coordinate carrier.

That synchronization is exactly where the synchronized-strip arithmetic must enter.

The next useful theorem can now target one of:

1. **t=2 reflection packet:** show a polynomial family of heavy carry colours paired by \(D+D'=S_0\) forces a low-complexity lift relation or a paid exact carrier;
2. **t>=3 equal-sum packet:** show a polynomial family of disjoint equal-sum carry blocks forces low doubling of the exact lift sequence or a bounded-degree carrier;
3. construct a genuine synchronized-strip countermodel realizing (18) without either consequence.

Thus the zero-holonomy branch has been reduced from a diffuse high-order energy statement to a bounded-uniformity exact matching problem.

No global STATUS.md / HANDOFF.md edit is made.
