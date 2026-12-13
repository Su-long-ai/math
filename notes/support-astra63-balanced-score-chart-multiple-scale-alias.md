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
