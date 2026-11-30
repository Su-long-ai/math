# Reverse actual endpoint channels as high-degree simultaneous class fibres

**An unconditional arithmetic fibre estimate and a conditional weighted
prune, not the generic scalar energy bound.** In the forward test one
knows a true horizontal value and varies an actual root. Here a real
anchor block is known and the other true whole ordinary defect varies.
No rational root of the reverse cubic and no uniform elliptic-twist
estimate are assumed. Several genuine class comparisons instead
generate one multiquadratic extension.

Use \(f(X)=X^3+kX\), \(d\ne0\) and integer heights
\(|x|,|h|\ll M,\ |k|\ll M^2,\ |d|\ll M^3\); the applications
to normalization of a fixed polynomial satisfy these with constant
changes in \(M\).

## 1. Exact disjointness in the reverse variable

Write \(A_z(H)=f(z)-f(z-H)-d\) for the direct polynomial
at a supplied signed actual root \(z\). It is monic cubic,
\(A_z(0)=-d\). The [conjugate norm identity](endpoint-conjugate-norm-and-odd-classes.md)
gives \(B_z(H)=A_{z_+}(H)A_{z_-}(H)\), where \(z_+,z_-\)
are the two other inverse roots of \(f(z)\).
The product is our integer monic sextic, with \(B_z(0)=d^2\).
For any distinct complex \(u,v\),
\[
 A_u(H)-A_v(H)=3H(u-v)(u+v-H).
\]
A common root is nonzero, hence must equal \(u+v\), at
which \(A_u=f(u)+f(v)-d\).

Take supplied \(z_1,\ldots,z_m\) with distinct scores, no
\(f(z_i)+f(z_j)=d\) for \(i\ne j\), no \(2f(z_i)=d\), and all
three inverse roots of each score distinct. The last condition
fails only at the zeros of \((3z_i^2+k)(3z_i^2+4k)\).
The \(3m\) cubics \(A_u\) over all their inverse roots are
then pairwise coprime. Each cubic has a nonzero odd-multiplicity
root, even if there is a repeated root. Consequently the
\(2m\) polynomials \(A_{z_i},B_{z_i}\) give independent
classes in \(\mathbb C(H)^\times/\mathbb C(H)^{\times2}\).
This remains true after \(H=\mu U^2\) for any \(\mu\ne0\),
since a nonzero root pulls back to two unramified points.

For the four signed roots of one actual block at \(d\),
distinct scores and the pair-sum exclusion are automatic
on the common sign/injective tail with distinct absolute
roots: a pair of scores summing to \(d\) would leave a
zero sum of the other two. The other exceptional actual
roots form a bounded menu per \(d\). A block containing one
specified root at fixed \(d\) costs \(M^\eta n\): choose
one other actual root and complete the remaining pair
at its nonzero cubic score. Thus the original mixed
cost is \(M^\eta n^5\) on the marked side (choose the other
whole block first) or \(M^\eta n^5/P\) on the unrestricted
side (there are \(M^\eta n^4/P\) raw marked anchors).
All real marks are divisor-attached once the true gaps
are known. For \(P=n^a,\ T\ge n^{5+\delta}\), \(a<\delta\)
with slack, these are intrinsic prunes at the original
\(T/P\) scale, made before the smaller row lock.

## 2. Simultaneous class fibre via a primitive radical sum

At a nonzero \(h\), use rational channels \(A_{z_i}(h)/h\)
and \(B_{z_i}(h)\). Fix any \(r\ge1\) independent binary
coefficient vectors on these \(2m\) channels. Prescribe
one rational squareclass for each of the \(r\) resulting
products, with no zero values (zeros give only a bounded
list of \(h\)). Then the number of integer \(h\)'s of the
stated height is
\[
 O_{r,m,\eta}(M^{2^{-r}+\eta}).                            \tag{1}
\]
If one tested product uses an odd number of direct
rational channels, the stronger bound is
\[
 O_{r,m,\eta}(M^{2^{-(r+1)}+\eta}).                        \tag{2}
\]

