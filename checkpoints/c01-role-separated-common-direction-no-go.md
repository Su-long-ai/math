# C01 no-go — CP73/Young criticality does not force same-record overlap of the two structured port populations

**Status: PROVED abstract sharpness model for the corrected common-direction checkpoint. Scalar eighth remains OPEN.**

The corrected checkpoint
\`c01-single-common-direction-both-ports.md\`
leaves the possible successor:

> perhaps the same CP73 double-correlation mass forces the large
> \(H\)-controlled left and right marginal record sets to overlap on
> \(K^{1-o(1)}\) actual outer records.

This is false at the level of the current operator/combinatorial inputs.

There is an exact model with

- one \(K\)-record outer book;
- point fibres equal to one;
- left and right marginal label sets both supported on translates of the
  **same** low-doubling direction;
- local word Young energy at the critical \(K^3\) scale;
- CP70/73 translated-correspondence energy at the critical scale;
- but the physical record sets carrying the left and right structured
  marginals are disjoint.

Thus no same-record overlap theorem can follow from

- near-maximal word convolution energy;
- near-maximal one-port cross energies;
- bounded all-boundary label fibres;
- or a common approximate direction

alone.

Any overlap conclusion must use an additional physical theorem about the
actual deterministic outer-role sets \(L_{r,r'}\), \(R_{r,r'}\) in the
synchronized exact-\(h\) CRT strip.

---

## 1. Abstract book and common direction

Let \(K=2m\).

Take one abstract outer-record book
\[
\mathcal B
=
\mathcal B_L\sqcup\mathcal B_R,
\qquad
|\mathcal B_L|=|\mathcal B_R|=m.
\tag{1}
\]

Let \(G\) be any finite abelian group containing a subgroup
\[
H\le G,
\qquad
|H|=m.
\tag{2}
\]

For example one may take
\[
G=C_m\times C_m
\]
for the abstract model.  The ambient group is not meant to imitate every
arithmetic feature of \(G_q\); only the operator hypotheses currently used
in CP70/73 matter here.

Choose bijections
\[
\lambda_L:\mathcal B_L\to H,
\qquad
\lambda_R:\mathcal B_R\to H.
\tag{3}
\]

Every occupied physical-label cell therefore has point fibre exactly one.

---

## 2. Role-separated outer sets

For every center-pair state \(e\), declare
\[
L_e=\mathcal B_L,
\qquad
R_e=\mathcal B_R.
\tag{4}
\]

Thus
\[
|L_e|=|R_e|=m=K/2=K^{1-o(1)},
\]
but
\[
\boxed{
L_e\cap R_e=\varnothing.
}
\tag{5}
\]

Assign the one-port labels
\[
\ell_e(s)=x_e\,\lambda_L(s),
\qquad
s\in\mathcal B_L,
\tag{6}
\]
and
\[
\rho_e(u)=y_e\,\lambda_R(u),
\qquad
u\in\mathcal B_R,
\tag{7}
\]
for arbitrary center-dependent translations
\[
x_e,y_e\in G.
\]

Both port images are translates of the same exact subgroup \(H\).

So the marginal structured directions are perfectly commensurate, but are
carried by disjoint record populations.

---

## 3. One center-pair word distribution is Young-critical

The word label on one outer pair is
\[
\Lambda_e(s,u)
=
\ell_e(s)\rho_e(u)
=
x_ey_e\,\lambda_L(s)\lambda_R(u).
\tag{8}
\]

For each
\[
h\in H,
\]
the number of ordered pairs
\[
(s,u)\in\mathcal B_L\times\mathcal B_R
\]
with
\[
\lambda_L(s)\lambda_R(u)=h
\]
is exactly \(m\).

Hence the word measure is
\[
\sigma_e
=
m\,1_{x_ey_eH}.
\tag{9}
\]

Its total word mass is
\[
\|\sigma_e\|_1=m^2\asymp K^2,
\]
and
\[
\boxed{
\|\sigma_e\|_2^2
=
|H|m^2
=
m^3
\asymp K^3.
}
\tag{10}
\]

Thus the local Young bound is saturated at the exponent scale.

The outer-role sets remain disjoint.

---

## 4. CP70 cross inner product is also critical

Choose two center-pair states
\[
e_0,\ f
\]
with
\[
x_{e_0}y_{e_0}H
=
x_fy_fH.
\tag{11}
\]

Then
\[
\sigma_{e_0}
\]
and
\[
\sigma_f
\]
are the same translated subgroup measure, so
\[
\boxed{
\langle\sigma_{e_0},\sigma_f\rangle
=
m^3
\asymp K^3.
}
\tag{12}
\]

This is exactly the CP73 near-maximal cross-inner-product scale.

---

## 5. Broad double-large shifts occur automatically

The left correlation shifts lie in
\[
x_{e_0}x_f^{-1}H.
\]

For every
\[
a\in x_{e_0}x_f^{-1}H,
\]
translation by \(a\) maps the left subgroup coset of \(f\) bijectively onto
the anchor left coset.  Therefore
\[
\boxed{
A_{e_0,f}(a)=m.
}
\tag{13}
\]

Likewise the right critical shifts are
\[
y_{e_0}y_f^{-1}H.
\]

Condition (11) is exactly
\[
x_{e_0}x_f^{-1}H
=
\left(y_{e_0}y_f^{-1}H\right)^{-1}
\]
up to the harmless orientation convention.

Hence there are
\[
\boxed{
m=K^{1-o(1)}
}
\tag{14}
\]
shifts \(a\) for which simultaneously
\[
A_{e_0,f}(a)=B_{e_0,f}(a)=m.
\tag{15}
\]

So the broad-\(a\) terminal inverse is saturated exactly.

---

## 6. One-port self-energies are near maximal

Each one-port support is one coset of \(H\), so
\[
E_G(\ell_e(L_e))
=
E_G(\rho_e(R_e))
=
|H|^3
=
m^3
\asymp
K^3.
\tag{16}
\]

Thus C03 CP114/115's anti-Sidon/low-doubling inverse is also saturated.

Again,
\[
L_e\cap R_e=\varnothing.
\]

---

## 7. Consequence

This model simultaneously satisfies every purely operator-level feature now
used in the terminal route:

\[
\boxed{
\begin{array}{l}
|L_e|,|R_e|=K^{1-o(1)},\\
\text{one-port point fibres}=1,\\
\text{common low-doubling direction }H,\\
\text{word Young energy}=K^{3-o(1)},\\
\text{center-pair cross inner product}=K^{3-o(1)},\\
|\mathcal A_{\rm crit}|=K^{1-o(1)},\\
A(a),B(a)=K^{1-o(1)}.
\end{array}
}
\tag{17}
\]

But the two structured physical record populations are completely disjoint.

Therefore
\[
\boxed{
\text{CP73 criticality does not force same-record companion overlap.}
}
\tag{18}
\]

The proposed overlap theorem in the correction checkpoint cannot be proved
without additional physical strip arithmetic.

---

## 8. Correct terminal object

The legitimate terminal physical object is now role-separated.

For \(K^{1-o(1)}\) center-pair partners \(f\), there are

- a left record subset
  \[
  \mathcal S_f^L\subset L_f,
  \qquad
  |\mathcal S_f^L|=K^{1-o(1)},
  \]
  whose labels lie in \(K^{o(1)}\) translates of one fixed \(H\);

- a right record subset
  \[
  \mathcal S_f^R\subset R_f,
  \qquad
  |\mathcal S_f^R|=K^{1-o(1)},
  \]
  with the same property;

- no justified lower bound on
  \[
  |\mathcal S_f^L\cap\mathcal S_f^R|.
  \]

The word operator uses the Cartesian reservoir
\[
\mathcal S_f^L\times\mathcal S_f^R,
\]
so physical disjointness of the two role populations is harmless to the
operator unless the synchronized strip supplies an additional relation.

---

## 9. Highest-value successor

Do not pursue same-record overlap as an operator theorem.

Instead use exact strip arithmetic **rolewise**.

A sufficient next result is:

> on one fixed role of a synchronized exact-\(h\), fixed-p-row, root-private
> strip, a \(K^{1-o(1)}\)-sized physical outer-record subset whose genuine
> one-port labels lie in \(K^{o(1)}\) translates of one fixed
> \(K^{1+o(1)}\)-sized low-doubling direction \(H\) must either
> 
> 1. concentrate on a paid bounded-degree exact score/lift carrier; or
> 2. exhibit fixed-power label expansion.

Because the same \(H\) controls both roles, proving this theorem on **either**
role is enough.

A counterfamily must realize the subgroup model while also respecting the
same exact nonzero \(h\), fixed p-row pair, CRT lift sequence and root
privacy.  No such physical counterfamily is currently known.

No global STATUS.md / HANDOFF.md edit is made.
