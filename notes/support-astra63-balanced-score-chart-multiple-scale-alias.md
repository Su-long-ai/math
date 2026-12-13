# Actual score rectangles: modular aliases and aligned raw-row receiver

None of these results upper-bounds unrestricted pairs with the
same **integer** quotient difference.

Let \(p\asymp n\) be prime and \(h\asymp\sqrt p\).
Use a proper field chart
\[
  f(x_{ij})=c+\alpha i+\beta j+p z_{ij}\qquad(0\le i,j<h),
\]
with at most one integer root per occupied cell. Proper means
\(c+\alpha i+\beta j\bmod p\) is injective on the full displayed
box. For a rectangle \(\Delta_{\rm rect}\) is the alternating
corner sum, and its actual score lag is
\(v=p\,\Delta_{\rm rect}z\). The two proofs of modular aliases
below use the pure cube, and exhibit actual integer roots at
height \(O(p^2)\). The rows of the chart are score addresses,
not raw residue rows at the old prime.

## Two modular obstructions at the true critical height

Take \(h\le\sqrt{p/4}\), \(c=1,\alpha=h,\beta=1\) and
\(p\equiv2\bmod3\). Choose the least positive solution of
\[
 x_{ij}^3 \equiv 1+ h i+j+p\,i j\pmod{p^2}.
\]
There is exactly one solution modulo \(p^2\): cubing permutes
the units mod \(p\), and the derivative is a unit. All chart
roots are distinct and positive and have height at most \(p^2\).
Here \(z_{ij}\equiv i j\bmod p\). For positive widths
\(u,v\le h/4\), the true mixed difference of \(z\) is nonzero
because it equals \(u v\not\equiv0\bmod p\). Each of
\(\asymp h^2\) width pairs has \(\asymp h^4\) pairs of placements.
For a prescribed first placement, only \(O(1)\) placements of
that same width can share a cell. Thus \(\gg h^6\asymp n^3\)
fully proper pairs have the same nonzero mixed difference
*modulo \(p\)*. The actual two integer differences need not be
equal.

One can prescribe two **opposed, true raw marks** and get larger
modular collisions. Take distinct primes \(q,r\asymp p^{1/4}\),
away from 3, and put
\(a_i=1+(i\bmod(q-1))\),
\(b_j=1+(j\bmod(r-1))\).
In addition to the old score \(1+h i+j\) modulo \(p\), prescribe
\[
 \begin{split}
  x_{ij}^3&\equiv a_i^3+q i j\pmod{q^2},\qquad x_{ij}\equiv a_i\pmod q,\\
  x_{ij}^3&\equiv b_j^3+r i j\pmod{r^2},\qquad x_{ij}\equiv b_j\pmod r .
 \end{split}
\]
Unit Hensel and CRT select one actual positive root
\(x_{ij}\le p q^2r^2=O(p^2)\) per cell, still all distinct by
the old score. Every rectangle has the required actual
equalities along the two raw axes. Restrict row and column
widths \(u,v\) in fixed positive-fraction subintervals of
\([1,h/4]\) to \(q-1\nmid u,\ r-1\nmid v\) and
\((uv,qr)=1\). This retains \(\gg h^4\) rectangles and makes
both raw axes nondegenerate. Their actual lag is nonzero since
\[
  v_{\rm lag}\equiv q u v\pmod{q^2},\qquad
  v_{\rm lag}\equiv r u v\pmod{r^2}.
\]
Thus \(\Delta_{\rm rect}z=v_{\rm lag}/p\) belongs to only
\(q r\) classes modulo \(q^2r^2\), one per allowed residue of the
product \(u v\bmod qr\). Cauchy yields at least
\(\gg h^8/(q r)\asymp n^{7/2}\) pairs with the same modular
quotient difference. Potential pairs sharing an actual root
cost at most \(O(h^6)\): choose the first rectangle, its
shared cell, and then the remaining row and column labels of
the second rectangle. The collision lower remains with
all eight roots distinct.

