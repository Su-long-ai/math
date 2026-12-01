# A08: a nonlinear quadratic fixed-level family survives exact gap-pair cleaning

Status: **PROVED sharpness obstruction / replacement theorem.**

A08.10 shows that the A01 active-row count is linear under local genericity,
but that affine-line family repeats one exact gap pair.  A08.11 shows that
crossing the same affine line to vary the gaps lands exactly on the deleted
exceptional secant slope.

This note uses a genuinely nonlinear quadratic four-cube identity to go one
step further.

It produces a fixed nonzero exact translation with:

- linearly many active score rows;
- globally injective root \(P\)-values modulo the first prime;
- generic first-prime secants;
- nonzero A01 cofactor determinant;
- **distinct exact \((t,j,j')\) cells**.

The only remaining concentrated lower invariant is
\[
h_-=j-j',
\]
which is constant.

Therefore exact gap-pair near-injectivity alone cannot improve the active-row
count below linear scale.  Any further gain must genuinely use the broad
ordinary-defect / \(h_-\) support already proved on the main high branch.

## 1. The quadratic four-cube identity

Ajai Choudhry's 2024 paper *Expressing an Integer as a Sum of Cubes of
Polynomials*, Theorem 1, Identity (1), gives
\[
\begin{aligned}
P^3+Q^3
={}&
\{2(P+Q)r^2+4Qr+Q\}^3\\
&+\{2(P+Q)r^2+4Qr-P+2Q\}^3\\
&+\{-2(P+Q)r^2+(P-3Q)r+P\}^3\\
&+\{-2(P+Q)r^2-(P+5Q)r+P-2Q\}^3.
\end{aligned}
\tag{1}
\]

We use \(Q=1\) and write \(P=b\).  For large positive \(r\), the first two
polynomials are positive and the last two are negative.  Put
\[
x=2(b+1)r^2+4r+1,
\]
\[
w=2(b+1)r^2+4r-b+2,
\]
\[
y=2(b+1)r^2-(b-3)r-b,
\]
\[
z=2(b+1)r^2+(b+5)r-b+2.
\tag{2}
\]
Then all four roots are positive for large \(r\), and (1) becomes
\[
\boxed{
x^3-y^3-z^3+w^3=t_0:=b^3+1.
}
\tag{3}
\]

This is a quadratic, not affine-line, fixed-level family.

Reference:
Ajai Choudhry, *INTEGERS* 24 (2024), A26,
DOI 10.5281/zenodo.10821687.

## 2. Attach a genuine first prime

Let
\[
p\equiv1\pmod6
\]
be prime and choose
\[
2\le b\le p-1
\]
of multiplicative order \(6\) modulo \(p\).  Then
\[
b^3\equiv-1\pmod p,
\]
so
\[
\boxed{p\mid t_0.}
\tag{4}
\]
Also
\[
b^2-b+1\equiv0\pmod p.
\tag{5}
\]

The two first-pair exact gaps are
\[
\boxed{
j=x-y=(b+1)(r+1),
}
\tag{6}
\]
\[
\boxed{
j'=z-w=r(b+1).
}
\tag{7}
\]
Hence
\[
\boxed{
h_-=j-j'=b+1,
}
\tag{8}
\]
while
\[
\boxed{
h_+=j+j'=(b+1)(2r+1).
}
\tag{9}
\]

Thus the exact gap pair varies injectively with \(r\), but one cross-sign
ordinary-defect coordinate remains fixed.

## 3. Same-row condition

Let
\[
s_1=x^3-y^3,\qquad
s_2=z^3-w^3.
\]
By (3),
\[
s_1-s_2=t_0,
\]
and therefore
\[
s_1\equiv s_2\pmod p.
\]

Modulo the relation (5), their common row residue is the degree-five
polynomial
\[
\boxed{
g(r)
=
9r(r+1)
\bigl(
8br^3+12br^2+2br-b
-4r^3+2r^2+7r+2
\bigr).
}
\tag{10}
\]
This is not the zero polynomial for \(p>3\).  Therefore a fixed row value has
at most five parameter preimages.

## 4. The local generic conditions delete only \(O(1)\) parameters

Direct expansion gives
\[
h=b+1,
\tag{11}
\]
and modulo (5),
\[
q
=
6br^2+4br-b+4r+2.
\tag{12}
\]
The raw resultant reduces to
\[
R
=
3r(r+1)
\bigl(
3br^2+5br-3r^2-r+2
\bigr).
\tag{13}
\]
The first-prime secant determinant reduces to
\[
\Delta_{\rm sec}
=
3r(r+1)
\bigl(
4br+2b-2r+1
\bigr).
\tag{14}
\]

If
\[
N_\mu=(x+y)-(z+w),
\]
then the exceptional-slope numerator
\[
h^2+3N_\mu^2
\]
reduces to
\[
4\bigl(
3br^2+br+b+4r+2
\bigr),
\tag{15}
\]
a nonzero quadratic polynomial.

For A01's cofactor determinant
\[
\Omega
=
j q_{j'}-j' q_j,
\]
the reduction is
\[
\boxed{
\Omega
=
9(2r+1)
\bigl(
8br^3+12br^2+2br-b
-4r^3+2r^2+7r+2
\bigr).
}
\tag{16}
\]
Again this is nonzero as a polynomial.

Thus the conditions
\[
gqR\Delta_{\rm sec}\Omega
\bigl(h^2+3N_\mu^2\bigr)\ne0
\]
delete only \(O(1)\) residue classes of \(r\).

Collisions among the four roots or their four cube values also delete only
\(O(1)\) classes.

## 5. Bounded-degree conflict graph and global score injectivity

Each of the four root functions in (2) is quadratic in \(r\).

For two parameters \(r,r'\), equality of one selected cube residue from the
first block and one from the second is equivalent to
\[
L_i(r)=\zeta L_j(r')
\]
for one of the three cube roots of unity
\[
\zeta\in\{1,b^2,b^4\}.
\]
For fixed \(r,i,j,\zeta\), this is a quadratic equation in \(r'\), so there
are at most two solutions.

Hence one parameter has only \(O(1)\) conflicts through global
\(P(A)\bmod p\) injectivity.

Likewise, by (10), equality of row residues gives at most five conflicting
parameters.

After deleting the \(O(1)\) locally bad parameters, a greedy independent set
therefore gives
\[
\boxed{
|\mathcal R|\ge c p
}
\tag{17}
\]
for an absolute constant \(c>0\), with simultaneously:

- all selected root cube residues globally distinct;
- all selected row residues \(g(r)\) distinct;
- every record locally generic;
- \(\Omega\ne0\);
- every exact gap pair \((j,j')\) distinct.

## 6. Polynomial-height positive integer realization

For a selected residue
\[
\rho\in\{0,\ldots,p-1\},
\]
take
\[
r_\rho=p+\rho.
\tag{18}
\]
Then \(p\le r_\rho<2p\).

Since \(b<p\), all four roots in (2) are positive for sufficiently large
\(p\), and
\[
\max\{x,y,z,w\}\ll p^3.
\tag{19}
\]
Thus the input has polynomial height.

If \(k\) parameters are selected, global cube-residue injectivity gives
exactly
\[
n=4k.
\tag{20}
\]

Every selected parameter supplies one pair of first records in a distinct row
\(g(r)\) with exact score translation \(t_0\).  Therefore
\[
\boxed{
R_p(t_0)\ge k=n/4.
}
\tag{21}
\]

Since \(|\mathcal R|\gg p\), one may choose \(k\asymp\sqrt p\) and obtain
\[
p\asymp n^2,\qquad M\ll p^3\asymp n^6.
\tag{22}
\]

## 7. Exact gap-pair cleaning is satisfied

Unlike A08.10, equations (6)--(7) show that \(r\) is recovered from
\((j,j')\).  Hence every exact cell
\[
(t_0,j,j')
\]
contains at most one selected record:
\[
\boxed{
m(t_0,j,j')\le1.
}
\tag{23}
\]

So the linearly many active rows survive the strongest possible exact
gap-pair near-injectivity.

The A01 determinant \(\Omega\) is also nonzero on all retained records.

## 8. The remaining obstruction boundary is exactly \(h_-\)

The family still satisfies
\[
h_-=j-j'=b+1
\]
for every record.

Therefore it lies in one ordinary-defect fibre and does **not** model the
fully dispersed main high branch, where broad \(h_-\) support has already
been forced.

This identifies the next indispensable input sharply.

The false strengthening is:

> local genericity + exact \((t,j,j')\) near-injectivity should force
> \(R_p(t)=o(n)\).

It does not.

The strongest surviving replacement is:

> **any sublinear active-row theorem must genuinely use broad
> ordinary-defect / \(h_-\) dispersion (or an equivalent global signed
> coupling), in addition to exact gap-pair injectivity.**

## 9. Explicit \(p=103\) certificate

Take
\[
p=103,\qquad b=47.
\]
Then
\[
t_0=b^3+1=103824=103\cdot1008.
\]

The seven parameter residues
\[
8,17,37,49,79,83,87
\]
with integer parameters \(r=103+\rho\) give 28 distinct positive roots.

Their seven distinct score rows are
\[
89,4,55,20,66,95,7
\pmod{103}.
\]

Their exact gap pairs are
\[
(5376,5328),\ (5808,5760),\ (6768,6720),\ (7344,7296),
\]
\[
(8784,8736),\ (8976,8928),\ (9168,9120),
\]
all different, while
\[
j-j'=48
\]
throughout.

For all seven blocks:
\[
p\nmid qR\Delta_{\rm sec}\Omega,
\]
the exceptional slope is avoided, and all 28 cube residues are globally
distinct.

The largest physical root is
\[
3475435.
\]

## 10. Next A08 target

The next countermodel must vary \(h_-=j-j'\) as well.

Search for either:
1. a family combining several quadratic four-cube curves at one exact level
   while keeping their \(h_-\) values distinct; or
2. a higher-degree identity whose signed ordinary sum varies with the
   parameter and whose constant level has a large generic prime divisor.

If every fixed-level polynomial family with a usable first-prime mark forces
either fixed \(h_-\), an exceptional secant, or divisor-sized multiplicity,
that is the next rigidity theorem to prove.
