# C03 checkpoint 81 — fixed row-score potential curves contain no nonzero translated product hyperbola

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED absolute nonzero product-label fibre inside one genuine original-row / alternate-score cell. Scalar eighth remains OPEN at aggregation across the few broad score planes.

C02's current extremal four-state inverse leaves a very specific positive regime:

- one exact nonzero level;
- tiny original row scales;
- only a few alternate score planes;
- each surviving plane contains a very broad true-state population.

C01 then proves that after fixing one genuine original row \(g\ne0\) and one
alternate score plane \(C\), the physical pair-potential support
\[
\Gamma_{g,C}\subset (A,B)
\]
has bounded degree in each coordinate and only \(O(N_g)\) physical states.

This checkpoint proves the stronger arithmetic statement needed by the
product-difference energy:

> **Fixed-row / fixed-score translated-hyperbola theorem.**  
> For the depressed cubic
> \[
> P_\kappa(X)=X^3+\kappa X
> \]
> over every retained characteristic \(p>3\), fix
> \[
> g\ne0,\qquad C,\qquad A_0,\qquad B_0,\qquad c_0\ne0.
> \]
> Then the physical conditional records in the cell \((g,C)\) satisfying
> \[
> \boxed{
> (A-A_0)(B-B_0)=c_0
> }
> \tag{1}
> \]
> form a zero-dimensional algebraic set of absolute degree at most
> \[
> \boxed{648.}
> \tag{2}
> \]
> In particular there are at most \(648\) residue records before the usual
> physical/root-set deletions, and only \(M^{o(1)}\) integer lifts.

Thus no nonzero translated multiplicative hyperbola can be a component of a
fixed genuine row-score potential graph.

This directly removes the Cartesian-product pathology inside one
\((g,C)\)-cell.

## 1. One free exact score parameter

Write a physical conditional record as
\[
r=(x,y,z,w)
\]
with original-row equations
\[
P_\kappa(x)-P_\kappa(y)=g,
\qquad
P_\kappa(z)-P_\kappa(w)=g,
\tag{3}
\]
and alternate pair score
\[
P_\kappa(x)+P_\kappa(w)
=
P_\kappa(y)+P_\kappa(z)
=
C.
\tag{4}
\]

Put
\[
q=P_\kappa(x).
\]

Then every record in the fixed \((g,C)\)-cell satisfies
\[
\boxed{
\begin{aligned}
P_\kappa(x)&=q,\\
P_\kappa(y)&=q-g,\\
P_\kappa(w)&=C-q,\\
P_\kappa(z)&=C-q+g.
\end{aligned}}
\tag{5}
\]

For the depressed cubic, use the A01 pair potentials
\[
\boxed{
A=3(x^2+w^2),
\qquad
B=3(y^2+z^2).
}
\tag{6}
\]

The harmless factor \(3\) is retained only to match the repository's
three-code normalization.

## 2. Algebraic state curve and absolute degree

Consider the affine variety
\[
\mathcal V_{g,C}
\subset
\mathbf A^7_{q,x,y,z,w,A,B}
\]
defined by
\[
x^3+\kappa x-q=0,
\tag{7}
\]
\[
y^3+\kappa y-q+g=0,
\tag{8}
\]
\[
w^3+\kappa w+q-C=0,
\tag{9}
\]
\[
z^3+\kappa z+q-C-g=0,
\tag{10}
\]
\[
A-3(x^2+w^2)=0,
\tag{11}
\]
\[
B-3(y^2+z^2)=0.
\tag{12}
\]

For fixed \(q\), each of \(x,y,z,w\) has at most three geometric choices.
Hence
\[
\mathcal V_{g,C}\to\mathbf A^1_q
\]
is finite of degree at most \(3^4=81\).

In particular every positive-dimensional component is a curve and is
nonconstant over the \(q\)-line.

A crude projective Bézout bound on the graph equations gives
\[
\boxed{
\deg \mathcal V_{g,C}
\le
3^4\cdot2^2
=
324.
}
\tag{13}
\]

No sharp constant is needed below.

## 3. Every branch over \(q=\infty\) has both \(A\) and \(B\) poles

Let \(K\) be the function field of one curve component of
\(\mathcal V_{g,C}\), and let \(v\) be a place above
\[
q=\infty.
\]

Write
\[
v(q)=-m<0.
\]

From
\[
x^3+\kappa x=q
\]
we must have
\[
v(x)<0.
\]
Since then
\[
3v(x)<v(x),
\]
the cubic term dominates the linear term and
\[
\boxed{
3v(x)=v(q)=-m.
}
\tag{14}
\]

Exactly the same argument gives
\[
\boxed{
v(x)=v(y)=v(z)=v(w)=-m/3.
}
\tag{15}
\]

Choose a Puiseux uniformizer and let the leading coefficients be
\[
x\sim aT,\qquad y\sim a'T,
\qquad w\sim bT,\qquad z\sim b'T,
\]
where \(T\) has valuation \(-m/3\).

