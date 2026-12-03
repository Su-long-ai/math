# C01 checkpoint — the genuine A03 character is exactly phase-blind after the legal row-to-cofactor vertex transfer

**Status: PROVED exact operator normal form / no-go for closing with the row-to-cofactor Bessel map alone. Scalar eighth remains OPEN.**

C05 proves a legitimate vertex analysis map
\[
q\longmapsto (P(q),\lambda_{\rm cof}(q)),
\qquad
P(q)=(\Tau(q),k(q)),
\]
which spends the original reciprocal row weight at Bessel cost
\(N_g^{-1/2}\).

The current question is what the **actual** live A03 multiplicative
character becomes in these coordinates.

There is an exact answer:

\[
\boxed{
W_\square(q_0,q_1)
=
\frac94\left[
(\Delta k)^2-(\Delta\Tau)^2
\right].
}
\tag{1}
\]

Hence, for the one genuine nonprincipal character \(\chi\),
\[
\boxed{
\chi(W_\square)
=
\chi(9/4)\,
\chi(\Delta k-\Delta\Tau)\,
\chi(\Delta k+\Delta\Tau).
}
\tag{2}
\]

The right side depends only on the two **potential points**
\[
P_0=(\Tau_0,k_0),
\qquad
P_1=(\Tau_1,k_1),
\]
and is completely independent of the cofactor phases
\[
\lambda_{\rm cof}(q_0),\lambda_{\rm cof}(q_1).
\]

Therefore the legal row-to-cofactor Bessel transfer does not by itself
create any signed cancellation in the new phase coordinate.

At fixed potential points, the native-character middle block is simply a
constant-modulus scalar times the **unsigned physical incidence matrix**
between the two cofactor-phase fibres.

This identifies the first unavoidable operator after the legal Bessel
maps:

> the remaining phase direction is a positive/incidence replication
> direction until the genuine A04/B09 role-switch factor is inserted.

So the exact role of B09 is now clear. It is not to replace
\(W_\square\) by an equivalent character argument — both first-phase and
quotient-holonomy vertex-gauge replacements have been disproved. It must
supply a genuinely additional **nonseparable edge modulation** on top of
the phase-blind native kernel.

---

## 1. Natural potential coordinates

On the fixed exact-level record space, C01's natural coordinates satisfy
\[
A=\frac32(\Tau+k),
\qquad
B=\frac32(\Tau-k).
\tag{3}
\]

For two physical record vertices \(q_0,q_1\), write
\[
\Delta\Tau=\Tau_1-\Tau_0,
\qquad
\Delta k=k_1-k_0.
\]

The native A03 centered-residue argument is
\[
W_\square
=
-(A_1-A_0)(B_1-B_0).
\tag{4}
\]

Using (3),
\[
A_1-A_0
=
\frac32(\Delta\Tau+\Delta k),
\]
and
\[
B_1-B_0
=
\frac32(\Delta\Tau-\Delta k).
\]

Hence
\[
\begin{aligned}
W_\square
&=
-\frac94
(\Delta\Tau+\Delta k)
(\Delta\Tau-\Delta k)\\
&=
\frac94
\left[
(\Delta k)^2-(\Delta\Tau)^2
\right],
\end{aligned}
\]
which proves (1).

No row, lift, B09 or endpoint assumption is used in this algebraic identity.

---

## 2. Split Paley normal form

Put
\[
u=\Tau+k,
\qquad
v=\Tau-k.
\]
Then
\[
A=\frac32u,
\qquad
B=\frac32v,
\]
and
\[
W_\square
=
-\frac94
(u_1-u_0)(v_1-v_0).
\tag{5}
\]

Therefore
\[
\boxed{
\chi(W_\square)
=
\chi(-9/4)
\chi(u_1-u_0)
\chi(v_1-v_0).
}
\tag{6}
\]

On the complete potential plane this is the tensor product of two ordinary
one-dimensional Paley convolution kernels.

For nonprincipal \(\chi\), each one-dimensional complete convolution has
operator norm \(\sqrt p\), so the complete potential-plane kernel has
\[
\boxed{
\|K_\chi^{\rm pot}\|_{2\to2}=p.
}
\tag{7}
\]

