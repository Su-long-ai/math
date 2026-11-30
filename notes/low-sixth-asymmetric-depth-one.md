# Asymmetric crossed primes of depth one in the low-sixth regime

This is a conditional refinement of the
[both-open inverse](forced-both-open-supercritical-crossed-product.md),
not a generic upper for the scalar eighth moment. At the critical
height \(M\asymp n^2\), suppose that \(0<\delta<1/4\),
\[
 T=\int |F_A|^8\ge n^{5+\delta},\qquad
 T_6=\int |F_A|^6\le n^{3+\delta+\delta/16}.
 \tag{1}
\]
Then the mixed inverse with small own prime \(p\asymp P=n^a\)
can force an actual crossed mark at
\(q\asymp Q=n^{1-\delta/8}\) of **depth exactly one**, with
the other crossed prime \(s\asymp S=n^{\delta/6}\). Both
crossed axes remain open, the usual exact score and public
exclusions persist, and the mixed lower is
\(\gg T/(P(\log n)^{O(1)})\). No hypothesis on ordinary
additive energy is needed for these particular exponents.
The sixth moment in (1) is the full exact, not a truncated
high-phase or modular sixth moment. We do not deduce (1)
from the generic record assumptions.

## 1. The exact diagonal test in the asymmetric inverse

In the orientation \((x,y';y,x')\), the two own \(p\)-gaps
are \(x-y\) and \(y'-x'\); the crossed \(q\)-, \(s\)-gaps
are \(x-x'\), \(y'-y\), respectively. The only uses of the
separate restrictions \(Q,S<n^{1/2+\delta/2}\) in the base
[both-open argument](independent-cross-prime-four-contact-inverse.md#2-zero-level-and-repeated-roots)
are the two repeated-crossed-root errors. In fact their
exact sufficient conditions, with fixed power margins, are
\[
                    n Q T_6=o(T),\qquad n S T_6=o(T).
 \tag{2}
\]
For example if \(x=x'\) and \(d\ne0\), then \(d=f(y')-f(y)\)
and the true nonzero bottom gap determines its \(p,s\)-labels
up to bounded multiplicity. The repeated \(x\) lies in a
known \(p\)-row (at most \(B_p\ll M^\eta n/P\) choices),
and \(q\) is arbitrary. The outer profile therefore bounds
the total by \(M^\eta B_p Q\sum_{y,y'}R_4(f(y')-f(y))\ll
M^{2\eta}nQT_6/P\). The reverse repetition uses \(S\)
instead. This estimate uses actual exact cubic scores.
The zero, other repetition, and public-predicate bounds
remain the same, as does the positivity of the splitting.

Write \(Q=n^b,S=n^c\). Here \(b=1-\delta/8,c=\delta/6\),
so \(b+c=1+\delta/24\), \(a+b<1\) and \(a+c<1\) for
sufficiently small \(a>0\), and \(a+b+c<1+\delta\).
The product \(qs>n\) makes retained root-score cells
injective in the usual positive deletion; this is why
\(q,s\nmid d\) for every retained true block. The repeat
ratio \(nQT_6/T\) in (2) is at most \(n^{-\delta/16}\)
from (1), and the ratio involving \(S\) is even smaller.
The regular-light and record exclusions still apply when
\(a\) and the record divisor threshold are chosen small
enough against the displayed strict margins.

## 2. A square-gap incidence bound at large pitches

