# Adversarial verifier — rooted double-nontrivial energy need not land on the bad operator mode

**Audited branch:** latest five-root padded route through
\`five-root-rooted-positive-to-joint-spectrum.md\` / head
\`567983fb3f785348d1a63b6add41bbe7e83e1c63\`.

**Status:** the new rooted positive-to-double-nontrivial transfer is correct.
It still does not contradict a power-large joint operator by itself.  There is
an exact abstract model satisfying

- atom weight \(n^{-2}\);
- rooted joint-label fibre \(1\);
- fixed voltage fibre \(1\);
- fixed quotient fibre \(O(1)\);
- reverse weighted load \(1\);
- \(V_{\rm mix}=(1-o(1))Q\);

while one fixed nonprincipal character supports a whole orthogonal family of
operator modes of norm \(1\), larger than the target \(n^{-1}\) by a factor
\(n\).

The reason is **spectral-mode alignment**: the positive rooted Fourier energy
can live in double-nontrivial modes different from the singular mode which
causes the operator norm.

This makes the branch's remaining global comparison a genuine theorem, not
a final normalization formality.

---

## 1. Model at the historical first-prime scale

Let \(p\) be an odd prime and write
\[
n=p^{1/2}
\]
at exponent level, so
\[
p=n^{2+o(1)}.
\]

Take
\[
\mathcal X=\mathcal Y=\mathbf F_p
\]
with uniform state weights
\[
\omega_x=\omega_y=p^{-1}=n^{-2}.
\tag{1}
\]

Use the complete relation
\[
E=\mathcal X\times\mathcal Y.
\]

For the shift
\[
z=y-x\in\mathbf F_p
\]
define the additive voltage
\[
\zeta(x,y)=z.
\tag{2}
\]

Let \(\chi_0\) be the quadratic character of
\(\mathbf F_p^\times\).

Choose a map
\[
\nu:\mathbf F_p\to(\mathbf F_p^\times)^2
\]
into the nonzero quadratic residues such that every value has at most three
preimages.  This is possible because the quadratic-residue set has
\((p-1)/2\) elements.

Put
\[
\nu(x,y)=\nu(y-x).
\tag{3}
\]

Then
\[
\boxed{\chi_0(\nu(x,y))=1}
\tag{4}
\]
on every edge.

---

## 2. Every current rooted fibre theorem is satisfied

Fix one source state \(x\).

For one voltage value \(\zeta=z\), there is exactly one target
\[
y=x+z.
\]
Thus
\[
\boxed{\#\{y:\zeta=z\}=1.}
\tag{5}
\]

Since \(\zeta\) already determines \(y\), a joint cell
\[
(\zeta,\nu)
\]
also has fibre \(1\).

For one quotient value \(q\), equation (3) has at most three shifts \(z\),
hence
\[
\boxed{\#\{y:\nu=q\}\le3.}
\tag{6}
\]

This is much stronger than the physical \(O(nM^{o(1)})\) one-coordinate
bounds.

For a fixed output \(y\),
\[
\sum_x\omega_x
=
p\cdot p^{-1}
=
\boxed1,
\tag{7}
\]
matching the all-cross-row reverse-load theorem.

So all local Bessel and zero-slice hypotheses hold with room to spare.

---

## 3. The rooted positive fan transfers almost all energy to the double-nontrivial sector

Fix one root state \(x_*\).  Give every fan leaf its actual edge amplitude
\[
w_y=p^{-1}.
\]

The rooted label measure is
\[
\mu(z,\nu(z))=p^{-1}.
\]

Hence
\[
P=\|\mu\|_1=1,
\qquad
Q=\|\mu\|_2^2=p^{-1}.
\tag{8}
\]

The additive marginals have one leaf each:
\[
S_\zeta=p^{-1}.
\tag{9}
\]

The multiplicative marginal cells have size at most \(3\), so
\[
S_\nu\le3p^{-1}.
\tag{10}
\]

The exact inclusion--exclusion identity therefore gives
\[
\begin{aligned}
V_{\rm mix}
&=
Q-{S_\zeta\over p-1}-{S_\nu\over p}
+{P^2\over p(p-1)}\\
&=
{1\over p}+O(p^{-2}).
\end{aligned}
\tag{11}
\]

Thus
\[
\boxed{
V_{\rm mix}=(1-o(1))Q.
}
\tag{12}
\]

The latest rooted positive-to-spectrum theorem is sharp and fully visible in
this model.

---

## 4. A fixed nonprincipal character nevertheless has norm-one operator modes

For the genuine nonprincipal quadratic character \(\chi_0\),
equation (4) removes the quotient phase.

The joint operator is
\[
(\mathcal A_{\xi,\chi_0}f)(x)
=
{1\over p}
\sum_y e_p(\xi(y-x))f(y).
\tag{13}
\]

Exactly as in the mode-average sharpness example,
\[
\mathcal A_{\xi,\chi_0}
=
{1\over p}u_\xi v_\xi^\ast
\]
with
\[
\|u_\xi\|_2=\|v_\xi\|_2=\sqrt p.
\]

Therefore
\[
\boxed{
\|\mathcal A_{\xi,\chi_0}\|_{2\to2}=1
}
\tag{14}
\]
for every \(\xi\).

For every
\[
\xi\ne0,
\qquad
\chi_0\ne\mathbf1,
\]
this is already a **double-nontrivial** mode.

The target operator scale is only
\[
n^{-1}=p^{-1/2}.
\]

So the model carries a factor-\(n\) excess on a whole orthogonal family of
legal double-nontrivial modes.

---

## 5. The positive rooted lower is orthogonal to those bad modes

On the fixed positive fan, the Fourier coefficient at
\((\xi,\chi_0)\) is
\[
\widehat\mu(\xi,\chi_0)
=
{1\over p}
\sum_{z\in\mathbf F_p}
e_p(\xi z)\chi_0(\nu(z)).
\]

By construction \(\chi_0(\nu(z))=1\), so
\[
\widehat\mu(\xi,\chi_0)
=
{1\over p}
\sum_z e_p(\xi z).
\]

Hence
\[
\boxed{
\widehat\mu(\xi,\chi_0)=0
\qquad(\xi\ne0).
}
\tag{15}
\]

So the positive rooted double-nontrivial energy in (12) is carried entirely
by other multiplicative characters.

The modes \((\xi\ne0,\chi_0)\) which have operator norm \(1\) receive **zero**
positive rooted spectral lower.

This is the precise alignment obstruction.

---

## 6. Why the all-cross-row Bessel upper is still satisfied

The large operators in (14) have mutually orthogonal input singular vectors
as \(\xi\) varies.

Indeed the normalized Fourier vectors form an orthonormal basis, and
\[
{1\over p}
\sum_\xi
\|\mathcal A_{\xi,\chi_0}f\|_2^2
=
p^{-1}\|f\|_2^2.
\tag{16}
\]

After normalizing over all \(p(p-1)\) joint modes, the all-cross-row
mean-square theorem remains at the required
\[
n^{-2}=p^{-1}
\]
scale.

Thus there is no contradiction between

- a sharp Bessel upper;
- a sharp positive-to-double-nontrivial lower;
- and a power-large individual nonprincipal operator.

They are statements about different spectral distributions.

---

## 7. What the missing global comparison must prove

A valid closure needs a lower which is **mode-aware**.

It is not enough to prove
\[
\sum_{\xi\ne0,\chi\ne1}
|\widehat\mu(\xi,\chi)|^2
\gg Q.
\tag{17}
\]

One must connect the positive source to the same spectral blocks in which
the global operator has large singular mass.

Equivalent formulations include:

1. a variational lower using the actual bad singular vector \(f\);
2. a fourth/Schatten moment in the same \((\xi,\chi)\) family;
3. a positive-to-spectrum transfer weighted by the operator's mode energy;
4. an inverse theorem: if the positive energy avoids every bad mode, the
   joint labels lie on a paid carrier.

This is stronger than rooted inclusion--exclusion.

---

## 8. Physical scope

The model is intentionally abstract.

It does not assert that the actual B04/B09 labels of cubic conditional states
can be arranged as (2)--(4).

Its purpose is to separate the remaining logical inputs.

The latest physical one-coordinate fibre theorems kill zero-slice
concentration, but they do not force alignment between

- the positive fan's Fourier energy; and
- the singular directions of the global cross-row operator.

Any physical closure must use additional arithmetic/provenance to establish
that alignment.

---

## 9. Verifier verdict

**SURVIVES**

- rooted positive-to-double-nontrivial transfer;
- all-cross-row joint Bessel;
- joint and one-coordinate fibre theorems.

**FALSE SUFFICIENT INFERENCE**

\[
\boxed{
V_{\rm mix}\gg Q
+
\text{joint Bessel upper}
\Longrightarrow
\text{no power-large nonprincipal operator}.
}
\]

The model (1)--(16) satisfies both premises and still has
\[
\|\mathcal A_{\xi,\chi_0}\|=1.
\]

**LIVE FIVE-ROOT P0**

Prove spectral-mode/singular-vector alignment for the original positive
same-level source, or replace the second-moment comparison by a matched
Schatten/fourth-moment theorem in the same physical joint spectrum.

The unrestricted scalar theorem remains OPEN.
