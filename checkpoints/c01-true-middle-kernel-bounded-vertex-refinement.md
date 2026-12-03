# C01 checkpoint — the true A03/B09 middle operator factors through a bounded refinement of the legal potential/cofactor vertex state

**Status: PROVED operator-typing result. No power-size edge-copy map is needed after the legal row-to-cofactor transfer. Scalar eighth remains OPEN at the refined-state middle-matrix norm.**

C05 proves the legitimate vertex analysis map
\[
q\longmapsto \sigma(q):=(P(q),\lambda_{\rm cof}(q)),
\qquad
P=(\Tau,k),
\]
with dyadic norm
\[
\|\mathcal A_G\|_{2\to2}\le M^{o(1)}G^{-1/2}.
\]

A remaining concern was that the actual crossed A04/B09 modulation is a
function of a **pair** of physical records, not visibly a function of the
coarse states \(\sigma(q),\sigma(d)\).  If resolving that modulation required
copying one coarse vertex into all incident edge labels, the old endpoint
replication obstruction would return.

It does not.

On one fixed exact nonzero level \(D\), outside the already-paid exceptional
potential/phase cell, C01 proves
\[
\boxed{
(D,\Tau,k,\lambda_{\rm cof})
\Longrightarrow
O_P(1)
\text{ residue records}.
}
\tag{1}
\]

Consequently there is a bounded color
\[
\kappa(q)\in\{1,\ldots,L_P\},
\qquad
L_P=O_P(1),
\]
such that the refined state
\[
\boxed{
\widetilde\sigma(q)
=
(P(q),\lambda_{\rm cof}(q),\kappa(q))
}
\tag{2}
\]
determines the physical residue record \(q\) uniquely.  Physical lifts only
cost \(M^{o(1)}\), and may remain as an auxiliary Hilbert coordinate.

Therefore **every** physical pair kernel on the fixed-level record space,
including the true joint kernel
\[
\chi_*(W_\square(q,d))
\times
\mathcal B_{\rm B09}(q,d)
\tag{3}
\]
with the genuine crossed B09 / voltage modulation, is an ordinary matrix
kernel on the refined **vertex** state pair
\[
(\widetilde\sigma(q),\widetilde\sigma(d)).
\]

No vertex-to-edge copy map is required.

More precisely, after bounded coloring the physical row operator factors as
\[
\boxed{
\mathcal T_{G,H}
=
\widetilde{\mathcal A}_G^*
\,
\mathcal K_{G,H}^{\rm true}
\,
\widetilde{\mathcal A}_H,
}
\tag{4}
\]
where
\[
\|\widetilde{\mathcal A}_G\|
\le
M^{o(1)}G^{-1/2},
\qquad
\|\widetilde{\mathcal A}_H\|
\le
M^{o(1)}H^{-1/2},
\tag{5}
\]
and \(\mathcal K_{G,H}^{\rm true}\) contains the actual nonseparable
A03/A04/B09 physical edge weights.

Thus the only remaining dyadic threshold is genuinely
\[
\boxed{
\|\mathcal K_{G,H}^{\rm true}\|
\stackrel{?}{\le}
M^{o(1)}\sqrt{GH}.
}
\tag{6}
\]

The old Mellin-to-\(J\) failure mode does **not** recur at this point:
there is no hidden power-size analysis map between the legal vertex state
and the true crossed phase.

---

## 1. Fixed-state fibre theorem

The existing C01 potential/cofactor theorem states, on the live generic
fixed-level branch,
\[
\#\{q:
D(q)=D,\,
P(q)=P_0,\,
\lambda_{\rm cof}(q)=\lambda_0
\}
\le 16
\tag{7}
\]
at residue level.

The only positive-dimensional exception is
\[
k=0,\qquad
\Tau=-8\kappa/3,\qquad
\lambda_{\rm cof}^2=12,
\]
and the whole exceptional physical cell has target-scale mass
\(n^{-1+o(1)}\).  Remove it before forming the live operator.

With standard physical lifting, (7) becomes
\[
\boxed{
\deg(\sigma)\le M^{o(1)}.
}
\tag{8}
\]

The finite residue multiplicity can be colored deterministically, for
example by ordering the finite algebraic solutions in a fixed role
convention.  The lift multiplicity is retained as an auxiliary Hilbert
coordinate rather than scalarized.

---

## 2. Refinement costs no power

Let
\[
\mathcal S
=
\{(P,\lambda)\}
\]
be the coarse potential/cofactor state space and
\[
\widetilde{\mathcal S}
=
\{(P,\lambda,\kappa)\}
\]
its bounded residue refinement.

