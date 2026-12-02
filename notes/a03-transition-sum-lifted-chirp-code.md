# A03 — the transition-sum lift is a near-injective non-telescoping coordinate

Status: **PROVED exact code and cycle extension.**

This connects A03's exact resultant coordinates to A01's endpoint-transition
quadratic chirps and A05's fully rainbow active-row cycle.

Let
\[
P(X)=aX^3+bX^2+cX+d
\]
and consider a four-distinct record \(r=(x,y,z,w)\) with exact carry
\[
t=P(x)-P(y)-P(z)+P(w).
\]
Define the two cross-transition scores
\[
u=P(z)-P(x),\qquad v=P(w)-P(y),
\]
and their transition-sum coordinate
\[
\boxed{\Sigma=u+v.}
\]
Then, identically,
\[
\boxed{t=v-u,\qquad
u=\frac{\Sigma-t}{2},\qquad
v=\frac{\Sigma+t}{2}.}
\tag{1}
\]

## 1. The exact \((t,\Sigma)\) code has subpower fibres

Let
\[
D_P(s)=\#\{(r,r')\in A^2:P(r)-P(r')=s\}
\]
and assume the standard nonzero cubic-difference bound
\[
D_P(s)\le M^{o(1)}\qquad(s\ne0).
\]
On the cleaned first-prime core, \(P(A)\bmod p\) is injective. Since
\(p\mid t\), if \(u=0\) then \(P(z)=P(x)\), hence \(z=x\), contrary to
four-distinctness. Similarly \(v\ne0\).

For fixed \((t,\Sigma)\), (1) fixes the two nonzero exact differences
\(u,v\). The pairs \((x,z)\) and \((y,w)\) are independent binary
cubic-difference fibres. Therefore
\[
\boxed{
\#\{r:\ (t(r),\Sigma(r))=(t,\Sigma)\}
\le D_P(u)D_P(v)=M^{o(1)}.
}
\tag{2}
\]

Consequently, if one maximal bad \((p,t)\) cell contains
\[
m\ge n^{1+\delta/2-o(1)}
\]
records, then
\[
\boxed{
|\operatorname{supp}\Sigma\text{ on this cell}|
\ge n^{1+\delta/2-o(1)}.
}
\tag{3}
\]
This is an exact integer lift statement; it is stronger than merely having
many residues modulo \(p\).

## 2. Rooted fibres are also subpower

Fix any one of the four physical slots, for example \(x\), together with
\(t,\Sigma\). Equation (1) fixes \(u\), so
\[
P(z)=P(x)+u
\]
has at most three integer roots \(z\). For each such \(z\), the other
transition pair \((y,w)\) has at most \(D_P(v)=M^{o(1)}\) choices.
Thus
\[
\boxed{
\#\{r:\ x(r)=x,\ (t(r),\Sigma(r))=(t,\Sigma)\}
\le3M^{o(1)}.
}
\tag{4}
\]
The same argument applies with any of \(y,z,w\) fixed.

In particular, \(\Sigma\) can be added to A05's global rainbow edge-color
list on the fixed-\((p,t)\) cell: equality of \(\Sigma\) has only
\(M^{o(1)}\) competing records, even before restricting to a graph vertex.

## 3. It is exactly the sum coordinate of A01's quadratic endpoint chirps

Put
\[
h_1=z-x,\qquad h_2=w-y,
\]
\[
\xi_1=\phi(z)-\phi(x),\qquad
\xi_2=\phi(w)-\phi(y),
\qquad \phi(s)=3as^2+2bs.
\]
A01's exact endpoint-transition identity gives
\[
u=\tau_{h_1}(\xi_1),\qquad
v=\tau_{h_2}(\xi_2),
\]
where
\[
\tau_h(\xi)=
\frac{\xi^2}{12ah}
+\frac{(12ac-4b^2)h}{12a}
+\frac{ah^3}{4}.
\]
Hence
\[
\boxed{
t=\tau_{h_2}(\xi_2)-\tau_{h_1}(\xi_1),\qquad
\Sigma=\tau_{h_2}(\xi_2)+\tau_{h_1}(\xi_1).
}
\tag{5}
\]

