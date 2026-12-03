# C01 correction — C02 e853b3e8 Fourier identity is for a counterfactual same-record product, not the existing polarized two-port walk

**Status: PROVED cross-owner operator-typing correction. Scalar eighth remains OPEN.**

C02 commit \`e853b3e8\` proves a correct group identity for the same-record product
\[
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R}.
\]
Namely, on a CP94 heavy left derivative fibre
\[
\partial_d\ell_e(s)=b,
\qquad
c(s):=\partial_d\rho_e(s),
\]
one has
\[
\partial_d\widetilde W_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
\]

The resulting Parseval identity for the distribution of
\(\partial_d\widetilde W_e(s)\) is also correct.

However, \(\widetilde W_e(s)\) is **not** the half-word invariant appearing
in C08's genuine polarized two-port operator.

The actual physical two-port walk is
\[
W=(s,e,u),
\qquad
s\in L_e,\quad u\in R_e,
\]
with independent outer leaves, and its genuine twist is
\[
\boxed{
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
}
\tag{1}
\]

This is exactly the factorization used in
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

Consequently CP94's same-record companion derivative \(c(s)\) is not,
without an additional intertwiner, a derivative of the existing scalar walk
coordinate.

The precise derivative identities are:

### only the actual left leaf is translated
\[
\boxed{
\mathcal W_e(s+d,u)\mathcal W_e(s,u)^{-1}
=
b^{\varepsilon_L};
}
\tag{2}
\]
the companion derivative \(c(s)\) does not appear;

### both actual independent leaves are translated
\[
\boxed{
\mathcal W_e(s+d,u+d)\mathcal W_e(s,u)^{-1}
=
b^{\varepsilon_L}
\bigl(\partial_d\rho_e(u)\bigr)^{\varepsilon_R};
}
\tag{3}
\]
the right factor is the derivative at the actual right leaf \(u\), not
\(c(s)\);

### the C02 same-record formula
\[
b^{\varepsilon_L}c(s)^{\varepsilon_R}
\]
is recovered from (3) only after the extra identification
\[
u=s.
\tag{4}
\]
But the polarized carrier assigns one physical outer occurrence to one
shore, and C04 CP95 explicitly records that (4) is not an existing walk
state.

Therefore the claim in e853b3e8 that CP94-B is “already typed to the
existing joint two-port Fourier average” is too strong.

What is proved is a valid Fourier identity for the **counterfactual
same-record complete label**
\(\widetilde W_e(s)\).

To use the \(K^{-\delta}\) companion collision saving in the scalar proof,
one still needs one of:

1. a re-polarization theorem placing the same physical pair in both port
   roles with explicit norm/weight cost;
2. a same-record-to-actual-walk intertwiner identifying
   \(c(s)\) with an already-retained right-shore coordinate;
3. a lower bound formed before polarization on a same-record refined object.

No second multiplicative character is needed; the obstruction is the
physical outer-role assignment.

---

## 1. Exact C08 operator state

C08 checkpoint 20 defines one genuine two-port walk by

- center record \(e\);
- port-1 neighbor \(s\);
- port-2 neighbor \(u\);
- ordered graph boundary.

The walk voltage and one-character phase are
\[
Z(W)
=
\varepsilon_L\zeta_L(e,s)
+
\varepsilon_R\zeta_R(e,u),
\]
\[
Q(W)
=
\nu_L(e,s)^{\varepsilon_L}
\nu_R(e,u)^{\varepsilon_R}.
\]

Equivalently, in the relative-label notation used by CP70,
\[
(Z(W),Q(W))
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
\]

The twisted walk matrix is
\[
K_{\xi,\chi}(a,b)
=
\sum_{W:\partial W=(a,b)}
\omega(W)
e_q(\xi Z(W))
\chi(Q(W)),
\]
and factors exactly as
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

Thus the existing Fourier coordinate is attached to the pair
\[
(s,u),
\]
not to a single outer record \(s\).

---

## 2. CP94 companion derivative lives on a different pair-state

CP94 begins with one exact strip translation \(d\) and one left derivative
fibre
\[
A
=
\{s:
\partial_d\ell_e(s)=b\}.
\]

On the same ordered physical record pair
\[
(s,s+d)
\]
it evaluates
\[
c(s)=\partial_d\rho_e(s).
\]

So CP94's full derivative state
\[
(b,c(s))
\]
belongs to the **same-record pair-state**
\[
(s,s+d).
\]

This is a perfectly legitimate deterministic arithmetic state.

But the actual walk Hilbert atom belongs to the independent two-leaf state
\[
(s,u).
\]

These are different multilinear objects.

---

## 3. Derivative of the actual walk

Let
\[
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
\]

If one applies the fixed strip translation only to the left leaf,
\[
(s,u)\mapsto(s+d,u),
\]
then
\[
\begin{aligned}
\mathcal W_e(s+d,u)
\mathcal W_e(s,u)^{-1}
&=
\left(
\ell_e(s+d)\ell_e(s)^{-1}
\right)^{\varepsilon_L}\\
&=
b^{\varepsilon_L}.
\end{aligned}
\]

So CP94-B's delocalized \(c(s)\) is invisible to that actual walk
derivative.

If instead both actual leaves are translated,
\[
(s,u)\mapsto(s+d,u+d),
\]
then
\[
\mathcal W_e(s+d,u+d)
\mathcal W_e(s,u)^{-1}
=
b^{\varepsilon_L}
\left(
\rho_e(u+d)\rho_e(u)^{-1}
\right)^{\varepsilon_R}.
\]

The companion value is
\[
c(u),
\]
not \(c(s)\).

Hence broadness of \(c(s)\) on the heavy left fibre does not by itself give
broadness of the genuine two-leaf derivative.

---

## 4. Why setting u=s is not a harmless notation change

The C02/C04 carrier is obtained by a deterministic/random port split
\[
\mathcal N_e=L_e\sqcup R_e.
\]

A left occurrence of record \(s\) is an atom in the \(L_e\) shore.
The same physical occurrence is not simultaneously the right atom of the
same walk.

Formally evaluating \(\rho_e(s)\) is legal arithmetic.
Using it as the right factor of the actual monomial requires another
placement/copy theorem.

This is exactly C04 CP95's conclusion.

Therefore
\[
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R}
\]
must not be renamed the genuine two-port half-word unless such a theorem is
supplied.

---

## 5. What remains valid from e853b3e8

The following statements remain correct and useful.

1. The group identity
   \[
   \partial_d\widetilde W_e(s)
   =
   b^{\varepsilon_L}c(s)^{\varepsilon_R}.
   \]

2. The collision equality
   \[
   \sum_g
   \#\{s:\partial_d\widetilde W_e(s)=g\}^2
   =
   \sum_c n(c)^2.
   \]

3. The additive-times-multiplicative Parseval identity for this
   counterfactual same-record distribution.

4. The weighted dyadic version of that Parseval identity.

What is not established is the operator-placement sentence identifying
that Parseval expression with a local second moment of the existing
\(X_{\xi,\chi}DY_{\xi,\chi}\) scalar walk.

---

## 6. Sharp role-separated model remains an obstruction

C01's role-separated common-direction model has

- a left record population \(L_e\);
- a disjoint right record population \(R_e\);
- near-maximal complete-word Young energy;
- broad physical label structure on each shore.

One may define both \(\ell_e(s)\) and \(\rho_e(s)\) arithmetically for every
full record \(s\), so the same-record product
\(\widetilde W_e(s)\) exists.

But the scalar word still uses
\[
\ell_e(s)\rho_e(u)
\qquad
(s\in L_e,\ u\in R_e).
\]

The distribution of \(\partial_d\widetilde W_e(s)\) on the left population
can be arbitrarily broad without forcing any saving in the independent
right reservoir.

Thus the placement gap is real at the abstract operator level.

---

## 7. Corrected CP94-B frontier

The CP94 split should currently be routed as follows.

### Branch A — companion concentration
Many same physical pairs carry fixed
\[
(d,b,c_*).
\]
This is a genuine two-port arithmetic condition and can be sent directly to
the two-record exact-curve/rank-drop ledger.

### Branch B — companion dispersion
The counterfactual same-record derivative
\[
\partial_d\widetilde W_e(s)
\]
has fixed-power collision saving.

This is strong arithmetic information, but the scalar proof still needs a
placement theorem before that saving reaches the actual independent-leaf
walk operator.

The obstruction is **not** a missing character; it is the port
polarization/role map.

---

## 8. Falsifiable successor

The cheapest possible repair is a re-polarization lemma.

Starting from a heavy fixed-\((e,d,b)\) left derivative family \(A\), seek
a second port split for which a fixed-power fraction of pairs
\[
(s,s+d),\qquad s\in A,
\]
are exposed with one endpoint occurrence on each actual shore in a way that
the genuine walk derivative contains
\[
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
\]

The proof must preserve

- original reciprocal-row weights;
- root privacy;
- the one actual character;
- exact strip translation \(d\);
- and must state the copy/polarization norm explicitly.

If such a split exists at constant/subpower cost, CP94-B becomes a real
scalar saving by the Parseval identity already proved in e853b3e8.

If no such split exists, the failure itself is a structural concentration
of the heavy derivative graph against the port partition and should be
routed to a deterministic bipartite/role carrier.

No global STATUS.md / HANDOFF.md edit is made.
