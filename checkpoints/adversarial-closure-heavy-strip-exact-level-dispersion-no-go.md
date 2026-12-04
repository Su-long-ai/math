# Adversarial closure verifier — heavy-strip ledgers allow complete exact-level dispersion below the C04 activation threshold

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** sharp ledger-level countermodel for cross-strip source alignment. This is **not** claimed to be a physical cubic construction. The unrestricted scalar eighth remains OPEN.

The latest A03 heavy-strip upper has a genuine \(K^{-2/3+o(1)}\) saving and survives one shared character, common boundaries and original reciprocal-row weights.

The verifier also proved that one isolated \(K\)-strip can never activate the C04 signed lower, because the C04 threshold requires positive same-level source mass \(S_+\gg n^2\).

A natural next hope is:

> the zero-curl inverse produces so many long strips that, after aggregating strips with the same exact leaf level \(h\), some \(h\) must cross the C04 \(n^2\) threshold.

This does **not** follow from the currently proved strip ledgers.

There is an explicit abstract frozen-array model saturating all of them while spreading the full \(n^{3+\delta}\) zero-curl mass over \(n^{1+\delta}\) different exact levels, each carrying only \(O(n^2)\) strip-square mass.

---

## 1. Parameters

Fix \(0<\delta<1\).

Let

\[
D
\asymp
n^{(1+\delta)/2}
\]

be the number of occupied first-prime rows and let

\[
K
=
\lfloor n/4\rfloor
\]

be the number of common second-prime columns.

Then

\[
D\le n
\]

and

\[
K\le n/2,
\]

so the basic row/column matching capacity constraints from the frozen CRT array are respected at the exponent level.

Take a Sidon set of integer row labels

\[
a_1,\ldots,a_D
\]

of polynomial height, so all nonzero ordered differences

