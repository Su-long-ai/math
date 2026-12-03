# C01 checkpoint — fixed source, native score, normalized target row and recoupled label have absolute fibre

**Status: PROVED absolute recoupled character-cell fibre. Scalar eighth remains OPEN pending the final synthesis/placement audit.**

Fix one physical source conditional record \(q\), with native potentials
\[
(A_q,B_q)
\]
and normalized second source coordinate
\[
r_1(q).
\]

For a target record
\[
d=((u,v),(u',v'))
\]
define its native score
\[
C_d=P_\kappa(u)+P_\kappa(v'),
\]
its normalized second-row coordinate
\[
s_1(d)
=
\frac{P_\kappa(u')-P_\kappa(v')}
{(u'-v')^2},
\]
and on the live lane
\[
r_1(q)-s_1(d)\ne0
\]
the recoupled native character label
\[
\Lambda_q(d)
=
\frac{
W_\square(q,d)
}{
r_1(q)-s_1(d)
},
\]
where
\[
W_\square(q,d)
=
-(A_d-A_q)(B_d-B_q).
\]

Then:

> Fix
> \[
> q,\qquad
> C_d=D,\qquad
> s_1(d)=\sigma,\qquad
> \Lambda_q(d)=\rho.
> \]
> On the live nonzero-product branch, there are at most
> \[
> \boxed{72}
> \]
> geometric residue target records.

Thus at physical lift resolution
\[
\boxed{
(q,D,\sigma,\rho)
\Longrightarrow
M^{o(1)}
\text{ targets}.
}
\tag{1}
\]

Since every true conditional target vertex has mass
\[
b_d=\frac1{n^2N_{h(d)}}\le n^{-2},
\]
one recoupled character cell has mass
\[
\boxed{
\sup_{q,D,\sigma,\rho}
\sum_{\substack{
d:C_d=D,\ s_1(d)=\sigma,\\
\Lambda_q(d)=\rho
}}
b_d
\le
n^{-2+o(1)}.
}
\tag{2}
\]

This improves the preceding coarse fixed-\((D,\sigma)\) cap by one full power.

---

## 1. Convert the fixed recoupled label to a fixed native hyperbola

Fix
\[
s_1(d)=\sigma.
\]
Then
\[
r_1(q)-s_1(d)
=
r_1(q)-\sigma
\]
is a fixed nonzero scalar.

Hence fixing
\[
\Lambda_q(d)=\rho
\]
is exactly the same as fixing
\[
W_\square(q,d)
=
(r_1(q)-\sigma)\rho
=:c.
\tag{3}
\]

So the target potentials obey one fixed translated multiplicative hyperbola
\[
\boxed{
(A_d-A_q)(B_d-B_q)=-c
}
\tag{4}
\]
up to the harmless repository sign convention.

Use the standard depressed normalization
\[
P_\kappa(X)=X^3+\kappa X
\]
and absorb the fixed affine scaling of the pair potentials so that
\[
A_d=u^2+(v')^2,
\qquad
B_d=v^2+(u')^2.
\]

---

## 2. The four target equations

The fixed native score is
\[
\boxed{
P_\kappa(u)+P_\kappa(v')=D.
}
\tag{5}
\]

The two original target chords lie in one row:
\[
\boxed{
P_\kappa(u)-P_\kappa(v)
-P_\kappa(u')+P_\kappa(v')
=0.
}
\tag{6}
\]

The normalized second-row coordinate gives, since \(u'-v'\ne0\),
\[
\boxed{
u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')
=0.
}
\tag{7}
\]

Finally the recoupled label gives
\[
\boxed{
\bigl(u^2+(v')^2-A_q\bigr)
\bigl(v^2+(u')^2-B_q\bigr)
+c
=0.
}
\tag{8}
\]

The degrees of (5)--(8) are
\[
3,\ 3,\ 2,\ 4.
\]

---

## 3. There is no projective point at infinity

Homogenize (5)--(8) with projective coordinate \(T\) and set
\[
T=0.
\]

The leading equations are
\[
u^3+(v')^3=0,
\tag{9}
\]
\[
u^3-v^3-u'^3+v'^3=0,
\tag{10}
\]
\[
u'^2+u'v'+v'^2=0,
\tag{11}
\]
\[
\bigl(u^2+(v')^2\bigr)
\bigl(v^2+(u')^2\bigr)=0.
\tag{12}
\]

Equation (9) inserted into (10) gives
\[
v^3+u'^3=0.
\tag{13}
\]

A projective solution cannot have
\[
v'=0.
\]
Indeed (9) gives \(u=0\), then (11) gives \(u'=0\), and (13) gives \(v=0\).

So \(v'\ne0\).

Put
\[
r=\frac{u}{v'}.
\]
Then
\[
r^3=-1.
\tag{14}
\]

If the first factor in (12) vanished, then
\[
r^2=-1.
\tag{15}
\]

Combining (14)--(15),
\[
r=\frac{r^3}{r^2}=1,
\]
which contradicts
\[
r^2=-1
\]
in odd characteristic.

Therefore
\[
\boxed{
u^2+(v')^2\ne0.
}
\tag{16}
\]

Similarly, because
\[
v^3+u'^3=0,
\]
the vanishing
\[
v^2+u'^2=0
\]
would give the identical contradiction. Hence
\[
\boxed{
v^2+(u')^2\ne0.
}
\tag{17}
\]

But (12) requires at least one of the two factors to vanish.

Contradiction.

Thus
\[
\boxed{
V(F_5,F_6,F_7,F_8)\cap\{T=0\}
=
\varnothing.
}
\tag{18}
\]

This argument is independent of \(D,\sigma,c,A_q,B_q\).

---

## 4. Zero-dimensionality and Bézout

If the affine fibre had a positive-dimensional component, its projective closure would be a positive-dimensional projective variety contained in the affine chart \(T\ne0\), impossible.

Therefore the fibre is zero-dimensional.

Bézout gives
\[
\boxed{
\#\{\text{geometric target records}\}
\le
3\cdot3\cdot2\cdot4
=
72.
}
\tag{19}
\]

All root-core, endpoint-disjoint, exact-level, exact-lift, A02/B03/B09 and role restrictions only delete solutions.

This proves (1)--(2).

---

## 5. Correctly typed one-character Bessel consequence

Fix \(q\) and retain the deterministic target vertex coordinates
\[
(C_d,s_1(d))
\]
as orthogonal Hilbert coordinates.

As in the preceding recoupling checkpoint,
\[
\chi(W_\square(q,d))
=
\chi(r_1(q)-s_1(d))
\chi(\Lambda_q(d)).
\tag{20}
\]

Inside one fixed \((D,\sigma)\) block, the first factor is a common unit scalar.

Therefore, for arbitrary Hilbert coefficients
\[
h_{q,d}\in\mathcal H_{D,\sigma},
\]
multiplicative-character orthogonality gives
\[
\mathbb E_{\chi}
\left\|
\sum_d
b_d\chi(W_\square(q,d))h_{q,d}
\right\|^2
=
\sum_{D,\sigma,\rho}
\left\|
\sum_{\substack{
d:C_d=D,\ s_1(d)=\sigma,\\
\Lambda_q(d)=\rho
}}
b_dh_{q,d}
\right\|^2.
\tag{21}
\]

Weighted Cauchy plus (2) yields
\[
\boxed{
\mathbb E_{\chi}
\left\|
\sum_d
b_d\chi(W_\square(q,d))h_{q,d}
\right\|^2
\le
n^{-2+o(1)}
\sum_d b_d\|h_{q,d}\|^2.
}
\tag{22}
\]

The same estimate holds on the nonprincipal subfamily up to a harmless \(1+O(p^{-1})\) factor.

No B09 phase identity is used. The character is exactly the native A01 nonprincipal character.

---

## 6. Why this is potentially target-scale

The desired scalar centered variance is at the
\[
n^{-2+o(1)}
\]
scale.

Equation (22) already produces exactly one \(n^{-2}\) factor from a **single use of the one physical character**, once the target coordinates \((C_d,s_1)\) are legitimately retained.

So no second character saving should be sought.

The remaining question is now only placement:

> can the actual scalar/operator expansion retain \((C_d,s_1(d))\) through this Bessel step and synthesize them afterward with operator norm \(M^{o(1)}\)?

The \(C_d\)-coordinate is already present through the genuine A01 additive Fourier variable and is harmless.

The nontrivial audit is the synthesis of the vertex coordinate \(s_1(d)\). One may not simply forget it after (22) if many \(s_1\)-blocks can add coherently.

---

## 7. Relation to the two-source 48-target theorem

The preceding fixed-potential-pair checkpoint proves an atom-scale common-target bound after fixing two absolute recoupled labels.

Equation (22) is stronger for the **one-source character average** because the new fixed-\((q,D,\sigma,\rho)\) fibre is itself already absolute.

Thus the next step should first audit the \(s_1\)-synthesis norm. A full two-source TT* theorem is needed only if that synthesis is not already paid by the opposite original-record coordinate or by the legal row-to-cofactor vertex Bessel map.

No global STATUS.md / HANDOFF.md edit is made.