The refinement map
\[
J:\ell^2(\mathcal S)\to\ell^2(\widetilde{\mathcal S})
\]
has at most \(L_P=O_P(1)\) children per coarse state, hence
\[
\|J\|\le O_P(1).
\tag{9}
\]

Equivalently one may define the row analysis map directly at refined state:
\[
(\widetilde{\mathcal A}_G f)(P,\lambda,\kappa)
=
\sum_{\substack{q:
\widetilde\sigma(q)=(P,\lambda,\kappa)}}
\frac{f(q)}{\sqrt{N_{g(q)}}}.
\tag{10}
\]

C01's two-sided bounded row/phase incidence and the finite refinement give
\[
\boxed{
\|\widetilde{\mathcal A}_G\|
\le
M^{o(1)}G^{-1/2}.
}
\tag{11}
\]

So the original reciprocal row normalization is preserved exactly as in
C05.

---

## 3. The true crossed modulation is now a vertex-pair matrix entry

Once the refined source and target states are fixed, the corresponding
physical residue records are fixed.  Hence all pairwise quantities are
fixed functions of the state pair, including:

- the native A03 product
  \[
  W_\square=-(\Delta A)(\Delta B);
  \]
- the A04 crossed row difference;
- the two B09 crossed phases \(\lambda,\mu\);
- the physical quotient holonomy \(\theta=\lambda/\mu\);
- the multilevel voltage whenever the relevant physical path/edge carrier
  is part of the operator;
- every finite role/orientation sign.

Thus the joint edge weight
\[
K^{\rm true}(\widetilde\sigma_0,\widetilde\sigma_1)
\]
is an honest scalar (or Hilbert-valued internal block if exact lifts/codes
are deliberately retained) indexed by **two vertex states**.

This is fundamentally different from the invalid edge-label
factorizations where one first copied a vertex into a polynomial family of
\(J\), \(K\), or shift labels.

---

## 4. Exact factorization

Let \(\mathcal T_{G,H}(q,d)\) denote the live physical dyadic operator
kernel after exact-level localization, principal-character deletion,
endpoint-disjoint cleanup and any legitimate carried Hilbert coordinates.

Define
\[
\mathcal K_{G,H}^{\rm true}
(\widetilde\sigma(q),\widetilde\sigma(d))
=
\mathcal T_{G,H}(q,d)
\]
on the refined physical support, with zero elsewhere.

Then by construction
\[
\mathcal T_{G,H}
=
\widetilde{\mathcal A}_G^*
\mathcal K_{G,H}^{\rm true}
\widetilde{\mathcal A}_H
\]
up to the same bounded physical-color direct sum already absorbed in
\(M^{o(1)}\).

Therefore
\[
\boxed{
\|\mathcal T_{G,H}\|
\le
M^{o(1)}
\frac{
\|\mathcal K_{G,H}^{\rm true}\|
}{
\sqrt{GH}
}.
}
\tag{12}
\]

No additional \(\mathcal D_G,\mathcal D_H\) edge-copy factors appear.

---

## 5. What this resolves

This removes one possible explanation for the remaining loss:

> the true B09 modulation is pair-attached, so perhaps placing it after the
> row-to-cofactor Bessel map necessarily recreates endpoint replication.

That explanation is false on the fixed-level live branch.  The
potential/cofactor state is already finite-to-one for the entire physical
record, so a bounded refinement makes every pair modulation a legitimate
vertex-pair kernel.

What remains is a genuine matrix-norm problem.

This also explains why the two earlier vertex-gauge no-go results do not
block the route.  We do **not** need
\[
W_\square
=
a(q)b(d)\times\text{B09 phase}.
\]
Both pieces may coexist nonseparably inside
\(\mathcal K^{\rm true}\).

---

## 6. Exact successor

Combine this factorization with the preceding phase-blind native normal
form:

- native A03 character is a split-Paley kernel in the potential variables;
- in the cofactor-phase direction it leaves the physical incidence unsigned;
- the actual crossed B09/voltage term is a genuine modulation of that
  incidence matrix;
- no power-size copy map is hidden between these statements.

Therefore the next discriminating theorem is exactly:

\[
\boxed{
\text{bound the modulated refined-state matrix }
\mathcal K_{G,H}^{\rm true}
\text{ by }M^{o(1)}\sqrt{GH},
}
\]
or construct a physical refined-state rectangle on which the modulation
remains coherently rank one and violates this threshold.

No global STATUS.md or HANDOFF.md edit is made.
