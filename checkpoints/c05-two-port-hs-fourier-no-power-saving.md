# C05 checkpoint 10 — two-port HS boundary Fourier is only unitary; it cannot replace the physical voltage projector

**Status: PROVED sharp operator no-go. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

Main now factors the weighted common-boundary carrier exactly as
\[
M=XDY,
\qquad
\Theta_{\rm all}=\|M\|_{HS}^2.
\]

This removes prefix replication from the *representation* of the carrier and
suggests a direct portwise attack:

1. keep the common-boundary coordinate;
2. Fourier transform it;
3. retain the one physical B09 character;
4. use C05's fixed-source bounded \((\text{boundary},\theta)\)-fibre.

The resulting transform is valid, but it gives **no power saving**.

The boundary Fourier transform contributes only the unitary
\(p^{-1/2}\) normalization.  The unique multiplicative-character transform
contributes only the unitary \((p-1)^{-1/2}\) normalization.  Double
orthogonality therefore reorganizes the edge coefficient energy into the
joint cells
\[
(\text{boundary},\theta)
\]
and a bounded cell fibre gives only an \(O(1)\) operator norm.

This is sharp already for a matching/injective-label family.

Hence the direct HS representation does **not** manufacture the extra
\(p^{-1/2}\) amplitude factor needed for the physical voltage theorem's
\(p^{-1}\) squared-energy gain.

That extra factor comes only from a genuine amplitude-level projector
\[
\frac1p\sum_\xi e_p(\xi\mathcal V)
\]
after a physical prefix fixes the closing voltage (or from an equivalent
existing scalar projector).

So:

\[
\boxed{
\text{two-port HS factorization removes artificial prefix copying,}
}
\]
but
\[
\boxed{
\text{it does not eliminate the fixed-edge book / projector problem.}
}
\]

---

## 1. Abstract one-port state

Fix one full center record \(r\), retained as an orthogonal Hilbert
coordinate.

Let \(\mathcal E(r)\) be the physical edges in one port.  Each edge \(e\)
has:

- a boundary coordinate
  \[
  a(e)\in\mathbf F_p;
  \]
- the actual nonzero shared B09 quotient phase
  \[
  \nu(e)=\lambda(e)/\mu(e)\in\mathbf F_p^\times;
  \]
- an arbitrary Hilbert-valued coefficient
  \[
  z_e\in\mathcal H.
  \]

C05's all-row rooted fibre theorem gives, on the appropriate physical
chart,
\[
\boxed{
\#\{e\in\mathcal E(r):
a(e)=a,\ \nu(e)=\nu\}
\le C\,M^{o(1)}
}
\tag{1}
\]
with an absolute constant \(C\).  Using the fixed-gap version one may take
\(C=5\); using a slightly different physical port convention only changes
the absolute constant.

The exact value of \(C\) is irrelevant below.

---

## 2. The natural portwise Fourier/character transform

Define
\[
\boxed{
\mathcal F_{\chi,\xi}
=
\frac1{\sqrt{p(p-1)}}
\sum_{e\in\mathcal E(r)}
z_e\,
\chi(\nu(e))\,
e_p(\xi a(e)).
}
\tag{2}
\]

This is the normalization naturally supplied by:

- unitary additive Fourier transform in the boundary variable;
- unitary multiplicative Fourier transform in the one actual character
  variable.

No physical voltage delta has been inserted.

Orthogonality gives the exact identity
\[
\boxed{
\sum_{\chi,\xi}
\|\mathcal F_{\chi,\xi}\|_{\mathcal H}^2
=
\sum_{a,\nu}
\left\|
\sum_{\substack{e:\\a(e)=a\\\nu(e)=\nu}}
z_e
\right\|_{\mathcal H}^2.
}
\tag{3}
\]

By (1),
\[
\boxed{
\sum_{\chi,\xi}
\|\mathcal F_{\chi,\xi}\|^2
\le
C\,M^{o(1)}
\sum_e\|z_e\|^2.
}
\tag{4}
\]

This is a bounded Bessel map, but there is no factor \(p^{-1}\).

---

## 3. Sharpness: injective cells give exact norm one

Assume every edge has a distinct joint label
\[
(a(e),\nu(e)).
\]

