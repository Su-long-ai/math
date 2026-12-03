# C01 checkpoint 09 — exact \(K\) is an edge label after alternate realignment, not a free endpoint Hilbert coordinate

**Status: PROVED operator audit / correction. Scalar eighth remains OPEN.**

Checkpoint 08 identified the exact determinant identity
\[
K=A_0B_1-A_1B_0=t/p.
\]
It then asked whether retaining \(K\) as a direct-sum coordinate could
remove the old exact-\(t\) aggregation obstruction.

The answer is:

\[
\boxed{\text{not for free after the alternate A01 realignment}.}
\]

In the alternate pairing, \(K\) is a label of the **edge**
\[
(O,V)
\]
between the outer pair-pair \(O=(U_0,U_1)\) and the inner pair-pair
\(V=(V_0,V_1)\).  It is not a function of either endpoint alone.
Lifting an edge label to an endpoint Hilbert coordinate duplicates that
endpoint coefficient, and the squared norm is multiplied by the number
of incident exact-\(K\) values.  This is precisely an outer/inner
coherence degree, not an orthogonal decomposition already present in the
rank-one endpoint vector.

This reconciles checkpoint 08 with the integrated fan-load blocker.

---

## 1. Alternate graph and the exact edge label

On the checkpoint-11 alternate matching,
\[
T(U_0)-T(V_0)=t,
\qquad
T(U_1)-T(V_1)=-t,
\tag{1}
\]
and
\[
T(U_0)+T(U_1)=T(V_0)+T(V_1).
\]

For one genuine first prime \(p\mid t\), define
\[
\boxed{
K(O,V;p)
=
\frac{T(U_0)-T(V_0)}p.
}
\tag{2}
\]

Fixing \(O\) does not determine \(K\): changing \(V_0\) changes the exact
score difference.  Fixing \(V\) likewise does not determine \(K\):
changing \(U_0\) changes the exact score difference.

Thus in the alternate A01 matricization,
\[
K=K(O,V;p)
\]
is intrinsically an edge coordinate.

This differs from the original refined B09 phase-line space, where \(K\)
is legitimately carried as part of the **atom** coordinate before the
tensor is realigned.

---

## 2. The incidence lift and its exact norm

Let \(X\) be any set of outer vertices, and let \(a=(a_O)_{O\in X}\)
be an endpoint coefficient vector.  Suppose the physical support gives a
set
\[
\mathcal K(O)
=
\{(p,K):\exists V\text{ with a live edge }(O,V,p,K)\}.
\]

To make the edge label \((p,K)\) into an outer endpoint coordinate one
must apply the incidence-copy map
\[
(Ja)_{O,p,K}
=
a_O
\mathbf 1_{(p,K)\in\mathcal K(O)}.
\tag{3}
\]

Its norm is exactly
\[
\boxed{
\|Ja\|_2^2
=
\sum_O
d_K(O)|a_O|^2,
\qquad
d_K(O):=|\mathcal K(O)|.
}
\tag{4}
\]

Hence
\[
\boxed{
\|J\|_{2\to2}^2
=
\sup_O d_K(O).
}
\tag{5}
\]

There is no orthogonality gain in (4): the same physical endpoint
coefficient has simply been copied into distinct edge-label coordinates.

The analogous inner incidence lift has norm squared
\[
\sup_V d_K(V).
\tag{6}
\]

Therefore a proof that says “\(K\) is a Hilbert coordinate, so sum it by
Pythagoras” is valid only **before realignment on atom space**, or after a
separate bound for the incidence-copy degree.

---

## 3. Fixed \(p\): the copy degree is exactly the one-anchor scale

Fix \(O=(U_0,U_1)\) and one first prime \(p\).

Every live inner \(V_0\) lies in the genuine A01 prime class
\[
\mathcal V_p(U_0)
=
\{V_0:p\mid T(U_0)-T(V_0)\ne0\}.
\]
Checkpoint 11 gives
\[
|\mathcal V_p(U_0)|\le n^{1+o(1)}.
\tag{7}
\]

For a fixed exact pair score \(T(V_0)\), the positive cubic two-sum fibre
is \(M^{o(1)}\), so the number of distinct exact \(K\)'s is no larger
than the number of physical \(V_0\)'s.  Thus
\[
\boxed{
d_{K,p}(O)\le n^{1+o(1)}.
}
\tag{8}
\]

