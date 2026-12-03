# C01 checkpoint — generic joint Mellin-scaling / C02-potential fibre is absolute

**Status: PROVED generic finite-field joint fibre + explicit exceptional lanes. Scalar eighth remains OPEN.**

This checkpoint combines the corrected true A01 shared-frequency Mellin
scaling with C02's exact potential difference \(J\).

The point is not that fixing \(\lambda\) gives another local fibre theorem;
that was already known. The new statement runs in the reverse direction:

> after one compressed alternate inner endpoint \(V=(V_0,V_1)\) is fixed,
> one prescribed C02 potential difference \(J\) permits only \(O(1)\)
> genuine A01 Mellin scalings \(\lambda\), outside two explicit
> lower-dimensional endpoint resonances.

Thus broad Mellin replication cannot remain hidden at one \(J\)-value on
the generic endpoint-disjoint branch.

## 1. Pair coordinates on the alternate endpoint

Work over one good first prime \(p>3\), after the standard affine depression
\[
P_\kappa(X)=X^3+\kappa X.
\]

For an ordered pair \(W=(a,b)\), put
\[
S(W)=a+b,\qquad
Q(W)=a^2+b^2,\qquad
T(W)=P_\kappa(a)+P_\kappa(b).
\]
Then
\[
\boxed{
2T(W)=3S(W)Q(W)-S(W)^3+2\kappa S(W).
}
\tag{1}
\]

Fix the compressed alternate inner endpoint
\[
V=(V_0,V_1)
\]
and abbreviate
\[
s_i=S(V_i),\qquad
q_i=Q(V_i),\qquad
c_i=T(V_i)
\quad(i=0,1).
\tag{2}
\]

Let
\[
U=(U_0,U_1)
\]
be one outer configuration in the true A01 shared-frequency scaled Gram.
Write
\[
X=S(U_0),\qquad Y=S(U_1).
\tag{3}
\]

Because the original exact carry is divisible by the genuine first prime,
the alternate pair-score congruences are
\[
T(U_0)=c_0,\qquad
T(U_1)=c_1
\quad\text{in }\mathbf F_p.
\tag{4}
\]

For the depressed cubic, A01's quadratic pair potential is a nonzero scalar
multiple of \(Q\). Therefore the corrected shared-frequency Gram equations
are
\[
\boxed{
Q(U_0)=\lambda q_1,\qquad
Q(U_1)=\lambda q_0,
}
\tag{5}
\]
for the true dual-hyperbola Mellin scaling
\[
\lambda\in\mathbf F_p^\times.
\]

Substituting (5) into (1) gives
\[
\boxed{
F_0(X,\lambda)
=
X^3-(3\lambda q_1+2\kappa)X+2c_0=0,
}
\tag{6}
\]
\[
\boxed{
F_1(Y,\lambda)
=
Y^3-(3\lambda q_0+2\kappa)Y+2c_1=0.
}
\tag{7}
\]

## 2. C02 \(J\) in the same alternate coordinates

The first original same-\(t\) record has ordinary defect
\[
h_0=X-s_0.
\tag{8}
\]
For the second original same-\(t\) record the alternate orientation reverses
the signed defect:
\[
h_1=s_1-Y.
\tag{9}
\]

C02's exact potential is
\[
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\]
Since
\[
p\mid t,
\]
its reduction modulo \(p\) is
\[
3\Psi_t(h)
\equiv
h^4+4\kappa h^2.
\]

Hence fixing the exact integer
\[
J=\Psi_t(h_0)-\Psi_t(h_1)
\]
fixes
\[
\bar J:=3J\bmod p,
\]
and the two pair sums obey
\[
\boxed{
G_{\bar J}(X,Y)
=
(X-s_0)^4+4\kappa(X-s_0)^2
-(s_1-Y)^4-4\kappa(s_1-Y)^2
-\bar J
=0.
}
\tag{10}
\]

Thus the joint \((\lambda,J)\) problem is an explicit bounded-degree
three-variable algebraic system (6), (7), (10).

