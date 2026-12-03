# C02 checkpoint — score-free outer conormal surfaces are necessarily one-port ramification surfaces

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED closure of every score-free exceptional normal which genuinely uses both physical ports. CP94-A remains OPEN only on one-port-supported ramification normals, exceptional fixed-center charts, and global synthesis.

Continue:

- \`c02-companion-complete-outer-conormal.md\`;
- \`c02-outer-score-bearing-conormal-no-surface.md\`.

Fix one live center \(e\).  On the outer-record chart
\[
s=(A,q_1,q_2)
\]
write
\[
\Phi_e(s)
=
\bigl(
C,\,
Z_1,Q_1,\,
Z_2,Q_2
\bigr).
\]

A score-free projective normal has the form
\[
\lambda
=
(0,\beta_1,\gamma_1,\beta_2,\gamma_2).
\]

Its scalar critical function is
\[
F
=
\beta_1Z_1+\gamma_1Q_1
+
\beta_2Z_2+\gamma_2Q_2.
\tag{1}
\]

This checkpoint proves:

> If both port coefficient pairs
> \[
> (\beta_1,\gamma_1),\qquad(\beta_2,\gamma_2)
> \]
> are nonzero, then
> \[
> \boxed{\dim\operatorname{Crit}(F)\le1.}
> \]
> Hence every power-rich such exceptional-normal carrier is a bounded-degree
> characteristic-zero curve and is already paid.
>
> Therefore any score-free critical **surface** must have its normal
> supported on exactly one port.

So the only unresolved fixed-normal mechanism is a one-port ramification
surface:
\[
\lambda
=
(0,\beta,\gamma,0,0)
\]
or its right-port analogue.

---

## 1. Port separation

Write
\[
F(A,q_1,q_2)
=
U_1(A,q_1)+U_2(A,q_2),
\tag{2}
\]
where
\[
U_i
=
\beta_iZ_i+\gamma_iQ_i.
\]

Every critical point satisfies
\[
\boxed{
\partial_{q_1}U_1=0,
\qquad
\partial_{q_2}U_2=0.
}
\tag{3}
\]

The \(A\)-derivative only adds a further constraint.

Thus it suffices to prove that, whenever
\[
(\beta_i,\gamma_i)\ne(0,0),
\]
the one-port rational function
\[
\partial_q(\beta_iZ_i+\gamma_iQ_i)
\]
is not identically zero in the target gap \(q\) for any fixed live \(A\).

---

## 2. If the voltage coefficient is nonzero, the derivative has quadratic growth

For one fixed source chord with gap
\[
j\ne0
\]
and target
\[
d=(A,A-q),
\]
the previous score-bearing checkpoint proves
\[
\partial_qZ
=
3q^2+2(j-3A)q+O(1).
\tag{4}
\]

The B09 quotient satisfies
\[
Q=O(1),
\qquad
\partial_qQ=O(q^{-2}).
\tag{5}
\]

Hence if
\[
\beta\ne0,
\]
then
\[
\boxed{
\partial_q(\beta Z+\gamma Q)
=
3\beta q^2+O(q),
}
\tag{6}
\]
so it cannot vanish identically.

---

## 3. If the voltage coefficient vanishes, the quotient phase is still nonconstant

Now take
\[
\beta=0,
\qquad
\gamma\ne0.
\]

Then
\[
\partial_q(\beta Z+\gamma Q)
=
\gamma\,\partial_qQ.
\]

The fixed-center / all-target one-port theorem already shows that the genuine
joint target label
\[
(A,q)\longmapsto(Z,Q)
\]
has finite geometric fibres on the live chart.

In particular, for fixed live \(A\), the reduced quotient phase \(Q(A,q)\)
is nonconstant in \(q\) outside the already-separated finite denominator /
phase-constant exceptional menu.  Equivalently,
\[
\boxed{
\partial_qQ(A,q)\not\equiv0.
}
\tag{7}
\]

Thus every nonzero one-port coefficient pair gives a nonzero own-gap
critical polynomial after clearing denominators.

The finite phase-constant exceptional target/source chart is routed
separately and does not produce a generic broad anchor family.

---

## 4. Two nonzero port coefficient pairs cannot share a hypersurface factor

Clear the live denominators in (3).

Let
\[
A_1(A,q_1)
\]
be the numerator of \(\partial_{q_1}U_1\), and
\[
A_2(A,q_2)
\]
the numerator of \(\partial_{q_2}U_2\).

Assume
\[
(\beta_1,\gamma_1)\ne(0,0),
\qquad
(\beta_2,\gamma_2)\ne(0,0).
\]

Suppose an irreducible
\[
H(A,q_1,q_2)
\]
divides both \(A_1\) and \(A_2\).

Since
\[
A_1\in K[A,q_1]
\]
and
\[
A_2\in K[A,q_2],
\]
a common irreducible factor must belong to
\[
K[A,q_1]\cap K[A,q_2]
=
K[A].
\]

So
\[
H=h(A).
\tag{8}
\]

At a live root \(A=A_0\), divisibility by \(h(A)\) would imply
\[
A_1(A_0,q)\equiv0
\]
as a polynomial in \(q\), contradicting Sections 2–3.

Therefore
\[
\boxed{
\gcd(A_1(A,q_1),A_2(A,q_2))=1
}
\tag{9}
\]
on the clean chart.

---

## 5. Dimension bound

The outer-record source has dimension three:
\[
(A,q_1,q_2)\in\mathbf A^3.
\]

By (9), the first two critical equations have no common hypersurface
component. Hence
\[
\dim V(A_1,A_2)\le1.
\]

The full critical locus also imposes
\[
\partial_AF=0,
\]
so
\[
\boxed{
\dim\operatorname{Crit}(F)\le1.
}
\tag{10}
\]

Thus every score-free fixed normal which genuinely sees both physical ports
is already curve-scale.

A power-rich synchronized-strip occupancy is paid by the existing
terminal-curve / cross-prime theorem.

---

## 6. Only one-port-supported normals can leave a surface

The remaining score-free normals have, after exchanging ports if needed,
\[
\boxed{
\lambda=(0,\beta,\gamma,0,0),
\qquad
(\beta,\gamma)\ne(0,0).
}
\tag{11}
\]

Then
\[
F(A,q_1,q_2)
=
\beta Z_1(A,q_1)+\gamma Q_1(A,q_1)
\]
is independent of \(q_2\).

Its critical locus is
\[
\operatorname{Crit}_{A,q_1}
(\beta Z_1+\gamma Q_1)
\times
\mathbf A^1_{q_2}.
\tag{12}
\]

Since the one-port label map
\[
(A,q_1)\mapsto(Z_1,Q_1)
\]
is generically finite, the two-dimensional critical locus in \((A,q_1)\)
is proper.  A one-dimensional ramification/critical curve there produces
exactly the possible two-dimensional outer critical surface in (12).

So:
\[
\boxed{
\text{score-free outer critical surface}
\Longrightarrow
\text{one-port ramification surface}.
}
\tag{13}
\]

This is now a concrete local object, not an arbitrary conormal exception.

---

## 7. Updated CP94-A algebraic ledger

For the companion-complete two-record fibre, fixed-normal escapes are now:

1. **score-bearing normal** — paid by
   \`c02-outer-score-bearing-conormal-no-surface.md\`;
2. **score-free normal using both ports** — paid by this checkpoint;
3. **score-free one-port-supported normal** — one-port ramification curve
   \(\times\) free companion gap;
4. proper exceptional fixed-center / denominator charts.

Thus the only new fixed-normal classification still needed is the
one-port ramification case (3).

At the full fixed relative output, the other physical port and the exact
score translation are still available to cut this surface.  That is the
highest-value successor.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