If the leading coefficient of \(q\) is \(Q\ne0\), equations (5) give
\[
a^3=(a')^3=Q,
\qquad
b^3=(b')^3=-Q.
\tag{16}
\]

Now
\[
A/3=x^2+w^2.
\]

If its leading term cancelled, then
\[
a^2+b^2=0.
\]
With
\[
r=b/a
\]
we would have simultaneously
\[
r^2=-1,
\qquad
r^3=-1.
\]
Dividing gives
\[
r=1,
\]
which contradicts
\[
r^2=-1
\]
because \(p\ne2\).

Therefore there is no leading cancellation and
\[
\boxed{
v(A)=-2m/3.
}
\tag{17}
\]

The same argument with \(a',b'\) gives
\[
\boxed{
v(B)=-2m/3.
}
\tag{18}
\]

Hence every place above \(q=\infty\) satisfies
\[
\boxed{
v(A)<0,\qquad v(B)<0.
}
\tag{19}
\]

Geometrically: every branch of the fixed-row / fixed-score potential curve
goes to infinity with **both** potential coordinates of the same pole order.
There are no horizontal or vertical asymptotic branches.

## 4. A translated nonzero hyperbola has the opposite infinity geometry

Suppose a curve component of \(\mathcal V_{g,C}\) were contained in
\[
(A-A_0)(B-B_0)=c_0,
\qquad
c_0\ne0.
\tag{20}
\]

Take any place above \(q=\infty\).

By (19),
\[
v(A-A_0)=v(A)<0,
\qquad
v(B-B_0)=v(B)<0.
\]

Therefore
\[
v\bigl((A-A_0)(B-B_0)\bigr)
=
v(A)+v(B)
=
-4m/3<0.
\tag{21}
\]

But the right-hand side of (20) is the nonzero constant \(c_0\), whose
valuation is
\[
0.
\]

Contradiction.

Thus:
\[
\boxed{
\text{no positive-dimensional component of }\mathcal V_{g,C}
\text{ lies in a nonzero translated product hyperbola.}
}
\tag{22}
\]

The proof is uniform in \(A_0,B_0,c_0\ne0,g,C\).

Notice that the argument does not need \(C\ne0\); the infinity terms are
controlled by \(q\), and the constants \(C,g\) are lower order.

## 5. Absolute physical fibre

Add the hyperbola equation
\[
(A-A_0)(B-B_0)-c_0=0
\tag{23}
\]
to (7)--(12).

By (22), the resulting intersection has no curve component.

Its zero-dimensional degree is bounded by projective Bézout:
\[
\boxed{
3^4\cdot2^2\cdot2
=
648.
}
\tag{24}
\]

Therefore the full graph variables
\[
(q,x,y,z,w,A,B)
\]
admit at most \(648\) geometric solutions counting multiplicity.

In particular
\[
\boxed{
\#\{
\text{residue records in fixed }(g,C)
\text{ with }(A-A_0)(B-B_0)=c_0\ne0
\}
\le648.
}
\tag{25}
\]

All physical-root membership, endpoint-disjointness, first-prime cleanup,
A02/B03/B09 labels and exact integer lifting only thin this set or add the
standard \(M^{o(1)}\) lift factor.

## 6. Translated product-label consequence

Fix a physical source potential point
\[
(A_0,B_0)
\]
and a nonzero product-difference label
\[
c_0.
\]

Then inside one target original row / alternate score cell \((g,C)\),
the number of target records satisfying
\[
(A-A_0)(B-B_0)=c_0
\]
is \(O(1)\).

Equivalently, the translated product-label incidence graph from one source
potential point into one fixed \((g,C)\)-cell has absolute target degree.

This is exactly the fixed-cell analogue of the product coordinate used in
the native A01 dual-hyperbola energy.

## 7. Why this improves the current MPSS envelope

The current four-state positive upper majorizes a broad alternate score plane
by a Cartesian product
\[
S_C\times S_C.
\]

On a Cartesian product, one translated hyperbola can contain polynomially
many points and the MPSS \(84/13\) machinery is needed.

Checkpoint 81 proves that after the **true original row \(g\)** is retained,
the actual physical state graph
\[
\Gamma_{g,C}
\]
has no such component and one translated nonzero product label contains only
\(O(1)\) records.

So the surviving extremal geometry
\[
\text{tiny original rows}
+
\text{few huge score planes}
\]
is exactly the regime where the row-resolved theorem is strongest.

## 8. Weighted cell bound

Every conditional record in original row \(g\) carries weight
\[
\lambda_r=\frac1{n^2N_g}.
\]

Hence one fixed nonzero translated product-label fibre inside \((g,C)\)
has total conditional mass
\[
\boxed{
O\!\left(
\frac{M^{o(1)}}{n^2N_g}
\right).
}
\tag{26}
\]

In the unnormalized covariance convention, remove the common \(n^{-2}\):
\[
\boxed{
O\!\left(
\frac{M^{o(1)}}{N_g}
\right).
}
\tag{27}
\]

This is the correct original-row normalization; no alternate plane occupancy
is substituted.

## 9. Exact successor: aggregate the few broad planes without returning to Cartesian products

C02's extremal inverse at the maximal \(12/13\) line gives
\[
GG'=n^{o(1)},
\]
\[
U,V=n^{24/13+o(1)},
\]
and only
\[
L_U,L_V\le n^{2/13+o(1)}
\]
active broad score planes on each side.

Checkpoint 81 now gives an absolute translated-product fibre **inside every
fixed original-row / score-plane cell**.

The next theorem should aggregate these cellwise \(O(1)\) fibres across the
few active score planes using the fixed-level same-shift budget
\[
\sum_C U_CV_{C+\tau}
\le
n^{2+o(1)}\min(U,V),
\]
while retaining the original \(1/N_g\) weights.

No MPSS Cartesian envelope is needed on this final extremal branch.

A successful aggregation would improve the current \(12/13\) four-state
barrier precisely where it is tight.

## 10. Verdict

**PROVED:** fixed genuine original row + fixed alternate score plane has no
nonzero translated multiplicative-hyperbola component.

**PROVED:** fixed source potential + fixed nonzero product label has an
absolute target-record fibre inside that cell.

**LIVE:** aggregate the bounded fibres over the few broad score planes and
thin original rows at one exact level.
