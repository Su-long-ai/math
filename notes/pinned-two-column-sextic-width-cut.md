# A determinant-width cut for genuine common rows of two pinned columns

This is a conditional **actual** high-codegree cut for the pure cube
[pinned length graph](pinned-length-codegree-dichotomy-and-split-c4.md).
It uses two coupled norm equations rather than a completed square sieve
on one norm value. It does not assert a short menu of real starts, or
bound the whole generic high-codegree sector.

## 1. Two actual starts give an absolutely irreducible sextic

Fix the original index \(I=(p,q,z_A,z_B,i)\), set
\(D=z_B^3-z_A^3\) and \(C=D/q^2\), and fix two distinct genuine
nonzero signed normalized \(B\) lengths \(b_1,b_2\).
A common \(A\) row has normalized length \(a\ne0\).
In its two true edges, write \(v_j\) for the actual lower-sign
\(A\) endpoint (so the other is \(v_j+q^2 a\), even for negative
\(a\)), and write \(T_j\) for the sum of the two actual \(B\)
endpoints. Write
\[
  K_j=4C+q^4b_j^3,\qquad
  P_j(a)=4q^4a^3+12q^2 v_j a^2+12v_j^2a-K_j .
\]
The exact two norm equations give \(T_j^2=P_j(a)/(3b_j)\).
Indeed, after substituting \(S_A=2v_j+q^2a\) in
\(3a S_A^2-3b_jT_j^2=K_j-q^4a^3\), the claimed identity follows.

Pin **both actual** \(v_1,v_2\). Each \(P_j\) is separable
over characteristic zero. Its only derivative root is
\(-v_j/q^2\), at which
\[
   q^2P_j(-v_j/q^2)=-4v_j^3-q^2K_j\ne0
\]
by the genuine unit derivative condition \(q\nmid v_j\) and \(q>3\).
Also \(P_1,P_2\) have the same leading coefficient but are
distinct: if \(v_1\ne v_2\) use the quadratic coefficient;
if \(v_1=v_2\) use
\(K_1-K_2=q^4(b_1^3-b_2^3)\ne0\).
Thus their squareclasses in \(\mathbf C(a)^*/\mathbf C(a)^{*2}\)
are distinct and nontrivial. (Two separable polynomials have
the same class only if their root sets coincide.) This does not
require their root sets to be disjoint, or any sign of \(C,a,b_j\).

Set \(A_1=P_1/(3b_1), A_2=P_2/(3b_2)\) and \(Y=T_1+T_2\).
The two independent square classes give a biquadratic extension
of \(\mathbf C(a)\). The four conjugates
\(\pm\sqrt{A_1}\pm\sqrt{A_2}\) of \(Y\) are distinct: equality
would make one radical zero or make the two radicals equal
up to sign. Consequently
\[
  F(a,Y)=(Y^2-A_1-A_2)^2-4A_1A_2
        =Y^4-2(A_1+A_2)Y^2+(A_1-A_2)^2
\]
is irreducible over \(\mathbf C(a)\), and monicity in \(Y\)
implies absolute irreducibility in the affine plane.
The pure \(a^6\) coefficient is
\((4q^4/3)^2(1/b_1-1/b_2)^2\ne0\);
the \(Y^4\) coefficient is \(1\).
The mixed term has total degree at most five.
The map from actual rows to points \((a,Y)\) has bounded fibres
(in the simple selected graph at most one row for the two
fixed column clones and the given underlying \(a\); in the
positive real chart the \(T_j\) are also the unique positive
square roots). No modular choice for a real start is used.

## 2. Anisotropic integer point count, and a true quadratic shear

Here and below widths are enlarged by an absolute factor and
made at least \(2\). The fixed index supplies a single \(a\)
class modulo \(p\), and a single \(T_j\) class modulo \(p\)
for each column. Consequently both \(a=a_0+px\) and
\(Y=Y_0+py\) have integral normalized axes \(x,y\).
Use arbitrary integer translations to put the chosen
intervals for \(x,y\) inside a box of side widths \(B_1,B_2\).
By the above degree comparison, affine changes of each
axis preserve the occurrence of the monomials \(x^6,y^4\).
After clearing denominators the polynomial has integer
coefficients and is still absolutely irreducible.

