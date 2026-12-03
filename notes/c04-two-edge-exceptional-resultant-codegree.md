# C04 checkpoint 41 — the two-edge Jacobian exception has bounded codegree off a proper pair-resultant locus

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED algebraic incidence reduction for the shortest-theta exceptional branch. Scalar eighth remains OPEN on the proper shared-component pair locus / concentrated structural branches.

C02 has reduced the shortest common-boundary theta to the explicit Jacobian
exception
\[
H(B_1,L_1,B_2,L_2)=0,
\]
where \(H\) has total degree 16 and degree at most 8 in each edge-shape pair.

This checkpoint reconstructs \(H\) independently from the exact edge-germ
recursion and proves two additional facts:

1. \[
   \boxed{
   H\ \text{is irreducible over }\mathbf Q
   }
   \]
   as a polynomial in all four shape variables.
2. The two specialized second-shape curves
   \[
   C_{(1,1)}:\ H(1,1,B_2,L_2)=0,
   \qquad
   C_{(2,1)}:\ H(2,1,B_2,L_2)=0
   \]
   are coprime in \(\mathbf Q[B_2,L_2]\).

Consequently the family
\[
C_s=\{t:H(s,t)=0\},
\qquad s=(B_1,L_1),
\]
does **not** have a universal shared component.  Pairs of first shapes whose
specialized curves share a component lie in a **proper bounded-degree
algebraic pair locus**.

