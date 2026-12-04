# Adversarial verifier v3 — full-character rooted \(S_4\) does control fixed-character slices, but not the two-port port matrices

**Audited owner:** \`research/incidence-closure-no-prime-menu\`, commit
\`b480d15ee8e5efa55b13c595204b129f80fe5cc5\`.

**Status:** one Hilbert-space guardrail in the owner note is too strong. The full-character rooted Bessel \(S_4\) bound **does** imply an \(\ell^4\)-summed bound over its fixed-character output slices. However those slices are not the genuine two-port boundary matrices \(X_\chi,Y_\chi\). So the correction improves the rooted character quantifier but does not yet solve diagonal shared-character two-port placement.

---

## 1. General orthogonal-output lemma

Let
\[
T:\mathcal H_{\rm in}\to\bigoplus_{\chi}\mathcal H_\chi
\]
be any Schatten-\(4\) operator and let
\[
P_\chi
\]
be the orthogonal projection onto the \(\chi\)-output block.

Put
\[
T_\chi=P_\chi T.
\]

Then
\[
T^*T
=
\sum_\chi T_\chi^*T_\chi.
\]

Write
\[
A_\chi=T_\chi^*T_\chi\succeq0.
\]

Therefore
\[
\begin{aligned}
\|T\|_{S_4}^4
&=
\operatorname{tr}\left(\sum_\chi A_\chi\right)^2\\
&=
\sum_\chi\operatorname{tr}(A_\chi^2)
+
\sum_{\chi\ne\psi}\operatorname{tr}(A_\chi A_\psi).
\end{aligned}
\]

For positive semidefinite \(A_\chi,A_\psi\),
\[
\operatorname{tr}(A_\chi A_\psi)
=
\operatorname{tr}\!\left(
A_\chi^{1/2}A_\psi A_\chi^{1/2}
\right)\ge0.
\]

Hence
\[
\boxed{
\sum_\chi\|T_\chi\|_{S_4}^4
\le
\|T\|_{S_4}^4.
}
\tag{1}
\]

The fixed-character fourth powers do not form a direct-sum **identity**, but they do satisfy the one-sided inequality (1).

---

## 2. Apply to the rooted A03 Mellin analysis operator

The owner theorem defines
\[
\mathsf A D_a:
\ell^2(\mathcal E)\to\ell^2_{j,w}
\]
and the normalized Mellin unitary
\[
\mathcal U_{\rm Mell}:
\ell^2_{j,w}\to\ell^2_{j,\chi}.
\]

Put
\[
T
=
\mathcal U_{\rm Mell}\mathsf A D_a.
\]

The pinned-distance theorem gives
\[
\boxed{
\|T\|_{S_4}^4
=
\|\mathsf A D_a\|_{S_4}^4
\ll
a_{\rm typ}^4K^{7/3+o(1)}.
}
\tag{2}
\]

Let
\[
T_\chi=P_\chi T.
\]

Then (1) gives the lawful fixed-character aggregate
\[
\boxed{
\sum_\chi
\|T_\chi\|_{S_4}^4
\ll
a_{\rm typ}^4K^{7/3+o(1)}.
}
\tag{3}
\]

So one may legitimately select individual physical Mellin characters from the rooted analysis family without losing the \(K^{-2/3}\) fourth-power gain merely because the input columns are shared.

This corrects the sentence in the owner note saying that the full-character \(S_4\) “does not assert” any such fixed-character sum bound.

---

## 3. Why this does not yet give the two-port \(X_\chi\) bound

The genuine port matrix has the form
\[
X_\chi(a,r)
=
\sum_{s:\,a(r,s)=a}
\alpha_{r,s}\chi(W_{r,s})
\times
(\text{other unit phases / code signs}),
\tag{4}
\]
up to the exact port convention.

On the root-private strip the boundary map
\[
(r,s)\mapsto(a(r,s),r)
\]
is a partial matching in \(s\), so no edge is duplicated.

Nevertheless \(X_\chi\) is not \(T_\chi\).

The rooted analysis operator \(T_\chi\) has **edge columns**:
\[
(r,s)\in\mathcal E
\]
remain independent input basis vectors before they are grouped by the rooted label.

The port matrix \(X_\chi\) instead has **center columns** \(r\). It performs the center-to-edge replication
\[
e_r
\longmapsto
\sum_s e_{(r,s)}
\tag{5}
\]
before the boundary synthesis.

This replication is precisely the center coherence whose worst norm is \(\sqrt K\).

Equivalently, the \(S_4\) expansion of (4) contains cross-center rectangles
\[
(r,r';s,s'),
\]
whereas the pinned rooted collision energy controls
\[
W_{r,s}=W_{r,s'}
\]
for one fixed root \(r\).

Those are different multilinear incidences.

---

## 4. Concrete distinction of the fourth moments

The rooted analysis fourth power is
\[
\|\mathsf A D_a\|_{S_4}^4
=
\sum_{r,w}
\left(
\sum_{s:W_{r,s}=w}
a_{r,s}^2
\right)^2.
\tag{6}
\]

By contrast, after Mellin character averaging, a genuine matrix \(X_\chi\) has a fourth-trace condition of the form
\[
W_{r,s}W_{r',s'}
=
W_{r,s'}W_{r',s}
\tag{7}
\]
(up to orientation/gauge conventions) together with the actual boundary support.

Equation (6) is a rooted equality collision.

Equation (7) is a four-corner multiplicative rectangle relation.

The pinned theorem does not imply a bound for (7) at the same exponent.

Thus one must not replace
\[
X_\chi
\]
by the rooted slice
\[
T_\chi
\]
inside the two-port factorization.

---

## 5. What the correction does buy

Equation (3) removes one artificial character-quantifier concern.

A future argument may work with the actual fixed-\(\chi\) rooted A03 analysis operators and retain the pinned gain on average:
\[
\sum_\chi\|T_\chi\|_{S_4}^4
\ll
K^{7/3+o(1)}
\]
at unit scale.

In particular, if an independent physical theorem embeds the two-port port matrix as a norm-one compression/intertwiner of \(T_\chi\) **without center replication**, then the gain transfers immediately.

But no such intertwiner is currently proved.

---

## 6. Exact live bridge

The remaining question is no longer

> can one select a fixed character from the full Mellin Hilbert space?

That is answered by (3).

It is:

\[
\boxed{
\text{can the genuine center/boundary port synthesis be intertwined with the rooted }W
\text{ analysis without paying the }\sqrt K\text{ center replication?}
}
\tag{8}
\]

Equivalent routes are:

1. prove a strict bound for the multiplicative rectangle relation (7);
2. show near-saturation of center replication forces a paid low-dimensional physical carrier;
3. find a same-source identity coupling the two centers before the \(s\)-sum is synthesized.

---

## 7. Verifier verdict

**CORRECTION**

The full-character rooted \(S_4\) theorem does imply
\[
\sum_\chi\|T_\chi\|_{S_4}^4
\le
\|T\|_{S_4}^4.
\]

**GUARDRAIL**

The physical two-port matrices \(X_\chi,Y_\chi\) are not these coordinate slices because they have already synthesized the center-to-edge replication.

**LIVE**

Transfer the rooted \(K^{-2/3}\) gain through center synthesis, or classify the near-extremal center-replication branch.

The unrestricted scalar eighth remains OPEN.
