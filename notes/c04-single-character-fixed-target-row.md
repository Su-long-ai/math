# C04 checkpoint 26 — one target score row is enough: the physical one-character holonomy has \(O(n^6)\) rectangles

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED global physical one-character holonomy count on the cleaned B09 chord carrier. Scalar eighth remains OPEN only at the operator/normalization integration step.

Checkpoint 25 used the fact that both source chords and both target chords
lie in fixed nonzero score rows.  The source-row hypothesis is actually
unnecessary.

Let
\[
P_\kappa(X)=X^3+\kappa X
\]
over a retained first prime
\[
p\equiv11\pmod{12}.
\]

For a clean source chord
\[
c=(x,y)
\]
write
\[
G(c)=P_\kappa(x)-P_\kappa(y)\ne0.
\]

For a clean target chord
\[
d=(z,w)
\]
write
\[
H(d)=P_\kappa(z)-P_\kappa(w)\ne0.
\]

Let
\[
\theta(c,d)
=
\frac{\lambda(c,d)}{\mu(c,d)}
\]
be the **actual one-character B09 phase** from checkpoints 23--25.

For any two distinct clean source chords
\[
c_1\ne c_2
\]
with no assumption that \(G(c_1)=G(c_2)\), and every fixed nonzero target
row
\[
H,
\]
the rational function
\[
\boxed{
F_{c_1,c_2}(d)
=
\frac{\theta(c_2,d)}{\theta(c_1,d)}
}
\tag{1}
\]
is nonconstant on the absolutely irreducible target score cubic
\[
\boxed{
P_\kappa(z)-P_\kappa(w)=H.
}
\tag{2}
\]

Consequently every nonzero level
\[
F_{c_1,c_2}(d)=C
\]
has at most \(24\) geometric points on (2).

This gives the exact physical rectangle theorem needed for the diagonal
character average:

> if the two target chords \(d_1,d_2\) belong to the same genuine
> nonzero score row, then after fixing \(c_1\ne c_2\) and \(d_1\), the
> one-character holonomy condition
> \[
> H_\lambda=H_\mu
> \]
> leaves at most \(24\) choices for \(d_2\).

Since the physical target chords are partitioned by score row, summing over
all target rows costs **no row replication**.  Therefore the number of
clean physical one-character holonomy rectangles is
\[
\boxed{O(n^6).}
\tag{3}
\]

For arbitrary complex matrix entries
\[
|A_{cd}|\le\alpha
\]
on any submask of this physical carrier,
\[
M_\chi(c,d)
=
A_{cd}\,
\chi(\lambda(c,d))
\overline{\chi(\mu(c,d))}
\]
satisfies
\[
\boxed{
\frac1{p-1}\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^6.
}
\tag{4}
\]

