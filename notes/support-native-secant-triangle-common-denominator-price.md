# True secant triangles: a common-prime book bound and the exact scope of the medial identity

This note works with three **actual** four-root vertices on
one signed cubic level. It does not require separately
sampled points on a finite-field model. There is a genuine
bound for a prime common to all three literal denominators.
A prime common to just two denominators has a different
consequence, involving an additional already-determined
rational output. Neither implication forces a shared prime
or a small menu on an arbitrary original population.

In signed depressed coordinates write
\[
 F(X)=G(X)+\kappa\sum_i X_i,\qquad G(X)=\sum_i X_i^3.
\]
A fixed integral affine normalization and role signs
preserve all the true point counts. Work away from its
fixed small bad primes. For actual $P,Q$ on level $c$,
write $U=Q-P$ and use the literal third affine secant
$R_{PQ}$ when finite. Its denominator $b_{PQ}$ is
the least positive integer clearing its four rational
raw coordinates, not the denominator of an unreduced
Vieta expression. If $U=g v$ is the primitive integer
direction decomposition and the third step is $s$,
then $b_{PQ}$ is the denominator of $s$. In particular
$q\mid b_{PQ}$ implies $q\mid G(U)$, since the primitive
line identity is $B(v)=-(g+s)G(v)$ with $B(v)\in\mathbb Z$.
Signs or a fixed change of raw units can only require
excluding its fixed divisor set.

## 1. Prime common to all three denominators

Fix an actual ordered edge $(P,Q)$ with $F(P)=F(Q)=c$,
and a prime $q\mid b_{PQ}$, $q>3$. Put
$m_q=\max_{i,r}\#\{x\in A_i:x=r\bmod q\}$ for the
true four individual role alphabets, each of size at
most $n$. Assume the four $U_i$ are nonzero modulo
$q$. Set $r_i=P_i/U_i$ in the residue field. The
following gates suffice:
- four, three, or two distinct values of $r_i$, except
  for the two-pair grouping described next;
- if the $r_i$ form two pairs, at least one of their
  two literal $G(U)$ binary subtotals is nonzero mod $q$.

There are only $O(nm_q^3)$ actual third vertices
$S$ simultaneously satisfying
\[
 F(S)=c,\qquad q\mid b_{PS},\qquad q\mid b_{QS}.
                                                               \tag{1}
\]
All three denominators here refer to the indicated
genuine finite rational third points. A stronger
real or native restriction on $S$ simply restricts
what is counted.

Indeed put $V=S-P$. Reduction of these exact
conditions gives the equations over the same prime:
\[
 \begin{split}
 G(V)&=0,\\
 \sum_i U_i V_i^2-\sum_i U_i^2 V_i&=0,\\
 3\sum_iP_i V_i^2+\sum_i(3P_i^2+\kappa)V_i&=0.
 \end{split}                                                   \tag{2}
\]
For the second equation subtract $G(V-U)$ from
$G(V)$ and use $G(U)=0$. For the third use the
original unchanged $F(S)=F(P)$. At projective
infinity equations (2) lie on
\[
 G(V)=0,\quad Q_U(V)=\sum U_iV_i^2=0,\quad
              Q_P(V)=\sum P_iV_i^2=0\qquad(\mathbb P^3).
                                                               \tag{3}
\]
Under the stated gates, (3) is zero-dimensional or
empty. Thus the affine variety (2) has dimension at
most one: an affine component of dimension at least
two has projective closure meeting infinity in
dimension at least one.

Here is a geometric check of the gates over the
algebraic closure (degrees are absolute and no
choice of smooth residue field point is required).

* For four different ratios, the two diagonal
  quadrics have a smooth complete intersection:
  dependence of their gradients would force that
  all active coordinates have a single ratio, hence
  at most one coordinate could be nonzero, impossible
  on $Q_U=0$. This smooth projective complete
  intersection is connected, hence geometrically
  irreducible. If $G$ vanished identically on it,
  its degree-three piece of the complete-intersection
  ideal would give $G=\ell Q_U+m Q_P$ for linear
  forms $\ell,m$. For each $j$ the coefficients
  of $V_j V_i^2$, $i\ne j$, would give
  $U_i\ell_j+P_i m_j=0$; distinct ratios force
  both coefficients zero. This is impossible.
