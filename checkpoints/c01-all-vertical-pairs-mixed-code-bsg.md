# C01 checkpoint — all-vertical-pairs zero cocycle gives a CRT-lift × physical-label energy/BSG dichotomy

**Status: PROVED global compression of the C02 label-dispersed vertical branch.  Instead of fixing one popular vertical translation \(V\), use all pairs between the two near-linear heavy derivative base sets.  Either the joint exact-lift / cross-center-label difference has a fixed-power collision saving, or one obtains near-linear physical subsets on which canonical CRT lift and genuine one-port label are simultaneously low-doubling.  Scalar eighth remains OPEN at exploiting either arithmetic joint-energy saving or classifying the resulting mixed physical approximate group.**

The current two-center heavy derivative data are:

- two distinct fixed physical centers
  \[
  e_0\ne f;
  \]
- one fixed nonzero horizontal canonical translation
  \[
  U;
  \]
- one fixed genuine one-port derivative
  \[
  b\in G_q;
  \]
- two heavy base sets
  \[
  A_0,\ A_f\subset\mathcal B,
  \qquad
  |A_0|,|A_f|=K^{1-o(1)},
  \]
  such that
  \[
  \partial_UF_{e_0}(R)=b
  \quad(R\in A_0),
  \]
  \[
  \partial_UF_f(T)=b
  \quad(T\in A_f).
  \]

Every base record has its horizontal successor in the synchronized strip.

Let

\[
\Gamma(R)
\]

be the canonical exact CRT lift state.  On the structured carrier,

\[
\boxed{
|\Gamma(\mathcal B)-\Gamma(\mathcal B)|
=
K^{1+o(1)}.
}
\tag{1}
\]

Define the **mixed vertex code**

\[
\boxed{
\Omega_e(R)
=
\bigl(
\Gamma(R),F_e(R)
\bigr)
}
\tag{2}
\]

in the abelian product group

\[
\mathcal H_{\rm CRT}\times G_q.
\]

For every ordered pair

\[
(R,T)\in A_0\times A_f,
\]

define its joint vertical difference

\[
\boxed{
\Delta(R,T)
=
\Omega_f(T)\Omega_{e_0}(R)^{-1}
=
\bigl(
V(R,T),
A(R,T)^{-1}
\bigr),
}
\tag{3}
\]

where

\[
V(R,T)=\Gamma(T)-\Gamma(R)
\]

and

\[
A(R,T)=F_{e_0}(R)F_f(T)^{-1}.
\]

Because both horizontal derivatives equal the same \(b\),

\[
\boxed{
A(R+U,T+U)=A(R,T)
}
\tag{4}
\]

whenever the four records are distinct.  Thus every edge of the complete
two-heavy-set graph is naturally one exact zero-cocycle score/lift
parallelogram.

Now let

\[
m(v,a)
=
\#\{
(R,T)\in A_0\times A_f:
\Delta(R,T)=(v,a)
\}
\tag{5}
\]

and define the mixed difference energy

\[
\boxed{
\mathcal E_{\rm mix}
=
\sum_{v,a}m(v,a)^2.
}
\tag{6}
\]

For every fixed small \(\delta>0\), exactly one of the following two
alternatives holds.

### I. Mixed joint-code dispersion

\[
\boxed{
\mathcal E_{\rm mix}
\le
K^{3-\delta+o(1)}.
}
\tag{7}
\]

This is a genuine arithmetic collision saving for the **actual**
CRT-lift × physical-label difference.

No Fourier/operator saving is claimed.

### II. Simultaneous CRT-lift / label nonexpansion

There exist physical subsets

\[
X\subset A_0,
\qquad
Y\subset A_f
\]

with

\[
\boxed{
|X|,|Y|
\ge
K^{1-O(\delta)-o(1)}
}
\tag{8}
\]

such that

\[
\boxed{
|\Omega_f(Y)\Omega_{e_0}(X)^{-1}|
\le
K^{1+O(\delta)+o(1)}.
}
\tag{9}
\]