Away from that locus, Bézout gives absolute codegree
\[
\boxed{
|C_s\cap C_{s'}|\le64
\qquad(s\ne s').
}
\]

This converts the entire \(\Delta_2=0\) shortest-theta branch into a standard
bounded-codegree incidence problem plus one explicit proper pair-resultant
exception.

---

## 1. Independent exact reconstruction

Set \(K=1\), \(D_c=0\).  This is legitimate because C02 already proved that
the residual factor \(H\) is independent of \(K,D_c\), apart from the
displayed overall \(K^{10}\) factor.

For one edge let
\[
\alpha=B+1,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1,
\]
and write
\[
\Delta(W)=\sum_{m=2}^{11}d_mW^{-m}.
\]
The exact unit-branch equation becomes
\[
A_2\Delta^3+3A_1W\Delta^2+3BW^2\Delta=3.
\tag{1}
\]

Solving coefficient-by-coefficient determines \(d_2,\ldots,d_{11}\)
rationally in \((B,L)\).

Compose two edge germs
\[
F_i(W)=W+\Delta_i(W)
\]
and retain
\[
\mathcal J_2=(c_2,c_5,c_8,c_{11}).
\]
Exact symbolic differentiation gives
\[
\det D\mathcal J_2
=
\frac{4(B_1+1)(B_2+1)}
{B_1^{13}B_2^{13}}
H(B_1,L_1,B_2,L_2),
\tag{2}
\]
recovering C02's factorization.

The regression accompanying this note performs the whole calculation over
\(\mathbf Q\); no interpolation or floating-point reconstruction is used.

It independently verifies

\[
\deg H=16,
\quad
\deg_{B_1}H=\deg_{B_2}H=8,
\quad
\deg_{L_1}H=\deg_{L_2}H=4,
\tag{3}
\]
and
\[
[B_2^4L_2^4]H=105B_1^8,
\qquad
[B_1^4L_1^4]H=105B_2^8.
\tag{4}
\]

---

## 2. Global irreducibility of the residual factor

Exact factorization in
\[
\mathbf Q[B_1,L_1,B_2,L_2]
\]
returns
\[
\boxed{
H
}
\]
itself as the unique nonconstant factor, with multiplicity one.

Thus \(H\) is absolutely primitive over \(\mathbf Q\) in the sense needed
here: in particular there is no nonconstant factor depending only on the
first shape or only on the second shape.

This strengthens C02's nonverticality statement.  The exceptional surface is
not a product of a one-edge bad-shape curve with the other free edge.

---

## 3. A concrete coprime pair of specialized curves

Specialize the first shape to
\[
s=(1,1),
\qquad
s'=(2,1).
\]
Exact multivariate gcd computation in
\[
\mathbf Q[B_2,L_2]
\]
gives
\[
\boxed{
\gcd\bigl(
H(1,1,B_2,L_2),
H(2,1,B_2,L_2)
\bigr)=1.
}
\tag{5}
\]

The regression also checks several independent pairs, but (5) alone is
enough to prove that the shared-component relation is not identically true
on the first-shape pair space.

---

## 4. Proper pair-resultant locus

For two first shapes
\[
s=(B,L),\qquad
s'=(B',L'),
\]
put
\[
F_s(U,V)=H(B,L,U,V),
\qquad
F_{s'}(U,V)=H(B',L',U,V).
\]

If the two plane curves share an irreducible component, then their gcd in
\(\overline{\mathbf Q}[U,V]\) is nonconstant.

A common component has positive degree in at least one of \(U,V\). Therefore
it forces at least one of the two univariate resultants
\[
\operatorname{Res}_V(F_s,F_{s'}),
\qquad
\operatorname{Res}_U(F_s,F_{s'})
\]
to vanish identically in the remaining variable.

Equivalently, all coefficients of one of these two resultants vanish.
These coefficient conditions are bounded-degree polynomial equations in
\[
(B,L,B',L').
\]

By the coprime specialization (5), neither resultant system is identically
zero on pair space. Hence the shared-component pairs are contained in a
finite union
\[
\boxed{
\mathfrak R\subset
\mathbf A^2\times\mathbf A^2
}
\tag{6}
\]
of **proper bounded-degree algebraic subsets**.

No theta size, row weight, or prime scale enters the degree of
\(\mathfrak R\).

---

## 5. Absolute codegree off \(\mathfrak R\)

If
\[
(s,s')\notin\mathfrak R,
\]
the specialized curves \(C_s,C_{s'}\) have no common irreducible component.

Each has total degree at most 8 in the second-shape plane.  Projective Bézout
therefore gives
\[
\boxed{
|C_s\cap C_{s'}|
\le
8\cdot8
=
64
}
\tag{7}
\]
over the algebraic closure, counting multiplicity.

Hence any physical second-shape set inherits the same ordinary codegree cap.

By symmetry the identical theorem holds after exchanging the two edge roles.

---

## 6. Incidence inequality for a finite physical shape carrier

Let
\[
\mathscr S_1,\mathscr S_2
\]
be finite live first/second physical shape sets, with
\[
N_1=|\mathscr S_1|,
\qquad
N_2=|\mathscr S_2|.
\]
Let
\[
I
=
\#\{(s,t)\in\mathscr S_1\times\mathscr S_2:H(s,t)=0\}.
\tag{8}
\]

Let
\[
E_1
=
\#\bigl\{
\{s,s'\}\subset\mathscr S_1:
(s,s')\in\mathfrak R
\bigr\}
\tag{9}
\]
be the number of exceptional unordered first-shape pairs.

For \(t\in\mathscr S_2\), let \(d_t\) be its incidence degree. Then
\[
\sum_t d_t=I
\]
and
\[
\sum_t\binom{d_t}{2}
=
\sum_{\{s,s'\}}
|C_s\cap C_{s'}\cap\mathscr S_2|.
\]
Nonexceptional pairs contribute at most 64 by (7); exceptional pairs are
bounded trivially by \(N_2\). Thus
\[
\sum_t\binom{d_t}{2}
\le
64\binom{N_1}{2}
+
N_2E_1.
\tag{10}
\]

Since
\[
\sum_t d_t^2
=
I+2\sum_t\binom{d_t}{2},
\]
Cauchy gives the exact incidence reduction
\[
\boxed{
\frac{I^2}{N_2}
\le
I
+
64N_1^2
+
2N_2E_1.
}
\tag{11}
\]

In particular, if the pair-resultant branch is absent,
\[
E_1=0,
\]
then
\[
\boxed{
I
\ll
N_2+N_1\sqrt{N_2}.
}
\tag{12}
\]

The symmetric estimate is
\[
I
\ll
N_1+N_2\sqrt{N_1}
\]
away from the corresponding second-shape pair-resultant locus.

For balanced shape sets of size \(N\), the ordinary exceptional-surface
incidence is therefore
\[
\boxed{
I\ll N^{3/2}
}
\tag{13}
\]
unless many physical shape pairs lie on the proper pair-resultant locus.

---

## 7. What a power-large exceptional theta now forces

Suppose a shortest-theta \(\Delta_2=0\) family produces incidence count
\(I\) above the ordinary \(N^{3/2}\) codegree scale.

Equation (11) forces
\[
\boxed{
E_1
\ge
\frac1{2N_2}
\left(
\frac{I^2}{N_2}
-I
-64N_1^2
\right).
}
\tag{14}
\]

Thus super-Kővári–Sós–Turán concentration cannot be hidden in generic
Jacobian-exceptional arms.  It creates polynomially many pairs of first
physical shapes on the explicit bounded-degree shared-component locus
\(\mathfrak R\).

This is the correct successor object for the concentrated shortest-theta
branch.

---

## 8. Successor

Do not revisit generic \(\Delta_2\ne0\) arms; they already have locally
subpower exact-germ colour.

The only remaining shortest-theta algebra is:

\[
\boxed{
\text{physical pair-resultant concentration on }\mathfrak R.
}
\]

Highest-value next steps:

1. compute/factor one defining pair-resultant coefficient of
   \(\mathfrak R\);
2. intersect it with the exact-turn \(D\) decoder / common-boundary path
   equations;
3. prove that every positive-dimensional physical component is one of the
   already-paid affine/reflected/identity lanes, or obtain a growing exact
   counterfamily.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
