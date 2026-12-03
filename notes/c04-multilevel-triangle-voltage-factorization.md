# C04 checkpoint 16 — multi-level role-switch voltage has an exact non-coboundary triangle factorization

**Status.** PROVED exact algebraic identity + superlinear physical abundance theorem.  
This directly answers the algebraic question left by C01 checkpoint 18.

For the shortest role-switched cycles, the multi-level B04 all-unity voltage is **not** a graph coboundary.  Its triangle holonomy factors as the product of two elementary area determinants.  The zero-holonomy locus is the union of two explicit collinearity families, each carrying only \(O(n)\) physical chords per line.

Consequently any superlinear family of distinct physical chords contains \(\gg N^3\) clean three-chord cycles with nonzero multi-level B04 voltage, after the standard exact-score and endpoint degeneracies are removed.

## 1. One physical chord as a point in two planes

Let
\[
c=(X,Y)
\]
be an ordered physical chord and put
\[
J(c)=X-Y,
\qquad
W(c)=P(X)-P(Y).
\]

For three chords write
\[
c_i=(X_i,Y_i),
\qquad
J_i=X_i-Y_i,
\qquad
W_i=P(X_i)-P(Y_i).
\]

Two useful projections are
\[
\boxed{
c_i\longmapsto (X_i,J_i)
}
\tag{1}
\]
and
\[
\boxed{
c_i\longmapsto (J_i,W_i).
}
\tag{2}
\]

The first projection is injective because
\[
Y_i=X_i-J_i.
\]

## 2. Role-switch one pair of chords

Take two chords \(c_i,c_j\) with
\[
J_i\ne J_j,
\qquad
W_i\ne W_j.
\]

Build the B04 physical edge
\[
e_{ij}
=
(D,C,A,B)
=
(X_j,X_i,Y_i,Y_j).
\tag{3}
\]

Its graph gap is
\[
r_{ij}=C-D=X_i-X_j.
\tag{4}
\]

Its companion gap is
\[
j_{ij}=A-B=Y_i-Y_j.
\]

Hence the B04 ordinary defect is
\[
\begin{aligned}
h_{ij}
&=j_{ij}-r_{ij}\\
&=(Y_i-Y_j)-(X_i-X_j)\\
&=-(J_i-J_j).
\end{aligned}
\tag{5}
\]

The exact scalar level of this switched edge is
\[
\begin{aligned}
t_{ij}
&=P(A)-P(B)-P(C)+P(D)\\
&=P(Y_i)-P(Y_j)-P(X_i)+P(X_j)\\
&=-(W_i-W_j).
\end{aligned}
\tag{6}
\]

Therefore C01 checkpoint 18's multi-level B04 voltage term is
\[
t_{ij}\frac{r_{ij}}{h_{ij}}
=
\boxed{
\Phi(c_i,c_j)
:=
\frac{(W_i-W_j)(X_i-X_j)}
     {J_i-J_j}.
}
\tag{7}
\]

The kernel is antisymmetric:
\[
\Phi(c_j,c_i)=-\Phi(c_i,c_j).
\tag{8}
\]

No common exact level is assumed; every edge keeps its own
\[
t_{ij}=-(W_i-W_j).
\]

## 3. Exact triangle holonomy identity

For three chords with pairwise distinct gaps, define
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)
+\Phi(c_2,c_3)
+\Phi(c_3,c_1).
\tag{9}
\]

A direct common-denominator calculation gives the identity
\[
\boxed{
\mathcal H(c_1,c_2,c_3)
=
\frac{
\Delta_{XJ}(c_1,c_2,c_3)\,
\Delta_{JW}(c_1,c_2,c_3)
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
},
}
\tag{10}
\]
where
\[
\Delta_{XJ}
=
\det
\begin{pmatrix}
X_1&J_1&1\\
X_2&J_2&1\\
X_3&J_3&1
\end{pmatrix},
\tag{11}
\]
and
\[
\Delta_{JW}
=
\det
\begin{pmatrix}
J_1&W_1&1\\
J_2&W_2&1\\
J_3&W_3&1
\end{pmatrix}.
\tag{12}
\]

