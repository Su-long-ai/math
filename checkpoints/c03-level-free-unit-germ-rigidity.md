# C03 checkpoint 73 — one exact canonical unit germ recovers edge shape and exact level with absolute multiplicity

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED level-free unit-germ rigidity on the live B04 unit chart. This repairs and strengthens checkpoint 72. Scalar eighth remains OPEN at global placement.

Checkpoint 72 used C01's simple-unit-branch theorem inside a synchronized book.
That theorem was originally stated with the exact edge level fixed in advance.
Since book leaf levels vary, a proof-order audit exposed a real scope gap.

The gap can be closed directly.

For one live B04 edge, write
\[
B=\alpha-1\ne0,\qquad \alpha\ne0,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1,
\]
\[
K=9a^2t\ne0,
\qquad
D_c=3ac-b^2.
\]

Let the canonical unit branch be
\[
F(W)
=
W+d_2W^{-2}+d_4W^{-4}+d_5W^{-5}
+d_6W^{-6}+d_7W^{-7}+d_8W^{-8}+\cdots .
\]

Then the three coefficients
\[
\boxed{(d_2,d_5,d_8)}
\]
already determine
\[
(B,L,K)
\]
with absolute multiplicity at most three.

Consequently:
\[
\boxed{
\text{one prescribed exact canonical unit germ}
\Longrightarrow
O(1)\text{ candidate }(\alpha,L,t)
}
\tag{1}
\]
on the live chart, **without fixing \(t\) first**.

Combining with the fixed-shape/fixed-level physical divisor theorem:
\[
\boxed{
\#\{\text{physical B04 edges realizing one prescribed unit germ}\}
\le M^{o(1)}
}
\tag{2}
\]
globally over graph endpoints and over all nonzero exact levels.

This validates checkpoint 72's claimed subpower forward/reverse degree for a fixed composite unit germ inside a rooted synchronized book.

## 1. Exact unit-branch recursion

Use the normalized exact edge equation
\[
A_2\Delta^3
+
3A_1W\Delta^2
+
3B(W^2+D_c)\Delta
=
3K.
\tag{3}
\]

Put \(x=W^{-1}\) and expand
\[
\Delta=\sum_{m\ge2}d_mx^m.
\]

Equating coefficients gives
\[
\boxed{
d_2=\frac KB,
}
\tag{4}
\]
\[
d_3=0,
\]
\[
d_4=-D_c\frac KB,
\]
\[
\boxed{
d_5=-A_1\frac{K^2}{B^3},
}
\tag{5}
\]
\[
d_6=D_c^2\frac KB,
\]
\[
d_7=3A_1D_c\frac{K^2}{B^3},
\]
and
\[
\boxed{
d_8
=
\frac{K\bigl(
6A_1^2K^2-A_2BK^2-3B^4D_c^3
\bigr)}
{3B^5}.
}
\tag{6}
\]

No fixed-level substitution is used in these identities.

## 2. Recover the normalized shape invariants

Define
\[
c:=d_2=\frac KB,
\qquad
u:=\frac{A_1}{B},
\qquad
v:=\frac{A_2}{B}.
\tag{7}
\]

Because \(K\ne0\) and \(B\ne0\),
\[
c\ne0.
\]

Equation (5) becomes
\[
d_5=-u\,c^2,
\]
hence
\[
\boxed{
u=-\frac{d_5}{c^2}.
}
\tag{8}
\]

Now substitute
\[
A_1=uB,\qquad
A_2=vB,\qquad
K=cB
\]
into (6). Every power of \(B\) cancels:
\[
\boxed{
d_8
=
\frac{c^3}{3}(6u^2-v)
-cD_c^3.
}
\tag{9}
\]

Therefore
\[
\boxed{
v
=
6u^2
-
3\frac{d_8+cD_c^3}{c^3}.
}
\tag{10}
\]

Thus the exact unit germ determines the pair
\[
(u,v)
=
\left(\frac{A_1}{B},\frac{A_2}{B}\right)
\]
with no knowledge of the exact level.