At the genuine normalized atom cap
\[
\alpha=n^{-2+o(1)},
\]
\[
\boxed{
\frac1{p-1}\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{5}
\]

Thus C01's target two-character trace scale is now reached with the
**single character that actually exists in A03/B09**.

No artificial second character and no direct sum over edge labels is used.

---

## 1. Setup and the target-row infinity branch

Put
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

For one source chord \(c=(x,y)\), define
\[
S=x+y,\qquad
j=x-y,\qquad
G=jQ(x,y).
\]

The clean B09 chart has
\[
jG\ne0.
\]

Fix a nonzero target row \(H\).  The target cubic
\[
R_H(z,w)
=
P_\kappa(z)-P_\kappa(w)-H
\]
is absolutely irreducible by checkpoint 25.

At its smooth infinity point
\[
[1:1:0],
\]
write
\[
v=1/z,\qquad
\delta=z-w.
\]

The exact target-row equation gives
\[
\delta
=
\frac H3v^2
-\frac{H\kappa}{9}v^4
+\frac{H^2}{9}v^5
+\frac{H\kappa^2}{27}v^6
-\frac{H^2\kappa}{9}v^7
+
\frac{H(5H^2-\kappa^3)}{81}v^8
+O(v^9).
\tag{6}
\]

For the exact B09 quotient phase, direct formal division gives
\[
\boxed{
\theta_c
=
-\frac{3}{2G}v^{-3}
\left(
1-\frac S2v
+B_c v^2
+C_c v^3
+D_c v^4
+E_c v^5
+F_c v^6
+O(v^7)
\right).
}
\tag{7}
\]

Only coefficient **differences** are needed below.

---

## 2. A constant quotient first forces equal pair-sums

Take distinct source chords
\[
c_i=(x_i,y_i),
\]
and write
\[
S_i=x_i+y_i,\qquad
j_i=x_i-y_i,\qquad
G_i=G(c_i)\ne0.
\]

Assume for contradiction that
\[
F_{c_1,c_2}
=
\theta_{c_2}/\theta_{c_1}
\]
is constant on \(R_H=0\).

The leading constants in (7) may differ by
\[
G_1/G_2.
\]
After removing that constant, equality of the \(v\)-coefficients gives
\[
\boxed{
S_1=S_2=:S.
}
\tag{8}
\]

Since the chords are distinct,
\[
j_1\ne j_2.
\tag{9}
\]

---

## 3. The \(v^2\) coefficient fixes the target row

The exact \(v^2\) difference is
\[
\boxed{
B_{c_2}-B_{c_1}
=
\frac{(j_1-j_2)
\bigl(-4H+3j_1j_2(j_1+j_2)\bigr)}
{24j_1j_2}.
}
\tag{10}
\]

Thus
\[
\boxed{
H
=
\frac34j_1j_2(j_1+j_2).
}
\tag{11}
\]

Because
\[
Hj_1j_2\ne0,
\]
also
\[
\boxed{
A:=j_1+j_2\ne0.
}
\tag{12}
\]

---

## 4. The \(v^3\) coefficient fixes \(\kappa\)

After substituting (11), the exact \(v^3\) difference is
\[
\boxed{
C_{c_2}-C_{c_1}
=
\frac{(j_1-j_2)}8
\left(
3S^2+4SA
+j_1^2+j_1j_2+j_2^2
+4\kappa
\right).
}
\tag{13}
\]

Therefore
\[
\boxed{
4\kappa
=
-\left(
3S^2+4SA
+j_1^2+j_1j_2+j_2^2
\right).
}
\tag{14}
\]

---

## 5. The \(v^4\) coefficient gives the first exceptional relation

Substitute (11) and (14).  Then
\[
\boxed{
D_{c_2}-D_{c_1}
=
-\frac{
(j_1-j_2)A
}{
48
}
\left(
6S^2+4SA+j_1^2+j_2^2
\right).
}
\tag{15}
\]

By (9) and (12), constant quotient forces
\[
\boxed{
6S^2+4SA+j_1^2+j_2^2=0.
}
\tag{16}
\]

---

## 6. The \(v^5\) coefficient leaves only two branches

Under the same substitutions,
\[
\boxed{
E_{c_2}-E_{c_1}
=
\frac{
S(j_1-j_2)A
}{
96
}
\left(
12S^2+10SA+j_1^2+j_2^2
\right).
}
\tag{17}
\]

### Branch I: \(S=0\)

Then (16) gives
\[
j_1^2+j_2^2=0.
\]

But
\[
p\equiv11\pmod{12}
\quad\Longrightarrow\quad
p\equiv3\pmod4,
\]
so \(-1\) is not a square.

Since \(j_1j_2\ne0\), this is impossible.

### Branch II: \(S\ne0\)

Then both brackets in (16)--(17) must vanish.  Their difference is
\[
6S(S+A).
\]

Therefore
\[
\boxed{
A=-S.
}
\tag{18}
\]

Put
\[
B=j_1j_2.
\]
Since
\[
j_1^2+j_2^2=A^2-2B,
\]
equation (16) and (18) give
\[
\boxed{
B=\frac32S^2.
}
\tag{19}
\]

Equation (14) then gives
\[
\boxed{
\kappa=\frac38S^2.
}
\tag{20}
\]

So after five coefficients there is only one formal exceptional algebraic
configuration left.

---

## 7. The \(v^6\) coefficient kills the last configuration

Under (11) and (14), the exact \(v^6\) difference factors as
\[
F_{c_2}-F_{c_1}
=
\frac{(j_1-j_2)A}{576}\,\mathcal P(S,j_1,j_2),
\tag{21}
\]
where \(\mathcal P\) is a symmetric quartic.

On the only remaining branch
\[
A=-S,\qquad
B=\frac32S^2,
\]
the symmetric reduction is
\[
\boxed{
\mathcal P
=
-\frac{27}{2}S^4.
}
\tag{22}
\]

Since
\[
p>3,\qquad S\ne0,
\]
and by (9),(12),
every factor in (21)--(22) is nonzero.

Contradiction.

Therefore
\[
\boxed{
c_1\ne c_2
\Longrightarrow
F_{c_1,c_2}
\text{ is nonconstant on every nonzero target row }R_H.
}
\tag{23}
\]

No equality of the two source rows was used.

---

## 8. Absolute rooted closing fibre

Checkpoint 24 shows that
\[
F_{c_1,c_2}(z,w)=C
\]
becomes a nonzero polynomial equation of total degree at most \(8\).

The target row \(R_H\) is an irreducible cubic and, by (23), is not a
component.

Bézout gives
\[
\boxed{
\#\{d:R_H(d)=0,\ F_{c_1,c_2}(d)=C\}
\le24.
}
\tag{24}
\]

The same bound remains true after every physical, endpoint-disjoint,
nonzero-phase, exact-lift, or A02-code deletion.

---

## 9. Global physical rectangle count with no row replication

Let
\[
\mathcal C
\subseteq A^2
\]
be the cleaned physical chord carrier, so
\[
|\mathcal C|\le n^2.
\]

The actual A01/B09 covariance has the two target chords
\[
d_1,d_2
\]
in the same original first-prime score row.  This is a **vertex-attached
physical fact**, not an edge-label direct sum.

Count one-character holonomy rectangles.

### Distinct source chords

Choose
\[
(c_1,c_2)\in\mathcal C^2,\qquad c_1\ne c_2:
\]
at most \(n^4\) choices.

Choose
\[
d_1\in\mathcal C:
\]
at most \(n^2\) choices.

Its score row
\[
H=H(d_1)
\]
is now fixed automatically.

Equation (24) leaves at most \(24\) choices for \(d_2\) in that same row
satisfying
\[
H_\lambda=H_\mu.
\]

Hence
\[
\boxed{
\#\mathcal R_{\rm off}
\le24n^6.
}
\tag{25}
\]

### Equal source chords

If
\[
c_1=c_2,
\]
the character holonomy is automatic.  But the target pair still belongs to
one common score row.

For one target chord \(d_1\), its row contains at most \(n\) physical
chords by the first-prime score-row injectivity theorem.

Thus
\[
\#\mathcal R_{\rm diag}
\le
n^2\cdot n^2\cdot n
=
\boxed{n^5}.
\tag{26}
\]

So
\[
\boxed{
\#\mathcal R
\ll n^6.
}
\tag{27}
\]

This count does **not** sum a separate copy of the source/target Hilbert
space for every row.  The target row is read from the already chosen
physical chord \(d_1\).

That is precisely why no endpoint-replication factor appears.

---

## 10. Actual one-character fourth trace

For arbitrary coefficients on any retained physical mask,
\[
|A_{cd}|\le\alpha,
\]
define
\[
M_\chi(c,d)
=
A_{cd}\,
\chi(\lambda(c,d))
\overline{\chi(\mu(c,d))}.
\]

Average the fourth trace over the **one physical character**:
\[
\frac1{p-1}\sum_\chi\|M_\chi\|_{S_4}^4.
\]

Character orthogonality keeps exactly the rectangles with
\[
H_\lambda=H_\mu.
\]

By (27),
\[
\boxed{
\frac1{p-1}\sum_\chi\|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^6.
}
\tag{28}
\]

At
\[
\alpha=n^{-2+o(1)},
\]
\[
\boxed{
\frac1{p-1}\sum_\chi\|M_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{29}
\]

This matches the target scale of C01's conditional independent-character
theorem, but now uses the exact character index present in A03/B09.

---

## 11. What remains

The **phase geometry / character-index gap is closed** on the cleaned
physical B09 chord carrier.

What remains before scalar closure is an integration statement:

- insert the genuine original
  \[
  1/(N_gN_h)
  \]
  row-normalized amplitudes;
- keep the alternate-pairing first-prime projection in the correct
  operator order;
- verify that the physical covariance is bounded by the one-character
  \(S_4\) form (28) without replacing B09's signed operator by a positive
  endpoint-energy norm.

This is exactly the operator-ordering issue in B09 checkpoint 12.

The successor is therefore to write the actual A01/A03 covariance operator
in the chord basis and identify the one-character matrix \(M_\chi\)
**before** B09's endpoint Cauchy step.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
