# C08 verifier — CP94 companion dispersion is not the existing two-port Fourier coordinate: exact arity mismatch

**Status: PROVED operator-typing correction. CP94 Branch-B collision saving is genuine arithmetic information but is not directly the C08 CP20 joint Fourier energy. Scalar eighth remains OPEN.**

C04 checkpoint 94 studies one heavy fixed-(e,d,b) one-port derivative fibre

\[
A=\{s:s,s+d\in\mathcal B,\ \partial_d\ell_e(s)=b\}.
\]

On the same ordered record pair it evaluates the other physical port

\[
c(s)=\partial_d\rho_e(s)
\]

and in Branch B obtains

\[
\sum_c n(c)^2\le K^{-\delta}|A|^2.
\tag{1}
\]

C02 checkpoint e853b3e8 observes the algebraically correct identity

\[
\partial_d\bigl(\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}\bigr)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
\tag{2}
\]

It then identifies (2) with the complete two-port word derivative seen by the existing C08 joint additive-voltage / one-character Fourier transform.

That final identification is **not type-correct for the actual C08 CP20 walk operator**.

The genuine two-port walk has two independent outer records:

\[
\boxed{
W=(s,e,u),\qquad s\in L_e,\quad u\in R_e,
}
\tag{3}
\]

and its half-word label is

\[
\boxed{
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}\rho_e(u)^{\varepsilon_R}.
}
\tag{4}
\]

There is no scalar walk atom \(\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}\) in the polarized cross-code carrier.

Indeed \(u=s\) is excluded by the cross-code condition:

\[
\lambda(e,s)\ne\lambda(e,u)\Longrightarrow s\ne u.
\tag{5}
\]

Therefore (1) is the Fourier collision energy of a legitimate **same-record auxiliary label map**, but not of the existing two-port walk coordinate \((Z(W),Q(W))\).

This resolves the apparent conflict between C04 CP95 and C02 e853b3e8: the same-record Parseval identity is correct, but its identification with CP20 is not.

---

## 1. Actual CP20 walk arity

For one retained walk \(W=(r,s,u)\),

\[
Z(W)
=
\varepsilon_1\zeta(e_1(r,s))
+
\varepsilon_2\zeta(e_2(r,u)),
\]

\[
Q(W)
=
\nu(e_1(r,s))^{\varepsilon_1}
\nu(e_2(r,u))^{\varepsilon_2}.
\]

Equivalently,

\[
(Z(W),Q(W))
=
\ell_r(s)^{\varepsilon_L}\rho_r(u)^{\varepsilon_R}
\]

in \(G_q=\mathbf F_q\times\mathbf F_q^\times\), up to fixed orientation.

The two arguments \(s,u\) are independent physical outer records.

The twisted walk matrix sums

\[
K_{\xi,\chi}(a,b)
=
\sum_{W:\partial W=(a,b)}
\omega(W)
\gamma_{\xi,\chi}(\mathcal W_r(s,u)),
\]

and the joint collision energy is

\[
\frac1{q(q-1)}
\sum_{\xi,\chi}\|K_{\xi,\chi}\|_{HS}^4.
\tag{6}
\]

Thus the existing Fourier family acts on a two-neighbor walk variable.

---

## 2. CP94 is a one-neighbor diagonal observable

Define the same-record auxiliary product

\[
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}.
\tag{7}
\]

Then CP94 gives exactly

\[
\partial_d\widetilde W_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
\tag{8}
\]

This is a valid physical function of the full record \(s\), but it is the diagonal restriction \(u=s\) of the formal two-argument product (4).

That diagonal is absent from the actual cross-code walk support.

Hence Parseval for (8) is not automatically one of the terms in (6).

---

## 3. Two-copy port duplication does not fix the support mismatch

Before polarization both port evaluations exist deterministically, so one may formally copy each neighbor into \((s,L)\) and \((s,R)\). The copy map itself has only constant Hilbert norm.

However the desired same-record product would use the walk pair \(((s,L),(s,R))\). For this pair the original outer code is identical on both shores, so the cross-code projector deletes/cancels exactly this diagonal lane.

Thus the problem is not merely the norm of a two-copy vertex map. The desired CP94 product lies outside the support of the cross-code two-port operator.

---

## 4. Correct derivative of an actual two-port walk

For actual translated walk data

\[
(s,u)\mapsto(s+d_L,u+d_R),
\]

the complete derivative is

\[
\boxed{
\partial_{(d_L,d_R)}\mathcal W_e(s,u)
=
\bigl(\partial_{d_L}\ell_e(s)\bigr)^{\varepsilon_L}
\bigl(\partial_{d_R}\rho_e(u)\bigr)^{\varepsilon_R}.
}
\tag{9}
\]

This is exactly visible to the existing joint Fourier transform.

CP94 Branch B instead supplies the second factor at \(u=s\):

\[
\partial_d\rho_e(s).
\]

Therefore a type-correct use of Branch B requires an additional theorem that supplies **actual right records** \(u\) whose right-port derivative is coupled to the left heavy pair.

---

## 5. Minimal legal salvage routes

There are exactly three currently legal ways to use CP94-B.

### A. Actual right-neighbor synchronization

Construct many real translated walk pairs \((s,u)\), \((s+d_L,u+d_R)\) whose actual right derivative is coupled to the CP94 companion statistic. Then (9) inserts directly into CP20.

### B. Bounded-degree intertwiner

Prove a physical bounded-fibre map \(s\mapsto u(s)\) into actual right-neighbor support such that

\[
\partial_{d_R}\rho_e(u(s))
=
\partial_d\rho_e(s)
\]

or a fixed bijective transform thereof, with explicit copy norm and original reciprocal-row weights.

### C. Pure arithmetic use

Use broadness of \(c(s)\) only as an arithmetic obstruction to the cubic CRT strip, without claiming Fourier orthogonality.

---

## 6. Relation to CP92

CP92 constructs genuine four-record translated objects in which a left derivative and an independent right derivative both occur in actual physical port positions. That construction is type-correct because the two labels belong to real two-port data.

Its higher characteristic-zero dimension is also real and must be paid. CP92 is not superseded by the same-record Parseval identity (8).

---

## 7. Verifier verdict

Correct parts of e853b3e8:

- CP94 companion collision saving is genuine;
- the group identity (8) is exact;
- Parseval on the auxiliary same-record map is exact;
- no second multiplicative character is needed for that auxiliary transform.

Incorrect operator-placement claim:

\[
\boxed{
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\text{ is the existing CP20 two-port half-word.}
}
\tag{10}
\]

The actual CP20 half-word is (4), with two independent outer records.

Therefore

\[
\boxed{
\text{CP94-B remains arithmetic delocalization until an actual two-neighbor intertwining theorem is supplied.}
}
\tag{11}
\]

This independently confirms the C04 CP95 ledger and the integrator correction on issue #23.

No global STATUS.md or HANDOFF.md edit is made.
