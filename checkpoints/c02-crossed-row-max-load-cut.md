# C02 checkpoint 22 — fixed row-difference / switching-frequency atoms are controlled by the true crossed-row maximum

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED crossed-row theorem; maximal-band corollary. Scalar eighth remains open.

Checkpoint 21 showed that fixing the two original rows \((g,h)\) and the
exact alternate switching frequency \(\tau\) leaves only
\(M^{o(1)}n^2\) physical atoms.

Fixing only the row difference
\[
\Delta=g-h
\]
is subtler: one must not replace the resulting crossed score row by the
original dyadic populations \(G,H\).

The correct parameter is the actual maximum score-row population

\[
\boxed{
L_p=\max_{r\ne0}N_r,
\qquad
N_r=|S\cap(S+r)|,
\quad
S=P(A_p')\subset\mathbf F_p.
}
\tag{1}
\]

Then for every fixed exact switching frequency \(\tau\) and nonzero or zero
row difference \(\Delta\),

\[
\boxed{
\#\{\text{live eight-root atoms at }p:
\Delta_{\rm row}=\Delta,\ \tau=\tau_0\}
\ll
M^{o(1)}n^2L_p.
}
\tag{2}
\]

Adding a prescribed \(J\), exact level \(t\), endpoint-disjointness, A02/B03
labels, or any other positive restriction only decreases this count.

In A01's maximal-band counterexample chart,

\[
L_p\le n^{\delta_*/4+o(1)},
\]

so

\[
\boxed{
\#\{\Delta,\tau\text{ fixed atoms}\}
\le
n^{2+\delta_*/4+o(1)}.
}
\tag{3}
\]

This is the correct way to exploit the tiny-row self-bootstrap on the
**crossed** row created by B09.

## 1. Alternate physical roles

Use the same notation as checkpoint 21.  The two original records are

\[
r_0=(x,y,x',y'),
\qquad
r_1=(u,v,u',v'),
\]

with original rows

\[
g\equiv P(x)-P(y)
  \equiv P(x')-P(y')\pmod p,
\tag{4}
\]

\[
h\equiv P(u)-P(v)
  \equiv P(u')-P(v')\pmod p.
\tag{5}
\]

Use the alternate pairs

