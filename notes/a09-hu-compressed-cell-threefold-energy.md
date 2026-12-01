# A09 — Hu threefold energy for the full compressed-cell variety

Status: **PROVED external-theorem adaptation**.

This note applies the 2026 higher-dimensional additive-energy machinery of
Xiyu Hu, together with Jing--Wu on partition-wall surfaces, to the exact
compressed-cell threefold coming from A03.

The result upgrades the raw colored difference support from A09 checkpoint
7:
\[
n^{11/2-o(1)}
\]
to
\[
\boxed{n^{6-o(1)}}
\]
for the original tuple
\[
(\Delta t,\Delta h,\Delta q,\Delta R).
\]

## 1. External inputs

### Hu 2026

For an admissible irreducible \(m\)-dimensional algebraic variety \(V\),
Hu defines
\[
\sigma(V)=2m-\dim\overline{V-V}^{\rm Zar},
\]
\[
\alpha(V)=\max\left\{2,1+\frac{2\sigma(V)}m\right\},
\]
and proves a two-crossing polynomial-partition recurrence underlying
\[
E(X)
\ll
\Lambda^{3-a}|X|^{a+\varepsilon}.
\]

For a threefold with maximal four-dimensional difference variety,
\[
m=3,\qquad \sigma=2,\qquad
\alpha=1+\frac43=\frac73.
\]

Source:
Xiyu Hu,
*Complexity-sensitive additive energy and off-diagonal Young inequalities
on bounded-degree algebraic varieties*,
arXiv:2608.18956 (2026).

The exact recurrence used below is Hu Proposition 3.2.

### Jing--Wu 2026

On every irreducible nonplanar algebraic surface, additive energy is bounded
by maximum affine-line occupancy times the near-diagonal scale:
\[
E(S_0)
\ll
\Lambda_{\rm line}(S_0)\,|S_0|^{2+\varepsilon}.
\]
We use this only on the two-dimensional components of a partition wall,
after a finite Freiman projection as in Hu Lemma 4.3.

## 2. The compressed-cell threefold

A03 proves
\[
36a^2R
=
(3aq+2bh)^2
+
3a^2h^4
+
(12ac-4b^2)h^2
-
12ath.
\]
Equivalently every compressed cell
\[
c=(t,h,q,R)
\]
lies on
\[
V=Z(F)\subset\mathbb R^4,
\]
where
\[
F(t,h,q,R)
=
4ht+12aR-3aq^2-4bhq-ah^4-4ch^2.
\tag{1}
\]

Because \(F\) is linear in \(R\) with nonzero coefficient \(12a\),
\(V_{\mathbb C}\) is irreducible and \(V\) is an admissible real
threefold.

## 3. Maximal difference dimension and trivial bad translations

The gradient is
\[
\nabla F
=
\bigl(
4h,\,
4t-4bq-4ah^3-8ch,\,
-6aq-4bh,\,
12a
\bigr).
\]
Choose two points of \(V\) with different \(h\).  Their normals cannot be
proportional: the last coordinate forces the proportionality factor to be
one, while the first coordinates would then force equal \(h\).

Hence the differential of the difference map
\[
V\times V\to\mathbb R^4,\qquad
(x,y)\mapsto x-y
\]
has full rank four somewhere.  Therefore
\[
\dim\overline{V-V}^{\rm Zar}=4,
\]
so
\[
\boxed{\sigma(V)=2,\qquad \alpha(V)=7/3.}
\tag{2}
\]

The real translation stabilizer is trivial.  Indeed if
\[
F(x-v)=F(x)
\]
identically for \(v=(\tau,\alpha,\beta,D)\), the \(h^3\) coefficient in
the difference forces
\[
\alpha=0.
\]
Then the \(q\)-coefficient forces
\[
\beta=0,
\]
the \(h\)-coefficient forces
\[
\tau=0,
\]
and finally the constant \(R\)-shift forces
\[
D=0.
\]
Thus
\[
H_V=\{0\}.
\tag{3}
\]

Moreover Hu's exceptional translation set
\[
\mathcal B(V)
=
\{v\notin H_V:
\dim(V_{\mathbb C}\cap(V_{\mathbb C}+v))>2\}
\]
is empty.  Two distinct irreducible hypersurfaces in \(\mathbb C^4\)
cannot have a three-dimensional intersection; that would give a common
hypersurface component and hence equality.  Therefore
\[
\boxed{\lambda_V(C)=1}
\tag{4}
\]
at the top level.

## 4. Every affine line on \(V\) fixes \(h\) and \(q\)

