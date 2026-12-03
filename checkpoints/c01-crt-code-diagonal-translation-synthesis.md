# C01 checkpoint — exact C02 code pairs on a complete CRT book lie on diagonal translates

**Status: PROVED structural restriction on code synthesis. Scalar eighth remains OPEN at the physical signed/relative-label coupling.**

The complete synchronized CRT book already retains the genuine C02 cross-code
at constant loss.

This checkpoint records an additional exact structure that is special to
the same-level complete book and is absent from an arbitrary coherent
code-pair model:

> the full C02 code is an exact difference of a single-record potential.
> Therefore, for fixed outer records \((s,u)\), the two port codes of a
> varying center \(r\) move by one common translation.  They are not two
> independent code coordinates.

This reduces the code-pair synthesis geometry from an arbitrary subset of
\(\mathcal K\times\mathcal K\) to one diagonal translate of a
single-record code set.

---

## 1. Single-record code potential

On one fixed nonzero exact level \(D\), use the C02/A02 coordinates
\[
\Psi(q),\qquad \Sigma(q),\qquad \Tau(q).
\]

Define
\[
\boxed{
\mathcal C(q)
=
\bigl(-\Psi(q),\Sigma(q),\Tau(q)\bigr).
}
\tag{1}
\]

For two same-\(D\) records \(q,q'\), C02 defines
\[
\lambda(q,q')
=
\bigl(
J(q,q'),\,
\Delta\Sigma(q,q'),\,
\Delta\Tau(q,q')
\bigr),
\tag{2}
\]
where
\[
J(q,q')=\Psi(q)-\Psi(q'),
\]
\[
\Delta\Sigma=\Sigma(q')-\Sigma(q),
\qquad
\Delta\Tau=\Tau(q')-\Tau(q).
\]

Therefore exactly
\[
\boxed{
\lambda(q,q')
=
\mathcal C(q')-\mathcal C(q).
}
\tag{3}
\]

So the complete C02 code is a three-dimensional coboundary.

This is stronger than antisymmetry:
\[
\lambda(q',q)=-\lambda(q,q').
\]

It also gives the exact cocycle identity
\[
\boxed{
\lambda(q_0,q_2)
=
\lambda(q_0,q_1)+\lambda(q_1,q_2)
}
\tag{4}
\]
whenever all three records lie on the same exact level.

---

## 2. The single-record code has absolute physical fibre

C02 checkpoint 06 proves that on fixed \(D\),
\[
(\Psi,\Sigma,\Tau)
\]
has residue fibre at most \(16\).

Changing the sign of \(\Psi\) does not alter the fibre. Hence
\[
\boxed{
\#\{q:
D(q)=D,\ \mathcal C(q)=x\}
\le16
}
\tag{5}
\]
at residue level, and only \(M^{o(1)}\) after literal physical provenance is
restored.

Thus a \(K\)-leaf same-level physical book contains
\[
\boxed{
K/M^{o(1)}
}
\tag{6}
\]
distinct single-record code values.

---

## 3. Fixed outer pair: the two port codes are a diagonal translate

Let
\[
\mathcal B
\]
be the root-private same-level CRT book.

Fix two distinct outer leaves
\[
s,u\in\mathcal B.
\]

For a varying center
\[
r\in\mathcal B\setminus\{s,u\},
\]
the deterministic two-port walk carries the exact C02 code pair
\[
\sigma_r=\lambda(r,s),
\qquad
\tau_r=\lambda(r,u).
\]

By (3),
\[
\sigma_r
=
\mathcal C(s)-\mathcal C(r),
\tag{7}
\]
\[
\tau_r
=
\mathcal C(u)-\mathcal C(r).
\tag{8}
\]

Subtract:
\[
\boxed{
\tau_r-\sigma_r
=
\mathcal C(u)-\mathcal C(s)
=
\lambda(s,u),
}
\tag{9}
\]
which is completely independent of the center \(r\).

Therefore all code-pair states for this outer pair lie on the one affine
diagonal
\[
\boxed{
\{(\sigma,\sigma+\lambda(s,u))\}.
}
\tag{10}
\]

No arbitrary two-dimensional code-pair menu occurs.

---

## 4. Center change translates both port codes by the same amount

Take two centers
\[
r,r'\in\mathcal B.
\]

By (7)--(8),
\[
\sigma_{r'}-\sigma_r
=
\mathcal C(r)-\mathcal C(r'),
\]
and
\[
\tau_{r'}-\tau_r
=
\mathcal C(r)-\mathcal C(r').
\]

Thus
\[
\boxed{
\sigma_{r'}-\sigma_r
=
\tau_{r'}-\tau_r
=
-\lambda(r,r').
}
\tag{11}
\]

So a common-boundary two-walk word with fixed outers has an exact
**synchronized code shift**
\[
\delta_{r,r'}
=
-\lambda(r,r')
\tag{12}
\]
which acts identically on both ports.

This is a deterministic physical relation, not a Fourier projector.

---

## 5. Fixed code shift is matching-like on the center book

Fix
\[
\delta.
\]

For one center \(r\), equation
\[
\delta
=
\mathcal C(r)-\mathcal C(r')
\]
prescribes
\[
\mathcal C(r')
=
\mathcal C(r)-\delta.
\]

By (5), this leaves at most
\[
16M^{o(1)}
\]
physical choices of \(r'\).

Therefore the directed graph
\[
r\longrightarrow r'
\quad\text{with}\quad
\delta_{r,r'}=\delta
\]
has two-sided degree
\[
M^{o(1)}.
\tag{13}
\]

On a \(K\)-leaf book,
\[
\boxed{
\#\{(r,r'):
\delta_{r,r'}=\delta\}
\le
M^{o(1)}K.
}
\tag{14}
\]

Hence the code-shift multiplicity is matching-scale, not \(K^2\).

---

## 6. Code-shift energy on one outer pair

Let
\[
m(\delta)
=
\#\{(r,r')\in\mathcal B^2:
r\ne r',\ \delta_{r,r'}=\delta\}.
\]

Then
\[
\sum_\delta m(\delta)
\le K^2
\]
and by (14)
\[
\max_\delta m(\delta)
\le M^{o(1)}K.
\]

Therefore
\[
\boxed{
\sum_\delta m(\delta)^2
\le
M^{o(1)}K^3.
}
\tag{15}
\]

The universal \(K^4\) bound for an arbitrary color on center pairs is thus
improved by one full factor \(K\) for the **actual exact C02 shift**.

This saving is purely deterministic and costs no spectral normalization.

---

## 7. Exact cross-code condition becomes an outer-record condition

For the two ports of one center,
\[
\sigma_r=\tau_r
\]
if and only if, by (9),
\[
\mathcal C(s)=\mathcal C(u).
\]

Thus the C02 cross-code condition
\[
\sigma_r\ne\tau_r
\]
is independent of the center once the outer pair is fixed:
\[
\boxed{
\sigma_r\ne\tau_r
\iff
\mathcal C(s)\ne\mathcal C(u).
}
\tag{16}
\]

Since one single-record code value has only \(M^{o(1)}\) leaves, the number
of same-code outer pairs in a polynomial \(K\)-book is only
\[
M^{o(1)}K,
\]
compared with
\[
K^2
\]
total ordered outer pairs.

This recovers the earlier cross-code retention theorem from the stronger
cocycle picture.

---

## 8. Consequence for the C08 sharp abstract code model

The generic C08 code-synthesis obstruction allows arbitrary coherent
participation of many code pairs
\[
(\sigma,\tau).
\]

On the synchronized CRT complete book, fixed outers force
\[
\tau-\sigma=\lambda(s,u)
\]
and varying centers only translate both coordinates together.

Therefore an abstract model whose sharpness requires independent motion of
\(\sigma\) and \(\tau\) is not a faithful extremizer for this carrier.

This does **not** make the code an orthogonal frequency.

The remaining physical operator may still sum coherently along the diagonal
translate (10).

What is now proved is the exact structural restriction:
\[
\boxed{
\text{complete-book code synthesis is diagonal-translation synthesis.}
}
\tag{17}
\]

---

## 9. Interaction with the physical relative label

A common-boundary two-walk word with centers \(r,r'\) and fixed outers
\((s,u)\) carries simultaneously

- the physical relative B04/B09 label
  \[
  (H,\nu);
  \]
- the exact code shift
  \[
  \delta=-\lambda(r,r').
  \]

For fixed \(\delta\), the center-pair graph already has
\(M^{o(1)}\) degree by (13).

Thus any power-large physical relative-label cell must arise through
coherent synthesis over **many distinct exact code shifts**.

This is now a precise broad-code inverse statement on the complete book,
not merely a support heuristic.

---

## 10. Successor

The next strictness target should keep
\[
(H,\nu,\delta)
\]
together long enough to use (13)--(15), but must not declare \(\delta\) an
independent Fourier coordinate.

Two valid outcomes are:

1. prove bounded incidence between the physical relative label \((H,\nu)\)
   and the synchronized code shift \(\delta\), so that the \(K\)-saving in
   (15) survives after forgetting \(\delta\); or
2. show that coherent merging of \(K^{\Omega(1)}\) distinct \(\delta\)'s
   forces one of the already-paid bounded-degree exact carriers.

No further fixed-code local fibre theorem is needed.
