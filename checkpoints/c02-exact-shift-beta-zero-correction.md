# C02 correction — exact outer-shift square function is auxiliary; the physical fixed-level coefficient is the beta=0 synthesis

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTION / NO-GO. This supersedes the projection claim in
\`c02-fixed-level-exact-shift-projection-interface.md\`. The exact-shift
arithmetic theorem remains valid, but it is not yet legally inserted into
the physical fixed-level scalar coefficient.

C02 checkpoint
\`c02-exact-outer-shift-closes-fixed-level-energy.md\` proves the strong
arithmetic square-function estimate
\[
\sum_{\Delta T,c}
|\mathcal N_{\Delta T,c}|^2
\ll n^{-2+o(1)}
\]
(with the displayed row factors).

That theorem is correct.

The subsequent interface checkpoint claimed that the original real
\(\alpha\)-integration already separates the exact integer outer shifts
\(\Delta T\) inside one fixed exact level \(t\).  That statement is false.
It conflicts with the already-audited A02 checkpoint
\`a02-hybrid-exact-shift-modular-energy.md\`, whose remaining boundary is
exactly the physical auxiliary frequency
\[
\boxed{\beta=0.}
\]

The reason is elementary and exact: after the scalar level \(t\) has been
fixed, the two switching chords have opposite exact frequencies
\(-\Delta T,+\Delta T\), and they occur at the **same** original Fourier
variable.  Their phases cancel identically.  No remaining original
\(\alpha\)-Parseval separates different \(\Delta T\)'s.

Thus the true residual is not a vague proof-order audit.  It is the concrete
zero-frequency synthesis map
\[
\{\mathcal N_{\Delta T,c}\}_{\Delta T}
\longmapsto
\left\{\sum_{\Delta T\equiv\tau\ (p)}
\mathcal N_{\Delta T,c}\right\}_{\tau,c},
\]
or, before modular folding, simply evaluation of the exact-shift Fourier
series at \(\beta=0\).

No new Fourier projector in \(\Delta T\) may be inserted for free.

---

## 1. Fixed scalar level and the exact cancellation

For an ordered same-sign pair \(U=(x,w)\), write
\[
B_U(\alpha)
=
u_xu_w\,e(\alpha T(U)).
\]

A four-root record is
\[
E_{U,V}(\alpha)
=
B_U(\alpha)\overline{B_V(\alpha)}
=
\mathbf e_{U,V}\,e\!\left(\alpha(T(U)-T(V))\right),
\]
where \(\mathbf e_{U,V}\) is independent of \(\alpha\).

On the fixed exact level
\[
T(U_i)-T(V_i)=t,\qquad i=0,1,
\]
we have
\[
E_{U_i,V_i}(\alpha)
=
\mathbf e_i e(\alpha t).
\]

Therefore
\[
E_{U_0,V_0}(\alpha)\overline{E_{U_1,V_1}(\alpha)}
=
\mathbf e_0\overline{\mathbf e_1},
\tag{1}
\]
with **no** \(\alpha\)-phase left.

Equivalently, using the exact switching factorization,
\[
E_{U_0,V_0}\overline{E_{U_1,V_1}}
=
(B_{U_0}\overline{B_{U_1}})
(B_{V_1}\overline{B_{V_0}}).
\]
If
\[
\Delta T=T(U_1)-T(U_0)=T(V_1)-T(V_0),
\]
then the first factor carries frequency
\[
-\Delta T
\]
and the second carries
\[
+\Delta T.
\]
Since both are evaluated at the same \(\alpha\),
\[
e(-\alpha\Delta T)e(+\alpha\Delta T)=1.
\tag{2}
\]

Thus the physical \(\alpha\)-integration has already spent its orthogonality
to impose equality of the two scalar levels \(t\).  It supplies no second
orthogonality in \(\Delta T\).

---

## 2. What A02's hybrid transform actually proves

A02 introduces the auxiliary exact-shift transform
\[
\mathcal H_{p,t,\chi}(\beta)
=
\sum_{\Delta T,\rho}
\nu_{p,t}(\Delta T,\rho)\chi(\rho)e(\beta\Delta T).
\tag{3}
\]

Parseval in the **new variable \(\beta\)** gives
\[
\int_{\mathbb T}
|\mathcal H_{p,t,\chi}(\beta)|^2\,d\beta
=
\sum_{\Delta T}
\left|
\sum_\rho \nu_{p,t}(\Delta T,\rho)\chi(\rho)
\right|^2.
\tag{4}
\]

This is the legitimate Hilbert square function underlying the C02
exact-\(\Delta T\) arithmetic estimate.

But the physical same-level coefficient is
\[
\boxed{
\mathcal H_{p,t,\chi}(0)
=
\sum_{\Delta T,\rho}
\nu_{p,t}(\Delta T,\rho)\chi(\rho).
}
\tag{5}
\]

Equation (5) is exactly the boundary explicitly recorded by A02:
the outer and inner \(-\Delta T,+\Delta T\) phases cancel in the physical
coefficient.

Therefore (4) does **not** bound (5) without an additional theorem.

---

## 3. Modular folding is not the only issue

The previous interface checkpoint described the remaining loss as coherent
folding
\[
\Delta T\mapsto \Delta T\bmod p
\]
before squaring.

That is too narrow.

Even before any modular folding, the elementary map
\[
(a_{\Delta T})_{\Delta T}
\longmapsto
\sum_{\Delta T}a_{\Delta T}
\tag{6}
\]
can have squared norm equal to the number of active exact shifts.

For example, if \(K\) exact shifts carry equal coefficients
\[
a_{\Delta T}=K^{-1/2},
\]
then
\[
\sum_{\Delta T}|a_{\Delta T}|^2=1,
\qquad
\left|\sum_{\Delta T}a_{\Delta T}\right|^2=K.
\tag{7}
\]

So no bound of the form
\[
|\mathcal H(0)|^2
\lesssim
\int|\mathcal H(\beta)|^2d\beta
\]
with a subpower constant can follow from exact-shift support/fibre control
alone.

A physical phase, row structure, or another already-existing non-coboundary
coordinate must suppress this zero-frequency coherence.

---

## 4. What remains valid

The following C02 results remain unchanged and useful:

1. fixed exact \((t,\Delta T,c)\) has subpower physical degree;
2. the exact-shift square function is target-scale:
   \[
   \sum_{\Delta T,c}|\mathcal N_{\Delta T,c}|^2
   \ll n^{-2+o(1)}
   \]
   with the original row normalization;
3. the two exceptional exact pair-score buckets are positively target-safe;
4. exact \(\Delta T\) is a genuine deterministic physical label and a valid
   auxiliary Fourier coordinate.

What is withdrawn is only the claim that the original scalar
\(\alpha\)-integration itself realizes the auxiliary \(\beta\)-Parseval
inside a fixed-\(t\) coefficient.

---

## 5. Corrected live target

The fixed-level projected-fibre problem is now precisely:

> **zero auxiliary frequency transfer.**  
> Bound the physical \(\beta=0\) synthesis of the target-scale
> exact-\(\Delta T\) square function using an already-retained physical
> phase / row / cofactor coordinate, or prove that large \(\beta=0\)
> coherence forces one of the already-paid structural branches.

A legal route may use, for example:

- A01 cofactor/Jacobi phases retained before absolute values;
- the genuine paired B09 quotient character;
- an existing B04 multilevel voltage on a multi-edge carrier;
- root-private cycle/theta structure.

A naked Fourier transform in \(\Delta T\) is not enough, because the physical
coefficient is exactly its zero mode.

This matches A02's own stated successor and should be the baseline for the
C03 normalization audit.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
