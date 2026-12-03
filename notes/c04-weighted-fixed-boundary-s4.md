# C04 checkpoint 30 — weighted fixed-boundary one-character \(S_4\) inequality

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED weighted vertical-codegree / Schatten inequality. Scalar eighth remains OPEN.

Checkpoint 29 proves the exact fixed-boundary dichotomy for the physical B09 quotient phase
\[
\theta=\lambda/\mu.
\]

Fix one clean graph boundary root \(z\).

For two distinct source chords \(c_1,c_2\), the quotient
\[
F_{c_1,c_2;z}(w)
=
\frac{\theta(c_2;z,w)}
     {\theta(c_1;z,w)}
\]
either

- is nonconstant with every fibre of size at most \(4\); or
- is constant, and such exceptional source pairs form a symmetric graph of uniformly bounded degree at most \(5\) after the already-separated individual constant-phase resonance is removed.

This checkpoint converts that geometric statement into the exact **weighted**
one-character \(S_4\) estimate needed by the two-port Hilbert--Schmidt route.

Let
\[
a_{c,w}\in\mathbf C
\]
be completely arbitrary coefficients on any clean physical submask and define
\[
M_\chi(c,w)
=
a_{c,w}\chi(\theta(c;z,w)).
\tag{1}
\]

Put
\[
r_c
=
\sum_w|a_{c,w}|^2,
\qquad
s_w
=
\sum_c|a_{c,w}|^2.
\tag{2}
\]

Then
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4}^4
\le
4\sum_w s_w^2
+
6\sum_c r_c^2.
}
\tag{3}
\]

No maximum coefficient, row-size regularity, or unweighted edge count appears.

This is the natural weighted replacement for the coarse \(O(n^5)\) count in checkpoint 29.

---

## 1. Exact character expansion of the fourth trace

Expand
\[
\|M_\chi\|_{S_4}^4
=
\operatorname{tr}\bigl((M_\chi M_\chi^\ast)^2\bigr).
\]

Thus
\[
\begin{aligned}
\|M_\chi\|_{S_4}^4
=
\sum_{c_1,c_2}
\sum_{w_1,w_2}
&
a_{c_1,w_1}
\overline{a_{c_2,w_1}}
a_{c_2,w_2}
\overline{a_{c_1,w_2}}
\\
&\times
\chi\!\left(
\frac{
\theta(c_1;z,w_1)\theta(c_2;z,w_2)
}{
\theta(c_2;z,w_1)\theta(c_1;z,w_2)
}
\right).
\end{aligned}
\tag{4}
\]

Average over the **one physical multiplicative character**.

Orthogonality keeps exactly
\[
\boxed{
F_{c_1,c_2;z}(w_1)
=
F_{c_1,c_2;z}(w_2).
}
\tag{5}
\]

For one ordered source pair define
\[
b_w
=
a_{c_1,w}\overline{a_{c_2,w}}.
\tag{6}
\]

The surviving contribution is
\[
\boxed{
T(c_1,c_2)
=
\sum_\rho
\left|
\sum_{\substack{w:\\F(w)=\rho}}
b_w
\right|^2.
}
\tag{7}
\]

---

## 2. Nonexceptional source pair

Suppose
\[
c_1\ne c_2
\]
and \(F\) is nonconstant.

Checkpoint 29 gives
\[
\#F^{-1}(\rho)\le4.
\]

Therefore Cauchy on each fibre gives
\[
\left|
\sum_{F(w)=\rho}b_w
\right|^2
\le
4
\sum_{F(w)=\rho}|b_w|^2.
\]

Summing \(\rho\),
\[
\boxed{
T(c_1,c_2)
\le
4
\sum_w
|a_{c_1,w}|^2
|a_{c_2,w}|^2.
}
\tag{8}
\]

Sum (8) over all nonexceptional ordered source pairs and enlarge to all pairs:
\[
\begin{aligned}
\sum_{\rm nonexc}T(c_1,c_2)
&\le
4
\sum_w
\sum_{c_1,c_2}
|a_{c_1,w}|^2
|a_{c_2,w}|^2
\\
&=
\boxed{
4\sum_w s_w^2.
}
\end{aligned}
\tag{9}
\]

---

## 3. Source diagonal

If
\[
c_1=c_2,
\]
then \(F\equiv1\) and
\[
T(c,c)
=
\left(
\sum_w|a_{c,w}|^2
\right)^2
=
r_c^2.
\]

Hence the source diagonal contributes
\[
\boxed{
\sum_c r_c^2.
}
\tag{10}
\]

---

## 4. Constant-ratio distinct source pairs

