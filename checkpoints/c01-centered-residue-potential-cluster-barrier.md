# C01 checkpoint — one centered-residue character leaves a sharp square-root cluster barrier

**Status: PROVED exponent audit / no-go for a single \(W_\square\)-coordinate positive argument. Scalar eighth remains OPEN.**

After the fixed-\((z,\eta)\) graph is paid, a natural idea is to average only
the assigned-prime multiplicative character of
\[
W_\square
=
(\Delta k)^2-(\Delta\Tau)^2
\]
and then apply a positive codegree argument to the graph
\[
W_\square(q,r)=w\ne0.
\]

At the level of the **potential points**
\[
P(q)=(A(q),B(q))
:=
(\Tau(q)+k(q),\,\Tau(q)-k(q)),
\]
this graph is excellent:
\[
W_\square(q,r)
=
-(A_r-A_q)(B_r-B_q).
\]

For fixed nonzero \(w\), any two distinct source potential points have at
most two target potential points.

However a single potential point may still carry \(O(n)\) physical records
at one scalar level.  With the true atom cap \(n^{-2}\), one potential-point
cluster therefore has positive mass as large as \(n^{-1+o(1)}\).

Weighted Kővári--Sós--Turán at the cluster level then gives only an
\(n^{-1/2+o(1)}\) edge bound, one square root short of the beta-zero target.

Thus the centered-residue character **alone** cannot close the positive
cross-color problem by a single KST argument.  A second genuine coordinate
(row/cofactor phase, or an equivalent signed input) is necessary.

## 1. Fixed potential point carries at most \(O(n)\) physical records

Work on one fixed scalar level
\[
D
\]
and one good first-prime core.

For a four-root record in natural coordinates, let
\[
Q_U=x^2+w^2,\qquad
Q_V=y^2+z^2.
\]
The potential point
\[
(\Tau,k)
\]
fixes both:
\[
\boxed{
Q_U=\frac{\Tau+k}{2},
\qquad
Q_V=\frac{\Tau-k}{2}.
}
\tag{1}
\]

Fix \((D,\Tau,k)\).

Choose the positive-side pair
\[
U=(x,w).
\]
For one \(x\in A\), the congruence
\[
w^2=Q_U-x^2
\]
has at most two residue solutions, hence at most two selected physical roots
on the injective first-prime core.

Therefore
\[
\boxed{
\#\{U\in A^2:Q(U)=Q_U\}\le2n.
}
\tag{2}
\]

For a chosen \(U\), its exact/modular pair score
\[
T(U)=P(x)+P(w)
\]
is fixed.  The inner pair must satisfy
\[
\boxed{
T(V)=T(U)-D,
\qquad
Q(V)=Q_V.
}
\tag{3}
\]

The already-proved A01 pair code
\[
(T,Q)
\]
has absolute residue fibre \(O(1)\) for a cubic pair, and the root core has
bounded physical lifting.

Hence each \(U\) has only \(O(1)\) admissible \(V\)'s.

Thus
\[
\boxed{
\#\{\text{physical records at fixed }(D,\Tau,k)\}
\ll n\,M^{o(1)}.
}
\tag{4}
\]

No subpower pointwise theorem follows from the existing inputs; (4) is the
safe uniform scale.

## 2. Fixed nonzero \(W_\square\) is a \(K_{2,3}\)-free graph on potential points

Fix
\[
w\in\mathbf F_p^\times.
\]

For one source potential point
\[
P_i=(A_i,B_i),
\]
the target potential point
\[
P=(A,B)
\]
satisfies
\[
\boxed{
(A-A_i)(B-B_i)=-w.
}
\tag{5}
\]

Take two distinct source potential points
\[
P_0\ne P_1.
\]
A common target obeys
\[
(A-A_0)(B-B_0)
=
(A-A_1)(B-B_1).
\]

After cancellation of \(AB\), this is the affine line
\[
\boxed{
A(B_1-B_0)
+
B(A_1-A_0)
=
A_1B_1-A_0B_0.
}
\tag{6}
\]

