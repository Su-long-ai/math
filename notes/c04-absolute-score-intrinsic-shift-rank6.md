# C04 checkpoint 90 — one absolute center score closes the fixed-target source dimension generically

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED universal generic rank-six theorem for the CP89 fixed-target pair map. Scalar eighth remains OPEN only at controlling the absolute score / intrinsic popular-shift distribution and the bounded-degree rank-drop locus.

Checkpoint 89 fixes literal outer correspondence edges
\[
(s_0,s_1),\qquad (u_0,u_1)
\]
on a polynomial family of moving partner center-pairs
\[
f=(r,r').
\]

Consequently the popular shift is now intrinsic:
\[
a_f
=
\ell_{e_0}(s_0)\ell_f(s_1)^{-1},
\]
and the full word product at the fixed target pair is constant:
\[
\ell_f(s_1)\rho_f(u_1)=g_*.
\]

C08's dimension audit shows that fixing
\[
T(f),\qquad
\ell_f(s_1),\qquad
\rho_f(u_1)
\]
can still leave a one-dimensional characteristic-zero source fibre.

This checkpoint proves that **one literal absolute center pair score removes that last generic dimension**.

For every fixed rational depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
and for generic fixed physical target chords \(d_1,d_2\), the six-coordinate map
\[
\boxed{
(r,r')
\longmapsto
\Big(
S(r),\,
S(r'),\,
Z_L,\,
Q_L,\,
Z_R,\,
Q_R
\Big)
}
\tag{1}
\]
has generic rank six on the six-dimensional two-center source.

Here:

- \(S(r)\) is the literal exact upper pair score of the center record;
- \(Z_L,Q_L\) are the genuine additive/multiplicative one-port relative labels between \(r,r'\) at the fixed left target;
- \(Z_R,Q_R\) are the analogous labels at the fixed right target.

Since
\[
T=S(r')-S(r),
\]
(1) is equivalent by an invertible output change to
\[
\boxed{
\big(
S(r),T,Z_L,Q_L,Z_R,Q_R
\big).
}
\tag{2}
\]

Therefore, off one bounded-degree critical locus and the standard denominator/zero-phase charts,
\[
\boxed{
S(r),\ T,\ \ell_f(s_1),\ \rho_f(u_1)
\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center-pair residue states}.
}
\tag{3}
\]

On the CP89 branch, fixing \(a_f\) and \(g_*\) fixes the two individual one-port labels. Hence
\[
\boxed{
S(r),\ T_*,\ a_f,\ g_*
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical partner center-pairs}
}
\tag{4}
\]
off the critical locus.

This is the first source-recovery theorem in the absolute-shift chain which is neither dimensionally false nor dependent on moving outer targets.

---

## 1. Local center coordinates

Fix two target chords
\[
d_1=(A,V),
\qquad
d_2=(B,W).
\]

Use the same local center coordinates as main's rank-three theorem:
\[
c_1(r)=(X,X-j_1),
\qquad
c_2(r)=(X,X-j_2).
\]

On the fixed exact nonzero four-root level, the fourth center root is recovered with bounded algebraic multiplicity.

Define
\[
\boxed{
S(r)
=
P_\kappa(X-j_1)+P_\kappa(X-j_2).
}
\tag{5}
\]

For the second center \(r'\), use independent coordinates
\[
(Y,k_1,k_2)
\]
and the analogous score
\[
S(r').
\]

Thus the local two-center source has six coordinates
\[
(X,j_1,j_2,Y,k_1,k_2).
\]

---

## 2. Genuine one-port labels

For one source chord
\[
c=(x,y)
\]
and target chord
\[
d=(z,w),
\]
write
\[
j=x-y,\qquad q=z-w,
\]
\[
G(c)=P_\kappa(x)-P_\kappa(y).
\]

Use the literal graph-voltage edge label
\[
\zeta(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{q}{j-q}.
\tag{6}
\]

Write
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa.
\]

The physical B09 quotient is
\[
\theta(c,d)
=
\lambda(c,d)/\mu(c,d),
\tag{7}
\]
with
\[
\lambda(c,d)
=
\frac{Q_\kappa(z,w)}{Q_\kappa(x,y)}
-\frac qj,
\tag{8}
\]
\[
\mu(c,d)
=
\frac{Q_\kappa(w,y)}{Q_\kappa(z,x)}
-\frac{w-y}{z-x}.
\tag{9}
\]

Now define
\[
Z_L
=
\zeta(c_1(r),d_1)
-
\zeta(c_1(r'),d_1),
\tag{10}
\]
\[
Q_L
=
\frac{\theta(c_1(r'),d_1)}
{\theta(c_1(r),d_1)},
\tag{11}
\]
and
\[
Z_R
=
\zeta(c_2(r),d_2)
-
\zeta(c_2(r'),d_2),
\tag{12}
\]
\[
Q_R
=
\frac{\theta(c_2(r'),d_2)}
{\theta(c_2(r),d_2)}.
\tag{13}
\]

Changing any fixed orientation reverses one additive sign or inverts/multiplies one multiplicative coordinate by a fixed unit. Such changes are algebraic automorphisms of the output and do not change generic rank.

---

## 3. Rank-six Jacobian

Let
\[
\mathfrak J_6
=
\det
\frac{
\partial(
S(r),S(r'),Z_L,Q_L,Z_R,Q_R
)
}{
\partial(
X,j_1,j_2,Y,k_1,k_2
)
}.
\tag{14}
\]

On the live chart
\[
Q_LQ_R\ne0,
\]
multiply the \(Q_L,Q_R\) rows by
\[
Q_L^{-1},Q_R^{-1}.
\]

This replaces their differentials by
\[
d\log Q_L,
\qquad
d\log Q_R
\]
and multiplies the determinant only by a nonzero scalar factor.

So nonvanishing may be checked using the simpler logarithmic rows
\[
d\log\theta(r')-d\log\theta(r).
\]

---

## 4. Two exact specializations certify nonvanishing for every rational \(\kappa\)

Fix
\[
\boxed{
d_1=(11,7),
\qquad
d_2=(13,9).
}
\tag{15}
\]

### Specialization A

Take
\[
(X,j_1,j_2)=(5,2,3),
\qquad
(Y,k_1,k_2)=(4,1,2).
\tag{16}
\]

After exact cancellation,
\[
\mathfrak J_{6,A}
=
\frac{N_A(\kappa)}{D_A(\kappa)},
\]
where
\[
\deg N_A=18
\]
and
\[
\begin{aligned}
D_A(\kappa)
={}&
567
(\kappa-989)(\kappa-945)(\kappa-366)(\kappa-311)\\
&\cdot(\kappa-165)(\kappa-149)(\kappa-57)(\kappa-33)\\
&\cdot(\kappa+28)(\kappa+37)(\kappa+39)(\kappa+49)\\
&\cdot(\kappa+181)(\kappa+201)(\kappa+237)(\kappa+259).
\end{aligned}
\tag{17}
\]

### Specialization B

Take the algebraic certificate point
\[
(X,j_1,j_2)=(8,3,5),
\qquad
(Y,k_1,k_2)=(2,1,3).
\tag{18}
\]

Then
\[
\mathfrak J_{6,B}
=
\frac{N_B(\kappa)}{D_B(\kappa)},
\]
with
\[
\deg N_B=17
\]
and
\[
\begin{aligned}
D_B(\kappa)
={}&
1485
(\kappa-1187)(\kappa-1089)(\kappa-225)(\kappa-219)\\
&\cdot(\kappa-123)(\kappa-73)(\kappa+7)(\kappa+97)\\
&\cdot(\kappa+129)(\kappa+147)(\kappa+199)(\kappa+273)\\
&\cdot(\kappa+337)(\kappa+1437)(\kappa+1447).
\end{aligned}
\tag{19}
\]

The second point is used only as an algebraic nonvanishing certificate; it is not asserted to be a positive physical center.

The exact symbolic regression proves
\[
\boxed{
\gcd(N_A,N_B)=1,
}
\tag{20}
\]
\[
\boxed{
\gcd(N_A,D_B)=
\gcd(N_B,D_A)=1,
}
\tag{21}
\]
and
\[
\boxed{
\gcd(D_A,D_B)=1
}
\tag{22}
\]
in \(\mathbf Q[\kappa]\).

Therefore, for every rational
\[
\kappa_0,
\]
at least one specialization is defined and has nonzero determinant.

Hence
\[
\boxed{
\mathfrak J_{6,\kappa_0}
\not\equiv0
}
\tag{23}
\]
as a rational function of the six center variables for every fixed rational depressed cubic.

As usual, finite-field reduction excludes only the finite set of primes dividing the fixed denominator/resultant certificates and the standard chart constants.

---

## 5. Generic finite fibre

Fix
\[
\kappa,
d_1,d_2.
\]

On the Zariski-open set
\[
\mathfrak J_6\ne0
\]
and the live denominator/nonzero-phase charts, the six equations from (1) cut the six local center variables with zero-dimensional generic fibre.

After clearing denominators, all equations have bounded degree depending only on the fixed cubic.

Thus Bézout gives
\[
\boxed{
\#\{
(r,r'):
(S,S',Z_L,Q_L,Z_R,Q_R)
=\text{prescribed}
\}
=
O_P(1)
}
\tag{24}
\]
at the residue level on each generic branch.

The two omitted fourth center roots are recovered from the fixed exact level by cubic equations, contributing only another absolute factor. Restoring physical exact lifts and fixed strip provenance costs the usual \(M^{o(1)}\).

---

## 6. Direct interface with checkpoint 89

On CP89's extracted family all four outer records
\[
s_0,s_1,u_0,u_1
\]
and the anchor center \(e_0\) are fixed.

If
\[
a_f=a
\]
is fixed, then
\[
\ell_f(s_1)
=
a^{-1}\ell_{e_0}(s_0),
\tag{25}
\]
\[
\rho_f(u_1)
=
a\,\rho_{e_0}(u_0).
\tag{26}
\]

Thus both individual fixed-target labels are prescribed.

If also
\[
S(r)=S_0
\]
and
\[
T(f)=T_*,
\]
then
\[
S(r')=S_0+T_*.
\]

Equation (24) applies.

Therefore the narrow terminal branch has a precise inverse:
\[
\boxed{
(S_0,a)
\text{ has }M^{o(1)}
\text{ partner multiplicity}
}
\tag{27}
\]
for fixed \(T_*,g_*\), away from the explicit rank-drop/standard exceptional loci.

This is the correct meaning of “one exact scalar + the two components of \(a_f\) recover the missing base state.”

---

## 7. What remains

Checkpoint 90 does **not** say that either
\[
S(r)
\]
or
\[
a_f
\]
is fixed on the no-saving star.

It proves that they cannot both concentrate heavily on one cell unless the family lies on the rank-drop/exceptional carrier.

So the remaining global problem is now a two-variable collision/dispersion problem for
\[
\boxed{
\bigl(S(r),a_f\bigr).
}
\tag{28}
\]

Useful successors are:

1. prove a weighted one-cell cap / collision bound for (28);
2. if \(S(r)\) is broad, feed exact-score dispersion into the already-integrated integer-score energy ledger;
3. if \(a_f\) is broad, exploit the genuine group-shift energy before the final partner Cauchy;
4. classify heavy occupancy of
   \[
   \mathfrak J_6=0
   \]
   as a bounded-degree characteristic-zero carrier.

No new projector is introduced: \(S(r)\) is a literal exact physical pair score and \(a_f\) is the already-existing popular correspondence shift.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
