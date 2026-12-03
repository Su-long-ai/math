# C02 checkpoint — center-pair convolution factorization is real, but fixed-boundary fibres do not globalize

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTED / NO-GO. The earlier claimed \(K^{-1}\) center-pair collision saving in this file was invalid because it summed a fixed-boundary fibre theorem over \(K\) moving physical boundaries for free. Scalar eighth remains OPEN.

This checkpoint supersedes the strictness claim from commits
\[
\texttt{e517b3bc},\qquad \texttt{2a35e31a}.
\]

The exact **portwise convolution factorization** proved there is correct. The claimed subpower one-port fibre over the whole outer set is not.

The missing factor is especially transparent on the canonical root-private strip:

> every outer leaf supplies its own physical boundary root, and distinct leaves have disjoint roots.

Therefore a theorem of the form
\[
\boxed{
\text{fixed center pair + fixed boundary + fixed relative label}
\Longrightarrow M^{o(1)}\text{ targets}
}
\]
does **not** imply
\[
\text{fixed center pair + fixed relative label}
\Longrightarrow M^{o(1)}\text{ outer leaves}.
\]

There may be \(K\) different boundaries, one for each leaf.  Paying that moving-boundary synthesis restores exactly the factor that the false \(K^{-1}\) argument tried to save.

No scalar or spectral conclusion from the earlier \(K^{-1}\) claim should be used.

---

## 1. The correct center-pair Cartesian factorization

Let
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
be one globally root-private same-level CRT strip, and fix distinct centers
\[
r,r'\in\mathcal B.
\]

