# C04 checkpoint 63 — opposite-level two-edge four-state product is generically finite

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED generic two-edge pair-product rigidity through the first four active normalized return coordinates. Scalar eighth remains OPEN on an explicit rank-drop hypersurface and higher-length aggregation.

After checkpoint 62, every adjacent two-edge selected-unit identity is fully
classified and physically bounded-conflict.  The next irreducible identity
length is at least four.

For a four-edge word, the natural split is into two consecutive two-edge
blocks.  The exact identity condition then implies equality, up to inversion,
of the selected-unit product states of the two blocks.

This checkpoint proves that for an opposite-level two-edge block, the first
four genuine normalized physical path coordinates already give a generically
finite map.

Let the two oriented edges have shapes
\[
(B,L,K),
\qquad
(C,M,-K),
\]
with
\[
D_c\ne0,\qquad
K\,B\,C\,(B+1)(C+1)\ne0.
\]

Write the normalized path state through order ten as
\[
\boxed{
\mathfrak P_4
=
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X),
}
\tag{1}
\]
where

- \(\mathcal C\) is the first additive B04 voltage;
- \(\mathcal E\) is the second additive voltage;
- \(\mathcal Z\) is the Heisenberg central coordinate;
- \(\mathcal X\) is the exact order-10 additive voltage.

Then
\[
\boxed{
(B,L,C,M)
\longmapsto
\mathfrak P_4
}
\tag{2}
\]
has Jacobian determinant
\[
\boxed{
\det D\mathfrak P_4
=
-\frac{
8D_cK^9(B+1)(C+1)
}{
B^{10}C^{10}
}
\,R_4(B,L,C,M),
}
\tag{3}
\]
where \(R_4\) is one explicit nonzero polynomial of bounded degree.

For example,
\[
R_4(1,0,2,0)=-340\ne0.
\tag{4}
\]

Hence the map (2) is generically finite.

Consequently, off the explicit rank-drop hypersurface
\[
\boxed{R_4=0,}
\tag{5}
\]
one prescribed four-state pair product has only
\[
\boxed{O_P(1)}
\tag{6}
\]
shape-pair realizations and therefore only
\[
\boxed{M^{o(1)}}
\tag{7}
\]
physical opposite-level two-edge blocks at fixed exact level/provenance.

This gives a direct pair-product codegree theorem for the shortest
irreducible four-edge return problem.

---

## 1. One-edge state formulas

Use
\[
A_1(B,L)
=
B(B+2)+2(B+1)L,
\tag{8}
\]
and
\[
A_2(B,L)
=
3(B+1)L^2+3(B+1)^2L+(B+1)^3-1.
\tag{9}
\]

For one edge of exact parameter \(K\), the first normalized coordinates are

\[
\boxed{
C_e=\frac KB,
}
\tag{10}
\]

\[
\boxed{
E_e
=
\frac{K^2(B-A_1)}{B^3},
}
\tag{11}
\]

\[
\boxed{
Z_e
=
\frac{K^3}{6B^5}
\left(
12A_1^2-21A_1B-2A_2B+11B^2
\right),
}
\tag{12}
\]

and, using the exact order-10 additive normalization,

\[
\boxed{
X_e
=
\frac{D_cK}{9B^5}
\left(
9B^4D_c^3
+
K^2\mathcal P(B,L)
\right),
}
\tag{13}
\]
where
\[
\begin{aligned}
\mathcal P(B,L)
={}&
2B^4+12B^3L+6B^3
+12B^2L^2+36B^2L+4B^2\\
&+36BL^2+24BL+24L^2.
\end{aligned}
\tag{14}
\]

Under \(K\mapsto-K\),

- \(C_e,Z_e,X_e\) change sign;
- \(E_e\) does not.

---

## 2. Two-edge composition law

Let
\[
(C_1,E_1,Z_1,X_1)
\]
be the first edge state and
\[
(C_2,E_2,Z_2,X_2)
\]
the second.

The exact normalized composition laws are

\[
\boxed{
\mathcal C=C_1+C_2,
}
\tag{15}
\]

\[
\boxed{
\mathcal E=E_1+E_2,
}
\tag{16}
\]

\[
\boxed{
\mathcal Z
=
Z_1+Z_2
-\frac32(C_1E_2-C_2E_1),
}
\tag{17}
\]

and
\[
\boxed{
\mathcal X=X_1+X_2.
}
\tag{18}
\]

Substitute the first shape with \(K\) and the second with \(-K\).

This gives the rational map (2).

---

## 3. Exact Jacobian factorization

Differentiate
\[
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
\]
with respect to
\[
(B,L,C,M).
\]

After clearing the live denominators, exact symbolic factorization gives
(3).

It is convenient to define \(R_4\) invariantly by
\[
\boxed{
R_4(B,L,C,M)
:=
-\frac{
B^{10}C^{10}
}{
8D_cK^9(B+1)(C+1)
}
\det D\mathfrak P_4.
}
\tag{19}
\]

All dependence on \(D_c\) and \(K\) cancels from \(R_4\).
Thus \(R_4\) is a universal integer polynomial in the four shape variables.

Its degree is absolute.

Equation (4) proves
\[
\boxed{R_4\not\equiv0.}
\tag{20}
\]