Let
\[
\mathcal E_z
\]
be the undirected graph on clean source chords whose edges are distinct pairs
\[
\{c_1,c_2\}
\]
for which \(F_{c_1,c_2;z}\) is constant.

Checkpoint 29 proves
\[
\boxed{
\Delta(\mathcal E_z)\le5.
}
\tag{11}
\]

For one exceptional pair,
\[
T(c_1,c_2)
=
\left|
\sum_w
a_{c_1,w}\overline{a_{c_2,w}}
\right|^2
\le
r_{c_1}r_{c_2}.
\tag{12}
\]

Count ordered pairs.

Using
\[
2uv\le u^2+v^2,
\]
\[
\begin{aligned}
\sum_{\substack{c_1\ne c_2\\
\{c_1,c_2\}\in\mathcal E_z}}
T(c_1,c_2)
&\le
2
\sum_{\{c_1,c_2\}\in\mathcal E_z}
r_{c_1}r_{c_2}
\\
&\le
\sum_{\{c_1,c_2\}\in\mathcal E_z}
(r_{c_1}^2+r_{c_2}^2)
\\
&\le
\boxed{
5\sum_c r_c^2.
}
\end{aligned}
\tag{13}
\]

Together with the source diagonal (10), the exceptional sector costs
\[
\boxed{
6\sum_c r_c^2.
}
\tag{14}
\]

Combining (9) and (14) proves (3).

---

## 5. Lifted source records with bounded chord multiplicity

In the two-port application the Hilbert source index may be a **full center record**
rather than only its visible source chord.

Suppose a projection
\[
\pi:\widetilde{\mathcal C}\to\mathcal C
\]
has multiplicity
\[
\boxed{
\max_c|\pi^{-1}(c)|\le m.
}
\tag{15}
\]

The phase depends only on the visible chord:
\[
\theta(\widetilde c;z,w)
=
\theta(\pi(\widetilde c);z,w).
\]

Then:

- a visible nonexceptional pair still has target quotient fibres at most \(4\);
- one lifted source has at most
  \[
  (m-1)+5m\le6m
  \]
  lifted constant-ratio partners.

Repeating the proof gives
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|\widetilde M_\chi\|_{S_4}^4
\le
4\sum_w\widetilde s_w^2
+
(6m+1)\sum_{\widetilde c}\widetilde r_{\widetilde c}^2.
}
\tag{16}
\]

For one exact nonzero scalar level, the standard fixed-chord cubic-difference divisor bound gives
\[
m=M^{o(1)}.
\]

Thus retaining the full center record as the intermediate two-port Hilbert state costs only a subpower factor in (16), not a physical prefix-load power.

---

## 6. Companion-record multiplicity

If several full target records have the same visible companion root \(w\), do not identify them for free.

Either:

1. retain the target-record index as Hilbert decoration when the surrounding operator permits it; or
2. aggregate the coefficients at fixed \(w\) and use Cauchy.

At one fixed nonzero exact level the same cubic-difference divisor bound gives only
\[
M^{o(1)}
\]
record companions for one fixed visible chord.

Hence this step also costs at most \(M^{o(1)}\).

The geometric constant \(4\) in the quotient-phase fibre is never replaced by a power of \(n\).

---

## 7. Why (3) is the right interface for reciprocal row weights

The two-port carrier uses highly nonuniform coefficients
\[
\omega(r,s)
=
\frac1{N_{g(r)}N_{g(s)}}.
\]

A coarse estimate of the form
\[
\alpha^4\times\#C_4
\]
throws away precisely the reciprocal-row information that must survive.

Equation (3) instead depends only on the actual squared coefficient masses:

- column energy
  \[
  s_w=\sum_c|a_{c,w}|^2;
  \]
- source energy
  \[
  r_c=\sum_w|a_{c,w}|^2.
  \]

Therefore the next step is a deterministic row-weight ledger, not another phase estimate.

For one port, insert the genuine
\[
1/(N_rN_s)
\]
coefficients into \(r_c,s_w\), keep the exact-level multiplicities, and evaluate
\[
\boxed{
\sum_w s_w^2+\sum_c r_c^2.
}
\tag{17}
\]

If (17) has the required \(n^{-1}\)-scale improvement relative to the positive port mass, then the two-port HS normal form closes the common-boundary branch with the one actual character.

If it does not, (17) is the exact surviving load statistic.

---

## 8. Successor

No further fixed-boundary algebra is needed.

The highest-value successor is:

> compute (17) for the exact two-port reciprocal-row coefficients, dyadically if necessary, using
> \[
> C_g(t)\le M^{o(1)}N_g
> \]
> and the full-center-record multiplicity bounds.

This will either produce the missing weighted port saving or isolate a precise small-row concentration obstruction.

No global STATUS.md or HANDOFF.md edit is made.
