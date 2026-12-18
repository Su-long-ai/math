# Product-ratio moments without a fixed colour partition

18 December 2026 UTC. **An off-diagonal power saving at each fixed
order on a true near-extremal stock, not an additive-energy bound.**
In particular this does not bound a modal family chosen from the
literal physical differences.

## 1. Stocks and conclusion

Freeze a genuine prime palette with cutoff \(y\le C(\log H)^{3/2}\).
Write \(E(Z)\) for the additive energy of its positive smooth stock
of height \(Z\). Assume the same-palette envelope
\[
 E(Z)\le E(H)(Z/H)^\beta\quad(1\le Z\le H),\qquad \beta>2/3 .
\]
Let \(\mathcal W\) be any stock of genuine squarefree
[cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md) with
\[
 x-x'=z-z'=k>0,\quad h=x-z=x'-z'>0,\quad
 (xx',zz')=1,\qquad x,x',z,z'\in[H^{1-o(1)},H].
\]
Require the actual same-shore gcds \(g=(x,x')\), \(f=(z,z')\)
to be \(H^{o(1)}\) uniformly on the stock. Let \(R=|\mathcal W|\)
and assume \(R\ge H^{\beta-o(1)}\) and \(E(H)\le R H^{o(1)}\).
No common prime partition is imposed. The choices \(h,k>0\)
are achieved by reversing both time orders and exchanging labelled
shores, operations preserving cross-coprimality.

Use the [direct ratio](polylog-friable-energy-two-colour-product-address.md)
\[
 u(W)=xz/(x'z')=ab/(cd)>1,\qquad
 (x,x',z,z')=(ga,gc,fb,fd).
\]
The four reduced cofactors are pairwise coprime. Squarefreeness
also makes each coprime to both \(g,f\). For every fixed \(s\ge1\)
there is \(\delta_s>0\) such that
\[
 \#\{(W_i)_{i\le2s}:\ \prod_{i\le s}u(W_i)=\prod_{i>s}u(W_i)\}
   =D_s(R)+O_s(R^s H^{-\delta_s}),                         \tag{1}
\]
where \(D_s(R)\) counts tuples with the same **literal word multiset**
on the two sides, including repetitions. It need not equal the
count of equal ratio multisets. For example at \(H=1500\) the true
squarefree words \((x,x',z,z')=(190,14,187,11)\) and
\((255,21,247,13)\) are both in the specified signs, use no prime
larger than \(19\), and both have reduced ratio \(1615/7\).
This is only a finite illustration of why the literal condition
is needed.

## 2. Complete owner-graph expansion and medium edges

Cancel opposite occurrences of identical literal words until none
are left. For any remaining order \(1\le t\le s\), match the actual
occurrences of each prime between the two expanded product sides.
There is no self edge, since a reduced word has coprime numerator
and denominator. Same-side vertices can be matched, but then the
matched ratio roles are opposite. Bundle **all** factor labels
between two vertices into one edge, retaining a separate factor
for each permitted pair of physical slots. A true vertex word
admits \(H^{o(1)}\) allocations: a prime of one of its four cofactors
has only boundedly many possible owners at fixed order. Dyadize
the finitely many factor sizes and record which side of each weight
threshold an actual edge occupies; the number of boxes is
\(H^{o(1)}\). A node indicating its genuine stock and these
allocations has Frobenius norm at most \(H^{o(1)}\sqrt R\).

The graph contracts as a product of operators. Process vertices
in any order and keep the vector indexed by all edges crossing
the processed cut. The next node is its flattening from incoming
to outgoing labels tensored with the identity on the other live
labels. This allows Schur on one node and Frobenius on the others,
including graphs with cycles. Alternatively one may first
collapse two nodes along their entire bundled shared edge and
then apply the Frobenius comparison. No distinctness of words
within one product side is used.

Suppose an edge has log weight \(w\in[\eta,2]\), with weight always
measured in units of \(\log H\). Process one endpoint first and
the other second. Fixing that incoming edge fixes actual divisors
of the second word with total weight \(w+o(1)\). The real
fourth-norm Hölder inequality at the four shortened heights has
count at most \(E(H)H^{-\beta w/4+o(1)}\); it is valid with the
separate actual factors dilating each of the four exponents.