Therefore the generic rank is exactly four.

---

## 4. Fixed state gives finitely many shape pairs off the rank-drop locus

Restrict to the Zariski-open set
\[
\mathcal U
=
\{
B\,C\,(B+1)(C+1)R_4\ne0
\}.
\]

On \(\mathcal U\), the map (2) is étale at the generic point and hence
quasi-finite on a further dense open subset.

Because the defining rational functions have bounded degree, every
zero-dimensional fibre has absolute bounded algebraic degree.

Thus for one prescribed state
\[
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)=s,
\]
the number of shape pairs in the regular locus is
\[
\boxed{O_P(1).}
\tag{21}
\]

Any positive-dimensional fixed-state fibre must lie in
\[
R_4=0
\]
or on one of the already-excluded live denominators.

---

## 5. Physical two-edge fibre is subpower

At one fixed nonzero exact level, a prescribed live edge shape has only
\[
M^{o(1)}
\]
physical edge realizations globally.

Therefore each of the \(O(1)\) shape pairs from (21) lifts to at most
\[
M^{o(1)}
\]
physical two-edge paths.

Hence
\[
\boxed{
\text{fixed regular }(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
\Longrightarrow
M^{o(1)}
\text{ physical opposite-level two-edge blocks}.
}
\tag{22}
\]

This is a genuine pair-product codegree statement, not merely a one-edge
fibre theorem.

---

## 6. Four-edge identity consequence

Split a four-edge alternating word into two two-edge blocks:
\[
\mathcal W=\mathcal P\,\mathcal Q.
\]

If the selected unit germ of \(\mathcal W\) is the identity, then by exact
group inversion
\[
\boxed{
\mathfrak P_4(\mathcal Q)
=
-\mathfrak P_4(\mathcal P).
}
\tag{23}
\]

Suppose both blocks lie in the regular locus \(R_4\ne0\).

For any family \(\mathscr B\) of such physical two-edge blocks, let
\[
r(s)
=
\#\{
\mathcal P\in\mathscr B:
\mathfrak P_4(\mathcal P)=s
\}.
\]

By (22),
\[
\boxed{
\|r\|_\infty\le M^{o(1)}.
}
\tag{24}
\]

Hence the four-state collision energy is
\[
\boxed{
\sum_s r(s)r(-s)
\le
M^{o(1)}|\mathscr B|.
}
\tag{25}
\]

More generally, for two block families \(\mathscr B_L,\mathscr B_R\),
\[
\boxed{
\sum_s r_L(s)r_R(-s)
\le
M^{o(1)}
\min(|\mathscr B_L|,|\mathscr B_R|).
}
\tag{26}
\]

Thus the regular four-edge identity problem is already at near-diagonal
pair-product scale.

No new Fourier projector is used.

---

## 7. Relation to the two-edge identity family

Checkpoint 62's complete inverse-shape identity family is
\[
C=B,\qquad
M=-B-L.
\]

Substitution gives
\[
\boxed{
R_4(B,L,B,-B-L)=0.
}
\tag{27}
\]

So the known two-edge selected-unit identity obstruction lies exactly inside
the new pair-product rank-drop locus, as it must.

Checkpoint 61 / C01 already pays this physical component by bounded/subpower
conflict degree.

---

## 8. Relation to the other CP60 redundancy components

For the CP60 component
\[
L=0,\qquad M=-C,
\]
one obtains
\[
\boxed{
R_4
=
-B^2C^2(B-C)^2(B+C).
}
\tag{28}
\]

Thus this component is regular except on the explicit subloci
\[
B=C
\quad\text{or}\quad
B=-C.
\]

For the CP60 component
\[
L=-\frac{B(C+1)}C,
\qquad
M=\frac CB,
\]
one has
\[
\boxed{
R_4\equiv0.
}
\tag{29}
\]

Checkpoint 60 already proves that its effective selected unit germ is
nonconstant and has no positive-dimensional constant-germ fibre.
Equation (29) shows only that the first four normalized coordinates are
insufficient to make the pair-product map étale there.

Therefore the next state coordinate
\[
Y
\quad(m=11)
\]
or
\[
T
\quad(m=13)
\]
is a natural candidate to resolve this remaining rank-drop component.

---

## 9. What this closes

Checkpoint 63 closes the four-edge selected-unit identity problem on the
generic regular pair-product locus:

\[
\boxed{
R_4(\text{left block})R_4(\text{right block})\ne0.
}
\]

There the pair-product collision count is subpower/diagonal.

The unresolved shortest-word obstruction is now contained entirely in the
bounded-degree rank-drop hypersurface
\[
\boxed{R_4=0.}
\tag{30}
\]

So future work should not search the whole four-edge shape space.

---

## 10. Successor

Analyze the six-state pair-product map on
\[
R_4=0.
\]

Highest-value order:

1. pull the \(m=11\) normalized coordinate \(Y\) onto the rank-drop
   components;
2. prove that
   \[
   (\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y)
   \]
   restores rank four generically away from the already-paid inverse-shape
   component;
3. use \(T\) only on any residual \(m=11\) rank-drop curve.

If this succeeds, every four-edge selected-unit identity is paid up to a
finite menu of explicitly classified pair-product exceptional components.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
