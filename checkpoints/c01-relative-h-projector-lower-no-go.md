# C01 checkpoint — centered native variance does not furnish a relative-H TT* lower for free

**Status: PROVED sharp projection-order no-go. Scalar eighth remains OPEN.**

The current signed inverse is already losslessly localized to one genuine
nonprincipal native product character and one genuine score shift
\[
(\chi_*,\tau_*),\qquad \chi_*\ne 1.
\]
Write the coherent original-row-pair amplitudes as
\[
a_i
=
\frac1{\sqrt{p-1}}
\sum_{c\ne0}\chi_*(c)\,N^i_{\tau_*,c},
\qquad i=(g,h).
\]

C01's angular-book theorem can force
\[
\left|\sum_i a_i\right|^2
\ge K\sum_i|a_i|^2
\]
with polynomial \(K\).

Separately, the new relative native-frame theorem gives a strong **upper**
after a genuine additive voltage frequency is present: fixed physical frame
data plus the actually observed relative voltage \(H_i-H_{i_0}\) have
bounded physical target fibres.

This checkpoint proves that these two facts cannot be connected by a free
positive-to-signed lower. Inserting the genuine relative-\(H\) frequency can
destroy the whole \(K\)-fold angular coherence, and the loss is sharp.

No new projector is introduced; this is a warning about the only legitimate
projector already under discussion.

---

## 1. Exact abstract model of the missing step

Let \(I\) be any finite set of row-pair leaves and attach to every leaf a
complex amplitude \(a_i\) and one physical relative-voltage value
\[
H_i\in\mathbf F_p.
\]

Define the untwisted coherent mass
\[
S_0
:=
\left|\sum_{i\in I}a_i\right|^2.
\tag{1}
\]

If the genuine additive voltage character is inserted before synthesis, the
corresponding family is
\[
S(\xi)
:=
\left|
\sum_{i\in I}a_i e_p(\xi H_i)
\right|^2,
\qquad \xi\in\mathbf F_p.
\tag{2}
\]

Normalized additive Parseval gives the exact identity
\[
\boxed{
\frac1p\sum_{\xi\in\mathbf F_p}S(\xi)
=
\sum_{h\in\mathbf F_p}
\left|
\sum_{i:H_i=h}a_i
\right|^2.
}
\tag{3}
\]

Thus the genuine relative-\(H\) projector measures coherence only **inside
equal-\(H\) fibres**. It does not retain arbitrary angular coherence among
different \(H\)-values.

---

## 2. Sharp loss on an angularly coherent book

Take \(K\le p\) leaves,
\[
I=\{1,\ldots,K\},
\]
equal positive amplitudes
\[
a_i=a>0,
\]
and pairwise distinct physical voltage values
\[
H_1,\ldots,H_K.
\]

Then
\[
\boxed{
S_0=K^2|a|^2.
}
\tag{4}
\]

But every equal-\(H\) fibre contains one leaf, so (3) gives
\[
\boxed{
\frac1p\sum_\xi S(\xi)
=
K|a|^2.
}
\tag{5}
\]

Therefore
\[
\boxed{
S_0
=
K\left(
\frac1p\sum_\xi S(\xi)
\right).
}
\tag{6}
\]

The complete \(K\)-fold angular coherence may be lost when the legitimate
relative-\(H\) projector is inserted.

This model already lies in one open angular sector and one dyadic magnitude
class, so the angular-book conclusion does not prevent it.

---

## 3. The same no-go inside one native product cell

The failure is not caused by varying the native character label.

Fix one nonzero product value
\[
c_0\in\mathbf F_p^\times
\]
and put every leaf in that same native product cell. Then the actual A03
character factor is the common unit
\[
\chi_*(c_0).
\]

Absorb this unit into \(a\). Equations (4)--(6) are unchanged.

Hence even the strongest rooted statement

- one fixed \((\tau_*,c_0)\);
- one actual nonprincipal \(\chi_*\);
- perfectly aligned row-pair amplitudes;

does **not** imply that a polynomial fraction survives after equality of the
physical relative-\(H\) coordinate is imposed.

