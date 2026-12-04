# Spectral branch — the three one-key gauge frequencies are exactly Schatten-invisible

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED exact unitary no-go. The unrestricted scalar eighth remains OPEN.**

The one-key doubly nonprincipal lower produces a mode
\[
e_q\!\bigl(\xi H+\eta(j+r)+\mu m+\mu' m'\bigr)\chi(V).
\]
The three auxiliary additive frequencies
\[
(\eta,\mu,\mu')
\]
are legal because \(j,m\) belong to the first physical row and \(r,m'\) to the second.

This note records a stronger exact fact:

> those three frequencies are purely separable left/right gauges, hence they are completely invisible to every singular-value / Schatten upper.

Therefore no Schatten argument can recover the Fourier-selection loss paid in those coordinates by averaging over them.

---

## 1. Exact diagonal-unitary factorization

On one fixed physical one-key bin define the ungauged mixed matrix
\[
K_{\xi,\chi}(E,F)
=
\sqrt{w_Ew_F}\,a(E,F)\,
e_q(\xi H(E,F))\chi(V(E,F)),
\tag{1}
\]
with the original weights and static physical mask.

For the first row \(E\), define
\[
u_{\eta,\mu}(E)
=
e_q(\eta j(E)+\mu m(E)).
\tag{2}
\]
For the second row \(F\), define
\[
v_{\eta,\mu'}(F)
=
e_q(\eta r(F)+\mu' m'(F)).
\tag{3}
\]

Let
\[
D^L_{\eta,\mu}
=
\operatorname{diag}_E u_{\eta,\mu}(E),
\qquad
D^R_{\eta,\mu'}
=
\operatorname{diag}_F v_{\eta,\mu'}(F).
\tag{4}
\]
Both are unitary.

Since
\[
\eta(j+r)+\mu m+\mu'm'
=
(\eta j+\mu m)+(\eta r+\mu'm'),
\]
the fully gauged matrix is exactly
\[
\boxed{
K_{\xi,\chi;\eta,\mu,\mu'}
=
D^L_{\eta,\mu}\,
K_{\xi,\chi}\,
D^R_{\eta,\mu'}.
}
\tag{5}
\]

No approximation, residue choice or support enlargement is involved.

---

## 2. Every Schatten norm is identical

For every \(1\le s\le\infty\),
\[
\boxed{
\|K_{\xi,\chi;\eta,\mu,\mu'}\|_{S_s}
=
\|K_{\xi,\chi}\|_{S_s}.
}
\tag{6}
\]

In particular,
\[
\boxed{
\|K_{\xi,\chi;\eta,\mu,\mu'}\|_{S_4}^4
=
\|K_{\xi,\chi}\|_{S_4}^4
}
\tag{7}
\]
for all \(q^3\) gauge choices.

Thus
\[
\mathbb E_{\eta,\mu,\mu'}
\|K_{\xi,\chi;\eta,\mu,\mu'}\|_{S_4}^4
=
\|K_{\xi,\chi}\|_{S_4}^4.
\tag{8}
\]

There is no additional Fourier saving hidden in these three frequencies.

---

## 3. Rectangle expansion shows the same cancellation directly

Expand the fourth Schatten moment. Every contributing matrix rectangle has the schematic phase
\[
K(E_0,F_0)
\overline{K(E_1,F_0)}
K(E_1,F_1)
\overline{K(E_0,F_1)}.
\]

The left gauge contributes
\[
u(E_0)\overline{u(E_1)}
u(E_1)\overline{u(E_0)}
=1,
\]
and the right gauge contributes
\[
v(F_0)\overline{v(F_0)}
v(F_1)\overline{v(F_1)}
=1.
\]

Therefore averaging in \(\eta,\mu,\mu'\) imposes **no new equation** on a Schatten rectangle. This is the physical reason for (6).

By contrast, the nonseparable additive phase \(e_q(\xi H(E,F))\) does survive the rectangle and its \(\xi\)-average imposes the genuine additive rectangle equation. The multiplicative character can likewise see a nonseparable multiplicative checkerboard relation.

So the spectral coordinates split sharply into

- **visible:** \(\xi H\), \(\chi(V)\), native B09 holonomy, full-frequency Gram data;
- **invisible gauges:** \(\eta(j+r)\), \(\mu m\), \(\mu'm'\).

---

## 4. Why the lower nevertheless pays for the gauges

The positive one-key table is indexed by
\[
(m,m',S,h,v),
\qquad S=j+r.
\]

To turn that nonnegative table into one scalar signed coefficient, the existing Parseval proof Fourier-transforms in all displayed coordinates. The three gauge transforms are what align different
\[
(m,m',S)
\]
cells into one scalar mode.

That alignment costs Fourier entropy even though the resulting phases do not strengthen the spectral upper.

This explains the mismatch in
spectral-same-q-exponent-and-entropy-obstruction.md:

- the lower pays a four-dimensional effective-support budget;
- three of those dimensions are diagonal-unitary gauges;
- the Schatten upper only sees the genuinely nonseparable additive/multiplicative geometry.

Hence attempting to strengthen the upper by simply averaging over the three gauge frequencies is provably sterile.

---

## 5. Exact implication for a future transfer

A useful positive-to-signed theorem must avoid choosing
\[
(\eta,\mu,\mu')
\]
as scalar modes before applying the spectral operator.

The natural target is vector-valued.

Let
\[
\mathsf H_{\rm gauge}
=
\ell^2\{(m,m',S)\}
\]
with the **actual weighted positive cells**, not a copied uniform direct sum.

For each genuine nonseparable mode \((\xi,\chi)\), form a vector-valued signed object
\[
\mathbf F_{\xi,\chi}
\in
\mathsf H_{\rm gauge}
\]
whose \((m,m',S)\)-coordinate is the signed sum over the corresponding physical cell.

Then one needs a lower of the form
\[
\boxed{
\mathbb E_{\xi,\chi}
\|\mathbf F_{\xi,\chi}\|_{\mathsf H_{\rm gauge}}^2
\gtrsim
\text{target-scale positive scalar excess},
}
\tag{9}
\]
or an amplified version compatible with the already-proved Hilbert-valued CP35 theorem.

Only after that lower is established should one use the nonseparable operator upper. Fourier-transforming \(\mathsf H_{\rm gauge}\) and selecting one scalar gauge mode is optional and, at current exponents, harmful.

---

## 6. Compatibility with the native full-frequency route

This is exactly the same proof-order lesson already obtained on the native B09 branch:

- keep actual outer / row / carry / auxiliary labels as Hilbert coordinates;
- apply the genuine shared nonseparable projector/Gram before positive collapse;
- treat separable phases as norm-one diagonal decorations;
- never count them as a second saving.

The new point here is that the one-key auxiliary lower has **three explicitly identifiable gauge dimensions** which must be retained vectorially if this route is to improve.

---

## 7. Strong no-go

The following strategy cannot work:

1. extract \((\eta,\mu,\mu')\) by Fourier pigeonholing;
2. use the one-key mixed Schatten theorem;
3. average over those same gauge frequencies to try to refund the pigeonhole loss.

Step 3 is exactly equal to doing nothing by (8).

Therefore the current same-\(q\) route needs a genuinely new vector-valued positive lower or an arithmetic compression of the \((m,m',S)\) positive cells. No rearrangement of the existing Schatten average can supply that refund.

**Main scalar eighth remains OPEN.**
