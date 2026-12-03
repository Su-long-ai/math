# C01 checkpoint — no universal operator transfer from same-record companion dispersion after port polarization

**Status: PROVED sharp information-theoretic no-go for the CP94-B spectral shortcut. Scalar eighth remains OPEN; broad companion dispersion must be used arithmetically or through a genuinely new re-polarization/intertwining theorem that changes the carrier.**

The previous typing correction distinguishes

\[
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\]

from the genuine polarized walk label

\[
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}\rho_e(u)^{\varepsilon_R},
\qquad
s\in L_e,\ u\in R_e.
\]

This checkpoint proves that the gap is not repairable by a hidden
constant-norm estimate.

After the deterministic polarization

\[
\mathcal N_e=L_e\sqcup R_e,
\]

the entire genuine two-port operator
\(K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}\) is **independent** of the unused
values

\[
\{\rho_e(s):s\in L_e\}
\]

and likewise of

\[
\{\ell_e(u):u\in R_e\}.
\]

But CP94-B's companion statistic on a heavy left fibre depends exactly on

\[
\rho_e(s+d)\rho_e(s)^{-1},
\qquad s,s+d\in L_e.
\]

Hence one may alter the CP94 companion collision energy arbitrarily while
leaving every genuine twisted walk matrix \(K_{\xi,\chi}\), for every
\((\xi,\chi)\), unchanged.

Therefore there is no universal inequality of the form

\[
\boxed{
\text{small CP94 companion collision}
\Longrightarrow
\text{small existing two-port Fourier/Schatten energy}
}
\]

using only the already-polarized operator data.

The obstruction is stronger than an unpriced copy norm: the relevant
companion information is absent from the operator sigma-algebra.

---

## 1. What the polarized operator actually reads

Fix the center \(e\) and one deterministic port split.

The genuine left analysis map uses only data of the form

\[
s\in L_e
\longmapsto
\ell_e(s),
\]

together with the physical weights, boundary, cross-code and full record
decoration.

The genuine right analysis map uses only

\[
u\in R_e
\longmapsto
\rho_e(u).
\]

Consequently every walk twist is

\[
\gamma_{\xi,\chi}
\left(
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}
\right),
\qquad
(s,u)\in L_e\times R_e.
\tag{1}
\]

No entry of \(X_{\xi,\chi}\), \(Y_{\xi,\chi}\), or
\(K_{\xi,\chi}\) contains \(\rho_e(s)\) with \(s\in L_e\).

Thus, after all other physical data are frozen, the transformation

\[
\rho_e(s)\mapsto\rho'_e(s),
\qquad s\in L_e,
\tag{2}
\]

leaves the entire family

\[
\{K_{\xi,\chi}\}_{\xi,\chi}
\]

unchanged.

---

## 2. CP94-B reads exactly the invisible data

Let

\[
A
=
\{s\in L_e:
s+d\in L_e,\ 
\partial_d\ell_e(s)=b\}
\]

be the heavy first-port derivative fibre.

The companion derivative is

\[
c(s)
=
\rho_e(s+d)\rho_e(s)^{-1}.
\tag{3}
\]

Its collision energy is

\[
E_{\rm comp}
=
\sum_{c\in G}
\#\{s\in A:c(s)=c\}^2.
\tag{4}
\]

Every factor in (3) is one of the invisible left-shore companion values
from (2).

Therefore \(E_{\rm comp}\) is not determined by the polarized walk operator.

---

## 3. Exact abstract sharpness model

Take any finite abelian label group \(G\) with at least \(N\) elements and
let the left shore contain a path

\[
s_0,s_1,\dots,s_N
\]

with fixed translation

\[
s_i+d=s_{i+1}.
\]

Choose the **used** left labels so that

\[
\ell_e(s_{i+1})\ell_e(s_i)^{-1}=b
\]

for one fixed \(b\in G\).

Freeze every right-shore record, every used right label \(\rho_e(u)\), every
boundary, weight and code.  Hence the genuine two-port matrices are fixed.