This is exactly the squared-norm scale of the A01 one-anchor class-sum
operator.  Keeping \(K\) explicitly does not remove this factor; it
realizes it as endpoint duplication.

Conversely, for fixed \(V\) and fixed \((p,K)\), the two exact pair scores
\[
T(U_0)=T(V_0)+pK,
\qquad
T(U_1)=T(V_1)-pK
\]
have only \(M^{o(1)}\) physical pair lifts.  Hence
\[
\boxed{
d_{\rm phys}(V;p,K)\le M^{o(1)}.
}
\tag{9}
\]

Equations (8)--(9) are the correct asymmetric geometry:
- one endpoint may meet \(n^{1+o(1)}\) different exact lifts;
- one fixed exact lift has subpower reverse fibre.

They do **not** imply that the full edge incidence operator has subpower
norm, because (8) is already a full power.

---

## 4. Why the target \(\sum_{p,t}W_p(t)^2\) does not make the copy free

The scalar target square-sums exact \(t\):
\[
\sum_{p,t\ne0}W_p(t)^2.
\tag{10}
\]

But the rank-one four-root endpoint coefficient is originally indexed only
by the physical outer pair-pair \(O\).  If the proof refines it to
\((O,p,t)\), the same coefficient is repeated once for every incident
\((p,t)\).

For a rank-one outer coefficient \(a_O\),
\[
\sum_{O,p,t}|a_O|^2
\mathbf 1_{(p,t)\text{ incident to }O}
=
\sum_O d_t(O)|a_O|^2.
\tag{11}
\]

Thus Parseval in the **output** exact-\(t\) coordinate does not imply that
the **input** endpoint vector has unit norm after the same refinement.

This is the precise normalization reason that the fixed-\(t\) reverse
fibre theorem cannot by itself close C01.

---

## 5. Relation to the fan-load blocker

The integrated positive blocker is the outer-anchor / endpoint-alias load
created when physical atoms are compressed into the alternate A01
endpoint geometry.

Equation (4) shows that exact-\(K\) direct-summing is another
factorization of the same phenomenon:

- collapse \(K\): many exact levels may add coherently in one endpoint
  coordinate;
- retain \(K\): the endpoint coefficient is copied into many orthogonal
  coordinates, and its squared norm pays the exact-\(K\) degree.

One cannot avoid both costs simultaneously without an arithmetic or
signed estimate.

Therefore the old exact-\(t\) aggregation warning was not merely an
artifact.  What needed correction was its formulation: the issue is not
that exact \(t\)'s are nonorthogonal as scalar outputs, but that \(t\) is
an **edge label after alternate realignment**, so making it orthogonal
duplicates endpoint mass.

---

## 6. What checkpoint 08 still contributes

The determinant identity remains useful:
\[
\boxed{
K=A_0B_1-A_1B_0.
}
\tag{12}
\]

It gives an exact arithmetic description of the copy degree.
For fixed canonical line data \((a,A_0,B_0)\) and fixed compressed inner
pair, checkpoint 08 shows that
\[
j'\mapsto K
\]
has bounded fibres.

Hence a large incidence-copy degree cannot be hidden by repeatedly
reusing one canonical exact line at one \(K\).  It must spread in at least
one of:

1. cofactor phase / slope \(a\);
2. canonical first-line data \((A_0,B_0)\);
3. exact determinant \(K\).

This is the correct input for a signed square-function estimate.

---

## 7. Exact successor

The next target is no longer “prove fixed-\((V,K)\) fibre is small”; that
is already true.

One needs a **weighted incidence-copy estimate** for the actual rank-one
endpoint coefficients, for example a bound of the form
\[
\sum_O d_K(O)|a_O|^2
\]
that gains over the worst-case \(n\)-copy factor on the live small-row
sector, or a signed operator estimate that exploits the determinant phase
(12) before the incidence copy is squared.

The canonical trichotomy from checkpoints 07--08 gives the natural split:

- phase-rich: use A01 cofactor-chirp / B01 phase variation;
- canonical-line-rich: use C04 two-label rigidity and A02 exact code;
- exact-\(K\)-rich: retain the B09 \(K\) character **inside the atom
  operator before realignment**, rather than copying it as an endpoint
  coordinate.

Any successful estimate must pass A08.17 and A08.20, which show that a
linear exact line or a linear high-direction family is allowed.

No global STATUS.md or HANDOFF.md edit is made.
