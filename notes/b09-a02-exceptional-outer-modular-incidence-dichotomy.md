# B09/A02 exceptional-outer modular incidence — \(K^{3/2+o(1)}\) unless a rich shared curve appears

**Status: PROVED finite-field incidence dichotomy for the identically-critical fixed-outer branch. Scalar eighth remains OPEN on the rich shared-component alternative and the non-identically-critical center-surface branch.**

This checkpoint starts from the fixed-outer specialization split.

After clearing the universal center Jacobian numerator, choose one nonzero
center-variable coefficient
\[
F(A,V;B,W)
\]
of bounded degree \(D=O_P(1)\).  For every sufficiently large good prime
\(q\), its reduction is nonzero.

If a fixed target-chord pair
\[
d_1=(A,V),\qquad d_2=(B,W)
\]
makes the whole center Jacobian numerator vanish identically as a polynomial
in the center variables, then necessarily
\[
\boxed{F(d_1,d_2)=0\pmod q.}
\tag{1}
\]

The synchronized root-private \(K\)-book supplies only \(O(K)\) possible
literal target chords on each port after the finite physical role
refinement.  Thus the identically-critical outer pairs are incidences of two
\(K\)-point chord sets with the bounded-degree four-variable relation (1).

The result below is purely finite-field.  It does **not** exactify a modular
curve.

## 1. Abstract incidence set-up

Let
\[
L,R\subset \mathbf F_q^2,
\qquad
|L|,|R|\le K,
\]
and let
\[
F(\ell_1,\ell_2;r_1,r_2)\in\mathbf F_q[\ell_1,\ell_2,r_1,r_2]
\]
be a fixed nonzero polynomial of degree at most \(D\).

For \(\ell\in L\), define the specialized right polynomial
\[
F_\ell(r):=F(\ell;r)
\]
and the right curve
\[
C_\ell=\{r:F_\ell(r)=0\}.
\]

Let
\[
I_F(L,R)
=
\#\{(\ell,r)\in L\times R:F(\ell,r)=0\}.
\tag{2}
\]

Call \(\ell\) **vertical-exceptional** if
\[
F_\ell\equiv0
\]
as a polynomial in \(r\).

Because \(F\ne0\), at least one coefficient of \(F\), viewed as a polynomial
in \(r\), is a nonzero bounded-degree polynomial in \(\ell\).  Hence all
vertical-exceptional \(\ell\)'s lie on one fixed nonzero bounded-degree
plane curve in the left chord plane.

## 2. Factor the nonzero specialized curves

For every non-vertical-exceptional \(\ell\), factor the reduced plane curve
\(C_\ell\) over \(\overline{\mathbf F}_q\) into irreducible components.

There are at most \(D\) components per \(\ell\), each of degree at most
\(D\).

Let \(\Gamma\) range over the distinct irreducible components which occur.
Define
\[
t_\Gamma
=
\#\{\ell\in L:\Gamma\subset C_\ell\},
\tag{3}
\]
and
\[
m_\Gamma
=
\#(R\cap \Gamma).
\tag{4}
\]

Counting an incidence once for every component containing it only enlarges
the count, so
\[
I_F(L,R)
\le
K|L_{\rm vert}|
+
\sum_\Gamma t_\Gamma m_\Gamma.
\tag{5}
\]

Also
\[
\boxed{
\sum_\Gamma t_\Gamma\le DK.
}
\tag{6}
\]

## 3. Distinct bounded-degree components have \(O_D(K^{3/2})\) incidences

Let \(\mathcal G\) be any set of distinct irreducible plane curves of degree
at most \(D\).

Two distinct members of \(\mathcal G\) have at most \(D^2\) common geometric
points by Bézout.  Therefore the bipartite incidence graph between
\(\mathcal G\) and \(R\) contains no
\[
K_{2,D^2+1}
\]
with the two vertices on the curve side.

The elementary Kővári--Sós--Turán double-counting argument gives
\[
\boxed{
\sum_{\Gamma\in\mathcal G}m_\Gamma
\ll_D
K^{3/2}+K
}
\tag{7}
\]
when
\[
|\mathcal G|,|R|=O_D(K).
\]

For completeness, if \(d_r\) is the number of curves through \(r\), then
\[
\sum_{r\in R}\binom{d_r}{2}
\le
D^2\binom{|\mathcal G|}{2}.
\]
Cauchy on \(\sum_r d_r\) yields (7).

No Euclidean crossing theorem and no characteristic-zero lift is used.

## 4. Popular-component dichotomy

Fix thresholds
\[
T\ge1,\qquad M\ge1.
\]

Assume there is **no** irreducible component \(\Gamma\) with both
\[
t_\Gamma>T
\qquad\text{and}\qquad
m_\Gamma>M.
\tag{8}
\]

