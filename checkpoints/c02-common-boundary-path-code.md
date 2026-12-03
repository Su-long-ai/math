# C02 checkpoint 07 — common-boundary theta has polynomial exact boundary-code spread

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED path-boundary dispersion theorem. Scalar eighth remains open.

Checkpoint 06 proved a subpower rooted fibre for the joint turn code
\[
(J,\Delta\Sigma,\Delta\Tau)
\]
when two records share one graph root.  The same elimination actually gives a
two-anchor theorem: after fixing the two graph roots at the ends of a
root-private path, the exact code from the first edge to the last edge has
subpower fibre.

Applied to A05's polynomial-arm common-boundary theta, this forces
polynomially many distinct exact boundary transition codes across the arms.

## 1. Role notation

On one fixed nonzero exact level \(D\), use the natural record coordinates
\[
(\Sigma,h,\Tau,k)
\]
and the C02 potential
\[
\Psi=\frac{h^4+4\kappa h^2-4Dh}{3}.
\]
For two same-\(D\) records \(q,q'\), write
\[
J=\Psi(q)-\Psi(q'),
\qquad
u=\Sigma'-\Sigma,
\qquad
z=\Tau'-\Tau.
\tag{1}
\]

A graph root can occupy either same-sign role:

- \(\varepsilon=+1\): one endpoint of the positive pair, whose pair sum is
  \[
  S_+=\frac{\Sigma+h}{2};
  \]
- \(\varepsilon=-1\): one endpoint of the negative pair, whose pair sum is
  \[
  S_-=\frac{\Sigma-h}{2}.
  \]

Uniformly,
\[
S_\varepsilon=\frac{\Sigma+\varepsilon h}{2}.
\tag{2}
\]
If the fixed graph root is \(r\), the other endpoint in that same-sign pair
is
\[
c_\varepsilon(q;r)
=
\frac{\Sigma+\varepsilon h}{2}-r.
\tag{3}
\]

## 2. Two rooted incidence equations

Checkpoint 06 gives the exact rooted incidence polynomials
\[
E_+(\Sigma,\Tau;h,D,r)=0,
\qquad
E_-(\Sigma,\Tau;h,D,r)=0,
\]
each cubic in \(\Sigma\) and linear in \(\Tau\).

The \(\Tau\)-coefficients are respectively
\[
-6(\Sigma-h),\qquad -6(\Sigma+h),
\tag{4}
\]
which are nonzero on the positive physical tail.

Fix two graph roots
\[
r_0,\qquad r_1
\]
and their prescribed roles
\[
\varepsilon_0,\varepsilon_1\in\{+1,-1\}.
\]
Let \(q\) contain \(r_0\) in role \(\varepsilon_0\), and let \(q'\) contain
\(r_1\) in role \(\varepsilon_1\).

Impose the exact shift data
\[
\Sigma'=\Sigma+u,\qquad
\Tau'=\Tau+z.
\]
Eliminate \(\Tau\) between the appropriate two rooted equations.  The
resultant is a cubic in \(\Sigma\).  Direct expansion gives its leading
coefficient, up to a nonzero sign, as
\[
\boxed{
36\Big(
u+\varepsilon_1h'-\varepsilon_0h
-2(r_1-r_0)
\Big).
}
\tag{5}
\]

The four role choices reproduce:

\[
\begin{array}{c|c}
(\varepsilon_0,\varepsilon_1) & \text{leading zero condition}\\
\hline
(+,+) & u+h'-h=2(r_1-r_0),\\
(+,-) & u-h'-h=2(r_1-r_0),\\
(-,+) & u+h'+h=2(r_1-r_0),\\
(-,-) & u-h'+h=2(r_1-r_0).
\end{array}
\tag{6}
\]

## 3. The only cubic degeneration is a repeated companion root

By (3),
\[
\begin{aligned}
c_{\varepsilon_1}(q';r_1)
-
c_{\varepsilon_0}(q;r_0)
&=
\frac{
u+\varepsilon_1h'-\varepsilon_0h
}{2}
-(r_1-r_0).
\end{aligned}
\tag{7}
\]

Therefore the leading coefficient in (5) vanishes **if and only if**
\[
\boxed{
c_{\varepsilon_1}(q';r_1)
=
c_{\varepsilon_0}(q;r_0).
}
\tag{8}
\]

So the only degree-drop mechanism is exact equality of the non-anchor
same-sign companion root.

On a root-private pair of distinct path edges, (8) is forbidden unless that
root is one of the explicitly intended graph overlaps.  For the first and
last edges of an A05 theta arm, their fixed anchors are the common boundary
roots; any additional equality (8) is forbidden by the theta's conflict-free
root privacy.  The length-two case is also safe: the intended middle graph
root has the opposite graph role, while (8) identifies the same-sign
companion endpoint.

Hence the elimination cubic is nonzero on every root-private arm.

## 4. Fixed boundary code has subpower fibre

Fix
\[
D\ne0,\qquad
J\ne0,\qquad
u,z,\qquad
r_0,r_1,\qquad
\varepsilon_0,\varepsilon_1.
\]

As before,
\[
\delta=h-h'\mid3J,
\]
and for each divisor \(\delta\) the exact potential-difference relation is a
cubic in \(h\).  Thus there are only
\[
M^{o(1)}
\]
possible defect pairs \((h,h')\).

For one such pair, Sections 2--3 leave at most three values of \(\Sigma\),
then (4) fixes \(\Tau\).  Equation
\[
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h
\]
fixes \(k\), and A02's natural-coordinate theorem gives at most four ordered
physical lifts for each record.

Therefore
\[
\boxed{
\#\left\{
(q,q'):
\begin{array}{l}
D(q)=D(q')=D,\quad
(\Psi(q)-\Psi(q'),\Sigma'-\Sigma,\Tau'-\Tau)=(J,u,z),\\
q\ni r_0\text{ in role }\varepsilon_0,\quad
q'\ni r_1\text{ in role }\varepsilon_1,\\
q,q'\text{ root-private outside the intended graph overlaps}
\end{array}
\right\}
\le M^{o(1)}.
}
\tag{9}
\]

No first-prime, row, B03, or A02 label is discarded; imposing them only
decreases the fibre.

The \(J=0\) boundary code is a separate already-paid resonance sector and is
not needed for the dispersion conclusion below.

## 5. Polynomial-arm theta consequence

Use A05's
\`a05-polynomial-arm-common-boundary-theta.md\`.
It supplies, inside one fixed exact selector cell
\[
(p,t,T,\eta),
\]
a conflict-free
\[
\theta_{k,L}
\]
with
\[
L=n^{\chi-o(1)}
\]
arms of fixed length \(k\), all joining the same two physical graph roots
\[
r_0,r_1.
\]

The theta is root-private outside those two boundary roots, and all edge
records lie on the same nonzero exact level \(D=t\).

For one oriented arm \(\mathcal P\), let \(q_{\rm in}(\mathcal P)\) be its
first edge record and \(q_{\rm out}(\mathcal P)\) its last edge record.
Define the **boundary transition code**
\[
\boxed{
\mathfrak B(\mathcal P)
=
\left(
\Psi(q_{\rm in})-\Psi(q_{\rm out}),
\Sigma(q_{\rm out})-\Sigma(q_{\rm in}),
\Tau(q_{\rm out})-\Tau(q_{\rm in})
\right).
}
\tag{10}
\]

The start/end graph roles are fixed by the bipartite orientation.
Equation (9) says that one nonzero-\(J\) value of \(\mathfrak B\) is used by
at most \(M^{o(1)}\) ordered first/last edge pairs.  Distinct theta arms
cannot have the same first edge or the same last edge, because that would
share an internal graph vertex immediately next to a common boundary.

After deleting the already-paid \(J=0\) boundary sector whenever necessary,
\[
\boxed{
\#\{\mathfrak B(\mathcal P_i):1\le i\le L\}
\ge
L\,M^{-o(1)}
=
n^{\chi-o(1)}.
}
\tag{11}
\]

Thus the common-boundary theta carries polynomial exact path-boundary
dispersion.

## 6. Telescoping interpretation

Let
\[
\mathcal C(q)=(\Psi(q),\Sigma(q),\Tau(q)).
\]
Then
\[
\mathfrak B(\mathcal P)
=
\mathcal C(q_{\rm out})-\mathcal C(q_{\rm in})
\]
up to the sign convention on the first component.

Equivalently, if the arm edges are
\[
q_1,\ldots,q_k,
\]
then
\[
\mathfrak B(\mathcal P)
=
\sum_{i=1}^{k-1}
\bigl(\mathcal C(q_{i+1})-\mathcal C(q_i)\bigr).
\tag{12}
\]

So the boundary code is an exact linear projection of the full sequence of
C02 turn codes.  Polynomial spread of \(\mathfrak B\) therefore forces
polynomial spread of the exact turn-vector family on the theta.

B03's fixed-length path theorem can retain its own exact turn vector
simultaneously; the present code adds no power multiplicity.

## 7. What this does not prove

The boundary code is still built from an edge potential:
it is **not** a nontrivial cycle holonomy.  Two arms with different
\(\mathfrak B\) do not automatically have different B04 all-unity voltages,
and (11) alone does not rule out the nontrivial multiplier-resonance branch.

Therefore this checkpoint solves the "many paths but no exact arithmetic
spread" problem for one concrete exact code, but not the final return-map
problem.

## 8. Successor

The highest-value next step is now a finite algebraic interface:

> On two common-boundary arms with different \(\mathfrak B\), express the
> B04 all-unity voltage equality or one of the six nontrivial multiplier
> resonance conditions as a bounded-degree hypersurface in the combined
> B03/C02 turn data.  Then use B03 finite-menu avoidance together with
> (11), or exhibit an explicit component on which the B04 condition is
> identically satisfied.

This is more precise than asking for another path extraction: the theta and
polynomial exact boundary-code spread are now both available.