Physical support compressions may of course have smaller norm.  The point
here is the exact variable on which the character acts.

---

## 3. Cofactor phase is invisible to the native character

C05's legitimate vertex analysis state is
\[
(P,\lambda_{\rm cof}).
\]

Let
\[
\Lambda(P)
=
\{\lambda_{\rm cof}(q):P(q)=P\}
\]
with all remaining physical decorations retained as extra Hilbert
coordinates.

For a physical edge between
\[
(P_0,\lambda_0)
\quad\text{and}\quad
(P_1,\lambda_1),
\]
equation (2) gives
\[
K_{\rm native}
\bigl((P_0,\lambda_0),(P_1,\lambda_1)\bigr)
=
\kappa_\chi(P_0,P_1)
\cdot
1_{\{\text{physical edge}\}},
\tag{8}
\]
where
\[
|\kappa_\chi(P_0,P_1)|\in\{0,1\}
\]
and does not depend on \(\lambda_0,\lambda_1\).

Thus, for fixed \(P_0,P_1\), the phase-fibre block is a unit scalar times
the **0--1 physical incidence matrix** between the two phase fibres.

There is no oscillation in \(\lambda\).

In the extremal complete-rectangle case with
\[
m=|\Lambda(P_0)|,
\qquad
n=|\Lambda(P_1)|,
\]
the phase block is gauge-equivalent to
\[
J_{m\times n}
\]
and has norm
\[
\boxed{\sqrt{mn}.}
\tag{9}
\]

For an arbitrary physical support, the phase contribution is exactly the
operator norm of its unsigned incidence graph.

---

## 4. Consequence for the C05 Bessel threshold

C05 proves that on dyadic original rows
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
the legal two-sided vertex Bessel maps contribute
\[
M^{o(1)}(GH)^{-1/2}.
\]

To close by that route, the middle operator must satisfy
\[
\|\mathcal K_{G,H}\|
\le
M^{o(1)}\sqrt{GH}.
\tag{10}
\]

The native A03 character by itself cannot supply any improvement in the
cofactor-phase fibre, because (8) is unsigned there.

Therefore a proof of (10) must use at least one of:

1. a positive incidence bound for the physical phase-fibre support strong
   enough to reach \(\sqrt{GH}\);
2. a genuinely nonseparable physical modulation inserted **after** the
   vertex transfer — precisely the role available to the crossed B09
   phase / quotient holonomy / multilevel voltage;
3. a further already-physical Hilbert coordinate whose orthogonality is
   proved before the phase fibres are scalarized.

What is not sufficient is merely knowing that many distinct cofactor phases
occur.  A phase-rich fan can still be an all-ones incidence block if no
physical modulation couples those phases.

---

## 5. Compatibility with the recent typing no-go

Main and C01 now prove:

- \(W_\square\) is not a source×target gauge of the opposite first-phase
  product;
- \(W_\square\) is not a source×target gauge of any natural
  product/conjugate of the opposite quotient holonomies.

Equation (8) explains why one should not search for another such gauge.

The native character has already diagonalized the **potential**
coordinates.  The cofactor phase is a genuinely additional vertex label,
not a hidden reparameterization of \(W_\square\).

Hence the correct middle object must retain both structures:
\[
\boxed{
\text{split-Paley native potential kernel}
\quad\times\quad
\text{physical nonseparable B09/voltage modulation}.
}
\tag{11}
\]

This is a joint-kernel problem, not a character-identification problem.

---

## 6. Exact next target

At the fixed physical \((\gamma_*,\chi_*)\) supplied by the centered
coherence inverse, expand the row Fourier family through C05's legal
analysis map
\[
\mathcal A_G:
q\mapsto(P,\lambda_{\rm cof}).
\]

The native part of the resulting middle operator is now explicitly (8).

The next discriminating calculation is therefore:

> retain the actual crossed B09/voltage factor on the same physical edges
> and determine whether the resulting modulated phase-incidence matrix has
> norm \(M^{o(1)}\sqrt{GH}\), or exhibit a physical family on which it still
> contains a power-large unsigned block.

No further fixed-label fibre theorem or vertex-gauge substitution is
required.

No global STATUS.md or HANDOFF.md edit is made.
