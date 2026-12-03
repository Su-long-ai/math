# C02 checkpoint — the native shift frequency is a diagonal gauge for strip spectral norms

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED strictness/no-go audit on the canonical CRT strip. Scalar eighth remains OPEN.

The all-strip checkpoint
\[
\texttt{c02-heavy-strip-native-shift-matching-removes-sqrt-threshold.md}
\]
uses the genuine q-native additive coordinate
\[
\tau_{jk}=C(R_k)-C(R_j)
\]
and its Fourier frequency \(\gamma\) to control the principal-character subtraction.

That use is legitimate and important.

However, once one asks for the **strict spectral norm** required by the current main frontier, the same \(\gamma\)-factor is completely inert:

\[
\boxed{
e_q(\gamma\tau_{jk})
=
e_q(-\gamma C_j)e_q(\gamma C_k)
}
\]

is a left/right diagonal unitary gauge.

Therefore every Schatten norm of the leaf-indexed joint kernel is exactly independent of \(\gamma\).  The native shift can repair projection order and principal-mode bookkeeping, but it cannot supply the missing power saving in the TT* operator norm.

The only possible signed strictness on this strip must come from the genuinely nonseparable part
\[
\boxed{
e_q(\xi H_{jk})\chi(c_{jk}),
}
\]
or from a positive inverse/weight concentration.

No new projector is introduced.

---

## 1. Canonical strip kernel

Fix one root-private same-level q-native strip
\[
\mathcal B=\{R_j:j\in J\},
\qquad m=|J|.
\]

Write its genuine native three-code as
\[
\mathfrak c(R_j)=(C_j,A_j,B_j).
\]

On the canonical CRT strip,
\[
C_j=j
\]
up to the fixed affine/orientation convention, and in particular the \(C_j\)'s are distinct.

For a live ordered pair \(j\ne k\), the native labels are
\[
\tau_{jk}=C_k-C_j,
\]
\[
c_{jk}=-(A_k-A_j)(B_k-B_j)\ne0,
\]
together with the genuine relative graph-voltage coordinate
\[
H_{jk}\in\mathbf F_q.
\]

Let \(a_{jk}\) be **any** complex pair coefficient independent of \(\gamma\).  It may contain the original scalar/row weight, support masks, exact-lift decorations already collapsed to scalars, or a deterministic orientation sign.

For
\[
\gamma,\xi\in\mathbf F_q,
\qquad
\chi\in\widehat{\mathbf F_q^\times},
\]
define the leaf-indexed matrix
\[
K_{\gamma,\xi,\chi}(j,k)
=
a_{jk}\,
e_q(\gamma\tau_{jk}+\xi H_{jk})
\chi(c_{jk}),
\tag{1}
\]
with zero on deleted/diagonal pairs.

---

## 2. Exact diagonal conjugacy

Define the diagonal unitary
\[
D_\gamma(j,j)=e_q(\gamma C_j).
\tag{2}
\]

Then
\[
e_q(\gamma\tau_{jk})
=
\overline{D_\gamma(j,j)}D_\gamma(k,k).
\tag{3}
\]

Hence, entry by entry,
\[
\boxed{
K_{\gamma,\xi,\chi}
=
D_\gamma^*
K_{0,\xi,\chi}
D_\gamma.
}
\tag{4}
\]

This identity does not use equal weights, positivity, completeness of the live pair graph, or any genericity of \(H,c\).

It only uses the exact difference form of \(\tau\).

---

## 3. Every Schatten norm is independent of gamma

Unitary conjugation preserves singular values.  Therefore for every
\[
1\le r\le\infty
\]
one has
\[
\boxed{
\|K_{\gamma,\xi,\chi}\|_{S_r}
=
\|K_{0,\xi,\chi}\|_{S_r}.
}
\tag{5}
\]

