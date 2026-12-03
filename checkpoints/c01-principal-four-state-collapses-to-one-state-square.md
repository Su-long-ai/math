# C01 checkpoint — after principal projection the entire four-state code collapses to the one-state exact-level square

**Status: PROVED exact factorization / owner-target retyping. Scalar eighth remains OPEN.**

The previous two checkpoints show that the scalar same-carry lower lives in
the principal native product character and that the native product character
is the same A03/B09 character variable.

This note records the resulting exact simplification.

Fix one genuine first prime \(p\) and one exact nonzero carry \(t\).  Let
\(\mathcal E_{p,t}\) be the retained physical conditional records on that
level.  Write their genuine complex coefficients as
\[
a_e
=
\omega_e\,\zeta_e,
\qquad
\omega_e=\frac{n^{-2}}{N_{g(e)}},
\qquad
|\zeta_e|\le1.
\tag{1}
\]

For an ordered pair \(e,e'\in\mathcal E_{p,t}\), define the native four-state
difference labels
\[
\tau=C_{e'}-C_e,
\qquad
z=-(A_{e'}-A_e)(B_{e'}-B_e).
\tag{2}
\]

Let
\[
H_{p,t}(\tau,z)
=
\sum_{\substack{e,e'\in\mathcal E_{p,t}\\
\text{labels }(\tau,z)}}
a_e\overline{a_{e'}}.
\tag{3}
\]

Then, with no estimate at all,
\[
\boxed{
\sum_{\tau,z}H_{p,t}(\tau,z)
=
\left|
\sum_{e\in\mathcal E_{p,t}}a_e
\right|^2.
}
\tag{4}
\]

Thus the principal four-state mode is exactly the square of the original
one-state exact-level coefficient.

No difference-product geometry survives the coherent sum.

## 1. Proof

Every ordered pair
\[
(e,e')\in\mathcal E_{p,t}^2
\]
has exactly one label
\[
(\tau,z)
\]
given by (2).  Therefore the label classes partition the complete ordered
pair set:
\[
\sum_{\tau,z}H_{p,t}(\tau,z)
=
\sum_{e,e'\in\mathcal E_{p,t}}
a_e\overline{a_{e'}}.
\]

The right side factors:
\[
\sum_{e,e'}a_e\overline{a_{e'}}
=
\left(\sum_ea_e\right)
\overline{\left(\sum_{e'}a_{e'}\right)}.
\]
This proves (4).

The same identity holds after any deterministic physical deletion, dyadic
row restriction, endpoint-disjoint restriction, or retained role split.

## 2. Positive envelope

Since
\[
|a_e|\le \omega_e,
\]
\[
\left|
\sum_{e\in\mathcal E_{p,t}}a_e
\right|
\le
\sum_{e\in\mathcal E_{p,t}}\omega_e.
\]

The positive envelope is exactly A01's row-normalized exact-level mass:
\[
\boxed{
\sum_{e\in\mathcal E_{p,t}}\omega_e
=
W_p(t)
=
\frac1{n^2}
\sum_g\frac{C_g(t)}{N_g}.
}
\tag{5}
\]

Hence
\[
\boxed{
\left|
\sum_{\tau,z}H_{p,t}(\tau,z)
\right|
\le
W_p(t)^2.
}
\tag{6}
\]

For the constant positive root-coefficient model, equality may occur in
(6).  Therefore no cancellation theorem that uses only the four-state
labels can replace the one-state counting problem in the principal mode.

## 3. Exact implication for the global target

The original per-prime colored-energy target is
\[
\sum_{t\ne0}W_p(t)^2
\ll
n^{-1+o(1)}.
\tag{7}
\]

Equation (4) shows that this is precisely the positive envelope of the
principal same-carry scalar mode.

Consequently the owner-routed principal problem is not a hidden
four-state-variance problem.  It is exactly the original A01 fixed-level
row-normalized problem.

The four-state difference-product machinery is useful only after a
centered/nonprincipal component has been shown to carry mass.

## 4. Existing matching-safe reduction

C01 already proves at one fixed exact level
\[
\mathcal E_t
\ll
n^{-1+o(1)}
\sqrt{W_p(t)H_p(t)},
\tag{8}
\]
where
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

C06 proves that subpower matching-cover families satisfy
\[
W_p(t)H_p(t)\le n^{o(1)},
\]
while a fixed-power violation forces a superlinear genuine exact-level
record family.

Thus after (4), the remaining principal problem is typed exactly as
\[
\boxed{
\text{superlinear fixed-}t
\text{ physical record / active-row theorem}.
}
\tag{9}
\]

It cannot be improved by further splitting the pair set into
\((\tau,z)\)-cells and then summing those cells coherently again.

## 5. Correct successor

The next C01 theorem must act on the one-state family
\[
\mathcal E_{p,t}
\]
before it is squared.

Equivalent sufficient targets include:

1. the active-row bound
   \[
   R_p(t)
   =
   \#\{g:C_g(t)>0\}
   \ll n^{1+o(1)};
   \]
2. a weighted replacement directly implying
   \[
   W_p(t)\ll n^{-1+o(1)};
   \]
3. a structural inverse showing every superlinear exact-\(t\) family enters
   an already-paid shared-root / bounded-cycle algebraic obstruction.

Four-state product-distance energy, product characters, and fixed-cell
fibres are now downstream tools only after such a one-state inverse.

No global STATUS.md or HANDOFF edit is made.
