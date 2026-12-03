# C02 checkpoint 06 — rooted joint turn code has subpower clean fibre

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED local transition theorem. Scalar eighth remains open.

This continues the root-private/A02 bridge.  The joint C02/A02 difference code
\[
\lambda(q,q')
=
\bigl(J(q,q'),\Delta\Sigma,\Delta\Tau\bigr)
\]
is not only nearly injective after one record is fixed.  On a fixed nonzero
exact level, it has **subpower physical fibre even when only the shared graph
root and its role are fixed**, provided the two records form a clean
role-separated turn.

This is the local statement needed before the code can be used in a
root-private path extraction.

## 1. Natural coordinates on one exact level

Write a record in A02's sign convention
\[
q=(x,y,z,w),\qquad (+,-,-,+),
\]
and put
\[
\Sigma=x+y+z+w,
\qquad
h=x-y-z+w,
\]
\[
\Tau=x^2+y^2+z^2+w^2,
\qquad
k=x^2-y^2-z^2+w^2.
\]
For
\[
P_\kappa(X)=X^3+\kappa X
\]
the exact signed level is
\[
D=P_\kappa(x)-P_\kappa(y)-P_\kappa(z)+P_\kappa(w).
\]
A02's natural-coordinate identity becomes
\[
\boxed{
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
}
\tag{1}
\]
On the retained positive tail \(\Sigma>0\), prescribed
\[
(D,\Sigma,h,\Tau)
\]
therefore fixes \(k\), and
\[
(\Sigma,h,\Tau,k)
\]
has at most four ordered physical realizations.

The same record has the C02 potential
\[
\Psi(q)=4R(q)-k(q)^2
=
\frac{h^4+4\kappa h^2-4Dh}{3}.
\tag{2}
\]
For two same-\(D\) records put
\[
J=\Psi(q)-\Psi(q'),\qquad
u=\Sigma'-\Sigma,\qquad
z=\Tau'-\Tau.
\tag{3}
\]

For \(J\ne0\), checkpoint 02 gives
\[
\delta:=h-h'\mid3J,
\tag{4}
\]
and, after \(\delta\) is fixed, the exact relation
\[
\frac{3J}{\delta}
=
(h+h')(h^2+h'^2+4\kappa)-4D
\tag{5}
\]
is a genuine cubic in \(h\).  Hence
\[
\boxed{
(D,J)\text{ fixed},\quad J\ne0
\Longrightarrow
\#\{(h,h')\}=M^{o(1)}.
}
\tag{6}
\]

## 2. Incidence equation for a fixed negative-role graph root

Assume a physical root \(r\) occupies one of the negative slots \(y,z\).
The negative same-sign pair has sum
\[
S_-=\frac{\Sigma-h}{2}.
\]
If one endpoint is \(r\), its square sum is
\[
Q_-
=
r^2+(S_--r)^2.
\]
Since
\[
k=\Tau-2Q_-,
\]
substitution into (1) gives the exact incidence equation
\[
\boxed{
\begin{aligned}
E_-(\Sigma,\Tau;h,D,r)
={}&
8D+3\Sigma^3-3\Sigma^2h-12\Sigma^2r-6\Sigma\Tau\\
&+3\Sigma h^2+12\Sigma hr+24\Sigma r^2
-6\Tau h+h^3-8\kappa h
=0.
\end{aligned}
}
\tag{7}
\]
It is linear in \(\Tau\), with coefficient
\[
-6(\Sigma+h)=-12(x+w)\ne0
\tag{8}
\]
on the positive physical tail.

Now let \(q,q'\) share the same negative-role root \(r\), and impose the
shift data
\[
\Sigma'=\Sigma+u,\qquad
\Tau'=\Tau+z.
\]
Eliminate \(\Tau\) between
\[
E_-(\Sigma,\Tau;h,D,r)=0
\]
and
\[
E_-(\Sigma+u,\Tau+z;h',D,r)=0.
\]
Because both equations are linear in \(\Tau\), the elimination polynomial
is a cubic in \(\Sigma\).  Its leading coefficient is, up to the irrelevant
nonzero sign,
\[
\boxed{
36\,(u+h-h').
}
\tag{9}
\]

If this coefficient vanishes, then
\[
u=h'-h,
\]
so
\[
\Sigma-h
=
\Sigma+u-h'.
\]
Thus the two negative same-sign pair sums are equal.  Since the two records
already share one negative endpoint \(r\), their *other* negative endpoint is
also equal.

Therefore, on a clean role-separated two-edge turn, where adjacent records
are allowed to share only the intended graph root, the exceptional case in
(9) is impossible.

Hence the elimination polynomial is genuinely cubic, so there are at most
three values of \(\Sigma\), and then (8) fixes \(\Tau\) uniquely.

## 3. Positive-role graph root

The positive same-sign pair has
\[
S_+=\frac{\Sigma+h}{2}.
\]
Repeating the calculation with a fixed positive endpoint \(r\) gives,
after multiplying by a harmless sign,
\[
\boxed{
\begin{aligned}
E_+(\Sigma,\Tau;h,D,r)
={}&
-8D+3\Sigma^3+3\Sigma^2h-12\Sigma^2r-6\Sigma\Tau\\
&+3\Sigma h^2-12\Sigma hr+24\Sigma r^2
+6\Tau h-h^3+8\kappa h
=0.
\end{aligned}
}
\tag{10}
\]
The coefficient of \(\Tau\) is
\[
-6(\Sigma-h)=-12(y+z)\ne0.
\tag{11}
\]

Eliminating \(\Tau\) from the two shifted equations gives a cubic in
\(\Sigma\) whose leading coefficient is
\[
\boxed{
36\,(h-h'-u).
}
\tag{12}
\]
If it vanishes, then
\[
u=h-h',
\]
equivalently
\[
\Sigma+h
=
\Sigma+u+h'.
\]
The two positive same-sign pair sums coincide.  With the shared positive
endpoint \(r\), the other positive endpoint also coincides, again forbidden
on a clean role-separated turn.

Thus this cubic is nonzero as well.

## 4. Rooted clean-turn fibre theorem

Fix
\[
D\ne0,\qquad J\ne0,\qquad u,\qquad z,
\]
a physical root \(r\), and one prescribed graph role (positive or negative).

By (6), there are only \(M^{o(1)}\) possible defect pairs \((h,h')\).
For each one, Sections 2--3 give at most three choices of \(\Sigma\), then a
unique \(\Tau\).  Equation (1) fixes \(k\), and A02's natural-coordinate
fibre theorem gives at most four ordered realizations of each record.

Therefore
\[
\boxed{
\#\left\{
(q,q'):
\begin{array}{l}
D(q)=D(q')=D,\quad
\lambda(q,q')=(J,u,z),\\
q,q'\text{ share }r\text{ in the prescribed graph role},\\
q,q'\text{ otherwise clean/root-private}
\end{array}
\right\}
\le M^{o(1)}.
}
\tag{13}
\]

The constant before the divisor factor is absolute.  Endpoint-disjointness
away from \(r\), first-prime conditions, row labels, A02 codes, and exact
lift labels only thin the fibre.

## 5. A simpler fixed-edge feature is globally bounded-fibre

On one fixed exact level \(D\), define
\[
\mathcal C(q)
=
\bigl(\Psi(q),\Sigma(q),\Tau(q)\bigr).
\tag{14}
\]
For prescribed \(D,\Psi\), equation (2) is quartic in \(h\), so there are at
most four \(h\)'s.  For each \(h\), prescribed \((\Sigma,\Tau)\) fixes \(k\)
by (1), and A02 gives at most four ordered records.  Hence
\[
\boxed{
\#\{q:D(q)=D,\ \mathcal C(q)=c\}\le16.
}
\tag{15}
\]

Thus \(\mathcal C\) may be inserted as an ordinary edge colour in a
fixed-\(D\) A05 graph at constant global multiplicity.  Its turn difference
is exactly
\[
\mathcal C(q')-\mathcal C(q)
=
(-J,u,z)
\]
up to the sign convention for \(J\).

## 6. Scope: the turn code is a coboundary, not a holonomy

The local theorem (13) is useful for conflict/path extraction, but
\[
J=\Psi(q)-\Psi(q'),\qquad
u=\Sigma'-\Sigma,\qquad
z=\Tau'-\Tau
\]
are all differences of single-edge features.  Therefore their signed sum
around every closed record cycle is zero.

So this checkpoint does **not** manufacture a new cycle phase.  In
particular it cannot replace B04's non-coboundary all-unity voltage.

What it does prove is that the simultaneous broad C02/A02 dispersion can be
carried through a clean path with subpower rooted turn multiplicity.

## 7. Interface with A05/B03

A05's role-separated graph uses the \(x\)- and \(y\)-classes as its two graph
parts.  At an \(x\)-vertex, every incident selected edge contains that root
in the same positive slot; at a \(y\)-vertex, every incident selected edge
contains it in the same negative slot.  Therefore Sections 2--4 apply
directly to clean adjacent A05 edges.

This permits either of the following without a power loss:

1. add the single-edge colour \(\mathcal C=(\Psi,\Sigma,\Tau)\) to the
   existing A05 conflict palette; or
2. in a prescribed-turn/path extraction, retain
   \(\lambda=(J,\Delta\Sigma,\Delta\Tau)\) as a turn code with
   \(M^{o(1)}\) rooted local fibre.

B03 then supplies near-injectivity of the full exact turn vector for a
fixed-length clean path.

## 8. Successor

The raw C02 side is now rigid enough.  The live bottleneck is the weighted
transport already isolated in checkpoint 05:

> transfer a polynomial fraction of the root-private same-four-sum star and
> its broad exact-level/A02-code support into the genuine A01 first-prime
> decomposition while preserving \(1/(N_gN_h)\).

The correct downstream state is C04's canonical two-representative code,
not an anchor-free single B03 label.  If the transport lands in one
fixed-\((p,t)\) A05 cell, (13)--(15) can be added to the existing
root-private cycle/theta extraction at subpower cost.

No scalar-eighth closure is claimed.
