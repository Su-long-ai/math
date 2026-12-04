# Three-switch star analysis: arbitrary-coefficient Schur bound and exact shared-edge diagonal

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED operator-strength upgrade of the fixed-Cayley
three-switch star estimate.  The previously isolated same-base
\(h=h'\) branch is not the true residual.  All pairs with three nonzero
endpoint shifts obey the same Hölder bound, regardless of whether
\(h=h'\).  The only exceptional sector has at least one literal
zero endpoint shift and is a bounded-degree shared-edge Schur diagonal.

This continues
\`main-c4-three-switch-fiberwise-centered-ceva.md\`.

Fix nonzero companion scores \(r,s,s-r\) and one fixed star Cayley-label
triple.  A star state is

\[
\sigma=(e_0,e_1,e_2)
\]

with exact edge scores

\[
d(e_0)=h,\qquad
d(e_1)=h+r,\qquad
d(e_2)=h+s.
\tag{1}
\]

For another star state

\[
\sigma'=(e'_0,e'_1,e'_2)
\]

with the same label triple, put

\[
\Delta_j
=
P(y'_j)-P(y_j),
\tag{2}
\]

where \(y_j,y'_j\) are the designated target endpoints in the current
Cayley orientation.

The three-switch triangle measure contributes the nonnegative factor

\[
w(\Delta)
=
\frac{R_\Delta}{R_0},
\qquad
0\le w(\Delta)\le1.
\tag{3}
\]

Define the exact star kernel

\[
\boxed{
K_\star(\sigma,\sigma')
=
1_{\{\ell(\sigma)=\ell(\sigma')\}}
\prod_{j=0}^2w(\Delta_j).
}
\tag{4}
\]

All physical masks may be inserted into (4); they only delete entries.

We prove

\[
\boxed{
\|K_\star\|_{2\to2}
\le
M^{o(1)}
\left[
1+
\sum_{\Delta\ne0}
\left(\frac{R_\Delta}{R_0}\right)^3
\right].
}
\tag{5}
\]

This holds for arbitrary complex star coefficients.  It is therefore a
genuine Bessel/operator estimate, not merely a count of unit atoms.

---

## 1. One nonzero endpoint shift has subpower star multiplicity

The existing fixed-Cayley endpoint theorem proves:

> for one fixed star edge role \(j\), one fixed retained Cayley label, and
> one fixed nonzero integer endpoint shift \(\Delta\),
> \[
> \#\{(e,e'):
> \ell(e)=\ell(e'),\
> P(y')-P(y)=\Delta\}
> \le
> M^{o(1)}.
> \tag{6}
> \]

We need the rooted form with the first star state held fixed.

Fix \(\sigma\) and one role \(j\).  If \(\Delta_j=\Delta\ne0\) is
prescribed, (6) leaves only \(M^{o(1)}\) possibilities for the target edge
\(e'_j\).

Once \(e'_j\) is known, its exact score determines the common shifted base

\[
h'
=
d(e'_j)-\mathrm{offset}_j,
\tag{7}
\]

where

\[
\mathrm{offset}_j\in\{0,r,s\}.
\]

The other two target edge scores are therefore fixed exactly:

\[
h',\qquad h'+r,\qquad h'+s.
\]

For a fixed exact edge score and fixed Cayley label, the current physical
Cayley receiver leaves only \(O_P(1)\) chord lifts.

Hence

\[
\boxed{
\#\{\sigma':
\ell(\sigma')=\ell(\sigma),\
\Delta_j=\Delta\}
\le
M^{o(1)}
\qquad(\Delta\ne0).
}
\tag{8}
\]

The reverse statement, with \(\sigma'\) fixed, is identical.

Crucially, no condition

\[
h\ne h'
\]

was used.

---

## 2. All three endpoint shifts nonzero: row-sum Hölder

Let

\[
K_{\rm nz}
\]

be the restriction of (4) to

\[
\Delta_0\Delta_1\Delta_2\ne0.
\]

Fix one source star state \(\sigma\).

By Hölder,

\[
\begin{aligned}
\sum_{\sigma'}K_{\rm nz}(\sigma,\sigma')
&\le
\prod_{j=0}^2
\left(
\sum_{\sigma':
\Delta_0\Delta_1\Delta_2\ne0}
w(\Delta_j)^3
\right)^{1/3}.
\end{aligned}
\tag{9}
\]

For one fixed \(j\), group the inner sum by \(\Delta_j\).
Equation (8) gives

\[
\sum_{\sigma'}w(\Delta_j)^3
\le
M^{o(1)}
\sum_{\Delta\ne0}w(\Delta)^3.
\tag{10}
\]

Therefore

\[
\boxed{
\sup_\sigma
\sum_{\sigma'}K_{\rm nz}(\sigma,\sigma')
\le
M^{o(1)}
\sum_{\Delta\ne0}
\left(\frac{R_\Delta}{R_0}\right)^3.
}
\tag{11}
\]

By symmetry the same bound holds for column sums.

Schur's test gives

\[
\boxed{
\|K_{\rm nz}\|_{2\to2}
\le
M^{o(1)}
\sum_{\Delta\ne0}
\left(\frac{R_\Delta}{R_0}\right)^3.
}
\tag{12}
\]

This is the arbitrary-coefficient version of the previous unweighted
Hölder estimate.

It covers in particular every same-base pair

\[
h=h'
\]

for which all three endpoint shifts are nonzero.

---

## 3. A zero endpoint shift is a literal shared physical edge

Let

\[
K_0
\]

be the complementary sector in which

\[
\Delta_j=0
\]

for at least one \(j\).

On the strict positive injective tail,

\[
P(y'_j)=P(y_j)
\Longrightarrow
y'_j=y_j.
\tag{13}
\]

The same Cayley label then determines the opposite endpoint as well, so

\[
\boxed{
e'_j=e_j.
}
\tag{14}
\]

Thus \(K_0\) is not an arbitrary same-base block.
It is a literal **shared-edge** block between the two star copies.

Since the exact score of \(e'_j=e_j\) is unchanged,

\[
h'=h.
\tag{15}
\]

The remaining two target edges now have the same exact scores as their
source counterparts and the same Cayley labels.  Each has only
\(O_P(1)\) possible physical lifts.

Therefore, for one fixed \(\sigma\) and one fixed zero role \(j\),

\[
\#\{\sigma':
\ell(\sigma')=\ell(\sigma),\
\Delta_j=0\}
\le
M^{o(1)}.
\tag{16}
\]

Taking the union over the three roles,

\[
\boxed{
\sup_\sigma
\#\{\sigma':K_0(\sigma,\sigma')\ne0\}
\le
M^{o(1)}.
}
\tag{17}
\]

The reverse degree is the same.

Since all switch weights are at most one,

\[
\boxed{
\|K_0\|_{2\to2}
\le
M^{o(1)}.
}
\tag{18}
\]

So the zero-shift sector is a true Schur diagonal.
There is no polynomial same-base loss.

---

## 4. Full star operator

Combine (12) and (18):

\[
\|K_\star\|
\le
\|K_0\|+\|K_{\rm nz}\|.
\]

Hence

\[
\boxed{
\|K_\star\|_{2\to2}
\le
M^{o(1)}
\left[
1+
\mathfrak M_3
\right],
}
\tag{19}
\]

where

\[
\boxed{
\mathfrak M_3
:=
\sum_{\Delta\ne0}
\left(\frac{R_\Delta}{R_0}\right)^3.
}
\tag{20}
\]

This is the exact scalar statistic left by the three-switch star analysis.

The former statement

\[
\text{“the one-power loss is localized to }h=h'\text{”}
\]

can therefore be sharpened to

\[
\boxed{
\text{there is no separate same-base obstruction;}
\quad
\text{the only scalar obstruction is the global normalized third moment }
\mathfrak M_3.
}
\tag{21}
\]

The literal shared-edge diagonal contributes only \(M^{o(1)}\).

---

## 5. Relation to the eighth moment

The elementary estimate

\[
R_\Delta^3
\le
(\max_{\Delta\ne0}R_\Delta)R_\Delta^2
\le
R_0R_\Delta^2
\]

gives

\[
\mathfrak M_3
\le
\frac{
\sum_{\Delta\ne0}R_\Delta^2
}{R_0^2}.
\]

Therefore

\[
\boxed{
\mathfrak M_3
\le
\frac{E_8(P,A)}{R_0^2}.
}
\tag{22}
\]

At critical height on the one-sign tail,

\[
R_0=n^{2+o(1)}.
\]

Thus under a contradiction-scale hypothesis

\[
E_8(P,A)=n^{5+\delta+o(1)},
\]

\[
\boxed{
\mathfrak M_3
\le
n^{1+\delta+o(1)}.
}
\tag{23}
\]

Equation (23) is normalization-sharp and should not be mistaken for the
final saving.  The value of (19) is that the star-side analysis is now an
honest operator whose entire nontrivial norm is concentrated in one scalar
third-moment statistic.

---

## 6. Dyadic decomposition of the third moment

Let

\[
\mathcal T_U
=
\{\Delta\ne0:R_\Delta\asymp U\}.
\]

Write

\[
K_U=|\mathcal T_U|.
\]

The dyadic contribution to (20) is

\[
\boxed{
\mathfrak M_3(U)
\asymp
K_U\left(\frac U{R_0}\right)^3.
}
\tag{24}
\]

The scalar first-moment identity

\[
\sum_\Delta R_\Delta
=
\left(\sum_d r(d)\right)^2
=
n^4
\tag{25}
\]

gives

\[
K_UU\le n^4.
\]

Hence

\[
\boxed{
\mathfrak M_3(U)
\le
M^{o(1)}
\frac{U^2}{n^2},
}
\tag{26}
\]

using \(R_0=n^{2+o(1)}\).

This estimate is independent of \(E_8\).

In particular, levels below

\[
U\ll n^{3/2}
\]

contribute

\[
\mathfrak M_3(U)\ll n^{1-o(1)}.
\tag{27}
\]

At a root-scale centered Ceva factor \(p^{-1}\asymp n^{-1}\), the
low-\(U\) star statistic is therefore strictly contractive.

The only dyads capable of saturating the normalized Ceva power are

\[
\boxed{
U\ge n^{3/2-o(1)}.
}
\tag{28}
\]

This exponent is exactly the threshold already appearing in the
deterministic finite-field crossed-source-\(\mu\) code on the genuine
bank-first hollow \(C_4\).

Equation (28) does not by itself identify the two physical carriers, but it
shows that the analytic star obstruction and the deterministic short-code
threshold meet at the same exponent.

---

## 7. Updated short-branch split

The tangent-Ceva three-switch branch may now be routed as follows.

### Low scalar-correlation dyads

For

\[
U<n^{3/2-o(1)},
\]

the normalized third-moment star kernel has

\[
p^{-1}\|K_\star\|
\le
M^{o(1)}
\left(
n^{-1}
+
\frac{U^2}{n^3}
\right),
\tag{29}
\]

which is power-small away from the endpoint.

### High scalar-correlation dyads

For

\[
U\ge n^{3/2-o(1)},
\]

the existing deterministic finite-field source-\(\mu\) code is already at
its natural short-\(C_4\) payment threshold, provided the same bank-first
root-injective carrier has been reached.

Thus the remaining integration problem is sharply typed:

> verify that the low-\(U\) three-switch centered-Ceva placement and the
> high-\(U\) deterministic source-\(\mu\) code cover the same cleaned
> physical short-\(C_4\) corpus without a normalization or extraction gap.

No further same-base diagonal theorem is needed.

---

## 8. Arbitrary coefficients

For any complex star coefficients \(a_\sigma\),

\[
\left|
\sum_{\sigma,\sigma'}
a_\sigma
\overline{a_{\sigma'}}
K_\star(\sigma,\sigma')
\right|
\le
\|K_\star\|
\sum_\sigma|a_\sigma|^2.
\tag{30}
\]

So (19) may be inserted directly before the companion Bessel/Ceva
contraction.

This is the form required by a genuine double-centered operator proof.

It also means the result survives:

- reciprocal-row weights;
- unread outer records;
- additional Hilbert coordinates;
- deterministic physical masks;
- the exact current Cayley-label role split.

No unit-coefficient or unweighted reduction is needed.

**Main scalar eighth remains OPEN only at the carrier/normalization
integration described in Section 7.**