Then every cell on the right side of (3) contains one edge, so
\[
\boxed{
\sum_{\chi,\xi}
\|\mathcal F_{\chi,\xi}\|^2
=
\sum_e\|z_e\|^2.
}
\tag{5}
\]

Thus the normalized transform has exact norm \(1\) on this legal family.

No theorem based only on:

- common-boundary Fourier;
- one physical character;
- bounded/injective \((a,\nu)\)-fibre;

can improve (4) to
\[
p^{-1+o(1)}\sum_e\|z_e\|^2.
\]

This is the operator version of the matching controls already known
throughout the project.

---

## 4. Why the physical voltage theorem has an extra factor

On a genuine fixed-prefix zero-voltage branch, the scalar amplitude contains
the projector
\[
\boxed{
1_{\{\mathcal V=0\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p(\xi\mathcal V).
}
\tag{6}
\]

The Fourier coefficient therefore carries \(1/p\) **before squaring**.

After also normalizing the one character, the physical one-edge transform
has scale
\[
\boxed{
\frac1{p\sqrt{p-1}},
}
\tag{7}
\]
rather than the unitary scale
\[
\frac1{\sqrt{p(p-1)}}.
\tag{8}
\]

The ratio between (7) and (8) is exactly
\[
p^{-1/2}.
\]

After squaring, this is the desired extra
\[
\boxed{p^{-1}}
\tag{9}
\]
in the shared-character × voltage Hilbert energy.

C05 checkpoint 09 proves that this physical transform is now row-global:
the joint true-voltage/quotient-phase cell has absolute fibre.

But (6), not bounded fibre, is the source of (9).

---

## 5. The common-boundary HS square does not contain (6) on one port

The two-port identity
\[
\Theta_{\rm all}
=
\sum_{a,b}|M(a,b)|^2
=
\|XDY\|_{HS}^2
\]
already contains equality of two boundary pairs when the square is expanded.

Fourier transforming \(a\) or \(b\) is simply Parseval:
\[
\sum_a|f(a)|^2
=
\frac1p\sum_\xi|\widehat f(\xi)|^2.
\]

This \(1/p\) is exactly balanced by the size \(p\) of the Fourier family.
It is the squared form of the unitary \(p^{-1/2}\) normalization in (2).

It is **not** the amplitude projector (6).

Therefore the proposed direct portwise operation on \(XDY\) cannot inherit
the physical voltage theorem's extra \(p^{-1}\) merely because the carrier
is an HS square.

---

## 6. Consequence for prefix replication

Main's HS factorization proves an important positive fact:

> prefix replication is not necessary to *represent* the weighted
> common-boundary carrier.

The present checkpoint proves the complementary negative fact:

> a representation without prefixes also removes the amplitude-level
> voltage constraint that supplied the spectral saving.

To use the \(p^{-1}\) theorem, one still needs a decomposition in which the
rest of a physical closed word fixes the selected edge's target voltage.
That is precisely the fixed-prefix/closing-edge viewpoint.

Hence C01's packing/book dichotomy is not an artifact that can simply be
discarded after the HS factorization.

---

## 7. Exact remaining alternatives

For the zero-voltage common-boundary mass, one must now do one of:

1. **low prefix load:** extract a large crossed-edge-disjoint family, so a
   physical prefix can be retained with no copy norm, then apply C05
   checkpoint 09's row-global \(O(1)/p\) theorem;

2. **high prefix load:** analyze the fixed-crossed-edge return book
   structurally and bound its weighted mass;

3. find a different scalar identity that supplies an amplitude-level
   projector comparable to (6) while remaining in the unflattened two-port
   operator.

The direct boundary-Fourier route alone is exhausted.

---

## 8. Operator threshold

The no-go is sharp enough to locate the missing exponent.

The desired port saving is
\[
n^{-1+o(1)}
\]
at the operator/squared-energy interface.

Since
\[
p=n^{2+o(1)},
\]
the genuine projector contributes
\[
p^{-1/2}=n^{-1+o(1)}
\]
at amplitude level.

The unitary HS transform contributes
\[
1
\]
at amplitude level.

Thus the entire missing exponent in the direct two-port route is exactly the
extra \(p^{-1/2}\) amplitude normalization.

No further constant-fibre improvement can repair that exponent.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