Parametrize an affine line by
\[
t=t_0+\tau s,\quad
h=h_0+\alpha s,\quad
q=q_0+\beta s,\quad
R=R_0+Ds.
\]
Substitution in (1) gives a degree-four polynomial in \(s\).

The only degree-four term is
\[
-a\alpha^4s^4,
\]
so
\[
\alpha=0.
\]
With \(h\) constant, the only quadratic term is
\[
-3a\beta^2s^2,
\]
hence
\[
\beta=0.
\]
The remaining condition is linear:
\[
4h_0\tau+12aD=0.
\]

Thus every affine line contained in \(V\) is exactly a
fixed-\((h,q)\) line:
\[
\boxed{
h=h_0,\qquad q=q_0,\qquad
R=R_0-\frac{h_0}{3a}(t-t_0).
}
\tag{5}
\]

The same degree argument rules out affine two-planes: after \(h,q\) are
constant, (1) leaves only the one-dimensional affine relation between
\(t\) and \(R\).

## 5. Physical occupancy of every compressed-cell line is \(M^{o(1)}n\)

Let a genuine marked record be oriented as
\[
(x,w)\quad\text{versus}\quad(y,z),
\]
so
\[
h=x+w-y-z,
\]
\[
q=x^2+w^2-y^2-z^2.
\]

Fix \(h,q\), and then fix the endpoint \(z\in A\).  Put
\[
H=h+z,\qquad Q=q+z^2.
\]
The first equation gives
\[
y=x+w-H.
\]
Substituting into the second gives the exact factorization
\[
\boxed{
(x-H)(w-H)
=
\frac{H^2-Q}{2}
=
\frac{2hz+h^2-q}{2}.
}
\tag{6}
\]

If the right side is nonzero, divisor counting gives
\[
M^{o(1)}
\]
ordered choices of \((x,w)\) for this \(z\), after clearing the harmless
factor \(2\); then \(y\) is fixed.

If \(h\ne0\), the right side vanishes for at most one value of \(z\).
At that one exceptional \(z\), either \(x=H\) or \(w=H\), giving only
\(O(n)\) physical records.

If \(h=0\) and \(q\ne0\), the right side is the same nonzero constant for
every \(z\), so again there are only \(M^{o(1)}\) choices per \(z\).

Finally, if
\[
h=q=0,
\]
the two unordered pairs have the same sum and the same square sum, hence
they are identical.  Then the cross resultant is zero.  This branch is
absent from the genuine marked family, where all crossing gaps are units
modulo the attached prime and in particular \(R\ne0\).

Therefore every affine line of \(V\) contains at most
\[
\boxed{
L:=M^{o(1)}n
}
\tag{7}
\]
occupied genuine compressed cells.

This exponent is essentially sharp as a purely physical statement: for
interval-type inputs one may realize linearly many cells on a fixed
nonzero \((h,q)\) line.

## 6. Partition-wall energy

Let
\[
C\subset V
\]
be any finite subset of genuine physical compressed cells, and write
\[
N=|C|.
\]

Apply polynomial partitioning to the threefold \(V\) at fixed degree \(D\):
\[
C=Y\sqcup W,
\]
with
\[
\#\text{cells}=O(D^3),
\qquad
|C_i|\ll ND^{-3}.
\tag{8}
\]

The wall
\[
V\cap Z(P_D)
\]
has dimension at most two and bounded degree \(O_D(1)\).  Decompose its
real locus into \(O_D(1)\) admissible irreducible surfaces, curves, and
points.

### Surface components

No surface component contains an affine plane, because \(V\) contains no
affine plane.

For the finite selected point set on one such surface, choose a generic
linear projection to \(\mathbb R^3\) that is a Freiman isomorphism of order
two and preserves collinearity of selected triples, exactly as in Hu
Lemma 4.3.

A line in the projected surface containing more than the bounded degree
number of projected selected points lifts to an affine line in the original
surface.  By (7), its selected occupancy is at most \(L\).

Jing--Wu therefore gives
\[
E(S_C)
\ll_{D,\varepsilon}
L\,|S_C|^{2+\varepsilon}.
\tag{9}
\]

### Curve components

For a nonlinear irreducible curve, every nonzero translate is a distinct
curve; Bézout gives bounded nonzero difference multiplicity, hence
\[
E(C_{\rm curve})\ll_D |C_{\rm curve}|^2.
\tag{10}
\]

