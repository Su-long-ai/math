# Adversarial verifier — repair the \(\kappa\)-quantifier in coupled \(K_4\) curl recovery

**Audited main:** f86f8b5a2205668f81d5e07044a3f50b1a23263a.  
**Status:** the generic coupled-curl recovery theorem is correct for every depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
but the single \(\kappa=1\) Jacobian specialization in main does not by itself prove the claim for every fixed \(\kappa\). The missing quantifier is repaired here.

Main fixes the six ordinary/quadratic curl coordinates and the four physical
score positions modulo translation. The remaining six vertex-gradient
parameters satisfy the six edge equations
\[
G_\kappa(J,Q;d)
=
J^4+3Q^2+4\kappa J^2-4dJ
=
0.
\tag{1}
\]

The \(6\times6\) gradient Jacobian has edge coefficients
\[
A=4J(\kappa-3xy),
\qquad
B=6Q.
\tag{2}
\]

The main regression gives one twelve-distinct-root point with
\[
\kappa=1
\]
and nonzero determinant.

That proves the universal determinant is not identically zero as a
polynomial in \((\kappa,\text{state})\), but a priori still allows exceptional
fixed values of \(\kappa\).

There are in fact no such exceptional values.

---

## 1. Every nonzero \(\kappa\) is algebraically equivalent to \(\kappa=1\)

Let
\[
\kappa\ne0
\]
and work over an algebraic closure. Choose
\[
\lambda^2=\kappa.
\]

Then
\[
P_\kappa(\lambda x)
=
(\lambda x)^3+\kappa\lambda x
=
\lambda^3(x^3+x)
=
\lambda^3P_1(x).
\tag{3}
\]

Thus a physical \(K_4\) configuration for \(P_1\) with roots \(x_e,y_e\)
and score positions \(v_i\) transports to a physical configuration for
\(P_\kappa\) by
\[
x_e\mapsto\lambda x_e,
\qquad
y_e\mapsto\lambda y_e,
\qquad
v_i\mapsto\lambda^3v_i.
\tag{4}
\]

The raw moments scale as
\[
J_e\mapsto\lambda J_e,
\qquad
Q_e\mapsto\lambda^2Q_e.
\tag{5}
\]

Consequently the six gradient variables in the ordinary and quadratic
cochains scale by nonzero diagonal factors, and each of the six score
equations is multiplied by a nonzero power of \(\lambda\).

Therefore the coupled gradient Jacobian at the transported point differs
from the \(\kappa=1\) Jacobian by multiplication on the left and right by
invertible diagonal matrices.

Hence
\[
\boxed{
\det\mathcal J_{\kappa}\ne0
\quad\text{for every }\kappa\ne0.
}
\tag{6}
\]

So the only value not covered by the main \(\kappa=1\) witness plus scaling
is
\[
\kappa=0.
\]

---

## 2. Exact twelve-distinct-root witness for \(\kappa=0\)

Take
\[
P_0(X)=X^3
\]
and physical score positions
\[
(v_0,v_1,v_2,v_3)
=
(0,-1395,-4123,2728).
\tag{7}
\]

On the six oriented edges
\[
01,02,03,12,13,23
\]
take the ordered root pairs
\[
\begin{array}{c|c|c}
e&(x_e,y_e)&y_e^3-x_e^3\\ \hline
01&(4,-11)&-1395\\
02&(3,-16)&-4123\\
03&(-12,10)&2728\\
12&(12,-10)&-2728\\
13&(-3,16)&4123\\
23&(-19,-2)&6851.
\end{array}
\tag{8}
\]

All twelve roots
\[
4,-11,3,-16,-12,10,12,-10,-3,16,-19,-2
\]
are pairwise distinct.

Every displayed score difference is exactly
\[
v_j-v_i.
\]

For each edge put
\[
J=y-x,
\qquad
Q=y^2-x^2,
\]
and form the same \(6\times6\) gradient Jacobian as main, with
\[
A=-12Jxy,
\qquad
B=6Q.
\]

Exact integer evaluation gives
\[
\boxed{
\det\mathcal J_0
=
26528795751659930910720
\ne0.
}
\tag{9}
\]

Thus the pure-cubic case is also generically nondegenerate.

---

## 3. Correct universal theorem

Combining (6) and (9):

> **Coupled-curl recovery for every fixed depressed cubic.**  
> For every fixed rational \(\kappa\), after fixing the three ordinary
> Hamiltonian curls, the three quadratic Hamiltonian curls, and the four
> physical score positions modulo translation, the six physical edge states
> \((J_{ij},Q_{ij})\) have \(O_\kappa(1)\) fibre outside one bounded-degree
> critical carrier. Consequently the twelve ordered incidence roots have
> \(O_\kappa(1)\) generic fibre.

This is exactly the theorem main wants.

The proof now has the correct parameter quantifier:

- \(\kappa\ne0\): reduce to the existing \(\kappa=1\) witness by scaling;
- \(\kappa=0\): use the explicit witness (7)--(9).

No hidden finite exceptional set of \(\kappa\)'s remains.

---

## 4. Verifier consequence

The earlier verifier concern that the raw \(J\)-curls leave a
three-dimensional vertex gradient is fully resolved once the quadratic curls
and the physical score-gradient equations are retained.

The genuine \(C_4\) residual is now:

1. **generic coupled-curl branch:** six curl coordinates determine the entire
   twelve-root atlas up to \(O_\kappa(1)\);
2. **critical branch:** one bounded-degree coupled-gradient determinant
   vanishes.

The next adversarial task is therefore not to recover the vertex gradients
again. It is to audit:

- whether the six curl coordinates themselves can be compressed at target
  scale;
- and whether the coupled critical determinant carrier can be paid with the
  same weighted finite-field hypersurface method used for the fixed-outer
  rank-drop branch.

No scalar-eighth closure is claimed.
