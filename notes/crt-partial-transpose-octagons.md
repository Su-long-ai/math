# Two noncommuting CRT octagon matchings via partial transpose

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp M^{1/2}\). Suppose
\(\int|F_A|^8\ge n^{6-\delta}\), \(F_A(\theta)=\sum_A e(\theta x^3)\).
Fix positive exponents \(a,b,c\) with
\[
a>b+c,\qquad a+b<1,\qquad a+c<1,
\]
and choose distinct, independently ranged primes \(p\asymp n^a,q\asymp n^b,
r\asymp n^c\); write \(R=pqr\). For \(\delta>0\) sufficiently small in
terms of these inequalities, almost every triple yields
\[
\gg n^{6-14\delta}/R^3
\tag{1}
\]
ordered exact scalar cubic collisions of eight distinct actual roots
\((x_i,y_i)_{i\in\mathbb Z/4}\). Their residue pairs satisfy
\[
x_i:(a_i,b_i,c_{i+1}),\qquad y_i:(a_i,b_{i+1},c_i)
\quad\text{modulo }(p,q,r),
\tag{2}
\]
where the \(a_i\) are pairwise distinct, and \(b_i\ne b_{i+1}\),
\(c_i\ne c_{i+1}\) cyclically. Opposite repeats of \(b_i\) or \(c_i\)
are not excluded. The three marked partner permutations are the identity,
a four-cycle and its inverse, so the two pairings involving \(p\) are
octagons on slots and the pairing of \(q\) and \(r\) is two squares.
The exponent \(a\) may be arbitrarily close to 1, and \(a+b+c\) may
exceed 1. The argument does not retain multiedges as if they were one
actual root; every surviving label is chosen from its actual triple cell.

## Weighted partial transpose

