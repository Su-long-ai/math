# C04 checkpoint 03 — absorb the B03 physical anchor into C01's Hilbert direct sum

**Status.** PROVED interface lemma. This repairs the cross-anchor bookkeeping warning in main for the **low-codegree/local-refinement stage**: the B03 physical anchor can be retained without paying a free factor \(n\), because it can be chosen as an endpoint already present in C01's alternate A01 outer-anchor index. The high refined-\(C_4\) mass remains OPEN.

Inputs:
- C01 support-refined B09/A01 joint operator:
  notes/c01-support-refined-b09-a01-joint-operator.md.
- B03 rooted exact-lift theorem: at a fixed physical root in a prescribed slot, a fixed \((k,m,U,V)\) occurs on at most four records.
- C04 checkpoint 01 weighted codegree/\(C_4\) dichotomy.
- C03 normalization ledger: the row covariance target is \(n^{3+o(1)}\) before the explicit \(n^{-4}\).

## 1. The main warning and the required repair

Main currently warns that C04 may not use an anchor-free global
\[
(k,m,U,V)
\]
fibre as \(M^{o(1)}\). The integrated safe statements are local/rooted. Therefore a refined state must retain a physical root
\[
r_0.
\]

A naive proof would estimate one \(r_0\)-slice and then sum over
\[
r_0\in A,
\]
losing a full factor \(n\). That would destroy the target.

C01 provides a way to retain \(r_0\) without such a summation.

## 2. C01 already square-sums the alternate outer anchor

On the endpoint-disjoint B09 atom, C01 uses the alternate A01 pairing and an outer configuration
\[
\widehat{\mathbf U}=(\widehat U_0,\widehat U_1).
\]
Its Hilbert-valued estimate has the form
\[
\boxed{
\sum_{p,\widehat{\mathbf U}}
\left\|
\sum_{V\in\mathcal V_p(\widehat U_0)}
b_{p,\widehat{\mathbf U},V}
\right\|_{\mathcal H}^2
\ll
n^{1+o(1)}
\sum_r
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
}
\tag{2.1}
\]

Crucially, C01 proves that every B09 partial monomial block remains a contraction after **arbitrary support restriction by physical labels**, including the alternate A01 anchor, original rows, lifts, A02 codes, and endpoint features.

Therefore any deterministic partition of the physical atoms by an additional label may be inserted before taking the norm and retained as an orthogonal direct-sum coordinate of \(\mathcal H\).

## 3. Choose the B03 root from an endpoint already inside \(\widehat U_0\)

Fix one of the finitely many orientation/slot conventions. Let
\[
r_0=r_0(\widehat U_0)
\]
be a prescribed physical endpoint of the alternate outer pair \(\widehat U_0\).

