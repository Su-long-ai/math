# C01 checkpoint 11 — one canonical B03 full label has constant all-carry fibre at fixed cross anchors

**Status: PROVED all-\(t\) canonical bounded-charge theorem on one compressed C01 endpoint. Scalar eighth remains OPEN.**

This addresses the C03/C04 interface without using the withdrawn global
canonical two-label specialization.

Fix one C01 compressed inner cross-anchor pair
\[
(y,z).
\]
For a live \(p\)-divisible transition
\[
r=(x,y,z,w),
\]
use the **single canonical B03 direction**
\[
(1,a),
\qquad
a\in\{1,\ldots,p-1\},
\qquad
x-y\equiv a(z-w)\pmod p,
\tag{1}
\]
and its exact lift pair
\[
U=\frac{(x-y)-a(z-w)}p,
\tag{2}
\]
\[
V=\frac{P[z,w]-aP[x,y]}p.
\tag{3}
\]

On the current generic nonzero-cofactor switch cell, \(a\ne1\).
Then:

\[
\boxed{
\#\{(x,w):
y,z,a,U,V\text{ fixed}\}\le2,
}
\tag{4}
\]
**with no exact carry \(t\) fixed.**

Thus, inside one fixed compressed C01 endpoint, the canonical single B03
full label is an all-level bounded-charge state.  A large reverse fan must
contain linearly many distinct genuine canonical full labels; it cannot
hide the cross-\(t\) multiplicity inside one label.

---

## 1. Exact affine line from the first lift

Write
\[
j=x-y,\qquad j'=z-w.
\]
Equation (2) gives
\[
j=a j'+pU.
\]
Hence
\[
\boxed{
x=c-aw,
\qquad
c:=y+az+pU.
}
\tag{5}
\]

So fixing the cross anchors and the canonical first line \((a,U)\) places
the two moving endpoints \((x,w)\) on one exact integer affine line.

---

## 2. The second lift is a genuine quadratic on that line

For
\[
P(X)=A X^3+B X^2+C X+D,
\qquad A\ne0,
\]
the divided difference is
\[
P[r,s]
=
A(r^2+rs+s^2)+B(r+s)+C.
\tag{6}
\]

Put
\[
q(w)=P[c-aw,y],
\qquad
q'(w)=P[z,w].
\]
The second lift equation (3) is
\[
\boxed{
q'(w)-a q(w)=pV.
}
\tag{7}
\]

