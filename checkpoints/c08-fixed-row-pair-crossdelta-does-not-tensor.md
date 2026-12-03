# C08 verifier conclusion — fixed-row-pair diagonal plus the C01 two-state cross-\(\delta\) Schur theorem do not tensor for free

**Status: PROVED operator-scope correction and exact residual typing. Scalar eighth remains OPEN.**

The newest integrator theorem proves the complete all-score
\((\tau,c)\)-energy bound for one original row pair \((g,h)\):
\[
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}^{g,h}|^2
\ll
M^{o(1)}
\frac{n^{-8}}{\max(G,H)}.
\tag{1}
\]

C01 separately proves the full-frequency **two-state** cross-\(\delta\) Gram
operator bound
\[
\|K_{\rm cross-\delta}\|_{2\to2}
\le
n^{-1+o(1)}.
\tag{2}
\]

These are compatible but they cannot presently be combined by declaring
(2) to be the off-diagonal row-pair block of (1).

There are two exact reasons.

1. In physical \((\tau,c)\)-space, equality of the two original edge
   product labels does not survive the source--source / target--target
   re-pairing.  C08 has already isolated the residual
   \[
   \mathfrak R=(u-\alpha)b+(v-\beta)a.
   \]
2. After the correct dual-hyperbola Fourier transform, the native quartic
   acts on the **difference-state autocorrelation**
   \[
   b=f*\widetilde f,
   \]
   not directly on the original three-code measure \(f\).  C01's
   two-state root-cap theorem acts one level earlier, on \(f\).

Hence the exact remaining off-diagonal row-pair object is a
**difference-state cross-row Gram**.  It is not already the C01
two-state kernel.

This answers the current integrator question in the negative as presently
typed:

\[
\boxed{
\text{(fixed row-pair diagonal)}
+
\text{(two-state cross-}\delta\text{ Schur)}
\not\Rightarrow
\text{global four-state synthesis}
}
\]
without a separate factorization of the vertex-to-difference map.

---

## 1. Row decomposition of the native three-code measure

Let
\[
f=\sum_g f_g
\]
be the genuine first-prime three-code measure, with \(f_g\) supported on
records in original row \(g\).

For an ordered row pair define its difference-state correlation
\[
\boxed{
b_{g,h}
=
f_h*\widetilde f_g.
}
\tag{3}
\]

Then
\[
\boxed{
b
=
f*\widetilde f
=
\sum_{g,h}b_{g,h}.
}
\tag{4}
\]

The physical pushed row-pair coefficient
\[
\mathcal N_{\tau,c}^{g,h}
\]
is exactly the native \((\Delta C,\Delta A\Delta B)\)-pushforward of
\(b_{g,h}\), after the stated live deletions and exact-\(t\) restriction.

Thus (1) is a diagonal estimate on the family
\[
\{P b_{g,h}\}_{g,h},
\]
where \(P\) denotes the split-product pushforward.

The global target is
\[
\boxed{
\left\|
P\sum_{g,h}b_{g,h}
\right\|_2^2.
}
\tag{5}
\]

---

## 2. Exact cross-row-pair expansion

Expanding (5),
\[
\sum_{g,h,g',h'}
\left\langle
P b_{g,h},
P b_{g',h'}
\right\rangle.
\tag{6}
\]

The diagonal
\[
(g,h)=(g',h')
\]
is controlled by (1).

For an off-diagonal term, choose four physical three-code states
\[
q_0\in g,\qquad q_1\in h,
\]
\[
q_2\in g',\qquad q_3\in h'.
\]

The native equality is
\[
\boxed{
C_1-C_0=C_3-C_2,
}
\tag{7}
\]
\[
\boxed{
(A_1-A_0)(B_1-B_0)
=
(A_3-A_2)(B_3-B_2).
}
\tag{8}
\]

Thus the quartet is naturally a pair of **difference states**
\[
d_{01}=q_1-q_0,
\qquad
d_{23}=q_3-q_2.
\]

