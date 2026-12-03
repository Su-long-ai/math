# C04 checkpoint 65 — order-11 kills every divisorial two-edge pair-product rank-drop

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED universal coprimality of the four-state and five-state Jacobian minors. Scalar eighth remains OPEN on a codimension-at-least-two pair-product exceptional locus.

Checkpoint 63 defines the opposite-level two-edge product map
\[
(B,L,C,M)\mapsto
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
\]
and proves
\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
=
-\frac{
8D_cK^9(B+1)(C+1)
}{
B^{10}C^{10}
}
R_4(B,L,C,M),
\]
with one nonzero universal polynomial \(R_4\).

Checkpoint 64 verifies on all previously known nonidentity rank-drop branches that the order-11 state \(\mathcal Y\) restores rank four.

This checkpoint proves the global version.

Define \(R_5\) by
\[
\boxed{
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
=
-\frac{
4K^{10}(B+1)(C+1)
}{
B^{13}C^{13}
}
R_5(B,L,C,M).
}
\tag{1}
\]

Then:

\[
\boxed{
R_5
\text{ is independent of }D_c,
}
\tag{2}
\]

and over \(\mathbf Q[B,L,C,M]\),

\[
\boxed{
\gcd(R_4,R_5)=1.
}
\tag{3}
\]

Therefore, on the live generic-cubic chart
\[
D_cKBC(B+1)(C+1)\ne0,
\]
the five-state map
\[
\boxed{
(B,L,C,M)
\longmapsto
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y)
}
\tag{4}
\]
has rank four away from an algebraic set of codimension at least two.

Equivalently:

\[
\boxed{
\text{no irreducible hypersurface component of the four-state rank-drop
locus }R_4=0
\text{ remains rank-drop after }\mathcal Y.
}
\tag{5}
\]

This upgrades checkpoint 64 from a list of known branches to the entire
universal \(R_4\) divisor.

---

## 1. Why the \(D_c^3\) dependence of \(\mathcal Y\) is harmless

For one edge, C08 gives
\[
Y_e
=
\frac{
5K^2(B+1)(B+2L)
}{
6B^7
}
\mathcal Q(B,L,K,D_c),
\]
where the \(D_c^3\)-part of \(\mathcal Q\) is
\[
12B^4D_c^3.
\]

Hence the \(D_c^3\)-part of \(Y_e\) is
\[
10D_c^3K^2
\frac{(B+1)(B+2L)}{B^3}.
\]

But
\[
E_e
=
\frac{K^2(B-A_1)}{B^3}
=
-
K^2
\frac{(B+1)(B+2L)}{B^3}.
\]

Therefore
\[
\boxed{
Y_e
=
Y_e^{(0)}
-10D_c^3E_e.
}
\tag{6}
\]

The order-11 two-edge cocycle contains only
\[
C_i,E_i,Z_i
\]
and no new \(D_c\)-term. Thus for the pair product,
\[
\boxed{
\mathcal Y
=
\mathcal Y^{(0)}
-10D_c^3\mathcal E.
}
\tag{7}
\]

Replacing the \(\mathcal Y\)-row of the Jacobian by
\[
\mathcal Y+10D_c^3\mathcal E
\]
is an elementary row operation.

Therefore
\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
\]
is independent of \(D_c\).

---

## 2. \(K\)-homogeneity

Under a common exact-level rescaling \(K\mapsto sK\),

\[
\mathcal C\sim K,
\qquad
\mathcal E\sim K^2,
\qquad
\mathcal Z\sim K^3,
\qquad
\mathcal Y+10D_c^3\mathcal E\sim K^4.
\]

Differentiation in the shape variables does not change these powers.

Hence the determinant in (1) scales as
\[
K^{1+2+3+4}=K^{10}.
\]

Thus, after removing the live scalar \(K^{10}\), \(R_5\) is universal in the
four shape variables.

---

## 3. Exact symbolic normalization

Set temporarily
\[
K=1
\]
and replace \(\mathcal Y\) by the \(D_c\)-independent row from (7).

After exact differentiation and clearing denominators,

\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
=
-\frac{
4(B+1)(C+1)
}{
B^{13}C^{13}
}
R_5.
\]

The primitive polynomial \(R_5\) has

- total degree \(16\);
- \(154\) nonzero monomials.

For comparison, the primitive \(R_4\) from checkpoint 63 has

- total degree \(9\);
- \(51\) nonzero monomials.

Exact polynomial gcd over \(\mathbf Q\) gives

\[
\boxed{\gcd(R_4,R_5)=1.}
\]

No numerical sampling enters (3).

---

## 4. Codimension consequence

The source shape space has dimension four:
\[
\mathcal S
=
\{(B,L,C,M)\}.
\]

The four-state rank-drop divisor is contained in
\[
R_4=0.
\]

For the five-state map to have rank \(<4\), every \(4\times4\) minor must
vanish. In particular,
\[
R_4=0
\]
and
\[
R_5=0.
\]

Because \(R_4,R_5\) are coprime,
\[
\boxed{
\operatorname{codim}_{\mathcal S}
V(R_4,R_5)\ge2.
}
\tag{8}
\]

Therefore every irreducible divisorial component of \(R_4=0\) has a dense
open subset on which \(\mathcal Y\) restores rank four.

This includes, automatically, all previously known CP60 nonidentity
redundancy components.

---

## 5. Pair-product fibre consequence

On the rank-four locus of (4), one prescribed five-state product has
zero-dimensional local fibre and therefore absolute bounded shape-pair
multiplicity.

At fixed exact nonzero levels, each edge shape has \(M^{o(1)}\) physical
realizations.

Thus outside the codimension-two exceptional set,

\[
\boxed{
\text{fixed }(\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y)
\Longrightarrow
M^{o(1)}
\text{ physical opposite-level two-edge blocks}.
}
\tag{9}
\]

Accordingly, four-edge selected-unit identity collisions are near diagonal
away from
\[
V(R_4,R_5).
\]

---

## 6. Relation to the inverse identity family

The complete two-edge inverse identity family from checkpoint 62 is
positive-dimensional and therefore necessarily lies inside the total
rank-drop locus of the five-state map.

This is compatible with (8): the inverse family has codimension at least two
inside the four-dimensional shape-pair space.

It is already paid physically by checkpoint 61 / C01's stronger exact-germ
Schur theorem.

So coprimality does not remove the inverse family; it proves that it is no
longer a divisorial obstruction.

---

## 7. Exact remaining four-edge exceptional set

After checkpoints 62--65, every shortest four-edge selected-unit identity
problem is reduced to

\[
\boxed{
R_4=R_5=0,
}
\tag{10}
\]

together with the already-paid inverse identity component.

The universal pair-product exceptional geometry has therefore dropped from
a hypersurface to codimension at least two.

This is the correct place to use the final active generic-cubic state
\[
\mathcal T
\quad(m=13).
\]

---

## 8. Successor

Add the normalized order-13 state \(\mathcal T\) and compute one further
\(4\times4\) Jacobian minor
\[
R_6.
\]

Then study
\[
V(R_4,R_5,R_6).
\]

Highest value:

1. verify whether the ideal \((R_4,R_5,R_6)\) has dimension at most one
   away from the already-paid inverse family;
2. if so, classify the residual curves physically;
3. otherwise isolate the exact new positive-dimensional pair-product
   mechanism.

No new spectral projector is involved: this is purely deterministic
four-edge codegree geometry.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