The same example can delete real zero carry or a zero raw
quadratic norm. For the first gate use the old-prime raw-sum
count below, so the retained signed first raw moment can be
required to be a \(p\)-adic unit. For either zero-norm direction,
select a first actual marked chord; there are
\(O(n^2/q)\) or \(O(n^2/r)\) choices since each raw class
contains \(O(n/q)\) or \(O(n/r)\) chart roots. For its true
signed gap and positive centre sum \(h_1,t_1\), a cancelling
norm partner \(h_2 t_2^2=-h_1 t_1^2\ne0\) has only
\(M^{o(1)}\) choices by factorization. The deleted rectangles
are therefore power-small and the same Cauchy lower applies.
The auxiliary raw CRT cuts are not single-root cells by
themselves; the old score chart is single-root.

## Two exact receivers for exceptional structure

Use any fixed cubic and a good old prime. An affine depression
of the raw coordinates and affine change of scores preserve
the marked rectangle and properness, so write
\(g(x)=x^3+\kappa x\) in these calculations.

1. If one chart rectangle has true signed first raw moment
   \(\Delta_1\equiv0\bmod p\), its two diagonal raw pair sums
   have the same residue \(S\). Their cubic sums agree mod \(p\)
   by the score chart. If \(S\ne0\), the identity
   \(g(x)+g(y)=S^3+\kappa S-3Sxy\) makes the products equal,
   forcing the same unordered residue pair. That is impossible
   because the four score residues, and hence all four raw
   residues, are distinct. So \(S=0\) and the diagonal score
   sum is zero in depressed score coordinates. There are at
   most four possible pairs of index sums \((i+i',j+j')\):
   split their expanded box into four translates of the
   original proper box. Each pair of sums accounts for at most
   \(O(h^2)\) rectangles. Thus only \(O(n)\) rectangles are
   in this branch. At a fixed true lag the opposite rectangle
   costs at most \(M^{o(1)}nh\): choose a true corner, its
   horizontal neighbour in the same score row, and lift a
   remaining prescribed nonzero cubic chord by divisor.
   The mixed inventory with one such branch is
   \(n^{5/2+o(1)}\) at polynomial height.

