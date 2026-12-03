# C01 checkpoint 10 — the Fourier–Mellin/B09 fixed-\(\delta\) kernel is exactly a subrelation of the scaled-Gram correspondence

**Status: PROVED finite algebraic/operator identity. Scalar eighth remains OPEN.**

This executes the successor from the integrated fixed-\(\delta\) scaled-Gram
checkpoint.

The conclusion is positive but local:

\[
\boxed{
\text{after retaining }\delta=g-h,\text{ every nonzero Fourier--Mellin Gram
term in the B09 switched covariance lies inside }\mathcal R_\delta.
}
\]

Therefore the degree-\(576\) and weighted \(O(n^{-2})\) bounds proved for
\(\mathcal R_\delta\) are valid for the actual transformed B09 kernel on
each fixed nonzero \(\delta\)-slice.

The remaining issue is global: \(\delta\), like exact \(t\), is an edge
label between two original row states.  Direct-summing \(\delta\) copies an
endpoint state into all output rows it can meet.  B09's lossless restriction
of one atom slice does not make that incidence-copy map isometric.

---

## 1. Original A01 row states and the B09 switch

Write one first A01 conditional state as
\[
e=(c_0,c_1),
\qquad
c_0=(x,y),\quad c_1=(x',y'),
\]
in score row
\[
G(c_0)\equiv G(c_1)\equiv g\pmod p,
\]
and a second state as
\[
e'=(d_0,d_1),
\qquad
d_0=(u,v),\quad d_1=(u',v'),
\]
in score row
\[
G(d_0)\equiv G(d_1)\equiv h\pmod p.
\]

The covariance cell has a common exact nonzero carry
\[
G(c_0)-G(c_1)=G(d_0)-G(d_1)=t,
\qquad p\mid t.
\tag{1}
\]

Put
\[
\boxed{\delta=g-h\ne0.}
\tag{2}
\]

B09's two crossed four-root transitions are exactly
\[
R_+=(c_0,d_0)=(x,y,u,v),
\tag{3}
\]
and
\[
R_-=(d_1,c_1)=(u',v',x',y').
\tag{4}
\]

Their modular defects are
\[
\delta,\qquad-\delta.
\tag{5}
\]

Thus the two chord comparisons that appear when the row covariance is
squared are precisely the two physical factors on which B09 acts.

---

## 2. Fourier–Mellin scaling forces the scaled-potential Gram equations

Use the centered potential
\[
\Psi(z)=(3az+b)^2
\tag{6}
\]
for
\[
P(z)=az^3+bz^2+cz+d.
\]

For one oriented chord
\[
c=(A,B),
\]
the A01/A02 row transform uses the complete potential character
\[
e_p\!\left(r\Psi(A)+s\Psi(B)\right).
\tag{7}
\]

After the Mellin square, equality of dual products
\[
rs=r's'
\]
allows the parametrization
\[
(r',s')=(\lambda r,\lambda^{-1}s),
\qquad
\lambda\in\mathbf F_p^\times.
\tag{8}
\]

