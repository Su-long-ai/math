# C02 checkpoint — one-port critical cylinders are exactly branch-line components of the finite target-label map

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED finite-menu classification of the only higher-dimensional exceptional-normal carrier left by c02-outer-conormal-surface-classification.md.

Fix one live physical source chord
\[
c=(x,y)
\]
and the genuine one-port target-label map
\[
\boxed{
F_c:(A,q)\longmapsto
\bigl(
\zeta_c(A,q),\theta_c(A,q)
\bigr)
\in\mathbf A^2.
}
\tag{1}
\]

The integrated all-target rooted fibre theorem gives
\[
\boxed{
\#F_c^{-1}(z,u)\le O_P(1)
}
\tag{2}
\]
over the algebraic closure on the live chart; in the current normalization the explicit bound is at most \(32\).

Therefore \(F_c\) is a generically finite rational map of bounded degree.

Let
\[
G_{\alpha,\beta}(A,q)
=
\alpha\,\zeta_c(A,q)
+
\beta\,\theta_c(A,q),
\qquad
(\alpha,\beta)\ne(0,0).
\tag{3}
\]

Suppose
\[
\operatorname{Crit}(G_{\alpha,\beta})
\]
contains an irreducible curve \(C\) on the live chart.

Then:

1. \(C\) lies in the ramification locus of \(F_c\);
2. \(G_{\alpha,\beta}\) is constant on \(C\);
3. \(F_c(C)\) is not a point, by the finite-fibre theorem;
4. therefore the closure of \(F_c(C)\) is the affine line
   \[
   \boxed{
   L_{\alpha,\beta,\gamma}:
   \alpha z+\beta u=\gamma
   }
   \tag{4}
   \]
   for one constant \(\gamma\);
5. this line is an irreducible component of the branch curve of \(F_c\).

Conversely, every one-port critical cylinder in the CP94-A outer-conormal ledger must arise from such a branch-line component.

Since the branch curve has bounded degree depending only on the fixed cubic,
\[
\boxed{
\text{there are only }O_P(1)
\text{ branch-line components, hence }O_P(1)
\text{ exceptional one-port normal directions.}
}
\tag{5}
\]

Thus the higher-dimensional score-free one-port residue is not a continuum of arbitrary scalar normals. It is a finite algebraic menu attached to the fixed physical source chord.

---

## 1. Critical curve implies ramification

Write
\[
F_c=(f_1,f_2)
=
(\zeta_c,\theta_c).
\]

If
\[
C\subset\operatorname{Crit}(G_{\alpha,\beta}),
\]
then along \(C\)
\[
\alpha\,df_1+\beta\,df_2=0.
\tag{6}
\]

Since \((\alpha,\beta)\ne(0,0)\), the two rows \(df_1,df_2\) are linearly dependent at every smooth point of \(C\).

Hence
\[
\boxed{
C\subset\operatorname{Ram}(F_c).
}
\tag{7}
\]

No explicit ramification determinant factorization is required.

---

## 2. The scalar combination is constant on the critical curve

At every smooth point of \(C\),
\[
dG_{\alpha,\beta}=0.
\]

In characteristic zero, a rational function on an irreducible algebraic curve with zero differential is constant.

Therefore
\[
\boxed{
G_{\alpha,\beta}|_C=\gamma
}
\tag{8}
\]
for some constant \(\gamma\).

Thus
\[
F_c(C)
\subset
L_{\alpha,\beta,\gamma}.
\]

---

## 3. The critical curve cannot be contracted to one label point

Suppose
\[
F_c(C)=\{(z_0,u_0)\}.
\]

Then the fibre
\[
F_c^{-1}(z_0,u_0)
\]
contains the whole curve \(C\), contradicting the integrated all-target finite-fibre theorem (2).

Therefore
\[
\boxed{
\dim F_c(C)=1.
}
\tag{9}
\]

Since the image is a one-dimensional irreducible subset of the affine line in (4), its Zariski closure is the whole line:
\[
\boxed{
\overline{F_c(C)}
=
L_{\alpha,\beta,\gamma}.
}
\tag{10}
\]

