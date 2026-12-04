# High-center heavy-derivative / two-port spectral comparison — arity correction

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** **CORRECTED / SUPERSEDES the original version of this note.** The earlier identification of one-port heavy-derivative collisions with the existing CP20 two-port spectral collisions was not type-correct. The pure heavy-derivative arithmetic route remains valid if a common derivative value is supplied independently. Scalar eighth remains OPEN.

## 0. Correction

The previous version asserted
\[
\partial_{d_*}F_e(R)=\partial_{d_*}F_f(R)
\iff
(Z(W_e),Q(W_e))=(Z(W_f),Q(W_f)).
\tag{0.1}
\]
That implication is **not available in the actual polarized two-port carrier**.

The reason is the same arity issue isolated by C08 in
\`c08-cp94-companion-joint-fourier-arity-no-go.md\`.

A heavy derivative is a derivative of **one physical one-port map**:
\[
\partial_{d_*}\ell_e(R)
=
\ell_e(R+d_*)\ell_e(R)^{-1},
\tag{0.2}
\]
or, on the other role,
\[
\partial_{d_*}\rho_e(R)
=
\rho_e(R+d_*)\rho_e(R)^{-1}.
\tag{0.3}
\]

The genuine CP20 two-port half-word uses two independently polarized outer
records
\[
R\in L_e,\qquad S\in R_e
\]
and has label
\[
\mathcal W_e(R,S)
=
\ell_e(R)^{\varepsilon_L}
\rho_e(S)^{\varepsilon_R}.
\tag{0.4}
\]

Even when \(S=R+d_*\) as an exact strip translation, (0.4) is **not**
the one-port derivative (0.2) unless an additional physical intertwining
theorem identifies the right-port factor with the appropriate translate of
the left-port factor.

Therefore the earlier spectral equality (0.1), and all conclusions that
derived a free CP20 collision saving from one-port derivative dispersion,
are withdrawn.

## 1. What remains exactly true

The heavy-derivative arithmetic itself is unchanged.

On the structured synchronized strip, C01/integrator prove the existence of

* two distinct physical centers \(e_0,f\);
* one fixed nonzero canonical lift direction \(d_*\);
* one fixed genuine one-port derivative value \(b_*\in G_q\);

with near-linear base sets
\[
A_{e_0},A_f
\]
satisfying
\[
\partial_{d_*}F_{e_0}(R)=b_*
\quad(R\in A_{e_0}),
\]
\[
\partial_{d_*}F_f(T)=b_*
\quad(T\in A_f).
\tag{1.1}
\]

This is a deterministic arithmetic statement on actual record pairs. It
does not require any CP20 spectral interpretation.

## 2. The two-center eight-divisor route remains valid

C01 checkpoint
\`c01-two-center-eight-divisor-heavy-derivative.md\`
starts from exactly (1.1), plus the small-difference property of the
canonical CRT carrier.

It produces

* one exact translation \(v\);
* a near-linear family of root-private score parallelograms
  \[
  R,\ R+d_*,\ R+v,\ R+v+d_*;
  \]
* the same derivative value \(b_*\) on the two horizontal edges;
* eight literal divisor coordinates
  \[
  \{\sigma_r,\tau_r:r\in\{0,U,V,U+V\}\};
  \]
* one fixed polynomial-height mask \(\mathfrak M\) such that outside
  \(\mathfrak M\) those eight divisor coordinates have pairwise disjoint
  prime support.

This arithmetic P0 is unaffected by the operator-typing correction.

Hence:

\[
\boxed{
\text{common heavy one-port derivative on two centers}
\Longrightarrow
\text{eight-divisor exact arithmetic normal form}.
}
\tag{2.1}
\]

What is withdrawn is only the claim that **large CP20 two-port spectral
collision mass automatically supplies the hypothesis on the left of
(2.1)**.

## 3. Why the fixed outer pair does not repair the arity by itself

In the high-center attachment branch one fixes an ordered outer pair
\[
(R,S)
\]
and varies the center \(e\).

The fact that \(R,S\) are both genuine physical records does not turn
\[
\ell_e(R),\ \rho_e(S)
\]
into two evaluations of the same one-port function.

The deterministic port polarization remains part of the scalar carrier:
one outer record is used on the left port and the other on the right port.

Thus a two-port arm label
\[
(Z(W_e),Q(W_e))
\]
is a relative label of the **two-port product**
\[
\ell_e(R)^{\varepsilon_L}\rho_e(S)^{\varepsilon_R},
\]
not a derivative of \(\ell_e\) or \(\rho_e\) alone.

This distinction is structural, not a sign convention.

## 4. Legal ways to reconnect the two objects

The heavy-derivative arithmetic can enter the actual CP20 spectrum only
after proving one of the following type-correct interfaces.

### A. Actual right-neighbor synchronization

Produce real two-port walk pairs
\[
(R,e,S),\qquad(R+d_L,e,S+d_R)
\]
for which
\[
\partial_{d_L}\ell_e(R)
\quad\text{and}\quad
\partial_{d_R}\rho_e(S)
\]
are the two genuine factors of the same physical walk derivative.

This is the CP92-style route.

### B. Bounded-copy intertwiner

Prove a physical bounded-fibre map from the heavy one-port pair to an
actual independent opposite-port pair, with original reciprocal-row
weights preserved.

### C. Companion-complete concentration

Inside one heavy first-port fibre, if the alternate same-pair derivative
\[
\partial_d\rho_e(R)
\]
concentrates on one value, the pair is companion-complete and the existing
two-record characteristic-zero curve machinery applies arithmetically.
No spectral placement is needed.

### D. Pure arithmetic elimination

Ignore CP20 and attack the one-port heavy derivative directly in the
four-/eight-divisor normal form.  This remains completely legal.

## 5. Relation to the high-center full-correspondence routing

The preceding note
\`five-root-high-center-full-correspondence-routing.md\`
remains valid:

* one prescribed full exact two-edge B04 correspondence has only
  \(M^{o(1)}\) physical path realizations;
* therefore a polynomial fixed-outer high-center book is automatically
  full-correspondence rainbow;
* the crude generic four-edge \(\beta\mu^3\) closing bound is too weak by
  one center-load factor.

The present correction only says that the one-port heavy derivative cannot
be used as the missing CP20 arm spectral coordinate for free.

## 6. Correct high-center frontier

The legal routing is now

\[
\boxed{
\text{high center load}
\Longrightarrow
\begin{cases}
\text{full-correspondence-rainbow two-port book},\\
\text{and independently a one-port heavy-derivative arithmetic carrier.}
\end{cases}
}
\tag{6.1}
\]

These two structures coexist on the same synchronized input, but they are
not yet identified operator-theoretically.

The live bridge is precisely:

\[
\boxed{
\text{one-port heavy derivative}
\longrightarrow
\text{actual opposite-port / two-port walk derivative}
}
\tag{6.2}
\]

with bounded copy norm and original weights.

Failing such a bridge, continue the heavy derivative through the
eight-divisor arithmetic elimination rather than claiming a spectral
saving.

## 7. Durable verdict

**RETRACTED**

* one-port derivative equality \(\iff\) CP20 two-port label equality;
* derivative dispersion \(\Rightarrow\) free same-frequency CP20 saving;
* CP20 spectral concentration \(\Rightarrow\) two-center eight-divisor
  carrier without an intertwiner.

**SURVIVES**

* the one-port heavy derivative theorem itself;
* the two-center common-\(b_*\) arithmetic synchronization;
* the eight-divisor outside-mask disjoint-prime normal form;
* the full-correspondence-rainbow high-center theorem;
* CP92 / bounded-copy / companion-complete routes as type-correct bridges.

The next work must keep this arity distinction explicit.
