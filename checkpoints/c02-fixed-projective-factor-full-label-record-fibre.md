# C02 checkpoint — fixed projective gap factor plus one full one-port label has bounded outer-record fibre modulo q

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED native full-record recovery on the nonzero-additive projective-collision branch. This is a native-field statement only; it is not promoted to a characteristic-zero carrier.

Fix one physical center record and its two complementary source ports with gaps
\[
j_1,\qquad j_2.
\]

Let an outer exact-level record have complementary target ports
\[
d_1=(A,C),
\qquad
d_2=(B,D),
\]
with gaps
\[
r_1=A-C,\qquad
r_2=B-D.
\]

Fix the exact nonzero record level
\[
h.
\]

Work on the live native q-chart.

Suppose the projective complementary-gap factor is fixed:
\[
\boxed{
R
=
\frac{r_2(j_1-r_1)}
{r_1(j_2-r_2)}
\in\mathbf F_q^\times.
}
\tag{1}
\]

Also fix the complete genuine one-port label on the first port:
\[
\boxed{
F_1(d_1)
=
(\zeta_1,\theta_1).
}
\tag{2}
\]

Then the full outer record
\[
(A,B;C,D)
\]
has an absolute bounded number of q-residue realizations:
\[
\boxed{
\#\{(A,B,C,D)\in\mathbf F_q^4:
\text{exact level }h,\ (1),(2)\}
=
O_P(1).
}
\tag{3}
\]

A concrete bound is obtained as:

1. fixed source chord plus full label \((\zeta_1,\theta_1)\) gives at most \(32\) first target chords by the integrated all-target theorem;
2. this fixes \(r_1\);
3. fixed \(R,r_1\) gives \(r_2\) uniquely by the live Möbius formula
   \[
   \boxed{
   r_2
   =
   \frac{Rr_1j_2}
   {j_1+(R-1)r_1};
   }
   \tag{4}
   \]
4. the exact level gives the complementary target score difference
   \[
   \boxed{
   P(B)-P(D)
   =
   h-\bigl(P(A)-P(C)\bigr);
   }
   \tag{5}
   \]
5. fixed gap \(r_2=B-D\) plus fixed score difference determines \((B,D)\) with fibre at most two for a cubic.

Hence one may take the crude bound
\[
\boxed{64}
\tag{6}
\]
on the live chart, before the fixed finite role/orientation multiplicity.

---

## 1. First target port

The integrated all-target rooted fibre theorem says:

> for a fixed physical source chord and fixed genuine label
> \[
> (\zeta,\theta),
> \]
> there are at most \(32\) geometric target chords on the live chart.

Apply this to port 1.

Thus
\[
(A,C)
\]
belongs to an absolute finite set.

In particular
\[
r_1=A-C
\]
is fixed once one candidate is chosen.

---

## 2. Recover the complementary gap

Use the projective factor equation
\[
R
=
\frac{r_2(j_1-r_1)}
{r_1(j_2-r_2)}.
\]

Solving gives
\[
Rr_1(j_2-r_2)
=
r_2(j_1-r_1),
\]
so
\[
Rr_1j_2
=
r_2\bigl(j_1+(R-1)r_1\bigr).
\]

The denominator
\[
j_1+(R-1)r_1
\]
cannot vanish on a live solution, because then the same equation would force
\[
Rr_1j_2=0,
\]
contrary to q-unit cleanup.

Therefore (4) gives one unique
\[
r_2.
\]

---

## 3. Recover the complementary target chord

The exact-level record identity in complementary orientation is
\[
\bigl(P(A)-P(C)\bigr)
+
\bigl(P(B)-P(D)\bigr)
=
h.
\]

The first chord is already fixed, hence the right side of (5) is fixed.

Write
\[
B=D+r_2.
\]

For the depressed cubic
\[
P_\kappa(T)=T^3+\kappa T,
\]
equation (5) becomes
\[
r_2
\bigl(
3D^2+3r_2D+r_2^2+\kappa
\bigr)
=
L
\]
for one fixed scalar \(L\).

Since
\[
r_2\ne0
\]
and q is outside the finite bad-prime set, this is quadratic in \(D\).

Hence there are at most two choices for \(D\), and then \(B=D+r_2\).

The general integral cubic follows by the standard affine depression.

This proves (3).

---

## 4. Application to the projective-collision branch with B nonzero

On the native projective-collision lane,
\[
C=-RB.
\]

If the primary additive derivative satisfies
\[
B\ne0,
\]
then
\[
\boxed{
R=-C/B
}
\tag{7}
\]
is fixed by the derivative state.

Therefore, for every one-port absolute label value
\[
g\in G_q,
\]
the outer q-record fibre at fixed \(R\) satisfies
\[
\boxed{
\#\{s:
R(s)=R,\ F_1(s)=g\}
=
O_P(1).
}
\tag{8}
\]

Equivalently the map
\[
\boxed{
s\longmapsto F_1(s)
}
\tag{9}
\]
is bounded-to-one on the fixed-projective-factor native record locus.

Thus after the projective collision and nonzero additive derivative are imposed, **all remaining native record multiplicity is carried by the absolute one-port label itself**.

There is no hidden polynomial multiplicity inside the complementary record completion.

---

## 5. Derivative correspondence consequence

Suppose two translated records satisfy the fixed complete one-port derivative
\[
F_1(s')F_1(s)^{-1}=b.
\]

At fixed projective factor \(R\), once
\[
F_1(s)=g
\]
is chosen, the endpoint labels are
\[
g,\qquad bg.
\]

By (8), each label has only \(O_P(1)\) record realizations.

Therefore
\[
\boxed{
\text{fixed }(R,b,g)
\Longrightarrow
O_P(1)
\text{ ordered record pairs modulo q}.
}
\tag{10}
\]

Again, the free variable is the absolute label \(g\), not an internal record coordinate.

---

## 6. Important characteristic-zero warning

In the actual native-only collision branch,
\[
R=-C/B
\]
is fixed only in
\[
\mathbf F_q.
\]

The literal integer projective ratio need not equal one fixed rational number in characteristic zero.

Therefore (8)--(10) are native-field fibre statements.

They do **not** define a characteristic-zero fixed-R surface and cannot be inserted directly into the terminal exact-curve theorem.

The legal use is:

- q-native incidence / collision counting;
- synchronization with an independent exact coordinate;
- or a many-prime lift argument.

Do not promote the fixed native projective factor to an exact algebraic carrier without an additional lift theorem.

---

## 7. Updated nonzero-B projective lane

After this checkpoint, the branch
\[
q\mid N_{\rm proj},
\qquad
B\ne0
\]
has the following exact structure:

- the derivative state fixes one native projective factor \(R\);
- each absolute one-port label \(g\) corresponds to only \(O_P(1)\) full q-record states;
- the translated endpoint label is \(bg\);
- the only broad native parameter is the absolute label \(g\).

Thus any remaining large family must manifest as a broad set of actual one-port labels, not as a thick record fibre.

This is the correct input for a future native label-expansion / actual-right-leaf synchronization theorem.

No global status or handoff file is edited.
