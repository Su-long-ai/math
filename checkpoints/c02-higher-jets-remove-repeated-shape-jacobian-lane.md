# C02 checkpoint — higher exact jets remove the entire repeated-shape Jacobian lane

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED full-rank exact-jet map on the live repeated-shape diagonal. Scalar eighth remains OPEN.

The preceding C02 checkpoint factors C01's two-edge four-jet Jacobian into a universal pure-shape hypersurface. On the repeated-shape diagonal
\[
(B_2,L_2)=(B_1,L_1)=(B,L),
\]
the original four-coordinate minor
\[
(c_2,c_5,c_8,c_{11})
\]
vanishes exactly on
\[
3L^2+3BL-B=0
\]
apart from the nonlive gap factors.

This checkpoint shows that this is only a deficiency of that particular four-coordinate choice. Adding the exact coefficients \(c_{14}\) and \(c_{17}\) restores rank everywhere on the live repeated-shape diagonal.

Hence:
\[
\boxed{
\text{two equal live edge shapes never form a positive-dimensional exact-factorization lane.}
}
\]

The statement is uniform in the cubic and in every nonzero exact level.

## 1. First minor on the diagonal

Let
\[
J_{2,5,8,11}
=
\det\frac{\partial(c_2,c_5,c_8,c_{11})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

On the repeated-shape diagonal, exact simplification gives
\[
\boxed{
J_{2,5,8,11}
=
-\frac{
24K^{10}(B+1)^2
\left(3BL-B+3L^2\right)
}{B^{15}}.
}
\tag{1}
\]

Thus on the live chart
\[
B\ne0,\qquad B+1\ne0,
\]
the only rank-drop locus for this minor is
\[
\boxed{
C(B,L):=3L^2+3BL-B=0.
}
\tag{2}
\]

## 2. Replace \(c_{11}\) by \(c_{14}\)

Define
\[
J_{2,5,8,14}
=
\det\frac{\partial(c_2,c_5,c_8,c_{14})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

On the same diagonal,
\[
\boxed{
J_{2,5,8,14}
=
\frac{12K^{11}(B+1)^2}{B^{17}}\,Q(B,L),
}
\tag{3}
\]
where
\[
\begin{aligned}
Q(B,L)={}&
48B^3L-19B^3
+144B^2L^2+88B^2L-45B^2\\
&+96BL^3+222BL^2-38BL
+96L^3.
\end{aligned}
\tag{4}
\]

Again the determinant is independent of \(D_c=3ac-b^2\).

The exact resultant with the first exceptional conic is
\[
\boxed{
\operatorname{Res}_L(C,Q)
=
-81B^3(B+1)^2(3B+4).
}
\tag{5}
\]

Therefore simultaneous vanishing of (1) and (3) on the live chart forces
\[
B=-\frac43.
\tag{6}
\]

Substituting (6) into (2),
\[
C\!\left(-\frac43,L\right)
=
3L^2-4L+\frac43
=
\frac13(3L-2)^2,
\]
so the only remaining live candidate is
\[
\boxed{
(B,L)=\left(-\frac43,\frac23\right).
}
\tag{7}
\]

## 3. The \(c_{17}\) minor kills the last point

Now use
\[
J_{2,5,8,17}
=
\det\frac{\partial(c_2,c_5,c_8,c_{17})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

At the unique candidate (7), direct exact recursion of the all-unity germ gives
\[
\boxed{
J_{2,5,8,17}
\left(-\frac43,\frac23;-\frac43,\frac23\right)
=
\frac{3^{13}}{2^{28}}K^{12}.
}
\tag{8}
\]

This is nonzero for every retained first prime \(p>3\) and every nonzero exact level \(K=9a^2t\ne0\).

The calculation remains exactly independent of \(D_c\).

Hence there is no live common zero of the three minors
\[
J_{2,5,8,11},\qquad
J_{2,5,8,14},\qquad
J_{2,5,8,17}
\]
on the repeated-shape diagonal.

Equivalently, the six-coordinate exact-jet map
\[
\boxed{
(B_1,L_1,B_2,L_2)
\longmapsto
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
}
\tag{9}
\]
has differential rank four at every live point with
\[
(B_1,L_1)=(B_2,L_2).
\]

## 4. Exact/full-series consequence

If a positive-dimensional family of two-edge exact composites had constant full correspondence, then every Laurent coefficient in (9) would be constant along the family. Its tangent space would therefore lie in the common kernel of all three displayed \(4\times4\) minors.

Section 3 proves that this is impossible on the live repeated-shape diagonal.

Thus:
\[
\boxed{
\text{no positive-dimensional exact two-edge factorization family can be supported on equal live shapes.}
}
\tag{10}
\]

This uses finite coefficients only as necessary consequences of exact equality; it does not infer exact equality from a finite jet.

## 5. Meaning for the universal \(\Delta_2\) surface

The old four-jet exceptional surface contains a visible repeated-shape conic. Equation (10) proves that this component is spurious from the viewpoint of the full exact correspondence: higher exact coefficients restore full rank.

Therefore the remaining shortest-theta exact-factorization problem is strictly off-diagonal in shape:
\[
\boxed{
(B_1,L_1)\ne(B_2,L_2).
}
\tag{11}
\]

Any future classification of the universal surface \(F=0\) may discard the entire repeated-shape diagonal rather than treating its conic as a genuine return identity lane.

## 6. Successor

Attack the off-diagonal part of the universal shape hypersurface \(F=0\).

The next concrete test is to combine \(J_{2,5,8,11}=0\) with one or more higher minors such as \(J_{2,5,8,14}\) and \(J_{2,5,8,17}\), and compute their common live components after removing
\[
B_i=0,\qquad B_i=-1,\qquad (B_1,L_1)=(B_2,L_2).
\]

If their common zero set has no positive-dimensional live component, the six exact coefficients in (9) already give a globally finite two-edge factorization theorem and the \(\Delta_2\) branch disappears completely.

No global STATUS.md or HANDOFF.md edit is made.
