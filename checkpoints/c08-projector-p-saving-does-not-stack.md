# C08 checkpoint 26 — the existing \(1/p\) voltage theorem is projector normalization, not an extra collision saving

**Status: PROVED normalization no-go. Scalar eighth remains OPEN.**

Checkpoint 25 shows that an upper of shape \(B_t^2J_t^6\), even with
\(B_t,J_t\) at their uniform incidence floors, still needs one additional
\(p^{-1}=n^{-2+o(1)}\) factor to meet the C08 collision lower.

C05/main already contain row-global shared-character × true-voltage theorems
with a displayed \(1/p\) normalized energy factor. It is tempting to multiply
that factor into the C08 collision upper.

That is not legitimate.

The C05 \(1/p\) is the normalization of a **single physical voltage
projector/synthesis transform**. C08's joint collision energy already uses
the normalized additive × multiplicative Plancherel average. Rewriting both
objects in the same Fourier convention removes the apparent extra factor.

Thus the missing \(p^{-1}\) in checkpoint 25 must be a genuine operator or
structural gain, not a second use of Fourier normalization.

---

## 1. C05's transform

For one source chord, C05 uses the unnormalized transform
\[
B_{\chi,\xi}
=
\sum_d a_d\,
\chi(\theta_d)e_p(\xi\zeta_d).
\tag{1}
\]

The constant-fibre theorem gives
\[
\sum_{\chi,\xi}\|B_{\chi,\xi}\|^2
\le
C\,p(p-1)\sum_d\|a_d\|^2.
\tag{2}
\]

If one merely takes the **normalized Plancherel average**, (2) says
\[
\boxed{
\frac1{p(p-1)}
\sum_{\chi,\xi}\|B_{\chi,\xi}\|^2
\le
C\sum_d\|a_d\|^2.
}
\tag{3}
\]

There is no \(p^{-1}\) in (3).

---

## 2. Where C05's displayed \(1/p\) comes from

For a physical voltage projector,
\[
1_{\{H=0\}}
=
\frac1p\sum_\xi e_p(\xi H).
\tag{4}
\]

Accordingly C05 defines the synthesis-normalized coefficient
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}{p\sqrt{p-1}}.
\tag{5}
\]

Then (2) becomes
\[
\sum_{\chi,\xi}
\|\widetilde B_{\chi,\xi}\|^2
\le
\frac Cp
\sum_d\|a_d\|^2.
\tag{6}
\]

Equations (3) and (6) are the same theorem in two conventions:
\[
\sum_{\chi,\xi}\|\widetilde B\|^2
=
\frac1p
\left[
\frac1{p(p-1)}
\sum_{\chi,\xi}\|B\|^2
\right].
\tag{7}
\]

The extra \(1/p\) is exactly the additive projector synthesis amplitude.

---

## 3. C08 collision already uses normalized Plancherel

C08 checkpoint 18 defines
\[
\mathcal F(\xi,\chi)
=
\sum_Cw(C)e_p(\xi H(C))\chi(\nu(C))
\]
and proves
\[
\boxed{
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2.
}
\tag{8}
\]

Equation (8) is the normalized Plancherel average itself. It is not the
synthesis coefficient for one selected voltage.

Therefore inserting (6) into (8) as an additional \(p^{-1}\) would compare
two different normalizations of the same Fourier coordinate.

If all Fourier coefficients are rescaled by the C05 synthesis factor, then
the C08 lower bound is rescaled by the same factor. No contradiction is
gained.

---

## 4. Fixed-voltage selection does not evade the cancellation

One may positively select a real heavy voltage \(H_*\):
\[
\Theta_{H_*}\ge \Theta/p.
\tag{9}
\]

On that selected carrier, the voltage projector (4) is physically legitimate
and the C05 \(1/p\) normalization may be used.

But the lower mass has already paid the same voltage selection cost \(1/p\)
in (9). Re-expressing both the lower and upper in the synthesis-normalized
Fourier convention again leaves no free additional \(p^{-1}\).

So a heavy fixed-voltage fibre is structurally useful, but projector
normalization alone does not supply checkpoint 25's missing factor.

---

## 5. Consequence

The required \(n^{-2}\) must come from something stronger than
\[
\text{finite voltage/phase fibre}
+
\text{Fourier normalization}.
\]

Examples of genuinely new mechanisms would be:

- an operator norm improvement after the transform;
- orthogonality between different center/boundary states not already used by
  Plancherel;
- a stability theorem showing that near-minimal \(B_t,J_t\) forces spectral
  delocalization;
- or a stronger arithmetic restriction on the near-equality configuration.

This prevents double-counting the C05 \(1/p\) theorem in the joint collision
ledger.
