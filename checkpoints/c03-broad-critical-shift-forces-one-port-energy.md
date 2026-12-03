# C03 checkpoint 114 — broad critical shift-set forces polynomial one-port relative energy

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED type-correct inverse for the absolute-shift frontier. Scalar eighth remains OPEN.

C01's latest typing audit correctly warns that the CP70/73 shift
\[
a_f\in G_q=\mathbf F_q\times\mathbf F_q^\times
\]
is only an existential correlation label. For one partner \(f\), the critical set
\[
\mathcal A_{\rm crit}(e_0,f)
\]
may contain many shifts, so one cannot yet differentiate a chosen \(a_f\) or count its two coordinates as equations.

There is nevertheless an exact consequence of a broad critical shift menu which requires **no selection**.

Let
\[
L_{e_0},L_f
\]
be the left one-port label multisets on the two center-pair states, and let
\[
R_{e_0},R_f
\]
be their right analogues.

If
\[
|\mathcal A_{\rm crit}(e_0,f)|\ge K^{\sigma-o(1)}
\tag{1}
\]
and every critical shift satisfies
\[
A_{e_0,f}(a)\ge K^{1-o(1)},
\qquad
B_{e_0,f}(a)\ge K^{1-o(1)},
\tag{2}
\]
then the exact cross-correlation identity gives
\[
\boxed{
\sqrt{
E_G(L_{e_0})E_G(L_f)
}
\ge
K^{2+\sigma-o(1)}
}
\tag{3}
\]
and
\[
\boxed{
\sqrt{
E_G(R_{e_0})E_G(R_f)
}
\ge
K^{2+\sigma-o(1)}.
}
\tag{4}
\]

Consequently on each port at least one of the anchor/partner label sets has
\[
\boxed{
E_G\ge K^{2+\sigma-o(1)}.
}
\tag{5}
\]

Thus a polynomial menu of admissible absolute shifts forces a polynomial failure of Sidon-scale relative energy on actual physical one-port label sets.

This is exactly the type-correct version of C01's “broad-shift payment” branch:

\[
\boxed{
\text{broad critical shift support}
\Longrightarrow
\text{physical all-boundary anti-Sidon energy}.
}
\tag{6}
\]

C08 proves that all-boundary relative-Sidon is false in general, so (5) is **not yet a contradiction**. But it converts an existential shift-set problem into a concrete energy inverse on the synchronized exact-\(h\) carrier.

The next theorem is now sharply companion-aware:

> prove that a synchronized root-private exact-\(h\) one-port label set cannot have \(K^{2+\sigma}\) relative energy unless it lies on a paid bounded-degree characteristic-zero carrier / phase-slice structure.

---

## 1. Label measures