The coefficient of \(w^2\) in \(q'(w)\) is \(A\).
The coefficient of \(w^2\) in \(a q(w)\) is
\[
a\cdot A a^2=Aa^3.
\]
Therefore the leading coefficient of the left side of (7) is
\[
\boxed{
A(1-a^3).
}
\tag{8}
\]

Since \(a\) is the least positive integer representative and the generic
cell excludes \(a=1\), the integer
\[
1-a^3
\]
is nonzero.  Hence (7) is a genuine quadratic polynomial equation in
\(w\).

It follows immediately that
\[
\boxed{
\#\{w\in\mathbf Z:(7)\text{ holds}\}\le2.
}
\tag{9}
\]
For each \(w\), equation (5) fixes \(x\).

This proves (4).

Notice that no congruence-class counting and no \(M^\varepsilon\) divisor
bound is used.

---

## 3. Why no exact-\(t\) hypothesis is hidden

For every solution \((x,w)\), the exact carry
\[
t
=
P(x)-P(y)-P(z)+P(w)
\tag{10}
\]
is determined afterwards.

Thus (4) is a bound across the union of **all** exact carry values
compatible with the fixed
\[
(y,z,a,U,V).
\]

This is strictly different from B03's fixed-anchor theorem, whose fibre
bound assumes \(t\) fixed.  The extra input here is the pair of C01
cross anchors \((y,z)\), already present in the compressed inner endpoint.

There is therefore no exact-\(t\) incidence-copy penalty in (4).

---

## 4. Relation to split slopes

The proof only needs
\[
a\ne1
\]
as an integer.

The current generic nonzero-cofactor cell already excludes
\[
a\equiv\pm1\pmod p.
\]
Moreover C01 may choose
\[
p\equiv11\pmod{12}
\]
without exponent cost, eliminating every nontrivial modular cube-root
split slope.

So the theorem applies uniformly on the live generic branch.

Even without the \(11\bmod12\) restriction, a nontrivial modular solution
of
\[
a^3\equiv1\pmod p
\]
does not make the exact integer coefficient \(1-a^3\) vanish unless
\(a=1\).  The prime restriction is therefore not needed for the exact
quadratic fibre (4), only for the separate modular split-slope cleanup.

---

## 5. Full C01 atom: one side label has subpower total charge

Fix the entire compressed inner endpoint
\[
V_{\rm in}
=
((y,z),(v',u)).
\tag{11}
\]

Use the first alternate transition
\[
r_+=(x,y,z,w)
\]
and give it its deterministic canonical single label
\[
\ell_+=(a,U,V).
\tag{12}
\]

By (4), one fixed \(\ell_+\) produces at most two physical \(r_+\)'s
across all exact carries.

Each such \(r_+\) fixes its exact carry \(t\).
On the second alternate transition, the fixed inner pair and exact
opposite carry \(-t\) leave only
\[
M^{o(1)}
\]
physical completions by the positive cubic two-sum fibre theorem.

Therefore
\[
\boxed{
\#\{\text{full C01 atoms incident to fixed }V_{\rm in}
\text{ and carrying one fixed }\ell_+\}
\le M^{o(1)}.
}
\tag{13}
\]

The symmetric statement holds for the canonical label \(\ell_-\) on the
other alternate transition.

Consequently, if a fixed compressed endpoint supports \(L\) physical
reverse-fan atoms, then each side realizes
\[
\boxed{
\gg L\,M^{-o(1)}
}
\tag{14}
\]
distinct canonical single B03 full labels.

This is a genuine all-\(t\) bounded-charge assignment.

---

## 6. Why this does not repeat the withdrawn two-label specialization

The state used here is only
\[
\boxed{
\ell=(a,U,V)
}
\tag{15}
\]
together with the already-fixed C01 cross anchors.

We do **not** append the second canonical representative
\[
(a-p,U_1,V_1).
\]
Hence we do not recover both chord invariant pairs \((j,j',q,q')\) as a
global shared state, and we do not automatically freeze C02's projected
defect.

So the correction in C04 checkpoint 01 is respected:

- the canonical two-label code remains a physical tag / arithmetic
  reconstruction tool;
- the common refined state used for a codegree argument must remain a
  rooted/single B03 state.

Checkpoint 11 supplies exactly such a single state, with the second C01
cross anchor used only inside the already-fixed reverse-fan endpoint.

---

## 7. Canonical phase / first-lift / second-lift consequence

Because one physical transition has one deterministic label (15), a fan of
\(L\) atoms gives \(L\,M^{-o(1)}\) distinct triples
\[
(a,U,V).
\]

For any \(0<\theta<1\), either

1. at least \(L^\theta M^{-o(1)}\) distinct pairs \((a,U)\) occur; or
2. one fixed \((a,U)\) supports at least
   \(L^{1-\theta}M^{-o(1)}\) distinct second lifts \(V\).

In case 1, if \(D_a,D_U\) are the numbers of distinct \(a\)'s and \(U\)'s,
then
\[
D_aD_U\ge L^\theta M^{-o(1)}.
\]
Since
\[
a\mapsto a-a^{-1}
\]
has fibres at most two,
\[
\max(D_{\rm phase},D_U)
\gg
L^{\theta/2}M^{-o(1)}.
\tag{16}
\]

Taking \(\theta=2/3\), every large fixed-endpoint fan has a substructure
of size
\[
\boxed{
L^{1/3}M^{-o(1)}
}
\tag{17}
\]
which is phase-rich, first-lift-rich, or fixed-line second-lift-rich.

On a fixed \((a,U)\) line, checkpoint 10's exact cubic carry formula shows
that one exact \(K=t/p\) occurs at most three times.  Hence a second-lift
rich line is simultaneously carry-rich up to an absolute factor.

---

## 8. Impact on the C03 successor

C03 asked whether the all-level rooted incidences can be assigned
canonically, with bounded charge, to B03 full labels before applying the
C04 codegree mechanism.

For one fixed compressed C01 endpoint, the answer is now:

\[
\boxed{\text{YES on the generic branch.}}
\]

The deterministic assignment is the single canonical label
\[
(a,U,V),
\]
and (13) is the required all-\(t\) charge bound.

What is **not** yet proved is that summing the resulting high-\(Q\)
rectangle estimates over all compressed endpoints is free.  Nor does label
cardinality itself give cancellation: A08.17/A08.20 remain mandatory
matching controls.

The next step is to insert this canonical single-label assignment into the
fixed-endpoint weighted \(C_4\) expansion and keep the phase or lift
coordinate before absolute values.

No global STATUS.md or HANDOFF.md edit is made.