Split the component sum in (5) at \(t_\Gamma=T\).

For the low-multiplicity components,
\[
\sum_{t_\Gamma\le T}t_\Gamma m_\Gamma
\le
T\sum_\Gamma m_\Gamma
\ll_D
T K^{3/2}.
\tag{9}
\]

For the high-multiplicity components, the failure of (8) gives
\(m_\Gamma\le M\), so by (6)
\[
\sum_{t_\Gamma>T}t_\Gamma m_\Gamma
\le
M\sum_\Gamma t_\Gamma
\le
DMK.
\tag{10}
\]

Hence
\[
\boxed{
I_F(L,R)
\ll_D
K|L_{\rm vert}|
+
T K^{3/2}
+
M K.
}
\tag{11}
\]

## 5. The synchronized-book scale

Choose a fixed small
\[
0<\varepsilon<\frac12
\]
and set
\[
T=K^\varepsilon,
\qquad
M=K^{1/2+\varepsilon}.
\tag{12}
\]

If
\[
|L_{\rm vert}|\le K^{1/2+\varepsilon}
\tag{13}
\]
and no popular component satisfies
\[
t_\Gamma>K^\varepsilon,
\qquad
m_\Gamma>K^{1/2+\varepsilon},
\tag{14}
\]
then (11) gives
\[
\boxed{
I_F(L,R)
\ll_D
K^{3/2+\varepsilon}.
}
\tag{15}
\]

Therefore every finite physical role slice of the synchronized \(K\)-book
satisfies the exact trichotomy

\[
\boxed{
\begin{array}{ll}
\textbf{(A)}&
I_F(L,R)\ll_D K^{3/2+\varepsilon};\\[1mm]
\textbf{(B)}&
>K^{1/2+\varepsilon}\text{ left target chords lie on the
vertical-exceptional bounded-degree modular curve};\\[1mm]
\textbf{(C)}&
\text{there is an irreducible bounded-degree modular curve }\Gamma
\text{ which}\\
&
\quad\text{contains }>K^{1/2+\varepsilon}\text{ actual right target chords, and}\\
&
\quad\text{is a component of }C_\ell
\text{ for }>K^\varepsilon\text{ actual left target chords.}
\end{array}
}
\tag{16}
\]

The same statement holds after swapping the two ports.

## 6. Why branch (A) is already enough at boundary-square scale

For one fixed ordered outer pair \((s,u)\), the synchronized construction has
at most \(16\) literal ordered graph boundaries, and at most \(K\) center
walks on each boundary.

Thus the total positive common-boundary square contributed by one outer pair
is
\[
O(K^2G^{-8})
\tag{17}
\]
on a dyadic book with \(N_g\asymp G\).

If only
\[
O_D(K^{3/2+\varepsilon})
\]
ordered outer pairs are identically critical, their entire contribution is
at most
\[
\boxed{
O_D(K^{7/2+\varepsilon}G^{-8}).
}
\tag{18}
\]

The complete synchronized book carries
\[
\Theta_{\mathcal B}^{\rm wt}
\gg
K^4G^{-8}n^{-o(1)}.
\tag{19}
\]

Hence for every fixed
\[
\varepsilon<1/2
\]
branch (A) has the genuine power saving
\[
\boxed{
K^{-1/2+\varepsilon+o(1)}.
}
\tag{20}
\]

This uses the original reciprocal-row weight and the true common-boundary
square.  No raw-\(n^6\) to \(L^2\) shortcut is being made.

## 7. What branches (B) and (C) really say

Branches (B) and (C) are substantially sharper than the old statement
“many outer pairs lie on one four-variable hypersurface.”

They force a **one-port bounded-degree modular curve** with
above-square-root occupancy
\[
>K^{1/2+\varepsilon}
\tag{21}
\]
inside the actual target-chord set.

Branch (C) additionally says that the same right modular curve is a factor
of more than
\[
K^\varepsilon
\]
different left-specialized outer relations.

This is exactly the density threshold at which the existing cross-prime
rich-carrier theorem would pay an **exact characteristic-zero** curve.

However the present curve lives only modulo the current genuine first prime
\(q\).  Therefore it is not legal to cite the exact cross-prime theorem yet.

The new residual is now precise:

> exactify or cross-prime-charge an above-square-root **modular target-chord
> curve** which is either vertically exceptional or shared by
> \(K^\varepsilon\) opposite-port specializations.

That is a strictly lower-dimensional obstruction than the original
four-root outer hypersurface.

## 8. Scope

This checkpoint treats only the
\[
\mathcal F_{d_1,d_2}\equiv0
\]
identically-critical outer specialization branch.

