# Fixed-outer center rank drop: fold points keep the joint \(p^{-1}\) Bessel bound

**Status: PROVED fold/quasi-finite refinement. The only local obstruction is now a deeper cusp/contracted critical locus. Scalar eighth remains OPEN.**

Continue from

- \`notes/integrator-center-score-two-port-generic-rank.md\`;
- \`checkpoints/adversarial-verifier-fixed-outer-rank-drop-schwartz-zippel.md\`;
- \`notes/b09-a02-fixed-outer-rank-drop-normalization-gate.md\`;
- \`notes/main-fixed-outer-joint-center-bessel.md\`.

Fix one actual outer pair and one deterministic role cell.  The genuine center
map is

\[
\Phi=(C,Z,Q):
(X,j_1,j_2)\dashrightarrow
\mathbf A^2\times\mathbf G_m.
\]

The previous theorem uses the open set where

\[
\det D\Phi\ne0.
\]

That is unnecessarily restrictive.

A rank-two critical point is still harmless whenever the one-dimensional
kernel of \(D\Phi\) crosses the critical hypersurface transversely.  At such
an ordinary **fold** point, a positive-dimensional fibre of \(\Phi\) is
impossible: any fibre curve would have to lie in the critical hypersurface,
but its tangent is the kernel direction, which is transverse to that
hypersurface.

Consequently fixed \((C,Z,Q)\) still has \(O_P(1)\) physical center
multiplicity on the full **generic + fold** locus.  The Hilbert-valued joint
center transform therefore keeps the same normalized

\[
\boxed{M^{o(1)}p^{-1}}
\]

Bessel bound there.

The remaining local obstruction is no longer the entire Jacobian
hypersurface.  It is the explicit deeper algebraic set where the Jacobian
kernel is tangent to the critical divisor (including rank \(\le1\)).  In
cleared polynomial coordinates it is cut out by

\[
\boxed{
F=G_1=G_2=G_3=0.
}
\]

A finite-field regression finds ordinary folds for the repository's
degree-28 specialization at seven good primes, proving that this refinement
is non-vacuous and that the fold certificate is not a formal identity.

No uniform codimension-two claim for every outer specialization is made
here.  A whole critical component can still be totally contracted on an
exceptional outer specialization; that is now the precise next algebraic
inverse.

---

## 1. Polynomial differential matrix on the live chart

Fix literal target chords

\[
d_1=(A,V),
\qquad
d_2=(B,W).
\]

The center coordinates are

\[
x=(X,j_1,j_2).
\]

Write the rational labels as

\[
Z=\frac{Z_n}{Z_d},
\qquad
Q=\frac{Q_n}{Q_d}.
\]

On the live denominator chart define the polynomial differential rows

\[
R_C=\nabla C,
\]

\[
R_Z
=
Z_d\nabla Z_n-Z_n\nabla Z_d,
\]

\[
R_Q
=
Q_d\nabla Q_n-Q_n\nabla Q_d.
\]

Put

\[
\boxed{
M(x;d_1,d_2)
=
\begin{pmatrix}
R_C\\
R_Z\\
R_Q
\end{pmatrix}.
}
\tag{1}
\]

On the live chart, \(R_Z\) and \(R_Q\) are nonzero scalar multiples of
\(\nabla Z\) and \(\nabla Q\).  Hence

\[
\ker M=\ker D\Phi,
\qquad
\rank M=\rank D\Phi.
\tag{2}
\]

The cleared critical determinant is

\[
\boxed{
F=\det M.
}
\tag{3}
\]

It is one fixed bounded-degree polynomial in the three center variables and
the four actual outer roots.  Main/verifier already proves

\[
F\not\equiv0.
\]

---

## 2. The ordinary fold condition

Let \(x_0\) be a live point with

\[
F(x_0)=0,
\qquad
\rank M(x_0)=2.
\]

Then

\[
\ker M(x_0)=\langle v\rangle
\]

is one-dimensional.

Call \(x_0\) an ordinary fold when

\[
\boxed{
dF_{x_0}(v)
=
\nabla F(x_0)\cdot v
\ne0.
}
\tag{4}
\]

Equation (4) says exactly that the kernel direction is transverse to the
critical hypersurface \(F=0\).

The condition is invariant under the harmless live denominator row scalings.
Indeed, if another cleared determinant is

\[
\widetilde F=uF
\]

with \(u(x_0)\ne0\), then on \(F(x_0)=0\),

\[
d\widetilde F_{x_0}(v)
=
u(x_0)dF_{x_0}(v).
\]

So fold versus deep criticality does not depend on the chosen clearing.

---

## 3. A fibre curve cannot pass through a fold point

Fix a label value

\[
y_0=(c_0,z_0,q_0).
\]

Suppose, for contradiction, that a positive-dimensional irreducible fibre
component

\[
\Gamma
\subset
\Phi^{-1}(y_0)
\]

passes through a smooth fold point \(x_0\).

At every smooth point of \(\Gamma\),

\[
D\Phi(T\Gamma)=0.
\]

Hence

\[
\rank D\Phi\le2
\]

along a dense open subset of \(\Gamma\).  Therefore

\[
F=0
\]

identically on \(\Gamma\), and

\[
T_{x_0}\Gamma
\subset
T_{x_0}\{F=0\}.
\tag{5}
\]

But at the rank-two point \(x_0\),

\[
T_{x_0}\Gamma
\subset
\ker D\Phi(x_0)
=
\langle v\rangle.
\tag{6}
\]

Since \(\Gamma\) is positive-dimensional, (6) forces its tangent direction
to be \(v\).

Fold transversality (4) says

\[
v\notin T_{x_0}\{F=0\},
\]

contradicting (5).

Thus

\[
\boxed{
\text{no positive-dimensional fibre of }\Phi
\text{ meets the fold locus.}
}
\tag{7}
\]

This is the exact point missed by treating every Jacobian zero as a bad
centre.

---

## 4. Uniform bounded fibre on generic + fold points

For fixed

\[
(C,Z,Q)=(c_0,z_0,q_0)
\]

the three rational equations

\[
C=c_0,\qquad Z=z_0,\qquad Q=q_0
\]

become, after clearing the already-fixed live denominators, three
bounded-degree polynomial equations in

\[
(X,j_1,j_2).
\]

Every point on the generic locus \(F\ne0\) is isolated.

By (7), every point on the fold locus is also isolated.

Bézout bounds the total number of isolated points of the fixed-label system,
even if some other components are positive-dimensional.  Therefore

\[
\boxed{
\#\{
\text{generic or fold physical centers with fixed }(C,Z,Q)
\}
\le O_P(1)
}
\tag{8}
\]

at the residue level.

Restoring the exact center level, row provenance and finite role data costs
only the existing \(M^{o(1)}\):

\[
\boxed{
\#\{
r\text{ generic/fold}:
(C_r,Z_r,Q_r)=(c,z,q)
\}
\le M^{o(1)}.
}
\tag{9}
\]

---

## 5. Algebraic description of the deep critical locus

The fold condition can be written without choosing a kernel vector.

On

\[
F=\det M=0,
\]

the adjugate identity gives

\[
M\,\operatorname{adj}(M)=0.
\]

Hence every column of \(\operatorname{adj}(M)\) lies in \(\ker M\).

Define the three bounded-degree polynomials

\[
\boxed{
G_j
=
\nabla F\cdot
\bigl(\operatorname{adj}(M)e_j\bigr),
\qquad
j=1,2,3.
}
\tag{10}
\]

At a rank-two point, \(\operatorname{adj}(M)\) has rank one, so at least one
of its columns is a nonzero kernel vector.  Therefore

\[
F=0,\quad \rank M=2
\]

is a fold point iff

\[
(G_1,G_2,G_3)\ne(0,0,0).
\tag{11}
\]

If

\[
\rank M\le1,
\]

then

\[
\operatorname{adj}(M)=0,
\]

so all three \(G_j\) vanish automatically.

Thus every non-fold critical point belongs to

\[
\boxed{
\mathcal D_{\rm deep}
=
\{F=G_1=G_2=G_3=0\}.
}
\tag{12}
\]

This single algebraic set includes

- rank-one / rank-zero centers;
- rank-two centers whose kernel is tangent to the critical divisor;
- repeated-factor critical components for which the chosen cleared
  determinant has vanishing transverse derivative.

The last inclusion is deliberate: it makes (12) a safe overcount rather
than silently assuming squarefreeness.

---

## 6. Joint Bessel bound extends across every fold

Take arbitrary Hilbert-valued physical coefficients \(a_r\) supported on
the generic + fold center locus for one fixed actual outer pair.

Define

\[
T_{\gamma,\xi,\chi}
=
\sum_r
a_r
e_p(\gamma C_r+\xi Z_r)
\chi(Q_r).
\]

Equation (9) is exactly the fibre hypothesis used in
\`notes/main-fixed-outer-joint-center-bessel.md\`.

Hence the same joint Parseval calculation gives

\[
\boxed{
\frac1p
\sum_{\gamma}
\sum_{\xi,\chi}
\left\|
\frac{
T_{\gamma,\xi,\chi}
}{
p\sqrt{p-1}
}
\right\|^2
\le
\frac{M^{o(1)}}p
\sum_r\|a_r\|^2.
}
\tag{13}
\]

Actual ordered outer pairs may again be retained as an orthogonal direct-sum
coordinate, so (13) sums over all fixed-outer generic/fold blocks without a
triangle inequality.

Therefore the fixed-outer local spectral obstruction has now shrunk from

\[
\boxed{F=0}
\]

to

\[
\boxed{\mathcal D_{\rm deep}.}
\tag{14}
\]

---

## 7. Interpretation of an all-deep critical component

Suppose one irreducible component

\[
Y\subset\{F=0\}
\]

has generic rank two and satisfies

\[
G_1=G_2=G_3=0
\]

identically.

Then the one-dimensional kernel distribution of \(D\Phi\) is tangent to
\(Y\) at its generic smooth points.

Along an integral leaf of this kernel distribution,

\[
dC=dZ=dQ=0.
\]

So \(\Phi|_Y\) is not generically finite in the kernel direction: \(Y\)
carries a positive-dimensional family of center states contracted by the
same physical \((C,Z,Q)\) map.

Thus an all-deep divisor is not a vague Jacobian exception.  It is a genuine

\[
\boxed{
\text{contracted fixed-outer center carrier}.
}
\tag{15}
\]

This is the exact arithmetic object which must be classified or paid next.

---

## 8. Finite-field fold witnesses

The regression

\[
\texttt{experiments/check\_main\_fixed\_outer\_center\_folds.py}
\]

uses the repository's standard specialization

\[
\kappa=1,
\qquad
(A,V)=(11,7),
\qquad
(B,W)=(13,9).
\]

For the live rational center map it verifies, at the good primes

\[
31,37,41,43,47,53,59,
\]

explicit center points satisfying

\[
\det D\Phi=0,
\qquad
\rank D\Phi=2,
\qquad
D_v(\det D\Phi)\ne0
\]

for the recovered kernel vector \(v\).

On a live chart the rational determinant differs from the cleared
polynomial determinant only by a nonzero unit, so these are genuine fold
witnesses for the cleared critical geometry as well.

The calculation is only a regression / non-vacuity witness.  It does not
replace the algebraic proof of Sections 2--6 and it does not assert that
every outer specialization has a fold.

---

## 9. Exact remaining split

The fixed-outer center branch is now:

### A. Generic

\[
F\ne0.
\]

Bounded \((C,Z,Q)\) fibre and joint \(p^{-1}\) Bessel: paid.

### B. Ordinary fold

\[
F=0,
\qquad
(G_1,G_2,G_3)\ne0.
\]

Still bounded \((C,Z,Q)\) fibre and the same joint \(p^{-1}\) Bessel: paid.

### C. Deep critical

\[
F=G_1=G_2=G_3=0.
\]

This is the only live fixed-outer local obstruction.

### D. Standard denominator / role degeneracies

Already tracked as separate bounded-degree physical carriers.

Hence no future argument should discard the entire Jacobian-zero
hypersurface or spend another round proving only a generic Jacobian.

---

## 10. Highest-value successor

The next theorem should attack \(\mathcal D_{\rm deep}\), not \(F=0\) as a
whole.

Two outcomes are useful.

1. **No contracted divisor on physical outer data.**  
   Show that for every live outer specialization, no irreducible
   codimension-one component of \(F=0\) lies inside all \(G_j=0\).
   Then the deep locus has source codimension at least two, and only
   lower-dimensional modular center carriers remain.

2. **Classify the contracted divisor.**  
   If an all-deep component exists, derive its fixed-outer arithmetic
   relation and route a power-rich physical realization to an existing
   exact/cross-prime carrier payment.

A mere second global Schwartz--Zippel count is not enough: one selected
root-private \(K\)-book can still concentrate on a lower-dimensional
modular carrier.  The gain must be book-local or must convert a contracted
component into an already-paid exact structure.

---

## 11. Verdict

**PROVED**

\[
\boxed{
\text{generic + ordinary fold fixed-outer centers}
\Longrightarrow
M^{o(1)}p^{-1}
\text{ joint Bessel bound}.
}
\]

The old rank-drop hypersurface is too large a description of the residual.

**ONLY LIVE LOCAL CENTER OBSTRUCTION**

\[
\boxed{
F=G_1=G_2=G_3=0
}
\]

plus the already-separated denominator/role carriers.

The unrestricted scalar theorem remains open, but the fixed-outer
rank-drop problem has been reduced from an arbitrary critical hypersurface
to an explicit contracted/cusp locus.


---

## 12. Regression status

GitHub Actions **Integrator support regressions** run

\[
\texttt{47237926475}
\]

completed successfully on this branch.  The fold step printed live witnesses
at seven good primes; for example at \(p=31\),

\[
(X,j_1,j_2)=(0,1,15),
\qquad
v=(4,11,19),
\qquad
D_v(\det D\Phi)=21\ne0.
\]

The workflow also reran the existing positive-to-nonprincipal normalization
regression successfully.  These checks certify the finite formulas and
witnesses only; the fold/quasi-finite argument above is the proof.