With \(A'\subset A\), let \(U(a,b,c)=\sum_{x\in A'\text{ in that cell}}
e(\theta x^3)\), and flatten this tensor as a matrix with rows \(a\)
and columns \((b,c)\). Its Gram matrix is \(G\).
Partially transpose the \(b\) labels:
\[
H_{(b,c),(b',c')}=G_{(b',c),(b,c')}
 =\sum_a\overline{U(a,b',c)}U(a,b,c').
\]
This is Hermitian. The normalized constant vector \(u\) on the \(qr\)
columns satisfies
\[
\langle u,Hu\rangle=(qr)^{-1}\sum_a\left|\sum_{b,c}U(a,b,c)\right|^2
\ge |F_{A'}|^2/R.
\tag{3}
\]
Let \(H'\) equal \(H\) with entries set to zero whenever \(b=b'\) or
\(c=c'\). Write \(D_p,D_{pq},D_{pr}\) for actual root degree caps in
classes modulo the three indicated moduli. Removing the block pinch
for \(b=b'\) subtracts at most \(nD_{pq}/(qr)\) in (3) since those
entries sum to \(\sum_{a,b}|\sum_c U(a,b,c)|^2\). The other pinch
subtracts at most \(nD_{pr}/(qr)\), and their double-counted diagonal
is nonnegative and goes back in. Thus
\[
\langle u,H'u\rangle\ge |F_{A'}|^2/R - n(D_{pq}+D_{pr})/(qr).
\tag{4}
\]
It is enough that (4) be large on the saturated high set; pointwise
\(\operatorname{tr}(H'^4)\ge0\) everywhere.

The trace expansion before integrating is exactly the sum of (2), signed
weight \(\prod_i e(\theta(x_i^3-y_i^3))\), allowing repeats of \(a_i\).
Every term is periodic under \(1/R\) shifts due to the three partner
matchings modulo the three primes. The coefficient expansion of
\(\operatorname{tr}(H'^2)\) has a nonzero true difference of two
cubes on each of its two transitions because the two endpoint labels
in each of \(q,r\) differ. Choose the first such pair (at most
\(nD_p\) choices, in a common \(p\) class), and recover the second by
a prescribed nonzero cube difference. Thus
\[
\int\operatorname{tr}(H'^2)\ll_\eta M^\eta nD_p.
\tag{5}
\]

## Removing every repeated p label

For a fixed first-axis label \(a\), let \(M_a=(U(a,b,c))_{b,c}\).
The single summand \(H_a\) of \(H\) acts on an array \(Y\) by
\(Y\mapsto M_a Y^\top\overline{M_a}\), up to the displayed reshaping.
Since the array uses its Frobenius norm, \(\|H_a\|_{\rm op}\le
\|M_a\|_{\rm op}^2\le D_{pq}D_{pr}\) by the absolute Schur test.
The two coordinate pinches and diagonal pinch are operator norm
contractions, so \(\|H'_a\|_{\rm op}\le4D_{pq}D_{pr}\).

For an imposed adjacent repeated \(p\) label in the four-step trace,
the contribution is \(\sum_a\operatorname{tr}((H'_a)^2 H'^2)\).
For an opposite imposed repeat it is
\(\sum_a\operatorname{tr}(H'_a H' H'_a H')\), which is at most
the adjacent expression by Frobenius Cauchy:
for Hermitian \(X,Y\),
\(|\operatorname{tr}(XYXY)|\le\|XY\|_F\|YX\|_F
=\operatorname{tr}(X^2Y^2)\).
Both integrated quantities count exact tuples with nonnegative
coefficient. Removing their union costs at most six times the bound
from (5):
\[
O_\eta(M^\eta p(D_{pq}D_{pr})^2 n D_p).
\tag{6}
\]
After this removal any repeated actual root would have to occur on the
same \(p\) pair, but its two \(q\) and two \(r\) residues differ.
Hence all eight roots are distinct, with no global \(n^5\) repeat loss.

## Applying the same fixed-A high phase set

Average actual ordinary difference aliases over the \(p,pq,pr\) label
choices. Each nonzero difference has only \(O(1)\) such labels in the
fixed exponent ranges. For most triples, trim heavy classes, retaining
\(A'\) after deleting \(O(n^{1-3\delta})\) roots and obtaining
\[
D_p=n^{1-a+4\delta},\quad D_{pq}=n^{1-a-b+4\delta},\quad
D_{pr}=n^{1-a-c+4\delta}.
\]
For example the mean number of nonidentical \(pq\) aliases is
\(O(n^2\log^2n/(pq))\), so outside fraction
\(O(n^{-\delta}\log^2n)\) the cap removes at most that alias count with
\(n^\delta\) in place of \(\log^2n\), divided by cap minus one.
Do not trim on individual \(pqr\) classes.

As usual \(\mathcal E=\{|F_A|\ge n^{1-\delta}\}\) has measure
\(\gg n^{-2-\delta}\), and \(F_{A'}\) stays above half that threshold there.
Modular fourth averaging over \(R\) (and the exact fourth divisor
bound) shows that the saturation \(\mathcal E+\mathbb Z/R\) has measure
\(\gg R n^{-2-6\delta}\) for most triples: each orbit has at most
\(O(n^{5\delta})\) high points since its fourth-power sum is at most
\(R E_{4,R}(A)\ll n^{4+\delta}\). The condition \(a+b+c<2\) needed here
follows from the hypotheses. The two losses in (4) are smaller than its
positive term by \(n^{-b+6\delta}\) and \(n^{-c+6\delta}\), respectively.
The trace is gauge-periodic, so integrating (4) to the fourth power on
the original high set and its deck translates yields (1) before repeated
\(p\)-label removal. The error (6) is
\(O_\eta(M^\eta n^{6-4a-2b-2c+20\delta})\), which is lower order by
\(a-b-c-34\delta-2\eta>0\). This proves the theorem.

A given ordered actual tuple admits only \(O(1)\) labels, each recovered as
a prime divisor of a fixed nonzero paired root difference. Thus there
are \(\gg n^{6-2(a+b+c)-14\delta}/(\log n)^3\) ordered true tuples after
forgetting labels. The method controls no strict inequality between
opposite \(q\) or \(r\) labels and does not prove a generic scalar-energy
upper. A direct per-triple upper (when a small CRT-cell cap is available)
is \(O_\eta(M^\eta R^4 B^6/p)\): leave a whole \(p\)-pair unexposed so
its prime residue label is hidden, and complete its binary difference.
