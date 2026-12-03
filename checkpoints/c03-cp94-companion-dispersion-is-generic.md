# C03 checkpoint 135 — CP94 companion dispersion is the generic full-rank branch, not an arithmetic inverse

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED local-rank interpretation of C04 checkpoint 94. Scalar eighth remains OPEN; the CP94 companion route cannot close the current polarized scalar merely from broad companion support.

C04 checkpoint 94 splits a heavy fixed first-port derivative fibre by the
same-pair companion derivative.

C03 checkpoints 125 and 129 show:

- companion concentration above square-root scale is exceptional and is
  already paid by the companion-complete pair-curve theorem / rank-drop
  ledger;
- after deleting those sectors, the surviving branch has at least
  square-root effective companion support.

It is tempting to treat this broad support as a new arithmetic inverse.

C01's CP94 generic-rank theorem shows that this is the wrong interpretation.

Fix the exact levels and one exact outer score translation
\[
(h,h,U).
\]

The corresponding two-record outer-pair variety has characteristic-zero
dimension
\[
\boxed{5}.
\]

Let
\[
(H_1,Q_1)
\]
be the genuine first-port relative B04/B09 label and
\[
(H_2,Q_2)
\]
the complementary same-pair relative label.

C01 proves that the map
\[
\Phi
=
(H_1,Q_1,H_2,Q_2)
\tag{1}
\]
has generic rank
\[
\boxed{4}
\tag{2}
\]
for every fixed rational depressed cubic, outside the explicit bounded-degree
critical locus.

Since each port contributes only two scalar coordinates, (2) forces

\[
\boxed{
\operatorname{rank}d(H_1,Q_1)=2,
\qquad
\operatorname{rank}d(H_2,Q_2)=2
}
\tag{3}
\]
generically.

More importantly, on a regular fibre
\[
(H_1,Q_1)=b
\]
the tangent space has dimension
\[
5-2=3,
\]
and the companion map restricted to that tangent space has rank

\[
\boxed{
2.
}
\tag{4}
\]

Indeed
\[
\operatorname{rank}d\Phi
=
\operatorname{rank}d(H_1,Q_1)
+
\operatorname{rank}\Bigl(
d(H_2,Q_2)\bigm|_{\ker d(H_1,Q_1)}
\Bigr),
\]
so
\[
4=2+\operatorname{rank}(\cdots).
\]

Thus the companion label is generically a two-dimensional submersion on the
three-dimensional fixed-first-label fibre.

Consequently:

\[
\boxed{
\text{broad companion support on CP94-B is generic full-rank behaviour.}
}
\tag{5}
\]

It is not, by itself, evidence for a lower-dimensional exact carrier.

The CP94 dichotomy should now be interpreted as:

### Branch A — companion concentration
A large fibre of the generic companion map.

This is genuinely exceptional and is already CLOSED by the terminal
pair-curve/rank-drop route.

### Branch B — companion dispersion
The ordinary full-rank locus.

Its broad image is expected; support size or collision delocalization alone
does not provide an arithmetic contradiction.

Combined with the polarized-operator no-transfer theorem, this means the
local CP94 route is exhausted:

\[
\boxed{
\text{Branch A paid;}
\qquad
\text{Branch B generic but invisible to the fixed polarized }XDY.
}
\tag{6}
\]

To make Branch B useful one needs genuinely new **global/proof-order**
information:

- a coupled-polarization carrier which makes both same-pair labels visible
  before shore selection;
- a global incidence theorem coupling many CP94 fibres across centers or
  exact translations;
- or return to the two-center eight-divisor P0 where two actual derivative
  equations are simultaneously present in the existing scalar inverse.

Do not spend further work trying to prove that companion support
\[
K^{1/2},\ K^{1/4},
\]
or even much larger, forces a carrier on the generic CP94 fibre.  Generic
rank predicts precisely such variation.

---

## 1. Fixed-\((h,U)\) outer-pair dimension

Each exact-\(h\) record has dimension three.

Two records have dimension six.

