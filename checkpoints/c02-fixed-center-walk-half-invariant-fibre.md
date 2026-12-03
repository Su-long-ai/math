# C02 checkpoint — fixed-center two-port walk half-invariant has constant fibre

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED joint walk-level voltage/one-character fibre on the live positive-tail chart. Scalar eighth remains OPEN.

This attacks the exact \(n\)-factor left in C08 checkpoint 22.

Fix one full center record. Its two source port chords share the same center root:
\[
c_i=(x,y_i),\qquad j_i=x-y_i\ne0,\qquad i=1,2.
\]
Fix an ordered pair of distinct graph-boundary roots
\[
z_1\ne z_2.
\]
A two-port walk chooses target chords
\[
d_i=(z_i,w_i).
\]
Write
\[
q_i=z_i-w_i.
\]

For each port retain the two genuine physical spectral coordinates:

1. the level-weighted B04 voltage contribution
   \[
   \zeta_i=\zeta(c_i,d_i);
   \]
2. the one-character B09 quotient phase
   \[
   \nu_i=\nu(c_i,d_i)\in\mathbf F_p^\times.
   \]

Define the walk half-invariant
\[
\boxed{
Z=\zeta_1+\zeta_2,\qquad
Q=\nu_1\nu_2.
}
\tag{1}
\]
Orientation signs only replace one or both coordinates by their inverse/sign variants; the same proof applies.

On the live prime pool
\[
p\equiv11\pmod{12}
\]
and the cleaned positive-tail chart, for every fixed center, fixed ordered boundary and prescribed live pair \((Z_0,Q_0)\),
\[
\boxed{
\#\{(w_1,w_2):(Z,Q)=(Z_0,Q_0)\}=O(1).
}
\tag{2}
\]
After restoring the original fixed-\(t\) neighbor-record provenance, the decorated two-port walk fibre is
\[
\boxed{M^{o(1)}.}
\tag{3}
\]

The proof is geometric but elementary. The key new point is that a positive-dimensional common component would have to be a \((1,1)\) graph, and the exact pole expansion of the genuine multilevel voltage rules every such graph out on the live chart.

---

## 1. Exact one-port voltage as a rational function of the target gap

Work with
\[
P_\kappa(X)=X^3+\kappa X.
\]
For one source
\[
c=(x,y),\qquad j=x-y,
\]
one fixed boundary \(z\), and target
\[
d=(z,z-q),
\]
put
\[
g=P_\kappa(x)-P_\kappa(y)
=j\bigl(j^2-3jx+3x^2+\kappa\bigr).
\tag{4}
\]

The exact B04 edge level is
\[
g-\bigl(P_\kappa(z)-P_\kappa(z-q)\bigr),
\]
and the genuine level-weighted voltage coordinate is
\[
\boxed{
\zeta_{j,z}(q)
=
\frac{
q\left[
g-q(q^2-3zq+3z^2+\kappa)
\right]
}{
j-q
}.
}
\tag{5}
\]

Write
\[
A_{j,z}(q)
=
q\left[
g-q(q^2-3zq+3z^2+\kappa)
\right],
\qquad
B_j(q)=j-q.
\tag{6}
\]
Then \(A\) has degree four and \(B\) degree one.

The finite pole \(q=j\) is genuine. Indeed
\[
A_{j,z}(j)
=
3j^2(x-z)(y+z).
\tag{7}
\]
On the retained positive tail,
\[
x,z,y>0,\qquad x\ne z,
\]
so (7) is nonzero.

At infinity,
\[
\zeta_{j,z}(q)
=
q^3+(j-3z)q^2
+\bigl(j^2-3zj+3z^2+\kappa\bigr)q
+O(1).
\tag{8}
\]

Hence, as a rational map on \(\mathbf P^1\),
\[
\boxed{
\operatorname{Pole}(\zeta_{j,z})
=
3[\infty]+[j].
}
\tag{9}
\]

This asymmetric \(3+1\) pole pattern is the rigidity used below.

---

