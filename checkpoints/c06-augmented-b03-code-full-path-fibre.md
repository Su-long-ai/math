# C06 checkpoint — augmented B03 code decodes the full three-edge path up to 108 residue branches

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED finite residue decoding theorem. Scalar eighth remains open.

B03 checkpoint 03 proves that the four-coordinate internal turn code
\[
(D_1,Q_1,D_2,Q_2)
\]
determines the **middle edge** of an open three-edge path, at one fixed middle
graph anchor and exact level, up to at most twelve residue branches.

It explicitly warns that the two outer companion endpoints are not encoded by
the turn code, so the code alone must not be called a full path-germ code.

For the current nonzero-voltage / return-germ successor, one can sharpen that
warning substantially:

> once the two graph boundary roots and the middle graph anchor are also
> retained, the same four-coordinate code determines the entire physical
> three-edge path modulo \(p\) up to at most **108** residue realizations.

Thus the missing Route-B aggregation is not an uncontrolled outer-companion
fibre.  The only macroscopic discrete coordinate still absent from the B03
code is the middle graph anchor (and, before a theta extraction, the graph
boundary itself).

---

## 1. Path and code

Use B03's orientation
\[
e_1=(X_1,X_2,c_1,d_1),\qquad
e_2=(X_2,X_3,c_2,d_2),\qquad
e_3=(X_3,X_4,c_3,d_3),
\]
inside one exact nonzero native level \(t\).

The edge equations are
\[
P(X_i)-P(X_{i+1})-P(c_i)+P(d_i)=t.
\tag{1}
\]

The two internal turn codes are
\[
D_1=P(d_1)-P(c_2),
\qquad
Q_1=P[d_1,c_2],
\tag{2}
\]
\[
D_2=P(d_2)-P(c_3),
\qquad
Q_2=P[d_2,c_3].
\tag{3}
\]

Work on B03's p-unit turn chart
\[
p\nmid D_i(d_i-c_{i+1}),
\]
so \(Q_i\ne0\).

---

## 2. B03 already decodes the two turns and middle graph endpoint

For one turn code \((D,Q)\), put
\[
h=D/Q.
\]
B03 checkpoint 03 gives the quadratic equation
\[
3au^2+(2b-3ah)u+(ah^2-bh+c-Q)=0
\tag{4}
\]
for the fixed endpoint \(u\).

Therefore:

- \((D_1,Q_1)\) leaves at most two possibilities for
  \((d_1,c_2)\);
- \((D_2,Q_2)\) leaves at most two possibilities for
  \((d_2,c_3)\).

So the four-code leaves at most
\[
2\cdot2=4
\tag{5}
\]
joint possibilities for
\[
(d_1,c_2,d_2,c_3).
\]

Now fix the middle graph anchor
\[
X_2=X_*.
\]
The middle edge equation is
\[
P(X_*)-P(X_3)-P(c_2)+P(d_2)=t.
\tag{6}
\]
Hence \(P(X_3)\) is fixed on each turn branch.  Since \(P\) is cubic,
\[
\#\{X_3\}\le3.
\tag{7}
\]

Thus
\[
\boxed{
(X_2,X_3,d_1,c_2,d_2,c_3)
}
\]
has at most
\[
4\cdot3=12
\tag{8}
\]
residue realizations for the prescribed
\[
(X_2,t,D_1,Q_1,D_2,Q_2).
\]

This is exactly B03.24, with the two adjacent turn endpoints retained
explicitly.

---

## 3. Fixing the graph boundary determines the first outer companion cubically

Now also fix the left graph boundary
\[
X_1.
\]

For one of the at most twelve branches from Section 2, the first edge equation
is
\[
P(X_1)-P(X_2)-P(c_1)+P(d_1)=t.
\]
Therefore
\[
\boxed{
P(c_1)
=
P(X_1)-P(X_2)+P(d_1)-t.
}
\tag{9}
\]

The right side is fixed.

Since \(P\) is cubic,
\[
\boxed{\#\{c_1\}\le3.}
\tag{10}
\]

No genericity assumption beyond the fixed cubic degree is needed for this
count.  Endpoint-disjointness can only reduce it.

---

## 4. The right outer companion is also cubic

Fix the right graph boundary
\[
X_4.
\]

The final edge equation is
\[
P(X_3)-P(X_4)-P(c_3)+P(d_3)=t.
\]
Thus
\[
\boxed{
P(d_3)
=
t-P(X_3)+P(X_4)+P(c_3).
}
\tag{11}
\]

Again the right side is fixed on each branch, so
\[
\boxed{\#\{d_3\}\le3.}
\tag{12}
\]

---

## 5. Full path residue fibre

Combining (8), (10), and (12),
\[
\boxed{
\begin{array}{c}
X_1,\ X_2,\ X_4,\ t,\\
D_1,Q_1,D_2,Q_2
\end{array}
\ \text{fixed}
\quad\Longrightarrow\quad
\#\{\text{full three-edge residue paths}\}
\le108.
}
\tag{13}
\]

The bound is uniform in \(p\) and in the prescribed code on the p-unit turn
chart.

Any of the following only thins the fibre:

- root-private / endpoint-disjoint conditions;
- A05 palette labels;
- exact lift labels;
- B04 switch-generic conditions;
- a prescribed nonzero multi-level voltage;
- a prescribed local/return-germ coefficient.

So in particular
\[
\boxed{
\text{boundary + middle anchor + four-code + voltage}
\Longrightarrow
O(1)\text{ residue paths}.
}
\tag{14}
\]

---

## 6. Consequence for return germs

A fixed-order B04 local edge germ is a bounded-degree algebraic function of
its four physical edge roots.  A length-three return/path germ is obtained by
a bounded composition of three such maps.

Therefore, after fixing
\[
(X_1,X_2,X_4,t,D_1,Q_1,D_2,Q_2),
\]
the complete length-three path germ belongs to an absolute finite algebraic
menu.

Equivalently, any prescribed return-germ coefficient may be eliminated over
the at most 108 branches to give a bounded-degree condition in the augmented
code.

This is stronger than B03's middle-edge-only statement, but it does **not**
contradict B03's scope warning: the extra graph data
\[
X_1,\ X_2,\ X_4
\]
are essential.

---

## 7. What remains genuinely global

The theorem identifies the exact missing aggregation variable.

The outer companions \(c_1,d_3\) do not create a polynomial path fibre once
the graph boundary and middle anchor are retained.  Therefore a failed
common-boundary Route-B argument must lose power in one of these places:

1. too many middle anchors \(X_2\);
2. too many graph boundary pairs \((X_1,X_4)\);
3. failure to retain the same four-coordinate code across the theta/path
   comparison;
4. exact integer/lift replication above one residue realization.

The first three are combinatorial placement questions.  The fourth must be
charged by the existing exact lift/divisor inputs and cannot be hidden in the
mod-\(p\) statement.

---

## 8. Highest-value successor

The correct next test is now quantitative:

> In the A05/B03 root-private three-edge path family of size
> \(n^{1+3\gamma-o(1)}\), how much mass can concentrate on one
> \((X_1,X_4,X_2)\) graph triple after the four-code is properized?

If a polynomial common-boundary/middle-anchor fibre survives, (13) turns it
into a genuine finite-menu return-germ family and B03 hypersurface avoidance
can act directly.

If every graph triple is too small, one needs a theta extraction that trades
the large set of middle anchors for common boundaries before invoking the
return germ.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
