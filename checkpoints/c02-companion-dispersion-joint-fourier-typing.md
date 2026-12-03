# C02 checkpoint — CP94 companion dispersion is already typed to the existing joint two-port Fourier average

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED operator-typing lemma for CP94 Branch B. Scalar eighth remains OPEN at the remaining global normalization / rank-drop branches.

Fix the CP94 data

\[
e,\qquad d\ne0,\qquad b\in G,
\]

where \(G\) is the actual physical one-port label group

\[
G=\mathbf F_r\times \mathbf F_r^\times
\]

at the live native prime.

Let

\[
A
=
\{s:
s,s+d\in\mathcal B,\ 
\partial_d\ell_e(s)=b\}.
\]

On the same ordered physical record pair define

\[
c(s)=\partial_d\rho_e(s).
\]

CP94 Branch B gives

\[
\boxed{
\sum_{c\in G} n(c)^2
\le
K^{-\delta}|A|^2,
\qquad
n(c)=\#\{s\in A:c(s)=c\}.
}
\tag{1}
\]

The important operator fact is that this is not a second-port auxiliary statistic.

For the fixed two-port orientation used by the physical word, write the genuine half-word label as

\[
\boxed{
W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R},
\qquad
\varepsilon_L,\varepsilon_R\in\{\pm1\}.
}
\tag{2}
\]

Then on \(A\),

\[
\boxed{
\partial_dW_e(s)
=
b^{\varepsilon_L}
c(s)^{\varepsilon_R}.
}
\tag{3}
\]

Multiplication by the fixed element \(b^{\varepsilon_L}\) and inversion are bijections of \(G\). Therefore the companion collision energy is **exactly** the collision energy of the already-physical complete two-port derivative:

\[
\boxed{
\sum_g
\#\{s\in A:\partial_dW_e(s)=g\}^2
=
\sum_c n(c)^2.
}
\tag{4}
\]

Hence Branch B supplies a genuine fixed-power \(L^2\) saving in the complete two-port word coordinate itself.

Moreover (4) is seen by the **existing** joint Fourier family on \(G\):

\[
\gamma_{\xi,\chi}(z,u)
=
e_r(\xi z)\chi(u),
\]

with one additive voltage frequency \(\xi\) and the one physical B09 multiplicative character variable \(\chi\). Parseval gives

\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
=
\sum_c n(c)^2
\le
K^{-\delta}|A|^2.
}
\tag{5}
\]

Thus no second multiplicative character, no auxiliary projector, and no new spectral coordinate is needed to charge CP94 Branch B.

After the standard reciprocal-row dyadic refinement, the same statement is stable under the true scalar weights. If

\[
w_s\asymp K^{o(1)}w_0
\qquad(s\in A)
\]

on one retained dyadic physical class, set

\[
N_w(c)
=
\sum_{\substack{s\in A\\c(s)=c}}w_s.
\]

Then

\[
\boxed{
\sum_c N_w(c)^2
\le
K^{-\delta+o(1)}
\left(\sum_{s\in A}w_s\right)^2.
}
\tag{6}
\]

Equivalently,

\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
w_s\,
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
\le
K^{-\delta+o(1)}
\left(\sum_{s\in A}w_s\right)^2.
}
\tag{7}
\]

This is exactly the local weighted spectral saving required at the joint two-port layer.

---

## 1. Complete derivative identity

The group law on \(G\) is additive in the voltage coordinate and multiplicative in the quotient-phase coordinate.

For every physical label-valued function \(F\),

\[
\partial_dF(s)
=
F(s+d)F(s)^{-1}.
\]

Apply this to (2):

\[
\begin{aligned}
\partial_dW_e(s)
&=
\ell_e(s+d)^{\varepsilon_L}
\rho_e(s+d)^{\varepsilon_R}
\ell_e(s)^{-\varepsilon_L}
\rho_e(s)^{-\varepsilon_R}\\
&=
\bigl(
\ell_e(s+d)\ell_e(s)^{-1}
\bigr)^{\varepsilon_L}
\bigl(
\rho_e(s+d)\rho_e(s)^{-1}
\bigr)^{\varepsilon_R}.
\end{aligned}
\]