For (2), at each prime outside \(d\) that divides \(h\),
all polynomial numerators are units by their constants.
Hence the odd test reads minus an odd multiple of \(v_p(h)\).
The signed squarefree part \(\mu\) of \(h\) lies in a
subpower menu supported on \(d\) and the actual prescribed
odd class. A realized squareclass has a height-\(M^{O(m)}\)
representative from any realizing product, regardless of
its original expression. Write \(h=\mu u^2,\ u>0\).
For (1), if (2) is not available, all denominators are
squares and no substitution is needed.

For each test let \(F_j(H)\) be the product of its polynomial
numerators, degree \(D_j=3a_j+6b_j\), with \(a_j,b_j\)
the numbers of direct and alternate channels. Fix \(\mu\)
if used. With \(X=H\), or \(X=u\) in the substituted case,
the actual equations are \(Y_j^2=R_j(X)\), where \(R_j\)
is \(F_j(X)/e_j\) or \(F_j(\mu X^2)/e_j\). Each required
\(e_j\) is a signed squarefree integer after accounting
for the known class of the denominator. The \(Y_j\)'s
are integers: the reduced denominator of a rational
square factor multiplying \(e_j\) would have its square
divide \(e_j\). By §1 the \(R_j\) are independent in
\(\mathbb C(X)^\times/\mathbb C(X)^{\times2}\).

Use \(Y=\sum_j c_jY_j\) for bounded nonzero integer \(c_j\).
The product
\[
 {\cal Q}(X,Y)=\prod_{\epsilon\in\{\pm1\}^r}
       \left(Y-\sum_j \epsilon_j c_j\sqrt{R_j(X)}\right)
\]
lies in \(\mathbb Q[X,Y]\), is monic in \(Y\), and is
absolutely irreducible. Indeed the \(r\) radicals belong
to distinct character spaces for the sign group, so
their sum has trivial stabilizer over \(\mathbb C(X)\).
Its minimal polynomial has degree \(2^r\) in \(Y\), and
monicity permits Gauss's lemma. Polynomial coefficients
also follow by expanding the sign-invariant product.

