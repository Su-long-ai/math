# C02 checkpoint — near-critical fixed-level blocks are forced to spread over linearly many ordinary defects

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED fixed-\((t,h)\) record bound and critical-line defect-spread inverse. Scalar eighth remains OPEN.

The preceding critical-saturation checkpoint shows that survival near the new
physical \(n^4\) pair line forces a fixed nonzero exact level \(t\) to carry
\[
n^{2-o(1)}
\]
physical records in each relevant dyadic block.

This checkpoint proves that such a block cannot concentrate on a small menu
of ordinary four-root defects.

Work after the standard affine depression, with
\[
P_\kappa(X)=X^3+\kappa X,
\]
so \(P_\kappa\) is odd.  A physical exact-\(t\) record is written
\[
q=(x,y;z,w),
\]
with
\[
P_\kappa(x)-P_\kappa(y)-P_\kappa(z)+P_\kappa(w)=t\ne0.
\tag{1}
\]
Define its ordinary defect
\[
\boxed{
h(q)=x-y-z+w.
}
\tag{2}
\]

On the clean four-distinct branch, for every prescribed pair
\[
(t,h)
\]
the number of physical records is
\[
\boxed{
\#\{q:(1),\ h(q)=h\}
\ll M^{o(1)}n.
}
\tag{3}
\]

The same bound holds after any row, dyadic, endpoint-disjoint, cross-code,
A02/B03, prime or lift restriction, since those only delete records.

Consequently, if one fixed-\(t\) block contains
\[
R\ge n^{2-\varepsilon}
\]
clean records, then it realizes at least
\[
\boxed{
n^{1-\varepsilon-o(1)}
}
\tag{4}
\]
distinct exact ordinary-defect values \(h\).

Thus the new edge-uniform critical-line branch is automatically
**direction/defect rich** at polynomial scale.

---

## 1. Fix one physical root

Fix \(x\in A\).

Equations (1)--(2) become
\[
w-y-z=h-x
\tag{5}
\]
and
\[
P_\kappa(w)-P_\kappa(y)-P_\kappa(z)
=
t-P_\kappa(x).
\tag{6}
\]

Set the signed triple
\[
(u_1,u_2,u_3)
=
(w,-y,-z).
\]
Because \(P_\kappa\) is odd, (5)--(6) say
\[
\boxed{
u_1+u_2+u_3=S,
\qquad
u_1^3+u_2^3+u_3^3=V,
}
\tag{7}
\]
where
\[
S=h-x,
\qquad
V=t-P_\kappa(x)-\kappa S.
\tag{8}
\]

So after fixing \(x,t,h\), both the ordinary sum and pure cubic sum of the
remaining signed triple are fixed.

---

## 2. The triple is divisor-thin

Use the exact identity
\[
\boxed{
S^3-V
=
3(u_1+u_2)(u_1+u_3)(u_2+u_3).
}
\tag{9}
\]

For the present signed triple the three factors are
\[
u_1+u_2=w-y,
\qquad
u_1+u_3=w-z,
\qquad
u_2+u_3=-(y+z).
\tag{10}
\]

On the clean four-distinct positive-root branch,
\[
w\ne y,\qquad w\ne z,\qquad y+z>0,
\]
so every factor in (10) is nonzero.  Therefore
\[
S^3-V\ne0.
\tag{11}
\]

The nonzero integer on the left has polynomial height.  Its ordered
factorizations into the three factors in (9) are therefore
\[
M^{o(1)}.
\tag{12}
\]

Once the three pair sums
\[
A=u_1+u_2,\quad
B=u_1+u_3,\quad
C=u_2+u_3
\]
are fixed, the triple is recovered uniquely over the integers:
\[
2u_1=A+B-C,
\]
\[
2u_2=A+C-B,
\]
\[
2u_3=B+C-A.
\tag{13}
\]

Hence, for each fixed \(x\),
\[
\boxed{
\#\{(w,y,z):(1),(2)\}
\le M^{o(1)}.
}
\tag{14}
\]

Summing \(x\) over the \(n\) physical roots proves (3).

---

## 3. Degenerate factors are already nonlive / paid

The only failure of (11) is one of
\[
w=y,\qquad w=z,\qquad y=-z.
\]
The last is impossible on the positive physical tail; the first two are
repeated physical roots and do not belong to the endpoint-disjoint clean
record carrier.

If one uses a signed/reflected auxiliary support rather than the positive
tail, these zero-factor lanes must be separated before applying (3); they
are precisely the repeated/reflection branches already kept on the global
paid ledger.

No generic cubic sixth-moment estimate is being assumed.

---

## 4. Defect-spread inverse

Let \(\mathcal R\) be any clean physical family at one fixed nonzero \(t\),
and let
\[
H(\mathcal R)
=
\{h(q):q\in\mathcal R\}.
\]

From (3),
\[
|\mathcal R|
\le
M^{o(1)}n\,|H(\mathcal R)|.
\]
Therefore
\[
\boxed{
|H(\mathcal R)|
\ge
M^{-o(1)}\frac{|\mathcal R|}{n}.
}
\tag{15}
\]

In particular,
\[
|\mathcal R|\ge n^{2-\varepsilon}
\quad\Longrightarrow\quad
|H(\mathcal R)|
\ge n^{1-\varepsilon-o(1)}.
\tag{16}
\]

Apply this separately to the \(G\)- and \(H\)-blocks from the critical-pair
stability checkpoint.  Any block that comes within \(n^{o(1)}\) of the
physical \(n^4\) critical line carries a near-linear menu of exact ordinary
defects.

---

## 5. Weighted collision corollary

Let
\[
R_h=\#\{q\in\mathcal R:h(q)=h\}.
\]
Equation (3) gives
\[
\max_h R_h\le M^{o(1)}n.
\]
Hence
\[
\boxed{
\sum_h R_h^2
\le
M^{o(1)}n\,|\mathcal R|.
}
\tag{17}
\]

On one dyadic row block, all record weights are comparable, so the same
statement holds for the reciprocal-row weighted \(h\)-collision energy up
to the expected dyadic scalar.

Thus ordinary-defect equality is already an \(n^{-1+o(1)}\) collision
event inside a near-quadratic fixed-\(t\) record block.

---

## 6. Strategic consequence

The critical pair-saturation branch can no longer be modeled by an
unstructured near-quadratic fixed-level cloud.

It must be simultaneously:

1. near-quadratic in physical record count;
2. near-quadratic in physical chord projection;
3. spread across \(n^{1-o(1)}\) exact ordinary-defect values.

This is precisely the regime in which the existing B01/B04
direction/phase-or-lift mechanisms are intended to act.

The useful next theorem should therefore preserve \(h\) as a signed or
path-level colour before absolute values, rather than summing it away.

---

## 7. Successor

At one near-critical fixed-\(t\) dyadic block, refine the record family by
the exact ordinary defect \(h\), retaining the original reciprocal-row
weights.

The next falsifiable target is to show one of:

1. the broad \(h\)-menu transfers with subpower loss into a root-private
   A05/C08 path/theta family, where B04 voltage is non-coboundary; or
2. concentration of many \(h\)'s through the same physical root/port forces
   the already-paid shared-root/book branch; or
3. a fixed canonical direction/lift menu supports only
   \(n^{1+o(1)}\) total records, forcing phase/lift spread across the
   near-linear \(h\)-menu.

No new generic fixed-level point-count conjecture is required.

No global STATUS.md or HANDOFF.md edit is made.
