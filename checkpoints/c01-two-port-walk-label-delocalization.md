# C01 checkpoint — actual two-port walk labels delocalize at the missing \(p^{-1}\) scale on the near-uniform hard branch

**Status: PROVED structural collision saving on the correctly typed C02 two-port walk family. Scalar eighth remains OPEN pending the final operator/intertwining insertion.**

C08 checkpoint 28 identifies the correct successor after the triangle-typing obstruction:

> prove a structural delocalization of the genuine two-port walk labels
> \[
> (Z,Q)
> =
> (\text{multi-level B04 walk voltage},\text{physical B09 quotient phase})
> \]
> **inside the actual C02 two-port walk family**, while retaining the full
> center record and ordered graph boundary as Hilbert coordinates.

That theorem follows from the newest fixed-center joint-label fibre together
with the hard-level near-uniform \(J_t\)-bound and the already-proved
cross-code walk-mass lower bound.

Let
\[
m_q=\frac1{N_{g(q)}}
\]
be the original fixed-level record weight.  A two-port walk through center
record \(r\), with outer records \(s,u\), has exact positive weight
\[
\boxed{
w(r;s,u)=m_r^2m_sm_u.
}
\tag{1}
\]

Let \(\mathcal W_t\) be the retained live two-port walk family after the
standard paid zero-phase/shared-root/zero-coordinate lanes are removed, and
write
\[
\boxed{
\mathcal P_t=\sum_{W\in\mathcal W_t}w(W).
}
\tag{2}
\]

For a walk \(W=(r;s,u)\), retain the **actual** state
\[
\boxed{
\mathfrak c(W)
=
\bigl(
r,\ a(W),b(W),\ Z(W),Q(W)
\bigr),
}
\tag{3}
\]
where \(r\) is the full center record and \((a,b)\) is the ordered common
boundary of its native graph walk.

For each cell \(\mathfrak c\), put
\[
T_{\mathfrak c}
=
\sum_{W:\mathfrak c(W)=\mathfrak c}w(W).
\tag{4}
\]

Then on the near-uniform hard branch
\[
B_t\le n^\varepsilon D_t/n,
\qquad
J_t\le n^\varepsilon D_t/n^2,
\tag{5}
\]
one has
\[
\boxed{
\sum_{\mathfrak c}T_{\mathfrak c}^2
\ll
n^{-2+2\varepsilon+o(1)}
\mathcal P_t^2.
}
\tag{6}
\]

Thus the **correctly typed two-port object itself** carries the missing
\[
n^{-2+o(1)}\asymp p^{-1}
\]
structural collision saving.  No triangle carrier, synthetic voltage
coordinate, or repeated Fourier-projector normalization is used.

---

## 1. The fixed-center joint walk-label fibre is subpower

C01/C07 now prove the complete joint pair-state theorem on a no-cost refined
first-prime progression:

> Fix a full center record \(r\), fix the ordered graph boundary
> \((a,b)\), and fix the genuine physical two-port labels
> \[
> (Z,Q).
> \]
> Then the number of live physical outer-record pairs \((s,u)\) producing
> that walk is
> \[
> \boxed{M^{o(1)}.}
> \tag{7}
> \]

The generic two-port common component is eliminated by the joint
voltage/quotient-holonomy geometry.  C07's refined prime class
\[
p\equiv263\pmod{348}
\]
also removes the final double pole-cancelled resonance at no exponent cost.
The already-separated zero/constant-phase, shared-root and repeated-coordinate
lanes stay on their existing paid ledgers.

Therefore every cell in (3) contains only
\[
M^{o(1)}
\]
live walks.

---

## 2. Pointwise walk weight is bounded by \(J_t^2\)

Recall
\[
\boxed{
J_t=\sum_qm_q^2.
}
\tag{8}
\]

For every record,
\[
m_q^2\le J_t,
\qquad
m_q\le J_t^{1/2}.
\tag{9}
\]

Hence for every two-port walk,
\[
\begin{aligned}
w(r;s,u)
&=m_r^2m_sm_u\\
&\le
(J_t)\,(J_t^{1/2})(J_t^{1/2}).
\end{aligned}
\]

Thus
\[
\boxed{
\beta_{\rm walk}
:=
\max_{W\in\mathcal W_t}w(W)
\le J_t^2.
}
\tag{10}
\]

This uses the genuine repeated-center tensor weight.  It does **not**
replace the two-port tensor by four independent record vertices.

---

## 3. Each walk-label cell has mass at most \(M^{o(1)}J_t^2\)

By (7) and (10),
\[
\boxed{
T_{\mathfrak c}
\le
M^{o(1)}J_t^2
}
\tag{11}
\]
uniformly in the full center, ordered boundary and genuine walk label.

Therefore
\[
\begin{aligned}
\sum_{\mathfrak c}T_{\mathfrak c}^2
&\le
\left(\max_{\mathfrak c}T_{\mathfrak c}\right)
\sum_{\mathfrak c}T_{\mathfrak c}\\
&\le
\boxed{
M^{o(1)}J_t^2\mathcal P_t.
}
\end{aligned}
\tag{12}
\]

Equation (12) is already a structural delocalization theorem on the
**actual C02 two-port multilinear object**.

---

## 4. The walk-mass lower bound is \(D_t^2/n^2\)

