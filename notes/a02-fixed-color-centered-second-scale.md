# A02 — fixed-color exact centered fibres are second scale

**Status: PROVED.**

A03 checkpoint 8 proves a third-scale upper

\[
N_{\rm same}(W)\ll M^\eta n^3
\]

for a fixed nonzero exact centered label after pooling over all scalar levels.
On the A02 colored switching family the scalar level is already fixed.  That
extra datum saves a full factor of \(n\).

Let

\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]

\[
\phi(X)=3aX^2+2bX.
\]

For an ordered same-sign root pair \(U=(x,w)\), put

\[
T(U)=P(x)+P(w),\qquad
\Phi(U)=\phi(x)+\phi(w).
\]

Take two four-root records

\[
r_i=(U_i,V_i)
\]

on the same exact scalar level \(t\):

\[
T(U_i)-T(V_i)=t,\qquad i=0,1.
\]

Define

\[
\xi=\Phi(U_1)-\Phi(U_0),\qquad
\zeta=\Phi(V_1)-\Phi(V_0).
\]

A03's centered identity is

\[
\boxed{
W_\square=-\xi\zeta.
}
\tag{1}
\]

## 1. Two inputs already proved in the repository

A03's divisor-Sidon potential estimate gives, for every fixed integer
\(\xi\),

\[
\boxed{
\#\{(U_0,U_1):\Phi(U_1)-\Phi(U_0)=\xi\}
\ll_\eta M^\eta n^2.
}
\tag{2}
\]

The uniform binary cubic two-sum theorem gives, for every attained integer
\(S\),

\[
\boxed{
\#\{V\in A^2:T(V)=S\}
\ll_{P,\eta}M^\eta.
}
\tag{3}
\]

Both statements allow repetitions, so no separate coincidence cleanup is
needed for this upper bound.

## 2. Fixed \((t,W)\) fibre

Fix

\[
t\in\mathbf Z,\qquad W\ne0.
\]

There are divisor-many signed integer factorizations

\[
\xi\zeta=-W.
\tag{4}
\]

Fix one such factorization.

Choose the ordered outer pair-pair \((U_0,U_1)\) with potential increment
\(\xi\).  By (2), there are

\[
O_\eta(M^\eta n^2)
\]

choices.

Once \(U_0,U_1\) and the common scalar level \(t\) are fixed, the two inner
pair cubic sums are fixed **individually**:

\[
T(V_0)=T(U_0)-t,
\qquad
T(V_1)=T(U_1)-t.
\tag{5}
\]

By (3), there are only

\[
O_{P,\eta}(M^{2\eta})
\]

ordered choices of \((V_0,V_1)\).  The required potential increment
\(\zeta\) only removes choices.

After absorbing the divisor count and reassigning the arbitrarily small
exponents,

\[
\boxed{
N_t(W)
:=
\#\{(r_0,r_1):
t(r_0)=t(r_1)=t,\ W_\square(r_0,r_1)=W\}
\ll_{P,\eta}M^\eta n^2,
\quad W\ne0.
}
\tag{6}
\]

The same bound holds after any first-prime marking, in particular inside one
exact color cell \((p,t)\), because marking only restricts the family.

This is a full factor \(n\) stronger than the pooled same-level estimate from
A03 checkpoint 8.

## 3. Exact support inside one heavy color cell

Let one exact color cell \((p,t)\) contain

\[
m=m_{p,t}
\]

records.  After A02's already-paid \(W_\square=0\) deletion, the ordered
record-pair mass is \(m^2-o(m^2)\) on every power-scale heavy cell.

By (6),

\[
\boxed{
\#\{W_\square\in\mathbf Z\setminus\{0\}
\text{ attained in the cell}\}
\gg
M^{-\eta}\frac{m^2}{n^2}.
}
\tag{7}
\]

On the fixed-ratio branch, after trimming light cells,

\[
m\ge n^{1+\delta/2-\varepsilon}.
\]

Therefore every retained cell has

\[
\boxed{
\#\operatorname{supp}_{\mathbf Z}(W_\square)
\ge
n^{\delta-2\varepsilon-o(1)}.
}
\tag{8}
\]

At exponent scale:

\[
\boxed{
\text{exact integer centered support per heavy color cell}
\ge n^{\delta-o(1)}.
}
\tag{9}
\]

Compare this with the assigned-prime residue support from the A02 hyperbola
incidence theorem,

\[
\#\operatorname{supp}_{\mathbf F_p^\times}(W_\square)
\ge n^{\delta/4-o(1)}.
\]

Thus the remaining modular-collapse question is now quantitatively sharper:
a heavy cell contains \(n^{\delta-o(1)}\) distinct exact integers, but current
incidence only forces \(n^{\delta/4-o(1)}\) residue classes modulo its genuine
prime.

## 4. Exact fixed-\(W\) energy in one color cell

Let \(n_{p,t}(W)\) be the exact integer-\(W\) pair multiplicity in one color
cell.  From (6),

\[
\max_{W\ne0}n_{p,t}(W)\ll M^\eta n^2.
\]

Hence

\[
\boxed{
\sum_{W\ne0} n_{p,t}(W)^2
\ll
M^\eta n^2\,m^2.
}
\tag{10}
\]

This is the correct exact-energy input for any later attempt to compare
integer \(W\)-separation with reduction modulo \(p\).

## 5. What remains

The height of one centered label is polynomially large:

\[
|W_\square|\le M^{O(1)}.
\]

So (9) alone does not prevent all exact values from occupying much fewer
residue classes modulo \(p\).  A successful next step must use at least one
of:

1. the exact relation between \(W_\square\) and the first-prime score rows;
2. the critical height \(M\asymp n^2\), which A08's current broad-defect
   countermodels do not satisfy;
3. signed cancellation across the many exact \(W\)-values inside one residue.

The pure cardinality/fibre side is now at second scale and should not be
revisited.