---

## 4. The image line is a branch component

Because
\[
C\subset\operatorname{Ram}(F_c),
\]
its image lies in the branch locus:
\[
F_c(C)\subset\operatorname{Br}(F_c).
\]

The branch locus is a bounded-degree algebraic curve in the label plane after clearing the fixed live denominators and taking closure.

Equation (10) shows that it contains the whole irreducible line
\[
L_{\alpha,\beta,\gamma}.
\]

Therefore
\[
\boxed{
L_{\alpha,\beta,\gamma}
\text{ is an irreducible component of }
\operatorname{Br}(F_c).
}
\tag{11}
\]

---

## 5. Bounded number of exceptional normals

The map \(F_c\) is given by rational functions of degree bounded solely in terms of the fixed cubic.

Its ramification curve has bounded degree, and elimination under a generically finite map of bounded degree gives a branch curve of bounded degree
\[
\deg\operatorname{Br}(F_c)\le D_P
\]
for one absolute constant \(D_P\) depending only on the cubic/role chart.

A plane algebraic curve of degree \(D_P\) has at most \(D_P\) distinct line components.

Hence there are only
\[
\boxed{
O_P(1)
}
\tag{12}
\]
triples
\[
([\alpha:\beta],\gamma)
\]
for which \(G_{\alpha,\beta}\) can have a critical curve.

In particular the set of exceptional projective normal directions
\[
[\alpha:\beta]\in\mathbf P^1
\]
is finite and bounded.

---

## 6. Consequence for the outer conormal ledger

The previous C02 surface classification showed that a higher-dimensional scalar critical carrier for the full outer map can only be a one-port cylinder
\[
\operatorname{Crit}(G_{\alpha,\beta})
\times\mathbf A^1_{\text{other port}}.
\]

The present theorem shows that the scalar normal of such a cylinder must come from one of only \(O_P(1)\) branch-line components of the fixed-source one-port label map.

Therefore the score-free high-dimensional exceptional-normal sector is reduced to a finite menu:
\[
\boxed{
\lambda\in
\{\lambda_1,\ldots,\lambda_{O_P(1)}\}
}
\tag{13}
\]
for each fixed physical port.

This is much stronger than an arbitrary positive-dimensional exceptional subset of the conormal dual space.

---

## 7. Mixed-center consequence

For the two-center complete cross-label map
\[
\Psi_{e_0,f},
\]
a mixed conormal rank-drop pair supported by one-port critical cylinders requires one common projective normal direction to be a branch-line normal for the relevant port of \(e_0\) and also for the relevant port of \(f\).

Each side has only \(O_P(1)\) such directions.

Hence the common one-port cylinder normals also form an \(O_P(1)\) menu.

For a fixed such normal, each critical cylinder has dimension at most two, so its pair product has dimension at most four:
\[
\boxed{
\dim
\bigl(
\operatorname{Crit}_{e_0}(\lambda)
\times
\operatorname{Crit}_{f}(\lambda)
\bigr)
\le4.
}
\tag{14}
\]

Thus these finite-menu score-free cylinders do not create a new dimension-\(5\) mixed rank-drop component.

They remain a bounded set of explicit branch-line carriers to classify if one of them carries power-rich physical mass.

---

## 8. Updated CP94-A / two-center algebraic residue

After the C02 and C08 conormal audits:

- score-bearing exceptional normals: critical dimension at most one;
- genuinely two-port score-free normals: no power-rich surface;
- vertical planes: root-private-small;
- one-port score-free cylinders: only \(O_P(1)\) branch-line normals by this checkpoint.

Therefore there is no continuum of higher-dimensional fixed-normal carriers left.

The remaining algebraic work is finite:

1. compute or classify the finitely many branch-line components, if any;
2. show a power-rich synchronized strip on one is paid by an existing exact-curve / root-private argument;
3. or exhibit a genuine surviving physical family.

No global status or handoff file is edited.