To bound the other side of the flattening, fix the complement
of that edge. All fixed projected divisors and the two true gcds
may be treated literally; enumerating the \(H^{o(1)}\) gcd menu
is harmless. The four unassigned cofactor height exponents have
total \(w+o(1)\). Denote these, in increasing order, by
\(q_1,\ldots,q_4\). Choose the two smallest true cofactors. The
third is in a single actual unit AP modulo the fixed factor of
the fourth, because the fixed factors are coprime across the four
reduced slots and to \(g,f\). The original linear relation then
determines the fourth. The AP count is at most
\(H^{[q_3+q_4-1]_+/3+o(1)}\): if the index length is at least one,
mark with a true smooth divisor at that scale (a unit at the
modulus), and below that length there is at most one term. Thus
the total exponent is at most
\(\max(q_1+q_2,w-1)/3+o(1)\le w/6+o(1)\).
The node operator norm gains \(H^{-w(\beta-2/3)/8+o(1)}\)
over \(\sqrt R\).

## 3. The uncoloured near-total edge

If there is no medium edge, every remaining vertex has exactly
one edge of weight \(>2\): its total mass is \(4-o(1)\), at
most \(4\), and its degree is at most \(2s-1\). Choose \(\eta\)
small enough that its other edges cannot supply the total.
The edges of weight \(>2\) are a mutual matching, and the total
light mass at a vertex is \(O_s(\eta)\).

Consider one of these pairs. If its vertices are on the same
multiplicative side, reverse the two time orders of the second
word for this comparison only. The legal owner tables now
match numerator to numerator and denominator to denominator.
With eight genuine owner factors in the two tables
\(\left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)\),
\(\left(\begin{smallmatrix}P&Q\\U&V\end{smallmatrix}\right)\), the
two actual equalities are
\[
\begin{aligned}
 c_1 AB-c_2 CD-c_3 PQ+c_4 UV&=0,\\
 d_1 AC-d_2 BD-d_3 PU+d_4 QV&=0 .
\end{aligned}                                                    \tag{2}
\]
Here the positive coefficients are the actual gcds times light
remainders, all \(\le H^{O_s(\eta)+o(1)}\). They have a menu
of size at most \(H^{O_s(\eta)+o(1)}\), which is charged.
The eight owner factors are pairwise coprime: even two entering
the same root cannot share a prime in this squarefree stock.

In each table the two row products and two column products
have height \(H^{1+O_s(\eta)+o(1)}\). Thus its larger diagonal
has parallel factor heights \(H^{\alpha+O_s(\eta)+o(1)}\)
(first table), or \(H^{\gamma+O_s(\eta)+o(1)}\) (second table),
where \(\alpha,\gamma\in[1/2-O_s(\eta)-o(1),1]\). The other
pair in each table is short, of complementary exponent.
This choice can be made in the real dyadic box. Freeze all
short factors to view (2) as two linear equations in the four
long ones. Write \(\Delta_1,\Delta_2\) for the determinants of
the two blocks of long columns. In either diagonal choice a
determinant is, up to sign, a difference of positive small
coefficients times the squares of the two short entries.
The slope of both long columns (second equation coefficient over
first) is positive in the straight choice and negative in the
crossed choice.

First suppose both determinants are nonzero. Record their actual
sizes in the form
\[
 |\Delta_1|=H^{2(1-\alpha)-\nu_1+O_s(\eta)+o(1)},\qquad
 |\Delta_2|=H^{2(1-\gamma)-\nu_2+O_s(\eta)+o(1)}
\]
by subtracting the logarithm of the determinant-bin scale from twice
that short-pair exponent. One has \(\nu_i\ge-O_s(\eta)-o(1)\).
Exchange the blocks if necessary so that \(\nu_2\le\nu_1\).
Choose the first short pair. Its ratio belongs to a true interval
of width \(H^{-\nu_1+O_s(\eta)+o(1)}\) about the positive square
root of the appropriate coefficient ratio. Consequently the
determinant of any two such pairs has size at most
\(M=H^{2(1-\alpha)-\nu_1+O_s(\eta)+o(1)}\), enlarged by a fixed
constant and floored at one. Mark each genuine pair with actual
smooth divisors of its coordinates whose product exceeds \(M\)
and is at most \(yM\), or with the whole pair if its product
does not reach that threshold. For fixed marks the residual
determinants vanish (they are integers of absolute size below
one); positivity and primitivity leave at most one residual
pair. The actual marker-product menu, including its divisor
splits, costs \(H^{(2(1-\alpha)-\nu_1)/3+O_s(\eta)+o(1)}\).
The nonzero determinant ensures floor saturation only changes
the exponent by the displayed error. In a wide window one may
also use the ordinary product-height count.

