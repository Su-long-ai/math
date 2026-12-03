# C02 checkpoint — the projective-collision lane is a Möbius gap graph, with only the zero-additive derivative branch retaining a free projective factor

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED exact native-field fibre classification inside the remaining q-divisibility lane. Scalar eighth remains OPEN on the fixed-projective-ratio exact/native incidence and the zero-additive derivative branch.

Continue c02-complementary-derivative-absolute-voltage-or-qdiv.md.

For one outer record define the live projective complementary-gap factor
\[
\mathcal R(r_1,r_2)
=
\frac{r_2(j_1-r_1)}
{r_1(j_2-r_2)}
\in\mathbf F_q^\times.
\tag{1}
\]

For the translated record write
\[
(r_1',r_2')
\]
and
\[
\mathcal R'
=
\mathcal R(r_1',r_2').
\]

On the projective-collision lane
\[
\mathcal R'=\mathcal R.
\tag{2}
\]

The live q-unit cleanup implies
\[
r_1,r_2,r_1',r_2',
j_1-r_1,j_2-r_2,j_1-r_1',j_2-r_2'
\ne0
\quad(\bmod q).
\tag{3}
\]

Then the collision relation is not a thick two-variable fibre.

Fix \(\mathcal R\) and one nonzero gap \(u\). The other gap is uniquely determined:
\[
\boxed{
v
=
\frac{\mathcal R\,u\,j_2}
{j_1+(\mathcal R-1)u}.
}
\tag{4}
\]

The denominator in (4) cannot vanish on a solution.

Thus:
\[
\boxed{
\mathcal R,\ r_1'
\Longrightarrow r_2'
\text{ uniquely in }\mathbf F_q,
}
\tag{5}
\]
and symmetrically
\[
\boxed{
\mathcal R,\ r_2'
\Longrightarrow r_1'
\text{ uniquely in }\mathbf F_q.
}
\tag{6}
\]

So every fixed projective factor gives one Möbius graph in the complementary-gap plane.

Now use the fixed additive derivative values
\[
B=\zeta_1'-\zeta_1,
\qquad
C=\zeta_2'-\zeta_2.
\]

On the collision lane the previous exact identity becomes
\[
\boxed{
C=-\mathcal R B.
}
\tag{7}
\]

Hence there are only two subbranches.

### Nonzero primary additive derivative

If
\[
\boxed{B\ne0,}
\tag{8}
\]
then
\[
\boxed{
\mathcal R=-C/B
}
\tag{9}
\]
is fixed by the derivative state itself.

Therefore both records lie on the same fixed Möbius gap graph:
\[
\boxed{
r_2
=
\frac{\mathcal R r_1j_2}
{j_1+(\mathcal R-1)r_1},
\qquad
r_2'
=
\frac{\mathcal R r_1'j_2}
{j_1+(\mathcal R-1)r_1'}.
}
\tag{10}
\]

The native-only condition
\[
0\ne\mathcal N_{\rm proj}\equiv0\pmod q
\]
therefore does not leave an arbitrary q-surface in the four gap variables. Once the fixed derivative state is retained, it is the product of two copies of one fixed rational gap graph, before the exact score-translation and remaining label equations are imposed.

### Zero primary additive derivative

If
\[
B=0,
\]
then (7) forces
\[
\boxed{C=0.}
\tag{11}
\]

In this branch the derivative data do not determine \(\mathcal R\). The collision condition only says
\[
\mathcal R'=\mathcal R,
\]
with the common projective factor allowed to vary.

Thus the genuinely broader additive obstruction is exactly
\[
\boxed{
B=C=0.
}
\tag{12}
\]

This is the only projective-collision subbranch on which the complementary additive derivative state fails to fix the projective gap graph.

---

## 1. Möbius graph derivation

Fix a nonzero projective factor \(R\) and write
\[
u=r_1',
\qquad
v=r_2'.
\]

The equation
\[
R
=
\frac{v(j_1-u)}
{u(j_2-v)}
\]
gives
\[
Ru(j_2-v)=v(j_1-u).
\]

Therefore
\[
Ruj_2
=
v(Ru+j_1-u)
=
v\bigl(j_1+(R-1)u\bigr).
\]

If
\[
j_1+(R-1)u\ne0,
\]
this gives (4).

Suppose instead
\[
j_1+(R-1)u=0.
\]

Then the same collision equation requires
\[
Ruj_2=0.
\]

But on the live chart
\[
R,u,j_2\ne0.
\]

Contradiction.

Hence the denominator in (4) is automatically a q-unit on every live solution.

---

## 2. The exact q-divisibility numerator has no hidden vertical component

The cross-multiplied collision polynomial is
\[
\mathcal N_{\rm proj}
=
r_2(j_1-r_1)r_1'(j_2-r_2')
-r_2'(j_1-r_1')r_1(j_2-r_2).
\]

Fix the first record \((r_1,r_2)\) and \(r_1'\).

As a polynomial in \(r_2'\), it is affine.

The coefficient can vanish modulo q only if the denominator in the Möbius formula (4) vanishes after substituting the fixed value
\[
R=\mathcal R(r_1,r_2).
\]

Section 1 shows that this cannot happen simultaneously with
\[
\mathcal N_{\rm proj}\equiv0\pmod q
\]
on the live chart.

Therefore the native projective-collision incidence has q-fibre exactly at most one in either complementary gap coordinate after the other is fixed.

This is stronger than a generic multiaffine statement: there is no live coefficient-degenerate vertical fibre.

---

## 3. Characteristic-zero versus native collision remains distinct

The Möbius graph classification is a statement over \(\mathbf F_q\).

It does not promote
\[
q\mid\mathcal N_{\rm proj}
\]
to
\[
\mathcal N_{\rm proj}=0
\]
over the integers.

Thus the two collision types remain:

1. exact characteristic-zero projective equality;
2. nonzero integer numerator divisible by q.

The new theorem only says the second type has rigid native gap geometry and no thick q-fibre.

---

## 4. Pullback to the minimal exact record chart

At fixed nonzero exact level h, each record is algebraically fibre at most two from
\[
(\tau,r_1,r_2)
\]
by c02-complementary-gap-record-reconstruction.md.

On the nonzero-B collision branch, equation (10) eliminates \(r_2\) and \(r_2'\) modulo q.

Hence the native residue state of the pair is controlled by
\[
\boxed{
(\tau,r_1;\tau',r_1')
}
\tag{13}
\]
plus the fixed Möbius factor
\[
R=-C/B,
\]
before the exact score-translation and B09 quotient derivative equations are imposed.

So the projective-collision branch has lost one native degree of freedom per record.

---

## 5. Exact next split

The remaining additive obstruction is now:

### Branch P1: fixed projective ratio
\[
B\ne0,\qquad
R=-C/B.
\]

Both records lie on one fixed complementary-gap Möbius graph. The next constraints to use are:

- exact level h;
- exact upper-score translation U;
- the multiplicative B09 derivative coordinate(s);
- and the 16-factor exact chart.

### Branch P0: zero additive derivative
\[
B=C=0.
\]

The common projective factor may vary. This is the only additive branch not yet reduced to a fixed gap graph.

No operator-placement claim is made.

No global status or handoff file is edited.
