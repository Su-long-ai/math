# Spectral branch — exact physical common-anchor centering before the \(R_\Delta\) relaxation

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED exact physical Gram decomposition and complete Schur contraction. Main scalar eighth remains OPEN.**

The long-startup two-center TT* argument currently bounds the number of
common physical anchor edges at two hard levels \(t,t'\) by a scalar
autocorrelation \(R_{t'-t}\). The later scalar centering
\[
R_{t'-t}
=
\frac{R_tR_{t'}}{R_0}+K^\circ(t,t')
\]
is useful, but it occurs after the physical anchor pair has been forgotten.

There is an earlier exact centering which preserves that provenance.

Let \(\Omega\) be the fixed physical anchor-pair universe used by the retained
hard carrier, and let \(E_t\subseteq\Omega\) be the retained anchor edges at
exact level \(t\), with every deterministic role/private mask already fixed.
Define the actual edge-indicator vector
\[
u_t(\omega)=1_{E_t}(\omega).
\]

Then the common-edge count is exactly the Gram kernel
\[
m(t,t')=\langle u_t,u_{t'}\rangle.
\]

Centering these vectors against the uniform physical anchor direction gives
an exact rank-one plus positive-semidefinite decomposition **before** the
scalar \(R_\Delta\) upper bound and before the anchor record is forgotten.

---

## 1. Exact common-edge Gram

Put
\[
N_\Omega=|\Omega|
\]
and
\[
A_t=|E_t|=\|u_t\|_2^2.
\]

For two exact hard levels,
\[
\boxed{
m(t,t')
=
|E_t\cap E_{t'}|
=
\langle u_t,u_{t'}\rangle_{\ell^2(\Omega)}.
}
\tag{1}
\]

This is the exact common-edge quantity which appears before the estimate
\[
m(t,t')\ll M^{o(1)}R_{t'-t}
\]
in the current two-center startup proof.

No score multiplicity has yet replaced a physical anchor pair.

---

## 2. Canonical physical principal direction

Let
\[
\mathbf 1_\Omega(\omega)=1
\]
and define
\[
\boxed{
u_t^\circ
=
u_t-\frac{A_t}{N_\Omega}\mathbf1_\Omega.
}
\tag{2}
\]

Then
\[
\langle u_t^\circ,\mathbf1_\Omega\rangle=0.
\]

Expanding (1),
\[
\boxed{
m(t,t')
=
\frac{A_tA_{t'}}{N_\Omega}
+
m^\circ(t,t'),
}
\tag{3}
\]
where
\[
\boxed{
m^\circ(t,t')
=
\langle u_t^\circ,u_{t'}^\circ\rangle.
}
\tag{4}
\]

Hence
\[
(m^\circ(t,t'))_{t,t'\in\mathcal T}
\]
is positive semidefinite for every hard-level set \(\mathcal T\).

This is the exact physical-anchor analogue of the later scalar centered
kernel \(K^\circ\).

---

## 3. The diagonal scale is the original layer mass

The centered norm is
\[
\begin{aligned}
\|u_t^\circ\|_2^2
&=
A_t-\frac{A_t^2}{N_\Omega}\\
&\le A_t.
\end{aligned}
\tag{5}
\]

On the retained almost-regular hard carrier,
\[
A_t=M^{o(1)}U
\]
at the dyadic scale by construction. Thus
\[
\operatorname{tr}
(m^\circ|_{\mathcal T_U})
\le
\sum_{t\in\mathcal T_U}A_t
=
M^{o(1)}U|\mathcal T_U|.
\tag{6}
\]

The centering introduces no new \(n\)- or prime-scale loss.

---

## 4. Exact aggregate decomposition

Because both terms in (3) are Gram contributions, summing over a hard-level
set gives
\[
\boxed{
\sum_{t,t'\in\mathcal T}m(t,t')
=
\frac{\left(\sum_{t\in\mathcal T}A_t\right)^2}{N_\Omega}
+
\left\|
\sum_{t\in\mathcal T}u_t^\circ
\right\|_2^2.
}
\tag{7}
\]

Thus the principal/centered split is legal at the aggregated TT* Hilbert
stage. It is not a pointwise replacement of a positive count by a signed
entry.

The first term is the normalization-forced uniform-anchor direction. The
second is the genuine nonuniform common-anchor covariance.

---

## 5. The normalized physical centered Gram is a complete Schur contraction

For \(A_t>0\), put
\[
\phi_t=\frac{u_t^\circ}{\sqrt{A_t}}.
\tag{8}
\]
By (5),
\[
\|\phi_t\|_2\le1.
\]

Define
\[
\boxed{
G_{\rm anc}(t,t')
=
\langle\phi_t,\phi_{t'}\rangle
=
\frac{m^\circ(t,t')}{\sqrt{A_tA_{t'}}}.
}
\tag{9}
\]

Then \(G_{\rm anc}\) is positive semidefinite with diagonal at most one.
Exactly as for the centered hard-level scalar kernel, the Schur multiplier
\[
\mathsf A_{t,t'}
\longmapsto
G_{\rm anc}(t,t')\,\mathsf A_{t,t'}
\tag{10}
\]
is completely contractive on arbitrary physical Hilbert blocks:
\[
\boxed{
\left\|
\bigl(G_{\rm anc}(t,t')\mathsf A_{t,t'}\bigr)_{t,t'}
\right\|
\le
\|\mathsf A\|.
}
\tag{11}
\]

Indeed, with
\[
V(h_t)=h_t\otimes\phi_t,
\]
one has
\[
G_{\rm anc}\circ\mathsf A
=
V^*(\mathsf A\otimes I_{\ell^2(\Omega)})V,
\qquad
\|V\|\le1.
\]

---

## 6. Why this is earlier and more physical than \(K^\circ\)

The scalar startup proof subsequently uses the estimate
\[
m(t,t')\ll M^{o(1)}R_{t'-t}.
\tag{12}
\]

After (12),

- the particular common anchor \((x,y)\) is gone;
- the intersection of the two actual hard-level graphs is gone;
- endpoint/outer provenance can only be recovered indirectly.

By contrast, (1)--(11) occur on the actual retained anchor-pair space.
Therefore a literal-B09, full-frequency or closed-word operator may be
attached to the same physical anchor states **before** any scalar
autocorrelation relaxation.

This is exactly the proof order required by the signed branch.

---

## 7. The principal term is not automatically small

Equation (7) does not pay the uniform-anchor direction.

On a hard dyad \(A_t\asymp U\), its aggregate scale is
\[
\frac{U^2|\mathcal T_U|^2}{N_\Omega}
\tag{13}
\]
up to subpower factors.

Since \(N_\Omega\asymp n^2\) on a full root-pair carrier, this is the same
normalization scale as the known one-center floor.

Therefore one must not discard (13) as an error.

The useful gain is different: the principal obstruction has now been
identified as the **uniform physical anchor direction**, while every
nonuniform anchor component is a norm-one Schur decoration by (11).

---

## 8. Exact signed successor

A normalization-correct long signed placement can now target the following
four-step decomposition.

1. Keep the two actual hard levels and their common physical anchor-pair
   state.
2. Split the anchor Gram by (3), before using (12).
3. Route the uniform-anchor rank-one term through the genuine literal-B09 /
   full-frequency closed-word operator rather than paying it by positivity.
4. Carry the centered anchor term as the complete contraction
   \(G_{\rm anc}\) and apply the same physical operator before collapse.

The remaining hard term is therefore sharply localized:

\[
\boxed{
\text{uniform physical anchor direction}
\quad\times\quad
\text{nonprincipal literal-B09/full-frequency block}.
}
\tag{14}
\]

If that cross term is target-scale, then the centered piece itself causes no
additional operator loss.

---

## 9. Relation to the later scalar centered kernel

The two centered kernels are different and should not be identified:

- \(G_{\rm anc}\) centers the exact hard-level **physical edge indicators** on
  \(\Omega\);
- \(K^\circ/R_0\) centers translated **scalar chord multiplicity vectors**.

The scalar relaxation (12) may be used after a physical signed estimate, but
it is not needed to define the earlier centering.

So the new physical decomposition does not replace the existing scalar
one. It gives a stronger proof-order interface for the B09 branch.

**Unrestricted scalar eighth remains OPEN.**
