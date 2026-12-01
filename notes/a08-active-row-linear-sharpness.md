# A08: the A01 active-row scale is locally sharp

Status: **PROVED sharpness obstruction / replacement theorem.**

A01's row-normalized reduction asks for
\[
R_p(t)
=
\#\{g:C_g(t)>0\}
\ll M^\eta n
\]
for every nonzero exact translation \(t\in p\mathbf Z\).

This note shows that the **linear dependence on \(n\) is already sharp under
the local first-prime geometry**.  There are infinite families with
\[
R_p(t)\ge n/4
\]
while:

- \(p\mid t\);
- the retained root \(P\)-values are injective modulo \(p\);
- every active four-root record is locally generic;
- the A01 determinant is nonzero;
- the row residues \(g\) are all distinct.

The only deliberately non-generic feature is that all records use the same
exact pair-gap pair \((j,j')\).  Thus this is **not** a counterexample to the
fully cleaned A01 high branch.  It proves instead that any improvement below
linear row count must genuinely use A01's already-proved exact
\((t,j,j')\)-near-injectivity / broad gap support, rather than row geometry
alone.

## 1. A nonzero affine-line fixed-level family

Take the pure cube
\[
P(X)=X^3.
\]
Let
\[
p\equiv1\pmod6
\]
be prime and choose an integer
\[
2\le b\le p-1
\]
of multiplicative order \(6\) modulo \(p\).  Hence
\[
b^3\equiv-1,\qquad b^6\equiv1\pmod p.
\]

For an integer parameter \(r\), define
\[
x=r+b^2,\qquad
y=r-b^2,\qquad
z=br+1,\qquad
w=br-1.
\tag{1}
\]
A direct expansion gives
\[
\boxed{
x^3-y^3-z^3+w^3
=
t_0:=2(b^6-1),
}
\tag{2}
\]
independent of \(r\).  Since \(b^6\equiv1\pmod p\),
\[
p\mid t_0.
\]

The two first-pair scores are
\[
s_1(r)=x^3-y^3
=
2b^2(b^4+3r^2),
\tag{3}
\]
\[
s_2(r)=z^3-w^3
=
2(1+3b^2r^2).
\tag{4}
\]
Modulo \(p\), using \(b^6=1\),
\[
\boxed{
s_1(r)\equiv s_2(r)
\equiv
g(r):=2+6b^2r^2
\pmod p.
}
\tag{5}
\]
Thus every parameter \(r\) gives one active A01 row \(g(r)\) at the same
exact translation \(t_0\).

## 2. Local first-prime genericity only excludes \(O(1)\) parameters

For the block (1),
\[
h=2(b^2-1),
\tag{6}
\]
\[
q=4br(b-1),
\tag{7}
\]
\[
R
=
4b^2(b-1)^2(r-b-1)(r+b+1),
\tag{8}
\]
and the first-prime secant determinant is
\[
\Delta_{\rm sec}
=
8b^2r(b-1).
\tag{9}
\]

The secant slope is
\[
\mu=-\frac{r}{b+1},
\tag{10}
\]
so the exceptional equation
\[
1+3\mu^2=0
\]
removes at most two residue classes of \(r\).

For A01's cofactor determinant, with
\[
j=x-y=2b^2,\qquad
j'=z-w=2,
\]
and
\[
q_j=x^2+xy+y^2,\qquad
q_{j'}=z^2+zw+w^2,
\]
one has
\[
\boxed{
\Omega
=
jq_{j'}-j'q_j
=
2(b^2-1)
\bigl(3b^2r^2-b^2+3r^2\bigr).
}
\tag{11}
\]
This vanishes for at most two residue classes.

Likewise:
- \(g(r)=0\) removes at most two classes;
- \(q=0\) and \(\Delta_{\rm sec}=0\) only remove \(r=0\);
- \(R=0\) removes \(r=\pm(b+1)\);
- any collision among the four root residues or among their four cube
  residues is one of finitely many linear equations in \(r\).

Hence all but \(O(1)\) residues
\[
r\in\mathbf F_p
\]
give a locally generic retained first-prime record with
\[
p\nmid hqR\Delta_{\rm sec}\Omega
\]
and \(g(r)\ne0\).

## 3. A bounded-degree conflict graph gives linearly many globally injective rows

The four root residues are affine functions of \(r\):
\[
L_1(r)=r+b^2,\quad
L_2(r)=r-b^2,\quad
L_3(r)=br+1,\quad
L_4(r)=br-1.
\]

Because \(p\equiv1\pmod3\), equality of two cube values is equivalent to
\[
L_i(r)=\zeta L_j(r')
\]
for one of the three cube roots of unity
\[
\zeta\in\{1,b^2,b^4\}.
\]
For fixed \(r,i,j,\zeta\), this determines at most one \(r'\).
Therefore one parameter conflicts through a root-score collision with at
most
\[
4\cdot4\cdot3=48
\]
other parameters.

Also
\[
g(r)=g(r')
\]
implies
\[
r'=\pm r.
\]
Add this as one further conflict.

After deleting the \(O(1)\) locally bad parameters, the resulting conflict
graph has bounded maximum degree.  A greedy independent set therefore gives
\[
\boxed{
|\mathcal R|\ge c p
}
\tag{12}
\]
for an absolute constant \(c>0\).

For \(r\in\mathcal R\):
- all four cube residues are globally distinct across all selected records,
  so \(P(A)\bmod p\) is injective on the selected root set;
- all row residues \(g(r)\) are distinct;
- every block is locally generic.

One may take any smaller subset of \(\mathcal R\) as well.

## 4. Positive integer realization at polynomial height

For a selected residue
\[
\rho\in\{0,\ldots,p-1\},
\]
choose the integer parameter
\[
r_\rho=p^2+\rho.
\tag{13}
\]
Then \(r_\rho\equiv\rho\pmod p\) and
\[
r_\rho>b^2,
\]
so all four roots in (1) are positive.

Moreover
\[
x,y<2p^2,
\qquad
z,w<p^3,
\]
hence the whole input lies in
\[
[1,M],\qquad M<p^3.
\tag{14}
\]

If \(k\) parameters are selected, global cube-residue injectivity makes all
\(4k\) physical roots distinct:
\[
n=4k.
\tag{15}
\]

For every selected \(\rho\), the two actual first pairs
\[
i_\rho=(x,y),\qquad
k_\rho=(z,w)
\]
belong to the same row \(g(\rho)\) and satisfy
\[
s_{i_\rho}-s_{k_\rho}=t_0.
\]
Thus
\[
C_{g(\rho)}(t_0)\ge1.
\]
Since all \(g(\rho)\) are distinct,
\[
\boxed{
R_p(t_0)\ge k=n/4.
}
\tag{16}
\]

Because the independent set has size \(cp\), for large \(p\) one may in
particular choose
\[
k\asymp p^{1/2}.
\]
Then
\[
n\asymp p^{1/2},
\qquad
p\asymp n^2,
\qquad
M\ll p^3\asymp n^6.
\tag{17}
\]
Thus the example can be placed at the natural quadratic first-prime scale
(up to the repository's usual subpower binary-score loss).

## 5. Why this does not contradict A01's cleaned high branch

The two exact gaps are
\[
\boxed{
j=2b^2,\qquad j'=2,
}
\tag{18}
\]
independent of \(r\).

Hence all \(k\) active rows lie in one exact
\[
(t_0,j,j')
\]
cell.  This deliberately violates A01's already-proved near-diagonal
collision cleanup, under which surviving exact \((t,j,j')\) cells have only
subpower multiplicity.

So the construction is **not** a counterexample to the proposed row theorem
\[
R_p(t)\ll M^\eta n.
\]
It is a sharpness witness for the linear \(n\)-scale before the exact
gap-pair information is used.

## 6. Explicit \(p=103\) certificate

Take
\[
p=103,\qquad b=47,
\]
where \(47\) has multiplicative order \(6\) modulo \(103\).

The eight parameter residues
\[
1,3,4,5,13,17,26,35
\]
give 32 distinct positive physical roots using (13).  They activate the
eight distinct score rows
\[
72,14,92,1,90,44,45,56
\pmod{103}
\]
at the same exact translation
\[
\boxed{
t_0=21558430656.
}
\]
The largest physical root is
\[
500269.
\]

For all eight blocks:
\[
p\nmid hqR\Delta_{\rm sec}\Omega,
\]
the four root cube residues are globally distinct, and the exceptional secant
slope condition fails.

## 7. Strongest surviving replacement

The false strengthening is:

> local generic first-prime geometry plus row normalization should force
> \(R_p(t)=o(n)\).

It does not.

The strongest correct replacement supported by this obstruction is:

> **any power saving below the linear active-row scale must use the exact
> pair-gap dispersion / almost-injective \((t,j,j')\) structure (or an
> equally strong signed label), not the row geometry alone.**

This is exactly the extra structure A01 already has available.

## 8. Next A08 target

The next countermodel must therefore respect the cleaned pair-gap condition.

Try to construct a family with:
- one fixed exact \(t\);
- \(\gg n\) or \(cn\) active \(g\)-rows;
- subpower multiplicity in every exact \((t,j,j')\) cell;
- nonzero A01 determinant and primitive conductor;
- broad \(j-j'\) and \(j+j'\).

If such a model exists, it would attack the actual cleaned row theorem.
If every construction collapses to a divisor-sized direction family, that
failure itself should be promoted into the strongest correct replacement.
