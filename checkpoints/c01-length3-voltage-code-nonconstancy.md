# C01 checkpoint — three-edge B04 path voltage is nonconstant on every generic fixed-boundary code component

**Status: PROVED local nonconstancy / hypersurface theorem. Scalar eighth remains OPEN.**

The surviving exact-level branch from
c01-single-character-five-thirds-c4-dichotomy.md has
\[
A_t\ge n^{5/3-o(1)}.
\]
Hence its physical row-rainbow graph has
\[
e(G)\ge n^{5/3-o(1)}.
\]

Although a length-two theta already exists, the B03/C06 finite algebraic
decoder begins at path length three.  There is no need to remain at length
two.

Take
\[
k=3.
\]
The theta threshold is
\[
n^{1+1/3}=n^{4/3},
\]
so the same graph contains a conflict-free common-boundary theta
\[
\boxed{
\theta_{3,L},
\qquad
L=n^{\chi+o(1)}
}
\tag{1}
\]
for every fixed
\[
0<\chi<\frac16.
\]

This length is also strictly below the known first-jet flat-cycle no-go
threshold:
with edge exponent \(\gamma=2/3\), the order-one flat-cycle theorem only
starts beyond
\[
k>\frac3\gamma=\frac92.
\]

This checkpoint proves the missing local theorem for \(k=3\):

> On every generic irreducible fixed-boundary physical path component, the
> B04 all-unity path voltage is a nonconstant rational function.

Consequently, after C06's finite augmented-turn-code projection, every
prescribed voltage value pulls back to a **nonzero bounded-degree
hypersurface** in
\[
(X_2,D_1,Q_1,D_2,Q_2),
\]
apart from the already-deleted denominator/singular path locus.

This is exactly the nonconstancy input requested by C06.

---

## 1. Three-edge physical path variety

Write a length-three native path as
\[
e_i=(X_{i-1},X_i,A_i,B_i),
\qquad
1\le i\le3,
\]
with prescribed signed nonzero exact levels
\[
P(A_i)-P(B_i)-P(X_i)+P(X_{i-1})
=
t_i,
\qquad
t_i\in\{\pm t\}.
\tag{2}
\]

Fix the common graph boundary
\[
X_0,\ X_3.
\]

Work on the standard clean B04 chart:
- all physical roots in one path are distinct;
- graph gaps
  \[
  r_i=X_i-X_{i-1}
  \]
  are nonzero;
- companion gaps
  \[
  j_i=A_i-B_i
  \]
  are nonzero;
- ordinary defects
  \[
  h_i=j_i-r_i
  \]
  are nonzero;
- all first-prime denominators used below are p-units.

The all-unity path voltage is
\[
\boxed{
\mathcal V
=
\sum_{i=1}^3
\varepsilon_i\frac{r_i}{h_i},
}
\tag{3}
\]
with the fixed traversal signs
\[
\varepsilon_i\in\{\pm1\}.
\]

---

## 2. A nonzero cubic-difference curve is absolutely irreducible

We need one elementary lemma.

Let \(K\) be an algebraically closed field of characteristic different from
\(2,3\), and let
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0.
\]

For
\[
L\ne0,
\]
consider
\[
\boxed{
\mathcal C_L:
P(A)-P(B)=L.
}
\tag{4}
\]

Then \(\mathcal C_L\) is an absolutely irreducible plane cubic.

### Proof

An affine change of variable depresses and rescales the cubic, so it is
enough to consider
\[
P(X)=X^3+\kappa X.
\]

Homogenize:
\[
F(A,B,Z)
=
A^3-B^3+\kappa(A-B)Z^2-LZ^3.
\tag{5}
\]

At infinity,
\[
F(A,B,0)=A^3-B^3,
\]
whose three points have directions
\[
A=\zeta B,
\qquad
\zeta^3=1.
\]

If the cubic were reducible, it would have a linear factor.  Such a line
must meet infinity at one of these directions, hence has affine form
\[
A=\zeta B+c.
\]

Substitute into (4).  The \(B^2\)-coefficient is
\[
3\zeta^2c.
\]
Thus
\[
c=0.
\]

The remaining polynomial is
\[
\kappa(\zeta-1)B-L.
\]
For it to vanish identically one would need
\[
L=0,
\]
contrary to hypothesis.

Hence no linear factor exists.  A reducible cubic must have one, so
\(\mathcal C_L\) is irreducible. \(\square\)

---

## 3. The companion gap is nonconstant on the curve

On \(\mathcal C_L\), the function
\[
j=A-B
\]
is nonconstant.

Indeed, if it were constant
\[
j=j_0
\]
on the irreducible curve, then \(\mathcal C_L\) would be contained in the
line
\[
A-B=j_0,
\]
forcing that line to be a component of the cubic, contradicting Section 2.

Therefore for any fixed nonzero \(r\),
\[
\boxed{
\frac r{j-r}
}
\tag{6}
\]
is a nonconstant rational function on the open set
\[
j\ne r.
\]

---

## 4. Vary one companion chord while freezing the rest of the path

Take a generic physical point of the path variety.

Freeze:
- all three graph vertices
  \[
  X_1,X_2
  \]
  in addition to the fixed boundary;
- all companion pairs on edges 2 and 3.

For the first edge, equation (2) becomes
\[
P(A_1)-P(B_1)
=
t_1+P(X_1)-P(X_0)
=:L_1.
\tag{7}
\]

At the physical clean point
\[
A_1\ne B_1.
\]
On the retained injective first-prime / monotone integer tail,
\[
\boxed{
L_1\ne0.
}
\tag{8}
\]

Modulo every retained good prime, the cleaned root core also has distinct
\(P\)-values, so the same nonzero condition holds on the modular path chart.

