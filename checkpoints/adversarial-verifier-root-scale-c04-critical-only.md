# Adversarial verifier v3 — global root-scale C04 signed amplification is at most critical, never fixed-power active

**Audited interfaces:**

- \`c04-signed-character-preserving-lower-amplification.md\`;
- \`c04-two-port-scalar-weight-typing.md\`;
- root-scale row cap \`fd670eb489ca385ddebdcce6cd0e375597ca0c0e\`;
- adversarial strip-local no-go \`ed22fc95...\`.

**Status:** strengthens the strip-local normalization no-go.

Aggregating many synchronized strips before the C04 first Cauchy can remove the elementary
\[
K\le n/4
\]
single-strip obstruction, but it cannot produce a **fixed-power** activation at a root-scale prime.

The reason is global and independent of strip decomposition:

\[
\boxed{
S_+=D_t
}
\]
for the true C04 scalar typing, while
\[
\boxed{
D_t\le M^{o(1)}p^2.
}
\]

At
\[
p=n^{1+o(1)},
\]
the activation threshold and the universal row cap are both at the same
\[
n^{2+o(1)}
\]
critical scale.

Thus C04 checkpoint 35 can at best detect a near-saturated root-scale row-normalized carrier; it cannot be the source of a polynomial signed lower for an arbitrary fixed-\(\delta\) counterexample.

---

## 1. Exact C04 activation threshold

Checkpoint 35 defines
\[
\Gamma
=
\frac{
\mathbb E_\chi|\mathcal S_\chi|^2
}{
D_0n^2
}
-
K_0S_+,
\tag{1}
\]
where
\[
D_0,K_0=M^{o(1)}
\]
are genuine positive fibre constants.

The signed common-boundary lower only starts when
\[
\Gamma>0.
\]

Since every physical character multiplier has modulus one,
\[
|\mathcal S_\chi|\le S_+.
\]

Therefore
\[
\mathbb E_\chi|\mathcal S_\chi|^2
\le S_+^2,
\]
and
\[
\boxed{
\Gamma
\le
S_+
\left(
\frac{S_+}{D_0n^2}
-
K_0
\right).
}
\tag{2}
\]

So activation requires
\[
\boxed{
S_+>D_0K_0n^2.
}
\tag{3}
\]

This is true for one strip, many strips, or the entire fixed-\((p,t)\) source.

---

## 2. Scalar typing identifies \(S_+\) with \(D_t\)

Checkpoint 36 states explicitly that, in unnormalized reciprocal-row units,

\[
A_t
=
\sum_qm_q,
\qquad
m_q=N_{g(q)}^{-1},
\]
and the endpoint-disjoint atom mass is
\[
D_t
=
\sum_{(q,s)\in E}
m_qm_s.
\]

The positive mass \(S_+\) of checkpoint 35 is exactly this quantity, up to the fixed finite role convention:

\[
\boxed{
S_+\asymp D_t.
}
\tag{4}
\]

No strip decomposition changes (4).

---

## 3. Universal root-scale row cap

The spectral row-cap theorem proves
\[
A_t\le M^{o(1)}p
\]
and
\[
D_t\le A_t^2.
\]

Hence
\[
\boxed{
D_t\le M^{o(1)}p^2.
}
\tag{5}
\]

At the bank-first root scale
\[
p=n^{1+o(1)},
\]
this becomes
\[
\boxed{
D_t\le n^{2+o(1)}.
}
\tag{6}
\]

Thus (3) and (6) can overlap only in a critical saturation window.

---

## 4. No fixed-power activation

Fix any
\[
\varepsilon>0.
\]

If C04 activation were to have fixed-power room, one would need
\[
S_+\ge n^{2+\varepsilon}
\]
after absorbing the subpower fibre constants.

But (4)--(6) give
\[
S_+\le n^{2+o(1)}.
\]

Therefore
\[
\boxed{
\text{C04 checkpoint 35 cannot be activated with }n^\varepsilon
\text{ margin at root scale.}
}
\tag{7}
\]

Equivalently, any sequence with
\[
\Gamma>0
\]
must satisfy
\[
\boxed{
D_t=n^{2+o(1)},
\qquad
A_t=n^{1+o(1)},
}
\tag{8}
\]
and must also nearly saturate the phase inequality
\[
\mathbb E_\chi|\mathcal S_\chi|^2\le D_t^2.
\]

So activation itself is already an extremal inverse condition.

---

## 5. Why cross-strip aggregation is not a fixed-power successor

The strip-local verifier theorem correctly says that one strip has
\[
S_{\alpha}<n^2/16
\]
and hence cannot activate C04.

One might try to combine many strips and hope that
\[
\sum_\alpha S_\alpha
\]
crosses \(n^2\).

That can happen only at the critical global scale already bounded by (6).

It does not create a new polynomial source:
\[
\boxed{
\sum_\alpha S_\alpha
\lesssim
n^{2+o(1)}
}
\tag{9}
\]
once duplicate physical atoms are counted in the original fixed-level normalization.

So the global successor cannot be

> aggregate enough strips until the C04 signed lower becomes power-large.

There is no power room.

---

## 6. Correct interpretation of a surviving critical activation

If \(\Gamma>0\) nevertheless survives on a subsequence, then (8) plus (2) force simultaneous near-saturation of:

1. the row-count cap
   \[
   A_t\lesssim p;
   \]
2. the covariance inequality
   \[
   D_t\le A_t^2;
   \]
3. the phase triangle inequality
   \[
   |\mathcal S_\chi|\le D_t
   \]
   on a substantial character set;
4. the C02 same-code subtraction threshold.

This is a rigid **near-extremizer branch**, not a generic signed lower branch.

It should be routed to a stability/inverse theorem.

This matches the newest spectral frontier, where near-saturation produces synchronized near-rank-one port operators.

---

## 7. Relation to the historical C08 hard inverse

The historical first-prime scale
\[
p\asymp n^2
\]
allowed
\[
D_t\ge n^{2+2\delta-o(1)}.
\]

At root scale this is forbidden by (6).

Therefore one cannot repair C04 activation by importing the old hard-\(D_t\) lower into the new bank-first prime scale.

This is the same scale mismatch already isolated by the spectral branch, now applied directly to the C04 activation threshold.

---

## 8. Verifier verdict

**PROVED**

\[
\boxed{
\text{root-scale C04 signed amplification has no fixed-power activation regime.}
}
\]

**DO NOT USE AS P0**

“Aggregate many heavy strips before C04 first Cauchy” is not by itself a polynomial closure mechanism.

**LEGAL SUCCESSOR**

If the critical activation window
\[
D_t=n^{2+o(1)}
\]
is occupied, exploit its simultaneous row/phase/center near-extremality as an arithmetic/spectral inverse.

Otherwise C04 checkpoint 35 is inactive.

The unrestricted scalar eighth remains OPEN.
