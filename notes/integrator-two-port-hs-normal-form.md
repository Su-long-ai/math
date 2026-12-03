# Integrator — exact two-port Hilbert–Schmidt normal form for the weighted common-boundary carrier

**Status: PROVED exact weighted operator identity. Scalar eighth remains OPEN.**

C01's weighted common-boundary amplification is usually written as a family of
four-edge B04 words and then one chooses a closing edge.  That flattening
creates the prefix-replication statistic.

The original C02 two-port construction has a more intrinsic operator form.
If the **full center record** and the C02 cross-code are retained as the
intermediate Hilbert state, the weighted common-boundary carrier is exactly a
Hilbert--Schmidt square of a two-port operator product.  No physical prefix is
copied.

This does not itself provide the final signed estimate, but it removes
prefix-replication as a necessary feature of the representation and gives the
correct place to insert any one-port Bessel/character theorem.

## 1. Two-port weighted data

Use C02 checkpoint 23.

A center record \(r\) lies in original score row \(g(r)\), with population
\[
N_r:=N_{g(r)}.
\]

After the deterministic port split, a port-1 neighbor \(s\) produces one
physical crossed edge
\[
e_1(r,s)
\]
and a left graph boundary root
\[
a=a(r,s).
\]
A port-2 neighbor \(u\) produces
\[
e_2(r,u)
\]
and a right graph boundary root
\[
b=b(r,u).
\]

Let
\[
\sigma(r,s)
\]
be the exact C02 outer code used in the cross-code condition; similarly
\(\sigma(r,u)\).

The original Cartesian edge factors are
\[
\omega_1(r,s)
=
\frac1{N_rN_{g(s)}},
\qquad
\omega_2(r,u)
=
\frac1{N_rN_{g(u)}}.
\tag{1}
\]

Hence the retained two-port walk has exactly
\[
\boxed{
\omega(r;s,u)
=
\omega_1(r,s)\omega_2(r,u)
=
\frac1{N_r^2N_{g(s)}N_{g(u)}}.
}
\tag{2}
\]

This is the genuine reciprocal-row weight from C02 checkpoint 23.

## 2. Boundary distributions at one full center record

For each center \(r\), define nonnegative left and right distributions
\[
L_r(a)
=
\sum_{\substack{s:\ \mathrm{port}(s)=1\\a(r,s)=a}}
\omega_1(r,s),
\tag{3}
\]
\[
R_r(b)
=
\sum_{\substack{u:\ \mathrm{port}(u)=2\\b(r,u)=b}}
\omega_2(r,u).
\tag{4}
\]

Refine by the exact cross-code:
\[
L_{r,\sigma}(a)
=
\sum_{\substack{s:\ \mathrm{port}(s)=1\\
a(r,s)=a\\
\sigma(r,s)=\sigma}}
\omega_1(r,s),
\tag{5}
\]
\[
R_{r,\sigma}(b)
=
\sum_{\substack{u:\ \mathrm{port}(u)=2\\
b(r,u)=b\\
\sigma(r,u)=\sigma}}
\omega_2(r,u).
\tag{6}
\]

Then
\[
L_r=\sum_\sigma L_{r,\sigma},
\qquad
R_r=\sum_\sigma R_{r,\sigma}.
\tag{7}
\]

## 3. Exact cross-code walk matrix

Let
\[
M(a,b)
\]
be the total genuine weight of all retained **cross-code** two-port walks
from graph boundary \(a\) to graph boundary \(b\).

At one center \(r\), all ordered port pairs contribute
\[
L_r(a)R_r(b),
\]
while the forbidden equal-code pairs contribute
\[
\sum_\sigma L_{r,\sigma}(a)R_{r,\sigma}(b).
\]

Therefore
\[
\boxed{
M(a,b)
=
\sum_r
\left[
L_r(a)R_r(b)
-
\sum_\sigma
L_{r,\sigma}(a)R_{r,\sigma}(b)
\right].
}
\tag{8}
\]

Every retained physical cross-code walk appears exactly once in (8), with
exact weight (2).  No row population, exact level, physical root or code
multiplicity has been changed.

## 4. Exact operator factorization

Introduce the intermediate Hilbert index
\[
\mathcal I
=
\{(r,0)\}
\sqcup
\{(r,\sigma)\}.
\]

