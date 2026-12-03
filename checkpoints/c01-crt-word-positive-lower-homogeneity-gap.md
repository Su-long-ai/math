# C01 checkpoint — positive CRT word count does not supply the coherent center-pair square needed by the \(K^{-1}\) word theorem

**Status: PROVED exact homogeneity / lower-strength audit. Scalar eighth remains OPEN.**

C02's restored word-level theorem is now correctly typed:
for one synchronized root-private \(K\)-leaf CRT book, retaining the ordered
center pair,
\[
\mathcal E_{\rm cp}
\le
M^{o(1)}K^{-1}\mathcal B_{\rm cp},
\]
where
\[
\mathcal B_{\rm cp}
=
\sum_{r\ne r'} P_{r,r'}^2
\]
is the coherent square of the positive word mass attached to each center
pair.

The deterministic CRT bridge proves only
\[
\sum_{r\ne r'}P_{r,r'}
\gg K^4G^{-8}.
\]

This checkpoint records the exact lower strength available from the positive
word reservoir itself.

Direct group Parseval / positivity on the genuine word label can recover
only the **word-atom diagonal**
\[
\asymp K^4G^{-16},
\]
whereas the center-pair coherent square is
\[
\mathcal B_{\rm cp}
\gtrsim K^6G^{-16}.
\]

C02's strict upper is
\[
\mathcal E_{\rm cp}
\lesssim K^5G^{-16}.
\]

Hence the positive word reservoir alone leaves the exact interval
\[
K^4G^{-16}
\ \lesssim\
\mathcal E_{\rm cp}
\ \lesssim\
K^5G^{-16},
\]
and cannot contradict the \(K^{-1}\) theorem.

The missing lower-amplification factor is \(K\) relative to the current
upper, or \(K^2\) relative to the coherent square.  This is a homogeneity
issue, not a missing local fibre.

---

## 1. Center-pair word masses

Fix the canonical synchronized book
\[
\mathcal B=\{R_1,\ldots,R_K\}
\]
and one dyadic q-row scale
\[
N_{g(R)}\asymp G.
\]

