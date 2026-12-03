# C02 checkpoint — explicit factorization of the two-edge Jacobian exceptional surface

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact symbolic factorization / uniform nonverticality of the C01 two-edge Jacobian. Scalar eighth remains OPEN.

C01's generic two-edge exact-composite theorem leaves one explicit
Jacobian exceptional equation
\[
\Delta_2(B_1,L_1,B_2,L_2)=0.
\]

This checkpoint computes that determinant exactly.

Write
\[
K=9a^2t_*\ne0,\qquad D_c=3ac-b^2,
\]
and use the live unit-branch shape coordinates
\[
B_i=\alpha_i-1,\qquad L_i.
\]

Then
\[
\boxed{
\det D\mathcal J_2
=
\frac{
4K^{10}(B_1+1)(B_2+1)
}{
B_1^{13}B_2^{13}
}
\,H(B_1,L_1,B_2,L_2),
}
\tag{1}
\]
where:

- \(H\in\mathbf Z[B_1,L_1,B_2,L_2]\);
- \(H\) is independent of \(D_c\);
- \(H\) is independent of \(K\);
- \(\deg H=16\);
- its bidegree in each edge-shape pair is at most \(8\);
- \(\deg_{B_i}H=8\), \(\deg_{L_i}H=4\).

The two chart factors
\[
B_i+1=\alpha_i
\]
are already excluded by the live nonzero-companion-gap chart, while
\[
B_i=0
\]
is the usual \(\alpha_i=1\) denominator singularity.

Thus on the live chart the only genuine Jacobian exception is
\[
\boxed{H=0.}
\tag{2}
\]

---

## 1. Exact recursion

For one unit branch, C01's exact edge relation is
\[
A_2\Delta^3+3A_1W\Delta^2+3B(W^2+D_c)\Delta=3K,
\]
with
\[
A_1=(L+\alpha)^2-L^2-1,\qquad
A_2=(L+\alpha)^3-L^3-1,\qquad
\alpha=B+1.
\]

Put
\[
\Delta=\sum_{m\ge2}d_mW^{-m}.
\]

Recursively solving the coefficient equations through \(m=11\), composing
two such unit germs, and differentiating
\[
\mathcal J_2=(c_2,c_5,c_8,c_{11})
\]
with respect to
\[
(B_1,L_1,B_2,L_2)
\]
gives (1).

The calculation is exact over \(\mathbf Q[K,D_c]\); no numerical
interpolation is used.

At C01's test point
\[
(B_1,L_1,B_2,L_2)=(1,1,2,1),
\]
(1) evaluates to
\[
\frac{28125}{128}K^{10},
\]
recovering the previously proved checkpoint value.

---

## 2. The residual factor does not depend on the cubic depression parameter

A priori the coefficients
\[
c_8,\ c_{11}
\]
contain \(D_c\)-terms.

In the full four-by-four determinant all such terms cancel:
\[
\boxed{
\partial_{D_c}H=0.
}
\tag{3}
\]

Therefore the same exceptional shape polynomial governs:

- the pure cube;
- every depressed cubic;
- every original cubic after affine normalization.

No \(D_c=0\) exceptional family appears.

---

## 3. Uniform nonverticality in either edge shape

The crucial coefficients are
\[
\boxed{
[B_2^4L_2^4]H=105B_1^8,
}
\tag{4}
\]
and symmetrically
\[
\boxed{
[B_1^4L_1^4]H=105B_2^8.
}
\tag{5}
\]

Hence on the live chart
\[
B_1B_2\ne0,
\]
neither specialization can vanish identically:
\[
\boxed{
H(B_1,L_1,\cdot,\cdot)\not\equiv0
\quad\text{for every live }(B_1,L_1),
}
\tag{6}
\]
\[
\boxed{
H(\cdot,\cdot,B_2,L_2)\not\equiv0
\quad\text{for every live }(B_2,L_2).
}
\tag{7}
\]

This removes an important potential pathology:

> there is no first-edge shape for which **every** second-edge shape is
> Jacobian-exceptional, and vice versa.

For each fixed live first shape, the exceptional second shapes lie on one
proper algebraic curve of degree at most \(8\).  The same statement holds
with the two edges reversed.

---

## 4. Consequence for the shortest-theta exceptional branch

C02 already proved:

- on \(\Delta_2\ne0\), the exact two-edge composite germ is a two-sided
  locally \(M^{o(1)}\)-bounded path colour;
- one exact turn difference \(D\) has only \(M^{o(1)}\) physical arms on a
  fixed common boundary;
- every prescribed two-edge voltage is a proper bounded-degree condition
  in the augmented shortest-path code.

Equation (6) now shows that the remaining
\[
\Delta_2=0
\]
branch is not caused by a one-edge shape degeneracy.

It is a genuine **incidence relation between the two consecutive edge
shapes**:
\[
\boxed{
H\bigl(\operatorname{shape}(e_1),\operatorname{shape}(e_2)\bigr)=0.
}
\tag{8}
\]

For every fixed first edge shape, only a bounded-degree curve of second
shapes is allowed.

Thus the next task is an incidence/codegree theorem for the actual physical
shape sets, not another local branch classification.

---

## 5. Incidence target

Let \(\mathscr S_1,\mathscr S_2\) be the physical first/second-edge shape
sets occurring in the shortest hard-level path carrier.

A fixed exact edge shape has only \(M^{o(1)}\) physical realizations by the
C01 exact-shape theorem.

Therefore any power-large exceptional path family forces a power-large
incidence count
\[
I_H
=
\#\{(s_1,s_2)\in\mathscr S_1\times\mathscr S_2:H(s_1,s_2)=0\}
\]
between two actual two-dimensional shape sets.

Because of (6)--(7), both projections of the hypersurface
\[
H=0
\]
are generically finite-to-curve rather than containing a full vertical or
horizontal plane.

The highest-value successor is now to prove a Pach--Sharir / resultant
codegree bound for this explicit curve family, or isolate the finite first
shape locus where two specialized \(H\)-curves share a component.

No global STATUS.md or HANDOFF.md edit is made.
