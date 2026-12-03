# C04 checkpoint 39 — fixed-center walk \((Z,Q)\) fibres are bounded off a constant boundary menu

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED generic two-neighbor closing theorem + weighted exceptional-boundary charge. Scalar eighth remains OPEN.

C08 checkpoint 21 leaves one same-frequency obstruction:
\[
\frac1{p(p-1)}\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4.
\]
The phase-blind treatment of one port loses one power \(A_t/B_t\).

The correct place to seek that second gain is not another one-edge fibre.
Keep the actual two-port center record fixed and solve for the **two
neighbor records at once** from the two physical walk invariants:

- the half-word multilevel voltage \(Z\);
- the half-word B09 quotient phase \(Q\).

This checkpoint proves that the two-neighbor map has bounded fibres except
on a constant-size menu of graph-boundary pairs.  The exceptional menu is
small enough to be paid from the true fixed-endpoint load.

The resulting collision-energy upper bound is
\[
\boxed{
\mathcal E_{H,\nu}
\ll
M^{o(1)}J_t^4
\left(
A_t^2B_t^2+U_tB_t^3
\right),
}
\tag{0}
\]
where
\[
U_t:=\max_x A_x(t)\le n^{1+o(1)}.
\]
Since on the hard level
\[
B_t\gg A_t^2/n,\qquad A_t\ge n^{1+\delta-o(1)},
\]
both terms in (0) save a further \(n^{-\delta+o(1)}\) relative to C08
checkpoint 21.

No second character or artificial voltage projector is introduced.

---

## 1. Fixed-center two-port walk

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
over one active first-prime field
\[
p\equiv 11\pmod{12}.
\]

Fix one full center record.  Its two source-port chords have the common
center endpoint
\[
c_1=(x,y_1),\qquad c_2=(x,y_2),
\]
with
\[
x,y_1,y_2
\]
distinct on the cleaned chart.

Fix an ordered graph boundary
\[
(z_1,z_2).
\]
The two target chords are
\[
d_1=(z_1,w_1),\qquad d_2=(z_2,w_2).
\]

Let
\[
\epsilon_1,\epsilon_2\in\{\pm1\}
\]
be the fixed two-port orientation signs.

For one edge put
\[
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{q}{j-q},
\qquad
j=x-y,\quad q=z-w,
\]
and let
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d)
\]
be the actual physical B09 quotient phase.

Define the two physical half-word invariants
\[
\boxed{
Z(w_1,w_2)
=
\epsilon_1\mathcal W(c_1,d_1)
+
\epsilon_2\mathcal W(c_2,d_2),
}
\tag{1}
\]
\[
\boxed{
Q(w_1,w_2)
=
\theta(c_1,d_1)^{\epsilon_1}
\theta(c_2,d_2)^{\epsilon_2}.
}
\tag{2}
\]

The target is a uniform fibre bound for
\[
(Z,Q)=(Z_0,Q_0).
\]

---

## 2. One-edge voltage and phase as rational functions of the companion

Fix one source
\[
c=(x,y)
\]
and one graph boundary root
\[
z.
\]
Write the target as
\[
d=(z,w).
\]

### Voltage

A direct polynomial division gives
\[
\mathcal W(c;z,w)
=
-w^3+(x-y)w^2+L_{x,y,z}w+C_{x,y,z}
+
\frac{R_{x,y,z}}{w+x-y-z},
\tag{3}
\]
with
\[
\boxed{
R_{x,y,z}
=
3(x-y)^2(x-z)(y+z).
}
\tag{4}
\]

Thus, off the already-separated factors,
\(\mathcal W\) has exactly two poles on \(\mathbf P^1\):

- \(w=\infty\), of order \(3\);
- \[
  \pi_{x,y,z}=z-x+y,
  \]
  of order \(1\).

### B09 quotient phase