This is exactly the \(b(d)b(d')\) object in C01's native quartic checkpoint.

---

## 3. Correct dual-hyperbola frequency form

Let
\[
F_g(\gamma,r,s)=\widehat f_g(\gamma,r,s).
\]

Then
\[
\widehat b_{g,h}(\gamma,r,s)
=
F_h(\gamma,r,s)\overline{F_g(\gamma,r,s)}.
\tag{9}
\]

For one dual hyperbola
\[
rs=\kappa,
\]
define the row-pair block
\[
\boxed{
S_{\gamma,\kappa}^{g,h}
=
\sum_{rs=\kappa}
F_h(\gamma,r,s)\overline{F_g(\gamma,r,s)}.
}
\tag{10}
\]

The total block is
\[
\sum_{g,h}
S_{\gamma,\kappa}^{g,h}
=
\sum_{rs=\kappa}
\left|
\sum_gF_g(\gamma,r,s)
\right|^2.
\tag{11}
\]

Therefore the main nonzero-axis quartic term is the square of the
**row-pair sum**
\[
\boxed{
\frac1{p^3}
\sum_{\gamma,\kappa}
\left|
\sum_{g,h}S_{\gamma,\kappa}^{g,h}
\right|^2,
}
\tag{12}
\]
with the known hyperbola baseline and coordinate-axis corrections retained
separately.

This is the exact frequency-space version of (5).

---

## 4. Why the two-state C01 theorem is one level earlier

C01's cross-\(\delta\) theorem compares two original conditional states,
one in row \(g\) and one in row \(g'\), after the full
\((\gamma,r,s)\)-orthogonality.

Its physical relation is a bounded-degree relation between **one state and
one state**:
\[
q_g\longleftrightarrow q_{g'}.
\]

By contrast one off-diagonal block in (12) contains
\[
S^{g,h}\overline{S^{g',h'}},
\]
hence two simultaneous comparisons:
\[
g\leftrightarrow g',
\qquad
h\leftrightarrow h',
\]
sharing the same
\[
(\gamma,r,s,\lambda).
\]

Equivalently it is a relation between two **difference states**
\[
(q_h-q_g)
\quad\text{and}\quad
(q_{h'}-q_{g'}).
\]

The shared frequency variables mean that applying the two-state Schur bound
to the two comparisons independently would count the same physical
projector twice.

This is the same shared-projector obstruction previously isolated by C08 in
the voltage/character setting.

---

## 5. C01 already records the same obstruction intrinsically

C01's native quartic difference-state checkpoint proves
\[
\widehat b=|\widehat f|^2
\]
and writes the exact main relation as
\[
c'=-c,
\qquad
a'=-\lambda^{-1}a,
\qquad
b'=-\lambda b.
\tag{13}
\]

It explicitly notes that the two-state all-row root-cap theorem cannot be
inserted for free because
\[
f\mapsto b=f*\widetilde f
\]
duplicates one physical record into all of its code differences.

The safe global bound remains only
\[
\|b\|_2
\le
\|f\|_1\|f\|_2,
\tag{14}
\]
and near equality is the physical critical-book / rooted-reuse branch.

Thus the newest fixed-row-pair theorem improves the diagonal blocks of the
difference-state operator, but it does not remove the first
non-isometric arrow (14).

---

## 6. Exact residual index pattern

After (1) and (2), the uncovered generic terms are precisely
\[
\boxed{
(g,h)\ne(g',h')
}
\]
inside
\[
\boxed{
\left\langle
P(f_h*\widetilde f_g),
P(f_{h'}*\widetilde f_{g'})
\right\rangle,
}
\tag{15}
\]
or equivalently
\[
\boxed{
S_{\gamma,\kappa}^{g,h}
\overline{S_{\gamma,\kappa}^{g',h'}}
}
\tag{16}
\]
in the common dual-hyperbola frequency block.

They are four-row / four-state terms.

They are not pointwise covered by:

- the fixed row-pair diagonal theorem, because the row pairs differ;
- the C01 two-state cross-\(\delta\) theorem, because the latter does not
  control the vertex-to-difference copy map.

This is the exact residual requested by the integrator.

---

## 7. Minimal sufficient next theorem

Any one of the following would complete this synthesis step.

### A. Difference-state cross-row Schur theorem

Prove directly for the native difference-state relation
\[
\mathcal K_{\rm diff}
\]
coming from (13) that
\[
\boxed{
\|\mathcal K_{\rm diff}\|
\le
n^{-1+o(1)}
}
\tag{17}
\]
with the genuine row weights retained.

### B. Vertex-to-difference Bessel theorem

For the actual three-code measure on the live carrier, improve Young to
\[
\boxed{
\|f*\widetilde f\|_2^2
\le
n^{-2-\delta+o(1)}
}
\tag{18}
\]
off the already-extracted critical rooted books.

### C. Critical-book inverse plus fixed-row-pair diagonal

Show that any near-saturation of the off-diagonal sum (15) forces the same
fixed-center rooted book already classified by C08/C02/C03, and pay that
book by the genuine joint-label / full-series machinery.

No new Fourier coordinate is required in any of these routes.

---

## 8. Verifier verdict

The current strongest statements are now cleanly separated:

- one original row pair, all score planes: **PROVED target-scale diagonal
  block**;
- all-row two-state full-frequency cross-\(\delta\): **PROVED
  \(n^{-1+o(1)}\) operator**;
- direct physical re-pairing of row-pair cross terms: **FALSE**;
- tensoring the two-state cross-\(\delta\) operator through
  \(f\mapsto f*\widetilde f\): **NOT JUSTIFIED**;
- remaining synthesis object: **four-state difference-state cross-row
  Gram**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
