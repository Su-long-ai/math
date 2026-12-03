# C01 checkpoint — fixed exact B04 voltage is divisor-thin in one nonzero carry; the two-level Jacobi identity branch cannot support a polynomial theta

**Status: PROVED closure of the two-level potential-collapse branch. Scalar eighth remains OPEN.**

The previous C01 checkpoint classifies the algebraic identity branch of every
fixed even Jacobi trace on an equal-voltage theta.

The only identity case is:
\[
F(L_1)=\cdots=F(L_k)=A,
\qquad
F(R_1)=\cdots=F(R_k)=B.
\]
Hence every native left-to-right physical edge has one common exact B04
voltage
\[
\boxed{
d_0=B-A=\frac r h,
}
\tag{1}
\]
where
\[
r=C-D,\qquad
j=A_{\rm comp}-B_{\rm comp},\qquad
h=j-r.
\]

This checkpoint proves a much stronger fixed-carry fact:

> In one nonzero exact scalar level \(t\), a fixed exact rational voltage
> \(d_0\) allows only \(M^{o(1)}\) possible native graph gaps \(r=C-D\).

Since one fixed graph gap is a matching in the A05 role-separated simple
graph, the entire fixed-voltage subgraph has maximum degree \(M^{o(1)}\).

Therefore it cannot contain the polynomial-arm common-boundary theta
\[
L=n^{\chi-o(1)}
\]
forced by the maximal superlinear cell.

So the **entire two-level algebraic identity branch is paid**.

## 1. Fixed voltage fixes the exact rational gap ratio

On a clean B04 edge,
\[
d_0=\frac r h,
\qquad
h=j-r.
\]
Thus
\[
j=r+h
=
r\left(1+\frac1{d_0}\right).
\]

Write the exact rational number
\[
\boxed{
\beta:=1+d_0^{-1}=\frac mn
}
\tag{2}
\]
in lowest terms, with
\[
m,n\in\mathbf Z,\qquad
\gcd(m,n)=1,\qquad n\ne0.
\]

Every physical edge on this voltage slice satisfies
\[
\frac jr=\frac mn.
\]
Since \(j,r\) are integers and \(r\ne0\), there is a nonzero integer \(s\)
such that
\[
\boxed{
j=ms,\qquad r=ns.
}
\tag{3}
\]

The sign of \(s,m,n\) is irrelevant; one may normalize \(n>0\).

## 2. The gap scale divides the exact carry

Let
\[
q=P[A_{\rm comp},B_{\rm comp}],
\qquad
q'=P[C,D]
\]
be the two integer cubic divided differences in the native orientation.

Every edge lies on the same exact nonzero level
\[
t=jq-rq'.
\tag{4}
\]

Using (3),
\[
t
=
s(mq-nq').
\]
Therefore
\[
\boxed{s\mid t.}
\tag{5}
\]

This is an exact integer divisibility statement. No first-prime reduction,
height approximation, or incidence theorem is used.

Since \(t\ne0\) has polynomial height in \(M\),
\[
\boxed{
\#\{s:\ s\mid t\}=M^{o(1)}.
}
\tag{6}
\]

Consequently the native graph gap
\[
r=ns
\]
has only
\[
\boxed{M^{o(1)}}
\tag{7}
\]
possible exact integer values on one fixed-\((t,d_0)\) family.

The same conclusion holds for the companion gap \(j=ms\).

## 3. Every fixed graph-gap slice is a matching

A05's physical graph is role-separated and simple, with native edge
\[
D\longrightarrow C.
\]

Fix one exact nonzero graph gap
\[
r=C-D.
\]
Then
\[
\boxed{C=D+r.}
\tag{8}
\]

Thus every left graph root \(D\) has at most one right neighbor in the
fixed-\(r\) slice, and every right graph root \(C\) has at most one left
neighbor.

Hence the fixed-\(r\) simple graph is a matching.

By (7), the fixed-\((t,d_0)\) graph is a union of only \(M^{o(1)}\)
matchings. Therefore
\[
\boxed{
\Delta\bigl(G_{t,d_0}\bigr)\le M^{o(1)}.
}
\tag{9}
\]

This remains true after imposing the first prime, row colors, canonical
labels, A05 selectors, B03/C02 codes, or root privacy: those restrictions
only delete edges.

## 4. A polynomial common-boundary theta is impossible

A common-boundary
\[
\theta_{k,L}
\]
with internally vertex-disjoint arms has \(L\) distinct first edges incident
to its common source vertex and \(L\) distinct last edges incident to its
common terminal vertex.

Therefore
\[
\boxed{
L\le \Delta(G).
}
\tag{10}
\]

On the fixed-voltage graph, (9) gives
\[
L\le M^{o(1)}.
\tag{11}
\]

But A05's maximal-band extraction, even after C01's global full-label
thinning and C02 boundary-code thinning, gives
\[
\boxed{
L=n^{\chi-o(1)}
}
\tag{12}
\]
for some fixed \(\chi>0\).

At the critical scale \(M=n^{2+o(1)}\),
\[
M^{o(1)}=n^{o(1)},
\]
contradicting (11)–(12).

Thus:
\[
\boxed{
\text{no polynomial-arm maximal-band theta can have one fixed exact
edge voltage on all its edges.}
}
\tag{13}
\]

## 5. Closure of the all-even-trace identity branch

The preceding Jacobi trace checkpoint proves that the only complete
algebraic identity component of the \(2k\)-trace phase is the two-level
potential collapse
\[
F(L_i)=A,\qquad F(R_i)=B.
\]

On that branch every native edge has the fixed exact voltage
\[
d_0=B-A.
\]

Equation (13) therefore gives:
\[
\boxed{
\text{the complete algebraic identity branch of every fixed-length Jacobi
trace is absent on the polynomial A05 theta.}
}
\tag{14}
\]

This is stronger than merely showing the character rational function is
nonconstant: the one branch where it is identically trivial is physically
too sparse to contain the required carrier.

## 6. Compatibility with linear controls

This theorem does not claim a fixed exact voltage has sublinear **edge
count** globally.

A union of \(M^{o(1)}\) matchings may contain \(n^{1+o(1)}\) edges, fully
consistent with A08/B08 fixed-direction/linear matching controls.

What is ruled out is precisely the structure needed by the maximal-band
argument: polynomially many internally disjoint arms through the same graph
endpoint.

So the theorem preserves the sharp linear controls while killing the
cycle-rich identity branch.

## 7. Updated equal-voltage theta frontier

After this checkpoint, every pair of theta arms / every fixed even trace
lies in the Jacobi-nondegenerate branch.

Equivalently, for every physical \(2k\)-cycle coming from two arms, there is
at least one coordinate whose complete-field phase is the non-power shifted
ratio
\[
\frac{R(X-a)}{R(X-b)},
\qquad a\ne b.
\]

The remaining issue is solely **incomplete physical support**:
the actual coordinate values form a sparse root-supported subset rather
than the whole field.

No additional algebraic identity branch remains to classify.

## 8. Successor

The equal-voltage program is now reduced to a pure restriction problem:

> On the globally full-label-rainbow, boundary-code-injective theta, prove a
> power saving for the incomplete shifted-ratio character sum on at least
> one nondegenerate coordinate of each two-arm cycle.

The available physical coordinates that may control the subset are the
already-distinct arm boundary code
\[
(\Delta\Psi,\Delta\Sigma,\Delta\Tau)
\]
and the edge package
\[
(a,U;\,h,\Omega).
\]

A counterexample can no longer hide in a complete-field identity or a
fixed-voltage cycle-rich component.

No global STATUS.md or HANDOFF.md edit is made.