## 3. Eliminate the Mellin scaling

Assume first
\[
q_0q_1\ne0.
\tag{11}
\]

From (6)--(7),
\[
3\lambda q_1X
=
X^3-2\kappa X+2c_0,
\]
\[
3\lambda q_0Y
=
Y^3-2\kappa Y+2c_1.
\]

Eliminating \(\lambda\) gives the quartic
\[
\boxed{
H(X,Y)
=
q_0Y(X^3-2\kappa X+2c_0)
-q_1X(Y^3-2\kappa Y+2c_1)
=0.
}
\tag{12}
\]

Its degree-four homogeneous part is
\[
\boxed{
H_4(X,Y)
=
XY(q_0X^2-q_1Y^2).
}
\tag{13}
\]

The degree-four homogeneous part of (10) is
\[
\boxed{
G_4(X,Y)
=
X^4-Y^4.
}
\tag{14}
\]

If
\[
\boxed{q_0\ne\pm q_1,}
\tag{15}
\]
then (13) and (14) are coprime over the algebraic closure:
- neither \(X\) nor \(Y\) divides \(X^4-Y^4\);
- a common factor of
  \(q_0X^2-q_1Y^2\) and \(X^4-Y^4\)
  would force
  \[
  (Y/X)^2=q_0/q_1
  \]
  and simultaneously
  \[
  (Y/X)^4=1,
  \]
  hence \(q_0/q_1=\pm1\), contrary to (15).

Therefore
\[
\boxed{\gcd(H,G_{\bar J})=1.}
\tag{16}
\]

Indeed any nonconstant common polynomial factor would have a nonconstant
leading homogeneous form dividing both (13) and (14).

By Bézout,
\[
\boxed{
\#\{(X,Y)\in\overline{\mathbf F}_p^2:
H(X,Y)=G_{\bar J}(X,Y)=0\}
\le16
}
\tag{17}
\]
counting multiplicity.

## 4. Recover \(\lambda\)

For any solution of (17), if
\[
X\ne0,
\]
equation (6) uniquely gives
\[
\boxed{
\lambda
=
\frac{X^3-2\kappa X+2c_0}
     {3q_1X}.
}
\tag{18}
\]

If \(X=0\) but \(Y\ne0\), equation (7) uniquely gives
\[
\boxed{
\lambda
=
\frac{Y^3-2\kappa Y+2c_1}
     {3q_0Y}.
}
\tag{19}
\]

The only point at which neither formula determines \(\lambda\) is
\[
X=Y=0.
\]
By (6)--(7), that point is possible only if
\[
\boxed{c_0=c_1=0.}
\tag{20}
\]

At \(X=Y=0\), equation (10) additionally requires the one explicit residue
\[
\boxed{
\bar J
=
(-s_0)^4+4\kappa s_0^2
-s_1^4-4\kappa s_1^2.
}
\tag{21}
\]

Call (20)--(21) the **double-zero pair-score resonance**.

Outside it, (17)--(19) prove
\[
\boxed{
\#\{\lambda\in\mathbf F_p^\times:
\text{the true Gram system holds at fixed }(V,J)\}
\le16.
}
\tag{22}
\]

For each \((X,Q(U_0))\) and \((Y,Q(U_1))\), the unordered pair endpoints are
determined by sum and square-sum, with at most two ordered orientations.
Hence the corresponding residue-level outer configurations have absolute
multiplicity at most
\[
\boxed{64}
\tag{23}
\]
on this generic joint fibre. Physical lifting on the standard first-prime
root core is only \(M^{o(1)}\).

## 5. The \(Q\)-resonant compressed endpoints are one power thinner

The generic proof excluded
\[
q_0=\pm q_1.
\tag{24}
\]

This is not an uncontrolled four-dimensional endpoint set.

For one prescribed residue \(q\), the pair equation
\[
a^2+b^2=q
\]
has at most \(2n\) actual ordered pairs from \(A^2\): choose \(a\in A\),
then \(b^2=q-a^2\) has at most two residues, and the first-prime root core
has at most one actual root per residue.

