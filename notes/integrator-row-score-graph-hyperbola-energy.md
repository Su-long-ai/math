# Integrator checkpoint — fixed row-score graphs have cubic-scale product-difference energy

**Status: PROVED positive physical incidence lemma. Scalar eighth remains OPEN at aggregation over many row-score cells.**

C01 proves that for one original score row \(g\) and one alternate pair score
\(C\), the physical potential support
\[
\Gamma_{g,C}
=
\{(A(r),B(r)):r\text{ is a retained physical record in }(g,C)\}
\]
has:
- \(O_P(N_g)\) physical records;
- absolute multiplicity over one \((A,B)\)-point;
- bounded degree in each coordinate.

A little more algebraic geometry gives a stronger fact needed by the live four-state product-difference energy:

> \(\Gamma_{g,C}\) is contained in a plane algebraic curve of degree \(O_P(1)\).

Consequently two genuine row-score cells of sizes \(G=N_g\), \(H=N_h\) have fixed nonzero product-difference collision energy
\[
\boxed{
\sum_{c\ne0}I_{g,C;h,D}(c)^2
\ll_P GH(G+H),
}
\tag{1}
\]
up to the standing \(M^{o(1)}\) physical lift factor.

This replaces the Cartesian-plane majorant on one fixed pair of original rows.

## 1. The fixed row-score state variety is one-dimensional of bounded degree

Work over the residue field of one good first prime.

A physical record
\[
r=(x,y,z,w)
\]
in the fixed cell \((g,C)\) satisfies
\[
P(x)-P(y)=g,
\qquad
P(z)-P(w)=g,
\qquad
P(x)+P(w)=C.
\tag{2}
\]
The fourth equality
\[
P(y)+P(z)=C
\]
follows from (2).

Let
\[
\mathcal X_{g,C}\subset\mathbb A^4
\]
be the algebraic set cut out by (2).

Fixing \(x\), the equations give successively:
- at most three \(y\) from \(P(y)=P(x)-g\);
- at most three \(w\) from \(P(w)=C-P(x)\);
- at most three \(z\) from \(P(z)=P(w)+g\).

Thus the projection
\[
\mathcal X_{g,C}\to\mathbb A^1_x
\]
has uniformly finite fibres. Hence every positive-dimensional component has dimension one.

The three defining equations have degree at most three, so by Bézout the total degree of \(\mathcal X_{g,C}\) is \(O_P(1)\).

Now apply the polynomial map
\[
(x,y,z,w)\mapsto
(A,B)
=
(\Phi(x,w),\Phi(y,z)),
\tag{3}
\]
whose coordinate degrees are at most two.

The Zariski closure
\[
\overline\Gamma_{g,C}^{\,Zar}
\subset\mathbb A^2_{A,B}
\]
therefore has dimension at most one and degree \(O_P(1)\). Zero-dimensional image components only make the estimates below easier.

This proves the required bounded-degree curve statement without an explicit resultant.

## 2. Translated hyperbolas

Fix another row-score cell \((h,D)\) and a nonzero product label
\[
c\in\mathbf F_p^\times.
\]

For a source potential point
\[
u=(A_0,B_0)\in\Gamma_{g,C},
\]
the eligible target potentials lie on the irreducible rectangular hyperbola
\[
\mathcal H_{u,c}:
\qquad
(A-A_0)(B-B_0)=c.
\tag{4}
\]

Let
\[
\mathcal Y=\overline\Gamma_{h,D}^{\,Zar}.
\]
Its degree is \(O_P(1)\).

If \(\mathcal H_{u,c}\) is not an irreducible component of \(\mathcal Y\), Bézout gives
\[
|\mathcal H_{u,c}\cap\mathcal Y|
\le O_P(1).
\tag{5}
\]

If \(\mathcal H_{u,c}\) is a component of \(\mathcal Y\), the source centre \(u\) is uniquely determined by that hyperbola component when \(c\) is fixed: equality
\[
(A-a)(B-b)=c
\]
determines \((a,b)\) from the coefficients of the irreducible degree-two polynomial.

