# C01 checkpoint — fixed output score row collapses the hidden gamma-zero pair-score copy

**Status: PROVED absolute row-anchored shared-frequency fibre.**  
The scalar eighth remains OPEN through aggregation over many output rows.

Checkpoint 29 identifies the pre-Mellin hidden copy:
for one fixed source conditional state \(e\) and one true Mellin scaling
\(\lambda\), gamma zero forgets the alternate pair score
\[
C=T(V_1)=T(U_1),
\]
and the potential fibre alone can contain \(O(n)\) output states.

This note proves that there is **no additional polynomial multiplicity
inside one genuine output score row**.

More precisely, on the live first-prime endpoint-disjoint cell:

\[
\boxed{
(e,\lambda,\rho)\quad\Longrightarrow\quad
e'
\text{ has }M^{o(1)}\text{ physical possibilities},
}
\]
where
\[
\rho
=
P(u)-P(v)
=
P(u')-P(v')
\pmod p
\]
is the output original A01 score-row residue.

At the residue level the fibre is at most \(192\).

Thus the forgotten pair-score coordinate \(C\) can be replaced, at
subpower incidence cost, by the genuine output row label \(\rho\).
The remaining hidden copy is a **row-copy problem**, not a second
within-row pair-score problem.

## 1. Shared-frequency setup

Fix a source conditional state
\[
e=((x,y),(x',y'))
\]
and a true Mellin scaling \(\lambda\).

Use the corrected alternate pairs
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u).
\]

The shared-frequency equations prescribe the two output pair potentials:
\[
\Phi(V_1)=A_1,
\qquad
\Phi(U_1)=A_2,
\tag{1}
\]
where
\[
A_1=\lambda^{-1}\Phi(U_0),
\qquad
A_2=\lambda\Phi(V_0).
\]

After depressing the cubic
\[
P_\kappa(z)=z^3+\kappa z,
\]
the pair potential is a nonzero scalar multiple of
\[
Q(a,b)=a^2+b^2.
\]
Divide out that harmless scalar and write
\[
A:=Q(U_1)=u'^2+v^2,
\qquad
B:=Q(V_1)=v'^2+u^2.
\tag{2}
\]

Fix also the output original score row
\[
\boxed{
\rho
=
P_\kappa(u)-P_\kappa(v)
=
P_\kappa(u')-P_\kappa(v')
\ne0.
}
\tag{3}
\]

The zero row is outside the live endpoint-disjoint root core:
score injectivity modulo \(p\) forces the two chord endpoints to coincide,
hence it belongs to the already-paid repeated-root/root-collision sector.

Because the two chord differences in (3) are equal,
\[
P(u')+P(v)=P(v')+P(u),
\]
so the alternate pair-score equality
\[
T(U_1)=T(V_1)
\]
is automatic.  Thus equations (2)--(3) are exactly the output-state
constraints needed here.

## 2. Gap/midpoint coordinates

Put
\[
d=u-v,\qquad m=u+v,
\]
\[
e=u'-v',\qquad n=u'+v'.
\tag{4}
\]

Since \(\rho\ne0\),
\[
d,e\ne0.
\]

The cubic difference identity gives
\[
\boxed{
4\rho
=
d(3m^2+d^2+4\kappa),
}
\tag{5}
\]
\[
\boxed{
4\rho
=
e(3n^2+e^2+4\kappa).
}
\tag{6}
\]

The two cross-potential equations (2) are equivalent to
\[
\boxed{
m^2+d^2+n^2+e^2=2S,
\qquad
en-dm=\Delta,
}
\tag{7}
\]
where
\[
S=A+B,
\qquad
\Delta=A-B.
\tag{8}
\]

Thus the problem is a four-variable algebraic system
(5)--(7).

## 3. First symmetric equation in the two gaps

Define
\[
a=d+e,
\qquad
b=de.
\tag{9}
\]

From (5)--(6),
\[
m^2
=
\frac{4\rho/d-d^2-4\kappa}{3},
\qquad
n^2
=
\frac{4\rho/e-e^2-4\kappa}{3}.
\tag{10}
\]

Insert (10) into the first equation of (7).  After multiplication by
\(de\),
\[
\boxed{
E_1(a,b)
=
b(a^2-2b-4\kappa-3S)+2\rho a
=0.
}
\tag{11}
\]

For fixed \(a\), this is a genuine quadratic in \(b\), with leading
coefficient \(-2\).

## 4. Second symmetric equation from the cross-potential difference

Put
\[
x_d=dm=u^2-v^2,
\qquad
x_e=en=u'^2-v'^2.
\]
Then
\[
x_e-x_d=\Delta.
\tag{12}
\]

By (5),
\[
x_d^2
=
F(d)
:=
\frac{4\rho d-d^4-4\kappa d^2}{3},
\tag{13}
\]
and similarly for \(e\).

A direct symmetric calculation gives
\[
F(e)-F(d)
=
\frac{e-d}{3}R,
\tag{14}
\]
where
\[
\boxed{
R
=
4\rho-a^3+2ab-4\kappa a.
}
\tag{15}
\]

Also
\[
\boxed{
F_\Sigma:=F(d)+F(e)
=
\frac{
4\rho a-a^4+4a^2b-2b^2-4\kappa a^2+8\kappa b
}{3}.
}
\tag{16}
\]

