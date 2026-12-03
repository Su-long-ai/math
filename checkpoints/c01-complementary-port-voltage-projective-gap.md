# C01 checkpoint — complementary port voltages share one exact defect and projectively recover the target gap split

**Status: PROVED exact two-port voltage bridge.  The two additive B04 voltages of one center/outer record pair are not independent: they share one exact chord-score defect with opposite signs.  Their projective ratio, together with the already-exact upper/lower pair-sum gap, determines the two target cross-gap values with absolute fibre at most two.  Scalar eighth remains OPEN at using the broad companion derivative in the synchronized factor-pair carrier.**

Let a fixed center record \(e\) have the two complementary oriented source
ports

\[
c_1=(x_1,y_1),\qquad
c_2=(x_2,y_2),
\]

and let one outer record \(R\) have the complementary oriented target ports

\[
d_1=(z_1,w_1),\qquad
d_2=(z_2,w_2).
\]

Orient both records consistently so that their exact four-root level is the
same literal nonzero integer \(h\):

\[
G(c_1)+G(c_2)=h,
\qquad
G(d_1)+G(d_2)=h,
\tag{1}
\]

where

\[
G(a,b)=P(a)-P(b).
\]

Write the source and target gaps

\[
j_i=x_i-y_i,
\qquad
r_i=z_i-w_i.
\]

The genuine B04 one-port voltage is

\[
\zeta_i
=
\bigl(G(c_i)-G(d_i)\bigr)
\frac{r_i}{j_i-r_i}.
\tag{2}
\]

Put

\[
D:=G(c_1)-G(d_1).
\]

Then (1) gives the exact identity

\[
G(c_2)-G(d_2)=-D.
\]

Hence

\[
\boxed{
\zeta_1
=
D\,\frac{r_1}{j_1-r_1},
\qquad
\zeta_2
=
-D\,\frac{r_2}{j_2-r_2}.
}
\tag{3}
\]

On the live nonzero-voltage chart,

\[
D\,r_1r_2(j_1-r_1)(j_2-r_2)\ne0.
\]

Therefore the projective voltage ratio

\[
\boxed{
\mathcal R_e(R)
:=
-\frac{\zeta_2}{\zeta_1}
=
\frac{r_2(j_1-r_1)}
     {r_1(j_2-r_2)}
}
\tag{4}
\]

is completely independent of the chord-score defect \(D\).

Now let

\[
\Sigma_R
:=
r_1+r_2.
\tag{5}
\]

In the transformed binary-pair coordinates used by the divisor/factor-pair
normal form,

\[
\boxed{
\Sigma_R
=
\sigma-\tau
}
\tag{6}
\]

up to the fixed affine scaling convention, so it is already an exact
deterministic function of the upper/lower pair-sum divisor coordinates.

For fixed center gaps \(j_1,j_2\), fixed \(\Sigma_R=s\), and prescribed
projective voltage ratio \(\mathcal R=R_0\), equation (4) becomes a
quadratic equation for \(r_1\).  Thus

\[
\boxed{
(j_1,j_2,\Sigma_R,\mathcal R_e(R))
\quad\Longrightarrow\quad
(r_1,r_2)
\text{ with fibre }\le2.
}
\tag{7}
\]

This is an exact characteristic-zero statement and remains valid after
reduction to every retained prime.

---

## 1. Opposite exact defect on the two ports

From (1),

\[
G(c_2)=h-G(c_1),
\]

\[
G(d_2)=h-G(d_1).
\]

Subtract:

\[
G(c_2)-G(d_2)
=
-G(c_1)+G(d_1)
=
-D.
\]

Substituting into (2) proves (3).

No modular equality or Fourier variable is used.

---

## 2. Projective ratio cancels the score defect

Divide the second identity in (3) by the first:

\[
-\frac{\zeta_2}{\zeta_1}
=
\frac{r_2}{j_2-r_2}
\frac{j_1-r_1}{r_1}.
\]

This is (4).

So the two-port additive-voltage pair naturally splits into

1. one scalar exact chord-score defect \(D\);
2. one purely projective gap coordinate \(\mathcal R\).

The scalar \(D\) carries the score information which may be invisible after
one q-reduction; the projective coordinate carries only gap geometry.

---

## 3. Exact pair-sum gap gives \(r_1+r_2\)

Write the transformed upper binary pair of the outer record as

\[
(Z_1,Z_2),
\qquad
Z_1+Z_2=\sigma,
\]

and the lower pair as

\[
(W_1,W_2),
\qquad
W_1+W_2=\tau.
\]

Choose the complementary cross-port orientation

\[
d_1=(Z_1,W_1),
\qquad
d_2=(Z_2,W_2).
\]

Then

