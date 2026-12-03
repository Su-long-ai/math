# Integrator checkpoint — zero-curl excess forces polynomial synchronized same-level strips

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

Then the off-diagonal zero-integer-curl rectangle count is exactly
[
oxed{
Z
=
sum_{i
e i'}sum_{h
e0}
m_{i,i'}(h)igl(m_{i,i'}(h)-1igr).
}
	ag{2}
]
Moreover the total one-column vertical incidence mass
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
occupied cells, and the last inequality uses (Ele n^{2+o(1)}).

Consequently, if the canonical pointwise lower gives
[
Zge n^{3+delta-o(1)}
	ag{5}
]
for a fixed (delta>0), then:

1. there exists a genuine synchronized two-row, same-exact-level strip with
   [
   oxed{
   m_{i,i'}(h)ge rac{Z}{W}
   ge n^{delta-o(1)};
   }
   	ag{6}
   ]
2. more strongly, with
   [
   T:=rac{Z}{4W},
   	ag{7}
   ]
   at least (3Z/4) of the ordered zero-curl rectangles lie in strips with
   [
   oxed{
   m_{i,i'}(h)ge Tge n^{delta-o(1)}.
   }
   	ag{8}
   ]

Thus a fixed-power scalar excess cannot be carried by only short
same-(h) common-translate lists. On almost every typical native prime pair
from the canonical source, a fixed positive fraction of the zero-curl
rectangle mass is already organized into polynomial-length synchronized
two-port books.

This is an inverse theorem for the exact positive CRT source; it uses no
post-hoc character, no modular substitute for the integer carry, and no
flattening of the physical row/column matching structure.

---

## 1. Exact rectangle decomposition

For fixed distinct rows (i,i'), two distinct common columns (j,j') form
a zero-curl rectangle iff
[
s_{ij}-s_{i'j}=s_{ij'}-s_{i'j'}.
]
Equivalently
[
h_j=h_{j'}.
]
Therefore the number of ordered distinct column pairs in one level class is
[
m_{i,i'}(h)(m_{i,i'}(h)-1),
]
and summing proves (2).

All endpoint-alias and zero-level sectors have already been deleted in the
canonical supplier, so (2) is a count of the genuine live rectangles.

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
rac n2 E.
]
The number of selected cells is at most the number of physical unordered
root pairs, hence (Ele n^{2+o(1)}). This proves (4).

No score-fibre estimate is used here.

---

## 3. One polynomial strip is unavoidable

Let
[
M_*=max_{i
e i',,h
e0}m_{i,i'}(h).
]
Since
[
m(m-1)le m^2le M_*m,
]
(2)--(3) give
[
Zle M_*W.
]
Thus
[
M_*ge Z/W.
]
Under (5) and (4),
[
M_*ge n^{delta-o(1)}.
]
This proves (6).

So every typical ((p,q)) in the pointwise excess regime contains at least
one literal polynomial-size synchronized two-port book on two actual
(p)-rows and one actual nonzero (q)-native level (h).

---

## 4. Most rectangle mass lies on polynomial strips

Define
[
T=Z/(4W).
]
For all buckets with (m<T),
[
m(m-1)le m^2<Tm.
]
Hence their total rectangle contribution is
[
< Tsum m
=TW
=Z/4.
]
Therefore strips with (mge T) carry at least
[
3Z/4
]
of the ordered zero-curl rectangle count.

Using (4)--(5),
[
Tge n^{delta-o(1)}.
]
This proves (8).

The conclusion is substantially stronger than merely extracting one long
strip: a constant fraction of the original pointwise lower survives after
discarding every subpolynomial common-translate list.

---

## 5. Why this is useful and what it does not prove

This does **not** close the scalar eighth. A polynomial same-(h) strip is
a real sharpness model already allowed by the projection-order audit:
fixed (h) does not imply a subpower column fibre.

What changes is the correct next state.

The positive/CRT route may now restrict to books
[
mathcal B(i,i',h)
=
{R_j: h_j=h}
]
with
[
|mathcal B|ge n^{delta-o(1)}
]
while losing only a constant fraction of the zero-curl rectangle mass.

Every member of such a book is simultaneously:

- a genuine vertical (q)-record at one exact nonzero level (h);
- tied to the same two original (p)-rows;
- one leaf of the synchronized two-port physical geometry;
- still supported on unique CRT cells and matching roots.

Therefore the next theorem should exploit **coupling between the two ports
on one polynomial book**, not another fixed-(h) pointwise fibre count.

In particular, this is the correct carrier on which to test:

1. a synchronized two-port relative-energy theorem stronger than the
   one-port relative-Sidon no-go;
2. a legal graph-voltage/native-character (S_4) insertion before the
   scalar code sum;
3. a theorem that a polynomial two-port book forces one of the already-paid
   rich bounded-degree carriers.

No conclusion may be drawn from one-port algebraicity alone.

---

## 6. Successor

Use (8) before any Cauchy over the (q)-native difference code.

For one heavy book (mathcal B(i,i',h)), form the two genuine physical port
label curves carried by the common original (p)-rows and the varying
(q)-columns. The falsifiable next target is:

> either the synchronized two-port label map has relative energy
> (n^{c-o(1)}|mathcal B|^2) for some fixed (c>0), forcing a paid
> cross-port algebraic carrier, or its relative fibres remain Sidon-scale,
> in which case insert that fact directly into the zero-curl (S_4) ledger
> and quantify the resulting strict saving.

This is now a polynomial-book problem, not an arbitrary CRT-matrix problem.