* For ratio multiplicities $(3,1)$ the singleton
  coordinate is forced to zero, giving a smooth
  diagonal conic in the plane of the other three.
  A diagonal cubic nonzero in a variable cannot
  vanish on this conic: divisibility by the
  nondegenerate diagonal quadratic would force
  all linear coefficients to zero from the mixed
  monomials. For multiplicities $(2,1,1)$,
  eliminate the sum of squares of the double
  group. The singleton coordinates satisfy
  $V_i=\pm\rho V_j$ for $\rho\ne0$, giving
  two plane conics. In either plane the third
  diagonal coefficient in $Q_U$ is nonzero,
  because the two singleton ratios are different.
  The same conic argument works; the two
  coefficients of $G$ from the double group
  remain nonzero.
* For two pairs, each pair is forced onto one
  of its two binary isotropic lines. Their
  projective join consists of four lines.
  A line can lie in $G=0$ only if its cube sum
  vanishes on each binary direction. For a
  pair this says a ratio $\rho$ has
  $\rho^2=-U_j/U_i$ and $\rho^3=-1$,
  which requires $U_i^3+U_j^3=0$. Thus a
  nonzero binary subtotal excludes containment.
  The excluded double-zero case is a genuine
  problem for this geometric proof: with
  $\kappa=0$ and both binary cube sums zero,
  the family $V_i=t_1U_i$ on one pair and
  $V_i=t_2U_i$ on the other is an entire
  affine plane in (2). Radial edges where
  all the $r_i$ agree are also left out of
  this argument.

Bézout bounds the number and degrees of the
geometric curve components of (2) absolutely. On a
curve at least one literal coordinate is nonconstant;
each fiber on it is bounded by its degree. Choose
that one actual original root in at most $n$ ways,
and use the three remaining residue lifts in at most
$m_q^3$ ways. Zero-dimensional components cost
$O(m_q^4)\le O(nm_q^3)$ as well. This proves (1)
even on a non-Cartesian original roster. No
assumption of random residue distribution is made.

For each **fixed actual edge** there are only $L$
prime choices in its actual nonzero polynomial-height
denominator. Among good primes with original root
injectivity, the union of completions in (1) is
therefore at most $Ln$. A source with $Q_c\gg
Ln$ actual vertices at the same $c$ cannot have a
positive-density book of such shared-prime
completions through any regular edge. Without
injectivity one can use the literal cap
$m_q\le1+O(M/q)$ for raw height $M$; at
$M\asymp n^2$, primes $q\ge n^{2-\eta}$ cost
$Ln^{1+3\eta}$ completions per edge. This is an
absolute count on the **actual** fixed-edge book.
For arbitrary original absolute edge weights it
multiplies their sum; it does not compare with a
signed mass that might already cancel. It neither
bounds shared primes on just two edges nor assures
that the divisor names of an original edge satisfy
the gates. Radial, zero-coordinate and binary
double-zero gates are separately visible.

## 2. What the medial identity itself forces

In the actual plane through $P,Q,S$ assume its
projective cubic is smooth. Write $A*B$ for the
chord/tangent third point. The plane hyperplane class
has one Abel sum $K$, so in any elliptic-group
coordinates $A*B=K-A-B$. Consequently
\[
 (P*Q)*(P*S)=(P*P)*(Q*S)=2P+Q+S-K.                    \tag{4}
\]
This is a geometric equality on that one true plane,
not an equality of independent ambient samplings.