Now compare two assignments of the unused companion labels on the same
left records.

### Model A: maximally concentrated companion derivative

Set

\[
\rho_e(s_i)=1
\]

for all \(i\). Then

\[
c(s_i)=1
\]

for all \(i\), and

\[
\boxed{
E_{\rm comp}=N^2.
}
\tag{5}
\]

### Model B: maximally dispersed companion derivative

Choose pairwise distinct elements

\[
g_0,\dots,g_{N-1}\in G
\]

and recursively define

\[
\rho_e(s_0)=1,
\qquad
\rho_e(s_{i+1})=g_i\rho_e(s_i).
\]

Then

\[
c(s_i)=g_i
\]

are all distinct, so

\[
\boxed{
E_{\rm comp}=N.
}
\tag{6}
\]

The CP94 collision saving differs by a full factor \(N\).

Yet Models A and B have **identical**

\[
X_{\xi,\chi},\quad
Y_{\xi,\chi},\quad
K_{\xi,\chi}
\]

for every joint Fourier variable, because only the unused
\(\rho_e(s_i)\) values were changed.

Thus no estimate involving only the existing polarized operator can detect
the difference between (5) and (6).

---

## 4. Why a constant-norm linear copy does not solve this

The Hilbert-space map

\[
f(s)\longmapsto(f(s),f(s))
\]

indeed has only constant norm \(\sqrt2\).

But that linear observation is irrelevant to the present defect.

The desired statistic uses the **bilinear diagonal**

\[
s
\longmapsto
\ell_e(s)\rho_e(s).
\]

Creating two linear copies of the coefficient does not create an actual
two-port walk with both copies occupying the two physical shore slots, nor
does it supply the missing scalar lower on those diagonal walks.

The issue is support/multilinearity, not the norm of the trivial
\(H\to H\oplus H\) embedding.

---

## 5. Any valid re-polarization must change the measured operator

A second port split may place some of the old left records on the right
shore, exposing their \(\rho\)-labels.

But then one obtains a **different** walk matrix

\[
K^{(\omega')}_{\xi,\chi},
\]

not a submatrix of the original
\(K^{(\omega)}_{\xi,\chi}\).

To exploit CP94-B one must prove a theorem that couples the scalar lower
across the two polarizations, for example a vector-valued/random-polarization
identity with explicit reciprocal-row normalization.

No statement about one fixed polarized matrix can supply this coupling,
because of the invariance (2).

---

## 6. Consequence for the current frontier

CP94-B remains highly useful arithmetic information:

\[
E_{\rm comp}
\le
K^{-\delta}|A|^2.
\]

But after the current deterministic port split, it has only two legal
successors.

### A. Arithmetic carrier extraction

Use the real cubic formulas and synchronized CRT structure to show that a
near-linear fixed-\((e,d,b)\) fibre with broad companion derivatives forces
a paid exact carrier or contradicts the strip arithmetic.

### B. New coupled-polarization theorem

Return before the deterministic split and prove that the original scalar
lower controls a Hilbert object in which both port evaluations of the same
full record remain available with a priced norm.

This would be a genuinely new operator statement.

What is ruled out is the shortcut of inserting the CP94-B Parseval saving
directly into the already-fixed
\(X_{\xi,\chi}DY_{\xi,\chi}\).

---

## 7. Updated ledger

For CP94 Branch B:

- arithmetic companion collision saving: **PROVED**;
- diagonal-evaluation Fourier identity: **PROVED**;
- same character group as the true walk transform: **TRUE but insufficient**;
- existing polarized walk operator sees the unused companion values:
  **FALSE**;
- constant-norm copy alone repairs the problem: **FALSE**;
- direct transfer to current joint Schatten energy: **IMPOSSIBLE in
  abstraction**, by Models A/B;
- arithmetic exact-carrier route: **LIVE**;
- coupled re-polarization before shore selection: **LIVE / OPEN**.

This no-go isolates the first exact information-loss map as the port
polarization itself.

No global STATUS.md / HANDOFF.md edit is made.