Fixing one literal exact upper-score translation
\[
U=S(R')-S(R)
\]
removes one dimension.

Hence
\[
\boxed{
\dim X_{h,U}=5.
}
\tag{7}
\]

This is also C04 checkpoint 91's fibre-dimension ledger.

---

## 2. Full companion map rank

C01's exact symbolic theorem considers
\[
\Phi:X_{h,U}\dashrightarrow
(\mathbf G_a\times\mathbf G_m)^2
\]
with the four scalar outputs in (1).

It proves a nonzero \(4\times4\) Jacobian minor on the live chart for every
fixed rational cubic.

Thus
\[
\operatorname{rank}d\Phi=4
\]
on a Zariski-open subset.

---

## 3. Each individual port has rank two

Let
\[
A=(H_1,Q_1),
\qquad
B=(H_2,Q_2).
\]

Since
\[
\operatorname{rank}d(A,B)=4
\]
and
\[
\operatorname{rank}dB\le2,
\]
we must have
\[
\operatorname{rank}dA\ge2.
\]

But \(A\) has only two coordinates, so
\[
\operatorname{rank}dA=2.
\]

The same argument gives
\[
\operatorname{rank}dB=2.
\]

This proves (3) without another symbolic calculation.

---

## 4. Companion rank on the heavy first-port fibre

At a regular point of
\[
A=b,
\]
the tangent space is
\[
T_b=\ker dA
\]
and has dimension
\[
5-2=3.
\]

The rank addition formula gives
\[
4
=
2
+
\operatorname{rank}(dB|_{T_b}).
\]

Hence
\[
\boxed{
\operatorname{rank}(dB|_{T_b})=2.
}
\tag{8}
\]

So the generic fibre of the companion label inside a fixed first-port fibre
has dimension
\[
3-2=1.
\]

This is exactly why fixing both port labels produces a curve.

Conversely, allowing the companion label to vary leaves a
three-dimensional family mapping dominantly to a two-dimensional label
space.

Broad companion image is therefore expected.

---

## 5. Interpretation of the square-root dispersion

C03 checkpoint 129 proves, after deleting all power-rich fixed companion
fibres, that
\[
R_{\rm comp}^{\rm eff}\ge K^{1/2-o(1)}.
\]

Equation (8) shows this is not a mysterious extra inverse.

A set of \(K\) integer points on a three-dimensional algebraic fibre may
easily project to \(K^{1/2}\), \(K\), or larger effective support under a
rank-two map.

No characteristic-zero dimension drop follows from this support lower.

Thus checkpoint 129 remains a correct quantitative statement, but its role
is diagnostic, not a route to exact-carrier extraction by itself.

---

## 6. What the four-divisor normal form still contributes

C02's four-divisor normal form remains valuable for:

- explicit reconstruction;
- excluding \(U=0,\pm h\);
- fixed-support gcd arithmetic;
- building literal countermodels or deeper p/q lifting.

But the mere fact that the companion rational function takes many values on
the fixed-first-label solutions is compatible with generic rank and should
not be treated as a contradiction.

A useful four-divisor theorem would need a stronger statement, for example:

- the **same companion value** is too popular;
- two independent derivative constraints occur on the same divisor tuple;
- broad companion image conflicts with an external global low-doubling
  structure already forced elsewhere;
- a second prime supplies an independent exact relation.

Without such extra input, image expansion is generic.

---

## 7. Consequence for checkpoint 133

C03 checkpoint 133 derives a correct shared-root formula for the companion
B04 additive coordinate.

That formula remains useful algebra.

But its support split
\[
|\mathcal C_{\rm add}|\ge K^{1/4}
\quad\text{or}\quad
|\mathcal C_{\rm mult}|\ge K^{1/4}
\]
should now be read as a decomposition of generic companion variation, not as
an inverse theorem.

Neither branch is expected to force a carrier merely from broad support.

---

## 8. Canonical next P0

The local CP94 branch is now structurally exhausted:

\[
\boxed{
\begin{array}{ll}
\text{large companion fibre} & \to \text{paid curve/rank drop},\\
\text{broad companion image} & \to \text{generic rank-four locus}.
\end{array}
}
\]

The highest-value arithmetic P0 returns to the **two-center eight-divisor
system**, because there two fixed derivative equations are simultaneously
present in the scalar inverse and are not auxiliary companion observables.

After C03 checkpoint 134, the correct cleaned system is:

- all eight divisor codes are q-units;
- p-support lies in at most one role row;
- two genuine q-field derivative equations;
- exact score parallelogram;
- pairwise outside-mask gcd restrictions.

That is the next place where a non-generic dimension drop could occur.

---

## 9. Verdict

**PROVED:** CP94 Branch B companion dispersion is generic full-rank
behaviour.

**CLOSED AS A LOCAL INVERSE ROUTE:** no further carrier should be sought from
companion support size alone.

**NEXT:** resume the two-center eight-divisor P0 or prove a genuinely new
coupled-polarization/global incidence theorem.