For an ordered center pair \((r,r')\), let
\[
M_{r,r'}
\]
be the number of retained clean cross-code common-boundary two-port words.

Each word has physical reciprocal-row weight
\[
w_{\rm word}\asymp G^{-8}.
\]

Thus
\[
P_{r,r'}
\asymp
M_{r,r'}G^{-8}.
\tag{1}
\]

The deterministic CRT bridge and cross-code retention give
\[
\boxed{
\sum_{r\ne r'}M_{r,r'}\gg K^4.
}
\tag{2}
\]

There are at most \(K^2\) ordered center pairs.

---

## 2. The coherent center-pair square is \(K^6\)-scale

By Cauchy,
\[
\sum_{r\ne r'}M_{r,r'}^2
\ge
\frac{
(\sum_{r\ne r'}M_{r,r'})^2
}{K(K-1)}.
\]

Using (2),
\[
\boxed{
\sum_{r\ne r'}M_{r,r'}^2
\gg
K^6.
}
\tag{3}
\]

Therefore
\[
\boxed{
\mathcal B_{\rm cp}
=
\sum_{r\ne r'}P_{r,r'}^2
\gg
K^6G^{-16}.
}
\tag{4}
\]

This is exactly the comparison scale in C02's \(K^{-1}\) theorem.

---

## 3. Word-label collision energy

For each center pair, let
\[
\sigma_{r,r'}(g)
\]
be the weighted distribution of the genuine C08 word-relative label
\[
g=(H_{\rm word},\nu_{\rm word})
\in
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

Then
\[
\sum_g\sigma_{r,r'}(g)=P_{r,r'}.
\]

The center-pair-retained collision energy is
\[
\boxed{
\mathcal E_{\rm cp}
=
\sum_{r\ne r'}\sum_g
\sigma_{r,r'}(g)^2.
}
\tag{5}
\]

C02 proves
\[
\boxed{
\mathcal E_{\rm cp}
\ll
M^{o(1)}K^{-1}\mathcal B_{\rm cp}
\ll
M^{o(1)}K^5G^{-16}
}
\tag{6}
\]
at the complete-book scale.

---

## 4. What direct word-level Parseval can lower-bound

Every retained word is one positive atom of weight
\[
G^{-8}
\]
up to subpower/fixed-role constants.

Inside a fixed label cell containing \(n\) word atoms,
\[
\sigma(g)^2
=
n^2G^{-16}
\ge
nG^{-16}.
\]

Summing cells and center pairs gives the universal atom-diagonal lower
\[
\mathcal E_{\rm cp}
\ge
G^{-16}
\sum_{r\ne r'}M_{r,r'}.
\]

By (2),
\[
\boxed{
\mathcal E_{\rm cp}
\gg
K^4G^{-16}.
}
\tag{7}
\]

This is exactly what normalized Fourier/Parseval on the word label also
sees without an additional coherence hypothesis.

No field-size loss occurs, but there is also no extra center-pair square.

---

## 5. The exact gap

Compare (7) with the strict upper (6):
\[
K^4G^{-16}
\quad\text{versus}\quad
K^5G^{-16}.
\]

The upper is still larger by
\[
\boxed{K.}
\tag{8}
\]

Compare (7) with the coherent scale (4):
\[
K^4G^{-16}
\quad\text{versus}\quad
K^6G^{-16}.
\]

The positive word diagonal is smaller by
\[
\boxed{K^2.}
\tag{9}
\]

Thus the \(K^{-1}\) word-level strictness cannot by itself close the
positive CRT source.

---

## 6. Sharp abstract model

This gap is not caused by uneven center-pair masses.

Take exactly \(K^2\) center pairs and give each
\[
M_{r,r'}=K^2
\]
word atoms.

Then
\[
\sum M=K^4,
\qquad
\sum M^2=K^6.
\]

If, for each center pair, those \(K^2\) words occupy \(K\) label cells
uniformly with \(K\) atoms per cell, then
\[
\sum_g n_g^2
=
K\cdot K^2
=
K^3
\]
per center pair, hence
\[
\mathcal E_{\rm cp}
=
K^5
\]
globally.

So simultaneously:
\[
\mathcal E_{\rm cp}
=
K^{-1}\mathcal B_{\rm cp},
\]
and
\[
\mathcal E_{\rm cp}
=
K\times(\text{word-atom diagonal}).
\]

This saturates every scale in (4), (6), and (7).

Therefore a direct positive word count plus the current \(K^{-1}\) Young
theorem is abstractly compatible.

---

## 7. What a valid scalar bridge must add

To use the \(K^{-1}\) word strictness for scalar closure, one needs a lower
strictly stronger than the atom diagonal.

Equivalent useful targets are:

### A. Center-pair coherent lower

Show that the scalar/CRT source supplies
\[
\mathcal E_{\rm cp}
\gtrsim
K^{5+\eta}G^{-16}
\]
or, ideally, a fixed fraction of
\[
\mathcal B_{\rm cp}.
\]

### B. A signed word amplitude before squaring

Construct, from the original scalar operator order, a genuine complex
amplitude
\[
A_{r,r'}(g)
\]
whose coherent center-pair square is forced by the original zero-curl lower
before the word-label collision upper is applied.

This must be a real intertwining identity, not a post hoc projector.

### C. Stronger complete-book word upper

Improve C02's \(K^5\) collision upper to
\[
K^{4-\eta}
\]
using synchronized exact-level/companion structure.  Local all-boundary
finite fibres alone cannot do this; C08's \(p=23\) example rules that out.

### D. Structural inverse

Show that near-saturation at \(K^5\) forces a bounded-degree exact
characteristic-zero carrier with \(>\sqrt{\text{cell occupancy}}\) physical
vertices, then pay it by cross-prime incidence.

---

## 8. Consequence for the pair-H / word-H typing gap

Deriving a word-level Parseval identity is still useful, but **positivity
alone** can only recover (7).

So an explicit pair-to-word voltage intertwiner would not automatically
close the proof unless it also transports the stronger scalar coherence
needed to gain the missing \(K\).

The P0 question is therefore two-fold:

1. operator typing: pair state versus word state;
2. lower homogeneity: pair/word atom diagonal versus coherent center-pair
   square.

Both must be respected.

No global STATUS.md or HANDOFF.md edit is made.