Compare
\[
c=(A,B)
\]
with
\[
d=(A',B').
\]
Summing over the complete additive frequencies \(r,s\) imposes, exactly,
\[
\Psi(A)=\lambda\Psi(A'),
\tag{9}
\]
\[
\Psi(B')=\lambda\Psi(B).
\tag{10}
\]

These are exactly A02's scaled-potential Gram equations.

After the harmless centered affine change, writing the potential as
\(Z^2\), equations (9)--(10) become
\[
A^2=\lambda A'^2,
\qquad
B'^2=\lambda B^2,
\tag{11}
\]
which is the relation used in the fixed-\(\delta\) bounded-degree theorem.

No inequality or majorization occurs in this step; it is additive
orthogonality.

---

## 3. Apply the same calculation to both chord factors

Apply (9)--(10) first to
\[
(c_0,d_0).
\]
Because
\[
G(c_0)=g,\qquad G(d_0)=h=g-\delta,
\]
this chord comparison lies in the one-chord relation used to define
\(\mathcal R_\delta\).

Apply the transform to the second factor.  Depending on the conjugation
convention, the frequency scaling is either

- the same \(\lambda\), or
- the reciprocal \(\lambda^{-1}\).

The B09 switch orders the second crossed transition as
\[
(d_1,c_1),
\]
rather than
\[
(c_1,d_1).
\]
But the scaled-potential relation is invariant under reversing input and
output while replacing \(\lambda\) by \(\lambda^{-1}\).  Therefore the
second factor also lies in the union over all scaled-Gram parameters used
by \(\mathcal R_\delta\).

Hence every actual transformed covariance pair obeys
\[
\boxed{
(e,e')\in\mathcal R_\delta.
}
\tag{12}
\]

If the two chord factors are required to share one \(\lambda\), or use
reciprocal scalings, that only makes the actual kernel a **subrelation** of
the product relation whose degree was bounded by \(24^2=576\).

---

## 4. All B09/A02 physical labels only thin the relation

The actual endpoint-disjoint B09 kernel additionally fixes or restricts:

- common exact carry \(t\);
- opposite B09 modular defects \(\pm\delta\);
- exact quotient lifts;
- B09 phase sums and graph colours;
- A02 transition-code branch;
- endpoint-disjointness and genericity;
- the original first-prime selector.

None of these can add an output chord to a scaled-Gram fibre.

Therefore the integrated degree theorem applies verbatim:
\[
\boxed{
\deg_{\rm actual,\delta}(e)\le576,
\qquad
\deg_{\rm actual,\delta}^{\rm rev}(e')\le576.
}
\tag{13}
\]

With genuine conditional weights
\[
\omega_e=\frac1{n^2N_g},
\tag{14}
\]
the fixed-\(\delta\) transformed collision mass satisfies
\[
\boxed{
\sum_{e\mathcal K_\delta e'}
\omega_e\omega_{e'}
\le
576\,n^{-2},
}
\tag{15}
\]
where
\[
\mathcal K_\delta\subseteq\mathcal R_\delta
\]
is the actual Fourier--Mellin/B09 support.

Thus the finite identity requested by the previous checkpoint is proved.

---

## 5. Why this does not yet sum all \(\delta\)'s for free

The row difference
\[
\delta=g-h
\]
is not a label of \(e\) alone and not a label of \(e'\) alone.  It is an
edge label of the row-pair incidence.

To turn the fixed-\(\delta\) kernels into an endpoint direct sum one needs
the copy map
\[
(J_{\rm out}f)_{e,\delta}
=
f_e\,
1_{\{\exists e':(e,e')\in\mathcal K_\delta\}}.
\tag{16}
\]
Exactly,
\[
\boxed{
\|J_{\rm out}f\|_2^2
=
\sum_e d_\delta(e)|f_e|^2,
}
\tag{17}
\]
where
\[
d_\delta(e)
=
\#\{\delta:\exists e',(e,e')\in\mathcal K_\delta\}.
\]

Hence
\[
\|J_{\rm out}\|^2=\sup_e d_\delta(e).
\tag{18}
\]

A fixed-\(\delta\) degree bound does not control (18), because changing
\(\delta\) changes the prescribed output score row
\[
h=g-\delta.
\]
The polynomial argument that eliminated the Gram scaling at fixed output
score does not bound the number of different output scores.

This is the exact analogue of the exact-\(t\) edge-label audit.

---

## 6. What B09 checkpoint 12 really permits

B09 checkpoint 12 proves that after an atom has been placed in its genuine
\((\delta,S,\text{lift},\text{code})\) slice, the phase-line operator in
that slice is a partial monomial contraction and the deterministic slice
decomposition itself does not introduce an artificial cardinality factor.

That statement is compatible with (17).

It does **not** say that one original endpoint state can be embedded into
all incident \(\delta\)-slices with unit norm.  If the same state is used
in many row-pair slices, its endpoint energy is repeated in precisely the
incidence degree (17).  This is part of the positive endpoint-energy /
fan-load obstruction already integrated in C01.

Therefore one may safely use (15) inside one \(\delta\)-slice, but one may
not simply write
\[
\sum_\delta O(n^{-2})=O(n^{-2}).
\]

---

## 7. Relation to the current broad-\(J\) residual

The newest integrator cut proves that every fixed exact C02 potential
difference \(J\) has a power saving and every sub-\(n^{1/23750}\) exact
\(J\)-menu is paid in the true row-normalized prime average.

Checkpoint 10 now shows that on a fixed \(\delta\), the transformed Gram
geometry is already bounded-degree.

Thus a surviving positive excess must exploit variation in the labels that
are **not simultaneously endpoint labels**:

- many row differences \(\delta\);
- many exact C02 potential differences \(J\);
- many exact carries / lift determinants;
- and the rooted/canonical B03 states from C03/C04.

This is consistent with the current small-row broad-\(J\) handoff.

---

## 8. Exact successor

The next C01 target is an averaged incidence-copy estimate, not another
fixed-slice fibre theorem.

A useful object is
\[
\boxed{
\mathcal D(e)
=
\sum_{\delta}
1_{\{\exists e':(e,e')\in\mathcal K_\delta\}}
\,m_\delta(e),
}
\tag{19}
\]
where \(m_\delta(e)\) is the genuine reciprocal-row / rooted load rather
than the unweighted indicator.

One should combine:

1. the fixed-\(\delta\) degree \(576\);
2. C03's exact all-level rooted factorization;
3. the canonical pair-code global fibre \(\le4\);
4. the fixed-\(J\) Lai--Wu saving.

A fixed-power failure must then create a high-\(C_4\) family broad in
\(J\), or a phase/lift-rich square-function branch.

No global STATUS.md or HANDOFF.md edit is made.
