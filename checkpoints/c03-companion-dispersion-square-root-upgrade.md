# C03 checkpoint 129 — after paying companion curves, CP94-B has square-root companion dispersion

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED arithmetic strengthening of the surviving CP94 heavy-derivative branch. Scalar eighth remains OPEN at using the resulting square-root companion image in the nonresonant four-divisor system / polarized scalar proof.

Fix the CP94 heavy first-port derivative fibre
\[
A=
\{s:\ s+d\in\mathcal B,\ \partial_d\ell_e(s)=b\},
\qquad
|A|=K^{1-o(1)}.
\tag{1}
\]

For the same ordered outer-record pair define the complementary physical derivative
\[
c(s)=\partial_d\rho_e(s).
\tag{2}
\]

C04 checkpoint 94 only used an arbitrary fixed threshold
\[
K^{1-\delta}
\]
to split concentrated and dispersed companion values.

The existing characteristic-zero rank theorem and terminal curve payment allow the threshold to be moved all the way down to the natural square-root scale.

For every fixed live value \(c_0\), the data
\[
h,\quad U(d),\quad b,\quad c_0
\tag{3}
\]
are exactly the companion-complete two-record state of C01's complementary outer-pair map.

On its full-rank locus this is one bounded-degree characteristic-zero pair-curve.

Therefore, for any fixed
\[
\eta>0,
\]
a fibre
\[
A_{c_0}
=
\{s\in A:c(s)=c_0\}
\]
with
\[
|A_{c_0}|\ge K^{1/2+\eta}
\tag{4}
\]
is already above the terminal cross-prime square-root threshold and is paid.

The rank-drop portion of a fixed-\(c_0\) fibre is routed to the existing finite CP90/conormal ledger; reflection and label-only tangency sectors are already paid, and the surviving score-coupled sector is routed back to the broad exact-score terminal rather than creating a new companion fibre.

Hence, after deleting paid sectors from a hypothetical hard counterexample, one may assume
\[
\boxed{
\max_{c}|A_c|
\le
K^{1/2+o(1)}.
}
\tag{5}
\]

Since
\[
\sum_c |A_c|
=
|A|
=
K^{1-o(1)},
\]
equation (5) forces
\[
\boxed{
|\{c:A_c\ne\varnothing\}|
\ge
K^{1/2-o(1)}.
}
\tag{6}
\]

More strongly,
\[
\sum_c |A_c|^2
\le
(\max_c|A_c|)|A|
\le
\boxed{
K^{3/2+o(1)}.
}
\tag{7}
\]

Thus the effective companion support satisfies
\[
\boxed{
R_{\rm comp}^{\rm eff}
=
\frac{|A|^2}{\sum_c|A_c|^2}
\ge
K^{1/2-o(1)}.
}
\tag{8}
\]

This is the canonical surviving CP94-B scale.

It is substantially stronger than an arbitrary \(K^\delta\) support lower, but by C03 checkpoints 124, 127 and 128 it is still **not** a free scalar spectral saving on the currently polarized \(XDY\).

The gain is arithmetic:

> the nonresonant four-divisor system with fixed \(e,U,b\) must support
> at least \(K^{1/2-o(1)}\) distinct values of the complementary genuine
> B04/B09 derivative.

That is now the exact Branch-B input to the divisor/resultant stage.

---

## 1. Fixed companion value is curve-scale