2. Let the columns have distinct shared field parameters
   \(b_j\). Suppose in each score row \(i\) we keep only actual
   raw residues \(x_{ij}\equiv P_{i,k}(b_j)\), using a list
   of \(J\) field polynomials of degree \(\le d\) per row;
   the chosen list entry can vary with the cell. For two
   distinct rows and chosen polynomials \(P,Q\), any common
   kept column must satisfy
   \(g(P(b_j))-g(Q(b_j))=\alpha(i-i')\ne0\).
   This is not identically true if at least one is
   nonconstant: factor the difference as
   \((P-Q)(P^2+P Q+Q^2+\kappa)\), use that a nonzero
   constant product makes both factors constant, and then
   that 3 is a unit to exclude a nonconstant \(P=Q+\mathrm{const}\).
   If both are constant, properness permits at most one
   common column. There are consequently \(O(dJ^2)\) common
   columns per row pair (replace \(d\) by \(1+d\)).
   There are \(O((1+d)^2J^4h^2)\) rectangles on this aligned
   raw chart. If the degree and number of choices are
   subpower, their mixed exact inventory with an unrestricted
   opposite chart is \(n^{5/2+o(1)}\). This rules out that
   particular aligned raw-polynomial explanation of a larger
   true collision count, but no argument here **forces** the
   arbitrary high-energy chart to contain such a raw model.

For comparison see the
[true raw CRT counterfeit](https://github.com/Su-long-ai/math/blob/ca81d61a8c90a16a5012caa309bf864a0ef75c2d/notes/support-astra63-critical-crt-rectangle-depth-counterfeit.md),
whose old coordinates are different. The score-chart
counterexamples in this note are entirely modular; they do not
settle the same-integer-quotient question. No code or numerical
regression was used.

## True opposed auxiliary marks if the chart carries a bright original pair

There is a positive result, with a stronger hypothesis than
simply large exact rectangle energy. Suppose the actual chart
roots \(A\) have polynomial height, \(|A|=n\), and
\[
 T=\int |F|^8\ge n^{5+\delta},\qquad
 H(d)=\int |F(t)|^4|F(t+d)|^4\,dt\ge T/L,\qquad L=n^{o(1)},
\]
where \(\delta>1/2\) and \(d\) is an actual real displacement.
Assume furthermore that the native \(p\) obeys the projected
coefficient bound
\[
             \sum_{0\ne v\in p\mathbb Z} C_4(v)^2\le LT/p,
\]
where \(C_4(v)\ge0\) counts actual signed four-root lags on \(A\).
Then auxiliary independent typical primes \(q,r\asymp Q=n^\gamma\)
with \(0<\gamma<(\delta-1/2)/3\) can be chosen so that at least
\[
                     T/(L n^3 Q^6)
\tag{2}
\]
fully proper **pairs** of actual score rectangles have equal
nonzero integer lag, marked at \(q\) on both vertical
chords and at \(r\) on both horizontal chords in each rectangle.
Their actual lags are multiples of \(pqr\). This is an unsigned
equal-lag conclusion, not a claim that the \(d\)-phase remains
large after the last Cauchy inequality.

Here is the count. By the true divisor average, within any
original chart row or column the class of any stated root at
a typical auxiliary prime has size at most \(Lh/Q\) on average;
a nonzero true difference names only \(L\) primes in the bank.
Before marking, trim roots whose horizontal \(r\)-class or
vertical \(q\)-class exceeds \(n^\eta h/Q\), with \(\eta>0\)
small relative to the slack in the exponent. Weight the bad
fraction for each root by its number of occurrences in the
original actual octets. Their total absolute weight is \(T\),
so typical pairs preserve \(H(d)\ge T/(2L)\) in the trimmed
chart. This trimming loses \(n^{O(\eta)}\) in subsequent
bounds, which can be made smaller than all fixed power
slacks (or replaced by increasing subpower caps and losses).

For the current phase matrix \(Z_{ij}=e(t f(x_{ij}))\) in
occupied cells, lift rows to \((i, x_{ij}\bmod r)\) and columns
to \((j,x_{ij}\bmod q)\). Let \(Y\) be that actual sparse
phase matrix after the lift. The summation maps onto the
old indices have operator norm at most \(\sqrt r\) and
\(\sqrt q\); hence the Schatten-four norm gives
\[
 \operatorname{tr}(YY^*YY^*)\ge
       \operatorname{tr}(ZZ^*ZZ^*)/(qr)^2
       \ge |F(t)|^4/(h^4(qr)^2).
\]
The left hand side expands into exact rectangles with both
opposed raw marks. Degenerate rows/columns and proper
zero-score rectangles contribute a constant of at most
\(Lnh/Q\), with the stated slack from trimming. For the
proper zero case choose one marked nonzero chord and price
the true remaining nonzero difference by divisor.
Against \(|F(t+d)|^4\) the cost is at most \(Ln^{7/2}/Q\);
this is power-small versus the mixed lower \(T/(L n^2Q^4)\)
because \(3\gamma<\delta-1/2\).

Now use \(C_4\) on nonzero true lags divisible by \(pqr\).
Independence of the two auxiliary banks and actual integer
divisors give, on typical pairs, squared mass at most
\(LT/(pQ^2)\). This estimate holds before trimming and
dominates the trimmed \(C_4\) coefficientwise. Cauchy from
the preceding mixed lower yields (2) with repetitions only
between books still allowed. There are at most
\(L n h^2/Q^2\) rectangles by an anchor, both adjacent roots,
and the unique original opposite cell. Given a specified
coincident true corner in the opposite rectangle and its
exact nonzero lag, choose a marked adjacent root in at most
\(Lh/Q\) ways and price the remaining chord by divisor.
Thus cross-book repetitions cost at most
\(Ln^{5/2}/Q^3=o(T/(L n^3Q^6))\) by the same strict inequality.

The pointwise trace lift by itself does not give this result
from an arbitrary unweighted high rectangle energy: the
square of its constant term may dominate such a hypothesis.
The use of the bright original pair and its true scalar fourth
moment is essential to the transfer just proved.
