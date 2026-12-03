# C04 checkpoint 25 — fixed score rows remove the last rooted \(n\): single-character holonomy has absolute closing fibre

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED fixed-row single-character holonomy theorem. Scalar eighth remains OPEN pending row-block aggregation.

Checkpoint 24 proves that for two distinct source chords the physical
one-character quotient phase
\[
F_{c_1,c_2}(d)
=
\frac{\theta(c_2,d)}{\theta(c_1,d)},
\qquad
\theta=\lambda/\mu,
\]
has target fibres of size \(O(n)\) on an arbitrary physical chord set.

The actual B09 phase slices retain more structure: the source and target
chords lie in **fixed nonzero score rows**.

That extra row equation removes the remaining factor \(n\).

Let
\[
P_\kappa(X)=X^3+\kappa X
\]
over a retained prime
\[
p\equiv11\pmod{12}.
\]

Fix nonzero row values
\[
G,H\in\mathbf F_p^\times.
\]

Let
\[
c_1,c_2
\]
be two distinct clean source chords satisfying
\[
P_\kappa(x_i)-P_\kappa(y_i)=G.
\]

Then for every nonzero constant \(C\), the system
\[
\boxed{
\begin{aligned}
P_\kappa(z)-P_\kappa(w)&=H,\\
F_{c_1,c_2}(z,w)&=C
\end{aligned}}
\tag{1}
\]
has at most
\[
\boxed{24}
\]
geometric solutions \((z,w)\), before any physical-root restriction.

Consequently, for fixed source row \(G\), target row \(H\), distinct
\(c_1,c_2\), and one clean target chord \(d_1\), the physical
single-character holonomy equation
\[
H_\lambda=H_\mu
\]
has at most
\[
\boxed{24}
\]
choices for \(d_2\).

This is the exact local factor missing from checkpoint 24.

The proof has two parts:

1. the nonzero score-row cubic
   \[
   P_\kappa(z)-P_\kappa(w)=H
   \]
   is absolutely irreducible;
2. the quotient phase \(F_{c_1,c_2}\) is nonconstant on that cubic for
   every pair of distinct source chords in one nonzero source row.

The second part requires the retained prime progression
\[
p\equiv11\pmod{12},
\]
through
\[
p\equiv3\pmod4.
\]

---

## 1. The nonzero score-row cubic is absolutely irreducible

Put
\[
R_H(z,w)
=
P_\kappa(z)-P_\kappa(w)-H
=
z^3-w^3+\kappa(z-w)-H.
\tag{2}
\]

Suppose \(R_H\) were reducible over the algebraic closure.

Since it has degree three, it would have a linear factor.

At infinity its leading form is
\[
z^3-w^3,
\]
so any affine linear factor must have the form
\[
z=aw+b,
\qquad
a^3=1.
\]

Substitute into (2):
\[
P_\kappa(aw+b)-P_\kappa(w)-H.
\]

The coefficient of \(w^2\) is
\[
3a^2b.
\]
Since \(p>3\),
\[
b=0.
\]

But then the constant term is
\[
-H,
\]
which is nonzero.

Contradiction.

Therefore
\[
\boxed{
H\ne0
\Longrightarrow
R_H(z,w)\text{ is absolutely irreducible}.
}
\tag{3}
\]

---

## 2. The distinguished infinity branch

The projective closure of (2) contains
\[
[1:1:0].
\]

It is smooth there because the derivatives of the leading cubic are
\[
3z^2,\qquad -3w^2,
\]
which are nonzero at \([1:1:0]\).

Use the local parameter
\[
v=1/z
\]
and write
\[
\delta=z-w.
\]

The exact row equation is
\[
H
=
\delta\bigl(3z^2-3z\delta+\delta^2+\kappa\bigr).
\tag{4}
\]

Solving formally gives
\[
\boxed{
\delta
=
\frac H3v^2
-\frac{H\kappa}{9}v^4
+\frac{H^2}{9}v^5
+\frac{H\kappa^2}{27}v^6
+O(v^7).
}
\tag{5}
\]

