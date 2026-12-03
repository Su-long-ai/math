# C01 checkpoint — the vertex-attached normalized row invariant closes the generic center fibre with the physical walk label

**Status: PROVED ambient generic codegree theorem. Scalar eighth remains OPEN.**

C05 checkpoint 03 isolates the genuine vertex-attached coherent invariant
\[
\rho=\frac{g}{j^2},
\]
where
\[
g=P_\kappa(x)-P_\kappa(y),\qquad j=x-y.
\]

With the original row normalization retained, one fixed \(\rho\)-fibre has
only
\[
n^{-1+o(1)}
\]
record mass. C05 identifies one missing ingredient for converting that
weighted fibre bound into the stronger fourth-trace scale: a
subpower/common-neighbor theorem after refining by a vertex-attached label.

The present checkpoint supplies the corresponding **generic center
codegree** on the actual C02 two-port walk.

Fix the two physical target chords
\[
d_1=(A,A-q),\qquad d_2=(B,B-r)
\]
of one walk and work with center source ports
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2).
\]

Let
\[
Z
=
-\mathcal W_{c_1,A}(q)+\mathcal W_{c_2,B}(r)
\]
be the physical walk voltage and
\[
Q_{\rm walk}
=
\Theta_{c_2,B}(r)\Theta_{c_1,A}(q)^{-1}
\]
the physical quotient holonomy.

Then for every fixed rational depressed-cubic coefficient \(\kappa\), the map
\[
\boxed{
(X,j_1,j_2)
\longmapsto
\left(
\rho,\,
Z,\,
Q_{\rm walk}
\right),
\qquad
\rho=
\frac{
P_\kappa(X)-P_\kappa(X-j_1)
}{j_1^2},
}
\tag{1}
\]
is generically finite.

Consequently, outside one bounded-degree Jacobian exceptional locus,
\[
\boxed{
\text{fixed target pair}
+
\text{fixed }\rho
+
\text{fixed }(Z,Q)
\Longrightarrow
O_P(1)
\text{ center source triples }(X,j_1,j_2),
}
\tag{2}
\]
and after the exact center level and physical lift are restored,
\[
\boxed{
\text{fixed target pair}
+
\rho
+
(Z,Q)
\Longrightarrow
M^{o(1)}
\text{ physical center records}.
}
\tag{3}
\]

Thus the one-dimensional center freedom left by \((Z,Q)\) is exactly cut by
the **already-existing** normalized row coordinate \(\rho\). No new
Fourier/projector coordinate is introduced.

---

## 1. Exact functions

Work with
\[
P_\kappa(U)=U^3+\kappa U.
\]

For one source chord \(c=(x,y)\), target chord \(d=(a,a-u)\), source gap
\(j=x-y\), the genuine voltage is
\[
\mathcal W_{c,a}(u)
=
\left[
P_\kappa(x)-P_\kappa(y)
-
P_\kappa(a)+P_\kappa(a-u)
\right]
\frac{u}{j-u}.
\tag{4}
\]

For
\[
Q_\kappa(s,t)=s^2+st+t^2+\kappa,
\]
the physical B09 quotient phase is
\[
\Theta_{c,a}(u)
=
\frac{
Q_\kappa(a,a-u)/Q_\kappa(x,y)-u/j
}{
Q_\kappa(a-u,y)/Q_\kappa(a,x)
-(a-u-y)/(a-x)
}.
\tag{5}
\]

All zero denominators in (4)--(5) are exactly the already-separated
non-live charts.

Set
\[
G_1=P_\kappa(X)-P_\kappa(X-j_1).
\]
Then
\[
\rho=G_1/j_1^2
\]
and the three coordinates in (1) are bounded-degree rational functions of
\[
(X,j_1,j_2).
\]

---

## 2. Full-rank Jacobian for every fixed cubic

Put
\[
\Xi_\rho
=
\det
\frac{\partial(\rho,Z,Q_{\rm walk})}
{\partial(X,j_1,j_2)}.
\tag{6}
\]

After clearing the live denominators, \(\Xi_\rho\) is a bounded-degree
polynomial in all source/target variables and \(\kappa\).

As in the fixed-\(g\) checkpoint, two exact specializations are enough to
show that no fixed rational \(\kappa\) makes this numerator identically
zero.

### Specialization I

Take
\[
(X,j_1,j_2,A,q,B,r)=(5,2,3,11,4,13,5).
\]

Then
\[
\Xi_\rho
=
\frac{\widetilde N_1(\kappa)}
{54(\kappa-441)^2(\kappa-149)(\kappa+39)^2(\kappa+201)^2},
\tag{7}
\]
where
\[
\begin{aligned}
\widetilde N_1(T)={}&
-719T^8-143339T^7+496111055T^6+16372014353T^5\\
&-41764344647331T^4
-5760565421317281T^3\\
&+315040008303438165T^2
+29927187445355468667T\\
&+270744051315774116430.
\end{aligned}
\tag{8}
\]

### Specialization II

Take
\[
(X,j_1,j_2,A,q,B,r)=(4,1,2,9,3,12,4).
\]

Then
\[
\Xi_\rho
=
\frac{\widetilde N_2(\kappa)}
{25(\kappa-288)^2(\kappa-30)(\kappa+28)^2(\kappa+133)^2},
\tag{9}
\]
where
\[
\begin{aligned}
\widetilde N_2(T)={}&
-1299T^8-258000T^7+350453409T^6+37303920030T^5\\
&-9589968038064T^4
-1828435964991840T^3\\
&-62290023164645376T^2
-452769121110405120T\\
&-4452334468824367104.
\end{aligned}
\tag{10}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}
(\widetilde N_1,\widetilde N_2)=1.
}
\tag{11}
\]

