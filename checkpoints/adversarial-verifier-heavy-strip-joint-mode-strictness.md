# Adversarial verifier v3 — heavy-strip complete-projector mode selection survives, but remains on the critical strictness line

**Audited head:** \`research/global-secant-code-pricing\` through \`c6f5fe76...\`.

**Status:** the new heavy-strip positive-to-joint-mode theorem is type-correct and fixes the character-quantifier problem. It does **not** yet yield a power saving from the currently available generic secant operator upper or bounded-target TT* theorem.

The correct frontier is:

\[
\boxed{
\text{same-atom joint mode selection = CLOSED;}
\qquad
\text{nonseparable operator strictness = OPEN.}
}
\]

---

## 1. What the new theorem legitimately adds

On one canonical globally root-private q-native heavy strip, let the retained ordered pair atoms have genuine nonnegative coefficients
\[
a_e\ge0,
\qquad
Q_2=\sum_ea_e^2.
\]

The pre-existing C01 theorem gives a genuine native joint Fourier family
\[
(\gamma,\xi,\chi)
\]
with
\[
\chi\ne1
\]
and normalized nonprincipal energy
\[
\mathcal V_{\rm np}
\ge
Q_2\left(1-\frac K{q-1}\right).
\]

Root privacy gives
\[
4K\le n,
\qquad
q\ge n,
\]
so
\[
\boxed{
\mathcal V_{\rm np}
\ge
(3/4-o(1))Q_2.
}
\tag{1}
\]

This lower exists **before** any rational-Haar refinement.

Now refine every unchanged physical pair atom by the complete exact projector tuple
\[
Z_e=
(N_{\lambda_0}(e),\ldots,N_{\lambda_k}(e)).
\]

Independent rational Haar orthogonality only splits the positive native cells into finer exact cells. Since all cell masses are nonnegative,

\[
\sum_{\tau,H,c,Z}A_{\tau,H,c,Z}^2
\ge Q_2.
\]

The principal native-character piece can only decrease after splitting by \(Z\).

Therefore the refined joint nonprincipal energy still obeys

\[
\boxed{
\mathbb E_{\boldsymbol\eta}F(\boldsymbol\eta)
\ge
(3/4-o(1))Q_2.
}
\tag{2}
\]

This is a lawful positive-to-signed refinement. It does not infer a nontrivial secant mode from a row-principal zero mode.

---

## 2. The same Haar tuple can satisfy the projector upper

The complete-projector moment theorem gives
\[
\mathbb E_{\boldsymbol\eta}
\|K_{\boldsymbol\eta}\|_{S_{2k}}^{2k}
\le
L_kB^{k+1}\beta^{k-1},
\]
where
\[
B=\sum_Eb_E,
\qquad
\beta=\max_Eb_E,
\qquad
R=B/\beta.
\]

The heavy-strip theorem also proves the pointwise cap
\[
0\le F(\boldsymbol\eta)\le KQ_2.
\]

Choose \(k\) so that
\[
2k\varepsilon>5.
\]

Markov then makes the bad-operator Haar set have probability
\[
\ll R^{1-2k\varepsilon}.
\]

Because
\[
R\ge K/L,
\]
the total \(F\)-mass of the bad set is \(o(Q_2)\).

Hence one common Haar tuple \(\boldsymbol\eta_*\) satisfies simultaneously
\[
\boxed{
F(\boldsymbol\eta_*)\gg Q_2
}
\tag{3}
\]
and
\[
\boxed{
\|K_{\boldsymbol\eta_*}\|
\le
L_\varepsilon
\sqrt{B\beta}\,R^\varepsilon.
}
\tag{4}
\]

The quantifier issue is therefore genuinely solved.

---

## 3. This bypasses the generic row-centered Haar no-go

The adversarial four-route branch proves that merely taking

- a row-centered vector;
- a broad projector code;
- Haar orthogonality

only forces the diagonal code-collision floor.

That no-go is not contradicted.

The heavy-strip theorem uses extra physical input:

\[
\boxed{
\text{existing q-native nonprincipal pair variance}
}
\]

before inserting the projector Haar.

Thus (3) is stronger in **typing** than the generic row-centered argument.

---

## 4. But the generic complete-projector operator upper is still one square-root too weak

Take the comparable \(K\)-leaf model
\[
b_E\asymp B/K.
\]

For the natural factorized pair coefficient
\[
a_{EF}\asymp b_Eb_F,
\]
one has
\[
Q_2
\asymp
K^2(B/K)^4
=
\frac{B^4}{K^2}.
\]

So the joint mode selected by (3) has amplitude only
\[
\boxed{
|S_*|
\gtrsim
Q_2^{1/2}
\asymp
\frac{B^2}{K}.
}
\tag{5}
\]

By contrast, testing the near-square-root operator upper (4) on the natural vector of norm squared \(B\) permits
\[
|S_*|
\lesssim
B\,\sqrt{B\beta}\,K^\varepsilon
\asymp
\boxed{
\frac{B^2}{\sqrt K}K^\varepsilon.
}
\tag{6}
\]

Therefore the generic projector upper and the new lower remain compatible by
\[
\boxed{
K^{1/2-o(1)}.
}
\tag{7}
\]

At a top \(K\asymp n^2\) roster scale this is the familiar factor \(n\).

So simultaneous character selection is not itself the final contradiction.

---

## 5. The 84-target relative-frame theorem also reaches only the critical line by itself

The pre-existing C01 audit already proves:

- the joint native Parseval lower is at physical pair scale \(\asymp m^2\);
- a bounded relative-H/native-character closing fibre gives TT* complexity \(\ll M^{o(1)}m^2\).

Thus a constant target fibre fixes projection order but gives no fixed-power strictness.

Adding the complete-projector Haar as a bounded/static decoration does not change that counting fact.

Hence
\[
\boxed{
\text{joint lower + bounded target codegree}
}
\]
is a critical-line equality, not a power-saving theorem.

---

## 6. What the new theorem actually closes

It closes four former objections:

1. **same atoms:** native and projector labels are attached to the same ordered physical pair;
2. **same weights:** no replacement of reciprocal-row weights is needed at the label-refinement stage;
3. **same character choice:** lower and upper can use one common Haar tuple;
4. **projection order:** native nonprincipal variance is established before exact projector refinement.

These are substantial and should remain in main.

---

## 7. What strictness must now use

A power saving must visibly exploit something beyond local pair-code orthogonality.

The remaining viable mechanisms are:

### A. Whole-strip carrier/stability

If synchronized two-port leaves lie on one bounded-degree exact carrier above the occupancy threshold, use the existing cross-prime rich-carrier payment.

### B. Strong original-weight concentration

Show the actual pair \(\ell^2\) mass \(Q_2\) is power larger than the diffuse comparable-weight model permits.

### C. Nonseparable joint spectral strictness

Prove the true
\[
e_q(\gamma\tau+\xi H)\chi(c)\eta(Z)
\]
kernel has norm strictly below the generic Schur/Sidon envelope on curve-poor heavy strips.

### D. Super-square-root strip

Route
\[
K\gg q^{1/2}
\]
to a positive stability/inverse theorem.

No further fixed target fibre or extra independent Haar character can create the missing power.

---

## 8. Verifier verdict

**SURVIVES**

\[
\boxed{
\text{positive heavy strip}
\to
\text{one common native-nonprincipal + projector-Haar mode}.
}
\]

The simultaneous high-moment Haar selection is correct.

**DO NOT OVERCLAIM**

The theorem does not yet imply scalar closure because
\[
\boxed{
\text{lower amplitude}\sim B^2/K
\quad\text{vs.}\quad
\text{generic operator allowance}\sim B^2/\sqrt K.
}
\]

**LIVE P0**

Prove strictness/stability on the already-selected joint mode.

The unrestricted scalar eighth remains OPEN.
