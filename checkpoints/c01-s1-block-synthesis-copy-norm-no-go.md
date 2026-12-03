# C01 checkpoint — fixed-\(s_1\) common-target fibres do not control coherent \(s_1\)-synthesis

**Status: PROVED operator-typing no-go / sharp copy model. Scalar eighth remains OPEN.**

The literal same-character theorem now proves, for distinct source potential
points and every fixed deterministic target block
\[
(C_d,s_1(d))=(D,\sigma),
\]
that
\[
W_\square(q_0,d)=W_\square(q_1,d)
\]
has only \(O_P(1)\) target residues and physical common-target mass
\(n^{-2+o(1)}\).

That is the correct local \(TT^*\) theorem.

It still does not imply a global \(n^{-2}\) source Gram after \(s_1\) is
forgotten.  The reason is operator-theoretic and sharp:

> a family of individually bounded \(s_1\)-blocks may synthesize coherently
> with the full number of active blocks.

Moreover the factor
\[
\chi(r_1(q)-\sigma)
\]
in the recoupled identity
\[
\chi(W_\square(q,d))
=
\chi(r_1(q)-s_1(d))\chi(\Lambda_q(d))
\]
is, for each fixed \(\sigma\), only a diagonal unitary on the source
coordinate.  Without a theorem coupling the \(\Lambda\)-operators for
different \(\sigma\), these units do not make the block synthesis
orthogonal.

Thus the remaining \(s_1\) problem is genuinely a **cross-block Gram /
copy-norm theorem**, not another fixed-\(s_1\) fibre problem.

---

## 1. Abstract block form

Let
\[
\mathcal H_{\rm src}
\]
be a source Hilbert space and, for
\[
\sigma\in\Sigma,
\]
let
\[
\mathcal H_\sigma
\]
be mutually orthogonal target block spaces.

Write
\[
T_\sigma:\mathcal H_{\rm src}\to\mathcal H_\sigma
\]
for the fixed-\(s_1=\sigma\) analysis operator.

The block-retained map is
\[
\boxed{
T_{\rm dir}x
=
(T_\sigma x)_{\sigma\in\Sigma}
\in
\bigoplus_{\sigma}\mathcal H_\sigma.
}
\tag{1}
\]

Its norm satisfies
\[
\|T_{\rm dir}x\|^2
=
\sum_\sigma\|T_\sigma x\|^2.
\tag{2}
\]

This is the legitimate direct-sum state used by the recoupled forward
Bessel theorem.

The scalar/native output, however, does not retain \(s_1\).  It applies a
synthesis map
\[
J:\bigoplus_\sigma\mathcal H_\sigma\to\mathcal K
\]
which identifies/combines the block outputs.

The actual operator is
\[
\boxed{
T_{\rm sc}=J\,T_{\rm dir}.
}
\tag{3}
\]

A per-block estimate controls \(T_{\rm dir}\).  It does not control
\(\|J\|\).

---

## 2. Sharp repeated-copy model

Take
\[
|\Sigma|=L
\]
and let every block be a copy of one Hilbert space
\[
\mathcal H_\sigma\simeq\mathcal H.
\]

Let
\[
T_\sigma=I_{\mathcal H}
\]
under the copy identification.

Every block has perfect local behaviour:
\[
\boxed{\|T_\sigma\|=1.}
\tag{4}
\]

There is no local multiplicity at all.

Define synthesis by ordinary addition,
\[
J((v_\sigma)_\sigma)
=
\sum_\sigma v_\sigma.
\tag{5}
\]

Then
\[
\|J\|=\sqrt L.
\tag{6}
\]

For every \(x\in\mathcal H\),
\[
T_{\rm dir}x=(x,\ldots,x),
\qquad
\|T_{\rm dir}x\|=\sqrt L\,\|x\|,
\]
while
\[
T_{\rm sc}x
=
Lx.
\]

Hence
\[
\boxed{
\|T_{\rm sc}\|=L.
}
\tag{7}
\]

Thus individually perfect block operators can synthesize with the full
block multiplicity.

No fixed-block common-target theorem can rule out this model.

---

## 3. The same model with an \(n^{-2}\) local gain

Scale every block by
\[
\alpha=n^{-1}.
\]

Then
\[
\|T_\sigma\|^2=n^{-2},
\tag{8}
\]
which is exactly the target-scale **squared** local gain supplied by the
36-target theorem.

But
\[
T_{\rm sc}
=
\alpha L I,
\]
so
\[
\boxed{
\|T_{\rm sc}\|^2
=
L^2n^{-2}.
}
\tag{9}
\]

Even if one normalizes the block-retained map first,
\[
\|T_{\rm dir}\|^2=Ln^{-2},
\]
the final forgetting of the block coordinate can cost another factor \(L\).

