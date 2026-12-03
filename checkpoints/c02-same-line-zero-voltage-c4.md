# C02 checkpoint 15 — same-first-line zero-voltage \(C_4\) is forced into the antipodal defect branch

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED genuine multi-edge constraint. Scalar eighth remains open.

The previous C02 checkpoints gave support/fibre information in the canonical
same-first-line lane.  This checkpoint uses the first genuinely non-coboundary
multi-edge invariant: B04's all-unity voltage.

For a physical A05 four-cycle whose four edges all lie on one canonical
exact first line
\[
(a,U),\qquad a\ne1,\ U\ne0,
\]
graph closure and zero B04 voltage force an elementary sum/reciprocal-sum
system in the four ordinary defects.

On an \(h\)-rainbow \(C_4\), that system has only one surviving branch:
opposite edges have opposite defects.

## 1. Exact first-line relation

For one edge write
\[
r=C-D,\qquad j=A-B,\qquad h=j-r.
\]
The canonical first line is
\[
j-ar=pU.
\tag{1}
\]
Since \(j=r+h\),
\[
(1-a)r+h=pU,
\]
hence
\[
\boxed{
r=\frac{h-pU}{a-1}.
}
\tag{2}
\]

Therefore
\[
\boxed{
\frac rh
=
\frac1{a-1}
-
\frac{pU}{(a-1)h}.
}
\tag{3}
\]

This identity is exact over the integers/rationals; no reduction modulo
\(p\) is used.

## 2. Graph closure on a physical four-cycle

Take an oriented bipartite A05 four-cycle with edge gaps
\[
r_1,r_2,r_3,r_4
\]
and alternating signs \(+,-,+,-\).  Telescoping the graph vertices gives
\[
r_1-r_2+r_3-r_4=0.
\tag{4}
\]

Assume all four edges have the same canonical first line \((a,U)\).  Insert
(2) into (4).  The constant \(pU\) cancels because
\[
1-1+1-1=0.
\]
Thus
\[
\boxed{
h_1-h_2+h_3-h_4=0.
}
\tag{5}
\]
Equivalently,
\[
h_1+h_3=h_2+h_4=:S.
\tag{6}
\]

## 3. Zero B04 all-unity voltage

On the clean B04 chart all
\[
h_i\ne0.
\]
The all-unity cycle voltage is
\[
\Omega
=
\frac{r_1}{h_1}
-\frac{r_2}{h_2}
+\frac{r_3}{h_3}
-\frac{r_4}{h_4}.
\tag{7}
\]

Using (3), the constant \(1/(a-1)\) again cancels, giving
\[
\boxed{
\Omega
=
-\frac{pU}{a-1}
\left(
\frac1{h_1}
-\frac1{h_2}
+\frac1{h_3}
-\frac1{h_4}
\right).
}
\tag{8}
\]
Since
\[
pU(a-1)\ne0,
\]
zero voltage is equivalent to
\[
\boxed{
\frac1{h_1}+\frac1{h_3}
=
\frac1{h_2}+\frac1{h_4}.
}
\tag{9}
\]

This is genuinely additional to the linear graph-closure relation (6).

## 4. Sum + reciprocal sum rigidity

From (6),
\[
h_1+h_3=h_2+h_4=S.
\]
Equation (9) becomes
\[
\frac{S}{h_1h_3}
=
\frac{S}{h_2h_4}.
\tag{10}
\]

### Case 1: \(S\ne0\)

Then
\[
h_1h_3=h_2h_4.
\tag{11}
\]
The unordered pairs
\[
\{h_1,h_3\},\qquad
\{h_2,h_4\}
\]
have the same sum and product.  Hence
\[
\boxed{
\{h_1,h_3\}=\{h_2,h_4\}.
}
\tag{12}
\]

On the A05 fully \(h\)-rainbow support, all four defect colours are
distinct, so (12) is impossible.

### Case 2: \(S=0\)

Then
\[
h_1+h_3=0,
\qquad
h_2+h_4=0,
\]
hence
\[
\boxed{
h_3=-h_1,\qquad
h_4=-h_2.
}
\tag{13}
\]
The reciprocal equation is automatic.

Therefore:

\[
\boxed{
\begin{array}{c}
\text{same first line }(a,U),\
h\text{-rainbow physical }C_4,\
\Omega=0\\[2mm]
\Longrightarrow\\[2mm]
h_3=-h_1,\quad h_4=-h_2.
\end{array}
}
\tag{14}
\]

This is an exact classification.

## 5. The survivor has an explicit \(J\)-label

Recall the C02 potential on exact level \(t\):
\[
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\]
For an antipodal pair,
\[
\begin{aligned}
\Psi_t(h)-\Psi_t(-h)
&=
-\frac{8th}{3}.
\end{aligned}
\]
Thus
\[
\boxed{
J_{\rm anti}(h)
=
-\frac{8th}{3}.
}
\tag{15}
\]

Since
\[
t\ne0,\qquad h\ne0,
\]
the antipodal branch has
\[
J_{\rm anti}(h)\ne0,
\]
and at fixed exact level \(t\),
\[
\boxed{
J_{\rm anti}(h)
\text{ determines }h\text{ uniquely}.
}
\tag{16}
\]

So the only same-first-line rainbow zero-voltage \(C_4\) is not an
unlabelled resonance: it lies on an exact nonzero \(J\)-coordinate already
controlled by C02's fixed-\(J\) weighted estimates.

## 6. Relation to the current canonical C-lane

Checkpoint 12 splits the same-first-line C-lane into:
- C1: nonresonant fixed-\(J\) Hilbert-thin;
- C2: homogeneous resonance, injective in \(V\).

Checkpoint 15 is independent of that one-edge norm split.  It says that
whenever four same-first-line edges actually close into a physical
root-private \(C_4\), B04's zero all-unity voltage has only the antipodal
defect branch.

Thus a same-line high-codegree/cycle argument now has a genuine
non-coboundary discriminator:
- generic rainbow \(C_4\): \(\Omega\ne0\);
- zero-voltage rainbow \(C_4\): exact antipodal defects and hence explicit
  nonzero \(J\).

This is stronger than cardinality spread.

## 7. Scope warning

C04's abstract refined incidence rectangles are not automatically physical
A05 graph \(C_4\)'s after the canonical pair-code retraction.  Equation
(14) may be used only after a weight-preserving extraction has produced a
genuine physical A05 four-cycle with the four edges on one first line.

No claim is made that every high-\(Q\) C04 rectangle has this property.

## 8. Successor

There are now two sharply separated tasks.

1. **Physical same-line \(C_4\) branch.**  
   Charge the antipodal survivor (13) by its exact
   \[
   J=-8th/3
   \]
   and combine checkpoint 09's dyadic fixed-\(J\) bound with the original
   row weights.

2. **Longer/theta branch.**  
   For one same-first-line even cycle,
   graph closure and B04 voltage become
   \[
   \sum_i\varepsilon_i h_i=0,
   \qquad
   \sum_i\varepsilon_i h_i^{-1}=0.
   \]
   Use B03's exact turn-vector/hypersurface machinery to show that the
   reciprocal relation is a nonzero bounded-degree condition on the
   relevant root-private path code, or isolate the higher-length analogue
   of the antipodal \(C_4\).

Checkpoint 15 proves the complete \(C_4\) classification but not the
long-cycle theorem.