Take two exact-\(h\) outer records
\[
R,R'
\]
with fixed literal upper-score translation
\[
U=S(R')-S(R)\ne0.
\]

Fix the first relative one-port label
\[
\ell_e(R')\ell_e(R)^{-1}=b
\]
and the complementary one
\[
\rho_e(R')\rho_e(R)^{-1}=c_0.
\]

C01's complementary two-port outer-pair theorem proves generic rank seven on the eight outer-root variables after fixing

- \(h(R)\);
- \(h(R')\);
- \(U\);
- the two scalar coordinates of \(b\);
- the two scalar coordinates of \(c_0\).

With
\[
h(R)=h(R')=h
\]
already fixed, the generic fibre is a bounded-degree one-dimensional exact algebraic curve.

No new Jacobian is needed.

---

## 2. Terminal square-root payment

The heavy derivative direction \(d\ne0\) is a matching on the synchronized book.

Hence distinct
\[
s\in A_{c_0}
\]
give distinct ordered outer-record pairs
\[
(R_s,R_{s+d})
\]
and distinct curve points.

The ambient translate cell contains at most
\[
K^{1+o(1)}
\]
book states.

The terminal cross-prime theorem pays a bounded-degree exact curve once its physical occupancy \(L\) satisfies
\[
L^2
\gg
K^{1+o(1)}
\]
by a fixed power.

Therefore every fibre with
\[
L\ge K^{1/2+\eta}
\]
is paid for any fixed \(\eta>0\).

Letting the usual subpower slack absorb \(\eta\to0\) gives the surviving bound (5).

---

## 3. Collision consequence

Write
\[
n(c)=|A_c|.
\]

Then
\[
\sum_c n(c)=|A|.
\]

Using (5),
\[
\sum_c n(c)^2
\le
\|n\|_\infty\|n\|_1
\le
K^{1/2+o(1)}K^{1+o(1)}
=
K^{3/2+o(1)}.
\]

This proves (7), hence (8).

No Fourier interpretation is used.

---

## 4. Nonresonant arithmetic branch

C02/C04 have paid
\[
U=0,\qquad U=\pm h.
\]

Thus the surviving square-root-dispersed branch may assume
\[
\boxed{
U\ne0,\pm h.
}
\tag{9}
\]

C02's four-divisor normal form then gives
\[
\sigma\mid\Lambda(S),\quad
\tau\mid\Lambda(S-h),\quad
\sigma'\mid\Lambda(S+U),\quad
\tau'\mid\Lambda(S+U-h),
\tag{10}
\]
with pairwise gcd outside the fixed mask
\[
A\,h\,U\,(U-h)(U+h).
\]

So the exact P0 arithmetic problem can now be stated sharply:

\[
\boxed{
\begin{array}{l}
e,U,b\text{ fixed},\quad U\ne0,\pm h,\\
K^{1-o(1)}\text{ integer divisor-system solutions},\\
\partial_U\rho_e\text{ takes }K^{1/2-o(1)}\text{ effective values}.
\end{array}
}
\tag{11}
\]

Any further structural theorem must use the actual cubic/divisor equations, not abstract companion collision.

---

## 5. Why this does not contradict the sharpness models

C03 checkpoint 127 shows that an abstract complete-book model can have

- constant first derivative;
- nearly maximal companion derivative support;
- critical global word collision.

That model is compatible with (8).

Therefore the square-root companion dispersion is not itself a scalar contradiction.

Its value is that any literal cubic countermodel must realize a large two-dimensional companion image while simultaneously obeying the four fixed-support divisor coordinates.

This is a much narrower arithmetic target.

---

## 6. Exact successor

On the surviving nonresonant four-divisor system, study the complementary derivative map
\[
(\sigma,\tau,\sigma',\tau',
\Delta_\sigma,\Delta_\tau,\Delta_{\sigma'},\Delta_{\tau'})
\longmapsto
\partial_U\rho_e.
\]

There are now only two useful outcomes.

1. **Arithmetic expansion is automatic.**  
   Classify the image and show that the square-root support in (8) is generic; then CP94-B provides no inverse and the proof must use another scalar placement.

2. **Broad image forces exact carrier.**  
   Show that \(K^{1/2}\) effective companion values together with fixed first derivative \(b\) force a power-rich bounded-degree characteristic-zero subcarrier in the divisor variables.

Either outcome is substantive; another arbitrary-\(\delta\) collision split is no longer needed.

---

## 7. Verdict

**PROVED:** after the already-paid companion-complete curve fibres are removed, the heavy first-port derivative branch has at least square-root effective companion support.

**CANONICAL SURVIVING SCALE:**
\[
R_{\rm comp}^{\rm eff}\ge K^{1/2-o(1)}.
\]

**NEXT:** genuine four-divisor/cubic arithmetic at this square-root scale.