Therefore an \(n^{-2}\) fixed-\(s_1\) common-target mass is not itself a
global \(n^{-2}\) operator bound.

---

## 4. Why the native character prefactor is not free orthogonality

The recoupled exact identity is
\[
\chi(W_\square(q,d))
=
\chi(r_1(q)-\sigma)\,
\chi(\Lambda_q(d))
\]
inside the block
\[
s_1(d)=\sigma.
\]

For fixed \(\sigma\), define the diagonal source unitary
\[
(D_{\chi,\sigma}f)(q)
=
\chi(r_1(q)-\sigma)f(q).
\tag{10}
\]

Then the block operator has the schematic form
\[
\boxed{
T_{\chi,\sigma}
=
B_{\chi,\sigma}D_{\chi,\sigma},
}
\tag{11}
\]
where \(B_{\chi,\sigma}\) contains the genuine recoupled label and target
geometry.

Since
\[
\|D_{\chi,\sigma}\|=1,
\]
the blockwise estimate is unchanged.

But different \(\sigma\)'s have different diagonal units.  Unless one proves
a relation among the operators
\[
B_{\chi,\sigma},
\]
there is no identity turning
\[
\sum_\sigma B_{\chi,\sigma}D_{\chi,\sigma}
\]
into an orthogonal direct sum or a Paley convolution.

The repeated-copy model remains possible after arbitrary diagonal units:
take
\[
B_{\chi,\sigma}=U_\sigma D_{\chi,\sigma}^{-1}
\]
with \(U_\sigma\) the same identified isometry into the synthesized output.
Then
\[
B_{\chi,\sigma}D_{\chi,\sigma}=U_\sigma
\]
for every \(\sigma\), and full coherence returns.

So the source diagonal factors alone cannot be counted as a new saving.

---

## 5. Same-character \(TT^*\) shows the same obstruction

After averaging the **one actual character**, the literal common-target
condition for two sources is
\[
W_\square(q_0,d)=W_\square(q_1,d).
\tag{12}
\]

For fixed
\[
(C_d,s_1)=(D,\sigma),
\]
the new algebraic theorem gives \(O_P(1)\) targets.

If \(s_1\) is then forgotten, the Gram kernel is
\[
\boxed{
G(q_0,q_1)
=
\sum_\sigma
G_\sigma(q_0,q_1),
}
\tag{13}
\]
where each \(G_\sigma\) is small pointwise.

There is no sign in (13) coming from character orthogonality: the character
has already been used to impose (12).

Hence a bound
\[
|G_\sigma(q_0,q_1)|
\le
n^{-2+o(1)}
\]
does not prevent
\[
G(q_0,q_1)
\asymp
L\,n^{-2}
\]
if \(L\) active blocks share the same source pair.

This is the exact block-synthesis version of the abstract copy model.

---

## 6. What would actually close the \(s_1\) synthesis

A valid successor must control cross-block coherence itself.

Any one of the following would suffice.

### A. Cross-\(s_1\) source codegree

For every two distinct source states prove
\[
\boxed{
\sum_\sigma
\sum_{\substack{d:\,C_d=D,\ s_1(d)=\sigma\\
W(q_0,d)=W(q_1,d)}}
b_d
\le
n^{-2+o(1)}.
}
\tag{14}
\]

This is strictly stronger than the fixed-\(\sigma\) 36-target theorem.

### B. A genuine operator relation among the \(B_{\chi,\sigma}\)

Show that the family
\[
\{B_{\chi,\sigma}\}_\sigma
\]
has a Bessel/Paley frame bound before synthesis, using an already-present
physical coordinate.

A bare Fourier transform in \(\sigma\) is not enough unless it is already
part of the scalar operator.

### C. Route the coherent branch to the physical theta/voltage carrier

If (14) fails by a power, extract the many \(s_1\)-blocks sharing the same
source pair and convert them into the already-existing root-private
\(C_4\)-theta / multilevel-voltage structure.

This is the structural branch already suggested by the large
\(A_t\ge n^{5/3-o(1)}\) inverse.

---

## 7. Consequence for the current C01 split

The local same-character geometry is now complete:

- fixed \((D,\sigma)\): constant common-target fibre;
- fixed \((q,D,\sigma,\Lambda)\): absolute constant fibre;
- equal-potential source diagonal: separately typed.

The remaining obstruction is not local algebraic multiplicity.

It is exactly
\[
\boxed{
\text{coherent synthesis over the deterministic vertex coordinate }s_1.
}
\]

Therefore no further fixed-\(s_1\), fixed-label, or fixed-source fibre theorem
can close this branch without an explicit cross-block mechanism.

No global STATUS.md or HANDOFF.md edit is made.