The common-carry condition \(p\mid t\) implies
\[
\tau_{h_1}(\xi_1)\equiv
\tau_{h_2}(\xi_2)\equiv \Sigma/2\pmod p.
\]
But \(\Sigma\) itself retains the exact integer lift of the common
transition score. Indeed
\[
u=(\Sigma-t)/2
\]
is precisely the quotient-lift variable that disappears if one reduces
the chirp equation modulo \(p\) too early.

This is the natural two-transition coordinate for attacking A01's
row-conditioned chirp problem. It does **not** assert a uniform chirp
bound for arbitrary rank-one coefficients; A01's rank-one obstruction
rules that out.

## 4. A05's fully rainbow cycle gains a non-telescoping label

Write a cycle record in the A05 orientation as
\[
r_i=(x_i,x_{i+1},c_i,d_i),\qquad x_{\ell+1}=x_1,
\]
with common exact carry \(t_0\). Define
\[
\Sigma_i=
P(c_i)-P(x_i)+P(d_i)-P(x_{i+1}).
\]
By (4), equality of \(\Sigma_i\) has subpower fibre on the fixed
\((p,t_0)\) cell. It can therefore be included among the global edge
colors in the existing Janzer/rainbow-cycle extraction. The resulting
bounded physical cycle may be required to have all \(\Sigma_i\) pairwise
distinct, in addition to the existing rainbow labels
\[
g,h,A,B,C,R,\Omega,N.
\]

The cycle sum is
\[
\boxed{
\sum_i\Sigma_i
=
\sum_i\bigl(P(c_i)+P(d_i)\bigr)
-2\sum_iP(x_i).
}
\tag{6}
\]
By contrast, the common carry only imposes
\[
\sum_i\bigl(P(c_i)-P(d_i)\bigr)=-\ell t_0,
\]
because the graph-edge differences
\(\sum_i(P(x_i)-P(x_{i+1}))\) telescope to zero.

Thus \(\Sigma\) is not the carry cocycle: it records the companion
pair-sums, and its cycle sum is not forced by the closed graph walk or by
the common carry. It supplies the first exact non-telescoping transition
observable on A05's fully rainbow cycle.

## 5. Exact bridge from the transition determinant to A03's resultant

Let
\[
j=x-y,\qquad j'=z-w,\qquad h=j-j'=h_2-h_1,
\]
and use A03's resultant
\[
R=(x-y)(x-z)(w-y)(w-z)=jj'h_1h_2.
\]
The endpoint-potential determinant
\[
J=h_2\xi_1-h_1\xi_2
\]
satisfies
\[
\frac{\xi_1}{h_1}-\frac{\xi_2}{h_2}
=3a(j+j'),
\qquad
J=3ah_1h_2(j+j').
\]
Consequently
\[
\boxed{
J^2
=
9a^2h_1^2h_2^2h^2
+
36a^2h_1h_2R.
}
\tag{7}
\]
This gives an exact algebraic bridge between the physical endpoint-chirp
coordinates, the ordinary defect, and the four-gap resultant.

The pair \((\Sigma,J)\), together with \(t,h_1,h_2\), retains both the
quadratic chirp sum and the Jacobi/determinant direction; it is a natural
candidate coordinate system for the next signed switching estimate.

## 6. What remains open

- Exact \(\Sigma\)-dispersion does not imply that the residues
  \(\Sigma\bmod p\) are distinct; the exact lift must be retained through
  the signed step.
- The result does not by itself bound the row-normalized cross-row
  covariance. A01's arbitrary rank-one chirp counterexample remains valid.
- The next theorem must combine the exact \((t,\Sigma)\) fibre, the
  reciprocal \(1/N_g\) row weights, and the two-transition chirp frame
  before projecting \(\Sigma\) to a residue.

## 7. Next

1. Add \(\Sigma\) to A05's fully rainbow active-row cycle and preserve the
   exact value, not just its residue.
2. Form the row-conditioned two-transition kernel in
   \((h_1,\xi_1,h_2,\xi_2)\), keeping \(t\) and \(\Sigma\) as the exact
   difference/sum coordinates.
3. Use (7) to retain the A03 resultant phase in the same operator.
   The target is a signed/Bessel estimate on the tiny-row bad cell, not a
   uniform estimate for arbitrary rank-one weights.
