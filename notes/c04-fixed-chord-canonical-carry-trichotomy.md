# C04 checkpoint 05 — canonical phase / first-lift / carry trichotomy on the A05 fixed-chord star

**Status.** PROVED structural successor for the sharp-linear multi-carry branch. No scalar-eighth closure is claimed.

Input:
- A05 \`a05-cross-row-fixed-chord-multicarry-fan.md\`: in the sharp-linear branch, one fixed physical chord belongs to
  \[
  L\ge n^{\delta/2-o(1)}
  \]
  endpoint-disjoint witness records with \(L\) distinct exact carries.
- C04 checkpoint 04: canonical directions \((1,a)\), \((1,a-p)\).

## 1. Fixed central chord

Fix
\[
c_*=(x_*,y_*),
\qquad
j=x_*-y_*\ne0,
\qquad
q=P[x_*,y_*].
\]
For every partner chord
\[
c_i=(z_i,w_i)
\]
write
\[
j_i'=z_i-w_i,\qquad
q_i'=P[z_i,w_i],
\]
and
\[
t_i=jq-j_i'q_i'.
\]
All records
\[
r_i=(c_*,c_i)
\]
lie at one first prime \(p\), satisfy
\[
p\mid t_i,\qquad p\nmid j_i',
\]
and the \(t_i\)'s are pairwise distinct.

Let
\[
a_i\in\{1,\ldots,p-1\}
\]
be the canonical residue
\[
j\equiv a_i j_i'\pmod p.
\]
The first canonical full label is
\[
\lambda_i=(1,a_i,U_i,V_i),
\]
where
\[
U_i=\frac{j-a_i j_i'}p,
\qquad
V_i=\frac{q_i'-a_iq}p.
\tag{1}
\]

## 2. Exact carry formula on one canonical line

The two lift equations are
\[
j=a_i j_i'+pU_i,
\qquad
q_i'=a_iq+pV_i.
\]
Substitute them into the exact carry:
\[
\begin{aligned}
t_i
&=(a_i j_i'+pU_i)q
-j_i'(a_iq+pV_i)\\
&=
p(U_iq-j_i'V_i).
\end{aligned}
\]
Hence
\[
\boxed{
T_i:=\frac{t_i}{p}
=
U_iq-j_i'V_i.
}
\tag{2}
\]

Also
\[
\boxed{
j_i'=\frac{j-pU_i}{a_i}.
}
\tag{3}
\]
For a physically attained label the right side is automatically an integer.

Therefore, once the central chord and \((a,U)\) are fixed, \(j'\) is fixed and
\[
\boxed{
T=Uq-j'V
}
\tag{4}
\]
is an affine injective function of \(V\), because \(j'\ne0\).

Thus on one fixed canonical exact line \((a,U)\):
\[
\boxed{
\#\{\text{second lifts }V\}
=
\#\{\text{exact carries }t\}.
}
\tag{5}
\]

This is an exact integer statement, not a congruence.

## 3. Fixed central chord + one full label has fibre at most two

For fixed
\[
(a,U,V),
\]
equations (1)--(3) determine
\[
j',\qquad q'=a q+pV.
\]
A cubic chord with fixed \((j',q')\) has at most two ordered physical endpoint lifts. Since the central chord is already fixed,
\[
\boxed{
\#\{c_i:(a_i,U_i,V_i)=(a,U,V)\}\le2.
}
\tag{6}
\]

In the A05 star the carries are distinct, so in fact two partners with the same triple cannot both occur:
by (2) the triple fixes \(t\). Therefore the selected star realizes
\[
\boxed{
L\text{ distinct triples }(a_i,U_i,V_i).
}
\tag{7}
\]

## 4. A scale-free trichotomy

Let
\[
K=\#\{(a_i,U_i):1\le i\le L\}.
\]
For any \(0<\theta<1\), either

1. \(K\ge L^\theta\); or
2. some fixed pair \((a,U)\) occurs for at least \(L^{1-\theta}\) indices.

In case 1, if \(D\) is the number of distinct \(a\)'s and \(U_\#\) the number of distinct first lifts,
\[
DU_\#\ge K.
\]
The Jacobi/cofactor phase
\[
\phi=a-a^{-1}\pmod p
\]
is at most two-to-one in \(a\), so its support \(D_{\rm phase}\) satisfies
\[
D_{\rm phase}\ge D/2.
\]
Hence
\[
\max(D_{\rm phase},U_\#)
\gg K^{1/2}.
\tag{8}
\]

In case 2, equation (5) gives at least
\[
L^{1-\theta}
\]
distinct second lifts \(V\) and exact carries on one fixed canonical line.

Choose the balanced value
\[
\theta=\frac23.
\]
Then every fixed-chord \(L\)-carry star obeys the canonical trichotomy
\[
\boxed{
\max\left(
D_{\rm phase},
U_\#,
\max_{a,U}\#\{V:(a,U,V)\text{ attained}\}
\right)
\ge
L^{1/3-o(1)}.
}
\tag{9}
\]

For the A05 star
\[
L\ge n^{\delta/2-o(1)},
\]
this gives at least one branch of size
\[
\boxed{
n^{\delta/6-o(1)}.
}
\tag{10}
\]

## 5. Interpretation of the three branches

### Phase-rich

There are \(n^{\delta/6-o(1)}\) distinct exact cofactor phases
\[
a-a^{-1}.
\]
This is the natural input for A01's cofactor-chirp / conditional-edge operator. One must keep the physical row weights; complete-field chirp orthogonality cannot be applied to arbitrary \(A\)-coefficients after separation is lost.

### First-lift-rich

There are \(n^{\delta/6-o(1)}\) distinct integer first lifts \(U\). The \(U\)-coordinate must be retained as an integer Fourier/orthogonal variable rather than collapsed at zero frequency.

### One-line second-lift / carry-rich

There is one fixed
\[
(a,U,j')
\]
and at least
\[
n^{\delta/6-o(1)}
\]
distinct \(V\)'s. By (4), this is exactly the same number of distinct exact carries
\[
T=Uq-j'V.
\]

This branch explains why another physical-fibre theorem cannot finish the sharp-linear case: A08.17 already permits linear mass on one exact first line while the second lift varies. The new A05 input is not mere \(V\)-spread; it is that **every one of these carries is simultaneously re-realized by an endpoint-disjoint record in another genuine row**.

## 6. Synchronized other-row identity

Retain the A05 other-row witness \(s_i\) for the same carry \(t_i\). Give it its own canonical first label
\[
(\widetilde a_i,\widetilde U_i,\widetilde V_i)
\]
in a fixed physical orientation, with corresponding
\[
\widetilde j_i',\qquad
\widetilde q_i.
\]
Its exact carry identity is
\[
T_i
=
\widetilde U_i\widetilde q_i
-
\widetilde j_i'\widetilde V_i.
\tag{11}
\]
Combining with (2),
\[
\boxed{
U_iq-j_i'V_i
=
\widetilde U_i\widetilde q_i
-
\widetilde j_i'\widetilde V_i.
}
\tag{12}
\]

On the one-line branch where \((a_i,U_i,j_i')=(a,U,j')\) is fixed,
\[
\boxed{
j'V_i
+
\widetilde U_i\widetilde q_i
-
\widetilde j_i'\widetilde V_i
=
Uq.
}
\tag{13}
\]

Equation (13) is the exact next arithmetic object: a common fixed central chord turns the many-carry family into a synchronized affine relation between the second lift on the central line and the canonical lifts of the other-row witnesses.

## 7. What this rules out and what remains

**Ruled out as a proof strategy:** hoping that a supercritical sharp-linear branch must have many arbitrary primitive directions. It may instead keep one canonical line and move only in \(V\)/carry.

**New forced structure:** every A05 multi-carry star has a power-sized phase-rich, first-lift-rich, or fixed-line second-lift-rich substructure; in the last case every \(V\) is paired with a genuine endpoint-disjoint other-row solution of (13).

**NEXT.**
- Phase-rich: test the C01 small-row coefficient vector against A01's exact conditional-edge partial-permutation and cofactor-chirp frame before absolute values.
- First-lift-rich: introduce the integer \(U\)-Fourier coordinate in the same outer-anchor Hilbert space.
- Fixed-line \(V\)-rich: combine (13) with A02's arbitrary-level 8-fibre transition code; either prove subpower multiplicity after the A02 code is fixed, or construct a true growing two-row synchronized counterfamily. Do not try another single-line fibre bound.

Regression: \`experiments/c04_fixed_chord_canonical_carry_checks.py\`.