In particular,
\[
\boxed{
\|K_{\gamma,\xi,\chi}\|_{2\to2}
=
\|K_{0,\xi,\chi}\|_{2\to2},
}
\tag{6}
\]
and
\[
\boxed{
\operatorname{tr}
\bigl((K_{\gamma,\xi,\chi}K_{\gamma,\xi,\chi}^*)^2\bigr)
=
\operatorname{tr}
\bigl((K_{0,\xi,\chi}K_{0,\xi,\chi}^*)^2\bigr).
}
\tag{7}
\]

Thus averaging any such spectral quantity over \(\gamma\) is tautological:
\[
\frac1q\sum_\gamma
\|K_{\gamma,\xi,\chi}\|_{S_r}^s
=
\|K_{0,\xi,\chi}\|_{S_r}^s.
\tag{8}
\]

There is no hidden \(q^{-1}\) gain available from the native additive frequency at the operator stage.

---

## 4. Why this does not weaken the all-strip Parseval lower

The preceding theorem \(\texttt{e287b9e7}\) uses \(\gamma\) in a different place.

There the scalar pair sum
\[
S_{\gamma,\xi,\chi}
=
\sum_{j,k}
a_{jk}
e_q(\gamma\tau_{jk}+\xi H_{jk})\chi(c_{jk})
\tag{9}
\]
is Fourier-resolved **before** the pair atoms are recombined into an operator norm.

The \(\gamma\)-average separates the additive cells \(\tau\), and the matching property
\[
\tau_{jk}=\tau
\]
gives the improved principal marginal
\[
\sum_{\tau,H}M_{\tau,H}^2\le mQ.
\]

That is a valid cell-energy statement.

Equation (4) says only that after the same pair data are arranged as a matrix on the leaf index, the \(\gamma\)-phase is a coboundary gauge and cannot make that matrix spectrally smaller.

So the two facts are perfectly compatible:

\[
\boxed{
\gamma\text{ helps the scalar projection order, but not spectral strictness.}
}
\tag{10}
\]

---

## 5. Exact surviving signed kernel

Remove the gauge.  Up to the harmless global factor \(\chi(-1)\),
\[
\chi(c_{jk})
=
\chi(A_k-A_j)\chi(B_k-B_j).
\tag{11}
\]

Therefore the strictness problem is exactly the weighted compression of
\[
\boxed{
L_{\xi,\chi}(j,k)
=
a_{jk}
e_q(\xi H_{jk})
\chi(A_k-A_j)\chi(B_k-B_j).
}
\tag{12}
\]

Neither multiplicative factor in (12) is a vertex gauge in general.

The fixed-port relative-Sidon theorem shows that one physical port curve alone need not make (12) spectrally strict.  Any power saving must use synchronization between the two potential coordinates and the physical relative voltage \(H\), or else force an already-payable carrier.

---

## 6. Consequence for the current main frontier

Main currently lists a possible successor:

> strict spectral norm for the nonseparable synchronized multi-port kernel.

Equation (4) sharpens that target.

A proof cannot obtain strictness from:

- the native additive shift \(\tau\) itself;
- averaging the same operator over \(\gamma\);
- another bounded target fibre after \(\gamma\) is fixed.

The only genuine signed variables left for spectral strictness are
\[
\chi(c_{jk})
\quad\text{and}\quad
e_q(\xi H_{jk}),
\]
with their actual physical synchronization.

Thus the next falsifiable target is:

\[
\boxed{
\|L_{\xi,\chi}\|_{2\to2}
\le
m^{1-\eta}
}
\tag{13}
\]
on a power-dominant part of every unpaid canonical strip, for some fixed \(\eta>0\),

**or** prove that failure of (13) forces a bounded-degree exact carrier / scalar-weight concentration already routed to the positive ledgers.

No claim is made that (13) already holds.

---

## 7. Verdict

**PROVED:** the native additive frequency \(\gamma\) is an exact diagonal gauge for every leaf-indexed TT*/Schatten spectral quantity.

**STILL PROVED:** \(\gamma\) is useful in the earlier scalar Parseval identity and removes the principal-character square-root threshold.

**RULED OUT:** using \(\gamma\) itself as the missing strict spectral saving.

**NEXT:** attack the genuinely nonseparable \((c,H)\) kernel (12), or classify its near-extremizers into a paid physical carrier.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