Because the sources are distinct, (6) is a genuine line.

Intersecting it with one nondegenerate hyperbola (5) gives at most two
points over the algebraic closure.

Therefore
\[
\boxed{
\#\{P:\ W(P_0,P)=W(P_1,P)=w\}\le2.
}
\tag{7}
\]

The same statement holds after reversing source and target.

So the potential-point graph for fixed \(w\ne0\) is
\[
\boxed{K_{2,3}\text{-free}.}
\tag{8}
\]

## 3. But physical clusters have only an \(n^{-1}\) atom scale

Let the true positive record majorants satisfy
\[
b_q\le\beta=n^{-2}.
\]

For one potential point \(P=(\Tau,k)\), define the cluster mass
\[
B_P
=
\sum_{q:P(q)=P}b_q.
\]

By (4),
\[
\boxed{
B_P
\le
n^{-1+o(1)}.
}
\tag{9}
\]

Let
\[
\alpha:=n^{-1+o(1)}
\]
be this cluster atom cap and
\[
\sum_PB_P\le\mu\le1.
\]

Apply the weighted \(K_{2,3}\) inequality on the cluster graph:
\[
H_w
=
\sum_{P\to Q}B_PB_Q.
\]

Exactly as in the record-level KST proof,
\[
H_w^2
\ll
\alpha\mu H_w+\alpha\mu^3,
\]
hence
\[
\boxed{
H_w
\ll
\alpha\mu
+
\alpha^{1/2}\mu^{3/2}
\ll
n^{-1/2+o(1)}\mu^{3/2}.
}
\tag{10}
\]

The desired beta-zero scale is
\[
n^{-1+o(1)}\mu^{3/2}.
\]

Thus the one-character positive graph loses exactly
\[
\boxed{n^{1/2-o(1)}.}
\tag{11}
\]

## 4. Why record-level \(K_{2,t}\) does not repair the loss

Two distinct source potential points have only two common **target potential
points**, but each such target point may contain
\[
O(nM^{o(1)})
\]
physical records.

So at physical-record level the common-neighbor count is only
\[
O(nM^{o(1)}),
\]
not \(M^{o(1)}\).

Equivalently the common-neighbor **positive mass** is
\[
O(n^{-1+o(1)}),
\]
which reproduces exactly the cluster calculation above.

Therefore one may not replace potential-point codegree by an absolute
physical \(K_{2,O(1)}\) theorem.

## 5. Required second coordinate

The missing square root must come from a coordinate that splits one
potential-point cluster.

The already-available candidates are:

1. the genuine original score row \(g\);
2. the cofactor/Type-II phase
   \[
   \lambda_{\rm cof}=a-a^{-1},
   \qquad
   \Omega\equiv g\lambda_{\rm cof}\pmod p;
   \]
3. an exact canonical first lift \(U\) on the generic branch.

The parallel-potential-line analysis already showed the same phenomenon:
one potential slope plus one cofactor phase has only linear physical mass
and the full multiplicative-character average pays the rank-one zero mode.

The current fixed-\(W_\square\) graph needs an analogous **joint**
potential-point/cofactor or potential-point/row theorem.

## 6. Successor

Do not pursue a false theorem of the form
\[
(D,\Tau,k)\text{ fixed}\Longrightarrow M^{o(1)}\text{ records}.
\]

The next sharp target is instead:

> prove that fixed
> \[
> (D,\Tau,k,\lambda_{\rm cof})
> \]
> or fixed
> \[
> (D,\Tau,k,g)
> \]
> has \(M^{o(1)}\) physical fibre on the generic first-prime branch.

If such a joint fibre is true, the fixed-\(W_\square\) potential graph
becomes a true record-level \(K_{2,O(1)}\) graph after retaining the second
phase/row coordinate, recovering the missing \(n^{1/2}\).

If it is false, a growing counterfamily identifies the exact remaining
cluster resonance.

No global STATUS.md or HANDOFF.md edit is made.