\[
r_1=Z_1-W_1,
\qquad
r_2=Z_2-W_2,
\]

so

\[
\boxed{
r_1+r_2
=
(Z_1+Z_2)-(W_1+W_2)
=
\sigma-\tau.
}
\tag{8}
\]

Thus the exact factor-pair chart already contains \(\Sigma_R\).

---

## 4. Quadratic recovery of the target gap split

Fix

\[
s=r_1+r_2.
\]

Then

\[
r_2=s-r_1.
\]

Equation (4) becomes

\[
R_0
=
\frac{(s-r_1)(j_1-r_1)}
     {r_1(j_2-s+r_1)}.
\]

Clearing denominators gives

\[
\boxed{
R_0\,r_1(j_2-s+r_1)
-
(s-r_1)(j_1-r_1)
=
0.
}
\tag{9}
\]

This is a polynomial of degree at most two in \(r_1\).

Its quadratic coefficient is

\[
R_0-1.
\]

If \(R_0\ne1\), there are at most two geometric roots.

If \(R_0=1\), the quadratic terms cancel and (9) is linear unless

\[
j_1+j_2=s.
\]

But

\[
j_1+j_2
\]

is the center's upper-minus-lower pair-sum gap, while

\[
s=r_1+r_2
\]

is the outer record's corresponding gap.

The simultaneous identity

\[
R_0=1,
\qquad
j_1+j_2=s
\]

makes (9) identically zero.  It is exactly the **pair-sum-gap diagonal**
between center and target.

On the synchronized root-private carrier this diagonal is already a
separate same-gap/alignment lane and may be kept explicit rather than
hidden in the generic fibre.

Thus the generic fibre is at most two, with one transparent diagonal
exception.

---

## 5. Relation to companion derivative concentration

For two translated outer records \(R,R'\), write

\[
\zeta_1' - \zeta_1=b_{\rm add},
\]

\[
\zeta_2' - \zeta_2=c_{\rm add}.
\]

The companion additive derivative is not an arbitrary second scalar.

Using

\[
\zeta_2=-\mathcal R\,\zeta_1,
\qquad
\zeta_2'=-\mathcal R'\,\zeta_1',
\]

we obtain the exact identity

\[
\boxed{
c_{\rm add}
=
(\mathcal R-\mathcal R')\zeta_1
-
\mathcal R' b_{\rm add}.
}
\tag{10}
\]

Thus, on a heavy fixed first-port additive derivative fibre, concentration
of the companion additive derivative is equivalent to a strong relation
among

\[
\zeta_1,\quad
\mathcal R,\quad
\mathcal R'.
\]

The projective coordinates \(\mathcal R,\mathcal R'\) are in turn
absolute-degree recoverable from the exact pair-sum gaps and target cross
gaps by (7).

This gives an arithmetic use of companion concentration which does not
require inserting the same-record companion label into the polarized walk
operator.

---

## 6. Relation to the factor-pair chart

For every outer record in the eight-score factor-pair normal form,

\[
\sigma=d_{r,0},
\qquad
\tau=d_{r,1}
\]

are exact factor coordinates.

Therefore

\[
\Sigma_R=\sigma-\tau
\]

is an exact integer coordinate already present before any q-reduction.

The individual cross gaps \(r_1,r_2\) are reconstructed from

\[
\sigma,\tau,
\Delta_\sigma,\Delta_\tau
\]

after the finite role/sign choice.

So the projective voltage ratio (4) is an explicit bounded-degree rational
function of one score cell's factor-pair data.

This is the correct arithmetic bridge for CP94-A/companion concentration:

\[
\boxed{
\text{companion additive voltage}
\longleftrightarrow
\text{projective gap coordinate}
}
\]

rather than an auxiliary Fourier copy.

---

## 7. Exact successor

Use (10) together with the already-fixed multiplicative quotient-phase
derivative.

On the companion-concentrated branch, both

\[
b_{\rm add},
\qquad
c_{\rm add}
\]

are fixed on a power family, so (10) constrains

\[
(\zeta_1,\mathcal R,\mathcal R')
\]

to one bounded-degree surface.

The useful next elimination is to combine that surface with

\[
\nu_1'/\nu_1=b_{\rm mult}
\]

and, if the full companion label is concentrated,

\[
\nu_2'/\nu_2=c_{\rm mult}.
\]

The goal is to force either

1. the pair-sum-gap diagonal
   \[
   j_1+j_2=r_1+r_2,
   \]
   already separated;
2. a bounded-degree exact carrier in the factor-pair variables;
3. or a fixed-power bound for the companion-concentrated heavy fibre.

No new spectral coordinate is introduced.

No global STATUS.md / HANDOFF.md edit is made.