For every physical atom in this orientation, choose one admissible primitive B03 direction by a deterministic tie-break (for example a fixed sign-normalized shortest vector of the relevant primitive slope lattice, with lexicographic tie-break), and retain its exact lifts
\[
U=\frac{kj-mj'}p,\qquad
V=\frac{kq'-mq}p.
\]
No averaging over all directions is performed at this stage.

Define the refined C04 state
\[
\boxed{
\sigma=(r_0,k,m,U,V,\text{slot}).
}
\tag{3.1}
\]

Because \(r_0\) is in a prescribed physical slot, B03's rooted theorem gives
\[
\boxed{
\#\{\text{physical records with }\sigma\text{ fixed at fixed }(p,t)\}
\le4.
}
\tag{3.2}
\]

The finite slot/orientation choice contributes only \(O(1)\).

## 4. Why summing the physical root costs no extra \(n\)

There is no new free sum over \(r_0\). It is a deterministic function of the already existing outer index \(\widehat U_0\):
\[
r_0=r_0(\widehat U_0).
\]

Hence direct-summing the B03 state in the coefficient Hilbert space gives
\[
\mathcal H'
=
\bigoplus_{\sigma}
\mathcal H_\sigma,
\]
while the left side remains square-summed in
\[
(p,\widehat{\mathbf U})
\]
exactly as in (2.1).

C01's support-restriction lemma applies to every \(\sigma\)-piece separately, and orthogonality gives
\[
\sum_{\sigma}
\|b^{(\sigma)}\|^2
=
\|b\|_{\mathcal H'}^2.
\]
Therefore the same estimate holds:
\[
\boxed{
\sum_{p,\widehat{\mathbf U}}
\left\|
\sum_V b'_{p,\widehat{\mathbf U},V}
\right\|_{\mathcal H'}^2
\ll
n^{1+o(1)}
\sum_r
\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}.
}
\tag{4.1}
\]

There is **no multiplicative factor**
\[
\#\{r_0\}\asymp n.
\]

This is not the false claim that different physical anchors are automatically orthogonal in the raw scalar eighth. They are orthogonal here because the C01 operator has already lifted the problem to the legitimate outer-anchor Hilbert index \(\widehat{\mathbf U}\) **before** the scalar pairing is collapsed.

## 5. Insert checkpoint 01 inside each outer-anchor Hilbert slice

Within one fixed
\[
(p,\widehat{\mathbf U},t,\text{bounded code/orientation data})
\]
slice, form the C04 refined incidence graph whose state side is (3.1). By (3.2) every state has support at most
\[
\Delta=4.
\]

Use the original row populations through square-root amplitudes. Checkpoint 01 then gives
\[
\boxed{
\sum_{v<v'}d(v,v')^2
\le
\frac{3\Lambda}{2}H+4Q,
\qquad
\Lambda\ge2\mu.
}
\tag{5.1}
\]

The low-codegree term is an absolute multiple of the same Hilbert mass \(H\). Summing it through (4.1) costs only the already-proved C01 factor
\[
n^{1+o(1)}
\]
and the genuine bounded/subpower code multiplicities. It does not acquire a separate factor from the number of physical anchors.

Thus the main C04 warning is resolved at the **local/low-codegree** level.

## 6. What remains genuinely nonlinear

Equation (4.1) does not by itself bound
\[
Q,
\]
because \(Q\) is quartic in the refined incidences. A large \(Q\) represents repeated interaction of two distinct B03 states on two distinct projected-fibre vertices inside the same legitimate outer-anchor Hilbert slice.

A02's fixed-outer transition code is absolute \(8\)-to-\(1\), so a large \(Q\) cannot be blamed on one repeated exact
\[
(\beta,b,\Delta_\square R,W_\square)
\]
value. C04 checkpoint 02 likewise shows that two nonparallel full-lift labels determine the chord shape up to at most four physical records. Therefore a supercritical \(Q\) must spread over many exact label/code values.

The remaining theorem must exploit that spread **before absolute values**, via:
- B01 phase-or-lift spread;
- A01 cofactor-chirp / prime-color orthogonality;
- or an A05 theta/even-cycle relation among the exact lifts.

## 7. Exponent ledger

No new power loss is introduced by:
- the B03 root \(r_0\);
- the finite physical slot;
- the chosen primitive direction label;
- A02 code values;
- B09 phase/code slices;
- original row weights.

The only nontrivial pre-existing operator factor is C01's
\[
n^{1+o(1)}
\]
one-anchor prime-class size.

The row covariance itself still has the C03 target
\[
\mathcal Q_{\rm cov}\ll n^{3+o(1)}
\]
before the explicit \(n^{-4}\). This checkpoint does not claim that target; it removes the possible extra \(n\) anchor loss from the C04 route.

## 8. NEXT

The highest-value C04 successor is now the high-\(Q\) branch **inside a fixed legitimate outer-anchor slice**:

1. dyadically isolate the first \(Q\)-heavy refined state-pair multiplicity;
2. project its states to B01's cofactor phase and exact first lift \(U\);
3. if phase-rich, retain the phase as a Hilbert/Fourier coordinate and use the existing cofactor-chirp operator;
4. if lift-rich, retain the integer \(U\)-frequency rather than evaluating it at zero;
5. keep A08.17 and A08.20 as linear matching controls.

No anchor-free B03 global fibre estimate is assumed.