Consequently, by Ruzsa,

\[
\boxed{
|\Omega_{e_0}(X)^{-1}\Omega_{e_0}(X)|
\le
K^{1+O(\delta)+o(1)},
}
\tag{10}
\]

\[
\boxed{
|\Omega_f(Y)^{-1}\Omega_f(Y)|
\le
K^{1+O(\delta)+o(1)}.
}
\tag{11}
\]

Hence the same physical records are simultaneously nonexpanding in

- exact canonical CRT lift;
- literal exact score, as an affine projection of the lift;
- genuine one-port voltage;
- genuine one-port quotient phase.

This is stronger than thresholding \(A_V\) separately inside one fixed
vertical \(V\)-slice.

---

## 1. Every heavy-set pair is already a zero-cocycle square

Take arbitrary

\[
R\in A_0,
\qquad
T\in A_f.
\]

Put

\[
V=\Gamma(T)-\Gamma(R).
\]

Because the canonical lift coordinate is additive,

\[
\Gamma(T+U)-\Gamma(R+U)=V.
\tag{12}
\]

The two horizontal derivative equations are

\[
F_{e_0}(R+U)=bF_{e_0}(R),
\]

\[
F_f(T+U)=bF_f(T).
\]

Therefore

\[
\begin{aligned}
A(R+U,T+U)
&=
F_{e_0}(R+U)F_f(T+U)^{-1}\\
&=
bF_{e_0}(R)
\bigl(bF_f(T)\bigr)^{-1}\\
&=
A(R,T).
\end{aligned}
\]

This proves (4).

Thus C02's fixed-\(V\) zero cocycle is the restriction of a much larger
identity on the complete bipartite heavy-set graph

\[
A_0\times A_f.
\]

---

## 2. Remove the finitely many record-collision directions

The pairs for which

\[
T=R,\quad T=R+U,\quad T+U=R,\quad T+U=R+U
\]

lie on only \(O(K)\) ordered pairs because the synchronized strip has one
record per canonical state.

Since

\[
|A_0||A_f|=K^{2-o(1)},
\]

deleting those pairs changes neither the edge exponent nor the energy
dichotomy below.

Every retained edge therefore produces four distinct strip records

\[
R,\ R+U,\ T,\ T+U,
\]

hence a root-private physical score/lift parallelogram.

---

## 3. Mixed difference energy is a genuine physical quantity

Let

\[
N_0=|A_0|,
\qquad
N_f=|A_f|.
\]

Then

\[
\sum_{v,a}m(v,a)
=
N_0N_f
=
K^{2-o(1)}.
\tag{13}
\]

The energy (6) counts genuine quadruples

\[
(R_1,T_1,R_2,T_2)
\]

satisfying simultaneously

\[
\Gamma(T_1)-\Gamma(R_1)
=
\Gamma(T_2)-\Gamma(R_2),
\tag{14}
\]

and

\[
F_f(T_1)F_{e_0}(R_1)^{-1}
=
F_f(T_2)F_{e_0}(R_2)^{-1}.
\tag{15}
\]

No selected edge colour or artificial direct sum is introduced.

---

## 4. High mixed energy gives graph BSG directly

Assume Branch I fails:

\[
\mathcal E_{\rm mix}
>
K^{3-\delta+o(1)}.
\tag{16}
\]

The vertex maps

\[
R\mapsto\Omega_{e_0}(R),
\qquad
T\mapsto\Omega_f(T)
\]

are injective on the synchronized strip because the canonical q-column in
\(\Gamma\) already distinguishes the leaves.

So the two mixed-code vertex sets have cardinality

\[
K^{1-o(1)}.
\]

Equation (16) is exactly a large additive/multiplicative difference energy
between two subsets of the abelian group

\[
\mathcal H_{\rm CRT}\times G_q.
\]

