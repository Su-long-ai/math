# Exact weighted multiplicative moments of actual fixed-gap ratios

2026-12-15 UTC. **A literal CRT packing theorem on real pair
and rectangle rows. It does not bound their unrestricted
additive-energy supply.**

Fix a height bound \(T^{O(1)}\), an integer \(r\) independent
of \(T\), literal nonzero gaps \(h_i\), and true integer
pair stocks in slots \(i=1,\ldots,r\):
\[
 (a_i,b_i)=(x_i,x_i+h_i),\qquad (a_i,b_i)=1.
\]
Give each endpoint a dyadic range; the two ranges need not
have the same height. A stock can be any subset of that
actual row. Write \(u_i=a_i/b_i\) and give its pairs weights
\(w_i\). For any fixed signs \(\epsilon_i=\pm1\) and actual
nonzero rational \(\lambda\) of polynomial height,
\[
 \sum_{\prod_{i=1}^r u_i^{\epsilon_i}=\lambda}
                 \prod_{i=1}^r |w_i(a_i,b_i)|
                       \ll T^{o(1)}\prod_{i=1}^r\|w_i\|_2.        \tag{1}
\]
The implied subpower is uniform in the gap vector, the
specified RHS and the actual stocks. No smooth count
estimate is needed for (1). Smoothness is needed to connect
these rows to the separate additive problem.

## 1. Match genuine prime factors and reverse the actual order

It suffices first to count unweighted stocks with sizes \(R_i\).
Expand the rational equality as a positive integer product
equality (a negative RHS has no solutions here).
The primitive endpoints in each slot have no common prime.
Attach the reduced numerator and denominator of \(\lambda\)
as one already known auxiliary vertex, with the proper
opposite orientation. For each prime match its occurrences
across the two sides of the product equality. Assign each
occurrence to an edge between the two endpoint vertices
owning it. There is no self edge on any primitive pair.
Prime exponents can split across distinct edges; the product
of the factors attached to an endpoint is exactly that
endpoint. The auxiliary vertex is always known.

Dyadize the sizes of all directed edge factors, with
\(T^{o(1)}\) possible boxes since their number is fixed.
Fix a forward ordering of the genuine slots and consider
also its reverse, leaving the auxiliary vertex already
known in both. Upon revealing slot \(i\), the factors from
earlier slots or the auxiliary vertex are actual divisors
of known integer endpoints. There are only \(T^{o(1)}\)
possible choices by the ordinary fixed-order divisor bound.
Their products on the two endpoints of the new slot are
coprime because the two physical endpoints are primitive.
They impose \(x_i\equiv0\bmod A\),
\(x_i\equiv-h_i\bmod B\). Thus the incoming modulus is
exactly \(AB\), and the allowed anchor interval has length
at most the smaller of its two dyadic endpoint scales.
The cost is at most \(T^{o(1)}\) times the smaller of the
actual \(R_i\) and the literal integer progression bound.

The products of the forward and reverse incoming moduli
are at least \(a_i b_i\); edges to the auxiliary vertex
can only increase this product. At least one incoming
modulus is therefore at least the smaller endpoint scale,
up to a constant depending only on the number of edge bins.
Its choice cost is \(T^{o(1)}\) regardless of the true
residue assignment. In the other order use \(R_iT^{o(1)}\).
Multiply the two bounds for the entire box, and choose the
smaller one; the result is \(T^{o(1)}\prod_iR_i^{1/2}\).
The use of dyadic boxes means the bounds for either order
are decided before knowing which literal word occupies it.
Normalize the weighted \(\ell^2\) norms to one, truncate
weights below \(T^{-C}\) with \(C\) larger than the fixed
total counting exponents, and dyadize the remaining weights.
Cauchy over the logarithmically many bins gives (1).

The use of CRT is on actual endpoints. In particular the
argument does not replace the two roots by unrelated modular
coordinates or assume the overlap edges are pairwise
coprime across different vertices.

## 2. Exact diagonal size and its native-character boundary

For the same primitive \(h\)-stock \(\mathcal U_h\) on
all slots, (1) gives
\[
 E_s^\times(\mathcal U_h)\ll_s T^{o(1)}|\mathcal U_h|^s
                    \quad(s\ \text{fixed}).
\]
It allows arbitrary weights and different fixed \(h_i\).
On the amplified stock with actual gaps \(q h\) for
subpower-many \(q\)'s, expansion over labels costs a
subpower by Cauchy and still gives the diagonal exponent
on the same primitive ratio inventory.

