# C04 checkpoint 17 — fixed multi-level triangle voltage has at most \(4n\) closings per two-chord prefix

**Status.** PROVED exact fibre theorem for the new non-coboundary invariant from checkpoint 16.

Let
\[
c_i=(X_i,Y_i),\qquad
J_i=X_i-Y_i,\qquad
W_i=P(X_i)-P(Y_i),
\]
and on the clean chart define
\[
\Phi_{ij}
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\]

For a fixed ordered prefix \((c_1,c_2)\) and a fixed target multi-level triangle voltage
\[
H,
\]
there are at most
\[
\boxed{4n}
\]
physical closing chords \(c_3\) in an \(n\)-element root set.

Consequently a superlinear \(N\)-chord carrier has at least
\[
\boxed{N/(4n)}
\]
distinct multi-level triangle-voltage values already for every clean two-chord prefix with \(N-O(n)\) available closings.

## 1. Holonomy equation

Checkpoint 16 proves
\[
\mathcal H(c_1,c_2,c_3)
=
\frac{
A(c_3)B(c_3)
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
},
\tag{1}
\]
where
\[
A(c_3)
=
\det
\begin{pmatrix}
X_1&J_1&1\\
X_2&J_2&1\\
X_3&J_3&1
\end{pmatrix},
\tag{2}
\]
and
\[
B(c_3)
=
\det
\begin{pmatrix}
J_1&W_1&1\\
J_2&W_2&1\\
J_3&W_3&1
\end{pmatrix}.
\tag{3}
\]

Fix
\[
\mathcal H=H_0.
\]
After clearing denominators,
\[
\boxed{
A(c_3)B(c_3)
-
H_0
(J_1-J_2)(J_2-J_3)(J_3-J_1)
=0.
}
\tag{4}
\]

## 2. Fix the first endpoint \(X_3\)

Fix one physical value
\[
X_3\in A.
\]

Then
\[
Y_3=X_3-J_3,
\]
and
\[
W_3
=
P(X_3)-P(X_3-J_3).
\tag{5}
\]

Let the leading cubic coefficient of \(P\) be
\[
a_3\ne0.
\]
As a polynomial in \(J_3\),
\[
\boxed{
W_3=a_3J_3^3+O(J_3^2).
}
\tag{6}
\]

For fixed \(c_1,c_2,X_3\), the determinant \(A\) is affine-linear in \(J_3\).  Its \(J_3\)-coefficient is
\[
\boxed{
X_2-X_1.
}
\tag{7}
\]

The determinant \(B\) can be written
\[
B
=
(J_2-J_1)W_3
+
(W_1-W_2)J_3
+
\text{constant}.
\tag{8}
\]
Hence, by (6),
\[
\boxed{
B
=
a_3(J_2-J_1)J_3^3
+
O(J_3^2).
}
\tag{9}
\]

Therefore the left side of (4) is a polynomial in \(J_3\) of degree exactly \(4\) on the clean prefix branch
\[
X_1\ne X_2,\qquad
J_1\ne J_2.
\]

Its leading coefficient is
\[
\boxed{
a_3(X_2-X_1)(J_2-J_1)\ne0.
}
\tag{10}
\]

The cleared denominator term in (4) has degree only \(2\) in \(J_3\), so it cannot cancel this quartic leading term for any value of \(H_0\).

Thus, for each fixed \(X_3\),
\[
\boxed{
\#\{J_3:\mathcal H(c_1,c_2,c_3)=H_0\}
\le4.
}
\tag{11}
\]

The roots
\[
J_3=J_1\quad\text{or}\quad J_3=J_2
\]
are outside the original clean chart; retaining them in the cleared polynomial only enlarges the upper bound.

## 3. Physical fibre

Every physical closing chord has
\[
X_3\in A,
\qquad |A|=n.
\]

For each \(X_3\), equation (11) permits at most four \(J_3\)'s, and then
\[
Y_3=X_3-J_3
\]
is uniquely determined.

Therefore
\[
\boxed{
\#\{
c_3\in A^2:
\mathcal H(c_1,c_2,c_3)=H_0
\}
\le4n.
}
\tag{12}
\]

Endpoint-disjointness, distinct exact switched levels, row colors, canonical labels, and A02/B03 refinements only decrease this count.

The estimate is uniform in the prefix and in \(H_0\), including
\[
H_0=0.
\]
Checkpoint 16 gives the much sharper geometric description of the zero fibre.

## 4. Voltage support from one prefix

Let
\[
\mathcal C
\]
be an \(N\)-chord carrier and fix a clean ordered prefix
\[
(c_1,c_2).
\]

At most \(O(n)\) candidate \(c_3\)'s are excluded by:
- shared physical endpoints with the prefix;
- equal gap with \(c_1\) or \(c_2\);
- the two zero-holonomy collinearity lines through the prefix.

So when
\[
N\gg n,
\]
there remain
\[
N-O(n)
\]
clean nonzero-holonomy closings.

By (12), one exact voltage value contains at most \(4n\) such closings.  Hence
\[
\boxed{
\#\{
\mathcal H(c_1,c_2,c_3):
c_3\in\mathcal C,\ \mathcal H\ne0
\}
\ge
\frac{N-O(n)}{4n}.
}
\tag{13}
\]

If
\[
N=n^{1+\gamma-o(1)},
\]
then
\[
\boxed{
\#\{\text{nonzero multi-level voltage values}\}
\ge
n^{\gamma-o(1)}
}
\tag{14}
\]
for every prefix with the stated clean availability.

## 5. Global fixed-voltage multiplicity

Summing (12) over the \(N^2\) ordered prefixes gives
\[
\boxed{
\#\{
(c_1,c_2,c_3)\in\mathcal C^3:
\mathcal H(c_1,c_2,c_3)=H_0
\}
\le
4N^2n.
}
\tag{15}
\]

Checkpoint 16 gives
\[
\gg N^3
\]
clean nonzero-voltage triangles for \(N\gg n\).  Thus no single exact nonzero multi-level voltage can carry a positive proportion of a superlinear triangle family.

## 6. Interpretation

C01 checkpoint 18 retains the full switched-level vector and uses
\[
\mathcal V_{\rm ml}
=
\sum_i\varepsilon_i t_i r_i/h_i.
\]

Checkpoint 16 shows that on role-switched triangles this voltage is generically non-coboundary.

Checkpoint 17 adds:

\[
\boxed{
\text{fixed two-edge prefix + fixed nonzero voltage}
\Longrightarrow
O(n)\text{ physical closings}.
}
\]

So a superlinear carrier is forced to spread not only in switched exact levels but also in the **genuine B04 monodromy value**.

This is stronger than support spread in a coboundary exact shift.

## 7. Remaining successor

The \(4n\) fibre is not yet subpower, so voltage support alone is not a cancellation estimate.

The next aggregate step must combine the voltage value with one already-retained exact arithmetic coordinate.  The most promising choices are:

1. one closing switched exact level
   \[
   t_{31}=-(W_3-W_1);
   \]
   fixed \(t_{31}\) has only \(M^{o(1)}\) physical chord lifts;
2. one C02 natural shift / affine-center label;
3. the canonical single full B03 label on the closing edge.

For example, fixed prefix \(c_1,c_2\), fixed voltage \(H_0\), and fixed closing exact level \(t_{31}\) immediately reduce the closing fibre from \(4n\) to
\[
M^{o(1)}
\]
by the exact cubic chord-score fibre.

The live problem is therefore the **joint aggregation** of voltage and switched-level colors, not either fibre separately.
