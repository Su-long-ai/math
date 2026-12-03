# C02 checkpoint — word-level native shift makes the final matching synthesis fully typed and exactly critical

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED word-level \((\tau,H_{\rm word},\nu_{\rm word})\) synthesis theorem and sharp critical-line audit. Scalar eighth remains OPEN at companion-aware better-than-Cauchy strictness.

C08 has proved that the direct heavy-strip pair voltage and the later two-port word voltage are different operators.  Therefore the pair-atom Parseval lower cannot simply be inserted into the word TT* upper.

This checkpoint avoids that mismatch completely.

Start **after** the deterministic all-triple CRT-to-two-port amplification.  Every clean common-boundary word already has:

- an ordered center pair \((r,r')\);
- the genuine two-port word-relative voltage \(H_{\rm word}\);
- the genuine B09 word-relative phase \(\nu_{\rm word}\).

Decorate the same word by the genuine q-native center shift
\[
\boxed{
\tau_{r,r'}=C(R_{r'})-C(R_r).
}
\]

This \(\tau\) is an actual deterministic function of the two centers, not a new physical voltage and not a substitute for \(H_{\rm word}\).

On a canonical CRT strip the center scores \(C(R_r)\) are distinct q-columns.  Thus for fixed \(\tau\), the center-pair relation is a directed matching.

Consequently the restored C02 center-pair Young theorem
\[
\sum_{r\ne r'}\sum_{H,\nu}\sigma_{r,r'}(H,\nu)^2
\ll
M^{o(1)}K^5G^{-16}
\]
passes to the fully typed word-level joint cells with at most one factor \(K\):
\[
\boxed{
\sum_{\tau,H,\nu}
\Sigma_{\tau,H,\nu}^2
\ll
M^{o(1)}K^6G^{-16}.
}
\]

That factor \(K\) is exactly the size of one fixed-\(\tau\) center matching.  Hence the \(K^{-1}\) center-pair Young gain and the worst possible matching synthesis cancel exactly.

This is not a projection-order mistake: \(\tau\) is attached to the **word atoms before** the Fourier transform, while \(H\) is the genuine word voltage from the start.

The resulting criticality is also sharp under all currently used local hypotheses.  A simple subgroup model with one-to-one one-port label maps simultaneously saturates Young and matching Cauchy while preserving bounded point fibres.

Therefore the next theorem really must use the structure absent from that model:

\[
\boxed{
\text{same exact nonzero }h
+
\text{companion chords}
+
\text{synchronized CRT provenance}
}
\]

inside one fixed-\(\tau\) center matching.

No stronger local target fibre can solve the remaining loss.

---

## 1. Word atoms and their genuine labels

Fix one canonical globally root-private strip
\[
\mathcal B=\{R_1,\dots,R_K\}.
\]

For every clean common-boundary word from the deterministic all-triple bridge, write
\[
\mathfrak w=(r,r';s,u).
\]

Here \(r,r'\) are the two centers and \(s,u\) are the two outer leaves.

The word has the genuine C08 relative labels
\[
H(\mathfrak w)
=
H_{\rm word}(r,r';s,u)
\in\mathbf F_q,
\]
\[
\nu(\mathfrak w)
=
\nu_{\rm word}(r,r';s,u)
\in\mathbf F_q^\times.
\]

Independently, attach
\[
\boxed{
\tau(\mathfrak w)
=
C(R_{r'})-C(R_r).
}
\tag{1}
\]

Equation (1) depends only on the center pair.  It does **not** identify
\[
H_{\rm pair}(r,r')
\]
with
\[
H_{\rm word}(r,r';s,u).
\]

Thus the C08 typing correction is respected.

---

## 2. The additive word frequency is legal but is a center gauge

For
\[
\gamma\in\mathbf F_q
\]
one may multiply every word atom by
\[
e_q(\gamma\tau(\mathfrak w)).
\]

This is legal because \(\tau\) is already a literal label of the word atom before any contraction.

At the center-pair matrix level,
\[
e_q(\gamma\tau_{r,r'})
=
e_q(-\gamma C_r)e_q(\gamma C_{r'}),
\]
so the same frequency is again a diagonal center gauge.

Therefore:

- it gives a legitimate orthogonal resolution of the **word-cell** coordinate \(\tau\);
- it does not itself create spectral strictness.

These two statements are compatible.

---

## 3. Joint word cells

For one ordered center pair define its positive word-label measure
\[
\sigma_{r,r'}(H,\nu)
=
\sum_{\substack{\mathfrak w:
\text{ centers }(r,r')\\
(H(\mathfrak w),\nu(\mathfrak w))=(H,\nu)}}
w(\mathfrak w),
\tag{2}
\]
where \(w(\mathfrak w)\) is the genuine reciprocal-row word weight.

Now synthesize only center pairs with the same native shift:
\[
\boxed{
\Sigma_{\tau,H,\nu}
=
\sum_{\substack{r\ne r'\\
C_{r'}-C_r=\tau}}
\sigma_{r,r'}(H,\nu).
}
\tag{3}
\]

This is exactly the positive cell measure for the word-level triple
\[
(\tau,H_{\rm word},\nu_{\rm word}).
\]

Its Fourier transform uses
\[
(\gamma,\xi,\chi)
\]
on these three genuine word labels.  Full normalized Plancherel is therefore an identity for (3); no pair-voltage intertwiner is required.

---

## 4. Fixed tau is a directed matching

Because the canonical strip has one leaf per distinct q-column,
\[
r\ne r'
\Longrightarrow
C_r\ne C_{r'}.
\]

Fix \(\tau\).  Given \(r\), equation
\[
C_{r'}=C_r+\tau
\]
determines at most one \(r'\) in the strip.

Likewise a target \(r'\) has at most one source \(r\).

Thus
\[
\boxed{
\mathcal M_\tau
=
\{(r,r'):C_{r'}-C_r=\tau\}
}
\tag{4}
\]
is a directed matching and
\[
|\mathcal M_\tau|\le K.
\tag{5}
\]

This is the same Latin property used by the native-shift checkpoint, now applied only to the center coordinate of genuine word atoms.

---

## 5. Matching synthesis costs at most K

For fixed \((\tau,H,\nu)\), Cauchy over the matching (4) gives
\[
\Sigma_{\tau,H,\nu}^2
\le
|\mathcal M_\tau|
\sum_{(r,r')\in\mathcal M_\tau}
\sigma_{r,r'}(H,\nu)^2.
\]

Using (5),
\[
\Sigma_{\tau,H,\nu}^2
\le
K
\sum_{(r,r')\in\mathcal M_\tau}
\sigma_{r,r'}(H,\nu)^2.
\]

Sum all joint labels:
\[
\boxed{
\sum_{\tau,H,\nu}
\Sigma_{\tau,H,\nu}^2
\le
K
\sum_{r\ne r'}
\sum_{H,\nu}
\sigma_{r,r'}(H,\nu)^2.
}
\tag{6}
\]

This is a completely typed word-level inequality.

---

## 6. Insert the restored all-boundary Young theorem

The corrected center-pair theorem
\[
\texttt{c02-crt-strip-center-pair-relative-young-saving.md}
\]
uses C08's all-boundary relative-label fibre and gives, on a dyadic strip with row mass \(m_R\asymp G^{-1}\),
\[
\boxed{
\sum_{r\ne r'}\sum_{H,\nu}
\sigma_{r,r'}(H,\nu)^2
\ll
M^{o(1)}K^5G^{-16}.
}
\tag{7}
\]

Combining (6) and (7),
\[
\boxed{
\mathcal E_{\tau,H,\nu}^{\rm word}
:=
\sum_{\tau,H,\nu}
\Sigma_{\tau,H,\nu}^2
\ll
M^{o(1)}K^6G^{-16}.
}
\tag{8}
\]

The coherent center-pair benchmark from the same checkpoint is
\[
\mathcal B_{\rm cp}
\gg
K^6G^{-16}.
\tag{9}
\]

Therefore the present black-box composition only yields
\[
\boxed{
\mathcal E_{\tau,H,\nu}^{\rm word}
\ll
M^{o(1)}\mathcal B_{\rm cp}.
}
\tag{10}
\]

The fixed-power \(K^{-1}\) saving has disappeared exactly at the matching synthesis.

---

## 7. This criticality is sharp under local bounded-fibre hypotheses

The loss in (6) is not merely a poor proof if one uses only the current local inputs.

Consider an abstract finite abelian label group containing a subgroup \(A\) of size \(K\).

For every center pair \(e=(r,r')\), let both one-port maps be bijections from their \(K\) outer leaves onto \(A\).  Then:

- every one-port point fibre has size \(1\);
- the two-port convolution has mass \(K^2\);
- every output label in \(A\) has multiplicity \(K\);
- hence
  \[
  \sum_g\sigma_e(g)^2
  =
  K\cdot K^2
  =
  K^3.
  \tag{11}
  \]

This exactly saturates the Young scale used in (7).

Now for every fixed \(\tau\), take \(K\) center pairs in the directed matching and give all of them the same \(\sigma_e\).

Then
\[
\left\|
\sum_{e\in\mathcal M_\tau}\sigma_e
\right\|_2^2
=
K^2\|\sigma_e\|_2^2
=
K^5.
\tag{12}
\]

With \(K\) populated shift values,
\[
\sum_\tau
\left\|
\sum_{e\in\mathcal M_\tau}\sigma_e
\right\|_2^2
=
K^6.
\tag{13}
\]

Thus bounded point fibres, all-boundary finiteness, root-private center matching, and local two-port algebraicity are all compatible with equality in the critical estimate (8).

C08's explicit \(p=23\) fixed-phase high-energy witness shows that this abstract high-energy behavior is not excluded by local physical relative-label geometry.

---

## 8. Exact missing theorem

To improve (8), one must beat Cauchy **inside one fixed-\(\tau\) matching**:
\[
\boxed{
\sum_{H,\nu}
\left(
\sum_{e\in\mathcal M_\tau}
\sigma_e(H,\nu)
\right)^2
\le
K^{1-\eta}
\sum_{e\in\mathcal M_\tau}
\|\sigma_e\|_2^2
}
\tag{14}
\]
on a power-dominant portion of the canonical source, for some fixed \(\eta>0\),

or prove that failure of (14) forces an already-payable exact carrier / weight concentration.

Local all-boundary \((H,\nu)\) geometry cannot prove (14), by the C08 no-go.

The extra data available only on the canonical source are:

1. all centers and outers are full four-root records at one exact nonzero integer level \(h\);
2. every selected outer chord carries its actual companion chord;
3. all leaves belong to one synchronized two-row CRT strip;
4. the strip is globally root-private;
5. exact integer carries/lifts are retained before reduction mod \(q\).

Therefore the correct successor is a **companion-aware fixed-\(\tau\) matching theorem**, not another one-port fibre estimate.

---

## 9. Relation to the pair-voltage typing gap

The present construction deliberately does not use the direct pair voltage.

Its spectral variables are attached to the actual word atom:
\[
\tau_{\rm center},
\qquad
H_{\rm word},
\qquad
\nu_{\rm word}.
\]

So C08's theorem
\[
H_{\rm pair}\ne H_{\rm word}
\]
does not invalidate (3)--(10).

What remains open is whether the original scalar excess supplies a sufficiently strong lower in this **word-level** transform to contradict a future strict version of (8).

This checkpoint only makes the upper/synthesis side fully typed and identifies the exact strictness gate.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
