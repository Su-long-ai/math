# Adversarial closure verifier — complete projector tuple still does not determine literal B09

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact differential-rank no-go strengthening the current secant/B09 independence theorem. The unrestricted scalar eighth remains OPEN.

The newest global-pricing theorem upgrades the canonical secant observable to the complete cleared projector integers

\[
N_\lambda(E,F)
=
D(E,F)+\lambda C_1(E,F),
\]

with full-valuation rational Haar and near-square-root operator norm.

A possible escape from the earlier one-variable no-go is:

> the complete projector tuple contains not only the exact secant \(s=D/C_1\), but also the common scale \(C_1\); perhaps literal B09 is algebraically determined by these two coordinates even though it is not determined by \(s\) alone.

This note rules out that shortcut on the unrestricted fixed-level physical pair variety.

---

## 1. The complete projector tuple has only two algebraic degrees of freedom

For two genuine moment rows,

\[
s=\frac{D}{C_1},
\qquad
C_1=d_Ed_F(d_E-d_F),
\]

and therefore

\[
\boxed{
N_\lambda=C_1(s+\lambda).
}
\tag{1}
\]

Fix two distinct global labels \(\lambda_0\ne\lambda_1\).  On the live branch \(C_1\ne0\),

\[
\boxed{
C_1
=
\frac{N_{\lambda_1}-N_{\lambda_0}}
{\lambda_1-\lambda_0},
}
\tag{2}
\]

and then

\[
\boxed{
s
=
\frac{N_{\lambda_0}}{C_1}
-\lambda_0.
}
\tag{3}
\]

Hence any finite complete projector tuple with at least two distinct labels is algebraically equivalent to the pair

\[
\boxed{(C_1,s).}
\tag{4}
\]

Adding more projector labels improves Haar interpolation and moment control, but it adds no new algebraic coordinate on one physical pair.

---

## 2. Use the existing clean fixed-level fixture

Work in the pure-cube chart \(P(x)=x^3\).

Use the exact physical transitions

\[
E=\bigl((-8,-6),(5,8)\bigr),
\]

\[
F=\bigl((-7,-4),(-3,7)\bigr).
\]

All eight roots are distinct.

Both transitions have the same exact cubic increment

\[
D(E)=D(F)=-91.
\]

For the associated true moment rows,

\[
m_E=-1,\qquad Q_E=-67,\qquad \rho_E=67,
\]

\[
m_F=-7,\qquad Q_F=-73,\qquad \rho_F=73/7.
\]

Therefore

\[
\boxed{
s=\frac{66}{7}.
}
\tag{5}
\]

The secant denominator factor is

\[
\boxed{
C_1=m_Em_F(m_E-m_F)=42.
}
\tag{6}
\]

For the literal B09 checkerboard observable \(H\) used in the current incidence/spectral line, the same fixture has

\[
\boxed{
H=-\frac{3720031}{19570}.
}
\tag{7}
\]

This is exactly the clean fixture already used to prove rank two for \((s,H)\).

---

## 3. Three independent fixed-level tangent directions

Write the transition variables as

\[
(x,y;X,Y)
\quad\text{for }E,
\]

and

\[
(z,w;Z,W)
\quad\text{for }F.
\]

The fixed-level equations are

\[
X^3-Y^3-x^3+y^3=-91,
\]

\[
Z^3-W^3-z^3+w^3=-91.
\]

At the fixture consider the following three tangent directions.

### \(T_1\): move \(x\), compensate \(X\)

\[
\dot x=1,
\qquad
\dot X=\frac{x^2}{X^2}=\frac{64}{25},
\]

all other coordinates fixed.

### \(T_2\): move \(z\), compensate \(Z\)

\[
\dot z=1,
\qquad
\dot Z=\frac{z^2}{Z^2}=\frac{49}{9},
\]

all other coordinates fixed.

### \(T_3\): move \(y\), compensate \(X\)

\[
\dot y=1,
\qquad
\dot X=-\frac{y^2}{X^2}=-\frac{36}{25},
\]

all other coordinates fixed.

For every \(T_i\), the derivatives of both fixed-level equations vanish exactly.

Thus all three directions lie in the genuine fixed-\((-91)\) pair tangent space.

---

## 4. Exact derivatives of \((C_1,s,H)\)

Exact rational differentiation gives

\[
T_1C_1=-\frac{273}{5},
\qquad
T_2C_1=-\frac{520}{9},
\qquad
T_3C_1=\frac{77}{5},
\tag{8}
\]

\[
T_1s=\frac{8437}{1050},
\qquad
T_2s=\frac{7192}{1323},
\qquad
T_3s=\frac{187}{1050},
\tag{9}
\]

and

\[
T_1H
=
-\frac{525071477010138758}
{199110154449375},
\tag{10}
\]