The identity is purely algebraic in the three data columns
\[
(X_i,J_i,W_i);
\]
it does not use the cubic form of \(P\) until the physical line-fibre estimates below.

A convenient derivation is to treat \(W_1,W_2,W_3\) as independent variables.  The numerator of (9) factors exactly into the two \(3\times3\) determinants in (11)--(12).

## 4. Exact classification of zero holonomy

On the clean chart
\[
(J_i-J_j)(W_i-W_j)\ne0
\quad(i\ne j),
\]
equation (10) gives
\[
\boxed{
\mathcal H=0
\iff
\Delta_{XJ}=0
\quad\text{or}\quad
\Delta_{JW}=0.
}
\tag{13}
\]

Thus the multi-level voltage is not a one-chord coboundary.

Indeed, if
\[
\Phi(c_i,c_j)=F(c_i)-F(c_j)
\]
for some one-chord function \(F\), every triangle holonomy would vanish identically.  Equation (10) exhibits generic triples with
\[
\mathcal H\ne0.
\]

The only zero-voltage triangle branches are:

1. the three points
   \[
   (X_i,J_i)
   \]
   are collinear;
2. the three points
   \[
   (J_i,W_i)
   \]
   are collinear.

These are genuine geometric degeneracies, not hidden exact-level coincidences.

## 5. A line in the \((X,J)\)-plane contains at most \(n\) physical chords

Let \(A\) be the physical root set, \(|A|=n\).

Fix an affine line
\[
\alpha X+\beta J+\gamma=0.
\tag{14}
\]

If
\[
\beta\ne0,
\]
then \(J\) is determined by \(X\), hence
\[
Y=X-J
\]
is determined by \(X\).  There is at most one physical chord for each
\[
X\in A.
\]

If
\[
\beta=0,
\]
then \(X\) itself is fixed and \(Y\in A\) is arbitrary.

Therefore
\[
\boxed{
\#\{c\in A^2:(X(c),J(c))\text{ lies on one fixed line}\}
\le n.
}
\tag{15}
\]

## 6. A line in the \((J,W)\)-plane contains at most \(3n\) physical cubic chords

Fix an affine line
\[
\alpha J+\beta W+\gamma=0.
\tag{16}
\]

If
\[
\beta=0,
\]
then \(J\) is fixed; for each \(X\in A\),
\[
Y=X-J
\]
is determined.  So there are at most \(n\) physical chords.

Assume
\[
\beta\ne0.
\]
Then
\[
W=mJ+b
\tag{17}
\]
for fixed constants \(m,b\).

Put
\[
Y=X-J.
\]
The physical chord equation becomes
\[
\boxed{
P(X)-P(X-J)-mJ-b=0.
}
\tag{18}
\]

For one fixed \(X\), the left side is a genuine cubic polynomial in \(J\): its leading coefficient is the nonzero cubic coefficient of \(P\).

Hence there are at most \(3\) values of \(J\), and therefore at most \(3\) physical \(Y\)'s, for each \(X\in A\).

Thus
\[
\boxed{
\#\{c\in A^2:(J(c),W(c))\text{ lies on one fixed line}\}
\le3n.
}
\tag{19}
\]

This estimate is completely uniform in the line.

## 7. Count all zero-holonomy triples in a chord family

Let
\[
\mathcal C
\]
be a family of \(N\) distinct ordered physical chords.

### 7.1 Collinearity zeros

For each ordered pair
\[
(c_1,c_2),
\]
the line through their \((X,J)\)-points contains at most \(n\) choices for \(c_3\).

The line through two distinct \((J,W)\)-points contains at most \(3n\) choices for \(c_3\).

Pairs with the same \((J,W)\)-point are harmless: fixed \((J,W)\) has at most two cubic chord lifts, by the usual divided-difference quadratic.

Therefore the total number of ordered triples with
\[
\Delta_{XJ}\Delta_{JW}=0
\]
is
\[
\boxed{
O(N^2n+N^2).
}
\tag{20}
\]

### 7.2 Equal-gap degeneracy

