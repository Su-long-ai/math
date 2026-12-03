# C01 checkpoint — fixed boundary root and multi-level triangle voltage have quartic closing fibre

**Status: PROVED aggregate monodromy fibre theorem.**  
The scalar eighth remains OPEN.

This checkpoint takes C04's exact multi-level triangle voltage factorization and
proves the first aggregate counting statement requested by its successor.

Let
\[
c_i=(X_i,Y_i),\qquad
J_i=X_i-Y_i,\qquad
W_i=P(X_i)-P(Y_i)
\]
be ordered physical cubic chords, and put
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\]
For pairwise distinct gaps, define
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)+\Phi(c_2,c_3)+\Phi(c_3,c_1).
\]

C04 checkpoint 16 proves
\[
\boxed{
\mathcal H
=
\frac{\Delta_{XJ}\Delta_{JW}}
{(J_1-J_2)(J_2-J_3)(J_3-J_1)},
}
\tag{1}
\]
where
\[
\Delta_{XJ}
=
\det
\begin{pmatrix}
X_1&J_1&1\\
X_2&J_2&1\\
X_3&J_3&1
\end{pmatrix},
\qquad
\Delta_{JW}
=
\det
\begin{pmatrix}
J_1&W_1&1\\
J_2&W_2&1\\
J_3&W_3&1
\end{pmatrix}.
\]

The new statement is:

> Fix the first boundary root \(X_1\), the other two physical chords
> \(c_2,c_3\), and one prescribed voltage \(H_0\). On the clean chart
> \(J_2\ne J_3\) and \(X_2\ne X_3\), there are at most **four** possible
> first chords \(c_1=(X_1,Y_1)\) satisfying
> \[
> \mathcal H(c_1,c_2,c_3)=H_0.
> \]

Thus a fixed physical boundary root and fixed multi-level voltage have
global triangle fibre at most \(4N^2\) inside an \(N\)-chord family.

## 1. Clear denominators

Write
\[
P(X)=AX^3+BX^2+CX+D,\qquad A\ne0.
\]
For a chord written in \((X,J)\) coordinates,
\[
Y=X-J,
\]
so
\[
W(X,J)=P(X)-P(X-J).
\tag{2}
\]

Fix
\[
X_1,\quad c_2=(X_2,J_2),\quad c_3=(X_3,J_3),\quad H_0.
\]
The only unknown is
\[
J_1=X_1-Y_1.
\]

Equation (1) is equivalent, away from equal-gap poles, to
\[
\boxed{
F(J_1)
:=
\Delta_{XJ}\Delta_{JW}
-
H_0
(J_1-J_2)(J_2-J_3)(J_3-J_1)
=0.
}
\tag{3}
\]

Since \(W(X_1,J_1)\) is cubic in \(J_1\), a priori \(F\) has degree at
most four.

## 2. The quartic leading coefficient is explicit and nonzero on a clean triangle

Expand only the top \(J_1\)-degree term.

For a cubic,
\[
W(X_1,J_1)
=
A J_1^3
+\text{terms of degree at most two in }J_1.
\tag{4}
\]

Also
\[
\Delta_{XJ}
=
(X_2-X_3)J_1+\text{constant in }J_1.
\tag{5}
\]

In \(\Delta_{JW}\), the coefficient multiplying \(W_1\) is
\[
J_2-J_3.
\]
Hence
\[
\Delta_{JW}
=
A(J_2-J_3)J_1^3
+O(J_1^2).
\tag{6}
\]

The \(H_0\)-denominator term in (3) has degree only two in \(J_1\).
Therefore
\[
\boxed{
[J_1^4]F
=
A(X_2-X_3)(J_2-J_3).
}
\tag{7}
\]

On the clean six-endpoint sector,
\[
X_2\ne X_3,
\]
and checkpoint 16 already restricts to
\[
J_2\ne J_3.
\]
Since \(A\ne0\),
\[
\boxed{\deg F=4.}
\tag{8}
\]

Consequently
\[
\boxed{
\#\{J_1:\mathcal H(c_1,c_2,c_3)=H_0\}\le4.
}
\tag{9}
\]