Let \(D_*=\max D_j\). Choose positive \(c_j\) bounded by
\(2^r+1\) so that no signed leading sum of the radicals of
largest degree cancels at infinity. The product of these
at most \(2^r\) nonzero linear forms cannot vanish on the
entire grid by interpolation. Each factor of
\({\cal Q}(X,0)\) then has leading order \(D_*/2\) in
\(X\), or \(D_*\) in the substituted case. This can be
read in the formal Laurent series with \(X^{1/2}\).
The total plane degree is consequently at least
\(2^{r-1}D_*\), or \(2^rD_*\), respectively, and at most
a constant depending on \(m,r\). All actual \((X,Y)\)
are integers in a square of side \(O_{m,r}(M^{D_*/2})\):
\(|F_j(h)|\ll_m M^{D_j}\), including for the substituted
argument, and \(|e_j|\ge1\). One choice of signs per \(h\)
injects into the plane points by the first coordinate.
The uniform integer point bound of
[Bombieri–Pila](https://doi.org/10.1215/s0012-7094-89-05915-2)
for an absolutely irreducible degree \(D\) curve in a
square of side \(B\) is \(O_{D,\eta}(B^{1/D+\eta})\);
clear the constant denominators of \({\cal Q}\).
With these degrees and box, absorbing the fixed-degree
loss and the subpower \(\mu\)-menu in \(\eta\), it gives
(1) and (2).

## 3. Locked-scale use with one forward actual root

Fix one whole true anchor block at exact \(d\) in the
[direct \(q\)-row lock](locked-q-row-octagons-or-large-q-hexagons.md).
Its four real signed roots furnish eight reverse channels
in the unknown partner horizontal \(h_2\). The known
anchor horizontal \(h_1\), and one true partner root
\(z\), furnish a forward test \([A(h_1,z)]\), \([B(h_1,z)]\)
or \([A(h_1,z)B(h_1,z)]\). At regular \(h_1\) each fixed
class allows only \(M^\eta\) values of \(z\) by the
[forward exact norm estimate](endpoint-conjugate-norm-and-odd-classes.md).

Take \(r\) independent specified reverse tests and the
one forward test. Suppose all \(r+1\) fresh odd parts
are at most \(n^\tau\) outside a known polynomial-height
mask from the anchor. Then each class has
\(M^\eta n^\tau\) possibilities. Choosing \(h_2,z\) by
(1)/(2) and the forward estimate, then completing the
remaining three actual roots by the nonzero three-pair-sum
product at exact \(d,h_2,z\), gives total
\[
 M^{\theta+\eta}\frac{n^{4+(r+1)\tau}}P,\quad
 \theta=2^{-r}\ \text{or }\ 2^{-(r+1)}\text{ with an odd test}.    \tag{3}
\]
A reverse zero gives a bounded menu of \(h_2\)'s; a
forward zero a bounded menu of \(z\)'s at regular \(h_1\).
If one reverse test is zero and a forward class is supplied,
one directly enumerates that \(h_2\), without treating zero
as a squareclass or continuing to require rank \(r\).
All raw anchors cost \(M^\eta n^4/P\), including marks.
Against \(T/(P^2Q^2)\) up to logarithms, \(Q=n^b\) and
\(n\ge M^\sigma\), the condition for (3) to save is
\((r+1)\tau+\theta/\sigma+a+2b<1+\delta\) with slack.
Without a forward root one cannot omit the free partner
root, even in a known bottom row. Even \(r=8\) leaves
a positive \(\theta\) at the smaller lock, and no part
of the argument forces all the low-class conditions.

A **no determinant loss** conditional version uses the
actual linear shift \(L=z_i+z_j\ne0\), visible from
\((A_{z_i}-A_{z_j})/(3h(z_i-z_j))=L-h\).
For the known two signed bottom roles take \(L=v_1-y_1\);
the actual lock has \(q\mid h_2-L\). If one odd reverse
test and \([h_2-L]\) each have small fresh odd part, the
odd pole supplies a small menu of classes of \(h_2\).
At fixed classes use the independent nonzero binary norm
\(\mu u^2-\nu v^2=L\), giving \(M^\eta\) actual \(h_2\)'s;
handle \(h_2=L\) exactly. With one small forward class
this gives \(M^\eta n^{4+3\tau}/P\), without a positive
\(\theta\) and at arbitrarily small excess with inverse
margin. The congruence \(q\mid h_2-L\) alone does not
force a small fresh part.

## 4. Many real receivers at one original high level

At one high exact \((p,d)\) with actual \(K,R\ge n^{1+\rho}\)
from the [many true anchors lemma](many-inner-level-anchors-and-two-actual-outer-roots.md),
select any fixed number \(m\) of actual signed outer roots
from the same specified role and different outer records,
with all §1 conditions. Each previously selected root
excludes only boundedly many new scores; each fixed role
value costs \(M^\eta n\) records, so the high \(R\) allows
these choices. The full anchor list and its mask are fixed
before varying the inner \(h\). The true \(K\)-weight of
any one \(h\) is \(M^\eta n\), including actual marks.

For example the realized \(2m\) reverse classes generically
have rank at least \(2m-r+1\) modulo classes supported on
any supplied polynomial-height mask. Otherwise \(r\)
independent tests all lie in the known support. Enumerate
the finite matrices and the subpower class menu; the
relative bad mass is \(M^{2^{-r}+\eta}n^{-\rho}\).
For fixed \(2^{-r}<\sigma\rho\) this tends to zero by a
power. One can also enumerate small outside parts at
cost \(n^{r\tau}\) with slack. This is finite-rank
entropy of actual cross labels; no equidistribution
modulo the marks or growing-rank determinant estimate
is claimed. A necessary low-rank condition in a
candidate proof, or a useful consequence of the forced
high rank at the generic acquired scale, remains open.
