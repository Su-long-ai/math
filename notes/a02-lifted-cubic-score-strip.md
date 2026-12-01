# A02 — lifted cubic score strip and the exact active-row reformulation

**Status: PROVED exact reduction.**

The live A01/A05 target is to rule out a superlinear number of active
first-prime score rows at one exact nonzero carry.  This note rewrites that
target as a two-dimensional additive problem on a single lifted physical
root set, while retaining both the genuine modulus \(p\) and the exact
integer quotient/carry.

This is precisely the information lost by pure finite-field trace theorems.

## 1. Canonical chord score strip

Fix one good genuine first prime \(p\), after the usual cleanup making
\(P(A)\bmod p\) injective.

For every ordered chord
\[
e=(x,y),\qquad x,y\in A,\quad x\ne y,
\]
write its exact nonzero cubic score uniquely as
\[
\boxed{
P(x)-P(y)=g_e+p k_e,
}
\tag{1}
\]
where
\[
1\le g_e\le p-1,\qquad k_e\in\mathbb Z.
\]
The zero-residue chord does not occur on the cleaned first-prime core.

Define the multiplicity
\[
m_p(g,k)
=
\#\{(x,y)\in A^2:
P(x)-P(y)=g+pk\}.
\tag{2}
\]

The standard nonzero binary cubic divisor bound gives
\[
\boxed{
m_p(g,k)\le D=M^{o(1)}.
}
\tag{3}
\]

For one row \(g\), put
\[
N_g=\sum_k m_p(g,k).
\tag{4}
\]

Thus the physical score rows are exactly the vertical columns of the
two-dimensional integer strip
\[
\mathcal S_p
=
\{(g,k):m_p(g,k)>0\}.
\tag{5}
\]

## 2. Exact carry is a vertical translation

Let
\[
t=pL\ne0.
\]
A01's exact row translation count is
\[
C_g(t)
=
\#\{(e_0,e_1)\in\mathcal R_g^2:
s(e_0)-s(e_1)=t\}.
\]

Using (1),
\[
(g+pk_0)-(g+pk_1)=pL
\iff
k_0-k_1=L.
\]
Therefore
\[
\boxed{
C_g(pL)
=
\sum_{k\in\mathbb Z}
m_p(g,k)m_p(g,k-L).
}
\tag{6}
\]

Consequently
\[
\boxed{
R_p(pL)
=
\#\{
g:
\exists k,\ 
(g,k),(g,k-L)\in\mathcal S_p
\}.
}
\tag{7}
\]

So the active-row theorem is exactly a **vertical repeated-difference
theorem** for the physical score strip.

The row-normalized positive mass is also exact:
\[
\boxed{
W_p(pL)
=
\frac1{n^2}
\sum_g
\frac{
\sum_k m_p(g,k)m_p(g,k-L)
}{
\sum_k m_p(g,k)
}.
}
\tag{8}
\]

No modular frequency has been averaged away.

## 3. Lift the roots themselves

For each physical root \(x\in A\), write
\[
\boxed{
P(x)=r_x+p q_x,
}
\tag{9}
\]
with the canonical residue
\[
0\le r_x<p,\qquad q_x\in\mathbb Z.
\]
Put
\[
Z_x=(r_x,q_x)\in\mathbb Z^2.
\tag{10}
\]

The first-prime score injectivity makes all \(r_x\) distinct on the cleaned
root core.  Thus
\[
\mathcal Z_p=\{Z_x:x\in A\}
\]
is the graph of a function over an \(n\)-element subset of the horizontal
interval \([0,p)\).

For a chord \(e=(x,y)\), let
\[
d_{xy}=r_x-r_y.
\]
Since the residues are distinct,
\[
d_{xy}\ne0.
\]

If \(d_{xy}>0\), then
\[
g_e=d_{xy},
\qquad
k_e=q_x-q_y.
\tag{11}
\]

If \(d_{xy}<0\), then
\[
g_e=d_{xy}+p,
\qquad
k_e=q_x-q_y-1.
\tag{12}
\]

Hence the score strip is exactly the difference set of \(\mathcal Z_p\)
folded into the fundamental horizontal strip \(1\le g\le p-1\).