Main commit \`0301e7c6\` gives
\[
\theta(c;z,w)
=
\text{const}_{c,z}
\frac{N_{c,z}(w)}{D_{c,z}(w)}
\]
with \(N,D\) genuine quadratics.

At infinity,
\[
\boxed{
\theta(c;z,w)
=
\tau_{x,y,z}
\left(
1+\frac{\gamma_{x,y,z}}{w}
+O(w^{-2})
\right),
}
\tag{5}
\]
where
\[
\boxed{
\tau_{x,y,z}
=
\frac{\kappa+x^2+xz+z^2}
     {\kappa+x^2+xy+y^2},
}
\tag{6}
\]
and
\[
\boxed{
\gamma_{x,y,z}
=
\frac{
(y-z)
(\kappa+x^2+2xy+2xz-2yz)
}{
(x-y)(x-z)
}.
}
\tag{7}
\]

The source denominator in (6) is nonzero because the live source chord has
nonzero score.

At the finite voltage pole
\[
w=\pi_{x,y,z},
\]
the phase value is
\[
\boxed{
\theta(c;z,\pi)
=
\frac{
(x-z)(\kappa+x^2+xz+z^2)
}{
(x-y)(\kappa+x^2+xy+y^2)
}.
}
\tag{8}
\]

Its logarithmic derivative there is
\[
\boxed{
\ell_{x,y,z}
:=
\left.\frac{\theta'}{\theta}\right|_{w=\pi}
=
-\frac{
(y-z)(2x-y-z)
}{
3(x-y)(x-z)(y+z)
}.
}
\tag{9}
\]

Divide by the voltage residue:
\[
\boxed{
\rho_{x,y,z}
:=
\frac{\ell_{x,y,z}}{R_{x,y,z}}
=
-\frac{
(y-z)(2x-y-z)
}{
9(x-y)^3(x-z)^2(y+z)^2
}.
}
\tag{10}
\]

All identities are exact rational identities in characteristic zero and may
be reduced modulo every good active first prime.

---

## 3. A positive-dimensional \((Z,Q)\)-fibre must pair voltage poles

Suppose the two cleared equations
\[
Z(w_1,w_2)=Z_0,
\qquad
Q(w_1,w_2)=Q_0
\tag{11}
\]
have a positive-dimensional live common component \(\mathcal C\).

Neither \(w_1\) nor \(w_2\) can be constant on \(\mathcal C\): if one were
constant, (1) would force the other voltage to be constant, and the
one-variable rational voltage is nonconstant.

Normalize \(\mathcal C\).  At any place where \(w_1\) reaches a pole of its
voltage, equation (1) forces \(w_2\) to reach a pole of its voltage as well.
Hence every common component has one of four pole-pair types:

1. infinity--infinity;
2. infinity--finite;
3. finite--infinity;
4. finite--finite.

The phase equation (2) imposes a first nontrivial compatibility condition in
each type.

---

## 4. Infinity--infinity forces equality of the Laurent coefficients

Let
\[
\gamma_i:=\gamma_{x,y_i,z_i}.
\]

At an infinity--infinity place write
\[
w_2=\varrho w_1+O(1).
\]

The cubic leading terms in (3) force
\[
\varrho^3=-\epsilon_1/\epsilon_2.
\tag{12}
\]

The first nonconstant term in the phase equation gives
\[
\epsilon_1\gamma_1
+
\epsilon_2\frac{\gamma_2}{\varrho}
=0.
\tag{13}
\]

Cubing (13) and using (12) yields
\[
\gamma_1^3=\gamma_2^3.
\tag{14}
\]

But
\[
p\equiv 11\pmod{12}
\quad\Longrightarrow\quad
p\equiv2\pmod3,
\]
so \(\mathbf F_p^\times\) has no nontrivial cube roots of unity.  Therefore
\[
\boxed{
\gamma_1=\gamma_2.
}
\tag{15}
\]

This also covers the zero case.

For fixed \((x,y_2)\) and prescribed value \(\gamma_1\), equation
\[
\gamma_{x,y_2,z_2}=\gamma_1
\tag{16}
\]
is a genuine quadratic equation in \(z_2\): after clearing the one linear
denominator, the numerator has leading coefficient
\[
-2(x-y_2)\ne0.
\]

Hence infinity--infinity common components are possible for at most
\[
\boxed{2}
\]
values of the second boundary root \(z_2\), once \(z_1\) is fixed.

---

## 5. Mixed infinity--finite branches force a zero Laurent coefficient

Suppose \(w_1\to\infty\) while
\[
w_2\to\pi_{x,y_2,z_2}.
\]

The voltage pole orders are \(3\) and \(1\), so in a local parameter the
second displacement occurs three times later than \(w_1^{-1}\).

The first varying term of the phase product therefore comes entirely from
(5) on the infinity side.  Constancy of \(Q\) forces
\[
\boxed{
\gamma_{x,y_1,z_1}=0.
}
\tag{17}
\]

The opposite mixed branch forces
\[
\boxed{
\gamma_{x,y_2,z_2}=0.
}
\tag{18}
\]

For fixed source \((x,y)\), the numerator of (7) is a genuine quadratic in
\(z\).  Thus each source has at most two such boundary roots.

We place these roots into the individual exceptional boundary menu
\[
\mathcal Z_0(x,y).
\]

---

## 6. Finite--finite branches force equality of one rational boundary invariant

At a finite--finite pole pair write
\[
w_i=\pi_i+t_i.
\]

Using (3),
\[
\mathcal W_i
=
R_i/t_i+O(1).
\]

The leading cancellation in (1) fixes the ratio \(t_2/t_1\).
Differentiating the logarithm of (2) at the same place and using that ratio
cancels the orientation signs.  The necessary condition is exactly
\[
\boxed{
\frac{\ell_1}{R_1}
=
\frac{\ell_2}{R_2},
}
\]
that is,
\[
\boxed{
\rho_{x,y_1,z_1}
=
\rho_{x,y_2,z_2}.
}
\tag{19}
\]

For fixed \((x,y_2)\) and fixed right side, equation (19) has degree at most
four in \(z_2\), because (10) has numerator degree \(2\) and denominator
degree \(4\).

Moreover it is nonconstant: its denominator has a genuine
\((x-z_2)^2\) factor while its numerator has degree only \(2\).

Hence finite--finite common components lie over at most
\[
\boxed{4}
\]
second-boundary values.

---

## 7. Individual degenerate boundary values are also a constant menu

The preceding expansions require

- \(z\ne x\);
- \(y+z\ne0\), so the finite voltage pole is genuine;
- \[
  \kappa+x^2+xz+z^2\ne0,
  \]
  so the phase has nonzero finite leading value;
- \(\gamma_{x,y,z}\ne0\) when using the mixed-pole exclusion.

For one fixed source these conditions remove only \(O(1)\) boundary roots:

- one root \(z=-y\);
- at most two roots of the quadratic
  \[
  \kappa+x^2+xz+z^2=0;
  \]
- at most two roots of the numerator of (7);
- the already-forbidden \(z=x\).

Call their union
\[
\mathcal Z_{\rm ind}(x,y),
\qquad
|\mathcal Z_{\rm ind}(x,y)|=O(1).
\tag{20}
\]

Therefore:

> Fix a live center \((x,y_1,y_2)\) and a first boundary
> \(z_1\notin\mathcal Z_{\rm ind}(x,y_1)\).
> Then there are only \(O(1)\) values of \(z_2\) for which a
> positive-dimensional common component of (11) is not excluded by
> Sections 4--6.

An explicit safe bound is \(12\).

---

## 8. Generic fibre is at most 20 over the residue field

Clear denominators in (1).

For one port the voltage has numerator degree \(4\) and denominator degree
\(1\).  Hence
\[
Z(w_1,w_2)=Z_0
\]
becomes one polynomial of total degree at most \(5\).

After choosing the orientation signs, (2) is obtained by multiplying or
inverting two quadratic-over-quadratic phase functions.  Clearing
denominators gives one polynomial of total degree at most \(4\).

Outside the boundary menus of Section 7 and the \(O(1)\) second-boundary
menus of Sections 4 and 6, the pole analysis proves that these two
polynomials have no live common component.

Bézout therefore gives
\[
\boxed{
\#\{(w_1,w_2):
(Z,Q)=(Z_0,Q_0)\}
\le 5\cdot4=20
}
\tag{21}
\]
over the residue field.

Fixed-\(t\) provenance for the two selected target chords contributes only
\(M^{o(1)}\) original neighbor-record decorations.  Thus the physical
two-neighbor walk fibre is \(M^{o(1)}\).

---

## 9. The exceptional boundary menu is target-scale under the true endpoint load

Let
\[
A_x(t)
=
\sum_{R:\,x\in V(R)}\frac1{N_{g(R)}},
\qquad
B_t=\sum_xA_x(t)^2,
\]
and
\[
U_t:=\max_xA_x(t).
\]

C02's weighted fixed-endpoint bound gives
\[
\boxed{
U_t\le n^{1+o(1)}.
}
\tag{22}
\]

Consider the C08 checkpoint-20 collision expansion
\[
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
\]

Fix three two-port walks and the fourth center record.  Equality of the two
word invariants prescribes the fourth walk's \((Z,Q)\).

### Generic fourth boundary

By (21), the fourth neighbor pair has \(M^{o(1)}\) total reciprocal-row
weight.

The first common-boundary word contributes
\[
\sum_{a,b}A_a(t)^2A_b(t)^2
=
B_t^2.
\]

The free third walk contributes
\[
\sum_{c,d}A_c(t)A_d(t)
=
A_t^2.
\]

Summing the four center weights contributes
\[
J_t^4.
\]

Hence the generic collision mass is
\[
\boxed{
\ll
M^{o(1)}A_t^2B_t^2J_t^4.
}
\tag{23}
\]

### Exceptional fourth boundary

If the first boundary of the fourth center is individually exceptional,
there are only \(O(1)\) such first boundaries.  Leave the opposite neighbor
free and use the one-character fixed-boundary closing theorem for the other
edge.  Its total contribution is
\[
\ll M^{o(1)}U_tB_t
\]
for the second common-boundary word.

If the first boundary is generic but the second boundary belongs to the
\(O(1)\) menu from Sections 4 or 6, leave the first neighbor free and close
the second from the prescribed total phase.  Again
\[
\sum_c
A_c(t)^2
\sum_{d\in\mathcal E(c)}A_d(t)
\le
O(1)U_tB_t.
\tag{24}
\]

Multiplying by the unrestricted first word \(B_t^2\) and the center factor
\(J_t^4\) gives
\[
\boxed{
\ll
M^{o(1)}U_tB_t^3J_t^4.
}
\tag{25}
\]

Combining (23),(25) proves (0).

---

## 10. Second spectral power saving

C08 checkpoint 21 gives
\[
B_t\gg A_t^2/n.
\tag{26}
\]

Therefore
\[
\frac{A_t^2B_t^2}{A_tB_t^3}
=
\frac{A_t}{B_t}
\ll
\frac n{A_t},
\tag{27}
\]
and
\[
\frac{U_tB_t^3}{A_tB_t^3}
=
\frac{U_t}{A_t}.
\tag{28}
\]

On the hard scalar-failure level,
\[
A_t\ge n^{1+\delta-o(1)},
\qquad
U_t\le n^{1+o(1)}.
\]

Hence both ratios are
\[
\le n^{-\delta+o(1)}.
\]

Thus checkpoint 39 improves C08 checkpoint 21 by a second fixed power:
\[
\boxed{
\mathcal E_{H,\nu}
\ll
n^{-\delta+o(1)}
\left(A_tB_t^3J_t^4\right).
}
\tag{29}
\]

Equivalently, relative to the phase-blind
\[
B_t^4J_t^4
\]
carrier, the two physical spectral coordinates now save
\[
\boxed{
n^{-2\delta+o(1)}.
}
\tag{30}
\]

The remaining question is quantitative: compare (0) against C08
checkpoint-18's lower
\[
\mathcal E_{H,\nu}\ge n^{16\delta-o(1)}
\]
using the full hard-level \(D_t,A_t,B_t,J_t\) ledger.

---

## 11. Exact scope and successor

**PROVED here:**

- generic fixed-center/fixed-boundary \((Z,Q)\) walk fibres are absolute
  bounded (at most \(20\) residue pairs before provenance);
- every possible positive-dimensional degeneration lies on a constant
  boundary menu detected by explicit Laurent invariants;
- the menu is paid by the true fixed-endpoint load \(U_t\);
- the genuine joint collision upper improves to (0).

**Not claimed:**

- scalar eighth closure;
- any independent second character;
- any \(p^{-1}\) voltage gain outside the genuine joint collision identity.

**Successor:** insert the strongest current hard-level upper bounds for
\(A_t,B_t,J_t\) into (0).  If a power remains, localize the larger of the two
terms in (0) and attack only that term; do not return to one-edge closing.
