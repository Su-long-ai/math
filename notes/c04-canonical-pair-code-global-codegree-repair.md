# C04 checkpoint 06 — canonical pair-code repairs the global codegree specialization

**Status.** PROVED audit repair. The abstract weighted codegree/\(C_4\) lemma from checkpoint 01 now has a fully justified **anchor-free global specialization** on the cleaned p-unit branch, without using any anchor-free single-B03-label fibre theorem.

This supersedes the arithmetic specialization that main previously placed on audit hold.

## 1. Use a canonical pair-code state, not one full label

For each physical four-root transition \(r\) at first prime \(p\), checkpoint 04 attaches
\[
\mathfrak L_p(r)
=
(a,U_0,V_0,U_1,V_1),
\]
coming from the two deterministic primitive directions
\[
(1,a),\qquad(1,a-p).
\]

The exact lift differences recover
\[
j'=U_1-U_0,\qquad q=V_1-V_0,
\]
and then
\[
j=a j'+pU_0,\qquad q'=a q+pV_0.
\]
A cubic chord with fixed \((j,q)\) has at most two ordered lifts, and likewise for \((j',q')\). Therefore
\[
\boxed{
\#\{r:\mathfrak L_p(r)=\ell\}\le4
}
\tag{1}
\]
**across all physical anchors**.

No statement about the fibre of a single
\[
(k,m,U,V)
\]
label is used.

Include the finite physical orientation/pairing label in \(\mathfrak L_p\) whenever needed. This preserves (1) up to an absolute factor, or exactly preserves the bound if orientations are treated as separate states.

## 2. Global refined incidence graph

Let \(v\) denote the projected-fibre vertex used by the scalar-score graph, and define an incidence amplitude
\[
a_{\ell v}\ge0
\]
by summing only physical records having canonical state
\[
\ell=\mathfrak L_p(r).
\]

A physical record in one fixed orientation contributes to one projected vertex. Hence (1) implies
\[
\boxed{
|\{v:a_{\ell v}>0\}|\le4.
}
\tag{2}
\]

Thus checkpoint 01's abstract parameter is globally
\[
\boxed{\Delta=4.}
\tag{3}
\]

Define
\[
H=\sum_{\ell,v}a_{\ell v}^2,
\qquad
d(v,v')=\sum_\ell a_{\ell v}a_{\ell v'},
\]
and the two-state rectangle mass
\[
Q=
\sum_{v<v'}\sum_{\ell<\ell'}
a_{\ell v}a_{\ell v'}
a_{\ell'v}a_{\ell'v'}.
\]

The abstract lemmas now give globally
\[
\boxed{
\sum_{v<v'}d(v,v')
\le\frac32H,
}
\tag{4}
\]
and for every
\[
\Lambda\ge2\mu,
\qquad
\mu=\max_{\ell,v\ne v'}a_{\ell v}a_{\ell v'},
\]
\[
\boxed{
\sum_{v<v'}d(v,v')^2
\le
\frac{3\Lambda}{2}H+4Q.
}
\tag{5}
\]

If
\[
\sum d^2\ge3\Lambda H,
\]
then
\[
\boxed{
Q\ge\frac18\sum d^2.
}
\tag{6}
\]

## 3. Original row normalization still survives

Use the same square-root insertion as checkpoint 01:
\[
a_{\ell v}
=
\frac{\widetilde a_{\ell v}}{\sqrt{N_g}}.
\]
A cross term from original rows \(g,h\) carries
\[
\left(\frac1{\sqrt{N_gN_h}}\right)^2
=
\frac1{N_gN_h}.
\]
Therefore refining by \(\mathfrak L_p\) does not replace the original row populations or erase the C03 normalization.

The only remaining interface is to identify the exact C01 endpoint-disjoint coefficient vector with the corresponding canonical-code incidence amplitudes before any positive collapse. C01's support-restriction theorem allows the canonical code to be retained as an atomwise Hilbert coordinate.

## 4. Why this removes the audit hold

Main's audit objection was specific:

> a fixed anchor-free **single** full label \((k,m,U,V)\) had been used as if its global physical fibre were \(M^{o(1)}\), while the integrated B03 theorem only gave a fixed-anchor/rooted bound.

Checkpoint 06 makes no such inference.

Instead:
1. every physical transition is assigned **two deterministic nonparallel integer representatives** of its mod-\(p\) slope;
2. their four exact lifts recover the actual chord invariants;
3. the resulting pair-code has an independently proved absolute global fibre \(\le4\).

Thus the valid global state is
\[
\boxed{
\text{canonical two-label code}
}
\]
rather than
\[
\text{one arbitrary B03 full label}.
\]

This is stronger for the codegree application because it is both canonical and globally bounded-fibre.

## 5. What remains after the repair

The low-codegree part of the projected-fibre refinement is now globally at the Hilbert-mass scale.

Any fixed-power excess must enter the genuine rectangle term \(Q\), whose monomials contain:
- two distinct projected vertices \(v,v'\);
- two distinct canonical pair-codes \(\ell,\ell'\);
- hence two genuinely different physical arithmetic states.

Because each canonical state already has physical fibre at most four, \(Q\) cannot be large by repeated use of one physical state. It must spread over many **different** canonical states.

A02's arbitrary-level transition code is also \(8\)-to-\(1\) once the relevant outer pair is fixed. Therefore another constant-fibre argument can only force further code dispersion; it cannot by itself cancel a positive \(Q\).

## 6. Exact successor

The live C04 target is now clean:

> Bound the high-\(Q\) canonical-state rectangle mass, or transfer it to a signed/orthogonal coordinate before absolute values.

Use the already proved split from checkpoint 05:
- phase-rich canonical states \(\to\) A01 cofactor-chirp / exact-level partial-permutation;
- first-lift-rich states \(\to\) retain integer \(U\)-frequency;
- fixed-line second-lift/carry-rich stars \(\to\) retain the exact carry and the endpoint-disjoint other-row witness, using the synchronized identity
  \[
  Uq-j'V
  =
  \widetilde U\widetilde q-\widetilde j'\widetilde V.
  \]

**Do not** return to single-label global fibre counting. The audited local/global mismatch is removed by changing the refined state itself.