The rooted-hyperbola parameterization and the true character typing
therefore do not by themselves furnish the missing lower.

---

## 4. Bounded relative-H fibres are an upper input, not a lower input

Suppose a physical theorem gives
\[
\#\{i:H_i=h\}\le D
\tag{7}
\]
for every \(h\), with \(D=M^{o(1)}\) or even \(D=O(1)\).

Then from (3),
\[
\frac1p\sum_\xi S(\xi)
\le
D\sum_i|a_i|^2.
\tag{8}
\]

This is useful for a TT* **upper**.

But (7) gives no reverse inequality comparing the right side of (3) with
the untwisted square (1). The distinct-\(H\) example has \(D=1\) and still
saturates the full \(K\)-loss in (6).

Therefore the new relative-frame theorem
(fixed physical potentials plus relative \(H\) have bounded target fibres)
cannot by itself convert the centered-variance lower into the required
shared-\(\xi\) TT* lower.

Indeed, small fibres make the sharp countermodel more natural rather than
less natural.

---

## 5. Weighted form

The same obstruction is exact for arbitrary nonnegative weights
\(w_i\) and a common phase. Set
\[
a_i=e^{i\theta}w_i.
\]

If the \(H_i\) are distinct, then
\[
S_0
=
\left(\sum_iw_i\right)^2,
\qquad
\frac1p\sum_\xi S(\xi)
=
\sum_iw_i^2.
\tag{9}
\]

Thus the projection-order loss is precisely the effective book size
\[
\boxed{
K_{\rm eff}
=
\frac{(\sum_iw_i)^2}{\sum_iw_i^2}.
}
\tag{10}
\]

This is the same coherence ratio detected by the fixed-character angular
row-book inverse.

Consequently a power-large angular book can lose exactly that same power
when the relative-\(H\) projector is inserted.

---

## 6. What a valid bridge must add

A positive-to-signed bridge now requires at least one genuinely new
statement coupling the **same leaves** before the relative-\(H\) projection.
Any of the following would suffice in principle.

### A. Relative-H concentration on the signed angular book

Prove that for the actual leaves selected at
\((\chi_*,\tau_*)\),
\[
\sum_h
\left|
\sum_{i:H_i=h}a_i
\right|^2
\ge
K^{-o(1)}
\left|\sum_i a_i\right|^2.
\tag{11}
\]

A bounded-fibre theorem is the opposite type of information and does not
imply (11).

### B. An already-present signed H modulation before row synthesis

Show that the exact scalar/A01 expansion producing \(a_i\) already contains
the same physical additive factor
\[
e_p(\xi H_i)
\]
before the row-pair amplitudes are summed. Then localization may be done in
the joint \((\chi,\tau,\xi)\) object by ratio-of-sums, rather than inserting
\(\xi\) afterwards.

This must be an identity/intertwining statement, not a new Fourier
projector.

### C. A nonseparable algebraic coupling between native product phase and H

Prove a weighted operator estimate directly for
\[
i\mapsto
\bigl(\chi_*(c_i),H_i\bigr)
\]
which beats the distinct-\(H\), common-character model on the physical cubic
carrier.

One-port bounded fibres or relative-Sidon geometry alone cannot do this.

---

## 7. Consequence for the current frontier

The recent relative native-frame theorem is still a strong and correctly
typed TT* **upper** input.

What is now ruled out is the shortcut

\[
\text{centered native variance excess}
\Longrightarrow
\text{large relative-H TT* lower}
\]

using only

- the rooted hyperbola / native product label;
- angular coherence at fixed \((\chi_*,\tau_*)\);
- bounded relative-\(H\) physical fibres.

The missing theorem is exactly a **projection-order / joint-localization
bridge** coupling the existing native character to the already-physical
relative voltage before coherent row synthesis.

This matches the dual-prime integer-carry fault line: an \(\ell^1\) scalar
coherence cannot be converted to the available squared/spectral object by
post hoc projection.

No global STATUS.md or HANDOFF.md edit is made.