This is the unique local branch through \([1:1:0]\).

---

## 3. Quotient-phase expansion on a fixed target row

For one source chord
\[
c=(x,y)
\]
put
\[
S=x+y,\qquad
j=x-y,
\]
and
\[
q=x^2+xy+y^2+\kappa.
\]

Its source row is
\[
G=jq.
\tag{6}
\]

On the clean chart \(G\ne0\), so \(j,q\ne0\).

Using the exact first and second B09 phase formulas from checkpoint 24 and
the branch (5), one obtains
\[
\boxed{
\theta_c(z,w)
=
-\frac{3}{2G}v^{-3}
\left(
1-\frac S2v+B_c v^2+C_c v^3+D_c v^4+O(v^5)
\right).
}
\tag{7}
\]

The coefficients needed below are
\[
\boxed{
B_c
=
-\frac{H}{6j}
+\frac{5\kappa}{6}
+\frac{3S^2}{8}
-\frac{j^2}{8}.
}
\tag{8}
\]

The full \(C_c\) is
\[
\boxed{
C_c
=
-\frac{
-8HS+16\kappa Sj+12\kappa j^2
+9S^3j+9S^2j^2+6Sj^3+3j^4
}{24j}.
}
\tag{9}
\]

For the final exceptional specialization \(S=0\), the difference of the
\(D_c\)-coefficients is recorded explicitly in §6 below.

No denominator in (7)--(9) vanishes on the retained nonzero-row chart.

---

## 4. Constant quotient first forces equal source pair-sums

Take two distinct source chords
\[
c_i=(x_i,y_i)
\]
in the same row \(G\).

Write
\[
S_i=x_i+y_i,\qquad
j_i=x_i-y_i.
\]

Suppose
\[
F_{c_1,c_2}
=
\frac{\theta_{c_2}}{\theta_{c_1}}
\]
were constant on the irreducible target row curve \(R_H=0\).

Because both source rows equal \(G\), the leading coefficient in (7) is
already the same.

The coefficient of \(v\) in the quotient therefore gives
\[
\boxed{
S_1=S_2=:S.
}
\tag{10}
\]

---

## 5. The \(v^2\) coefficient leaves only \(H=-3G\)

With the common \(S\), equality of the \(v^2\)-coefficients gives
\[
B_{c_2}-B_{c_1}=0.
\]

From (8),
\[
0
=
(j_2-j_1)
\left(
\frac{H}{6j_1j_2}
-\frac{j_1+j_2}{8}
\right).
\tag{11}
\]

The chords are distinct and have the same sum, so
\[
j_1\ne j_2.
\]

Hence
\[
\boxed{
H
=
\frac34j_1j_2(j_1+j_2).
}
\tag{12}
\]

Now use the common source-row equation.  In \((S,j)\) coordinates,
\[
4G
=
j\bigl(j^2+3S^2+4\kappa\bigr).
\tag{13}
\]

Since \(j_1,j_2\) are distinct roots with the same \(G,S\),
subtracting (13) gives
\[
j_1^2+j_1j_2+j_2^2+3S^2+4\kappa=0.
\tag{14}
\]

Vieta, or direct substitution into (13), gives
\[
\boxed{
j_1j_2(j_1+j_2)=-4G.
}
\tag{15}
\]

Therefore the only possible target-row resonance is
\[
\boxed{
H=-3G.
}
\tag{16}
\]

In particular
\[
j_1+j_2\ne0,
\tag{17}
\]
because \(G\ne0\).

---

## 6. The \(v^3\) and \(v^4\) coefficients eliminate the resonance

Substitute the common-row relation (14) and the only possible target row
(16) into the difference of (9).

A direct simplification gives
\[
\boxed{
C_{c_2}-C_{c_1}
=
\frac12
S\,(j_1-j_2)(j_1+j_2).
}
\tag{18}
\]

Since
\[
j_1\ne j_2,\qquad
j_1+j_2\ne0,
\]
constant quotient would force
\[
\boxed{S=0.}
\tag{19}
\]

It remains only this final subcase.

