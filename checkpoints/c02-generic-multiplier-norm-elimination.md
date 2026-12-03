# C02 checkpoint 39 — generic B04 multiplier-norm lane is zero-dimensional after (h,t,Omega)

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED bounded-degree generic reduction. The exceptional parameter locus remains to be classified. Scalar eighth remains open.

Checkpoint 38 shows that a full canonical label fixes the B04 multiplier
shape up to constant ambiguity.  The next question is stronger and is the
one needed by the cube-product prefix frontier:

> if the physical/rainbow invariants \((h,t,\Omega)\) are fixed, does one
> prescribed multiplier norm \(P_0\) leave only \(O(1)\) directions?

The answer is **yes away from a proper bounded-degree algebraic parameter
locus**.

More precisely, over any field of characteristic different from \(2,3\),
on the generic B04 chart
\[
h\,r\,(r+h)(2r+h)\ne0,
\]
the physical edge equations with fixed
\[
(h,t,\Omega,\kappa,P_0)
\]
and prescribed B04 multiplier product
\[
P_{\rm mult}=P_0
\]
form a zero-dimensional system of absolute bounded degree unless the
parameter tuple belongs to a proper algebraic exceptional set
\[
\boxed{\mathcal E_{\rm norm}.}
\tag{1}
\]

The exceptional set is defined effectively by a finite list of coefficients
of an elimination polynomial; all degrees are absolute.

Thus the generic norm lanes
\[
P_1=P_2,\qquad P_1P_3=1
\]
from the inert-prime cube-twist trichotomy are already constant-fibre after
the first edge fixes \(P_0\), except when the second edge's physical
\((h,t,\Omega)\)-data lie on \(\mathcal E_{\rm norm}\).

The important new point is that \(\mathcal E_{\rm norm}\) is **proper**:
the norm relation is not an identity of the physical one-parameter edge
family.

## 1. Eliminate the exact divided differences

Use checkpoint 38 notation:
\[
j=r+h,
\]
\[
t=jq-rq',
\qquad
\Omega=jq'-rq.
\]

On
\[
h(2r+h)\ne0,
\]
\[
j^2-r^2=h(2r+h)
\]
and
\[
\boxed{
q(r)=\frac{(r+h)t+r\Omega}{h(2r+h)},
}
\tag{2}
\]
\[
\boxed{
q'(r)=\frac{rt+(r+h)\Omega}{h(2r+h)}.
}
\tag{3}
\]

Let
\[
D
\]
be the graph basepoint and
\[
L=\frac{B-D}{r}
\]
the B04 shape coordinate, so
\[
C=D+r,\qquad
B=D+Lr,\qquad
A=D+Lr+r+h.
\]

The two divided-difference equations are
\[
q'
=
3D^2+3rD+r^2+\kappa,
\tag{4}
\]
\[
q
=
3(D+Lr)^2
+3(r+h)(D+Lr)
+(r+h)^2+\kappa.
\tag{5}
\]

Clear the common denominator
\[
\Delta_r=h(2r+h).
\]

Define
\[
\boxed{
F_1(r,D)
=
\Delta_r(3D^2+3rD+r^2+\kappa)
-\bigl(rt+(r+h)\Omega\bigr),
}
\tag{6}
\]
and
\[
\boxed{
\begin{aligned}
F_2(r,D,L)
={}&
\Delta_r\bigl(
3(D+Lr)^2
+3(r+h)(D+Lr)\\
&\qquad +(r+h)^2+\kappa
\bigr)
-\bigl((r+h)t+r\Omega\bigr).
\end{aligned}
}
\tag{7}
\]

Every live physical edge with fixed \((h,t,\Omega)\) satisfies
\[
F_1=F_2=0.
\]

The total degrees obey
\[
\boxed{\deg F_1\le3,\qquad \deg F_2\le5.}
\tag{8}
\]

## 2. Multiplier product equation

