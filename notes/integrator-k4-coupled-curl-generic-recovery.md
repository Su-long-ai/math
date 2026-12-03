# Main integrator — coupled ordinary/quadratic curls generically recover the full K4 edge state

**Status: PROVED generic finite recovery. The private \(C_4\) count and scalar eighth remain OPEN.**

The twelve-root four-record atlas gives three independent Hamiltonian curls for the six raw first moments \(J_{ij}\), and three independent curls for the six raw quadratic moments \(Q_{ij}\).  Taken separately, each cochain is determined only modulo a three-dimensional vertex gradient.

The two gradient freedoms are **not independent** on a physical cubic configuration.  The six edge chord states must simultaneously reproduce the six physical score differences.  Generically those six cubic equations kill all six gradient parameters.

Thus, away from one bounded-degree critical carrier, the data

\[
(\text{three }J\text{-curls},\ \text{three }Q\text{-curls},\
\text{the four physical scores modulo translation})
\]

has bounded fibre in the full six-edge raw state, hence in all twelve incidence roots.

## 1. Edge state and exact cubic score

Work in depressed coordinates
\[
P(X)=X^3+\kappa X.
\]

For one oriented physical chord with roots \((x,y)\), put
\[
J=y-x,\qquad Q=y^2-x^2.
\]
On the nonzero-chord locus \(J\ne0\),
\[
x+y=\frac QJ.
\]

Its exact cubic score difference
\[
d=P(y)-P(x)
\]
satisfies
\[
\boxed{
4dJ=J^4+3Q^2+4\kappa J^2.
}
\tag{1}
\]

Equivalently define
\[
G_\kappa(J,Q;d)
=
J^4+3Q^2+4\kappa J^2-4dJ.
\tag{2}
\]

Once \(J,Q\) are known, the ordered roots are recovered by
\[
y=\frac12\left(\frac QJ+J\right),\qquad
x=\frac12\left(\frac QJ-J\right).
\tag{3}
\]
Thus no further root multiplicity remains away from \(2J=0\).

## 2. Curl coordinates and the two vertex gradients

Orient the six \(K_4\) edges increasingly and write
\[
J=(J_{01},J_{02},J_{03},J_{12},J_{13},J_{23}),
\]
and similarly \(Q\).

The three atlas Hamiltonian curls have rank three over every odd characteristic.  Hence, after choosing any fixed linear section of the curl map,
\[
J_{ij}=J^0_{ij}(C^J)+a_j-a_i,
\tag{4}
\]
\[
Q_{ij}=Q^0_{ij}(C^Q)+b_j-b_i,
\tag{5}
\]
where we gauge-fix
\[
a_0=b_0=0.
\]
The six remaining gradient parameters are
\[
(a_1,a_2,a_3,b_1,b_2,b_3).
\]

The physical score differences are themselves a vertex gradient:
\[
d_{ij}=v_j-v_i.
\tag{6}
\]
Thus fixing the four physical positions modulo common translation fixes all six \(d_{ij}\).

Substituting (4)--(6) into the six equations
\[
G_\kappa(J_{ij},Q_{ij};d_{ij})=0
\qquad(0\le i<j\le3)
\tag{7}
\]
gives six bounded-degree polynomial equations in the six gradient parameters.

## 3. Jacobian

For one edge, write
\[
A_{ij}
=
\frac{\partial G_\kappa}{\partial J}
=
4J_{ij}^3+8\kappa J_{ij}-4d_{ij},
\qquad
B_{ij}
=
\frac{\partial G_\kappa}{\partial Q}
=
6Q_{ij}.
\tag{8}
\]

The linearized edge equation is
\[
A_{ij}(\delta a_j-\delta a_i)
+
B_{ij}(\delta b_j-\delta b_i).
\tag{9}
\]

On an actual root pair \((x,y)\), equation (1) simplifies
\[
A_{ij}=4J_{ij}(\kappa-3xy),
\qquad
B_{ij}=6Q_{ij}.
\tag{10}
\]