A fixed exact gap
\[
J=X-Y
\]
contains at most \(n\) ordered physical chords.  Hence the number of ordered chord pairs with equal gap is
\[
O(Nn).
\]
After choosing the third chord, triples with
\[
J_i=J_j
\]
cost
\[
\boxed{
O(N^2n).
}
\tag{21}
\]

### 7.3 Equal exact-score degeneracy

For a cubic,
\[
P(X)-P(Y)=W
\]
has the standard binary cubic-difference fibre
\[
M^{o(1)}
\]
uniformly in \(W\).

Hence pairs with equal exact chord score cost
\[
M^{o(1)}N,
\]
and triples containing such a pair cost
\[
\boxed{
M^{o(1)}N^2.
}
\tag{22}
\]

### 7.4 Shared physical endpoints

Every physical root belongs to at most \(2n\) oriented chords.  Therefore the number of chord pairs sharing a physical root is
\[
O(Nn).
\]
Triples containing such a pair cost
\[
\boxed{
O(N^2n).
}
\tag{23}
\]

## 8. Superlinear families contain cubically many clean nonzero-voltage triangles

Combining (20)--(23),
\[
\#\{\text{bad ordered triples}\}
\ll
N^2n+M^{o(1)}N^2.
\tag{24}
\]

If
\[
\boxed{
N\ge n^{1+\gamma-o(1)}
}
\tag{25}
\]
for fixed \(\gamma>0\), then
\[
N^2n+M^{o(1)}N^2=o(N^3).
\]

Therefore
\[
\boxed{
\#\{
(c_1,c_2,c_3)\in\mathcal C^3:
\text{six endpoints distinct, }
J_i,W_i\text{ pairwise distinct, }
\mathcal H\ne0
\}
=
N^3(1-o(1)).
}
\tag{26}
\]

In particular there are
\[
\boxed{\gg N^3}
\]
clean role-switched B04 triangles with nonzero multi-level all-unity voltage.

## 9. Application to the A05 superlinear fixed-carry carrier

On the maximal A05 branch, the retained physical graph is simple and has
\[
e(G)
=
n^{1+\gamma-o(1)}.
\]

Take the oriented graph chord of every retained edge as one physical chord in
\[
\mathcal C.
\]

Because the graph is simple, these chords are distinct.  The exact-score and shared-root exceptional triples are already of the lower order quantified above.

Hence the superlinear A05 carrier itself supports
\[
\boxed{
n^{3+3\gamma-o(1)}
}
\]
clean **multi-level** role-switched triangles with nonzero B04 all-unity voltage.

The switched edge levels are simply
\[
t_{ij}=-(W_i-W_j);
\]
they are not forced to coincide, and no fixed-level gluing theorem is used.

## 10. Interpretation

Checkpoint 17 showed:
\[
\text{same original }t
\not\Rightarrow
\text{same switched exact level}.
\]

C01 checkpoint 18 repaired the path invariant by retaining all switched levels.

Checkpoint 16 proves that the repaired invariant is genuinely stronger:

\[
\boxed{
\text{the multi-level voltage is generically non-coboundary already on triangles.}
}
\]

Its only triangle identity branches are two explicit line geometries, each too thin to dominate a superlinear chord family.

This is qualitatively different from:

- another exact-shift energy bound;
- another fixed-label fibre theorem;
- a support-size phase argument.

## 11. Exact successor

The remaining task is now an **aggregate monodromy count**, not an algebraic identity check.

Every clean triangle in (26) gives a nonidentity B04 all-unity return germ and an actual physical fixed point coming from the first graph root.

Use the exact factorization (10) to refine triangles by
\[
\bigl(
\Delta_{XJ},
\Delta_{JW},
(J_1-J_2)(J_2-J_3)(J_3-J_1)
\bigr)
\]
or directly by the voltage value
\[
\mathcal H.
\]

The next theorem should bound how many of the
\[
\gg N^3
\]
physical triangles can share the same boundary root and the same nonzero multi-level voltage.  C01 checkpoint 18 already gives closing multiplicity \(\le2\) once the first two path edges, closing graph pair, closing exact level, and target voltage are fixed.

This is now a concrete aggregate counting problem with a proved non-coboundary invariant.
