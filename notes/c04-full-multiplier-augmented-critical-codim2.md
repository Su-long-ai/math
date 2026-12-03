# C04 checkpoint 43 — the full edge-1 multiplier quadratic removes every divisorial augmented critical locus

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED codimension-two augmented critical theorem. Scalar eighth remains OPEN on the lower-dimensional physical residual / global placement.

Checkpoint 42 shows that the old universal four-jet divisor \(H=0\) is not
a critical component after adding the multiplier trace \(S_1\).

This checkpoint strengthens that statement substantially.

Retain the **full monic multiplier quadratic** of edge 1,
\[
q_1(z)=z^2-S_1z+P_1.
\]
Consider the five-coordinate exact B04 map
\[
\boxed{
\Phi_1
=
(c_2,c_5,c_8,S_1,P_1).
}
\tag{1}
\]

Two explicit \(4\times4\) Jacobian minors are
\[
D_{S_1}
=
\det D(c_2,c_5,c_8,S_1),
\]
\[
D_{P_1}
=
\det D(c_2,c_5,c_8,P_1).
\]

For every depressed cubic and every nonzero exact level,
\[
D_{S_1}
=
\frac{
6K^6(B_1+1)(B_2+1)
}{
\text{live denominators}
}
J_{S_1},
\tag{2}
\]
\[
D_{P_1}
=
\frac{
6K^6(B_1+1)(B_2+1)
}{
\text{live denominators}
}
J_{P_1},
\tag{3}
\]
where

\[
\boxed{
\deg J_{S_1}
=
\deg J_{P_1}
=
11,
}
\tag{4}
\]
both residuals are irreducible over \(\mathbf Q\), and
\[
\boxed{
\gcd(J_{S_1},J_{P_1})=1.
}
\tag{5}
\]

Therefore, on the live chart,
\[
\operatorname{rank}D\Phi_1<4
\]
implies
\[
\boxed{
J_{S_1}=J_{P_1}=0.
}
\tag{6}
\]

Since two coprime nonzero polynomials in the four-dimensional affine shape
space have no common codimension-one component,
\[
\boxed{
\dim\{\operatorname{rank}D\Phi_1<4\}
\le2.
}
\tag{7}
\]

Thus retaining the full physical multiplier quadratic of **one edge**
removes every divisorial augmented critical obstruction.  The old
\(H=0\) surface is not replaced by another hypersurface.

The same theorem holds with edge 2.

---

## 1. Exact multiplier coefficients

For
\[
\alpha=B+1,
\]
put
\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1.
\]

The nontrivial B04 multiplier polynomial is
\[
A_2(z-1)^2+3A_1(z-1)+3B.
\]
After division by \(A_2\),
\[
q_{\alpha,L}(z)=z^2-Sz+P
\]
with
\[
\boxed{
S=\frac{2A_2-3A_1}{A_2},
}
\tag{8}
\]
\[
\boxed{
P=\frac{A_2-3A_1+3B}{A_2}.
}
\tag{9}
\]

These are genuine B04 shape invariants, not auxiliary Fourier variables.

---

## 2. Exact symbolic factorization

Use the same general recursion as checkpoint 42:
\[
A_2\Delta^3
+
3A_1W\Delta^2
+
3B(W^2+D_c)\Delta
=
3K.
\]

Compose two edge germs and extract
\[
(c_2,c_5,c_8).
\]

For both \(S_1\) and \(P_1\), exact differentiation gives a common scalar
factor
\[
6K^6(B_1+1)(B_2+1).
\]

After removing the live denominators, the residual numerators satisfy
\[
\deg J_{S_1}
=
\deg J_{P_1}
=
11,
\]
with multidegree
\[
(7,4,4,2)
\]
in
\[
(B_1,L_1,B_2,L_2).
\]

Exact factorization over \(\mathbf Q\) leaves each polynomial irreducible.

Moreover
\[
\boxed{
\gcd(J_{S_1},J_{P_1})=1.
}
\tag{10}
\]

All \(D_c\)-dependence cancels; \(K\) survives only as \(K^6\).

---

## 3. Relation to the old universal divisor

Let \(H\) be the irreducible degree-16 residual of the old four-jet
Jacobian.

Exact gcd computations give
\[
\gcd(H,J_{S_1})=1,
\qquad
\gcd(H,J_{P_1})=1.
\tag{11}
\]

Hence on the old branch
\[
H=0,
\]
the full edge-1 multiplier quadratic leaves only
\[
\boxed{
H=J_{S_1}=J_{P_1}=0.
}
\tag{12}
\]

Even without proving the exact dimension of (12), this is already a
strict strengthening of the previous proof-order state:

- there is no universal \(H\)-component;
- there is no replacement multiplier-trace divisor;
- there is no replacement multiplier-product divisor;
- every remaining bad family must satisfy at least two independent
  augmented rank equations.

---

## 4. Edge-2 symmetry

Define
\[
\Phi_2=(c_2,c_5,c_8,S_2,P_2).
\]

Its two residual minors
\[
J_{S_2},J_{P_2}
\]
are irreducible degree-11 polynomials with multidegree
\[
(4,2,7,4).
\]

Exact gcd checks give
\[
\boxed{
\gcd(J_{S_2},J_{P_2})=1.
}
\tag{13}
\]

In fact all four residuals
\[
J_{S_1},J_{P_1},J_{S_2},J_{P_2}
\]
are pairwise coprime.

Thus either edge's full multiplier quadratic separately removes every
codimension-one rank-drop component.

---

## 5. Physical meaning

C02 checkpoint 38 proves
\[
(p,t,a,U,h,\Omega)
\Longrightarrow
O(1)\text{ possible shapes }(\alpha,L),
\]
hence \(O(1)\) possible multiplier pairs \((S,P)\).

Therefore carrying \((S_i,P_i)\) as exact deterministic edge colours is
compatible with the already-retained physical/canonical path data.

No new harmonic projector is inserted.

The result is precisely the type of second-B04-branch augmentation requested
by C01's latest shortest-theta handoff.

---

## 6. Successor

The algebraic residual is no longer a hypersurface problem.

The highest-value next step is to intersect
\[
J_{S_1}=J_{P_1}=0
\]
(and, on the old branch, also \(H=0\))
with the fixed physical/rainbow constraints
\[
(h_1,t_1,\Omega_1),
\qquad
(h_2,t_2,\Omega_2).
\]

C02's Hadamard theorem says that fixing
\[
(h,t,\Omega,P)
\]
already leaves an absolute physical edge fibre.

Hence one should now prove one of:

1. the codimension-two augmented critical set has only \(M^{o(1)}\)
   physical shortest-theta arms after the fixed colours are imposed; or
2. every positive-dimensional component forces a multiplier norm/split
   relation already paid by C01/C02.

Do not return to deleting the universal \(H=0\) surface after theta
extraction.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