For shape
\[
\alpha=\frac{r+h}{r},
\]
the B04 leading-multiplier coefficient is
\[
A_2(\alpha,L)
=
3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

It is useful to clear the \(r^3\) denominator:
\[
\boxed{
\mathcal A(r,L)
=
3(r+h)r^2L^2
+3(r+h)^2rL
+(r+h)^3-r^3.
}
\tag{9}
\]

The multiplier product is
\[
P_{\rm mult}
=
\frac{A_2(\alpha,L-1)}
     {A_2(\alpha,L)}.
\]
Hence the prescribed norm
\[
P_{\rm mult}=P_0
\]
is exactly
\[
\boxed{
F_3(r,L)
=
\mathcal A(r,L-1)
-P_0\mathcal A(r,L)
=0.
}
\tag{10}
\]

Here
\[
\deg_LF_3\le2,\qquad \deg_rF_3\le3,
\qquad \deg F_3\le5.
\tag{11}
\]

### No vertical L-line on the live chart

For one fixed live \(r\), equivalently fixed
\[
\alpha\ne0,1,
\]
the rational function
\[
L\mapsto P_{\rm mult}(\alpha,L)
\]
is nonconstant.

Indeed, if
\[
A_2(\alpha,L-1)\equiv cA_2(\alpha,L)
\]
as polynomials in \(L\), comparison of the leading \(L^2\)-coefficient gives
\[
c=1.
\]
But then
\[
A_2(\alpha,L-1)-A_2(\alpha,L)
\]
has \(L\)-coefficient
\[
-6\alpha\ne0.
\]
Contradiction.

Therefore
\[
\boxed{
F_3(r,\cdot)\not\equiv0
}
\tag{12}
\]
for every live \(r\).  Each fixed direction has at most two \(L\)-values on
one norm lane.

This rules out the only possible vertical positive-dimensional component.

## 3. Effective elimination

Eliminate \(D\):
\[
\boxed{
R(r,L)
=
\operatorname{Res}_D(F_1,F_2).
}
\tag{13}
\]

Both \(F_1,F_2\) are quadratic in \(D\).  A crude bidegree ledger gives
\[
\boxed{
\deg_LR\le4,\qquad
\deg_rR\le12.
}
\tag{14}
\]

If \(R\equiv0\) for a parameter tuple, put that tuple into the exceptional
set.

Otherwise eliminate \(L\):
\[
\boxed{
H(r)
=
\operatorname{Res}_L(R,F_3).
}
\tag{15}
\]

By (11),(14),
\[
\boxed{
\deg_rH\le
2\cdot12+4\cdot3
=36.
}
\tag{16}
\]

If
\[
H\not\equiv0,
\]
every live solution has
\[
H(r)=0,
\]
so there are at most \(36\) possible exact graph gaps \(r\).

For each such \(r\):
- \(F_3(r,L)=0\) leaves at most two \(L\)'s by (12);
- \(F_1(r,D)=0\) leaves at most two \(D\)'s.

Therefore one may take the crude absolute physical-shape bound
\[
\boxed{
\#\{(r,L,D)\}\le144
}
\tag{17}
\]
whenever \(H\not\equiv0\).

The constant is not optimized.

## 4. The exceptional parameter set

The coefficients of
\[
R(r,L)
\]
and
\[
H(r)
\]
are polynomial expressions of bounded degree in
\[
(h,t,\Omega,\kappa,P_0)
\]
after the displayed denominator clearing.

Define
\[
\mathcal E_{\rm norm}
\]
by:
1. all coefficients of \(R\) vanish, or
2. \(R\not\equiv0\) but all coefficients of \(H\) vanish.

This is a bounded-degree algebraic set in the parameter space.

If a tuple lies outside
\[
\mathcal E_{\rm norm},
\]
(17) holds.

It remains to prove that this exceptional set is **proper**, rather than the
whole parameter space.

## 5. Explicit specialization proving the exceptional set is proper

Take
\[
\boxed{
h=1,\qquad
t=1,\qquad
\Omega=2,\qquad
\kappa=0,\qquad
P_0=1.
}
\tag{18}
\]

Then the norm polynomial (10) factors as
\[
\boxed{
F_3
=
-3r(r+1)(2Lr+1).
}
\tag{19}
\]

On the live chart
\[
r\ne0,\qquad r+1\ne0,
\]
we must have
\[
\boxed{
L=-\frac1{2r}.
}
\tag{20}
\]

For this specialization,
\[
F_1
=
6D^2r+3D^2
+6Dr^2+3Dr
+2r^3+r^2-3r-2.
\tag{21}
\]

After substituting (20) into \(F_2\) and clearing the harmless denominator,
the resulting equation is
\[
24D^2r+12D^2
+24Dr^2+12Dr
+8r^3+8r^2-8r-3=0.
\tag{22}
\]

Subtract four times (21).  Every \(D\)-term cancels and one obtains
\[
\boxed{
4r^2+4r+5=0.
}
\tag{23}
\]

Thus this entire specialized live fibre has at most two directions \(r\),
and then at most two \(D\)-values for each.

In particular the universal elimination cannot vanish identically in the
parameter ring.

Therefore
\[
\boxed{
\mathcal E_{\rm norm}
\text{ is a proper bounded-degree algebraic subset.}
}
\tag{24}
\]

## 6. Consequence for the inert-prime generic norm lanes

Suppose edge 1 of a prefix is fixed, so its multiplier product is one fixed
value
\[
P_1=P_0.
\]

For edge 2, also fix its physical/rainbow invariants
\[
(h_2,t_2,\Omega_2).
\]

Then the generic norm lane
\[
P_2=P_1
\]
has at most \(144\) physical shapes unless
\[
\boxed{
(h_2,t_2,\Omega_2,\kappa,P_1)
\in\mathcal E_{\rm norm}.
}
\tag{25}
\]

The reciprocal generic lane
\[
P_1P_2=1
\]
is identical after replacing
\[
P_0=P_1^{-1},
\]
provided the nonzero-product chart is retained.

Thus the cube-twist trichotomy has been reduced to:
- a constant-fibre generic norm lane;
- one explicit bounded-degree exceptional parameter locus;
- the already separated split lanes \(P_i=S_i^2\) and bad-reduction cells.

This is strictly sharper than the earlier statement that fixed direction
gives finitely many shapes: here the direction itself is also bounded
generically once \((h,t,\Omega)\) and the target norm are fixed.

## 7. Canonical interpretation

By checkpoint 38, every physical solution corresponds to only \(O(1)\)
canonical
\[
(a,U)
\]
labels once
\[
(h,t,\Omega)
\]
is fixed.

Therefore outside \(\mathcal E_{\rm norm}\),
\[
\boxed{
\#\{(a,U):
(h,t,\Omega,P_{\rm mult})\text{ fixed}\}
=O(1).
}
\tag{26}
\]

This is exactly the desired two-edge local-conflict conclusion for the
generic norm lane:
fixing edge 1 fixes \(P_0\), and edge 2 has only constant many canonical
direction/first-lift labels.

## 8. Live successor: classify or avoid E_norm

The broad one-dimensional direction obstruction is now confined to
\[
\mathcal E_{\rm norm}.
\]

There are two viable next attacks:

1. **classification:** compute the low-degree coefficient conditions defining
   \(H\equiv0\) and test whether they reduce to identity/reflection,
   split-multiplier, or bad-reduction lanes already paid;
2. **avoidance:** express the parameter tuple
   \[
   (h,t,\Omega,P_0)
   \]
   as a bounded-degree function of the B03 four-coordinate turn code and
   invoke the existing bounded-degree hypersurface avoidance on a
   root-private path extension.

The second route may be cheaper if \(\mathcal E_{\rm norm}\) does not have a
transparent factorization.

No scalar-eighth closure is claimed.