Let \(A\subset[1,M]\) have \(n\) distinct integers and define
\[
 W_2(Q)=\sum_{q\asymp Q}\#\{(x,x')\in A^2:x\ne x',\ q^2\mid x-x'\},
\]
where one may take all the primes in the indicated range.
For \(Q\le\sqrt M\), uniformly in every such set,
\[
                  W_2(Q)\ll_\eta M^\eta n^{3/2}(M/Q^2).
 \tag{3}
\]
If the band begins above \(\sqrt M\) there are no such pairs.
To prove (3), first order a pair as \(x>x'\), and write
its actual gap as \(kq^2\) with a positive integer
\(k\ll M/Q^2\). For one fixed \(k\), make a bipartite graph
on two copies of \(A\), with edges \(y\to x\) when
\(x-y=kq^2\) for a band prime \(q\). There is at most one
label for this fixed \(k\) and ordered pair. Distinct
lower vertices \(y,y'\) have only divisor-many common upper
neighbors \(x\): their corresponding positive primes satisfy
\(k(q-r)(q+r)=y'-y\ne0\), and the two signed factors determine
\(q,r\) and then \(x\). Hence, writing \(d_x\) for the
in-degree, \(\sum_x d_x(d_x-1)\ll M^\eta n^2\).
Cauchy gives \(\sum_xd_x\ll M^\eta n^{3/2}\). Sum over
\(k\) and double for the two orientations. The graph
bound does not assume random root gaps, estimates over
primes, or a bound for ordinary additive energy.

## 3. Subtracting the actual high-depth mixed coefficient

Let \(K_p^{(2)}(d)\) count only exact four-distinct inner
blocks whose true top gap is divisible by \(q^2\), summed
over \(q,s\). Fix \(p,d\ne0\) and choose the tagged top
pair in at most \(W_2(Q)\) ways. Its score determines
the bottom score exactly. That score is nonzero for a
four-distinct lift; binary score factorization finds all
lifts with divisor multiplicity, and the same is true of
its nonzero bottom-gap labels \(s\). Hence
\(\sup_{p,d}K_p^{(2)}(d)\ll M^\eta W_2(Q)\). For the raw
sum, choose the tagged top pair and \(p,s\). A bottom root
must lie in a known \(p\)-row and its mate in a given
\(ps\)-cell, costing \(B_p B_{ps}\). Summing gives
\(\sum_{p,d}K_p^{(2)}(d)\ll M^\eta n^2W_2(Q)/P\).
Each nonzero \(d\) has only boundedly many actual \(p\)-labels,
so the outer square sum is \(O(T)\). The high-depth mixed
mass is therefore at most
\[
     O_\eta\bigl(M^\eta\sqrt{T n^2 W_2(Q)^2/P}\bigr).
 \tag{4}
\]
At the exponents of (1), (3) gives
\(W_2(Q)\ll M^\eta n^{3/2+\delta/4}\). Relative to the
true mixed lower, the ratio in (4) is at most
\(M^{O(\eta)}n^{-\delta/4+a/2}(\log n)^{O(1)}\), a power
saving for the stated small \(a\). Thus an original
\(q\)-contact not divisible by \(q^2\) survives, throughout
a positive proportion of the mixed count, before either
label projection.

For pure cubes and inert \(q>3\), the unit and absolute-score
prunes ensure that no other opposite or same-sign pair
cancels on that axis. The extra triple-direction pruning of
[the branch calculation](marked-primitive-direction-discriminant.md#2-removing-the-other-multiple-directions-at-a-marked-axis)
costs a power at this larger \(Q\), since \(Pn^6/(Q^2T)\)
is power-small. Thus the local double packet at the large
\(q\)-axis really has a depth-one smoothing, with an inertia
transposition and a private odd discriminant valuation after
the existing qualitative hierarchy thinning. No depth or
unique-multiple-point statement is needed on the smaller
\(s\)-axis.

### Parameter window and an optional ordinary-energy improvement

If \(T=n^\tau,T_6=n^\theta,E_+(A)=n^\nu\), the square-gap
bound (3) requires \(b>(9+a-\tau)/4\) in (4), while (2)
requires \(b<\tau-1-\theta\). In particular the two
bounds can overlap when \(4\theta<5\tau-13-a\), subject
to the separate conditions on \(a,b,c\) above. If an ordinary
energy estimate is also available, Cauchy on the possible
\(O(M/Q)\) labelled lengths instead gives
\(W_2(Q)\ll M^\eta\sqrt{M E_+(A)/Q}\). In that case the lower
bound on \(b\) can be replaced by \(b>4+\nu+a-\tau\). For
example \(E_+(A)\le n^{2+o(1)}\), \(T_6\le n^{3+\delta+\delta/10}\)
permit \(b=1-\delta/4,c=\delta/3\) instead. All such
applications retain the unconditioned possibility that
the exact sixth moment is in the complementary larger range.

For the separate high-excess range \(T\ge n^{5+\delta}\),
\(2/3<\delta<1\), no sixth hypothesis is needed to force
the depth-one mark. Indeed the divisor fourth bound
and Cauchy give \(T_6\ll M^\eta n\sqrt T\). It therefore
suffices to choose
\[
       1-\delta/4+a/4<b<(1+\delta)/2 .
\]
This interval is nonempty for small positive \(a\).
Take \(c\) slightly above \(1-b\) and \(a<1-b\) as well.
The raw square-gap and both repeat tests then have strict
power margins. This supplies a local marked branch, not
an improved bound on the eighth moment, and does not
remove the sixth hypothesis at arbitrarily small \(\delta\).

## 4. The marked local branch for a general depressed cubic

For the asymmetric large \(q\)-axis, the same local inertia
conclusion holds for a fixed general cubic, with **no asserted
formula for its global sign discriminant**. Use integral affine
coordinates in which its score is a nonzero constant rescale of
\(G(X)=X^3+kX\) up to an additive constant, and use signed
coordinates for the block. Exclude \(q=2,3\), primes dividing the
normalizing rescale, and primes dividing the slope of the affine
change. In the polynomial-height version the latter exclusions
cost only boundedly many primes in the band. They preserve the
actual score equality, light class bounds and depth of an ordinary
gap. Write \(K=k/3\) in \(\mathbb Z_q\).

At the marked reduction \(X=(r,-r,b_0,c_0)\), change direction
variables to \(a_0=v_1+v_2,t_0=v_1-v_2,z=v_3,w=v_4\). The
linear, quadratic and cubic direction equations are
\[
\begin{aligned}
 L &= (r^2+K)a_0+(b_0^2+K)z+(c_0^2+K)w,\\
 Q_0 &= r a_0t_0+b_0z^2+c_0w^2,\\
 F &= (a_0^3+3a_0t_0^2)/4+z^3+w^3.
\end{aligned}
\]
Put
\[
  E=b_0(c_0^2+K)^2+c_0(b_0^2+K)^2.
\]
If \(r(r^2+K)(c_0^2+K)E\ne0\) in the residue field,
then \(a_0=0\) gives just the marked projective point:
\(L=0\) and \(Q_0=0\) force \(z=w=0\). At all other points
use \(a_0=1\), where
\[
 w=-\frac{r^2+K+(b_0^2+K)z}{c_0^2+K},\qquad
 t_0=-\frac{b_0z^2+c_0w^2}{r}.
\]
Clear denominators of \(1+3t_0^2+4z^3+4w^3\) by multiplying
by \(r^2(c_0^2+K)^4\). The result \(W_0(z)\) has exactly
degree four, with leading coefficient \(3E^2\).
If its quartic discriminant \(\Delta\ne0\), it gives four
simple geometric points.

The product
\[
  D_K(r,b_0,c_0)=r(r^2+K)(c_0^2+K)E\Delta
\]
is a nonzero bounded-degree polynomial in \(r,b_0,c_0\)
for **each** \(K\) modulo every sufficiently large prime.
Indeed give \(r,b_0,c_0\) weight 1 and \(K\) weight 2, so
\(w,t_0\) have weight zero and each coefficient of \(W_0\)
has weight 10. The discriminant has weight 60 by its
homogeneity of degree six in the quartic coefficients;
thus \(D_K\) is weighted homogeneous. At \(K=0\) and
\((r,b_0,c_0)=(1,2,3)\) the four points are simple by
[the pure two-ratio criterion](marked-primitive-direction-discriminant.md#1-the-two-ratio-criterion):
for \((1,-1,2,3)\) the only zero proper subset sum is
\(1^3+(-1)^3\). All leading and denominator factors there
are nonzero. Along \((r,b_0,c_0)=\lambda(1,2,3)\), the
highest \(\lambda\)-coefficient of \(D_K\) is consequently
a fixed nonzero integer, independent of \(K\). Deleting
its finitely many prime factors gives the claimed
uniform nonvanishing, including when \(k\) varies with the
original polynomial-height coefficients.

Here the exception \(D_K=0\bmod q\) can be pruned without a
subpower list at a fixed level. First fix the true bottom
edge (the actual \(b_0,c_0\) values) and retrieve its label
\(s\) from its nonzero ordinary length. If \(D_K\), viewed
as a polynomial in \(r\), is not identically zero for these
spectator residues, there are only \(O(1)\) possible rows
\(r\bmod q\). The two top roots have prescribed \(pq\)-cells
from the actual bottom endpoints and the genuine own
\(p\)-contacts. Summing \(O(B_{pq}^2)\) over \(p,q\) and
the actual bottom edges gives raw cost \(M^\eta n^4/(PQ)\).
For the alternative, all coefficients in \(r\) vanish at
the spectator residues. Choose any coefficient which is a
nonzero polynomial in \(b_0,c_0\) for this \(q,K\).
It allows \(O(n B_q)\) actual spectator pairs: for all but
boundedly many first residue rows, its polynomial in the
second residue has at most boundedly many roots; the
exceptional first rows have \(O(B_q)\) roots in total.
The genuine bottom edges again supply only divisor-many
\(s\)-labels. Given \(p,q\) and such an edge, choose the
first top root in its required \(p\)-row and the other in
one prescribed \(pq\)-cell, at cost \(B_pB_{pq}\). Summing
these choices over \(p,q\) gives the same raw bound
\(M^\eta n^4/(PQ)\).
At each \(p,d\) the crude bound \(M^\eta n^2\) follows by
choosing any true top pair and completing the nonzero
bottom score by divisors; the actual two marked lengths
then supply \(q,s\). Thus the bad contribution to the
mixed count is \(\ll M^\eta\sqrt{T n^6/(PQ)}\). Compared
to \(T/(P(\log n)^{O(1)})\), its squared relative size is
\(\ll M^\eta Pn^6/(QT)\) up to logs, power-small at the
asymmetric scales of §1. This last weaker threshold does
not by itself extend the general cubic pruning to the
balanced \(Q\asymp\sqrt n\) regime.

Finally let \(X=(r,-r+u,b_0,c_0)\) be the actual point
at a retained label and use \(v_1=1\). Eliminate \(v_2\)
via \(L=0\) and then \(w\) via \(Q_0=0\) by Hensel:
the two elimination coefficients are units, since
\(r(r^2+K)(c_0^2+K)\) is a unit. At \(u=0\), before the
second elimination, set
\(\ell=((b_0^2+K)z+(c_0^2+K)w)/(r^2+K)\), so
\(v_2=-1-\ell\). Then
\(Q_0=-2r\ell-r\ell^2+b_0z^2+c_0w^2\) and
\(F=-3\ell-3\ell^2-\ell^3+z^3+w^3\).
The quadratic term of the residual equation is
\(-3E/[2r(c_0^2+K)^2]\) by subtracting \(3Q_0/(2r)\)
and using \(w=-(b_0^2+K)z/(c_0^2+K)+O(z^2)\).
At \(z=w=0\) the first \(u\)-coefficients of \(Q_0,F\)
are respectively \(1-4r^2/(r^2+K)\) and
\(-6r/(r^2+K)\); after eliminating \(w\) their combination
is exactly \(-3/(2r)\). The prepared quadratic therefore
has discriminant \(u\) times a unit, exactly as in the
pure case. The other four directions lift unramified.
In particular the true depth-one supply proved here forces
inertia to swap just the marked two geometric directions
also for this general local cubic. No relation between this
sign character and the pure-cube product formula is claimed.

The [exact regression](../experiments/asymmetric_depressed_direction_checks.py) verifies the symbolic local coefficients, the nonzero pure slice, and a genuine \(k=1\) depth-one marked block with four simple other directions. It tests local algebra, not the sparse mixed lower.