It does not count centers on a nonzero fixed-outer critical surface
\[
\mathcal F_{d_1,d_2}(X,j_1,j_2)=0.
\]

The latter remains a separate book-local incidence problem.

No claim is made that a rich modular curve lifts to characteristic zero from
one prime.


## 9. Stability: a dense exceptional-outer relation forces a near-Cartesian modular component

The previous threshold form can be sharpened when the exceptional relation
actually carries a polynomial fraction of all \(K^2\) ordered outer pairs.

Discard components with \(m_\Gamma=0\).  Let
\[
T_*=\max_\Gamma t_\Gamma.
\]

A weighted version of the same Bézout double count gives
\[
\boxed{
\sum_\Gamma t_\Gamma m_\Gamma
\ll_D
K^{3/2}\sqrt{T_*}+K T_*.
}
\tag{22}
\]

Indeed, for each right point \(r\in R\), put
\[
s_r=\sum_{\Gamma\ni r}t_\Gamma.
\]
Then
\[
\sum_r s_r^2
=
\sum_\Gamma t_\Gamma^2m_\Gamma
+
2\sum_{\Gamma<\Gamma'}
t_\Gamma t_{\Gamma'}
|R\cap\Gamma\cap\Gamma'|.
\]
Use
\[
t_\Gamma^2\le T_*t_\Gamma,
\qquad
m_\Gamma\le K,
\qquad
\sum_\Gamma t_\Gamma\le DK,
\]
and Bézout
\[
|\Gamma\cap\Gamma'|\le D^2
\]
for distinct irreducible components.  Hence
\[
\sum_r s_r^2
\ll_D
T_*K^2+K^2.
\]
Cauchy over \(|R|\le K\) proves (22), with the harmless \(KT_*\) term
covering the small-\(K\) / diagonal range.

Now suppose the non-vertical exceptional incidence count satisfies
\[
I_F(L,R)\ge \delta K^2
\tag{23}
\]
for some
\[
0<\delta\le1.
\]

Choose
\[
a=c_D\delta^2
\]
with the constant \(c_D>0\) small enough that the total contribution of all
components with
\[
t_\Gamma<aK
\]
is at most
\[
\frac{\delta}{4}K^2
\]
by (22).

The high-multiplicity components satisfy
\[
t_\Gamma\ge aK.
\]
There are at most
\[
D/a=O_D(\delta^{-2})
\]
of them because of (6).

If the vertical-exceptional term contributes at most
\[
\frac{\delta}{4}K^2,
\]
then the high-multiplicity components carry at least
\[
\frac{\delta}{2}K^2
\]
incidences.  Therefore one irreducible component \(\Gamma\) satisfies
\[
t_\Gamma m_\Gamma
\gg_D
\delta^3K^2.
\]
Since \(t_\Gamma,m_\Gamma\le K\),
\[
\boxed{
t_\Gamma\gg_D \delta^2K,
\qquad
m_\Gamma\gg_D \delta^3K.
}
\tag{24}
\]

If instead the vertical-exceptional term is at least
\[
\delta K^2/4,
\]
then
\[
\boxed{
|L_{\rm vert}|\gg \delta K,
}
\tag{25}
\]
so a linear-in-\(\delta\) fraction of the actual left target chords lies on
the bounded-degree modular vertical-exceptional curve.

Thus a \(\delta\)-dense identically-critical outer relation forces one of:

\[
\boxed{
\begin{array}{ll}
\textbf{(V)}&
\gg\delta K\text{ left target chords on one bounded-degree modular curve};\\[1mm]
\textbf{(P)}&
\text{one irreducible right modular curve }\Gamma\text{ with}\\
&
\qquad m_\Gamma\gg_D\delta^3K,\\
&
\qquad t_\Gamma\gg_D\delta^2K.
\end{array}
}
\tag{26}
\]

In particular, if the identically-critical branch is not already paid by
some fixed power
\[
I_F(L,R)\le K^{2-\eta},
\]
then taking
\[
\delta=K^{-\eta}
\]
forces
\[
t_\Gamma\ge K^{1-2\eta-o(1)},
\qquad
m_\Gamma\ge K^{1-3\eta-o(1)}
\tag{27}
\]
or the corresponding vertical curve contains
\[
K^{1-\eta-o(1)}
\]
actual left chords.

For every fixed
\[
\eta<1/6,
\]
both occupancies in the popular-component branch are above the
square-root scale \(K^{1/2+\Omega(1)}\).

So an unpayable identically-critical outer branch is not merely “many
points on a four-variable hypersurface.”  It is forced arbitrarily close,
at the exponent level, to a **modular Cartesian low-dimensional factor on
the two physical ports**.