Each \(J_1\) determines
\[
Y_1=X_1-J_1
\]
uniquely, so (9) is already the physical chord count. Restricting to
\(Y_1\in A\), endpoint-disjointness, nonzero edge levels, or any B03/B04
generic chart can only delete solutions.

No first-prime or exact-level hypothesis is needed.

## 3. Global fixed-\((X,H)\) fibre in an \(N\)-chord family

Let
\[
\mathcal C\subseteq A^2
\]
be any family of \(N\) distinct ordered physical chords.

Fix a physical boundary root
\[
x\in A
\]
and a rational voltage value
\[
H_0.
\]

Choose ordered
\[
(c_2,c_3)\in\mathcal C^2.
\]
On the clean sector
\[
X_2\ne X_3,\qquad J_2\ne J_3,
\]
equation (9) leaves at most four possible \(c_1\in\mathcal C\) with
\[
X_1=x,\qquad
\mathcal H(c_1,c_2,c_3)=H_0.
\]

Therefore
\[
\boxed{
\#\{
(c_1,c_2,c_3)\in\mathcal C^3:
X_1=x,\ \mathcal H=H_0,\ \text{clean}
\}
\le4N^2.
}
\tag{10}
\]

The same statement holds with any one of the six oriented physical endpoint
roles chosen as the distinguished boundary root, after a fixed permutation
of the triangle.

## 4. Consequence for a superlinear A05 chord carrier

C04 checkpoint 16 gives, for
\[
N\ge n^{1+\gamma-o(1)},
\]
\[
N^3(1-o(1))
\]
clean ordered chord triples with
\[
\mathcal H\ne0.
\]

Partition these triples by
\[
(X_1,\mathcal H).
\]
By (10), every cell has size at most
\[
4N^2.
\]
Hence the number of occupied boundary-voltage cells is at least
\[
\boxed{
\#\{(X_1,\mathcal H)\}
\ge
N^{1-o(1)}.
}
\tag{11}
\]

Since only \(n\) physical values of \(X_1\) are available,
\[
\boxed{
\#\{\mathcal H\ne0\}
\ge
\frac{N}{n}\,n^{-o(1)}
=
n^{\gamma-o(1)}.
}
\tag{12}
\]

Thus the aggregate nonzero multi-level monodromy cannot concentrate on a
bounded/subpower voltage menu.

## 5. Sharp limitation: voltage spread is still not cancellation

Equation (12) is a genuine aggregate fibre theorem, but it is not by itself
a closing estimate.

C01 already proved the zero-mode warning:
large support in a phase/voltage coordinate does not force cancellation of
a positive or adversarially signed physical sum. The physical scalar target
can still sit in the trivial Fourier mode of the voltage distribution.

So the correct use of (10) is not

> many voltages \(\Rightarrow\) cancellation.

Instead, it is a **monodromy fixed-point input**:

- every clean triangle has a nonidentity B04 all-unity return germ whenever
  \(\mathcal H\ne0\);
- fixing one boundary root and the first Laurent coefficient \(\mathcal H\)
  already leaves only \(O(N^2)\) triangles globally;
- any further common path code / return-germ label can only reduce this
  fibre.

The next theorem should retain one additional exact path code (for example
the multi-level vector plus B03 turn vector) and use bounded degree of the
resulting nonidentity return map to make the boundary root itself
bounded-multiplicity.

## 6. Regression identity

The quartic statement can be checked symbolically from (3):
\[
[J_1^4]F=A(X_2-X_3)(J_2-J_3).
\]
A finite regression is included separately so future orientation or sign
changes cannot silently turn the polynomial degenerate.

## 7. Next

Refine the triangle by the exact switched-level vector
\[
(t_{12},t_{23},t_{31})
\]
and the B03 exact turn vector. Check whether, after fixing that path code
and the nonzero voltage \(\mathcal H\), the return correspondence is a
bounded-degree nonidentity rational map whose fixed physical boundary roots
are \(O(1)\).

If yes, the monodromy carrier upgrades from support spread to a true
Hilbert-diagonal / bounded-fibre code. If not, record the precise
coincidence causing the return germ to vary after the proposed code is
fixed.

No global STATUS.md or HANDOFF.md edit is made.
