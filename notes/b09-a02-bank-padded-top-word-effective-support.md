# Bank-padded top ladders have automatic weighted effective support

**Branch:** research/b09-a02-all-holonomy-mellin-energy-20261204  
**Status:** PROVED for the legal bank-padded sub-source. This removes physical coefficient concentration on that sub-source. It does **not** identify the predeclared pads \(H_g\) with the native row populations \(N_g\), and it does not replace the arbitrary-native-weight theorem.

The bank-equalized globally root-injective source freezes, before any Fourier test, the deterministic pads
\[
\boxed{
H_g=\max(N_g,\lceil n^2/p\rceil).
}
\tag{1}
\]

On the typical root-scale prime bank \(p\asymp n\), the same theorem gives
\[
\boxed{
n^{1-o(1)}
\le
H_g
\le
n^{1+o(1)}
}
\tag{2}
\]
for the retained row system.

The positive marked source with coefficient
\[
\frac1{n^2H_g}
\]
survives at counterexample scale on the frozen root-injective masks.

This is a legal attenuated sub-source of the native row measure, not a post hoc replacement of \(N_g\).

---

## 1. Fixed-length physical words have subpower-comparable padded coefficients

Every A2 block used in the parallel-ladder step has fixed length
\[
m=O(1).
\]

A physical chain / record bundle coefficient contains only \(O_m(1)\) row factors, each of the form
\[
H_g^{-1}
\]
or its square-root when placed in a Hilbert coefficient vector, together with common powers of \(n\) and unit-modulus physical phases.

By (2), for any two live fixed-length physical atoms \(e,e'\) in the same frozen bank cell,
\[
\boxed{
\frac{\|h_e\|}{\|h_{e'}\|}
=
n^{o(1)}.
}
\tag{3}
\]

No exact value of the common normalization is needed; only the bounded word length and the bank-pad comparability enter.

All deterministic later refinements preserve (3):

- private-necklace conflict thinning;
- full transition labels;
- canonical one-chain choice;
- root-disjoint parallel pairing;
- exact common-level bundles;
- B09 clean-chart deletions.

They only delete physical atoms and do not alter their already-frozen row coefficient.

---

## 2. Canonical selection does not create a polynomial heavy atom

Fix one excess-carrying top full-label word with
\[
K
\]
canonical selected chains / transition states.

Let
\[
w_e=\|h_e\|
\]
be their actual padded physical coefficient norms.

By (3), there is one \(w_0>0\) such that
\[
w_0n^{-o(1)}
\le
w_e
\le
w_0n^{o(1)}
\qquad(e\in\mathcal E).
\tag{4}
\]

Therefore
\[
W=\sum_{e\in\mathcal E}w_e
\ge
K\,w_0n^{-o(1)},
\]
while
\[
\beta=\max_e w_e
\le
w_0n^{o(1)}.
\]

Hence the max-weight effective support satisfies
\[
\boxed{
R_\infty
=
\frac W\beta
\ge
K\,n^{-o(1)}.
}
\tag{5}
\]

Thus the padded root-injective top word has no fixed-power physical coefficient concentration.

---

## 3. Centered scalar insertion preserves the same effective support

For the exact centered scalar Hilbert vector
\[
A_e=\psi_{t(e)}\otimes h_e,
\]
the centered-phase norm theorem gives, for every nonzero hard scalar,
\[
M^{-o(1)}
\le
\|\psi_{t(e)}\|_{L^2(\mu)}
\le1.
\tag{6}
\]

Consequently
\[
M^{-o(1)}\|h_e\|
\le
\|A_e\|
\le
\|h_e\|.
\]

Combining with (5),
\[
\boxed{
R_{\infty,\circ}
:=
\frac{\sum_e\|A_e\|}
{\max_e\|A_e\|}
\ge
K\,M^{-o(1)}.
}
\tag{7}
\]

So neither the padded row coefficient nor scalar centering can collapse the weighted support by a fixed power.

---

## 4. Generic all-holonomy consequence on the padded branch

On the same-carrier root-injective top word, the generic all-holonomy theorem gives
\[
\frac1{p-1}
\sum_{\chi\ne1}
|\mathcal B_\chi^\circ|^2
\ll_P
\left(
R_{\infty,\circ}^{-1}
+
\sqrt{\frac n{R_{\infty,\circ}}}
\right)
W_\circ^4.
\tag{8}
\]

Main gives for an excess-carrying top word
\[
K\ge n^{1+\Delta/2-o(1)}.
\tag{9}
\]

Using (7),
\[
R_{\infty,\circ}
\ge
n^{1+\Delta/2-o(1)}.
\]
Hence
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
|\mathcal B_\chi^\circ|^2
\ll
n^{-\Delta/4+o(1)}
W_\circ^4
}
\tag{10}
\]
on the generic all-holonomy padded branch.

This is a true fixed-power centered B09/Mellin upper with no weight concentration escape.

---

## 5. Relation to the native \(N_g\) measure

Equation (10) does **not** prove that the native coefficient family
\[
1/N_g
\]
is uniformly spread.

The arbitrary-native-weight all-holonomy theorem remains the correct statement there:
\[
\frac{\mu(\rho)}{W^2}
\ll
R_\infty^{-1}
+
\sqrt{n/R_\infty}.
\]

What the present note proves is narrower:

> the bank theorem already supplies a legal positive root-injective sub-source for which row attenuation is fixed **before** the spectral argument and for which the coefficient effective support is automatically comparable to the physical top-word support.

Therefore a future lower-transfer theorem is allowed to target this padded source directly; it need not first solve arbitrary native-row concentration.

This does not violate original-weight provenance because the attenuation \(N_g/H_g\le1\) is deterministic and frozen at source construction, not chosen after seeing the B09 phase.

---

## 6. Updated remaining branches

On the bank-padded top-word source, the generic centered upper has no normalization escape.

A large contribution can now survive only through:

1. the rich modular rank-one B09 correspondence;
2. failure to transfer enough of the original positive/padded scalar excess into the centered literal one-character ladder contraction.

For the exact native \(1/N_g\) source there remains a third possibility:

3. genuine native row-weight concentration.

The moving denominator itself is paid in all three statements.

**Main scalar theorem remains OPEN.**