Let \(d\) be the gcd of all \(2\times2\) minors of the combined
column matrix. Enumerate it among the true divisors of the
known nonzero \(\Delta_1\). One mixed minor places the second
short pair in a homogeneous integer lattice of index at least
\(d/H^{O_s(\eta)+o(1)}\). For example in the two straight
choices the minor from the first long column in each group is,
up to sign, \(c_3d_1 CP-c_1d_3 BQ\); with other choices the
short coordinates may be interchanged. The coefficients share
at most the small coefficient product since the first short
pair is coprime. The rectangular version of the
[primitive smooth origin cap](polylog-friable-energy-balanced-plane-height.md#2-a-uniform-true-cap-through-the-origin-even-at-bn)
counts a primitive smooth pair in a box \(X\times Y\) in an
index-\(m\) lattice by \(H^{o(1)}(1+XY/m)^{1/3}\).
Indeed first bin the two actual index-supported coordinate
parts. Dividing them reduces the index by at most their product
and the remaining coordinates are units. Split off true unit
short factors to make the residual box determinant smaller
than the resulting index, then use primitive uniqueness.
This argument uses the product of the two box widths, not a
balanced-shape assumption. It pays the second short pair with
\(H^{2(1-\gamma)/3+O_s(\eta)+o(1)}d^{-1/3}\); here
\(d\le|\Delta_2|\), so saturation is harmless.

With the shorts fixed, the lattice for the first long pair to
admit an integer second pair has **exact** index \(|\Delta_2|/d\):
the combined column image has index \(d\) by Smith normal form,
and the second block image has index \(|\Delta_2|\). The same
primitive cap for the first long pair, with the second then
forced, gives
\(H^{(2(\alpha+\gamma-1)+\nu_2)/3+O_s(\eta)+o(1)}d^{1/3}\).
One must not assume the free coordinates are units at this
index before the actual divisor split. Saturation also causes
only the displayed error since \(\alpha+\gamma\ge1-O_s(\eta)-o(1)\)
and \(\nu_2\ge-O_s(\eta)-o(1)\).
The \(d\)-powers cancel, giving exponent
\((2-\nu_1+\nu_2)/3+O_s(\eta)+o(1)\le2/3+O_s(\eta)+o(1)\).

If just one determinant is zero, its two primitive shorts are
small: their squared ratio is a ratio of the small coefficients.
After fixing the other shorts, elimination of the rank-one
group puts the other primitive long pair on a homogeneous line,
so there is at most one such pair. In the rank-one group one
real smooth long variable is still free, and the other is
forced. The cost is bounded by \(H^{2/3+O_s(\eta)+o(1)}\):
the other two shorts cost at most \(H^{1/3+O_s(\eta)+o(1)}\),
and one long variable at most \(H^{1/3+o(1)}\).
If both determinants are zero, both short pairs are small,
and rank two forces each primitive long pair onto its own
kernel line. In rank one a mixed straight/crossed choice is
impossible by the signs of the column slopes. Both straight
choices give proportional **physical** words, hence identical
words by global primitivity. Both crossed choices instead give
proportionality after swapping the two physical shores, which
reverses the canonical sign of \(h\). For a same-side match
the preliminary time reversal has changed the sign of \(k\),
which also precludes straight proportionality. The only
remaining rank-one case was removed by opposite-word
cancellation.

We have bounded the true pair together with its allocations by
\(H^{2/3+C_s\eta+o(1)}\) for some constant \(C_s\) depending only
on the fixed order bound. Collapsing even one mutual heavy
edge replaces the two Frobenius factors (baseline \(R\)) by
this upper bound on the collapsed tensor's positive mass.

## 4. Fixed-order margin and limitation

Put \(b=\beta-2/3>0\). Choose fixed \(\eta>0\) with
\((2s-1)\eta<1\) and \(C_s\eta<b/4\), taking \(C_s\) for all
orders up to \(s\). The medium-edge norm saves
\(H^{-\eta b/8+o(1)}\); the collapsed heavy pair saves at
least \(H^{-3b/4+o(1)}\) relative to \(R\).
For example \(\delta_s=\eta b/16\) works for sufficiently large
\(H\). At a leftover order \(t\), the same choice bounds the
uncancelled contribution by \(R^t H^{-\delta_s}\); reinsert
the at most \(s-t\) literal matched pairs at cost
\(O_s(R^{s-t})\), proving (1).

This extends the [older four-colour word moments](polylog-friable-energy-whole-word-ratio-moments.md)
by treating the true \(2\times2\) redistribution of a near-total
owner edge rather than assuming it sends every factor to the
same physical slot. It gives neither a useful growing-order
estimate nor cancellation for a principal or a source-adaptive
character. The applications would still have to retain the
actual common \(h\) and its missing-modulus weights; generic
multiplicative moments alone do not estimate that positive
S01 receiver.