Define
\[
L_{r,r'}
=
\{s:u_1(r,s)=u_1(r',s)\},
\]
\[
R_{r,r'}
=
\{u:u_2(r,u)=u_2(r',u)\},
\]
with the center leaves removed.

A common-boundary word comparing
\[
W_r(s,u),\qquad W_{r'}(s,u)
\]
is indexed by
\[
(s,u)\in L_{r,r'}\times R_{r,r'},
\qquad s\ne u.
\]

This Cartesian decomposition is correct.

Likewise C08's genuine two-port word label factors portwise.  With
\[
G=\mathbf F_q\times\mathbf F_q^\times
\]
and the physical B04/B09 relative labels on the two ports,
\[
\ell_{r,r'}(s)\in G,\qquad
\rho_{r,r'}(u)\in G,
\]
the full word label is
\[
\boxed{
\Lambda_{r,r'}(s,u)
=
\ell_{r,r'}(s)\rho_{r,r'}(u).
}
\tag{1}
\]

This is a useful exact identity and remains available.

---

## 2. Where the previous fibre argument failed

For one fixed physical boundary root \(a\), the completed C02 label-curve analysis gives, on the cleaned live chart,
\[
\boxed{
\text{fixed sources }r,r',
\text{ fixed }a,
\text{ fixed }(H,Q)
\Longrightarrow
M^{o(1)}
\text{ target companions/provenances}.
}
\tag{2}
\]

The previous version of this checkpoint incorrectly replaced (2) by
\[
\sup_g
\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\}
\le M^{o(1)}.
\tag{3}
\]

But for each
\[
s\in L_{r,r'},
\]
the common left boundary
\[
a_s=u_1(r,s)=u_1(r',s)
\]
is a physical root of \(s\).

Because the strip is globally root-private,
\[
s\ne s'
\Longrightarrow
a_s\ne a_{s'}.
\tag{4}
\]

Thus (2) applies separately to \(K\) different boundary slices.  Summing those slices gives only
\[
\boxed{
\sup_g
\#\{s\in L_{r,r'}:\ell_{r,r'}(s)=g\}
\le
K\,M^{o(1)},
}
\tag{5}
\]
which is the trivial scale.

The same correction applies on the right port.

---

## 3. The failure is sharp at the level of the available hypotheses

The fixed-boundary theorem alone cannot do better.

Abstractly assign to each outer leaf a distinct boundary
\[
a_s,
\]
consistent with root privacy, and let every moving-boundary relative label take the same value
\[
\ell_{r,r'}(s)=g_0.
\]

Then every individual boundary slice contains one point, so it satisfies the strongest possible fixed-boundary fibre bound, while globally
\[
\#\{s:\ell(s)=g_0\}=K.
\]

Hence a fixed-boundary \(O(1)\) theorem plus root privacy is compatible with full moving-boundary coherence.

This is not a merely technical loss: it is exactly the synthesis norm one has to control.

---

## 4. Correct Young bound after paying the boundary copy

Let
\[
\mu_L(g)=\#\{s\in L:\ell(s)=g\},
\qquad
\mu_R(g)=\#\{u\in R:\rho(u)=g\}.
\]

From (5),
\[
\|\mu_L\|_2^2
\le
K M^{o(1)}|L|,
\qquad
\|\mu_R\|_2^2
\le
K M^{o(1)}|R|.
\tag{6}
\]

Young therefore gives at best
\[
\|\mu_L*\mu_R\|_2^2
\le
M^{o(1)}
K\,|L||R|\min(|L|,|R|).
\tag{7}
\]

Since
\[
|L|,|R|\le K,
\]
(7) can be
\[
M^{o(1)}K^2|L||R|,
\]
which is the coherent square scale.  No \(K^{-1}\) saving follows.

The dyadic reciprocal-row weights do not change this conclusion; the omitted moving-boundary factor is combinatorial, not a normalization artifact.

---

## 5. Why retaining boundary as a Hilbert coordinate is not automatically enough

One may instead keep
\[
(a,b)
\]
together with the relative word label.

Indeed C08's two-port matrix
\[
K_{\xi,\chi}(a,b)
\]
retains the ordered graph boundary before taking the Hilbert--Schmidt norm.

But the physical collision quantity later sums
\[
\sum_{a,b}|K_{\xi,\chi}(a,b)|^2
\]
and then squares/averages that scalar quantity.  Different boundaries can therefore interact at the next TT* level.

So a boundary-retained estimate is useful only if the subsequent boundary synthesis norm is also controlled.  Declaring the boundary slices orthogonal all the way to the scalar output would be another projection-order error.

---

## 6. Native \(\tau\) does not repair this by itself

The separate checkpoint
\[
\texttt{c02-heavy-strip-native-shift-matching-removes-sqrt-threshold.md}
\]
correctly proves that the original q-native pair coordinate
\[
\tau=C(R_{r'})-C(R_r)
\]
is a matching for fixed \(\tau\), and that the genuine native additive frequency \(\gamma\) resolves it.

That theorem acts on the original native pair transform.

The moving boundary in Sections 2--5 belongs to the later B04/B09 two-port amplification.  A legal theorem carrying the same native \(\gamma\) through that amplification is still required before \(\tau\) can be used as a free direct-sum coordinate here.

Native product and B09 quotient phase must not be identified.

---

## 7. Correct successor: boundary-retained edge-\(L^2\), not another local fibre

The branch already contains the machinery designed for this exact copy problem:

- \`c02-covariance-edge-l2-tightening.md\`;
- \`c02-edge-l2-center-synthesis-delocalization.md\`;
- \`c02-edge-l2-controls-full-two-port-carrier.md\`;
- main's boundary-retained relative-label Young theorem.

The next task is therefore:

1. insert the canonical complete root-private CRT strip into those **boundary-retained** estimates;
2. compute the actual edge-\(L^2\) statistic for the strip with its genuine reciprocal-row weights;
3. prove either a power-small edge concentration parameter, or an inverse showing that failure forces a physical rich carrier / repeated-root / exact-score structure already paid elsewhere.

Do not try to recover the lost factor by another fixed-boundary Bézout theorem.  The local geometry is already sharp; the obstruction is moving-boundary synthesis.

---

## 8. Verdict

**Still correct:**
- the complete CRT strip has the center-pair Cartesian outer factorization;
- the two-port relative word label factors portwise;
- each fixed-boundary relative-label fibre is subpower.

**Retracted:**
- the global one-port fibre bound \(M^{o(1)}\) after forgetting boundary;
- the resulting \(K^{-1}\) center-pair collision saving;
- any claim that native \(\tau\)-matching is already the only remaining synthesis.

**New exact P0 inside C02:**
\[
\boxed{
\text{moving-boundary synthesis}
\quad\text{measured by the existing edge-}L^2\text{ / boundary-retained operator}.
}
\]

No global STATUS/HANDOFF edit is made.