Therefore the number of compressed pair-pair endpoints satisfying
\[
Q(V_1)=Q(V_0)
\]
is at most
\[
\sum_q m(q)^2
\le
(2n)\sum_qm(q)
\ll n^3.
\tag{25}
\]

The same argument applies to
\[
Q(V_1)=-Q(V_0):
\]
\[
\boxed{
\#\{V=(V_0,V_1):q_0=\pm q_1\}
\ll n^3.
}
\tag{26}
\]

Thus the only failure of the leading-form Bézout argument lies on a
compressed endpoint set already one full power smaller than the ambient
\(n^4\) pair-pair space.

Equation (26) is a support theorem only; this checkpoint does not silently
declare its row-weighted contribution paid.

## 6. Pair-potential zero is absent on the usual \(p\equiv3\pmod4\) core

C01's prime-pool reduction may take
\[
p\equiv11\pmod{12},
\]
hence
\[
p\equiv3\pmod4.
\]

For the depressed cubic pair potential,
\[
q_i=a^2+b^2.
\]
Over such a field,
\[
a^2+b^2=0
\]
forces
\[
a=b=0.
\]

On the endpoint-distinct cleaned root core this pair is absent (and at worst
there is one trivial repeated-root pair). Thus
\[
\boxed{q_0q_1\ne0}
\tag{27}
\]
on the live generic endpoint-disjoint sector.

So (11) costs no new power on the standard prime pool.

## 7. Interpretation as a joint square-function bridge

Previously:
- fixed \(V,\lambda\) had \(M^{o(1)}\) outer fibre;
- fixed nonzero exact \(J\) had fourth-scale positive mass;
- but broad \(\lambda\)-support could not be paid by support cardinality.

The new direction is complementary:
\[
\boxed{
\text{fixed generic }(V,J)
\Longrightarrow
O(1)\text{ true Mellin scalings }\lambda.
}
\tag{28}
\]

Hence on the generic endpoint set, polynomial replication of one compressed
endpoint across Mellin scalings **forces polynomial spread in exact
\(J\)-values** (up to the harmless reduction \(J\mapsto J\bmod p\); exact
values are finer).

More quantitatively, if one fixed compressed endpoint supports \(L\) live
outer configurations with pairwise distinct true scalings, then outside the
exceptional lanes (24), (20)--(21),
\[
\boxed{
\#\{J\text{ attained at that endpoint}\}
\ge
L/16.
}
\tag{29}
\]

This is the missing support bridge needed before combining the Mellin
copy-map with C02's fixed-\(J\) row-normalized cut.

## 8. What remains

Three tasks remain before (28) becomes a global operator estimate.

1. **Row weights.** Convert endpointwise implication (29) into an
   \(\ell^2\) square-function comparison with the original
   \(1/(N_gN_h)\) weights.
2. **\(Q\)-resonant endpoint set.** Pay or separately analyze the
   \(O(n^3)\) compressed endpoints with \(q_0=\pm q_1\).
3. **Double-zero score point.** On
   \(c_0=c_1=0\) and the single residue (21), the point
   \(X=Y=0\) does not determine \(\lambda\). This explicit odd-cubic
   anti-diagonal resonance needs its own weighted bound; it is much smaller
   than an arbitrary scaling fan.

No claim is made that cardinality spread in \(J\) alone is cancellation.

## 9. Successor

Build the incidence copy operator
\[
\mathcal I:
(V,\lambda)\longmapsto(V,J)
\]
on the generic Gram support. By (22), its reverse degree in \(\lambda\) at
fixed \((V,J)\) is at most 16, while the forward \((V,\lambda)\) fibre is
already \(M^{o(1)}\).

The next target is the weighted Schur/square-function inequality transporting
the Mellin replication norm into C02's exact-\(J\) direct sum without
triangle inequality.

If successful, the previously open sum over all true Mellin scalings is
charged to the already-proved fixed-\(J\) fourth-scale theorem.

No global STATUS.md or HANDOFF.md edit is made.
