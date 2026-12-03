# C01 checkpoint — matching-Cauchy saturation plus broad exact carry forces an aligned multi-carry word fan

**Status: PROVED exact Hilbert/carry inverse. Scalar eighth remains OPEN at the arithmetic use of the aligned carries.**

C02's current word-level strictness bound groups center pairs by one native
q-shift
\[
\tau=C_{r'}-C_r
\]
and applies Cauchy to the genuine physical word distributions
\[
\sigma_e(H,\nu)\ge0,
\qquad
e=(r,r').
\]

C01 checkpoint
\`c01-modular-energy-exact-carry-dichotomy.md\`
separately refines the same \(\tau\)-matching by the **exact integer score
difference**
\[
D=s_{r'}-s_r=d_\tau+pq\,\kappa.
\]

This checkpoint combines the two refinements.

The conclusion is:

> if the fixed-\(\tau\) matching Cauchy is exponent-sharp and the exact
> carry refinement has power-large effective support, then a power-large
> set of **distinct exact carries** has word-distribution vectors aligned
> with one common physical \((H,\nu)\)-profile.

Thus a broad-carry no-saving branch cannot be merely combinatorial support.
It becomes a coherent physical multi-carry fan.

No carry Fourier variable is introduced.

---

## 1. Fixed-\(\tau\) Hilbert space

Fix one genuine native shift
\[
\tau
\]
and its directed center matching
\[
\mathcal M_\tau.
\]

Put
\[
m=|\mathcal M_\tau|.
\]

For every center edge
\[
e\in\mathcal M_\tau
\]
let
\[
v_e:=\sigma_e
\in
\mathcal H
:=
\ell^2\{(H,\nu)\}
\]
be its true positive two-port word-label vector.

Define
\[
E_\tau
=
\sum_{e\in\mathcal M_\tau}\|v_e\|_2^2,
\tag{1}
\]
\[
V_\tau
=
\sum_{e\in\mathcal M_\tau}v_e,
\tag{2}
\]
and the exact Cauchy-coherence factor
\[
\boxed{
\mathfrak R_\tau
=
\frac{\|V_\tau\|_2^2}{E_\tau}
}
\tag{3}
\]
when \(E_\tau>0\).

Cauchy gives
\[
1\le \mathfrak R_\tau\le m
\]
on every nonzero matching.

The C02 matching step is exactly
\[
\|V_\tau\|_2^2
\le
mE_\tau.
\tag{4}
\]

---

## 2. Hilbert inverse on the physical word vectors

Set
\[
u_\tau
=
\frac{V_\tau}{\|V_\tau\|_2}.
\]

Because every \(v_e\) is a nonnegative real vector,
\[
z_e
:=
\langle v_e,u_\tau\rangle
\ge0.
\tag{5}
\]

Moreover
\[
\sum_e z_e
=
\|V_\tau\|_2
\tag{6}
\]
and
\[
\sum_e z_e^2
\le
E_\tau.
\tag{7}
\]

Cauchy alone therefore gives
\[
\boxed{
\#\{e:z_e>0\}
\ge
\mathfrak R_\tau.
}
\tag{8}
\]

For a quantitative mass version, dyadically decompose the positive numbers
\(z_e\).  Up to \(M^{o(1)}\) dyadic classes, there is a subset
\[
\mathcal A_\tau\subseteq\mathcal M_\tau
\]
such that
\[
\boxed{
|\mathcal A_\tau|
\ge
M^{-o(1)}\mathfrak R_\tau
}
\tag{9}
\]
and
\[
\boxed{
\sum_{e\in\mathcal A_\tau}z_e
\ge
M^{-o(1)}\|V_\tau\|_2.
}
\tag{10}
\]

All selected physical word distributions therefore have positive projection
onto the **same actual profile**
\[
u_\tau(H,\nu).
\]

No angular-sector argument is even needed because the vectors are positive.

---

## 3. Exact carry refinement inside the same matching

For an exact integer difference
\[
D\equiv\tau\pmod q
\]
let
\[
r_D
=
\#\{e=(r,r')\in\mathcal M_\tau:
s_{r'}-s_r=D\}.
\tag{11}
\]

Then
\[
\sum_Dr_D=m.
\tag{12}
\]

Define the exact carry effective support
\[
\boxed{
\mathfrak C_\tau
=
\frac{m^2}{\sum_Dr_D^2}.
}
\tag{13}
\]

This is exactly \(R_\tau\) from
\`c01-modular-energy-exact-carry-dichotomy.md\`, renamed here to avoid
confusion with Hilbert coherence.

Every such difference has the unique form
\[
D=d_\tau+pq\,\kappa,
\]
so \(\mathfrak C_\tau\) measures effective support in the true horizontal
CRT carry increment \(\kappa\).

From (13),
\[
\max_Dr_D
\le
\left(\sum_Dr_D^2\right)^{1/2}
=
\frac{m}{\sqrt{\mathfrak C_\tau}}.
\tag{14}
\]

---

## 4. Aligned subset must use many distinct exact carries

Let
\[
\mathscr D(\mathcal A_\tau)
=
\{D:
\exists e\in\mathcal A_\tau
\text{ with exact difference }D\}.
\]

Using (9) and (14),
\[
|\mathcal A_\tau|
\le
|\mathscr D(\mathcal A_\tau)|
\frac{m}{\sqrt{\mathfrak C_\tau}}.
\]

Therefore
\[
\boxed{
|\mathscr D(\mathcal A_\tau)|
\ge
M^{-o(1)}
\frac{\mathfrak R_\tau}{m}
\sqrt{\mathfrak C_\tau}.
}
\tag{15}
\]

This is the exact coherence/carry tradeoff.

---

## 5. Exponent-sharp matching Cauchy

Suppose the fixed-\(\tau\) matching Cauchy is subpower-sharp:
\[
\boxed{
\mathfrak R_\tau
=
m^{1-o(1)}.
}
\tag{16}
\]

Then (15) becomes
\[
\boxed{
|\mathscr D(\mathcal A_\tau)|
\ge
\mathfrak C_\tau^{1/2-o(1)}.
}
\tag{17}
\]

In particular, if the exact-carry branch of the previous checkpoint holds
with
\[
\mathfrak C_\tau
\ge
K^\eta
\tag{18}
\]
for some fixed \(\eta>0\), then
\[
\boxed{
|\mathscr D(\mathcal A_\tau)|
\ge
K^{\eta/2-o(1)}.
}
\tag{19}
\]

Thus one obtains fixed-power many **distinct literal integer differences**
\[
D=d_\tau+pq\kappa
\]
whose genuine word vectors all correlate with one common physical
\((H,\nu)\)-profile.

This is much stronger than merely knowing that the matching uses many carry
values.

---

## 6. Weighted outer reservoirs survive

C02's no-saving stability also gives, on the relevant dense center graph,
\[
A_e=|L_e||R_e|=K^{2-o(1)}
\]
for exponent-almost all contributing center edges.

Intersecting \(\mathcal A_\tau\) with that dense edge family costs only a
subpower fraction whenever the fixed-\(\tau\) Cauchy step itself contributes
at critical scale.

Hence the aligned distinct-carry edges may be assumed to retain
\[
\boxed{
|L_e|=|R_e|=K^{1-o(1)}.
}
\tag{20}
\]

So every selected exact carry comes with a nearly complete synchronized
two-port outer reservoir, not a thin accidental edge.

---

## 7. What no-saving must now do

There are three logically separate ways a fixed-\(\tau\) matching can avoid
the conclusion.

### A. Cauchy is not sharp

If
\[
\mathfrak R_\tau\le mK^{-\eta},
\]
then the matching synthesis already gains
\[
K^{-\eta}
\]
relative to the crude Cauchy scale.

This is desired strictness.

### B. Exact carry support is small

If
\[
\mathfrak C_\tau=K^{o(1)},
\]
then the previous exact-lift theorem routes the global hard branch toward
near-maximal integer additive energy
\[
E_{\mathbf Z}(S)=K^{3-o(1)}
\]
and an exact low-doubling score core.

### C. Both are large

Then (19)--(20) give a coherent aligned multi-carry fan.

So after combining the two inverse theorems, a true no-saving branch is
reduced to:

\[
\boxed{
\text{exact low-doubling score core}
\quad\text{or}\quad
\text{aligned physical multi-carry fan}.
}
\tag{21}
\]

---

## 8. Why this avoids the illegal carry projector

The common profile
\[
u_\tau(H,\nu)
\]
is obtained from the **existing positive word vectors** by Hilbert-space
geometry.

The exact differences \(D\) are only deterministic labels on the selected
center edges.

We never average over
\[
e(\beta D)
\]
or claim that different carries are orthogonal.

Thus (19) is a support-and-alignment inverse inside the already-proved
physical \((H,\nu)\) operator.

It is compatible with the beta-zero projection-order audit.

---

## 9. Remaining arithmetic target

The new hard object is explicit:

- one native q-shift \(\tau\);
- \(K^{\eta/2-o(1)}\) or more distinct exact horizontal carries
  \[
  D=d_\tau+pq\kappa;
  \]
- center pairs on the same literal exact vertical level \(h\);
- fixed original p-row pair;
- root-private endpoints;
- nearly complete two-port outer reservoirs;
- all word distributions have large projection onto one common physical
  relative-label profile \(u_\tau(H,\nu)\).

A successful arithmetic theorem can now use the **simultaneous carry
variation and common physical word profile**.

This is the first broad-carry formulation that contains genuinely signed /
word-level coherence rather than only modular or integer support.

No claim is made yet that an existing B04 voltage or exact carrier directly
equals the Hilbert profile \(u_\tau\).