The asymmetric Balog--Szemerédi--Gowers theorem therefore gives subsets
\(X,Y\) satisfying (8)--(9), with the usual \(O(\delta)\) loss in the
exponents.

No prior selection of one \(V\), one label value, or one score class is
needed.

---

## 5. Ruzsa gives simultaneous self-nonexpansion

From (9),

\[
|\Omega_f(Y)\Omega_{e_0}(X)^{-1}|
=
K^{1+O(\delta)+o(1)}.
\]

Ruzsa's triangle inequality in the product group gives

\[
|\Omega_{e_0}(X)^{-1}\Omega_{e_0}(X)|
\le
\frac{
|\Omega_f(Y)\Omega_{e_0}(X)^{-1}|^2
}{
|\Omega_f(Y)|
}.
\]

The denominator is

\[
K^{1-O(\delta)-o(1)},
\]

so (10) follows.  The reverse inequality gives (11).

---

## 6. Exact projections retained on the same physical subsets

Project (10) to the canonical CRT lift group:

\[
\boxed{
|\Gamma(X)-\Gamma(X)|
\le
K^{1+O(\delta)+o(1)}.
}
\tag{17}
\]

Project to the literal exact upper score, which is an affine function of
the canonical lift state on the synchronized strip:

\[
\boxed{
|S(X)-S(X)|
\le
K^{1+O(\delta)+o(1)}.
}
\tag{18}
\]

Project to the physical label group:

\[
\boxed{
|F_{e_0}(X)F_{e_0}(X)^{-1}|
\le
K^{1+O(\delta)+o(1)}.
}
\tag{19}
\]

All three estimates hold on the **same records**.

The same statements hold for \(Y\) relative to center \(f\).

This removes the subset-alignment problem for the two-center zero-cocycle
branch.

---

## 7. Relation to the earlier joint score-label BSG

The earlier C01 product-group BSG used

\[
\Xi_e(R)=(S(R),F_e(R))
\]

after first restricting to a concentrated exact-translation subbranch.

The present theorem uses the stronger vertex code

\[
\Omega_e(R)=(\Gamma(R),F_e(R))
\]

and does **not** first choose one popular vertical translation.

Since \(S\) is a projection of \(\Gamma\), (10)--(11) imply the previous
kind of joint score-label nonexpansion, while also retaining the exact CRT
lift coordinate needed for mixed \(p\)-\(q\) arithmetic.

So Branch II is the natural structured endpoint of the current
label-dispersed zero-cocycle route.

---

## 8. What Branch I means

If

\[
\mathcal E_{\rm mix}
\le K^{3-\delta+o(1)},
\]

then the complete \(K^{2-o(1)}\)-edge vertical-pair graph has a genuine
fixed-power deficit in joint collision energy.

This is stronger than saying one fixed-\(V\) label distribution is broad.

It says two distinct vertical pairs rarely have the same

\[
\boxed{
(\text{exact CRT translation},\ \text{cross-center physical label})
}
\]

joint code.

This is a type-correct arithmetic saving.

It is **not yet** a scalar operator saving; a legal placement into the
original lower still has to preserve the actual two-record vertical pair.

---

## 9. Updated P0

The C02 label-dispersed branch can now be replaced by one clean global
dichotomy.

### Mixed-energy branch

Use the true joint collision saving (7) and search for a typed scalar/HBL
placement on the actual vertical two-record pairs.

### Mixed-structured branch

Classify a near-linear physical family whose genuine mixed code

\[
\boxed{
R\mapsto
(\Gamma(R),F_e(R))
}
\]

has subpower doubling.

This is the exact mixed \(p\)-\(q\) object which survives both previous
sharpness models:

- the formal Latin-Sidon model fails because its exact score/lift side
  expands maximally;
- the pure q-native cubic countermodel does not carry the literal synchronized
  CRT lift structure.

The next algebraic theorem should therefore act directly on
\((\Gamma,\zeta,\nu)\), not on the q-label image alone.

No global STATUS.md / HANDOFF.md edit is made.
