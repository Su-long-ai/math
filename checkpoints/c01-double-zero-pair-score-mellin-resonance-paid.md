# C01 checkpoint — the double-zero pair-score Mellin resonance is already at the raw covariance target

**Status: PROVED payment of the only lambda-free point in the generic joint \((\lambda,J)\) elimination. Scalar eighth remains OPEN.**

The joint Mellin/C02 checkpoint isolates one point where the two outer
pair-sum variables
\[
X=S(U_0),\qquad Y=S(U_1)
\]
can both vanish and therefore fail to determine the Mellin scaling
\(\lambda\).

That point requires
\[
\boxed{
T(V_0)=T(V_1)=0
\quad\text{in }\mathbf F_p.
}
\tag{1}
\]

This entire compressed-endpoint sector is already of size
\[
n^{3+o(1)}
\]
before the explicit \(n^{-4}\) row-covariance normalization, even after
allowing **all** Mellin scalings.

Hence it is paid at exactly the raw C01 target and may be removed from the
live joint-\((\lambda,J)\) analysis.

## 1. Zero pair-score vertices are only linear

Work on the usual first-prime root core, where
\[
P(A)\pmod p
\]
is injective.

Let
\[
\mathcal Z
=
\{V=(a,b)\in A^2:
T(V)=P(a)+P(b)\equiv0\pmod p\}.
\]

Choose \(a\in A\).  Then
\[
P(b)\equiv-P(a)\pmod p
\]
determines at most one selected root \(b\) on the injective core.

Therefore
\[
\boxed{|\mathcal Z|\le n.}
\tag{2}
\]

Consequently the compressed inner endpoints satisfying (1) number at most
\[
\boxed{
\#\{(V_0,V_1):T(V_0)=T(V_1)=0\}
\le n^2.
}
\tag{3}
\]

Finite role/orientation variants only change the absolute constant.

## 2. One fixed double-zero inner endpoint has only linear outer Mellin support

Fix
\[
V=(V_0,V_1)
\]
satisfying (1).

On the standard \(p\equiv11\pmod{12}\) prime pool, the pair potentials
\[
q_i=Q(V_i)
\]
are nonzero on the endpoint-distinct core.

A true Gram outer configuration satisfies
\[
T(U_0)=0,\qquad T(U_1)=0,
\tag{4}
\]
and
\[
Q(U_0)=\lambda q_1,\qquad
Q(U_1)=\lambda q_0.
\tag{5}
\]

Choose \(U_0\) first.  By the same argument as (2),
\[
\#\{U_0:T(U_0)=0\}\le n.
\tag{6}
\]

Since \(q_1\ne0\), one chosen \(U_0\) fixes
\[
\boxed{
\lambda=Q(U_0)/q_1.
}
\tag{7}
\]

Then \(U_1\) must satisfy the two simultaneous pair conditions
\[
T(U_1)=0,\qquad
Q(U_1)=\lambda q_0.
\tag{8}
\]

A01's modular \((T,\Phi)\) pair-code theorem, with
\(\Phi\) a nonzero scalar multiple of \(Q\) for the depressed cubic, gives
an absolute residue fibre (at most six in the current normalization).
Thus
\[
\boxed{
\#\{U_1:\text{(8)}\}=O(1).
}
\tag{9}
\]

Therefore, across **all**
\[
\lambda\in\mathbf F_p^\times,
\]
one fixed double-zero compressed endpoint has only
\[
\boxed{
O(n)
}
\tag{10}
\]
outer residue configurations.

At the critical first-prime scale, residue-to-physical lifting contributes
only \(M^{o(1)}\), already absorbed on the standard root core.

## 3. Global raw count

Combining (3) and (10),
\[
\boxed{
\#\{\text{double-zero live Gram atoms across all }\lambda\}
\le n^{3+o(1)}.
}
\tag{11}
\]

Every original reciprocal row factor obeys
\[
\frac1{N_gN_h}\le1,
\]
and every further restriction
- exact nonzero carry,
- endpoint-disjointness,
- B09 phase/code,
- A02 code,
- canonical lift labels,
- first-prime genericity

only deletes atoms.

Hence the double-zero sector contributes at most
\[
\boxed{
n^{3+o(1)}
}
\tag{12}
\]
to the pre-\(n^{-4}\) row covariance.

This is exactly the C01 raw target.

## 4. Consequence for the joint Mellin/J theorem

The only point in the generic elimination where both formulas recovering
\(\lambda\) fail was
\[
X=Y=0,\qquad c_0=c_1=0.
\]

Equation (12) pays the entire endpoint sector that can contain that point.
Therefore the live joint analysis may henceforth impose
\[
\boxed{
(T(V_0),T(V_1))\ne(0,0).
}
\tag{13}
\]

On the non-\(Q\)-resonant endpoint set
\[
Q(V_0)\ne\pm Q(V_1),
\]
the previous checkpoint then gives the unconditional bound
\[
\boxed{
\#\{\lambda:
(V,J,\lambda)\text{ is live}\}\le16.
}
\tag{14}
\]

No additional double-zero exception remains.

## 5. Remaining exceptional lane

The only explicit endpoint resonance left by the leading-form Bézout proof is
\[
\boxed{
Q(V_0)=\pm Q(V_1).
}
\tag{15}
\]

Its compressed endpoint support is already only \(O(n^3)\), but unlike the
double-zero pair-score sector a fixed such endpoint may still have a
linear-size Mellin fan.  A separate weighted or algebraic argument is still
needed before declaring (15) paid.

No global STATUS.md or HANDOFF.md edit is made.