## 2. The genuine one-character phase has degree at most two

For fixed source chord \(c=(x,y)\) and fixed boundary \(z\), C02's
\`c02-fixed-boundary-two-source-quotient-codegree.md\` writes the physical B09 quotient phase as
\[
\nu_{c,z}(w)
=
C_{c,z}\frac{N_{c,z}(w)}{D_{c,z}(w)},
\tag{10}
\]
where \(N,D\) are quadratics.

Cancel their common factor if the source-boundary pair lies on the already-classified exceptional menu. On the live nonzero-phase chart the reduced rational function is nonconstant and has degree at most two. This is also forced by the existing fixed-source fixed-phase fibre theorem.

After the invertible change \(w=z-q\), write the reduced form as
\[
\nu_i(q)=\frac{N_i(q)}{D_i(q)},
\qquad
\deg N_i,\deg D_i\le2.
\tag{11}
\]

For a prescribed live multiplicative half-invariant \(Q_0\ne0\), the phase equation is
\[
\boxed{
G_{Q_0}(q_1,q_2)
=
N_1(q_1)N_2(q_2)
-
Q_0D_1(q_1)D_2(q_2)
=0.
}
\tag{12}
\]
After reduction it has bidegree at most
\[
(2,2)
\tag{13}
\]
and no vertical or horizontal component on the live chart.

---

## 3. The walk-voltage level curve

For a prescribed \(Z_0\), equation
\[
\zeta_1(q_1)+\zeta_2(q_2)=Z_0
\]
clears to
\[
\boxed{
F_{Z_0}
=
A_1(q_1)B_2(q_2)
+
A_2(q_2)B_1(q_1)
-
Z_0B_1(q_1)B_2(q_2)
=0.
}
\tag{14}
\]
It has bidegree
\[
(4,4).
\tag{15}
\]

We prove that no live \(\mathbf F_p\)-defined positive-dimensional component of (12) can lie in (14).

---

## 4. Any common component must be a \((1,1)\) graph

Let \(C\) be an irreducible geometric component common to (12) and (14), and pass to its normalization.

Because \(C\) is contained in a curve of bidegree at most \((2,2)\), both coordinate projections
\[
q_1,q_2:C\to\mathbf P^1
\]
have degree at most two.

Neither is constant on a live component, because (12) has no vertical/horizontal component.

On \(C\),
\[
\zeta_1(q_1)+\zeta_2(q_2)=Z_0.
\tag{16}
\]
Therefore the two rational functions have identical pole divisors.

By (9), the possible pole orders contributed through a degree-\(\le2\) projection are

- over \(q_i=\infty\): \(3\) or \(6\);
- over \(q_i=j_i\): \(1\) or \(2\).

These two sets of orders are disjoint. Hence a pole above \(q_1=\infty\) cannot match a pole above \(q_2=j_2\), and conversely.

Thus the pullback divisors agree separately:
\[
\boxed{
q_1^\ast[\infty]=q_2^\ast[\infty],
\qquad
q_1^\ast[j_1]=q_2^\ast[j_2].
}
\tag{17}
\]

The rational function
\[
\frac{q_2-j_2}{q_1-j_1}
\]
therefore has neither zeros nor poles on the complete normalization of \(C\). It is constant:
\[
\boxed{
q_2-j_2=s(q_1-j_1)
}
\tag{18}
\]
for some \(s\ne0\).

So every positive-dimensional common component is contained in the \((1,1)\) graph
\[
\boxed{
q_2=sq_1+j_2-sj_1.
}
\tag{19}
\]

This conclusion used only the voltage pole pattern and the fact that the phase curve has projection degrees at most two.

---

## 5. No live \(\mathbf F_p\)-defined \((1,1)\) voltage component exists

Assume now that the graph (19) is defined over \(\mathbf F_p\). Then
\[
s\in\mathbf F_p^\times.
\]

Insert (19) into the rational identity
\[
\zeta_1(q)+\zeta_2(sq+j_2-sj_1)\equiv Z_0.
\tag{20}
\]

### Cubic coefficient

By (8), the \(q^3\) coefficient is
\[
1+s^3.
\]
Therefore
\[
s^3=-1.
\tag{21}
\]

Since
\[
p\equiv11\pmod{12}
\quad\Longrightarrow\quad
p\equiv2\pmod3,
\]
the cube map on \(\mathbf F_p^\times\) is bijective. Hence
\[
\boxed{s=-1.}
\tag{22}
\]

Thus
\[
q_2=-q_1+j_1+j_2.
\tag{23}
\]

### Quadratic coefficient

Comparing the \(q^2\) coefficient in (20) gives
\[
\boxed{
3(z_1+z_2)=4(j_1+j_2).
}
\tag{24}
\]

### Linear coefficient

Using (24), the \(q\) coefficient reduces to
\[
\boxed{
(j_1+j_2)\bigl(3z_1-2(j_1+j_2)\bigr)=0.
}
\tag{25}
\]

There are two cases.

#### Case A
\[
j_1+j_2=0.
\]
Then (24) gives
\[
z_1+z_2=0,
\]
impossible on the retained positive tail.

#### Case B
\[
3z_1=2(j_1+j_2).
\]
Together with (24),
\[
z_1=z_2,
\]
contradicting the clean ordered-boundary condition.

Therefore
\[
\boxed{
F_{Z_0}\text{ has no live }\mathbf F_p\text{-defined }(1,1)
\text{ component.}
}
\tag{26}
\]

---

## 6. Geometrically non-\(\mathbf F_p\) common components have only constant many physical points

Section 4 shows that every geometric common component is a \((1,1)\) graph.

If such a component is not defined over \(\mathbf F_p\), any \(\mathbf F_p\)-point on it also lies on its distinct Frobenius conjugate.

Two distinct \((1,1)\) curves in
\[
\mathbf P^1\times\mathbf P^1
\]
have intersection number two.

Since the total phase bidegree is at most \((2,2)\), there are only \(O(1)\) geometric components. Thus all non-\(\mathbf F_p\) common components together contain only \(O(1)\) physical \(\mathbf F_p\)-points.

After removing those components, the residual zero-dimensional intersection of a \((4,4)\) curve and a \((2,2)\) curve has intersection number at most
\[
4\cdot2+4\cdot2=16.
\tag{27}
\]

Hence the full live \(\mathbf F_p\) solution set of (12),(14) is absolutely bounded:
\[
\boxed{
\#\{(q_1,q_2):
F_{Z_0}=G_{Q_0}=0\}
=O(1).
}
\tag{28}
\]

A crude uniform constant such as \(24\) is sufficient; no optimization is needed.

Because
\[
w_i=z_i-q_i
\]
is bijective, this proves (2).

---

## 7. Restore original fixed-level record provenance

A pair \((w_1,w_2)\) determines the two crossed target chords
\[
d_1=(z_1,w_1),
\qquad
d_2=(z_2,w_2).
\]

C02's fixed-crossed-edge two-port provenance theorem gives, at the original exact nonzero level \(t\),
\[
M^{o(1)}
\]
original neighbor-record/port realizations above one fixed crossed target chord.

Applying it independently to the two ports gives
\[
\boxed{
\#\{\text{decorated two-port walks with fixed }
(r,z_1,z_2,Z,Q)\}
\le M^{o(1)}.
}
\tag{29}
\]

This is the coordinate-correct decorated version.

---

## 8. Removes the \(n\)-factor in C08 checkpoint 22 once voltage is retained

C08 checkpoint 22 fixes two full centers \(r,\bar r\) and studies pair states
\[
P=(s_1,s_2),
\qquad
Q=(s_3,s_4)
\]
with the same ordered graph boundary.

With only the physical one-character relation
\[
Q_{\rm phase}(P)=Q_{\rm phase}(Q),
\]
its Schur degree is
\[
nM^{o(1)}
\]
because one companion root remains free.

In the genuine joint spectrum, additive orthogonality also imposes
\[
Z(P)=Z(Q).
\]

Fixing \(P\) therefore prescribes the full half-invariant
\[
(Z,Q)
\]
of the second walk \(Q\).

By (29),
\[
\boxed{
\deg_{\rm joint}(P)
\le M^{o(1)},
\qquad
\deg_{\rm joint}^{\rm rev}(Q)
\le M^{o(1)}.
}
\tag{30}
\]

Thus the \(n\)-scale pair degree from C08 checkpoint 22 is not intrinsic once the genuine voltage coordinate is retained.

---

## 9. Weighted fixed-center Schur corollary

Let
\[
m_s=\frac1{N_{g(s)}},
\qquad
J_t=\sum_s m_s^2.
\]
For a pair state \(P=(s_1,s_2)\), put
\[
f(P)=m_{s_1}m_{s_2}.
\]

Let \(A^{\rm joint}_{r,\bar r}\) be the adjacency matrix of
\[
\partial P=\partial Q,
\qquad
Z(P)=Z(Q),
\qquad
Q_{\rm phase}(P)=Q_{\rm phase}(Q).
\tag{31}
\]

By (30), Schur gives
\[
\|A^{\rm joint}_{r,\bar r}\|_{2\to2}
\le M^{o(1)}.
\]
Also
\[
\sum_P f(P)^2\le J_t^2,
\]
and similarly on the \(Q\)-side. Hence
\[
\boxed{
\sum_{P\sim_{\rm joint}Q}
m_{s_1}m_{s_2}m_{s_3}m_{s_4}
\le
M^{o(1)}J_t^2.
}
\tag{32}
\]

The two center weights contribute
\[
m_r^2m_{\bar r}^2.
\]
Summing the two centers:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^2
\le
M^{o(1)}J_t^4.
}
\tag{33}
\]

Here \(K_{\xi,\chi}\) is the genuine twisted two-port walk matrix from C08 checkpoint 20.

No boundary-root load \(B_t\) and no free-companion factor \(n\) remains in this second spectral moment.

---

## 10. New upper bound for the joint collision energy

Pointwise, the phase-blind positive two-port estimate gives
\[
\|K_{\xi,\chi}\|_{HS}^2
\le
M^{o(1)}B_t^2J_t^2.
\tag{34}
\]

Therefore
\[
\begin{aligned}
\mathcal E_{H,\nu}
&=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4\\
&\le
\left(\sup_{\xi,\chi}\|K_{\xi,\chi}\|_{HS}^2\right)
\left(
\frac1{p(p-1)}
\sum_{\xi,\chi}\|K_{\xi,\chi}\|_{HS}^2
\right).
\end{aligned}
\]
Using (33),(34),
\[
\boxed{
\mathcal E_{H,\nu}
\le
M^{o(1)}B_t^2J_t^6.
}
\tag{35}
\]

Together with C08 checkpoint 21,
\[
\boxed{
\mathcal E_{H,\nu}
\le
M^{o(1)}
\min\left(
A_tB_t^3J_t^4,\,
B_t^2J_t^6
\right).
}
\tag{36}
\]

This is a new genuine two-sided spectral alternative.

The first branch is strongest when \(J_t^2\gtrsim A_tB_t\); the second is strongest when
\[
J_t^2\lesssim A_tB_t.
\]

---

## 11. Exact remaining obstruction

The local two-port half-invariant geometry is now closed:

- fixed center + boundary + \((Z,Q)\): constant physical target-pair fibre;
- original record provenance: subpower;
- fixed-center joint pair-state degree: subpower;
- the previous free \(n\)-companion factor is removed.

What remains is quantitative, not algebraic:
combine the simultaneous upper bounds (36) with the hard-level lower bounds and the harmonic/shared-root relations for
\[
A_t,\ B_t,\ J_t.
\]

If those inequalities still admit a scalar-failure exponent regime, that regime is the next exact inverse target. No further fixed-center companion geometry should be revisited.

No scalar-eighth closure is claimed.
