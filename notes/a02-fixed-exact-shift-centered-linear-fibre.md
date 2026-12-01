# A02 — fixed color, fixed exact shift and centered label have linear fibre

**Status: PROVED.**

The previous A02 checkpoint used the fixed scalar level \(t\) to improve a
fixed exact centered value from the pooled \(n^3\) fibre to \(n^2\).
Retaining the exact outer pair-score shift gives another full factor.

Let

\[
T(U)=P(x)+P(w),\qquad
\Phi(U)=\phi(x)+\phi(w),
\qquad
\phi(u)=3au^2+2bu
\]

for an ordered same-sign pair \(U=(x,w)\).

For two same-level records

\[
r_i=(U_i,V_i),
\qquad
T(U_i)-T(V_i)=t,
\]

put

\[
\tau=T(U_1)-T(U_0)
     =T(V_1)-T(V_0),
\]

\[
\xi=\Phi(U_1)-\Phi(U_0),
\qquad
\zeta=\Phi(V_1)-\Phi(V_0),
\]

and

\[
W_\square=-\xi\zeta.
\]

## 1. A03 pair-shift input

A03 checkpoint 8 proves that, whenever

\[
\tau\ne0,\qquad \xi\ne0,
\]

the number of ordered same-sign pair-pairs satisfying

\[
\Delta T=\tau,\qquad
\Delta\Phi=\xi
\]

is

\[
\boxed{
A(\tau,\xi)\ll_{P,\eta}M^\eta n.
}
\tag{1}
\]

The current A02 first-prime cleanup has already paid the sectors
\(\tau=0\), \(\xi=0\), \(\zeta=0\) on the live colored branch.

## 2. Fixed \((t,\tau,W)\) fibre

Fix

\[
t\in\mathbf Z,\qquad
\tau\ne0,\qquad
W\ne0.
\]

Factor

\[
\xi\zeta=-W.
\]

There are \(M^{o(1)}\) signed integer factorizations.

For one factor \(\xi\), choose the outer pair-pair \((U_0,U_1)\) with

\[
\Delta T=\tau,\qquad
\Delta\Phi=\xi.
\]

By (1), this costs

\[
O(M^\eta n).
\]

Now the fixed scalar level \(t\) pins the two inner cubic sums separately:

\[
T(V_0)=T(U_0)-t,\qquad
T(V_1)=T(U_1)-t.
\]

The uniform binary cubic two-sum theorem gives only \(M^{o(1)}\)
representations for each attained value.  Thus there are \(M^{o(1)}\)
ordered inner pair-pairs, and the additional condition
\(\Delta\Phi=\zeta\) only removes choices.

Therefore

\[
\boxed{
N_t(\tau,W)
\ll_{P,\eta}
M^\eta n,
\qquad
\tau W\ne0.
}
\tag{2}
\]

The same bound holds inside any first-prime marked subfamily, in particular
inside one exact color cell \((p,t)\).

## 3. Exact two-label support in one heavy color cell

Let one retained color cell contain \(m\) records.  After the already-paid
\(\tau=0\) and \(W=0\) sectors, its ordered pair mass is
\(m^2-o(m^2)\).

Equation (2) gives

\[
\boxed{
\#\{(\tau,W)\in\mathbf Z^2:
N_{p,t}(\tau,W)>0,\ \tau W\ne0\}
\gg
M^{-\eta}\frac{m^2}{n}.
}
\tag{3}
\]

On the fixed-ratio high branch,

\[
m\ge n^{1+\delta/2-\varepsilon}
\]

on the power-scale cells carrying essentially all colored pair mass.
Hence

\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^2}(\tau,W_\square)
\ge
n^{1+\delta-2\varepsilon-o(1)}.
}
\tag{4}
\]

At exponent scale:

\[
\boxed{
\text{exact }(\Delta T,W_\square)\text{ support per heavy color cell}
\ge n^{1+\delta-o(1)}.
}
\tag{5}
\]

This is stronger than the one-coordinate exact support
\(n^{\delta-o(1)}\).

## 4. Joint exact energy

Let \(n_{p,t}(\tau,W)\) denote the exact pair multiplicity.  From (2),

\[
\boxed{
\sum_{\tau W\ne0}
n_{p,t}(\tau,W)^2
\ll
M^\eta n\,m^2.
}
\tag{6}
\]

This is the natural exact integer energy compatible with the true complex
weight factorization in A01.

## 5. Why the exact shift matters for the signed problem

The A01 same-prime switching factorization is

\[
E_{U_0,V_0}\overline{E_{U_1,V_1}}
=
(B_{U_0}\overline{B_{U_1}})
(B_{V_1}\overline{B_{V_0}}).
\]

The two factors have **exact integer Fourier frequencies**

\[
-\tau,\qquad +\tau,
\]

not merely residues modulo \(p\).

Therefore the true \(\alpha\)-integration can separate distinct exact
\(\tau\)'s before any modular Mellin/Kloosterman step.  The support and energy
bounds (5)--(6) are consequently available to the signed route without
folding \(\tau\) modulo the assigned prime.

This is the strongest current A02 interface with A01: only the centered
coordinate \(W_\square\) still suffers assigned-prime residue folding.

## 6. Remaining target

The live problem can now be stated as a mixed exact/modular correlation:

* exact additive frequency \(\tau\in\mathbf Z\), separated by the real Fourier
  variable \(\alpha\);
* centered label \(W_\square\bmod p\), diagonalized multiplicatively by the
  A02--A01 Mellin bridge.

A useful final estimate should retain both simultaneously.  Replacing exact
\(\tau\) by \(\tau\bmod p\) loses the full factor in (2) and should no longer
be done unless required.
