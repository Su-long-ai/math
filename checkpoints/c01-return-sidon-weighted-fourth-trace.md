# C01 checkpoint — return-Sidon theta has diagonal weighted return energy and sharp additive S4

**Status: PROVED weighted trace consequence of the physical fixed-order return-Sidon subtheta. Scalar eighth remains OPEN.**

C01 checkpoint \`8759ee5\` gives a common-boundary physical subtheta
\[
\mathcal S=\{F_i\}_{i\in I}
\]
of size
\[
K=n^{\gamma/48-o(1)}
\]
for which, at one fixed Laurent order
\[
2\le m\le17,
\]
all directed nonzero return coefficients
\[
\Delta_{ij}
=
c_m(F_i^{-1}\circ F_j)
=
a_j-a_i,
\qquad i\ne j,
\]
are pairwise distinct.

This checkpoint records the exact weighted analytic consequence.

For arbitrary complex arm coefficients
\[
w_i\in\mathbf C,
\]
define the directed return-colour amplitude
\[
R(\Delta)
=
\sum_{\substack{i\ne j\\
a_j-a_i=\Delta}}
\overline{w_i}w_j.
\]

Then
\[
\boxed{
\sum_{\Delta\ne0}|R(\Delta)|^2
=
\sum_{i\ne j}|w_i|^2|w_j|^2
\le
\left(\sum_i|w_i|^2\right)^2.
}
\tag{1}
\]

Thus the physical higher-return colour has **exactly diagonal weighted
collision energy** on the retained polynomial theta.

Equivalently, for the additive Fourier transform
\[
A(\xi)
=
\sum_i w_i\,e_p(\xi a_i),
\]
one has
\[
\boxed{
\frac1p\sum_{\xi\in\mathbf F_p}|A(\xi)|^4
=
2\left(\sum_i|w_i|^2\right)^2
-
\sum_i|w_i|^4
\le
2\left(\sum_i|w_i|^2\right)^2.
}
\tag{2}
\]

No flatness or equal-weight assumption is used.

This is the precise weighted trace/large-sieve statement requested after the
fixed-order return extraction.

---

## 1. Directed return energy

By checkpoint \`8759ee5\`,
\[
a_j-a_i=a_\ell-a_k,\qquad
i\ne j,\ k\ne\ell
\]
implies
\[
(i,j)=(k,\ell).
\tag{3}
\]

Therefore every nonzero return colour \(\Delta\) supports at most one ordered
arm pair.

Hence
\[
R(\Delta_{ij})
=
\overline{w_i}w_j
\]
for every realized nonzero colour, and no two distinct ordered pairs
contribute to the same \(R(\Delta)\).

Summing gives the identity
\[
\sum_{\Delta\ne0}|R(\Delta)|^2
=
\sum_{i\ne j}|w_i|^2|w_j|^2.
\tag{4}
\]

Now
\[
\sum_{i\ne j}|w_i|^2|w_j|^2
=
\left(\sum_i|w_i|^2\right)^2
-
\sum_i|w_i|^4,
\]
which proves (1), with the slightly sharper exact formula
\[
\boxed{
\sum_{\Delta\ne0}|R(\Delta)|^2
=
\left(\sum_i|w_i|^2\right)^2
-
\sum_i|w_i|^4.
}
\tag{5}
\]

Thus no polynomial return-colour multiplicity survives even for completely
nonuniform reciprocal-row weights.

---

## 2. Weighted additive energy of the arm coefficients

Expand
\[
\frac1p\sum_\xi|A(\xi)|^4.
\]

Character orthogonality gives
\[
\frac1p\sum_\xi|A(\xi)|^4
=
\sum_{\substack{i,j,k,\ell\\
a_i+a_j=a_k+a_\ell}}
w_iw_j\overline{w_k w_\ell}.
\tag{6}
\]

The directed-difference Sidon property implies that
\[
a_i+a_j=a_k+a_\ell
\]
has only the trivial multiset solutions
\[
\{i,j\}_{\rm mult}
=
\{k,\ell\}_{\rm mult}.
\tag{7}
\]

Indeed
\[
a_i-a_k=a_\ell-a_j.
\]
If both differences are nonzero, checkpoint \`8759ee5\` forces
\[
(i,k)=(\ell,j),
\]
which is one trivial pairing.  If one difference vanishes, so does the other,
giving the other trivial pairing.

Thus (6) contains exactly the two Wick pairings, with the all-equal diagonal
counted twice.  Therefore
\[
\boxed{
\frac1p\sum_\xi|A(\xi)|^4
=
2\left(\sum_i|w_i|^2\right)^2
-
\sum_i|w_i|^4.
}
\tag{8}
\]

This proves (2).

---

## 3. Physical interpretation

Each arm \(F_i\) is an actual native three-edge physical path from C08
checkpoint 38, and
\[
a_i=c_m(F_i)
\]
is a deterministic coefficient of its exact composite return germ.

Thus neither (1) nor (2) introduces an auxiliary combinatorial colour.

The pair colour
\[
\Delta_{ij}
=
c_m(F_i^{-1}F_j)
\]
is the first nonzero coefficient of the exact physical two-arm return.

The theorem says:

> after polynomial thinning, the weighted collision energy of this genuine
> physical return coordinate is already at diagonal scale for arbitrary arm
> coefficients.

This is stronger than a pointwise fibre theorem and stronger than merely
knowing that the support of \(\Delta\) is broad.

---

## 4. Compatibility with reciprocal-row weights

The proof is coefficient-agnostic.

Therefore one may take \(w_i\) to include any of:

- the original reciprocal row factors;
- deterministic B03/C02 code restrictions;
- exact-lift coefficients;
- finite orientation signs;
- any Hilbert-space scalar coefficient obtained after earlier orthogonal
  coordinates have been retained.

No regularity of the \(w_i\) is needed.

In particular, if the branch-B theta arrives with physical arm mass
\[
\alpha_i\ge0,
\]
then
\[
\boxed{
\sum_{\Delta\ne0}
\left|
\sum_{\Delta_{ij}=\Delta}
\sqrt{\alpha_i\alpha_j}
\right|^2
\le
\left(\sum_i\alpha_i\right)^2.
}
\tag{9}
\]

Because each nonzero fibre contains one ordered pair, there is no hidden
Cauchy loss in (9).

---

## 5. What this does and does not give

### Proved

On a polynomial-size physical common-boundary theta:

1. nonzero order-\(m\) return colours are directed-Sidon;
2. weighted return-colour \(L^2\) energy is exactly diagonal;
3. the additive Fourier fourth moment of the arm coefficient set is exactly
   the trivial-pairing value.

### Not claimed

Equation (2) does **not** by itself append a free \(p^{-1}\) to the original
scalar covariance.

The additive frequency \(\xi\) in (2) may only be used as a genuine saving
if the scalar/path trace is intertwined with the physical \(c_m\) coordinate
before positivity, or if the target quantity already tests equality of
return colours.

This checkpoint therefore avoids the projector-normalization mistake already
identified for the B04 voltage route.

---

## 6. Consequence for branch-B successors

Any future branch-B energy whose off-diagonal collision condition includes
equality of
\[
c_m(F_i^{-1}F_j)
\]
is immediately paid at diagonal scale by (1).

Therefore no additional fixed-\(\Delta\), additive-energy, or fourth-moment
lemma is needed on the Sidon subtheta.

A genuinely new obstruction must now be one of:

1. the scalar trace forgets \(c_m\) before the collision is formed;
2. coherence occurs across different nonzero return colours rather than
   through repeated colours;
3. the needed path family lies outside the fixed-order theta branch.

The next high-value task is consequently an **operator-order bridge**:
retain the physical \(c_m\) return coordinate inside the signed/path trace
before the final scalar square, exactly as C01 earlier retained the B09/A01
phase labels before positive endpoint collapse.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