Thus \((A_1,B_1)\) may move on the irreducible cubic
\[
\mathcal C_{L_1}.
\]

All other path equations remain satisfied because the first companion pair
appears nowhere outside the first edge equation.

Along this curve:
- \(r_1=X_1-X_0\ne0\) is fixed;
- the other two voltage terms are fixed;
- by Section 3,
  \[
  \frac{r_1}{A_1-B_1-r_1}
  \]
  is nonconstant.

Hence
\[
\boxed{
\mathcal V
\text{ is nonconstant on this physical one-dimensional subfamily.}
}
\tag{9}
\]

---

## 5. Every generic irreducible path component is nonconstant

Let \(\mathcal X\) be the algebraic fixed-boundary length-three path variety
on the clean denominator chart.

Remove:
- its singular locus;
- intersections of distinct irreducible components;
- zero-gap/zero-defect loci;
- the finitely many standard B04 denominator degeneracies.

This is a bounded-degree proper algebraic exceptional set.

Take a point
\[
x\in\mathcal X
\]
in the remaining open set.  It lies on a unique irreducible component
\[
\mathcal X_0.
\]

The companion curve constructed in Section 4:
- is irreducible;
- lies inside \(\mathcal X\);
- passes through \(x\).

Because \(x\) belongs to only one irreducible component, the entire
companion curve is contained in
\[
\mathcal X_0.
\]

Equation (9) therefore implies
\[
\boxed{
\mathcal V|_{\mathcal X_0}
\text{ is nonconstant.}
}
\tag{10}
\]

This holds for every irreducible component meeting the generic physical
open set.

Any component contained entirely in the removed algebraic set is one of the
already-supplied bounded-degree conflict/degenerate lanes and may be added
to the B03 avoidance menu.

---

## 6. Pass to the C06 augmented turn code

For a length-three path define
\[
D_1=P(B_1)-P(A_2),
\qquad
Q_1=P[B_1,A_2],
\]
\[
D_2=P(B_2)-P(A_3),
\qquad
Q_2=P[B_2,A_3].
\]

C06 proves that after fixing:
- the common graph boundary \(X_0,X_3\);
- the middle graph anchor \(X_2\);
- the signed levels;

the augmented code
\[
\boxed{
\mathcal C
=
(X_2,D_1,Q_1,D_2,Q_2)
}
\tag{11}
\]
has at most
\[
108
\]
physical residue lifts.

Thus the projection
\[
\pi:\mathcal X\to\mathbb A^5_{\mathcal C}
\]
is generically finite of uniformly bounded degree on the retained chart.

---

## 7. Fixed voltage becomes a proper bounded-degree code hypersurface

Fix
\[
\lambda\in\mathbf F_p.
\]

On every generic irreducible path component \(\mathcal X_0\),
Section 5 shows
\[
\mathcal V-\lambda
\]
is not identically zero.

Therefore
\[
Y_{\lambda,0}
=
\{x\in\mathcal X_0:
\mathcal V(x)=\lambda\}
\]
is a proper codimension-one algebraic subset.

Because \(\pi\) is finite on the generic chart:
- dimension is preserved;
- the image
  \[
  \pi(Y_{\lambda,0})
  \]
  is a proper algebraic subset of
  \[
  \pi(\mathcal X_0).
  \]

Taking the finite union over the \(O(1)\) physical code branches and
clearing denominators gives a polynomial
\[
\boxed{
F_\lambda(X_2,D_1,Q_1,D_2,Q_2)
}
\tag{12}
\]
of degree
\[
O_P(1)
\]
such that:

1. every generic physical path with
   \[
   \mathcal V=\lambda
   \]
   satisfies
   \[
   F_\lambda=0;
   \]
2. \(F_\lambda\) is **not** the zero polynomial on the generic code image.

Uniform bounded degree follows from:
- cubic edge equations;
- the rational degree-one voltage factors in the gaps;
- the 108-branch finite decoder;
- fixed path length three.

Hence:
\[
\boxed{
\mathcal V=\lambda
\quad\Longrightarrow\quad
F_\lambda(\mathcal C)=0
}
\tag{13}
\]
with a genuine nonzero bounded-degree code condition.

This is precisely the type accepted by C06's anchor-augmented B03 avoidance
theorem.

---

## 8. Quantitative theta window

On the surviving branch
\[
e(G)\ge n^{5/3-o(1)},
\]
so the edge exponent is
\[
\gamma=\frac23.
\]

For \(k=3\), the quantitative theta theorem permits
\[
L=n^{\chi+o(1)}
\]
for every
\[
\boxed{
0<\chi<\frac16.
}
\tag{14}
\]

The C06 anchor-augmented avoidance theorem accepts any pre-supplied menu of
bounded-degree code hypersurfaces of size
\[
n^{\gamma-\varepsilon}
=
n^{2/3-\varepsilon},
\]
far larger than the arm exponent in (14).

Therefore the local nonconstancy theorem has ample exponent room to be used
inside the short-theta extraction.

The exact combinatorial resampling step from (13) to a quantitative lower
bound on the number of voltage values should be performed in the integrator
with the theta/path selection order kept explicit; this checkpoint does not
silently assume that an adaptively observed voltage menu was pre-supplied.

---

## 9. Impact

C06's last **local algebraic** task is now solved for the first B04 path
jet:

\[
\boxed{
\text{on every generic length-three fixed-boundary path component, }
\mathcal V
\text{ is nonconstant.}
}
\]

Equivalently, every fixed path-voltage level is a proper bounded-degree
condition in the five-variable augmented turn code.

What remains is no longer a return-germ identity classification.
It is the proof-order/combinatorial application of the already-proved B03
hypersurface avoidance to the common-boundary theta arm family.

No scalar-eighth closure is claimed.