Equivalently,
\[
\boxed{
(g_e,k_e)
=
Z_x-Z_y+\varepsilon_{xy}(p,-1),
}
\tag{13}
\]
where
\[
\varepsilon_{xy}
=
\begin{cases}
0,&r_x>r_y,\\
1,&r_x<r_y.
\end{cases}
\tag{14}
\]

This is the physical provenance absent from the abstract two-point row
extremizer.

## 4. Same row + exact carry gives only three lifted target vectors

Take two chords
\[
e_0=(x,y),\qquad e_1=(z,w)
\]
in the same first-prime row \(g\), with
\[
s(e_0)-s(e_1)=pL.
\]
Then
\[
(g,k_0)-(g,k_1)=(0,L).
\tag{15}
\]

Using (13),
\[
Z_x-Z_y-Z_z+Z_w
=
(\varepsilon_{zw}-\varepsilon_{xy})(p,-1)
+
(0,L).
\]
Thus
\[
\boxed{
Z_x-Z_y-Z_z+Z_w
=
(mp,L-m)
}
\tag{16}
\]
for
\[
\boxed{m\in\{-1,0,1\}.}
\tag{17}
\]

Conversely, if four cleaned roots satisfy (16), and the two folded chord
differences have the same nonzero horizontal coordinate \(g\), then they are
a same-row exact-carry witness.

Therefore every active row is represented by one of only three fixed lifted
target vectors
\[
v_m=(mp,L-m),
\qquad m=-1,0,1.
\tag{18}
\]

## 5. Distinct rows are distinct horizontal folded differences

For one witness define
\[
\delta_0=Z_x-Z_y,\qquad
\delta_1=Z_z-Z_w.
\]
After folding by (13), both give the same
\[
g\in\{1,\ldots,p-1\}.
\]

The row color \(g\) is uniquely determined by either physical chord.
Therefore choosing one witness for every active row yields
\[
R_p(pL)
\]
quadruples satisfying one of the three equations (16), with pairwise
distinct folded horizontal chord differences.

By pigeonhole, if
\[
R_p(pL)\ge R,
\]
then for one \(m\in\{-1,0,1\}\) there are at least
\[
R/3
\]
different folded horizontal differences \(g\) represented by physical
solutions of
\[
Z_x-Z_y-Z_z+Z_w=v_m.
\tag{19}
\]

## 6. The superlinear active-row theorem in lifted form

A05's counterexample reduction forces, for one exact cell,
\[
R_{p_0}(t_0)
\ge
n^{1+\delta/2-o(1)},
\qquad
t_0=p_0L_0.
\]

By Section 5, this would force one of the three target vectors
\[
v_m=(mp_0,L_0-m)
\]
to support
\[
\boxed{
n^{1+\delta/2-o(1)}
}
\tag{20}
\]
**distinct folded horizontal chord-difference classes** of the same
\(n\)-point lifted physical root graph
\[
\mathcal Z_{p_0}
=
\left\{
\left(
P(x)\bmod p_0,\,
\frac{P(x)-(P(x)\bmod p_0)}{p_0}
\right):
x\in A
\right\}.
\tag{21}
\]

A08 proves that the linear scale \(\asymp n\) is genuinely attainable at
critical height.  Hence the sharp live target becomes:

> **Lifted cubic carry theorem.**  
> At \(p\asymp M\asymp n^2\), one fixed target
> \(v_m\) cannot be represented by more than \(n^{1+o(1)}\) distinct
> folded horizontal chord-difference classes.

This is equivalent in strength to the desired linear active-row support but
keeps the exact arithmetic data visible.

## 7. Why this interface is new/useful

If one eliminates \(g,k\) from (1), one returns to the group-related
four-cube equation
\[
P(x)-P(y)-P(z)+P(w)=t,
\]
where generic Elekes--Szabó is exceptional.

If one reduces (1) modulo \(p\), the exact quotient \(k\) disappears and all
hard carries collapse to finite-field zero frequency.

The lifted graph \(\mathcal Z_p\) retains both pieces simultaneously:

* the finite-field score residue \(r_x\);
* the exact Archimedean quotient \(q_x\).

Thus (19)--(21) are the correct input for an arithmetic determinant method,
congruence-restricted incidence theorem, or a direct cubic carry argument.

They also distinguish the physical problem from A08's abstract common-gap
row model, which can choose its vertical strip columns independently and need
not arise as the folded difference set of one lifted \(n\)-point cubic graph.