\[
a_i-a_{i'}
\qquad
(i\ne i')
\]

are distinct.

Take arbitrary integer column labels

\[
b_1,\ldots,b_K.
\]

Define the lifted score matrix

\[
\boxed{
s_{ij}=a_i+b_j.
}
\tag{1}
\]

This is an abstract score-lift array, not asserted to equal actual cubic binary scores.

---

## 2. Every row pair is one long exact-level strip

For every ordered pair

\[
i\ne i',
\]

the vertical exact difference is independent of the column:

\[
s_{ij}-s_{i'j}
=
a_i-a_{i'}
=:
h_{ii'}.
\tag{2}
\]

Hence

\[
\boxed{
m_{i,i'}(h_{ii'})=K.
}
\tag{3}
\]

All other \(m_{i,i'}(h)\) vanish.

Because the \(a_i\)'s are Sidon, all ordered nonzero values

\[
h_{ii'}
\]

are distinct up to the chosen directed convention.

Thus the number of occupied exact levels is

\[
\boxed{
H
\asymp
D^2
\asymp
n^{1+\delta}.
}
\tag{4}
\]

---

## 3. The zero-curl square mass has the full excessive scale

Ignoring only constant-order endpoint-conflict deletions, one row-pair strip contributes

\[
\asymp K^2
\]

ordered zero-curl rectangles.

Therefore

\[
Z
\asymp
D^2K^2.
\]

Using the chosen parameters,

\[
\boxed{
Z
\asymp
n^{1+\delta}\,n^2
=
n^{3+\delta}.
}
\tag{5}
\]

This is exactly the full-exponent scale assumed by the heavy-strip inverse.

Every occupied strip is itself polynomially long:

\[
K\asymp n.
\]

So the model is not hiding the mass in short strips.

---

## 4. The one-column incidence ledger also satisfies the proved upper

The total vertical one-column incidence mass is

\[
W
=
\sum_{i\ne i'}\sum_hm_{i,i'}(h)
\asymp
D^2K.
\]

Hence

\[
\boxed{
W
\asymp
n^{1+\delta}n
=
n^{2+\delta}
\le
n^3.
}
\tag{6}
\]

This is consistent with the durable inverse bound

\[
W\le n^3M^{o(1)}.
\]

Likewise the number of occupied cells is

\[
E=DK
\asymp
n^{(3+\delta)/2}
\le
n^2
\tag{7}
\]

for \(\delta<1\).

A column has occupied degree \(D\le n/2\) after adjusting the harmless constant in \(D\), so the column-matching cap is also compatible at the ledger level.

---

## 5. Every exact level remains below the strict C04 threshold

Because the Sidon differences are distinct, one exact level \(h\) receives only one directed row-pair strip.

Its entire unweighted positive pair mass is therefore

\[
\boxed{
S_+(h)
\asymp
K^2
\le
\frac{n^2}{16}.
}
\tag{8}
\]

The C04 signed lower requires

\[
S_+(h)>DK_0n^2
\]

even under perfect phase coherence, with the C04 constants

\[
D,K_0\ge1.
\]

Thus

\[
\boxed{
\Gamma(h)<0
}
\tag{9}
\]

for every occupied exact level.

Adding genuine reciprocal-row factors \(N_g^{-1}\le1\) only decreases \(S_+(h)\).

So the full \(n^{3+\delta}\) zero-curl mass can coexist, at the level of all currently proved strip ledgers, with **zero C04-activating exact level**.

---

## 6. Why the heavy-strip inverse alone cannot prove cross-strip source alignment

The heavy-strip inverse uses only the two scalar ledgers

\[
Z\le\sum m^2
\]

and

\[
W=\sum m\le n^3M^{o(1)}.
\]

The model above saturates their relevant exponents:

\[
\sum m^2
\asymp
n^{3+\delta},
\]

\[
\sum m
\asymp
n^{2+\delta}.
\]

The inverse therefore correctly extracts polynomial strips, but it contains no information forcing two distinct row pairs to share the same exact \(h\).

That missing information is precisely what C04 source alignment needs.

No Cauchy manipulation of \(Z\) and \(W\) alone can create it.

---

## 7. The obstruction is an additive row-plus-column score geometry

The extremal ledger model has the exact form

\[
s_{ij}=a_i+b_j.
\]

All zero-curl rectangles vanish identically because the matrix has additive rank one:

\[
s_{ij}-s_{ij'}-s_{i'j}+s_{i'j'}=0.
\]

At the same time the Sidon row labels make the vertical exact levels maximally dispersed.

Therefore the next physical theorem has a particularly concrete target:

\[
\boxed{
\text{rule out or pay a large genuine cubic CRT submatrix that is approximately/additively }a_i+b_j
\text{ with Sidon row differences.}
}
\tag{10}
\]

This is stronger and more physical than asking merely for repeated \(h\)'s.

---

## 8. Why the genuine cubic input might still exclude the model

The model deliberately does not enforce

\[
s_{ij}=P(x_{ij})+P(w_{ij})
\]

for actual roots from one common set \(A\).

A genuine frozen array also has:

- every row and column is a physical-root matching;
- root/score injectivity at both native primes;
- binary cubic factorization of score differences;
- the p-side centered-product coordinates \(A_j,B_j,W_{jk}\);
- q-side CRT column residues;
- endpoint-disjoint physical roots;
- the broad p-product and q-increment theorems;
- actual common-boundary two-port geometry.

Any one of these may rule out the additive Sidon matrix at full density.

But such a theorem has not yet been supplied by the strip ledgers alone.

---

## 9. Corrected source-alignment successor

The previous verifier successor

> aggregate many strips before C04's first Cauchy

remains necessary but is not sufficient.

A successful theorem must add genuine cubic structure and prove one of:

1. **exact-level recurrence**
   \[
   \exists h:
   \sum_{i\ne i'}m_{i,i'}(h)^2
   \gg n^{2+\eta};
   \]

2. **additive-matrix inverse payment**  
   if the exact \(h\)'s are Sidon-diffuse as above, the occupied cubic score matrix lies on a paid characteristic-zero / finite-field carrier;

3. **cross-level signed amplification**  
   a Hilbert-valued C04 lower which can retain \(h\) as an orthogonal coordinate without requiring one level individually to cross \(n^2\);

4. **joint two-native obstruction**  
   the real \((\tau,W)\) coordinates forbid the additive row-plus-column/Sidon dispersion on a full-exponent root-private array.

---

## 10. Verifier verdict

**FALSE FROM CURRENT LEDGERS**

\[
\boxed{
Z_{\rm live}\ge n^{3+\delta-o(1)}
\Longrightarrow
\exists h\text{ with C04-activating heavy-strip mass}.
}
\]

The additive Sidon matrix (1) is a sharp abstract countermodel.

**LIVE P0**

Use genuine cubic/root-private/two-native structure to rule out or pay this additive exact-level dispersion.

The unrestricted scalar eighth estimate remains OPEN.