For an affine-line component, use
\[
|C_{\rm line}|\le L
\]
and the trivial line energy
\[
E(C_{\rm line})
\le |C_{\rm line}|^3
\le L|C_{\rm line}|^2.
\tag{11}
\]

Using the fourth-root union inequality over only \(O_D(1)\) components,
\[
\boxed{
E(W)
\ll_{D,\varepsilon}
L\,|W|^{2+\varepsilon}.
}
\tag{12}
\]

## 7. Hu's two-crossing recurrence closes at exponent \(7/3\)

Because (2)--(4) give
\[
\sigma(V)=2,\qquad \lambda_V(C)=1,
\]
Hu Proposition 3.2 yields for the cell part
\[
\boxed{
E(Y)
\ll
D^2N^2
+
D^4\sum_iE(C_i).
}
\tag{13}
\]

We prove by strong induction that
\[
E(C)
\le
K_{\varepsilon,P}
L^{2/3}N^{7/3+\varepsilon}.
\tag{14}
\]

If \(N\le L\), this follows from the trivial bound
\[
E(C)\le N^3
\le
L^{2/3}N^{7/3}.
\]

Assume \(N>L\) and apply the inductive hypothesis to the cells.
From (8),
\[
\sum_i|C_i|^{7/3+\varepsilon}
\ll
N^{7/3+\varepsilon}D^{-4-3\varepsilon}.
\]
Thus (13) gives
\[
E(Y)
\ll
D^2N^2
+
K_{\varepsilon,P}
L^{2/3}
D^{-3\varepsilon}
N^{7/3+\varepsilon}.
\tag{15}
\]

For the wall, choose the surface-theorem loss in (12) to be
\(\varepsilon/2\).  Since \(L<N\),
\[
L|W|^{2+\varepsilon/2}
\le
L^{2/3}N^{7/3+\varepsilon}
\cdot
(L/N)^{1/3}N^{-\varepsilon/2},
\]
so it is lower order after the induction constant is fixed.

Finally
\[
E(C)^{1/4}
\le
E(Y)^{1/4}+E(W)^{1/4}.
\]
Choose \(D=D(\varepsilon,P)\) large enough that the
\(D^{-3\varepsilon}\) cellular coefficient is contractive and then choose
the induction constant large enough.  This proves (14).

Hence:

### Compressed-cell energy theorem

For every finite genuine physical compressed-cell set \(C\subset V\),
\[
\boxed{
E_+(C)
\ll_{P,\varepsilon,\eta}
(M^\eta n)^{2/3}
|C|^{7/3+\varepsilon}.
}
\tag{16}
\]

## 8. Apply to the marked heavy family

The retained genuine marked family contains
\[
n^{4-o(1)}
\]
records.

A fixed compressed cell \((t,h,q,R)\) has only \(M^{o(1)}\) actual lifts
by the existing fixed-\((t,R)\) divisor theorem.  Therefore its occupied
compressed-cell set \(\mathcal C\) satisfies
\[
|\mathcal C|=n^{4-o(1)}.
\tag{17}
\]

At critical height
\[
M=n^{2+o(1)},
\]
equations (7), (16), and (17) give
\[
\boxed{
E_+(\mathcal C)
\le
n^{10+o(1)}.
}
\tag{18}
\]

Cauchy gives
\[
|\mathcal C-\mathcal C|
\ge
\frac{|\mathcal C|^4}{E_+(\mathcal C)}
=
\boxed{n^{6-o(1)}}.
\tag{19}
\]

Thus the genuine marked family realizes at least
\[
\boxed{
n^{6-o(1)}
}
\]
distinct exact raw difference tuples
\[
\boxed{
(\Delta t,\Delta h,\Delta q,\Delta R).
}
\tag{20}
\]

## 9. Relation to checkpoints 7 and 8

Checkpoint 7 gave
\[
n^{11/2-o(1)}
\]
raw \((\Delta t,\Delta h,\Delta q,\Delta R)\) support by combining maximal
outer-moment shift dispersion with a per-fan resultant expansion.

Equation (20) improves that raw support by a half power of \(n\).

Checkpoint 8 independently gives
\[
n^{6-o(1)}
\]
support for the centered label
\[
(\Delta t,\Delta h,\Delta q,W_\square).
\]

Thus both the **raw resultant code** and the **centered resultant code**
now sit at the same \(n^{6-o(1)}\) support scale with
\(n^{10+o(1)}\)-type energy.

The missing obstruction is no longer any ordinary exact four-coordinate
difference concentration.  It is the coupling of this dispersed exact code
to the genuine first-prime mark.