So the full \(6\times6\) Jacobian is an explicit weighted \(K_4\) incidence matrix.

## 4. A twelve-distinct-root nonzero specialization

Take
\[
\kappa=1,\qquad P(X)=X^3+X,
\]
and physical scores
\[
(v_0,v_1,v_2,v_3)
=
(0,-530,-6678,7520).
\tag{11}
\]

Choose the following ordered root pairs on the six oriented edges:
\[
\begin{array}{c|c|c}
e & (x_e,y_e) & P(y_e)-P(x_e)\\ \hline
01&(2,-8)&-530\\
02&(-11,-20)&-6678\\
03&(-27,-23)&7520\\
12&(-31,-33)&-6148\\
13&(-3,20)&8050\\
23&(-24,7)&14198.
\end{array}
\tag{12}
\]

All twelve roots in (12) are pairwise distinct, and every displayed score is exactly
\[
v_j-v_i.
\]

For the variable order
\[
(a_1,a_2,a_3,b_1,b_2,b_3),
\]
the determinant of the Jacobian (9) at (11)--(12) is
\[
\boxed{
133839530467113900441600\ne0.
}
\tag{13}
\]

Therefore the universal Jacobian determinant is not the zero polynomial.

## 5. Generic finite recovery theorem

It follows that there is a fixed bounded-degree critical polynomial
\[
\mathfrak D_\kappa
\]
in the physical curl/edge-state data such that, away from
\[
\mathfrak D_\kappa=0,
\]
the six equations (7) are locally zero-dimensional in the six vertex-gradient parameters.

By elimination/Bézout, the fibre size is bounded by a constant depending only on the fixed cubic.

Hence:

> **Generic coupled-curl recovery.**  
> Fix the three ordinary Hamiltonian curls, the three quadratic Hamiltonian curls, and the four physical score positions modulo translation.  Outside one fixed bounded-degree critical carrier, there are only \(O_P(1)\) compatible six-edge raw states \((J_{ij},Q_{ij})\).  Consequently there are only \(O_P(1)\) compatible ordered twelve incidence roots.

The block translations are then also determined:
\[
b_{ij}=v_i-P(\xi_i^{ij})
      =v_j-P(\xi_j^{ij}).
\]

This theorem is characteristic-zero.  After clearing the fixed determinant and denominators, the same finite-fibre conclusion holds modulo every sufficiently large good prime outside the corresponding reduction of the critical carrier.

## 6. What this changes in the C4 frontier

The verifier correctly observed that the three \(J\)-curls alone leave one three-dimensional vertex gradient, and likewise for \(Q\).

The physical cubic score equations couple those two freedoms and generically remove **all six**.

Therefore the generic private-\(C_4\) residual is no longer

\[
\text{six raw moments modulo two independent vertex gradients}.
\]

It is

\[
\boxed{
\text{six genuine curl coordinates}
\quad+\quad
\text{one bounded-degree coupled critical carrier}.
}
\]

There is no additional generic gradient entropy once the physical \(K_4\) score positions are retained.

## 7. Five-root and counting implications

This does **not** turn the three switch curls into a five-root prefix supplier.  The curls still read roots from neighboring atlas records and are post-target information.

Its use is instead on the positive \(C_4\) count:

* any argument that bounds/menus the six curl coordinates now automatically bounds the whole twelve-root lift, up to \(O_P(1)\);
* a modular or integer inverse need only create concentration in the curl sextuple, not separately recover the vertex gradients;
* if a power-large population survives with broad curls, then the only algebraic escape from generic finite recovery lies on the explicit bounded-degree critical determinant \(\mathfrak D_\kappa=0\).

Thus the next \(C_4\) arithmetic target is sharply split:

1. **generic:** obtain a power saving / short menu on the six true curl coordinates;
2. **critical:** pay or classify the coupled-curl determinant carrier.

The six broad rooted proper books and the two hidden \(K_4\) structures remain available on both branches.

**Main scalar theorem remains open.**