Expanding (7) one order further and substituting
\[
S=0,\qquad H=-3G,
\]
together with the common-row relation, gives
\[
\boxed{
D_{c_2}-D_{c_1}
=
-\frac{
(j_1-j_2)(j_1+j_2)(j_1^2+j_2^2)
}{48}.
}
\tag{20}
\]

The first two factors are nonzero.

The retained prime progression satisfies
\[
p\equiv11\pmod{12}
\quad\Longrightarrow\quad
p\equiv3\pmod4.
\]

Thus \(-1\) is not a square in \(\mathbf F_p\).  Since \(j_1,j_2\ne0\),
\[
j_1^2+j_2^2=0
\]
would imply
\[
(j_1/j_2)^2=-1,
\]
impossible.

Therefore (20) is nonzero.

This contradiction proves
\[
\boxed{
c_1\ne c_2,\quad
\operatorname{row}(c_1)=\operatorname{row}(c_2)=G\ne0
\Longrightarrow
F_{c_1,c_2}
\text{ is nonconstant on every }R_H,\ H\ne0.
}
\tag{21}
\]

---

## 7. Bézout gives the absolute closing fibre

Checkpoint 24 shows that the equation
\[
F_{c_1,c_2}(z,w)=C
\]
becomes, after clearing the clean denominators, a polynomial equation
\[
L_C(z,w)=0
\]
of total degree at most \(8\).

By (21), the irreducible cubic \(R_H\) is not a component of \(L_C\).

Bézout therefore gives
\[
\boxed{
\#\{R_H=L_C=0\}
\le
3\cdot8
=
24
}
\tag{22}
\]
over the algebraic closure, counting multiplicity.

Removing poles, zero phases, shared endpoints, bad axes, or nonphysical
roots only decreases the count.

This proves (1).

---

## 8. Fixed-row single-character rectangle count

Let
\[
\mathcal C_G
=
\{(x,y)\in A^2:P_\kappa(x)-P_\kappa(y)=G\},
\]
and similarly \(\mathcal C_H\).

For each fixed \(y\in A\), the equation
\[
P_\kappa(x)=P_\kappa(y)+G
\]
has at most three solutions.  Hence
\[
\boxed{
|\mathcal C_G|,\ |\mathcal C_H|\le3n.
}
\tag{23}
\]

For distinct source chords
\[
c_1,c_2\in\mathcal C_G,
\]
choose
\[
d_1\in\mathcal C_H.
\]
Equation (22) leaves at most \(24\) choices for \(d_2\).

Thus the off-diagonal one-character holonomy rectangles in one ordered
row pair satisfy
\[
\boxed{
\#\mathcal R_{G,H}^{\rm off}
\ll
|\mathcal C_G|^2|\mathcal C_H|
\ll n^3.
}
\tag{24}
\]

The source diagonal contributes
\[
|\mathcal C_G||\mathcal C_H|^2
\ll n^3.
\]

Therefore
\[
\boxed{
\#\mathcal R_{G,H}
\ll n^3
}
\tag{25}
\]
for every fixed nonzero ordered row pair \((G,H)\).

This is one full power better than the unrestricted-chord
single-character count in checkpoint 24.

---

## 9. Meaning for the live B09/A01 interface

The actual crossed B09 transition keeps the original source/target score
rows as deterministic physical labels.  Checkpoint 25 therefore supplies
the missing local trace gain **before row aggregation**.

What is not yet proved is that the full eight-root covariance can sum the
row-block estimates (25) without reintroducing the lost factor through
block replication.

That remaining step must preserve the original factors
\[
\frac1{N_gN_h}.
\]

This is exactly the same operator-ordering issue identified by B09
checkpoint 12, now with a stronger local input:

> on each fixed nonzero original row pair, the physical **one-character**
> B09 phase already has absolute rooted holonomy closing multiplicity.

The next task is therefore no longer phase geometry.  It is a weighted
row-block \(TT^\ast\)/Schur aggregation using the genuine
\(1/(N_gN_h)\), with no replacement by crossed-row populations.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