## 3. Recover \(B\) and \(L\)

C01's projective-spectrum recovery calculation gives the algebraic identity:
once
\[
u=\frac{A_1}{B},
\qquad
v=\frac{A_2}{B}
\]
are fixed, the live variable \(B\) satisfies
\[
\boxed{
B^3
+4B^2
+(3u^2-4v+6)B
+6u-4v
=0.
}
\tag{11}
\]

Hence there are at most three possible \(B\)'s.

For each such \(B\),
\[
\alpha=B+1\ne0,
\]
and
\[
A_1
=
B(B+2)+2(B+1)L.
\]

Using \(A_1=uB\),
\[
\boxed{
L
=
\frac{B(u-B-2)}{2(B+1)}.
}
\tag{12}
\]

Thus each \(B\) determines \(L\) uniquely.

## 4. Recover the exact edge level

Finally
\[
c=\frac KB,
\]
so
\[
\boxed{
K=cB.
}
\tag{13}
\]

Since
\[
K=9a^2t
\]
and the ambient cubic leading coefficient \(a\ne0\) is fixed,
\[
\boxed{
t=\frac{cB}{9a^2}
}
\tag{14}
\]
is determined by the chosen \(B\).

Therefore a prescribed unit germ leaves at most three triples
\[
(B,L,t).
\]

This proves (1).

## 5. Physical edge fibre without pre-fixing the level

For each of the at most three recovered triples:

- the exact nonzero level \(t\) is now fixed;
- the exact rational shape \((\alpha,L)\) is fixed.

C01's fixed-shape exact-edge theorem then gives
\[
M^{o(1)}
\]
physical edge realizations globally over graph endpoints.

A finite menu of at most three recovered triples preserves the same
subpower scale:
\[
\boxed{
\#\{\text{physical edges with prescribed unit germ}\}
\le M^{o(1)}.
}
\tag{15}
\]

No summation over possible levels remains.

## 6. Repair of checkpoint 72

Inside a rooted synchronized book, write the two-edge canonical unit
composition as
\[
F_{ij}=H_j\circ G_i.
\]

Fix \(i\) and one target composite germ \(F_*\).

Then
\[
H_j=F_*\circ G_i^{-1}
\]
is one prescribed exact unit germ.

Checkpoint 73 gives at most \(M^{o(1)}\) physical edges/leaves realizing
this germ, even though their exact crossed level was not fixed beforehand.

Thus checkpoint 72's forward-degree statement is valid:
\[
\boxed{
\sup_i\#\{j:F_{ij}=F_*\}\le M^{o(1)}.
}
\tag{16}
\]

The reverse statement follows identically from
\[
G_i=H_j^{-1}\circ F_*.
\]

Therefore the fixed-germ leaf-pair relation has subpower forward and reverse
degree and Schur norm \(M^{o(1)}\).

## 7. Why the full germ is essential

The recovery uses
\[
d_2,\ d_5,\ d_8.
\]

In particular, \(d_2\) alone only gives the ratio
\[
K/B
\]
and cannot separate exact level from shape.

So the corrected theorem does **not** justify a level-free statement for the
first B04 voltage alone.

The third effective unit coefficient \(d_8\) is exactly what recovers
\[
v=A_2/B
\]
and closes the scale/shape ambiguity.

This is a full exact-germ result, consistent with checkpoint 45's warning
against fixed low-order terminal arguments on arbitrarily long paths.

## 8. Exact successor

The local \(J\)-rich book problem is now genuinely closed at the selected
unit-germ fibre level:

- full correspondences: subpower pair fibre;
- selected unit germs: subpower forward/reverse degree;
- exact level variation: recovered from the germ itself.

The remaining \(J\)-rich task is only **global placement**:
retain the exact unit return germ until after the synchronized-book
Schur/Bessel step, or identify the first operation that forgets it.

No additional local edge-level slice is needed.
