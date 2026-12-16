# Short common weighted feature lifts and an angular restriction

16 December 2026 UTC. **Conditional on a large true sum row; not
a proof of the energy bound.** We construct small weights with
a nonzero common image, not merely a short kernel vector. The
constant coordinate of that image may still vanish or be too
small. A separate argument forces this restriction on *all*
the constructed vectors. Both steps matter, since agreement of
large vectors by itself need not yield a large specified coordinate.

## 1. Input and theorem

Use the [primitive private stock](polylog-friable-energy-adelic-bracket-height.md#1-literal-input-and-a-two-scale-sampling-lemma)
\[
 x_i+y_i=h,\quad (x_i,y_i)=1,\quad x_i,y_i\asymp h,\quad
 x_i=c_x a_i,\quad y_i=c_y b_i,\quad N\ge h^\mu
\]
with \(\mu>0\) fixed, distinct \(x_i\), and squarefree \(a_i,b_i\)
on disjoint variable prime palettes, disjoint also from the
fixed factors. All primes are at most \(C L^{3/2}\), where
\(L=\log h\). The proof allows either fixed coefficient to be
large. We can also require, after losing a fixed amount in the
exponent of the stock, that
\[
    r_i=x_i/y_i,\qquad |\log(r_i/r_*)|\le h^{-\delta},
                    \qquad r_*\asymp1                         \tag{1}
\]
for some fixed \(\delta>0\) by usual interval pigeonholing.
Use \(N,\mu\) for the retained size and exponent.

Let \(k\) be an integer, \(k/\sqrt L\to\infty,\ k\le L^A\)
for fixed \(A\). Write \(X_i=x_i^k,\ Y_i=y_i^k\). Let
\(\psi_i\) be any binary feature vectors of length at most \(L^A\)
(enlarge \(A\) when needed), including a constant 1. There is
a substock obtained by discarding only polynomially many books
in \(L\), of feature rank \(R\), such that for some fixed
\(\gamma>0\), putting \(g=\gamma k/\sqrt L\), the common images
\[
 b=\sum_i X_i u_i\psi_i=\sum_i Y_i v_i\psi_i,\qquad
 u_i,v_i\in\mathbb Z,\qquad |u_i|,|v_i|\le h^{k-g}              \tag{2}
\]
include at least \(\exp(g R L)\) distinct vectors and have
rational linear span of dimension at least \(gR/(3k)\).
The weights may have either sign. The conclusion needs no
clustering in (1).

For the application take the binary digits of each of the
\(2k-1\) least nonnegative residues
\[
                 y_i^{-j}\pmod{h^{2k-j}},\qquad 1\le j<2k,    \tag{3}
\]
as separate coordinates, together with 1. There are
\(O(k^2L)\) digits. These columns are distinct since even the
first residue determines \(y_i\bmod h\). Projection to \(R\)
independent rows separates all columns, giving \(2^R\ge N-O(L^{O(1)})\);
the lower bound for the dimension in (2) thus grows at least as
a constant times \(\sqrt L\).

For (3) and (1) every such common vector satisfies, with \(b_0\)
its constant coordinate,
\[
  |b_0|\le h^{-c_\delta g}
             \left(\sum_i X_i|u_i|+\sum_i Y_i|v_i|\right)      \tag{4}
\]
for a constant \(c_\delta>0\). This is a quantitative restriction
on the direction of the lifts rather than their nonexistence.

## 2. Simultaneous real deficit at the prime scopes

Take a full set of independent feature rows to form a matrix
\(D\) of row rank \(R\), and write \(P\) for the orthogonal
projection onto its row space in the Euclidean space of book
coordinates. Discard books of leverage \(P_{ii}>1/2\) until
there are none. While the rank is constant, the determinant of
\(DD^t\) drops by a factor less than \(1/2\) on every such
deletion (matrix determinant lemma). At the start of a rank
stage it is at most \(N^R\) by Hadamard, and is a positive
integer as long as rank is retained. On a rank drop choose
new independent rows. Even allowing the initial rank many
stages, only polynomially many in \(L\) books are discarded.
Recompute \(D,R,P\) on this substock and relabel its size \(N\).

For each variable prime \(p\) let \(J_p=\{i:p\mid a_i b_i\}\)
and \(T_p\) the coordinate projection onto \(J_p\). Put
\[
         d_p=R-\operatorname{rank}_{\mathbb Q}D_{J_p^c},
        \qquad M_p=PT_pP .
\]
The multiplicity of 1 in \(M_p\) is exactly \(d_p\):
its eigenspace is the intersection of the feature row space
with the coordinates on \(J_p\), by equality in the two
orthogonal projection contractions. Hence
\[
 \operatorname{tr}(M_p)-d_p
 \ge\operatorname{tr}(M_p-M_p^2)
 =\tfrac12\sum_{i,l}|P_{il}|^2
        |{\bf1}_{i\in J_p}-{\bf1}_{l\in J_p}|^2 .              \tag{5}
\]
For \(i\ne l\) the weighted sum of the last squared differences
over primes, with weights \(\log p\), is at least \(2L-O(1)\).
Indeed it is
\[
       \log\frac{x_i y_i x_l y_l}
                    {(\gcd(x_i,x_l)\gcd(y_i,y_l))^2}.
\]
The two gcds are coprime and both divide the nonzero
\(x_i-x_l\) of absolute value below \(h\). The fixed factors
cancel in this identity. Also
\(\sum_{i\ne l}|P_{il}|^2=R-\sum_iP_{ii}^2\ge R/2\).

Fix **one** set \(I\) of \(R\) independent columns of \(D\).
Write \(m_p=|I\cap J_p|\). Necessarily \(m_p\ge d_p\).
The weighted sum of \(m_p\) differs from that of
\(\operatorname{tr}M_p\) by \(O(R)\), since these sum
\(\log(a_i b_i)=2L-\log(c_x c_y)+O(1)\) with weights
\({\bf1}_I(i)\) and \(P_{ii}\) of the same total mass.
Thus (5) gives
\[
            \sum_p (m_p-d_p)\log p\ge (1/2-o(1))R L.         \tag{6}
\]

## 3. Exact pivot congruences on an affordable set of primes

The total of the variable prime logs is \(O(L^{3/2})\) by
Chebyshev. Greedily partition them into \(O(\sqrt L)\) packets
of log weight at most \(L/3\), using \(\log p=O(\log L)\).
By (6) some packet \(\mathcal P\) satisfies, for fixed
\(\beta>0\),
\[
 \sum_{p\in\mathcal P}(m_p-d_p)\log p\ge\beta R\sqrt L.
\]
This packet contains \(O(L/\log L)\) primes by the elementary
factorial bound on a product of distinct primes. Split it as
\(\mathcal P_x,\mathcal P_y\) according to the two palettes.
Set \(M_x=\prod_{p\in\mathcal P_x}p^k,\ M_y=\prod_{p\in\mathcal P_y}p^k\);
both are at most \(h^{k/3}\).

Consider a prescribed image \(D\operatorname{diag}(X)u\).
The nonpivot entries \(u_{I^c}\) determine the pivot entries
uniquely over the rationals. At \(p\in\mathcal P_x\), in
\((\mathbb Z/p^k)^R\) the pivot columns generate a subgroup
of size at most \(p^{k(R-m_p)}\), since the marked columns
vanish. The full image has size at least
\[
      p^{k(R-d_p)}\exp(-O(R\log(2R))).                        \tag{7}
\]
To see this, keep a nonsingular \((R-d_p)\)-square minor
from off-scope columns before scaling. Its absolute determinant
is at most \(R^{R/2}\); the scaling on those columns is by
units. The elementary divisors of that minor modulo \(p^k\)
lose at most its determinant's \(p\)-part. A zero-size minor
needs no loss. Thus the nonpivot variables, reduced modulo
\(p^k\) and then mapped to the full image modulo the pivot
subgroup, must hit a prescribed element of a group of order
at least \(p^{k(m_p-d_p)}\exp(-O(R\log(2R)))\). Their map
onto that quotient is surjective. The same argument for
\(Y\) uses \(\mathcal P_y\).

Choose box lengths \(B_x,B_y\) as the largest multiples of
\(M_x,M_y\), respectively, not exceeding \(B=h^{k-g}\),
with \(\gamma\) sufficiently small and fixed. Then
\(B_x,B_y\ge B/2\). Each nonpivot coordinate in the box
\(0,\ldots,B_x-1\) is **exactly uniform** simultaneously
at all chosen \(x\)-prime moduli, by CRT, and similarly for \(y\).
For prescribed separate images the number of pairs in these
boxes is therefore at most
\[
    B_x^{N-R}B_y^{N-R}\exp(-\tfrac12\beta kR\sqrt L).         \tag{8}
\]
Indeed the total log loss from minor determinants in (7) is
\(O(R L)\), since the rank is polynomial in \(L\) and only the
chosen packet is used. It is \(o(kR\sqrt L)\). This avoids
both an unproved simultaneous saturation assertion and an
unaffordable full CRT product.

## 4. A nonzero common image, not just a kernel element

The difference of the two images has at most
\((3NBh^k)^R\) possible values, on the independent rows.
A fixed difference therefore occurs on at least
\((B_xB_y)^N/(3NBh^k)^R\) pairs. Divide by (8) to lower-bound
the number of **different** first images within this single
fibre. Its log is at least
\[
        \tfrac12\beta kR\sqrt L-gRL-O(R\log(2N)).
\]
Since \(N<h\) and \(k/\sqrt L\to\infty\), this is at least
\(gRL\) with e.g. \(\gamma=\beta/8\). Subtract a fixed pair
in the fibre. The resulting differences now have matching
images in all feature rows, obey (2), and preserve that
cardinality. A subspace of dimension \(w\) projects injectively
to \(w\) coordinates; each such integer coordinate has at most
\(1+2NBh^k\le h^{3k}\) possibilities for large \(h\).
This proves the dimension assertion.

## 5. Two half-windows and a sign polynomial

Write \(a_i'=X_i u_i,\ b_i'=Y_i v_i,\ \lambda_i=-x_i/y_i\).
Equality in (2) with (3) and the finite expansion of
\(\lambda_i^q=(1-h/y_i)^q\) give
\[
       \sum_i a_i'\lambda_i^q\equiv
       \sum_i b_i'\lambda_i^q\pmod {h^{2k}}
                       \qquad(q\in\mathbb Z).                \tag{9}
\]
This uses integer binomial coefficients also for negative \(q\).
For \(-k\le q\le k\), set \(c_{i,q}=a_i'\) when \(q<0\),
\(c_{i,q}=b_i'\) when \(q\ge0\); thus \(c_{i,q}\lambda_i^q\)
is an integer. For \(0\le j\le g/2\) the integer
\[
   \sum_{q=-k}^{k}(-1)^q\binom{2k}{k+q}q^j
                     \sum_i c_{i,q}\lambda_i^q              \tag{10}
\]
is divisible by \(h^{2k-j}\): replace all weights by \(a_i'\)
using (9), then apply \((Z\,d/dZ)^j\) to
\((-1)^k Z^{-k}(1-Z)^{2k}\) and evaluate at each \(\lambda_i\).
Its absolute value is at most
\(2N h^{2k-g}\,4^k k^j\exp(O(k))<h^{2k-j}\), by \(N<h\),
\(\log k=O(\log L)\) and \(g=\gamma k/\sqrt L\).
So (10) vanishes, also with \(q^j\) replaced by any real
polynomial of degree at most \(g/2\). In particular a common
nonzero lift with all coefficients of one sign is impossible.

Put \(e=\lfloor g/4\rfloor\), and let
\(H=\sum_i(|a_i'|+|b_i'|)\). Take \(\xi_i=\log(r_i/r_*)\).
For each of the two half-windows Taylor expand
\(\sum_i c_{i,q}\exp(q\xi_i)\) as a polynomial in \(q\) of
degree at most \(e-1\), with error \(O(H(k h^{-\delta})^e)\)
at every integer node, by (1). Both polynomials have the same
value \(b_0\) at zero. Write \(F(q)\) for the piecewise
polynomial on the nodes and suppose \(b_0\ne0\).

After ignoring zero values there are at most \(2e-2\) sign
changes: on each side use the corresponding polynomial
including the common node 0. Pick a half-integer in each
sign-changing gap, and let \(P(q)\) be the product of the
corresponding linear factors, with overall sign chosen so that
\(P(q)F(q)\ge0\) everywhere. Then \(|P(0)|\ge2^{-2e}\)
and \(\max|P(q)|\le(2k+1)^{2e}\). Use this \(P\) in (10).
The weights after removing the exponentials are positive,
\(\binom{2k}{k+q}r_*^q\), and their sum is at most \(\exp(O(k))\).
Retaining just the node 0 on the nonnegative main side gives
\[
        |b_0|\le
        H h^{-\delta e}\exp(O(k+e\log(2k))).
\]
This proves (4), since \(e\asymp k/\sqrt L\).

## 6. Remaining issue

The supply in (2) is uniform for any polynomial-size binary
test family, including the separate digits in (3). It proves
neither a large constant coordinate nor positivity. The same
digit rows do not automatically test their products with
arbitrary candidate selectors. A proof that one resulting
lift violates (4), or a different contradiction from the
many-dimensional family, is still needed.

[Exact finite replay](../experiments/polylog_friable_common_feature_lift.py)
checks the projection identity, local pivot quotients even
when a minor has torsion, a nonzero common image from box
grouping, signed-power congruences and the sign test.