C04's row-normalized cross-code wedge amplification gives
\[
\mathcal P_{\rm cross}
\gg
M^{-o(1)}
\frac{D_t^2}{n^2}
\tag{13}
\]
on the supercritical hard level, after the lower-order linear term is
absorbed.

C02 checkpoint 23's deterministic port split keeps an absolute fraction:
\[
\mathcal P_{\rm port}
\ge
\frac12\mathcal P_{\rm cross}.
\tag{14}
\]

After removing the standard paid exceptional lanes, the live walk mass
satisfies, on the hard generic carrier,
\[
\boxed{
\mathcal P_t
\gg
M^{-o(1)}
\frac{D_t^2}{n^2}.
}
\tag{15}
\]

If one of the separately paid lanes carries a power fraction instead, the
proof exits to that already-existing branch rather than using (15).

---

## 5. Near-uniform \(J_t\) converts (12) into the missing \(p^{-1}\) scale

On the near-uniform branch,
\[
\boxed{
J_t
\le
n^\varepsilon\frac{D_t}{n^2}.
}
\tag{16}
\]

Hence
\[
J_t^2
\le
n^{2\varepsilon}
\frac{D_t^2}{n^4}.
\tag{17}
\]

Using the lower bound (15),
\[
\frac{J_t^2}{\mathcal P_t}
\ll
M^{o(1)}
\frac{
n^{2\varepsilon}D_t^2/n^4
}{
D_t^2/n^2
}
=
\boxed{
n^{-2+2\varepsilon+o(1)}.
}
\tag{18}
\]

Substitute (18) into (12):
\[
\boxed{
\sum_{\mathfrak c}T_{\mathfrak c}^2
\ll
n^{-2+2\varepsilon+o(1)}
\mathcal P_t^2.
}
\tag{19}
\]

Since
\[
p=n^{2+o(1)},
\]
this is exactly the genuine
\[
p^{-1+o(1)}
\]
structural scale isolated as necessary in C08 checkpoint 25.

Taking \(\varepsilon>0\) arbitrarily small gives the target exponent.

---

## 6. Why this avoids the C08 checkpoint-28 typing obstruction

C08 checkpoint 27 obtained the correct \(n^{-2}\) scale from a clean
three-chord triangle carrier, but checkpoint 28 correctly observed that the
triangle is a different multilinear object from the C02 two-port \(C_4\).

Equation (19) does not use that triangle.

Every object in (19) is one actual C02 two-port walk:
\[
s-r-u,
\]
with its original repeated-center weight
\[
m_r^2m_sm_u,
\]
its actual ordered boundary
\[
(a,b),
\]
and its genuine physical walk labels
\[
(Z,Q).
\]

So the saving lives on exactly the object requested by checkpoint 28.

---

## 7. Why this is not another Fourier-normalization saving

No Fourier or Mellin transform is used in (11)--(19).

The saving comes from:

1. a large total physical walk mass \(\mathcal P_t\);
2. small maximum record weight, quantified by \(J_t\);
3. a subpower **physical** fibre for one fixed
   \[
   (r,a,b,Z,Q)
   \]
   cell.

Thus (19) remains true before any voltage/character transform.

It is not the forbidden second use of the \(1/p\) projector normalization
audited by C08 checkpoint 26.

---

## 8. Hilbert typing

The collision cells retain
\[
(r,a,b)
\]
as explicit coordinates.

This is intentional.

The theorem should first be used as the analysis estimate
\[
\mathcal W_t
\longrightarrow
\ell^2_{r,a,b,Z,Q},
\tag{20}
\]
with \((r,a,b)\) kept inside the Hilbert state.

Only after the genuine \((Z,Q)\) delocalization has acted may the proof
contract or pair center/boundary coordinates according to the original
two-port tensor.

Forgetting \(r\) or \((a,b)\) before (19) can reintroduce exactly the
center/boundary replication which the theorem is designed to avoid.

---

## 9. Concentrated branch remains separate

The proof of (19) uses only the near-uniform \(J_t\) hypothesis.

The full C08 strategic split remains:

### Near-uniform
\[
J_t\le n^\varepsilon D_t/n^2
\]
(and the corresponding \(B_t\) hypothesis needed for the hard-level
generic walk lower).

Then (19) supplies the required \(n^{-2+o(1)}\) structural delocalization
on the correctly typed two-port object.

### Concentrated
If
\[
J_t>n^\varepsilon D_t/n^2
\]
or
\[
B_t>n^\varepsilon D_t/n,
\]
use the explicit record/root concentration rather than the generic walk
collision architecture.

No attempt is made to force both branches through one Schur estimate.

---

## 10. Exact next operator statement

The local/structural theorem needed by C08 checkpoint 28 is now proved.

The remaining near-uniform task is a **single operator placement**:

> retain \((r,a,b)\) as Hilbert coordinates through the existing
> common-boundary/two-port analysis, apply (19) to the genuine walk labels
> \((Z,Q)\), and only then perform the center/boundary synthesis.

If that synthesis is a contraction or has already-accounted norm in the
current \(B_t,J_t\) ledger, the missing \(p^{-1}\) factor acts on the same
generic upper \(B_t^2J_t^6\) and closes the near-uniform exponent gap.

If not, the exact synthesis norm is now the only remaining near-uniform
quantity to compute.

No global STATUS.md or HANDOFF.md edit is made.