\[
U_0=(x,y'),
\qquad
V_0=(y,x'),
\tag{6}
\]

\[
U_1=(v',u),
\qquad
V_1=(u',v).
\tag{7}
\]

The exact switching frequency is

\[
\boxed{
\tau=T(U_1)-T(U_0)
     =T(V_1)-T(V_0).
}
\tag{8}
\]

Let

\[
\boxed{
\Delta=g-h\pmod p.
}
\tag{9}
\]

## 2. Choose the alternate outer transition

Choose

\[
U_0=(x,y')\in A^2.
\]

There are \(n^2\) choices.

For fixed \(\tau\),

\[
T(U_1)=T(U_0)+\tau.
\]

The positive binary cubic two-sum bound gives only

\[
M^{o(1)}
\]

possible physical target pairs

\[
U_1=(v',u).
\]

Thus the number of outer transitions is

\[
\boxed{
M^{o(1)}n^2.
}
\tag{10}
\]

## 3. The row difference creates one genuine crossed row

Fix one outer transition, hence

\[
x,\quad y',\quad v',\quad u
\]

are known.

From

\[
\Delta
=
g-h
\equiv
P(x)-P(y)-P(u)+P(v)
\pmod p,
\]

we obtain

\[
\boxed{
P(v)-P(y)
\equiv
K
:=
\Delta-P(x)+P(u)
\pmod p.
}
\tag{11}
\]

Thus the ordered root pair

\[
(y,v)
\]

lies in the genuine score row \(K\).

If

\[
K\ne0,
\]

there are at most

\[
N_K\le L_p
\]

such physical pairs on the cleaned injective root core.

If \(K=0\), injectivity of the root-score map modulo \(p\) gives
\(y=v\).  In the fully endpoint-disjoint sector this contributes nothing.
Before that deletion, it contributes only \(n\) diagonal pairs and can be
kept as an explicit split branch.  In the live endpoint-disjoint C02
residual we may therefore use

\[
\boxed{
\#\{(y,v)\text{ compatible with fixed outer transition and }\Delta\}
\le L_p.
}
\tag{12}
\]

This is an actual crossed-row population.  No comparison with \(G\) or \(H\)
has been made.

## 4. Recover the remaining two roots from the original rows

Once \(y\) is known, the first original row is determined:

\[
g\equiv P(x)-P(y)\pmod p.
\tag{13}
\]

Then (4) gives

\[
P(x')\equiv P(y')+g\pmod p.
\tag{14}
\]

On the cleaned injective core this determines \(x'\) uniquely; on the
pre-pruned large-prime chart there are only

\[
O(1+M/p)=M^{o(1)}
\]

physical lifts.

Likewise

\[
h=g-\Delta
\]

is now fixed, and (5) gives

\[
P(u')\equiv P(v')+h\pmod p.
\tag{15}
\]

So \(u'\) also has only \(M^{o(1)}\) physical lifts.

The exact inner switching equation

\[
T(V_1)-T(V_0)=\tau
\]

and the common exact level condition only delete candidates.

Hence one outer transition has at most

\[
\boxed{
M^{o(1)}L_p
}
\tag{16}
\]

physical completions with the prescribed row difference.

Combining (10) and (16) proves (2).

## 5. Maximal-band specialization

A01's global-eighth self-bootstrap gives, in the maximal excess band,

\[
\boxed{
N_r\le n^{\delta_*/4+o(1)}
}
\tag{17}
\]

for every live nonzero score row \(r\) at the selected first prime.

Therefore

\[
L_p\le n^{\delta_*/4+o(1)}.
\]

Substituting into (2) gives (3).

The point is that (17) applies to the **crossed row \(K\)** itself.  This is
stronger and logically different from assuming that a crossed population is
comparable to one of the two original rows.

## 6. Local degree interpretation

Build, inside one fixed first-prime chart, the active graph whose vertices
are original score rows and whose physical atom edges are colored by the
exact switching frequency \(\tau\).

For one fixed row-difference \(\Delta\) and one fixed \(\tau\), (2) gives a
global physical multiplicity

\[
M^{o(1)}n^2L_p.
\]

More locally, fix one alternate outer transition.  Its
\((\Delta,\tau)\)-completion degree is only

\[
M^{o(1)}L_p.
\tag{18}
\]

Thus in the maximal-band tiny-row regime every fixed
row-difference / switching-frequency color has polynomially small local
multiplicity

\[
n^{\delta_*/4+o(1)}.
\]

This is the natural conflict scale to use when refining A05's rainbow-cycle
packing by \((\Delta,\tau)\).

## 7. Relation to the Pach--Sharir joint theorem

Checkpoint 20 gives the independent global estimate

\[
\mathcal E(J,\tau)
\ll
n^{8/3+o(1)}.
\]

Checkpoint 22 gives

\[
\mathcal E(\Delta,\tau)
\ll
n^{2+o(1)}L_p.
\]

Neither dominates the other uniformly:

- the first uses exact Cartesian cubic incidence and is independent of row
  populations;
- the second uses the genuine first-prime row structure and becomes stronger
  precisely in A01's tiny-row maximal band.

A future three-label estimate

\[
(J,\Delta,\tau)
\]

may take the minimum of the two mechanisms, but no extra saving should be
claimed without a new interaction theorem.

## 8. Live successor

In the maximal-band bad cell, A05 already supplies a dense active-row graph
and fully-rainbow bounded cycles.

The next useful task is to insert the conflict color

\[
(\Delta,\tau)
\]

into that cycle packing.  Because its rooted completion multiplicity is at
most \(L_pM^{o(1)}\), while the active graph has superlinear row degree, one
can ask whether the existing Janzer thinning still leaves a polynomial
fraction of edges and hence produces cycles rainbow simultaneously in

\[
g,\ h,\ \Delta,\ \tau
\]

and the B03/A02 physical labels.

Such a cycle would combine directly with the canonical exact cycle voltage
from checkpoint 14 and the non-cocyclic determinant phases in A05.

No scalar-eighth closure is claimed.