For ordinary primes \(p\asymp P=T^\rho>y\) and actual smooth
endpoints, complete character orthogonality yields this
genuine averaged upper on a fixed row:
\[
 \mathbb E_{p,\chi}
   \left|\sum_{u\in\mathcal U_h}w(u)\chi(u)\right|^{2s}
 \ll T^{o(1)}
  \big(\|w\|_2^{2s}+P^{-1}\|w\|_1^{2s}\big).
\]
For unequal rational products the crossed numerator is
nonzero of polynomial height, and its prime divisor count
in the bank gives the \(P^{-1+o(1)}\) term. At a **native**
prime \(p\mid h\) every unit ratio is one, and the
\(\|w\|_1^{2s}\) signal is exactly at the single-modulus
floor. Removing that floor would not be valid. Alternatively
a sufficiently deep genuine modulus \(q=|h|^j\) makes all
product orthogonality exact once \(q\) exceeds the integer
cross-product heights. Still the low-conductor characters
through \(h\) are all trivial on the ratios, and their
fraction \( |h|^{1-j}\) can be too small to use.

One may attach the genuine Newton tags
\((h,h^2,\dots,h^s)\) to actual primitive smooth pairs.
Exact additive orthogonality in the tags forces the same
\(h\)-multiset; then (1) gives mixed additive-multiplicative
\(2s\)-moment at most \(T^{o(1)}(\sum_h|\mathcal U_h|)^s\).
This is an actual positive bound on the tagged nested
moment, not a bound on the magnitude of the single
unweighted \(h\)-mass in the original energy.

For \(s=2\) a concrete algebraic view is also useful.
For \(\lambda=m/n\ne1\), a true quotient
\[
 \frac{a(c+h)}{c(a+h)}=m/n
\]
implies
\[
 ((n-m)a-mh)((n-m)c+nh)=-mn h^2 .
\]
Each prescribed nontrivial quotient has only divisor-many
physical owners on a fixed row. If the two physical pairs
are primitive, \(h\mid(m-n)\), so allowing the actual \(h\)
to vary still costs only a subpower number of possibilities.
That observation alone is not a relative distribution
estimate at source-adaptive native moduli.

## 3. Strict spread on genuine fixed two-gap rows

A fixed rectangle row has true roots
\((x,x+h,x+k,x+h+k)\), of height comparable to \(T\), all
four pairwise coprime. For this strict version keep exactly
that primitive hypothesis. Take the physical score
\[
             z(x)=\frac{P_x}{Q_x}
              =\frac{x(x+h+k)}{(x+h)(x+k)},\qquad P_x-Q_x=-hk .
\]
Use the same ownership proof with four endpoints at a
vertex. All incoming factors from its four actual roots
are pairwise coprime, so they prescribe one literal CRT
class of the same single anchor \(x\). Each vertex now
has total log mass \(4\log T+O(1)\).
If one vertex has no variable-vertex edge of combined mass
greater than \((3-\epsilon)\log T\), it can be made cheap in
**both** the forward and the reverse bound, giving an extra
factor \(R_i^{-1/2}\) beyond (1).
Indeed fixed auxiliary edges can only help both bounds.
If their mass is \(B\le1+c\) in units of \(\log T\), choose
a subcollection of variable neighbors with mass between
\(1+c-B\) and \(3-c\), where \(c<\min(\epsilon/4,1/4)\).
A single edge in this range works, and if all edges are
smaller than the lower threshold, greedily add until
reaching it, stopping below \(2(1+c-B)\).
If \(B>1+c\) there is nothing to choose.
Order the chosen neighbors before the vertex. With a fixed
margin, the two combined incoming moduli have height
greater than \(T\) in the two orders. A label box rather
than exact edge heights determines the choice after
decreasing the fixed margin. No other vertex's paired-order
bound is worsened.

In a single actual \((h,k)\) row with \(|hk|\ge T^{1+\delta}\),
distinct vertices automatically have no dominant edge.
For quotient roles, the possible overlap between the two
same numerator and denominator shores is at most \(O(T^2)\):
\(\gcd(P_x,P_z)\) and \(\gcd(Q_x,Q_z)\) are coprime and both
divide the same nonzero \(P_x-P_z=Q_x-Q_z\).
Here \(P_x\) is strictly increasing in the positive
endpoint range (\(P_x-P_z=(x-z)(x+z+h+k)\)).
For product roles, the coprime overlap factors
\(\gcd(P_x,Q_z)\) and \(\gcd(Q_x,P_z)\) have product \(G\).
Every factor of \(P_xQ_x\) is coprime to \(hk\), since a
prime shared with \(h\) or \(k\) would divide a second
endpoint of this same primitive rectangle. Also
\(G\mid P_xP_z-Q_xQ_z\ne0\), whose absolute value is
\(O(T^4)\) and is a multiple of \(hk\).
Thus \(G\ll T^4/|hk|\ll T^{3-\delta}\).
An identical opposite-role vertex is the trivial matching;
cancel such pairs before applying the strict bound.
Therefore for a fixed \(s\), the truly nonmatching part of
\(E_s^\times\) on an unweighted, fixed, long-area primitive
rectangle row of size \(R\) is \(O(T^{o(1)}R^{s-1/2})\).
The diagonal part has the ordinary \(s\)-multiset count.