Here is a nontrivial but conditional arithmetic
consequence. At a prime $q$ where the plane embedding
is primitive (some true $2$-by-$2$ direction minor
is a unit), projective plane affine denominators
have the same valuations as the actual raw
denominators. Suppose $P*Q$ and $P*S$ reduce to
*different* points at infinity. With homogeneous
coordinates $(x_i,y_i,z_i)$ normalized to have a unit
and with $z_i$ divisible by $q^{e_i}$, their connecting
line has a unit $z$ coefficient and its other
coefficients divisible by $q^{\min(e_1,e_2)}$.
Indeed the determinant of the two infinity
projections is a unit. Therefore their actual
composite point $W$ in (4), if finite, has
\[
             v_q(b_W)\ \ge\ \min(e_1,e_2).
\]
With good cubic reduction and a transverse infinity
line, $W$ reduces to the third distinct infinity
point; if $e_1\ne e_2$ the inequality is an
equality, because interpolation for its $z$ coordinate
uses both boundary determinants as units. In the
equal-valuation case the leading digits may cancel.
If the composite is exactly at infinity, it is not
an integral affine output. Thus (4) can rule out
simultaneous poles **under a supplied affine
$q$-integral composite read**. The identity alone
does not supply that read, a short denominator
menu, or even a shared prime.

If all three original side secants pole at such a
good prime and the original reductions form a
noncollinear affine triangle, the three infinity
points are distinct. Denote by $I_1,I_2,I_3$ the
ones opposite $P,Q,S$ respectively. Since
$I_1+I_2+I_3=K$, the three chord equations give
\[
             P-I_1=Q-I_2=S-I_3=\tau,\qquad 2\tau=0 .
\]
The common translate is nontrivial because the
original points are affine. This is a useful
normal form on the **actual varying plane section**.
It is not a known early fixed rational 2-division
field, and cannot be used as one. Section 1 is
the genuine score-book estimate that survives
without requiring the varying plane itself to be
an early label.


## 3. Single-prime graph consequence without the binary-score split

The codegree proof of §1 extends to any fixed pair of
possible sources $P,Q$ for the same $q$, without requiring
$q\mid b_{PQ}$. Only the second equation of (2) changes:
its right-hand side becomes $-G(U)/3$. The infinity
test is unchanged.

On one $q$-injective original roster of size $m$ at
fixed $c$, the failed gates have at most $Lnm$
ordered source pairs, provided either $c$ is a
$q$-unit or the indicated ordinary signed alias
cleaning is present. If $U_i=0\bmod q$, literal
injection pins the common raw root and the
remaining exact triple score costs $Ln$: choose
one more root, then use the binary divisor bound,
allowing a bounded number of zero binary scores.
A nonzero radial source determines $Q$ after one
role, by the unique common ratio. At most one
source is zero in every residue slot. In the
binary double-zero exception, the coordinates of
$Q$ in each pair satisfy $Q_j=\rho Q_i$ with
$\rho^3=-1$, and the two binary cube sums are
zero. If $\kappa=0$ this is ruled out by $c$
being a $q$-unit, or by the signed score
anti-alias. Otherwise the linear part of $F(Q)$
fixes one of the two head residues after the
other is given, unless the two ratios are both
$-1$. In that last case $F(Q)=0\bmod q$ and
a signed raw anti-alias occurs (so either
stated gate suffices). These statements apply
for fixed $\kappa$ after excluding its fixed
nonzero prime divisor set.

Now count wedges in the graph whose edges are
actual poles at this same prime. The good source
pairs give at most $O(nm^2)$ wedges by (2)–(3),
and the bad pairs at most $Lnm^2$. Thus the
single-prime edge bound is $L\sqrt n\,m^{3/2}$.
For original native marks $q\mid c\ne0$ their
names per level are automatically divisor-thin.
Summing yields the absolute
$Ln^{5/2}\sqrt T$ bound for poles at the old
prime, where $T=\sum_c m_c^2$. This is
$o(T)$ under fixed-power excess, but it is
not in itself small relative to a different
matched $T/P$ stock. The
[separate native binary-bin refinement](support-native-binary-bin-vieta-pole-graph.md)
addresses that finer original roster.

The [narrow smooth triangle regression](https://github.com/Su-long-ai/math/actions/runs/48878745651)
uses actual integer triples at a common nonzero
exact level. It verifies the two projective
constructions of the identical medial output,
with one or two of the three physical edge
denominators divisible by the displayed prime.
It does not assert that the small fixture
supplies a triple common prime.