From
\[
x_e-x_d=\Delta
\]
we have the identity
\[
(F(e)-F(d))^2
=
\Delta^2\bigl(2F_\Sigma-\Delta^2\bigr).
\]
Since
\[
(e-d)^2=a^2-4b,
\]
this becomes
\[
\boxed{
E_2(a,b)
=
(a^2-4b)R^2
+9\Delta^4
-18\Delta^2F_\Sigma
=0.
}
\tag{17}
\]

Every physical output state therefore maps to a common zero of
\[
E_1=E_2=0.
\]

Equation (17) is only used as a necessary condition, so any solutions
introduced by squaring can only enlarge the count.

## 5. The resultant in \(b\) is never identically zero when \(\rho\ne0\)

Let
\[
\mathcal R(a)
=
\operatorname{Res}_b(E_1,E_2).
\tag{18}
\]

A direct symbolic elimination gives
\[
\deg_a\mathcal R\le12.
\]

It is unnecessary to print the full resultant.  Three coefficients certify
that it is never the zero polynomial.

They are
\[
[a^{12}]\mathcal R
=
8\left(
3\Delta^2+9S^2+48S\kappa+64\kappa^2
\right),
\tag{19}
\]
\[
[a^{11}]\mathcal R
=
-128\rho(3S+8\kappa),
\tag{20}
\]
and
\[
\begin{aligned}
[a^{10}]\mathcal R
=
-16\bigl(
&9\Delta^2S
+27S^3
+144S^2\kappa
+192S\kappa^2\\
&-32\rho^2
\bigr).
\end{aligned}
\tag{21}
\]

Because \(p>3\) and \(\rho\ne0\):

- if
  \[
  3S+8\kappa\ne0,
  \]
  then (20) is nonzero;

- if
  \[
  3S+8\kappa=0,
  \]
  then \(S=-8\kappa/3\), and (19) becomes
  \[
  24\Delta^2;
  \]

- if additionally
  \[
  \Delta=0,
  \]
  then (21) becomes
  \[
  \boxed{512\rho^2\ne0.}
  \]

Hence
\[
\boxed{
\mathcal R(a)\not\equiv0
}
\tag{22}
\]
for every live nonzero output row, uniformly in the two prescribed pair
potentials.

Therefore
\[
\boxed{\#\{a\}\le12.}
\tag{23}
\]

## 6. Absolute residue fibre

For each \(a\), equation (11) leaves at most two values of \(b\).

For each pair \((a,b)\), the ordered gaps \(d,e\) are roots of
\[
z^2-az+b=0,
\]
so there are at most two ordered choices.

For each nonzero gap pair \(d,e\), equations (10) leave at most
\[
2\times2=4
\]
choices of the midpoint pair \((m,n)\).  The unsquared equation
\[
en-dm=\Delta
\]
only deletes candidates.

Thus the total residue fibre is at most
\[
\boxed{
12\cdot2\cdot2\cdot4=192.
}
\tag{24}
\]

The inverse linear formulas
\[
u=(m+d)/2,\qquad v=(m-d)/2,
\]
\[
u'=(n+e)/2,\qquad v'=(n-e)/2
\]
recover the output state uniquely.

On the current critical first-prime cell, one residue root has only
\(M^{o(1)}\) physical lifts.  Therefore
\[
\boxed{
\#\{e':e,\lambda,\rho\text{ fixed}\}
\le M^{o(1)}.
}
\tag{25}
\]

## 7. The hidden pair-score copy is equivalent to output-row copy

Checkpoint 29 showed that at fixed \((e,\lambda)\), forgetting
\[
C=T(U_1)=T(V_1)
\]
can create \(n^{1+o(1)}\) outputs.

The present theorem says that after the genuine output row \(\rho\) is
fixed, the whole \(C\)-fibre collapses to \(M^{o(1)}\).

Conversely every physical output state determines both
\[
\rho
\quad\text{and}\quad
C.
\]

Hence on the live branch the incidence graph
\[
\boxed{
(e,\lambda,C,\text{completion})
\longleftrightarrow
(e,\lambda,\rho,\text{completion})
}
\tag{26}
\]
has subpower degree on both sides.

So the missing \(n\)-copy in gamma zero is not an independent
pair-score multiplicity.  It is, up to \(M^{o(1)}\), exactly the freedom
to choose a different original output score row.

This is the correct place to restore the original \(1/N_\rho\)
normalization.

## 8. What this does not yet prove

There may still be polynomially many compatible output rows \(\rho\) for
one source state and Mellin scaling.  Summing the row-normalized pieces by
absolute values can lose the same power as the original cross-row
covariance.

Thus (25) is **not** a global gamma-zero closure.

What it does prove is that no additional factor is hidden inside one row.
Any successful endpoint-replication theorem may now work directly on the
original score-row Hilbert decomposition, without also tracking a free
pair-score coordinate \(C\).

The live successor is therefore sharper:

> control the source-to-output **row-copy operator** before scalarizing the
> \(1/N_\rho\) projection, using the already-proved A01 row projection and
> a genuinely non-coboundary comparison label.

No global STATUS or HANDOFF edit is made.
