# C02 checkpoint — voltage-equal critical books are paid by the existing B09 multiplicative phase

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted phase-dispersion and relative-phase collision bound on a voltage-equal rooted book. Scalar eighth remains OPEN at the final global book-to-scalar insertion.

The critical-line inverse produces a synchronized rooted B04/B09 book with

- one fixed physical source chord \(c\);
- \(K\ge n^{2-\varepsilon-o(1)}\) live physical leaves;
- original dyadic reciprocal-row amplitudes;
- the genuine B04 level-weighted voltage \(\zeta\);
- the genuine one-character B09 quotient phase
  \[
  \theta=\lambda/\mu.
  \]

C08's return split says that if the first differing return order satisfies
\[
m>2,
\]
then all retained arms have the same order-two coefficient and hence the
same physical multilevel voltage.

This branch is **not spectrally blind**.

C07's global one-port theorem proves uniformly, for every prescribed live
label pair \((Z,T)\), including \(Z=0\),
\[
\boxed{
\text{fixed source chord }c
+
(\zeta,\theta)=(Z,T)
\Longrightarrow
M^{o(1)}
\text{ physical leaves across all boundaries}.
}
\tag{1}
\]

Therefore on any voltage-equal critical subbook, every fixed B09 phase value
supports only \(M^{o(1)}\) leaves.

For comparable dyadic leaf weights this gives
\[
\boxed{
\sum_T \mu(T)^2
\le
M^{o(1)}K^{-1}P_{\rm book}^2,
}
\tag{2}
\]
and hence, by multiplicative Young,
\[
\boxed{
\sum_Q \rho(Q)^2
\le
M^{o(1)}K^{-1}P_{\rm book}^4,
}
\tag{3}
\]
where
\[
\rho(Q)
=
\sum_T\mu(T)\mu(TQ^{-1})
\]
is the weighted relative-phase autocorrelation.

At critical size
\[
K\ge n^{2-\varepsilon-o(1)},
\]
\[
\boxed{
\sum_Q\rho(Q)^2
\le
n^{-2+\varepsilon+o(1)}P_{\rm book}^4.
}
\tag{4}
\]

The coordinate \(Q\) is exactly the relative value seen by the **already
existing physical Mellin character**:
\[
\chi(\theta_j)\overline{\chi(\theta_i)}
=
\chi(\theta_j/\theta_i).
\]
No new character, projector, or normalization is introduced.

Thus the \(m>2\) voltage-equal branch automatically has a first-prime-scale
physical phase collision saving before any use of the higher return
coordinate \(c_m\).

---

## 1. C07 applies at every voltage value

C07 checkpoint 09 fixes a source chord and prescribes
\[
(\zeta,\theta)=(Z,T).
\]

After normalizing the source gap, its voltage equation is
\[
V(A,q)=0
\]
and the quotient-phase equation is
\[
\Phi_T(A,q)=0.
\]

Their boundary resultant is
\[
\operatorname{Res}_A(V,\Phi_T)
=
9(q-1)^2H(q),
\]
with
\[
\deg H=16
\]
and leading coefficient
\[
[q^{16}]H=-g_0^2\ne0.
\]

Crucially this leading coefficient is independent of the prescribed
voltage \(Z\) and phase \(T\).

Therefore there is no exceptional voltage value, including
\[
Z=0,
\]
that creates a positive-dimensional live target fibre.

Restoring exact-level record provenance costs only \(M^{o(1)}\), proving
(1).

---

## 2. Phase support in a voltage-equal book

Let
\[
\mathcal B_Z
=
\{i:\zeta_i=Z\}
\]
be a rooted book with one common voltage value and
\[
K_Z=|\mathcal B_Z|.
\]

By (1), for every live \(T\),
\[
\boxed{
\#\{i\in\mathcal B_Z:\theta_i=T\}
\le M^{o(1)}.
}
\tag{5}
\]

Hence
\[
\boxed{
|\{\theta_i:i\in\mathcal B_Z\}|
\ge
M^{-o(1)}K_Z.
}
\tag{6}
\]

In particular a critical voltage-equal book with
\[
K_Z\ge n^{2-\varepsilon-o(1)}
\]
occupies
\[
n^{2-\varepsilon-o(1)}
\]
distinct physical quotient-phase values, essentially the full first-prime
phase scale.

This conclusion is independent of the higher Laurent return order.

---

## 3. Weighted phase collision

Let the leaf amplitudes on one dyadic book satisfy
\[
0\le w_i\le\beta,
\]
and define the phase mass
\[
\mu(T)
=
\sum_{\substack{i\in\mathcal B_Z\\\theta_i=T}}w_i,
\qquad
P_Z=\sum_iw_i.
\]