On \(A\),

\[
\partial_d\ell_e(s)=b,
\qquad
\partial_d\rho_e(s)=c(s),
\]

which proves (3).

No commutation issue arises because \(G\) is abelian.

---

## 2. Collision equality

Define

\[
m(g)
=
\#\{s\in A:\partial_dW_e(s)=g\}.
\]

Equation (3) says

\[
m(g)
=
n\!\left(
\bigl(b^{-\varepsilon_L}g\bigr)^{\varepsilon_R}
\right)
\]

with the obvious interpretation of exponent \(-1\).

The map

\[
c\longmapsto b^{\varepsilon_L}c^{\varepsilon_R}
\]

is a permutation of \(G\). Therefore

\[
\sum_gm(g)^2=\sum_cn(c)^2.
\]

This proves (4).

---

## 3. Existing joint Fourier transform sees exactly this energy

The Pontryagin dual of

\[
G=\mathbf F_r\times\mathbf F_r^\times
\]

is parameterized by

\[
(\xi,\chi)
\in
\mathbf F_r
\times
\widehat{\mathbf F_r^\times},
\]

with characters

\[
\gamma_{\xi,\chi}(z,u)
=
e_r(\xi z)\chi(u).
\]

Fourier orthogonality gives

\[
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
=
\sum_gm(g)^2.
\]

Insert (4) and CP94 Branch B (1) to obtain (5).

This is the same joint additive-voltage / one-character Fourier family used in the genuine two-port collision operator. The calculation does not create a second B09 character.

---

## 4. Weighted version

On one standard dyadic reciprocal-row class assume

\[
w_{\min}\le w_s\le w_{\max},
\qquad
\frac{w_{\max}}{w_{\min}}
=
K^{o(1)}.
\]

Then

\[
N_w(c)
\le
w_{\max}n(c),
\]

so

\[
\sum_cN_w(c)^2
\le
w_{\max}^2
\sum_cn(c)^2
\le
w_{\max}^2K^{-\delta}|A|^2.
\]

Also

\[
\sum_{s\in A}w_s
\ge
w_{\min}|A|.
\]

Therefore

\[
\sum_cN_w(c)^2
\le
K^{-\delta+o(1)}
\left(\sum_sw_s\right)^2,
\]

which is (6).

Weighted Parseval gives (7).

The dyadic refinement is already part of the reciprocal-row normalization ledger; no new exponent loss is introduced.

---

## 5. Exact operator placement

C08's genuine two-port collision factorization uses a half-word invariant

\[
(Z(W),Q(W))
\]

and twists one two-port walk by

\[
e_r(\xi Z(W))\chi(Q(W)).
\]

For two physical states separated by the fixed canonical translation \(d\), the ratio of these twists is exactly

\[
\gamma_{\xi,\chi}(\partial_dW_e(s)).
\]

Therefore the left side of (7) is not an external transform of a later positive quantity. It is a local second moment of the **same twist already present before the common-boundary square**.

So CP94 Branch B can be charged at the joint two-port Fourier layer provided the structural localization to the fixed \((e,d,b)\) fibre is retained as support decoration up to that layer.

If a later implementation loses the saving, the loss must occur at a concrete support-synthesis map after this point; it cannot be blamed on “needing a second character”.

---

## 6. Consequence for the CP94 split

The heavy first-port derivative branch now has:

### Branch A — companion concentration

\[
(d,b,c_*)
\]

is fixed on \(K^{1-\delta-o(1)}\) same physical pairs.

This remains the two-record curve/rank-drop branch.

### Branch B — companion dispersion

The complete physical derivative

\[
\partial_dW_e(s)
\]

has the exact weighted collision saving

\[
K^{-\delta+o(1)}
\]

under the already-legitimate joint two-port Fourier family.

Thus the local arithmetic/operator-typing part of Branch B is complete.

The remaining global task for Branch B is only the normalization/synthesis ledger showing that the fixed-\((e,d,b)\) support localization is not duplicated by a power before the existing joint Fourier second moment is used.

No new local algebraic theorem is required there.

No global STATUS.md / HANDOFF.md edit is made.