Work in the finite abelian group
\[
G=G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

For the left port of one center-pair state \(e\), define the nonnegative label measure
\[
\mu_e(x)
=
\#\{s:\ell_e(s)=x\}.
\tag{7}
\]

The physical point-fibre theorem gives only \(M^{o(1)}\) multiplicity, but no injectivity is needed.

Similarly define the right measure
\[
\varrho_e(x)
=
\#\{u:\rho_e(u)=x\}.
\tag{8}
\]

Their total masses are
\[
\|\mu_e\|_1,\|\varrho_e\|_1=K^{1+o(1)}
\]
on the terminal complete-book scale.

---

## 2. CP70 cross-correlation is a group convolution

For two center-pair states \(e_0,f\),
\[
A_{e_0,f}(a)
=
\#\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a\}.
\]

In measure notation,
\[
\boxed{
A_{e_0,f}
=
\mu_{e_0}*\widetilde{\mu_f},
}
\tag{9}
\]
where
\[
\widetilde\mu(x)=\mu(x^{-1}).
\]

Likewise, up to inversion of the displayed shift,
\[
\boxed{
B_{e_0,f}
=
\varrho_{e_0}*\widetilde{\varrho_f}.
}
\tag{10}
\]

Inversion is a permutation of \(G\), so it does not affect any \(\ell^2\) norm.

---

## 3. Cross-correlation energy identity

For any two nonnegative measures \(\mu,\nu\) on a finite abelian group,
\[
C=\mu*\widetilde\nu.
\]

Define their self-relative correlations
\[
R_\mu=\mu*\widetilde\mu,
\qquad
R_\nu=\nu*\widetilde\nu.
\]

Fourier/physical convolution gives the exact identity
\[
\boxed{
\|C\|_2^2
=
\langle R_\mu,R_\nu\rangle.
}
\tag{11}
\]

Equivalently, expanding directly,
\[
\sum_a
\left(
\sum_{xy^{-1}=a}\mu(x)\nu(y)
\right)^2
=
\sum_g
\left(
\sum_{xx'^{-1}=g}\mu(x)\mu(x')
\right)
\left(
\sum_{yy'^{-1}=g}\nu(y)\nu(y')
\right).
\]

By Cauchy,
\[
\boxed{
\|C\|_2^2
\le
\|R_\mu\|_2\|R_\nu\|_2.
}
\tag{12}
\]

Put
\[
E_G(\mu):=\|R_\mu\|_2^2.
\tag{13}
\]

Then
\[
\boxed{
\|C\|_2^2
\le
\sqrt{E_G(\mu)E_G(\nu)}.
}
\tag{14}
\]

No algebraic hypothesis enters.

---

## 4. Broad critical shifts force large cross-correlation energy

Suppose
\[
|\mathcal A_{\rm crit}(e_0,f)|
\ge
K^{\sigma-o(1)}.
\]

By definition, every
\[
a\in\mathcal A_{\rm crit}
\]
has
\[
A_{e_0,f}(a)\ge K^{1-o(1)}.
\]

Therefore
\[
\begin{aligned}
\|A_{e_0,f}\|_2^2
&=
\sum_a A_{e_0,f}(a)^2\\
&\ge
|\mathcal A_{\rm crit}|
K^{2-o(1)}\\
&\ge
\boxed{
K^{2+\sigma-o(1)}.
}
\end{aligned}
\tag{15}
\]

Insert (14):
\[
\boxed{
\sqrt{
E_G(\mu_{e_0})E_G(\mu_f)
}
\ge
K^{2+\sigma-o(1)}.
}
\tag{16}
\]

This is (3).

The same argument on the right, using
\[
B_{e_0,f}(a)\ge K^{1-o(1)}
\]
for the **same** critical shift set, gives
\[
\boxed{
\sqrt{
E_G(\varrho_{e_0})E_G(\varrho_f)
}
\ge
K^{2+\sigma-o(1)}.
}
\tag{17}
\]

---

## 5. At least one endpoint set is polynomially anti-Sidon

If both left energies satisfied
\[
E_G(\mu_{e_0}),
E_G(\mu_f)
<
K^{2+\sigma-o(1)},
\]
their geometric mean would contradict (16).

Hence
\[
\boxed{
\max\{
E_G(\mu_{e_0}),
E_G(\mu_f)
\}
\ge
K^{2+\sigma-o(1)}.
}
\tag{18}
\]

Likewise
\[
\boxed{
\max\{
E_G(\varrho_{e_0}),
E_G(\varrho_f)
\}
\ge
K^{2+\sigma-o(1)}.
}
\tag{19}
\]

A generic fixed-boundary physical port curve has
\[
E_G=K^{2+o(1)}
\]
by the integrator fixed-port relative-Sidon theorem.

Therefore any broad critical shift family must exploit the feature absent from that theorem: **all-boundary / companion-record motion**.

This is precisely where the synchronized exact-\(h\) book still has unused arithmetic structure.

---

## 6. Why the C08 all-boundary counterexample does not invalidate the inverse

C08 constructs a finite-field all-boundary two-source label set with a fixed phase slice and energy far above Sidon scale.

That example proves:
\[
\text{all-boundary algebraic finite fibres}
\not\Longrightarrow
E_G=O(K^2).
\]

It does not contradict (18)–(19). Rather, it shows that the new inverse is the strongest conclusion available from broad shift support **without** using exact-\(h\) companion provenance.

Thus the terminal route becomes:

\[
\boxed{
|\mathcal A_{\rm crit}|\text{ broad}
\to
E_G\text{ polynomially large}
\to
\text{use exact-level companion / CRT arithmetic}.
}
\tag{20}
\]

This avoids the illegal step
\[
f\mapsto a_f.
\]

---

## 7. Quantitative dichotomy for shift-set rigidity

Fix any small
\[
\sigma>0.
\]

For every power-dominant partner \(f\), exactly one of:

### Bounded-menu branch
\[
\boxed{
|\mathcal A_{\rm crit}(e_0,f)|
<
K^{\sigma}.
}
\tag{21}
\]

This is not yet subpower, but it allows a controlled finite-colour refinement at explicit exponent cost.

### Anti-Sidon branch
At least one physical one-port set among
\[
L_{e_0},L_f
\]
and at least one among
\[
R_{e_0},R_f
\]
has
\[
\boxed{
E_G
\ge
K^{2+\sigma-o(1)}.
}
\tag{22}
\]

The second branch is now a concrete energy inverse rather than an untyped “many possible shifts” statement.

Letting \(\sigma\to0\) slowly is not enough to produce subpower rigidity; a genuine fixed-power contradiction must use the companion arithmetic in (22).

---

## 8. Interaction with the absolute base-state obstruction

C04 checkpoint 84 shows that a selected shift \(a_f\) cannot yet be treated as a deterministic two-coordinate map on the center-pair residual.

Checkpoint 114 does not do that.

It keeps all admissible shifts and uses only the measurable correlation functions
\[
A_{e_0,f}(a),B_{e_0,f}(a).
\]

Therefore the result is compatible with the exact incidence-variety typing:
\[
(f,a,\text{outer witnesses})
\]
remains the underlying object.

What has changed is that a broad projection in the \(a\)-coordinate now has a necessary analytic signature:
\[
\boxed{
\text{broad }a
\Longrightarrow
\text{large one-port self-correlation energy}.
}
\]

This is the correct first inverse before any algebraic elimination of \(a\).

---

## 9. Highest-value successor

Do not seek uniqueness of \(a_f\) directly.

Attack the synchronized exact-\(h\) version of (22):

> Let a root-private canonical CRT book at one exact level \(h\) produce a one-port all-boundary label set with
> \[
> E_G\ge K^{2+\sigma}.
> \]
> Prove that a polynomial fraction of that energy lies on a bounded-degree exact score / lift carrier, or construct a physical counterfamily.

A sufficient result would pay the broad-shift branch by the already-integrated cross-prime rich-carrier theorem.

If such a result is false, its counterexample is exactly the physical analogue of the abstract subgroup model needed to show the absolute-shift route is sharp.

---

## 10. Verdict

**PROVED:** a polynomial critical shift menu forces polynomial one-port relative energy on the actual physical label sets.

**TYPE-SAFE:** no chosen \(a_f\) is treated as a center-state function.

**OPEN:** convert synchronized exact-\(h\) all-boundary anti-Sidon energy into a paid characteristic-zero carrier / exact-lift structure.
