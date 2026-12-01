# Integrator: mutual translation rigidity of first-prime derivative-potential rows

Status: **PROVED.** This extends A03's same-row constant-Sidon theorem to
different nonzero score rows.

Work in the normalized depressed finite-field coordinates used in
notes/a03-first-prime-row-sidon.md.  Let
\[
F(Z)=Z^3+\kappa Z
\]
and for a nonzero score residue \(G\) let
\[
C_G:\quad F(X)-F(Y)=G.
\]
Push \(C_G\) by the coordinatewise square map
\[
(X,Y)\mapsto(U,V)=(X^2,Y^2).
\]
A03 proved that the image \(D_G\) is an irreducible plane curve of degree
six with defining polynomial
\[
H_G(U,V)
=
[H_0(U)-H_0(V)]^2
-2G^2[H_0(U)+H_0(V)]
+G^4,
\]
where
\[
H_0(U)=U(U+\kappa)^2.
\]

## 1. Two different score rows cannot be translates

Suppose
\[
D_H=D_G+d,\qquad d=(\alpha,\beta)\in\mathbf F_p^2,
\]
for a good prime \(p>6\).

Both curves have the same normalized degree-six leading form, so their
defining polynomials must satisfy
\[
H_G(U+\alpha,V+\beta)=H_H(U,V)
\]
with scalar multiplier one.

The degree-five coefficients on the left are
\[
[U^5]:\ 6\alpha+4\kappa,
\]
\[
[U^3V^2]:\ -6\beta-4\kappa,
\]
\[
[U^2V^3]:\ -6\alpha-4\kappa,
\]
\[
[V^5]:\ 6\beta+4\kappa.
\]
On the right they are respectively
\[
4\kappa,\ -4\kappa,\ -4\kappa,\ 4\kappa.
\]
Therefore
\[
\alpha=\beta=0.
\]

With zero translation,
\[
H_G-H_H
=
-(G-H)(G+H)
\Bigl(
-G^2-H^2+2H_0(U)+2H_0(V)
\Bigr).
\]
Since the bracket is a nonconstant polynomial,
\[
H_G=H_H
\iff
H=\pm G.
\]

Hence
\[
\boxed{
D_H=D_G+d
\Longrightarrow
d=0,\quad H=\pm G.
}
\tag{1}
\]

This includes A03's no-self-translation theorem and gives the mutual-row
version needed for cross-row incidence.

## 2. Constant cross-row difference fibres

Take two nonzero score rows \(G,H\) and a prescribed derivative-potential
difference
\[
d=(d_1,d_2).
\]
A pair of row points with this difference corresponds to a point of
\[
D_G\cap(D_H-d).
\]

Except when \(d=0\) and \(H=\pm G\), (1) says the two irreducible
degree-six curves have no common component.  Bezout therefore gives
\[
\#\bigl(D_G\cap(D_H-d)\bigr)\le36
\]
over the algebraic closure.

Each image point has at most four preimages under coordinatewise squaring
on each row.  Thus an absolute bound is
\[
\boxed{
\#\{((x,y),(x',y')):
P(x)-P(y)=G,\ P(x')-P(y')=H,\
(\phi(x')-\phi(x),\phi(y')-\phi(y))=d
\}
\le576,
}
\tag{2}
\]
outside the exact zero-shift same/opposite-row case.  Any selected sparse
first-prime root core only decreases this count.

## 3. One potential point belongs to only constantly many score rows

For fixed \((U,V)\), the equation \(H_G(U,V)=0\) is quadratic in
\[
Y=G^2:
\]
\[
Y^2-2[H_0(U)+H_0(V)]Y+[H_0(U)-H_0(V)]^2=0.
\]
There are at most two values of \(G^2\), hence at most four nonzero score
rows \(G\) through one potential image point:
\[
\boxed{
\#\{G\ne0:(U,V)\in D_G\}\le4.
}
\tag{3}
\]

## 4. Consequence for the live signed problem

The remaining cross-row obstruction cannot be explained by distinct
score-row potential curves lining up as translates.  Prescribing a
nonzero derivative-potential displacement already has constant geometric
multiplicity across any two rows.

What remains is genuinely harmonic: the row-normalized weighted sum can
still align phases across many different \(G\)'s even though their
underlying curves have no translational coincidence.

This theorem should be combined with the exact switching-centered fibre
bound in notes/integrator-switching-centered-joint-fibres.md and A01's
rowwise dual-hyperbola estimate.


## 5. Mutual-Sidon energy and mixed Fourier fourth moment

Let \(\mathcal R_G,\mathcal R_H\) be arbitrary selected chord subsets of
the two nonzero score rows, and let
\[
z(x,y)=(\phi(x),\phi(y)).
\]
For a displacement \(d\), write
\[
r_{G,H}(d)
=
\#\{(e,e')\in\mathcal R_G\times\mathcal R_H:
z(e')-z(e)=d\}.
\]

For \(H\ne\pm G\), Section 2 gives
\[
\max_d r_{G,H}(d)\le576.
\]
For \(H=\pm G\), the same-row A03 theorem gives a constant bound for
\(d\ne0\), while the zero displacement has only \(O(N_G)\) lifts from the
quadratic endpoint map.  Since \(N_{-G}=N_G\) under chord reversal, in all
cases
\[
\boxed{
\sum_d r_{G,H}(d)^2
\ll_P N_GN_H.
}
\tag{4}
\]

Thus the derivative-potential point sets of *every pair* of nonzero score
rows form a uniformly mutual-Sidon family.

If
\[
L_G(r,s)
=
\sum_{(x,y)\in\mathcal R_G}
c_{x,y}\,e_p(r\phi(x)+s\phi(y)),
\qquad |c_{x,y}|\le1,
\]
then the unweighted coefficient case and the standard majorization by
absolute coefficients give
\[
\boxed{
\sum_{r,s\in\mathbf F_p}
|L_G(r,s)|^2|L_H(r,s)|^2
\ll_P p^2N_GN_H.
}
\tag{5}
\]
For unit-modulus physical coefficients this is exact up to the same absolute
constant; arbitrary coefficient deletions only reduce the corresponding
positive difference energy.

Equation (5) is the natural mixed fourth-moment scale.  It shows that the
remaining four-row obstruction is not pairwise Fourier concentration between
two score rows.  Any loss must arise only after coherently summing over many
different row pairs with the reciprocal \(1/N_g\) weights.

This is precisely the level at which A02's scaled-Gram classification and
A09's Mellin expansion should now be applied.
