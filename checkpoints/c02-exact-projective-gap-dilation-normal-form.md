# C02 checkpoint — exact projective collision is one common Möbius dilation of the two complementary gaps

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED exact characteristic-zero normal form for the branch \(\mathcal N_{\rm proj}=0\).

Fix the two source-port gaps
\[
j_1,\qquad j_2,
\]
and work on the live characteristic-zero chart
\[
r_i\ne0,\qquad
j_i-r_i\ne0.
\]

For one outer record define the transformed gap coordinates
\[
\boxed{
u_i=\frac{r_i}{j_i-r_i},
\qquad i=1,2.
}
\tag{1}
\]

Then the complementary projective factor is simply
\[
\boxed{
\mathcal R
=
\frac{u_2}{u_1}.
}
\tag{2}
\]

For a second record define \(u_i'\) from \(r_i'\).

The exact projective-collision equation
\[
\boxed{
\mathcal N_{\rm proj}=0
}
\tag{3}
\]
is equivalent to
\[
\frac{u_2'}{u_1'}
=
\frac{u_2}{u_1}.
\]

Hence there exists one unique nonzero scalar
\[
\boxed{\lambda}
\]
such that
\[
\boxed{
u_1'=\lambda u_1,
\qquad
u_2'=\lambda u_2.
}
\tag{4}
\]

Equivalently, both complementary gaps are transformed by the **same** one-parameter Möbius dilation:
\[
\boxed{
r_i'
=
\frac{j_i\lambda r_i}
{j_i+(\lambda-1)r_i},
\qquad i=1,2.
}
\tag{5}
\]

Thus the exact characteristic-zero projective collision is not an arbitrary three-dimensional hypersurface in four gap variables. It is one common scalar dilation in the natural coordinates \(u_i\).

The identity lane is
\[
\lambda=1
\Longleftrightarrow
r_1'=r_1,\quad r_2'=r_2.
\]

Every nontrivial exact projective collision has
\[
\lambda\ne1.
\]

---

## 1. Derivation

From
\[
u_i=\frac{r_i}{j_i-r_i},
\]
we have
\[
\frac{r_2(j_1-r_1)}
{r_1(j_2-r_2)}
=
\frac{u_2}{u_1}.
\]

So
\[
\mathcal N_{\rm proj}=0
\]
is exactly
\[
u_2'u_1-u_2u_1'=0.
\]

On the live chart all \(u_i,u_i'\) are nonzero.

Therefore the two vectors
\[
(u_1,u_2),
\qquad
(u_1',u_2')
\]
are proportional, giving one unique
\[
\lambda=u_1'/u_1=u_2'/u_2.
\]

Solve
\[
u=\frac r{j-r}
\]
for r:
\[
r=\frac{ju}{1+u}.
\]

Substituting
\[
u'=\lambda u
\]
gives
\[
r'
=
\frac{j\lambda u}{1+\lambda u}
=
\frac{j\lambda r}
{j+(\lambda-1)r}.
\]

This proves (5).

---

## 2. No hidden denominator branch

The denominator in (5) is
\[
j_i+(\lambda-1)r_i.
\]

If it vanished, then
\[
1+\lambda u_i=0,
\]
so the inverse formula
\[
r_i'=\frac{j_i u_i'}{1+u_i'}
\]
would place \(r_i'\) at infinity.

Thus no finite live exact gap solution lies on this denominator-zero chart.

All finite exact collisions are represented by (5).

---

## 3. Group law

The Möbius maps
\[
T_\lambda^{(j)}(r)
=
\frac{j\lambda r}
{j+(\lambda-1)r}
\]
satisfy
\[
\boxed{
T_\mu^{(j)}
\circ
T_\lambda^{(j)}
=
T_{\mu\lambda}^{(j)}.
}
\tag{6}
\]

This is immediate in the coordinate
\[
u=r/(j-r),
\]
where \(T_\lambda\) is just
\[
u\mapsto\lambda u.
\]

Hence exact projective collisions carry a genuine \(\mathbf G_m\)-action on each complementary gap coordinate, synchronized by the same \(\lambda\).

This action is characteristic-zero and should not be confused with the native q-character action.

---

## 4. Fixed cross-gap sum

Suppose additionally
\[
r_1+r_2
=
r_1'+r_2'.
\tag{7}
\]

Substitute (5). Clearing the live denominators gives one equation in \(\lambda\).

Because \(\lambda=1\) is always a root, the equation factors as
\[
\boxed{
(\lambda-1)\,\mathcal Q(\lambda)=0,
}
\tag{8}
\]
where \(\mathcal Q\) is bounded degree.

Equivalently, after eliminating \(\lambda\), the fixed-sum exact collision factors into

1. the identity split
   \[
   r_1'=r_1,\quad r_2'=r_2;
   \]
2. the explicit reflection-type factor already recorded in
   c02-complementary-derivative-absolute-voltage-or-qdiv.md.

So the earlier fixed-sum factorization is the fixed-hyperplane slice of the multiplicative dilation normal form.

---

## 5. Exact-level record coordinates

At fixed nonzero exact record level h, one record is fibre at most two from
\[
(\tau,r_1,r_2)
\]
by c02-complementary-gap-record-reconstruction.md.

On the exact projective-collision branch, the translated record gaps are determined by
\[
(r_1,r_2,\lambda)
\]
through (5).

Therefore a pair of exact-level records on the characteristic-zero projective carrier is controlled by
\[
\boxed{
(\tau,r_1,r_2;\lambda,\tau')
}
\tag{9}
\]
up to an absolute finite cover.

This replaces the original six exact record coordinates
\[
(\tau,r_1,r_2;\tau',r_1',r_2')
\]
by five.

The fixed exact upper-score translation U supplies one further bounded-degree equation on (9).

So before using any native B04/B09 label equation, the exact projective branch has already been reduced to a bounded-degree four-dimensional characteristic-zero pair variety.

---

## 6. Interaction with additive derivative data

On the exact projective branch,
\[
\mathcal R'=\mathcal R
\]
as a rational number, hence also modulo every live q.

The complementary additive derivative identity becomes
\[
C=-\mathcal R B.
\]

If
\[
B\ne0,
\]
the native derivative state fixes
\[
\mathcal R\bmod q,
\]
but not the exact dilation parameter \(\lambda\).

So the characteristic-zero variables are now sharply separated:

- \(\mathcal R\) is the projective direction of \((u_1,u_2)\);
- \(\lambda\) is the exact radial dilation between the two records.

This is the natural projective/radial decomposition of the gap pair.

If
\[
B=C=0,
\]
the native derivative state fixes neither \(\mathcal R\) nor \(\lambda\).

---

## 7. Correct successor

The exact characteristic-zero projective lane should now be attacked in coordinates
\[
(\tau,u_1,u_2;\lambda,\tau')
\]
or equivalently (9).

Useful next constraints are:

1. fixed exact upper-score translation U;
2. the primary B09 multiplicative derivative;
3. the companion B09 derivative if available;
4. the two-center exact score parallelogram.

A successful rank computation in this five-variable normal form can turn the exact projective carrier into curve scale without any modular-to-exact promotion.

No global status or handoff file is edited.