Use the affine rectangular point bound (Heath-Brown's estimate
quoted as (3) of [Browning–Heath-Brown, *Plane curves in boxes
and equal sums of two powers*](https://ora.ox.ac.uk/objects/uuid%3Af286905d-a2cd-439f-92d8-edad0cc40148)):
if \(\mathfrak T\) is the maximum of \(B_1^eB_2^f\) over nonzero
monomials \(x^ey^f\), the count is
\[
 \ll_{d,\eta} \max(B_1,B_2)^\eta
       \exp\!\left(\frac{\log B_1\log B_2}{\log\mathfrak T}\right).
\]
One applies the primary bound to primitive
\((1,x,y)\) on the homogenization. In this application
\(\mathfrak T\ge\max(B_1^6,B_2^4)\); the mixed monomials
can only improve the estimate. Thus on a box, the true rows
per supplied pair of starts are
\[
              O_{\eta}\big(M^\eta\min(B_1^{1/4},B_2^{1/6})\big).
                                                        \tag{1}
\]
All actual widths are of polynomial height. Uniformity of
the rectangular bound eliminates any need to sum the
polynomial coefficients. Over full original height one may
take \(B_1\ll 1+M/(p q^2)\), \(B_2\ll 1+M/p\).
If there is an actual width bound \(W\) on the unnormalized
sum \(Y\) in a box, use \(B_2\ll1+W/p\), not \(W\).

There is a useful stronger local statement when the two actual
\(B\)-chords are both long, \(|q^2b_j|\gg M\), and we are on
the positive common-sign branch. Suppose \(x\) is in an interval
of width \(L\ge2\), with the same two real starts.
Restrict to the convex hull of the actual \(x\)'s there if
there are at least two. On this interval the positive square
root \(T_j(a)\) between the extremal true points exists,
is \(\asymp M\), and is smooth. In fact \(P_j'(a)\ge0\)
so \(T_j^2\) is monotone (with the sign of \(b_j\)); both
extremal values are between positive constants times \(M^2\).
Differentiating the exact polynomial, using
\(|a|\ll M/q^2\), \(|v_j|\ll M\), \(|b_j|\asymp M/q^2\),
gives
\[
  |T_j^{(r)}(a)|\ll_r q^{2r}/M^{r-1}\qquad (r=1,2,3).
\]
In the normalized \(x,y\) axes this gives
\(\left|y'''(x)\right|\ll p^2 q^6/M^2\).
Shifting the \(x\) origin to an integer actual extremum,
one-term Dirichlet approximation supplies
\(1\le d\le \lceil L\rceil\), \(m_2\in\mathbb Z\) with
\(\left|d\,y''(0)/2-m_2\right|\ll 1/L\).
Round \(d\,y'(0)\) and \(d\,y(0)\) to integers \(m_1,m_0\).
Then
\[
  z=d y-m_2 x^2-m_1x-m_0
\]
is integral and its actual range is
\(O(L+(p^2q^6/M^2)L^4)\).
Therefore if \((p^2 q^6/M^2)L^3\ll1\), both axes \(x,z\)
have width \(O(L)\).

The change is a polynomial automorphism over \(\mathbf Q\),
so irreducibility is preserved after clearing denominators.
If \(m_2\ne0\), the new polynomial has a pure \(x^8\)
monomial contributed only by the old \(y^4\). To check there
is no cancellation, before the shear one can equivalently
substitute the affine formula for the original \(Y\) and the
new quadratic into \(F\). Its mixed term has \(x\)-degree
at most \(3+2\cdot 2=7\) on the pure axis; its constant term
has degree six. If \(m_2=0\), the pure \(x^6\) term comes
only from the old constant term, since those bounds become
\(3+2=5\) and \(4\).
The same rectangular argument therefore improves the
per-start local upper to \(O_\eta(M^\eta L^{1/6})\)
uniformly, or \(O_\eta(M^\eta L^{1/8})\) when the chosen
\(m_2\) is nonzero. There is no assertion that \(m_2\)
must be nonzero. At \(M\asymp n^2,\ p\asymp n^\alpha,\
q\asymp n^{1/2+\beta}\), this local result applies under
\(L\ll n^{(1-2\alpha-6\beta)/3}\).
These approximating coefficients are chosen per fixed
supplied box for an upper bound, not fixed auxiliary
marks on the source edges.

## 3. Actual weighted high-codegree consequence and its limit

As in the [codegree bin](pinned-length-codegree-dichotomy-and-split-c4.md),
at fixed true index and in a balanced clone graph, take a bin
of red–blue pairs of \(B\)-clones with actual common-row
counts in \([L_I,2L_I)\), carrying
\(\gg E_I d_I/\log M\) actual two-step paths.
For each such pair allow an arbitrary union of boxes for
a marked subset of its paths, each box specifying its two
actual \(A\) starts and the two normalized width intervals.
The supplied menu may depend on the pair and the original
index, but each listed item must specify both starts and
its widths, not just the values of the slopes of the norms.
Write
\[
 U_I=\sup_{\text{pairs in this bin}}
             \sum_{\text{supplied boxes}}\min(B_1^{1/4},B_2^{1/6}).
\]
By (1), the fraction of actual bin paths captured by these
marked boxes is at most \(O_\eta(M^\eta U_I/L_I)\), since
for each pair the untrimmed bin already has at least \(L_I\)
rows. Overlap of submitted boxes only enlarges the upper.
The same fraction bound (up to absolute constants) applies
to two-row cycles in the bin touching the marked subset:
each marked path has \(O(L_I)\) second paths, while each
pair has \(\gg L_I^2\) good cycles after the existing
score-conflict deletions. This comparison is made **inside
each actual index and bin**. Summing the weighted original
counts introduces no extra full prime-band or root factors.

In particular, for \(L_I\ge n^\tau\) and at most \(n^\jmath\)
boxes per pair with \(B_1\ll n^\lambda, B_2\ll n^\mu\), this
marked sector is negligible when
\(\jmath+\min(\lambda/4,\mu/6)<\tau\) with fixed margin.
In the long local subbranch one can replace the minimum by
the \(L^{1/6}\) box bound (or \(L^{1/8}\) where certified).
On the full range, \(B_1\asymp 1+M/(p q^2)\), so just
a subpower start menu only gives a threshold near
\(\tau>(1-\alpha-2\beta)/4\), not every positive \(\tau\).
Conversely, any non-negligible covered proportion in a
high bin forces a start/box menu budget
\(U_I\gg M^{-\eta}L_I\) at indices carrying that proportion.
Neither the start menu nor strong localization in \(x\)
has been established from high codegree alone.

See the
[exact two-column regression](../experiments/pinned_two_column_sextic_width_checks.py).

## 4. The entire reducible-column sector is removable at the source scale

There is a stronger unconditional preprocessing fact. For one
genuine \(B\) length \(b\), pin either actual \(A\) endpoint:
for the lower-sign endpoint use \(v=v_A, u=u_A\), and for the
upper-sign endpoint use \(v=-u_A, u=-v_A\). In both cases
\(u-v=q^2a\), \(u^3-v^3\) is the exact \(A\)-score, and
\(q\nmid v\). The cubic in \(a\) is reducible over \(\mathbf Q\)
if and only if it has a rational root, equivalently there is
a rational \(r\) such that
\[
                   r^3=v^3+q^2 K_b/4 .                     \tag{2}
\]
In reduced form the denominator of \(r\) cubed divides \(4\),
so \(r\) is an integer. Also \(r\ne0\) because
\(q\nmid4v^3+q^2K_b\); \(K_b\ne0\) by \(v_q(C)\in\{0,1\}\).
At a fixed actual \(z\)-pair, genuine \(q\), and normalized
\(b\), (2) pins \((r,v)\) in divisor-many ways by the
nonzero binary cube difference. The values have polynomial
height, also if \(r\) or the chosen signed \(v\) is negative.

Now the original norm gives the exact equality
\[
 3bq^2 T^2=4(u^3-r^3)
          =4(u-r)(u^2+ur+r^2).                              \tag{3}
\]
The true \(B\) centre \(T\) is nonzero on the common nonzero-sign
piece, so \(u-r\ne0\). The positive quadratic factor in (3)
has gcd with \(u-r\) dividing \(3r^2\), by reduction modulo
\(u-r\). Consequently its squarefree part \(e\) is supported
on primes dividing \(6bqr\). There are only \(M^\eta\) possible
\(e\)'s. Writing it as \(e t^2\) gives the nonzero exact norm
\[
                  (2u+r)^2-4e t^2=-3r^2.
\]
The uniform polynomial-height nonzero binary norm bound,
including the split case, leaves \(M^\eta\) possibilities for
\(u\). Then (3) fixes \(T\) up to sign and the actual \(B\)
length reconstructs the two roots. Thus the entire reducible
branch is divisor-thin after the \(z\)-pair, genuine \(q\) and \(b\).

There are \(O(n^2)\) actual ordered \(z\)-pairs with their \(q\)
because their nonzero gap supplies the band square divisor.
There are \(O(1+M/Q^2)\) selected normalized \(b\)'s at each pair.
The original \(p\) attaches by its true exposed ordinary gap,
not by a full band cost. Applying the same argument with roles
reversed and \(C\) negated removes either endpoint on either
column at a total cost
\[
                   O_\eta(M^\eta n^2(1+M/Q^2)).
\]
This is below the original forced labelled six-root lower
\(\mathcal H\gg M^{-\eta}n^{3+\delta-\alpha-2\beta}\)
at critical height with fixed margin \(\delta>\alpha\);
the upper is \(M^\eta n^{3-2\beta}\) in the modulus range
at issue. Do this deletion before choosing the simple graph
and taking codegree bins. Reducibility here is over \(\mathbf Q\),
not algebraic reducibility over \(\mathbf C\).

## 5. Very high codegree amplifies the number of real columns

We keep only the surviving source tuples of §4. Fix a graph
index and an original true dyadic \(B\)-pair codegree bin
\(L_I\) as before, with degree \(d_I\), \(E_I\) true edges,
\(O(E_I/d_I)\) clones on either side, and maximum degree
\(O(d_I)\). Suppress \(I\) temporarily. Assume \(L\) has
a fixed positive power of \(n\). For a fixed integer
\(r\ge2\), set
\[
                        \mathcal K=d^{\,2-r} L^{\,r-1}.
\]
The further conclusion below needs \(\mathcal K\) itself
to have a fixed positive power. In particular large
\(r\) is justified only in a very high \(L/d\) regime.

Let \(c(x,x')\) be the true common-\(B\)-clone count for two
\(A\) clones. Counting \(C_4\) walks by either pair gives
\(\sum c^2\gg E d L/\log M\) from the chosen \(B\) bin.
Remove \(x=x'\), costing \(O(E d)\). For \(x\ne x'\)
delete from \(c(x,x')\) any column at which the two actual
scores coincide. The sum of all such unwanted contacts is
\(O_\eta(E M^\eta)\): a chosen edge and its score permit
only divisor-many other true edges with that score.
This costs \(O_\eta(E d M^\eta)\) on the second moment,
as each \(c\ll d\). The two losses are small against the
positive-power \(L\) lower. The sum of the remaining
\(c\)'s is \(O(E d)\). Interpolation gives
\[
                  \sum c^r\gg M^{-\eta} E d L^{r-1}.
\]
The subsum over \(c\) below a sufficiently small fixed power
of \(n\) is negligible, using \(\sum c\ll Ed\).
For every remaining pair \(x,x'\), greedy selection of \(r\)
distinct common columns keeps \(\gg_r c^r\) ordered choices
with all \(2r\) exact edge scores distinct. At every step
a used score forbids only divisor-many columns at the two
fixed clones; intra-column equality was already deleted.

For each anchored ordered \((x;b_1,\ldots,b_r)\), let \(m\)
be the number of other common \(A\) clones on which those
\(2r\) scores are distinct. The preceding proof gives
\(\sum m\gg M^{-\eta} E d L^{r-1}\).
The number of anchored choices is \(O_r(E d^{r-1})\).
After discarding anchors with \(m\) smaller than
\(M^{-\xi}\mathcal K\) for a suitably small fixed \(\xi>0\)
the same lower holds (with the preceding divisor/logarithm
loss smaller than \(M^\xi\)).
For any fixed \(s\ge2\), greedily choose \(s-1\) other rows
at each anchor. A previously used score excludes only
\(O_\eta(M^\eta)\) possible new rows, since the actual
columns are now fixed and every specified score has
divisor-many edges in the whole graph. Hölder therefore
gives at least
\[
       \gg_{r,s} M^{-\eta} E d^{r-1}\mathcal K^{s-1}          \tag{4}
\]
ordered genuine \(K_{s,r}\)'s with distinct edge scores.
All underlying lengths on each side are distinct:
at a fixed neighbor clone two edges to clones of the
same underlying opposite length are impossible in the
original simple selected graph. Clone assignments are
determined by the true selected edges, so (4) also counts
the underlying genuine labelled configurations, up to
fixed orientation multiplicities. The bound is **per
actual \(I\)** and can be summed over the retained indices;
no independent \(p,q,z\) enumeration is inserted.
With \(L=d^{1-\rho}\), the condition is
\(\mathcal K=d^{1-(r-1)\rho}\), not automatically \(d\).

### Determinant cap in the common rows

For a supplied start at each of \(r\) distinct true columns,
the \(P_j\)'s in §1 are distinct irreducible monic-normalized
cubics over \(\mathbf Q\) by §4. Thus they are pairwise
coprime over \(\mathbf C\), as a common algebraic root would
have the same minimal cubic. They are separable, so give
\(r\) independent squareclasses in \(\mathbf C(a)^*/\mathbf
C(a)^{*2}\), for either sign of each true length or of \(C\).
Select nonzero bounded integer \(\lambda_j\), depending
only in size on \(r\), such that every signed sum
\[
           \sum_{j=1}^r \epsilon_j \lambda_j
                  \sqrt{4q^4/(3b_j)}
\]
is nonzero. Such a choice exists on an integer grid of
side greater than \(2^r\), by the nonzero product of the
finitely many linear forms. Then \(Y=\sum_j\lambda_j T_j\)
is primitive in the multiquadratic extension: all \(2^r\)
conjugates are distinct by the linear independence of the
radicals, since they have distinct sign characters.
Its monic elimination polynomial has degree \(2^r\) in
\(Y\). The constant term is the product of the conjugate
sums up to sign, and the highest \(a\)-term has degree
\(3\cdot2^{r-1}\) with nonzero coefficient, by the signed-sum
choice and the leading \(a^{3/2}\) of each radical.
More explicitly the coefficient of \(Y^f\) has
\(a\)-degree at most \(3(2^r-f)/2\): expand the symmetric
product; each surviving radical has even exponent and
each square is cubic. Thus neither pure highest term is
lost to translations or affine normalization of the axes.
The polynomial is absolutely irreducible by primitivity
and monicity. The rectangular estimate now gives
\[
 O_{\eta,r}\!\left(M^\eta
          \min\!\left(B_1^{1/2^r},B_2^{1/(3\cdot2^{r-1})}\right)\right)
                                                               \tag{5}
\]
true common rows per supplied ordered tuple of real starts
and box. Each fixed underlying \(a\) gives at most one
chosen row for these column clones. For a weighted start
menu depending on the anchored columns, summing (5) across
its boxes counts the marked contribution to \(\sum m\);
divide by the actual lower \(M^{-\eta}E d L^{r-1}\), not
by an unweighted count of all possible marks.

There is a consequence that does not assume a supplied
short menu. At a fixed ordered column tuple, if a new row
meets a fixed finite set of previously exposed actual
\(A\) roots in at least \(t\) of its columns, expose those
\(t\) slots and one coincident endpoint value and role at
each (bounded choices for fixed \(r,s\)). This gives \(t\)
true signed starts of the kind covered by §4 and (5),
ignoring the other columns. Hence at most
\(O_{\eta,r,s}(M^\eta V_*^{1/2^t})\) possible new rows,
where \(V_*=1+M/(P Q^2)\). The case \(t=1\) is the same
argument on \(Y^2-P_j/(3b_j)=0\).
In any column, a collision with a previously exposed
actual \(B\) root costs only \(M^\eta\) rows: that root
and the fixed actual length give at most two real
complete chords, whose exact scores determine the other
score in each genuine edge. These costs are negligible
in every retained \(m\)-fibre provided
\(\mathcal K\ge n^\kappa V_*^{1/2^t}\) with some fixed
\(\kappa>0\) (choose \(\xi,\eta\) smaller). The weighted
lower (4) thus survives while each new row shares old
actual \(A\) roots in at most \(t-1\) columns, and shares
no old actual \(B\) root. This is a finite genuine root
diversity conclusion, not an upper for unrestricted
moving starts.
