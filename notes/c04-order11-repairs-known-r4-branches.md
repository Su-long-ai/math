# C04 checkpoint 64 — order-11 state resolves the known nonidentity four-state rank-drop branches

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED five-state rank recovery on every previously classified nonidentity CP60 redundancy branch. Scalar eighth remains OPEN on the unclassified part of the universal \(R_4=0\) pair-product rank-drop hypersurface.

Checkpoint 63 proves that the opposite-level two-edge product map
\[
(B,L,C,M)
\longmapsto
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
\]
is generically finite away from the explicit hypersurface
\[
R_4(B,L,C,M)=0.
\]

Two previously classified CP60 redundancy families meet this rank-drop locus:

1. Component I:
   \[
   L=0,\qquad M=-C,
   \]
   where
   \[
   R_4=-B^2C^2(B-C)^2(B+C);
   \]
2. Component III:
   \[
   L=-\frac{B(C+1)}C,
   \qquad
   M=\frac CB,
   \]
   where
   \[
   R_4\equiv0.
   \]

The order-11 normalized physical state
\[
\mathcal Y
\]
restores full rank generically on every nonidentity piece of these families.

Hence the known nonidentity redundancy mechanisms do **not** survive as
positive-dimensional fixed five-state pair-product fibres.

The only previously classified redundancy component still capable of a
positive-dimensional constant selected-unit product is the already-paid
inverse identity family
\[
C=B,\qquad M=-B-L.
\]

---

## 1. Five-state product map

Use the first five normalized physical path coordinates
\[
\boxed{
\mathfrak P_5
=
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y).
}
\]

The first four composition laws are those of checkpoint 63.

For the fifth coordinate, C08 gives
\[
\boxed{
\begin{aligned}
\mathcal Y_{12}
={}&
Y_1+Y_2
+3C_2Z_1-3C_1Z_2\\
&-\frac92 C_1C_2(E_1+E_2).
\end{aligned}
}
\tag{1}
\]

For one edge of shape \((B,L)\) and exact parameter \(K\),
\[
\boxed{
Y_e
=
\frac{
5K^2(B+1)(B+2L)
}{
6B^7
}
\,\mathcal Q(B,L,K,D_c),
}
\tag{2}
\]
where
\[
\begin{aligned}
\mathcal Q
={}&
12B^4D_c^3
-4B^4K^2
-18B^3K^2L
-9B^3K^2\\
&-18B^2K^2L^2
-42B^2K^2L
-3B^2K^2\\
&-42BK^2L^2
-24BK^2L
-24K^2L^2.
\end{aligned}
\tag{3}
\]

Note that \(Y_e\) is even in \(K\), while the order-sensitive cocycle in
(1) still distinguishes the ordered opposite-level product.

---

## 2. CP60 Component III is generically repaired by \(\mathcal Y\)

Parameterize Component III by the free live variables \(B,C\):
\[
\boxed{
L=-\frac{B(C+1)}C,
\qquad
M=\frac CB.
}
\tag{4}
\]

Checkpoint 63 shows that the four-state Jacobian has rank \(<4\) identically
on this entire two-dimensional family.

Evaluate the five-state Jacobian
\[
D_{B,L,C,M}\mathfrak P_5
\]
at the live point
\[
\boxed{
(B,L,C,M)
=
\left(
1,-\frac32,2,2
\right)
}
\tag{5}
\]
with the harmless normalization
\[
K=D_c=1.
\]

The Jacobian has rank four.

More explicitly, the \(4\times4\) minor formed by
\[
(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
\]
equals
\[
\boxed{\frac{45}{64}\ne0.}
\tag{6}
\]

Component III is an irreducible rational surface in its live chart.

Therefore the restriction of that minor to Component III is not the zero
rational function.

Hence
\[
\boxed{
\rank D\mathfrak P_5=4
}
\tag{7}
\]
at the generic point of Component III.

So a prescribed five-state pair product has only \(O(1)\) shape-pair
realizations on the generic part of Component III.

---

## 3. CP60 Component I: the only nonidentity rank-drop curve is also repaired

On Component I,
\[
L=0,\qquad M=-C,
\]
checkpoint 63 gives
\[
R_4
=
-B^2C^2(B-C)^2(B+C).
\]

The live rank-drop subloci are therefore
\[
B=C
\qquad\text{or}\qquad
B=-C.
\]

### 3.1 The \(B=C\) branch

When
\[
B=C,
\]
we have
\[
M=-B=-B-L.
\]

This is exactly the complete two-edge inverse identity family from
checkpoint 62.

It is already paid physically by the selected-unit-germ fibre / inverse-shape
Schur theorem.

### 3.2 The \(B=-C\) branch

Take the live sample point
\[
\boxed{
(B,L,C,M)=(2,0,-2,2)
}
\tag{8}
\]
with
\[
K=D_c=1.
\]

The five-state Jacobian has rank four.

For example,
\[
\boxed{
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
=
-\frac{15}{1024}
\ne0.
}
\tag{9}
\]

The curve
\[
L=0,\quad M=-C,\quad C=-B
\]
is irreducible on the live chart.

Therefore \(\mathcal Y\) restores rank four generically on this entire
nonidentity rank-drop curve.

---

## 4. Physical consequence

On the generic parts of the branches repaired above, one prescribed
five-state pair product
\[
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y)
\]
has absolute bounded shape-pair fibre.

At fixed exact nonzero levels, each edge shape has only \(M^{o(1)}\) physical
realizations.

Hence
\[
\boxed{
\text{fixed five-state product}
\Longrightarrow
M^{o(1)}
\text{ physical two-edge blocks}
}
\tag{10}
\]
on these repaired branches.

Thus their contribution to four-edge pair-product collision energy is again
near diagonal.

---

## 5. What this removes from the \(R_4\) frontier

The universal \(R_4=0\) hypersurface is larger than the CP60 redundancy
families.

Checkpoint 64 proves only the following exact statement:

> every nonidentity positive-dimensional rank-drop branch already found by
> the complete CP60 redundant-equation classification is resolved generically
> by the fifth state \(\mathcal Y\).

So none of the known redundancy mechanisms creates a new positive-dimensional
fixed five-state fibre.

The residual four-edge problem is therefore contained in:

1. the already-paid inverse identity component;
2. unclassified components/strata of
   \[
   R_4=0
   \]
   not explained by CP60;
3. lower-dimensional exceptional points where the five-state minors vanish
   again.

---

## 6. Why this is the right order of attack

The \(m=11\) coordinate is the first new normalized state after
\[
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X).
\]

It is therefore exactly the correct state to test on the four-state
rank-drop locus.

No new spectral projector is introduced.

This is purely a deterministic pair-product codegree refinement.

The final \(m=13\) state should be used only on whatever algebraic subset
still survives the five-state Jacobian.

---

## 7. Successor

Compute one five-state \(4\times4\) minor
\[
R_5(B,L,C,M)
\]
after clearing live denominators and study the algebraic intersection
\[
\boxed{
R_4=R_5=0.
}
\]

Highest value:

1. factor/eliminate that codimension-two locus against the known inverse
   identity family;
2. identify any remaining positive-dimensional component;
3. add the \(m=13\) state only on those components.

If the residual intersection is only the inverse family plus finite
exceptional curves already paid by physical conflicts, then every
opposite-level two-edge pair product has subpower physical fibre in the full
five/six-state geometry.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