\[
T_2H
=
-\frac{1124608086569997617}
{7875204828781680},
\tag{11}
\]

\[
T_3H
=
\frac{3503472026592029}
{6807184767500}.
\tag{12}
\]

Therefore

\[
\boxed{
\det
\begin{pmatrix}
T_1C_1&T_2C_1&T_3C_1\\
T_1s&T_2s&T_3s\\
T_1H&T_2H&T_3H
\end{pmatrix}
=
\frac{
578870439544646830697
}{
1837547793382392
}
\ne0.
}
\tag{13}
\]

So the rational map

\[
(E,F)\longmapsto(C_1,s,H)
\]

has differential rank three at a genuine clean fixed-level point.

---

## 5. Algebraic consequence

Because the fixed-level physical pair variety is smooth at this point and the displayed observables are rational on the live chart,

\[
\boxed{
C_1,\ s,\ H_{\rm B09}
\text{ are algebraically independent on the corresponding component.}
}
\tag{14}
\]

Using (2)--(4), the same is true of

\[
H_{\rm B09}
\]

relative to the **entire complete projector tuple**

\[
(N_{\lambda_0},\ldots,N_{\lambda_J}).
\]

In particular there is no universal bounded-degree algebraic rule

\[
\boxed{
H_{\rm B09}
=
R(N_{\lambda_0},\ldots,N_{\lambda_J})
}
\tag{15}
\]

on the unrestricted fixed-level carrier.

Nor can one have a nonzero polynomial relation

\[
F(
N_{\lambda_0},\ldots,N_{\lambda_J},
H_{\rm B09}
)=0
\tag{16}
\]

which makes \(H_{\rm B09}\) finite over the complete-projector coordinates on this component.

---

## 6. Why the extra scale does not repair observable transfer

The earlier no-go only used the exact secant \(s\) and proved

\[
\operatorname{rank}d(s,H)=2.
\]

The newest complete-projector upper might have escaped that theorem because the tuple also remembers

\[
C_1=d_Ed_F(d_E-d_F).
\]

Equation (13) shows this hope fails.

The extra projector scale is a genuinely independent physical coordinate, but literal B09 still carries another independent degree of freedom.

Therefore the current strongest characteristic-zero upper

\[
\text{complete-projector full-valuation Haar}
\]

cannot be converted into the native B09 upper/lower by a deterministic algebraic recoding of one unrestricted physical pair.

---

## 7. Consequence for tensor covariance space

The pre-tensor secant-signing theorem now puts the complete/canonical projector phase on exactly the same covariance state

\[
(E,F)
\]

and with the same product atom as the native B09 tensor quotient.

This removes the old state-space mismatch.

But after that correction the two transition observables remain genuinely different:

\[
\boxed{
\text{projector side: }(C_1,s),
\qquad
\text{native side: }H_{\rm B09},
}
\]

with joint algebraic rank three.

Thus the remaining problem is not hidden normalization.

A valid intertwiner must introduce at least one **additional physical equation** that cuts this rank-three map.

Possible sources remain:

- hollow-\(C_4\)/grid completion;
- same-prime transverse relation;
- an outer-record resultant;
- a multi-record characteristic-zero determinant;
- or a source theorem which bypasses deterministic observable identification entirely.

---

## 8. Relation to the newest upper closure

The parallel branches now prove:

1. complete-projector full-valuation Haar at near-square-root strength;
2. canonical secant Haar on the same original weights;
3. type-correct pre-tensor covariance lift;
4. fully Hilbert-valued all-\(\delta\) \(n^{-1}\) contraction.

Equation (13) shows why these do not automatically combine with the literal native B09 lower.

Even the strongest complete projector tuple does not determine the native observable.

The unresolved arrow is therefore genuinely

\[
\boxed{
\text{same-source multi-record constraint}
\quad\text{or}\quad
\text{positive-to-centered Hilbert source},
}
\]

not another pairwise code refinement.

---

## 9. Verifier verdict

**PROVED**

\[
\boxed{
(N_{\lambda_0},\ldots,N_{\lambda_J})
\longleftrightarrow
(C_1,s)
}
\]

algebraically on the live pair branch.

**PROVED**

\[
\boxed{
\operatorname{rank}d(C_1,s,H_{\rm B09})=3
}
\]

at a genuine clean fixed-level fixture.

**FALSE SHORTCUT**

\[
\boxed{
\text{complete projector tuple}
\Longrightarrow
\text{literal B09 observable}.
}
\]

The missing relation is not restored by keeping the projector scale \(C_1\).

**LIVE P0**

Find one extra physical multi-record selector that cuts the rank-three map, or bypass deterministic observable matching and prove the original positive source enters the already-legal centered Hilbert block directly.

The unrestricted scalar eighth remains OPEN.