This is a genuine strict theorem in a true two-gap row.
Large unrestricted additive energy does not imply any such
row is large: its physical rectangles can be distributed
over many different \(h,k\). Allowing variable \(k\) can
reintroduce genuine cyclic swaps, for example
\((u_a/u_b)(u_c/u_d)=(u_a/u_d)(u_c/u_b)\) on a fixed \(h\)-row.
No strong source-to-receiver transfer is asserted.


## 4. High energy and the AP cap do not force a large two-gap cell

This last comparison is **synthetic and not smooth**.
For odd \(p\), take the graph \(B\subset\mathbb F_p^3\)
of a nondegenerate anisotropic quadratic form on
\(\mathbb F_p^2\). It has \(p^2\) points.
The true field parallelogram condition is that the
two plane shifts \(H,K\) are orthogonal for the
associated bilinear form. There are \(p^{5}+O(p^4)\)
ordered rectangles; the cases \(H=0\) or \(K=0\)
cost \(O(p^4)\). If both are nonzero they are
independent (anisotropy). Conditional on their full
three-coordinate shifts, the two linear first-difference
equations determine the plane anchor uniquely.

Lift the three coordinates to \([0,p)\cap\mathbb Z\).
Exactly equal field pair sums split into at most eight
possible literal lift sums per residue. Cauchy retains
at least an eighth of the field energy, so the
integer lift has \(p^{5+o(1)}\) energy with only
\(O(1/p)\) of its proper words degenerate in that block.
Tensor \(r\) copies with \(r\to\infty,\ r/p\to0\).
This yields \(p^{2r}\) points and \(p^{5r+o(r)}\)
literal energy. A \(1-o(1)\) fraction of the energy
has independent shifts in every coordinate block;
each such fixed full pair of difference addresses
has exactly one anchor.

Take \(T=p^{(5/\beta)r}\) for any fixed
\(3/4<\beta\le5/6\), rounding the ambient height.
A random integer linear embedding with independent
coefficient ranges of length \(T/O(rp)\) and
independent translation inside one target dyad
preserves all the required literal addresses and
relations simultaneously. Indeed a fixed nonzero
integer relation with \(O(p)\) coefficients has
probability \(T^{-1+o(1)}\) to vanish after exposing
all but one nonzero coordinate. There are
\((O(p))^{3r}=T^{3\beta/5+o(1)}\) such relation
vectors, which is smaller than \(T\).
The image has \(T^{2\beta/5}\) points, \(T^{\beta+o(1)}\)
energy, and still has singleton two-gap cells for
\(1-o(1)\) of that energy.

It can simultaneously have the genuine-looking
AP occupancy bound \(T^{o(1)}J^{1/3}\) on every
\(J\)-term integer progression. An affine \(j\)-plane
in the full digit grid contains at most \(p^j\)
integer grid points by choosing its pivot coordinates.
Thus any hit set of size \(M\gg p^k\) contains
\(\gg M^k\) affinely independent ordered \(k\)-tuples.
Fix any actual AP and such an address tuple. The
probability of all \(k\) hits is at most
\(T^{o(1)}(J/T)^k\), by conditioning outside \(k\)
independent affine pivots (allowing the translation).
Since \(p^{2r}\le T^{1/3}\) and \(J\le T\), the first
moment proves that occupancy \(>T^\epsilon J^{1/3}\)
has probability \(T^{-k\epsilon+o(1)}\). Choose
fixed \(k>4/\epsilon\) and union over \(O(T^3)\)
progressions. Let \(\epsilon\to0\) by a sufficiently
slow diagonal sequence. All of this holds in one
dyad; the translation can avoid the true smooth set
outright, since its expected intersection with this
image is at most \(T^{-1/3+o(1)}\).

If \(\beta<5/6\), an independent density-\(T^{-2/3}\)
random filler in the same dyad restores
\(T^{1/3+o(1)}\) cardinality. It obeys the same
AP cap by Chernoff and a union bound, with energy
\(T^{2/3+o(1)}\) by its expectation, including the
literal diagonal. Mixed words with at least one
filler entry are \(o(T^\beta)\) by Hölder in the
real Fourier energy; they can contaminate at most
that many old singleton cells. Removing any true
smooth roots from the filler does not change these
conclusions. Thus AP occupancy, the global exponent
and the actual fixed two-gap geometry alone cannot
provide the desired large-cell supply.