Equation (5) gives
\[
\boxed{
\max_T\mu(T)
\le
M^{o(1)}\beta.
}
\tag{7}
\]

Therefore
\[
\begin{aligned}
\|\mu\|_2^2
&=
\sum_T\mu(T)^2\\
&\le
(\max_T\mu(T))P_Z\\
&\le
\boxed{
M^{o(1)}\beta P_Z.
}
\end{aligned}
\tag{8}
\]

When the dyadic amplitudes are comparable and
\[
P_Z\asymp K_Z\beta,
\]
\[
\boxed{
\|\mu\|_2^2
\le
M^{o(1)}K_Z^{-1}P_Z^2.
}
\tag{9}
\]

This proves (2).

---

## 4. Relative B09 phase collision

The physical one-character return label for two leaves is the quotient
\[
Q_{ij}
=
\theta_j\theta_i^{-1}
\in\mathbf F_p^\times.
\]

Its weighted distribution is the multiplicative autocorrelation
\[
\rho
=
\mu*_\times\widetilde\mu,
\qquad
\widetilde\mu(T)=\mu(T^{-1}).
\]

Explicitly,
\[
\rho(Q)
=
\sum_T\mu(T)\mu(TQ^{-1}).
\tag{10}
\]

Young on the finite multiplicative group gives
\[
\|\rho\|_2
\le
\|\mu\|_1\|\mu\|_2
=
P_Z\|\mu\|_2.
\]

Hence
\[
\boxed{
\sum_Q\rho(Q)^2
\le
M^{o(1)}\beta P_Z^3.
}
\tag{11}
\]

For comparable weights,
\[
\boxed{
\sum_Q\rho(Q)^2
\le
M^{o(1)}K_Z^{-1}P_Z^4.
}
\tag{12}
\]

At critical book size this is (4).

---

## 5. Exact spectral legality

The scalar A03/B09 Mellin expansion already contains one physical
multiplicative character \(\chi\).

On a leaf pair,
\[
\chi(\theta_j)\overline{\chi(\theta_i)}
=
\chi(Q_{ij}).
\tag{13}
\]

Character orthogonality gives
\[
\frac1{p-1}
\sum_\chi
\left|
\sum_iw_i\chi(\theta_i)
\right|^4
=
\sum_Q\rho(Q)^2.
\tag{14}
\]

Thus (11)--(12) are estimates for the exact pre-existing scalar character
average.

There is no fictitious second character and no higher-return Fourier
variable.

---

## 6. Consequence for the m>2 return branch

C08 proves:
\[
m>2
\quad\Longrightarrow\quad
\zeta_i=\zeta_j
\quad\text{for all retained arms}.
\]

Therefore the whole \(m>2\) return family lies in precisely the setting of
Sections 2--5.

So before attempting to place the higher return coordinates
\[
m=5,\ 8,\ \ge9,
\]
one already has
\[
\boxed{
\text{physical B09 relative-phase fourth collision}
\le
K^{-1+o(1)}
\times
\text{coherent scale}.
}
\tag{15}
\]

At the near-quadratic critical book,
\[
K^{-1}
\le
n^{-2+\varepsilon+o(1)}.
\]

Hence higher-return colours are only needed for whatever part of the scalar
proof order has already lost the B09 character.  They are not needed to
create an arithmetic collision saving on the live rooted book itself.

---

## 7. Relation to the m=2 branch

The two critical-book branches now have complementary existing physical
spectra.

### Voltage-dispersed / m=2-visible
C02 checkpoint
\`c02-critical-book-voltage-collision-saving.md\`
gives
\[
n^{-1+\varepsilon+o(1)}
\]
relative-voltage collision saving on the full near-quadratic book.

### Voltage-equal / m>2
The present checkpoint gives the stronger
\[
n^{-2+\varepsilon+o(1)}
\]
relative B09 phase collision saving, because fixed \((Z,T)\) is
finite-to-one rather than merely \(O(n)\)-to-one.

Both coordinates are already physical:
- additive B04 voltage frequency;
- multiplicative B09 Mellin character.

No new spectral coordinate is required for this dichotomy.

---

## 8. Successor

Perform the exact normalization audit against the critical fixed-center book
lower.

The remaining question is no longer local arithmetic:

> does the scalar critical-line lower retain the physical B09 character
> until after localization to the fixed-center rooted book?

If yes, (12)--(14) pay the voltage-equal \(m>2\) branch at a full
first-prime scale, and the higher-return operator-placement problem is
unnecessary there.

If no, identify the exact earlier positive/Bessel step that removes
\(\chi\); that step, rather than \(m=5/8\) arithmetic, is the true remaining
intertwining obstruction.

No global STATUS.md or HANDOFF.md edit is made.