If for some fixed rational
\[
\kappa=\kappa_0
\]
the cleared Jacobian numerator vanished identically in all physical
variables, then both specializations would vanish at \(\kappa_0\), contrary
to (11).

Hence
\[
\boxed{
\Xi_\rho\not\equiv0
\quad
\text{for every fixed rational }\kappa.
}
\tag{12}
\]

The denominator zeros in (7),(9) do not affect this identity argument.

---

## 3. Generic finite center fibre

On
\[
\Xi_\rho\ne0,
\]
the map (1) has rank three.

Therefore fixing
\[
\rho=\rho_0,\qquad
Z=Z_0,\qquad
Q_{\rm walk}=Q_0
\]
leaves a zero-dimensional algebraic fibre in
\[
(X,j_1,j_2).
\]

All equations have fixed bounded degree after denominators are cleared, so
Bézout gives
\[
\boxed{
\#\{(X,j_1,j_2)\}
=O_P(1)
}
\tag{13}
\]
on the generic live locus.

Once these three source coordinates are fixed, the fourth center root
\(X_2\) is recovered from the exact center level \(t\):
\[
P_\kappa(X_2)
=
t-P_\kappa(X)
+P_\kappa(X-j_1)
+P_\kappa(X-j_2).
\tag{14}
\]
Thus there are at most three residue values of \(X_2\).

The standard exact-lift/provenance bookkeeping gives (3).

---

## 4. Why \(\rho\) is the correct third coordinate

The previous dimension audit shows that
\[
(X,j_1,j_2)\mapsto(Z,Q)
\]
cannot be generically finite: it maps dimension three to dimension two.

The ordinary row value
\[
g=G_1
\]
does fix the missing dimension, but C05 identifies the stronger
normalization-compatible coordinate
\[
\rho=g/j_1^2.
\]

This coordinate has two special properties simultaneously:

1. it is attached to the **source vertex/chord**, not to a comparison edge;
2. fixed-\(\rho\) original row-normalized mass is already
   \[
   n^{-1+o(1)}.
   \]

Equation (12) proves that replacing \(g\) by \(\rho\) does not reintroduce a
generic center fibre.

Thus the C05 coherent direction and the C02 physical two-port label are
transverse on the generic center geometry.

---

## 5. Common-neighbor interpretation

Fix one target outer-pair state
\[
x=(s,u)
\]
including its two physical target chords and boundary.

For one prescribed live walk label
\[
\ell=(Z,Q)
\]
and one prescribed normalized row invariant \(\rho\), connect a center
record \(r\) to \(x\) when the genuine two-port walk
\[
(r;s,u)
\]
has label \(\ell\) and the chosen source port of \(r\) has invariant
\(\rho\).

Then (3) gives
\[
\boxed{
\deg_x(\rho,\ell)
\le M^{o(1)}
}
\tag{15}
\]
on the generic locus.

In the opposite direction, fixing the full center and ordered boundary plus
\((Z,Q)\) already gives \(M^{o(1)}\) outer-pair fibre by C02.  Hence after
the boundary is retained, the refined center/outer incidence has
subpower degree on both sides.

This is exactly the kind of vertex-attached refinement requested in C05
checkpoint 03; the remaining issue is normalization/placement, not local
algebraic degree.

---

## 6. Interaction with the fixed-\(\rho\) mass theorem

C05 proves, with the original scalar normalization
\[
b(q)\ll\frac1{n^2N_g},
\]
that one fixed \(\rho\)-fibre has total record mass
\[
\boxed{
\mu(\rho)\ll n^{-1+o(1)}.
}
\tag{16}
\]

The generic codegree theorem (15) prevents a second arbitrary
common-neighbor multiplicity inside one fixed-\(\rho\) two-port cell.

Therefore a fixed-\(\rho\) exception in the shared-character trace is no
longer merely a large linear physical family: after the genuine two-port
\((Z,Q)\) state is retained, its target-side completion has subpower degree.

What is **not** yet proved is that the scalar normalization in (16) can be
inserted into the exact C08 same-frequency \(S_4\) product without a new
copy of the outer-pair/boundary Hilbert state.

That placement must be written explicitly before claiming an additional
\(n^{-1}\), let alone the full \(n^{-2}\).

---

## 7. Exceptional locus

Every positive-dimensional fibre is contained in the bounded-degree
critical locus
\[
\boxed{
\Xi_\rho=0.
}
\tag{17}
\]

As in the fixed-\(g\) theorem, the next exceptional-geometry question is
whether actual root-set center mass can concentrate on a contracted
component of (17).

The theorem does not silently delete that locus.

However, (17) is now a concrete bounded-degree condition in the same
physical source/target variables as the C02 label-curve exceptional
analysis.  It can be split and stress-tested against the already cleaned
pole-cancellation/alignment charts.

---

## 8. Successor

There are now two exact pieces needed by the C05 proposed closure mechanism:

- fixed-\(\rho\) row-normalized mass \(n^{-1+o(1)}\);
- generic fixed-\((\rho,Z,Q)\) common-neighbor degree \(M^{o(1)}\).

The next task is an explicit weighted fourth-trace insertion:

1. expand the same-frequency one-port/two-port trace while retaining
   \(\rho\) as a vertex coordinate;
2. use (16) on the coherent-holonomy exception;
3. use (15) for the target/common-neighbor completion;
4. verify that no edge-attached \(\rho\)-copy map is introduced.

If the weights type correctly, this should supply precisely the additional
\(n^{-1}\) missing from C05 checkpoint 03.  One more \(n^{-1}\) would still
be required for the full \(p^{-1}\) near-uniform saving unless the second
port supplies the symmetric factor in the same frequency average.

No global STATUS.md or HANDOFF.md edit is made.