Define
\[
X_{a,(r,0)}=L_r(a),
\qquad
Y_{(r,0),b}=R_r(b),
\tag{9}
\]
and
\[
X_{a,(r,\sigma)}=L_{r,\sigma}(a),
\qquad
Y_{(r,\sigma),b}=R_{r,\sigma}(b).
\tag{10}
\]

Let \(D\) be the diagonal sign operator on \(\ell^2(\mathcal I)\):
\[
D(r,0)=+1,
\qquad
D(r,\sigma)=-1.
\tag{11}
\]
Thus
\[
\|D\|=1.
\]

Equation (8) is exactly
\[
\boxed{
M=XDY.
}
\tag{12}
\]

The full physical center record \(r\), rather than only its graph root, is
the intermediate state.  The same-center / companion-root information is
therefore not lost in this factorization.

## 5. Common-boundary amplification is the HS square of M

The total retained walk mass in one ordered boundary bucket is
\[
M(a,b).
\]

Hence the common-boundary ordered pair mass **including the identical-walk
diagonal** is
\[
\boxed{
\Theta_{\rm all}
=
\sum_{a,b}M(a,b)^2
=
\|M\|_{HS}^2
=
\|XDY\|_{HS}^2.
}
\tag{13}
\]

C01's off-diagonal common-boundary mass is
\[
\Theta
=
\Theta_{\rm all}
-
\sum_W\omega(W)^2.
\tag{14}
\]
Therefore
\[
\boxed{
0\le\Theta\le\|XDY\|_{HS}^2.
}
\tag{15}
\]

Conversely, C01's lower bound on \(\Theta\) is a lower bound on this exact HS
square after the already-controlled identical-walk diagonal is removed.

## 6. Why this changes the prefix-load viewpoint

If one first enumerates the four-edge words contributing to (13), selects
one edge as "closing", and stores the other three edges as a prefix label,
one physical edge can be copied into many prefix coordinates.  The norm of
that copy map is C01's prefix load.

Equation (12) does not perform that flattening.

A one-port linear operator can instead be applied directly to \(X\) or
\(Y\), while the **uncollapsed center state**
\[
(r,0)\ \text{or}\ (r,\sigma)
\]
remains in the intermediate Hilbert space.

For example, if \(T_L\) is any bounded operator acting only on the physical
left-port edge/boundary coordinate and commuting with the retained center
decoration, then
\[
\boxed{
\|T_L X D Y\|_{HS}
\le
\|T_L X\|_{\rm op}\,\|Y\|_{HS}
}
\tag{16}
\]
and also
\[
\|T_L X D Y\|_{HS}
\le
\|T_L\|_{\rm op}\,\|XDY\|_{HS}.
\tag{17}
\]

The analogous statements hold on the right.

Thus a portwise Bessel theorem does **not** intrinsically require a
cycle-by-cycle prefix direct sum.  Prefix replication is a property of one
flattening, not of the two-port carrier itself.

## 7. Compatibility with the physical B09/graph-gap labels

For each summand in \(L_r(a)\), the source chord is the fixed physical port
\[
\pi_1(r).
\]
The target graph gap is
\[
a-x(r),
\]
and C05 proves
\[
\bigl(\pi_1(r),\ \text{target gap},\
\theta=\lambda/\mu\bigr)
\Longrightarrow O(1)
\]
physical target chords across all target rows.

The same is true on port 2.

Therefore the shared-character / graph-gap transform acts **within one
column of \(X\)** (or one row of \(Y\)) with the full center record retained.
No target-row slice has to be introduced before the transform.

What remains to be checked is the global scalar normalization of that
portwise spectral operator inside the HS product (12).  In particular one
must distinguish:

- a unitary graph-gap Fourier change of coordinates;
- a genuine projector already present in the common-boundary square;
- an auxiliary Fourier average that would be undone by synthesis.

Equation (12) by itself claims no \(p^{-1}\) gain.

## 8. Exact successor

The next operator theorem should be proved **directly on (12)**:

> keep the common-boundary equality as the existing HS square, Fourier
> transform the boundary coordinate unitarily, retain the one physical B09
> character, and use the fixed-source \(O(1)\) quotient-phase fibre to bound
> one port analysis operator.  Determine the resulting norm without
> introducing a separate voltage/prefix copy map.

If this yields the required \(n^{-1}\) port saving, the fixed-edge-book
branch disappears entirely.  If it does not, the exact failed norm in
(12) identifies the genuine remaining multiplicity.

No scalar-eighth closure is claimed.
