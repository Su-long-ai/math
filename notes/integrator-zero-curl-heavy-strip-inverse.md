# Integrator checkpoint — zero-curl excess forces polynomial root-private synchronized strips

**Status: PROVED deterministic inverse on the canonical single-real-pair CRT matrix. Scalar eighth remains OPEN.**

Work on one of the genuine frozen ((p,q)) arrays from
`notes/support-native-crt-single-pair-matrix.md`, with
[
p,qasymp n.
]
Each occupied cell ((i,j)) contains one actual unordered physical pair with
exact integer pair score (s_{ij}). Every row and every column is a matching
of the (n) physical roots.

For two distinct (p)-rows (i,i'), every common (q)-column (j) gives
the genuine vertical (q)-record
[
R_j=(U_{ij},U_{i'j}),
qquad
h_j=s_{ij}-s_{i'j}.
]
For an exact nonzero level (h), put
[
m_{i,i'}(h)
=
#{j: (i,j),(i',j)	ext{ occupied and }h_j=h}.
	ag{1}
]

Let (Z_{m live}) be the number of **ordered endpoint-disjoint**
zero-integer-curl rectangles on the retained live carrier. Then
[
oxed{
Z_{m live}
le
sum_{i
e i'}sum_{h
e0}m_{i,i'}(h)^2.
}
	ag{2}
]
The total one-column vertical incidence mass
[
W
=
sum_{i
e i'}sum_{h
e0}m_{i,i'}(h)
	ag{3}
]
satisfies
[
oxed{
Wle sum_j d_j(d_j-1)le Delta_{m col}Ele rac n2,Ele n^{3+o(1)},
}
	ag{4}
]
where (d_j) is the occupied degree of column (j), (E) is the number of
occupied cells, and (Ele n^{2+o(1)}).

Consequently, if the canonical pointwise lower gives
[
Z_{m live}ge n^{3+delta-o(1)}
	ag{5}
]
for fixed (delta>0), then:

1. there exists a genuine synchronized two-row, same-exact-level strip with
   [
   oxed{
   m_{i,i'}(h)ge rac{Z_{m live}}{W}
   ge n^{delta-o(1)};
   }
   	ag{6}
   ]
2. with
   [
   T:=rac{Z_{m live}}{4W},
   	ag{7}
   ]
   at least (3Z_{m live}/4) of the **live** zero-curl rectangles lie in
   strips with
   [
   oxed{
   m_{i,i'}(h)ge Tge n^{delta-o(1)};
   }
   	ag{8}
   ]
3. every such strip contains a root-private synchronized subbook of size at
   least
   [
   oxed{
   rac15,m_{i,i'}(h),
   }
   	ag{9}
   ]
   in which **every pair of distinct leaves is endpoint-disjoint** and hence
   is a genuine live zero-curl rectangle.

Thus a fixed-power scalar excess cannot be carried by only short same-(h)
lists. On almost every typical native prime pair, a constant fraction of the
live zero-curl mass is supported on polynomial-length synchronized two-port
strips, and each heavy strip contains a polynomial-size globally
root-private book.

No post-hoc character, modular substitute for the integer carry, or
flattening of the physical matching structure is used.

---

## 1. Exact same-level condition

For fixed distinct rows (i,i'), two distinct common columns (j,j')
satisfy the integer zero-curl identity iff
[
s_{ij}-s_{i'j}=s_{ij'}-s_{i'j'}.
]
Equivalently
[
h_j=h_{j'}.
]

If the four physical pairs also have eight distinct roots, this is one live
rectangle. Therefore the live count in one bucket is at most
[
m_{i,i'}(h)(m_{i,i'}(h)-1)
<
m_{i,i'}(h)^2.
]
Summing gives (2).

This inequality, rather than an equality, is the correct statement because
the frozen array itself may still contain column pairs with a cross-row root
alias; the canonical scalar supplier deletes those bad **rectangles**, not
necessarily the individual cells.

---

## 2. Total vertical incidence mass

For one column (j), let (d_j) be its number of occupied rows. It
contributes exactly
[
d_j(d_j-1)
]
ordered distinct row pairs before the exact (h)-partition. Hence
[
Wle sum_jd_j(d_j-1).
]

Because every column is a matching of physical roots,
[
d_jle n/2.
]
Also
[
sum_jd_j=E.
]
Therefore
[
W
le
Delta_{m col}sum_jd_j
le
rac n2E.
]
The selected cells are actual unordered root pairs, so
[
Ele n^{2+o(1)}.
]
This proves (4).

---

## 3. One polynomial synchronized strip is unavoidable

Let
[
M_*=max_{i
e i',,h
e0}m_{i,i'}(h).
]
From (2),
[
Z_{m live}
le
sum m^2
le
M_*sum m
=
M_*W.
]
Thus
[
M_*ge Z_{m live}/W.
]
Using (4)--(5),
[
M_*ge n^{delta-o(1)}.
]
This proves (6).

So every typical ((p,q)) in the pointwise excess regime contains a literal
polynomial-size synchronized two-port book on two actual (p)-rows and one
actual nonzero (q)-native level (h).

---

## 4. Most live rectangle mass lies on polynomial strips

Set
[
T=Z_{m live}/(4W).
]
For every bucket with (m<T), its live rectangle count is at most
[
m(m-1)<m^2<Tm.
]
Hence the total live contribution of all short buckets is
[
<
Tsum m
=
TW
=
Z_{m live}/4.
]
Therefore long strips (mge T) carry at least
[
3Z_{m live}/4
]
of the original live rectangle count.

By (4)--(5),
[
Tge n^{delta-o(1)}.
]
This proves (8).

---

## 5. Matching geometry upgrades every heavy strip to a root-private book

Fix one bucket
[
mathcal B={R_j:h_j=h}
]
of size (m).

A leaf (R_j) consists of the two physical pairs
[
U_{ij},qquad U_{i'j}.
]
They are root-disjoint because column (j) is a matching.

For two different columns (j,k):

- (U_{ij}) and (U_{ik}) are disjoint because row (i) is a matching;
- (U_{i'j}) and (U_{i'k}) are disjoint because row (i') is a matching.

Thus a conflict can only be a **cross-row** reuse:
a root of (U_{ij}) reappears in (U_{i'k}), or a root of (U_{i'j})
reappears in (U_{ik}).

Each physical root occurs at most once in row (i) and at most once in row
(i'). Hence every one of the four roots of (R_j) can create a conflict
with at most one other column. The conflict graph on the (m) leaves has
[
oxed{Delta_{m conflict}le4.}
	ag{10}
]

Therefore it is 5-colourable by the greedy algorithm. One colour class has
size at least
[
m/5.
]
Inside a colour class no two leaves share a physical root. Since all leaves
already have the same exact (h), every ordered pair of distinct leaves in
that class is a genuine endpoint-disjoint zero-curl rectangle.

This proves (9).

A slightly stronger aggregate statement follows. If the colour sizes are
(m_1,dots,m_5), then
[
sum_{c=1}^5m_c(m_c-1)
=
sum_cm_c^2-m
ge
rac{m^2}{5}-m.
	ag{11}
]
So for polynomial (m), a constant fraction of the complete same-(h)
rectangle density is already realized by root-private subbooks.

---

## 6. What this changes

This does **not** prove a small fixed-(h) fibre. Polynomial common-translate
lists are genuine and remain allowed.

What is now rigorous is that the positive/CRT route may focus on
root-private books
[
mathcal B^circ(i,i',h)
]
with
[
|mathcal B^circ|
ge
n^{delta-o(1)}
]
without returning to arbitrary CRT matrices or paying an (n)-scale
endpoint-alias loss.

Every leaf is simultaneously:

- a genuine vertical (q)-record at one exact nonzero level (h);
- tied to the same two original (p)-rows;
- supported on unique CRT cells;
- root-private across the selected book;
- a synchronized two-port physical state.

This is precisely the carrier needed for cross-port algebraic/character
arguments.

---

## 7. Successor

Use the root-private polynomial book **before** any Cauchy over the
(q)-native difference code.

The next falsifiable theorem is:

> for a root-private synchronized book on fixed ((i,i',h)), either the
> two-port relative-label map has a genuine power collision beyond the
> one-port Sidon scale and therefore forces a paid cross-port algebraic
> carrier, or the synchronized two-port TT* relation itself has a strict
> weighted (S_4) upper.

One-port relative-Sidon is already a theorem and must not be used as a
contradiction. The gain, if it exists, must come from the coupling of the
two physical ports under the common original row pair and exact level.