Since a bounded-degree plane curve has only \(O_P(1)\) irreducible components, there are only \(O_P(1)\) exceptional source centres \(u\) for which (5) can fail.

## 3. Fixed-label incidence count

Let
\[
X=\Gamma_{g,C}^{\rm phys},
\qquad
Y=\Gamma_{h,D}^{\rm phys}
\]
be the actual physical potential multisets after the usual bounded code multiplicity is absorbed.

C01 gives
\[
|X|\ll_P G,
\qquad
|Y|\ll_P H.
\tag{6}
\]

Define
\[
I(c)
=
\#\{(u,v)\in X\times Y:
(v_A-u_A)(v_B-u_B)=c\}.
\tag{7}
\]

For all but \(O_P(1)\) source points, (5) contributes \(O_P(1)\) targets. The exceptional source centres contribute at most the whole target set.

Therefore
\[
\boxed{
I(c)\ll_P G+H.
}
\tag{8}
\]

The same statement is symmetric in the two cells.

## 4. Squared product-label energy

Every ordered pair belongs to exactly one product label \(c\), including the zero label. On the live nonzero sector,
\[
\sum_{c\ne0}I(c)\le |X||Y|\ll_P GH.
\tag{9}
\]

Combine (8)--(9):
\[
\begin{aligned}
\sum_{c\ne0}I(c)^2
&\le
\left(\max_{c\ne0}I(c)\right)
\sum_{c\ne0}I(c)\\
&\ll_P
(G+H)GH.
\end{aligned}
\]
Hence
\[
\boxed{
\sum_{c\ne0}I(c)^2
\ll_P GH(G+H).
}
\tag{10}
\]

This allows arbitrary deletions of physical states and endpoint-disjoint masks.

## 5. Original row-normalized weighted form

One state in row \(g\) has base scalar coefficient
\[
\lambda_r=\frac1{n^2G},
\]
and one state in row \(h\) has
\[
\lambda_s=\frac1{n^2H}.
\]

Thus the squared weighted energy for one fixed pair of row-score cells is
\[
\boxed{
\sum_{c\ne0}
\left|
\sum_{\substack{r\in(g,C),\,s\in(h,D)\\
(\Delta A)(\Delta B)=c}}
\lambda_r\overline{\lambda_s}
\right|^2
\ll_P
n^{-8}
\frac{G+H}{GH}.
}
\tag{11}
\]

Extra unit phases only decrease the positive majorant.

For balanced rows \(G\asymp H\), (11) is
\[
\ll n^{-8}G^{-1},
\]
whereas the former Cartesian potential-plane estimate can lose an extra positive power of \(G\) on broad alternate-score planes.

## 6. What this does not yet pay

Equation (11) is per fixed
\[
(g,C;h,D).
\]

The native four-state array first sums all original rows and all score-plane pairs with the same shift
\[
\tau=D-C
\]
before taking the squared modulus.

Therefore one may not simply sum (11) over cells without pricing the coherent synthesis across
\[
(g,h,C,D).
\]

This is exactly the interface where:
- C01's row/cofactor signed phase;
- C03's exact normalization;
- and the already-proved all-\(\delta\) Gram bound

must be used.

The present lemma removes the **within-cell Cartesian loss**. It does not declare the cell labels orthogonal.

## 7. Exact successor

Use (11) as the diagonal cell estimate inside the real native
\[
\mathcal N_{\tau,c}(F)
\]
square.

The remaining cross-cell terms have two possibilities:

1. same original row pair but different score planes with the same \(\tau\);
2. different original row pairs.

The first should be attacked by the exact pair-score translation / fixed-\(t\) structure.

The second should retain the genuine row/cofactor phase before Cauchy; bare row-difference Fourier is known to be a gauge and is forbidden.

A successful synthesis theorem at only square-root cost across the active row-score cells would close the small-row broad-score stratum.
