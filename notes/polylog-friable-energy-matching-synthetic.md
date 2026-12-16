# Double-matching rows: which missing information is genuinely arithmetic?

2026-12-16 UTC. The original global smooth additive-energy target is
**open**. Section 1 is a growing synthetic integer model, not a
counterexample on the complete smooth stock. Section 2 is a
separate positive graph source on the genuine stock.

## 1. Both orientations can match at polynomial height under AP caps

Use the notation of the [dormant-prime potential](polylog-friable-energy-dormant-box-potential.md).
Put \(L=\log T\), \(y=L^{3/2}\), \(p\asymp y/2\), and choose a product
\(n=T^{\nu+o(1)}\) of distinct primes in \((p,y]\), for any fixed
\(\nu<1\). The number needed is asymptotic to \(\nu L/\log p\),
within the available prime bank, and at \(\lambda=p^{1-\beta}\)
this tag has weight \(T^{\nu(1-\beta)+o(1)}\).

Choose two disjoint banks \(R_U,R_V\) of random unit classes
modulo \(n\), each of size \(n^{1/3+o(1)}\). Disjoint banks are
obtained by partitioning a single randomly ordered sample.
In each \(r\in R_U\), put the actual new roots \(x=pd\)
in a short band near \(0.65T\), with \(d\) a \(p\)-unit,
using step \(p^2n\) and a full base-8 digit set \(U\)
with digits \(\{0,1\}\). Put \(a=x+n\). In each \(s\in R_V\)
choose an old root \(b\) near \(0.80T\), with \(b,b+n\)
both \(p\)-units, using the same step and a full digit set
\(V\) with digits \(\{0,3\}\). Put \(c=b+n\).
To make all physical roots even, choose even anchors and replace
the step and every translate \(\pm n\) below by twice that size;
this has no exponent cost. We describe the unscaled construction. A constant
fraction of the band suffices. The old stock consists exactly
of the short \(d\)'s and the high \(a,b,c\)'s. Adjoining their
multiples by powers of \(p\), restricted to height \(T\),
adds exactly the intended \(x\)'s: high old roots are already
greater than \(T/p\) and each \(p^2d>T\).

For every \(x,b\) there is the actual word \(a+b=x+c\) and
\(n\mid a-x\). Moreover \((x,a)=(b,c)=1\) in the unscaled version:
they divide \(n\) and each residue is a unit. In the even
version both gcds are \(2\), by the corresponding division
of both roots and their shift by \(2\). The four-root common gcd is thus
either \(1\), or \(2\) including the harmless parity factor.
For its difference matching row, an alternative new \(x'\)
must be in the same class \(r\), so \(x'-x\) is in
\(p^2n(U-U)\) (or twice this for even roots). The alternative
old partner is in the same high band and residue \(s\), so
belongs to the \(b\) or \(c\) stock in that class.
The cross shift \(\pm n\) is excluded modulo \(p\), and
without it equality would require a common difference in
\(U-U\) and \(V-V\), possibly with reversed sign. Their
intersection is \(\{0\}\): compare the leading nonzero
balanced base-8 digit in the difference of such expansions;
the absolute lower-digit sum is at most \(4(8^j-1)/7<8^j\).
For the sum matching row the same check has the opposite
sign and uses the other partner. Hence every displayed
word has both new/old rows singleton. The count is
\(T^{2/3+o(1)}\) and its normalized tagged size grows
polynomially whenever
\(\nu>(\beta-2/3)/(1-\beta)\).

The usual AP occupancy does hold in this model. In a
progression of \(K\) consecutive terms with step \(d_0\ne0\),
write \(g=(d_0,n)\). Up to \(n/g\) steps, the progression
visits distinct residues. A random bank of unit residues
has at most \(T^{o(1)}(1+K n^{-2/3+o(1)})\) of them,
which is \(\ll T^{o(1)}K^{1/3}\). For \(K\ge n/g\), its
reachable coset contains at most
\(T^{o(1)}(1+n^{1/3+o(1)}/g)\) selected residues. In each
there are at most \(T^{o(1)}(1+(Kg/n)^{1/3})\) digit
points. The product is \(\ll T^{o(1)}K^{1/3}\).
The uniform class counts follow from hypergeometric
tails and a union bound over polynomially many AP and
coset specifications after intersection with \([1,T]\);
\(\varphi(n)=n^{1-o(1)}\). For the digit cap itself, if
the step in the digit coordinates has 2-adic valuation
\(v\), choose the least \(J\ge\lfloor v/3\rfloor+1\)
with \(2^{3J-v}\ge K\). The AP is injective modulo
\(8^J\); its first \(\lfloor v/3\rfloor\) base-8 digit
positions are fixed, leaving at most
\(2^{J-\lfloor v/3\rfloor}\ll K^{1/3}\) allowed residues.
Intersecting a progression with the anchor lattice just
takes a subprogression. Multiplication by \(p^{-1}\)
permutes the class/count tests for the short \(d\)'s.

### The obstruction may survive height maximization

Choose \(R_V\) to be larger than \(R_U\) by \(p^C\)
for a sufficiently large constant \(C\), with all classes
using \(2^j\) digits, \(j\asymp\log T\).
The random banks can simultaneously have
\(o(|R_i|^2)\) non-permutation residue additive words:
expectation is
\(n^{o(1)}O(|R_i|^4/n+|R_i|^3/n)\), because coefficients
\(1,2\) are units modulo the odd \(n\). Markov and the
strong uniform AP tail bounds allow one choice.
Each complete digit class has energy \(6^j\).
Each fixed digit point belongs to \(3^j\) additive words
with that point in a prescribed slot (one binary digit
at a time), so for any within-class subset \(Z\),
\(E^+(Z)\le |Z|3^j\).

By paired-difference Cauchy, the permutation-class energy
in any prefix of one role is at most
\(2(\sum_r E^+(Z_r)^{1/2})^2\); four-factor Hölder bounds
the non-permutation residue words by \(o(|R_i|^2)6^j\).
The complete \(b\)-stock has energy at least
\(|R_V|^2 6^j\) from the parallel class-pair differences.
For \(H\) below the high \(b,c\) band the old-stock envelope
\(\max_H E^+(S_{\rm old}\cap[1,H])/H^\beta\)
is strictly smaller than its value at height \(T\):
the \(d,a\) energies cost \(O(|R_U|^2 6^j)\);
once nonempty their height is at least a constant times
\(T/p\), and \(p^C\) overwhelms the height penalty.
At a maximizing prefix, fewer than \(n\) physical
height units of \(b\)'s can lack their companion \(b+n\);
there is at most one such digit per class and that thin
piece has energy \(O(|R_V|^2)\).
The \(c\) prefix is exactly the translate of the complete
part of the \(b\) prefix. The \(L^4\) triangle inequality
and the lower envelope then imply that this retained
complete part has energy \(\gg |R_V|^2 6^j\).
The within-class endpoint estimate and the residue bounds
give
\(E^+(Z)\ll |R_V| |Z|3^j+o(|R_V|^2)6^j\)
for this complete part. It therefore still has
\(\gg |R_V|2^j\) points. The \(x,a\) roles are all below
this high band, so the same original matching exponent
is retained at the maximizing prefix. This defeats an
AP-only height-envelope estimate, not the actual smooth case.

### Even long private *old* factors alone do not eliminate it

For example set \(\nu=0.90,\ \kappa=0.04\), and give
\(x,a,b,c\) pairwise disjoint prescribed old smooth marks
\(m_X,m_A,m_B,m_C=T^{\kappa+o(1)}\) formed from primes in
a fixed top old band below \(p\). Impose
\(x=0\bmod m_X,\ x=-n\bmod m_A\) and the analogous
congruences on \(b\) with marks \(m_B,m_C\).
The actual new rows still extend by \(p\) from \(d=x/p\).
Use CRT anchors with steps respectively
\(p^2n m_Xm_A\) and \(p^2n m_Bm_C\), retaining
\(T^{(1-\nu-2\kappa)/3+o(1)}\) digits in each class.
Here \(2\kappa<1-\nu<4\kappa\). Without the cross
translate \(\pm n\), the first nonzero difference
matching the other lattice would require an index
difference at least \(m_Bm_C\), exceeding the entire
index range in the first lattice. The \(\pm n\) shifts
are still excluded modulo \(p\). Anchors can be shifted
uniformly within each permissible step lattice along
a fixed band of polynomial length. That step is a unit
at each foreign marked prime, so the fraction of
digits meeting any such prime is \(o(1)\) in expectation:
there are \(O(L/\log L)\) foreign primes of size
\(\asymp p\). Choose anchors and delete these few digits.
Within a pair the foreign unit condition is automatic
from the gap \(n\). Deletion keeps \(1-o(1)\) of the
points in every class and costs \(o(6^j)\) of each
same-role paired class energy by the digit endpoint count.
The preceding AP and height-envelope arguments are
unaffected. The true matching count with its tag is
now \(T^{2/3-4\kappa/3+\nu(1-\beta)+o(1)}\), still
above \(T^{3/4}\) at \(\beta\uparrow 3/4\).
Remaining unmarked cofactors are not asserted to be
smooth. Availability of honest long factors in every
slot is therefore not a substitute for using the
full cutoff and the genuine divisor closure.

## 2. Genuine intermediate labels do give new same-stock cycles

In the real smooth stock, fix the actual \(p\) and
the old root \(a\). Make a simple bipartite graph on
old physical root copies, with edge \(b\to c\) when
\(k=c-b=a-pd\ne0\) occurs in a simultaneous matching
word on a label \(n\mid k\). Fix one eligible label per
edge after recovering \(d\) from \(p,a,b,c\).
The discarded label multiplicity is \(T^{o(1)}\) by the
ordinary divisor bound. On a fixed label, the graph is
a matching: with \(c\) fixed the difference row fixes
the mixed pair, and with \(b\) fixed the sum row does.
The exact shift \(k\) is independently a proper edge
color. When \(\beta\)-scale tagged mass is concentrated
at \(n=T^{\nu+o(1)}\), some \((p,a)\) graph has average
degree at least
\(T^{\beta-2/3-\nu(1-\beta)-o(1)}\):
divide by tag weight, the subpower prime count, the at
most \(T^{1/3+o(1)}\) choices of \(a\), and the at most
\(2T^{1/3+o(1)}\) role vertices.

If \(\nu<(\beta-2/3)/(1-\beta)\), choose fixed \(j\)
so the average degree dominates the vertex count to
the \(1/j\). Apply [Janzer, Theorem 3.1](https://arxiv.org/abs/2006.01062).
Take the forbidden edge relation to be equality of
either label or exact shift. At any vertex a fixed
reference edge then conflicts with at most two neighbors.
One may also forbid equal physical values between the
two vertex copies; that conflict has at most one such
neighbor. Thus one gets a simple true \(2j\)-cycle
with all labels and all exact shifts separately distinct
and all physical vertices distinct. Its alternating
integer sum both telescopes as a sum of differences
and cancels the fixed value \(a\); consequently it
also gives the exact relation
\(\sum_{\mathrm{cycle}}(-1)^i d_i=0\)
on the corresponding short smooth roots, with all
\(d_i\) distinct. This is a same-stock positive witness,
not a signed bound on its possible multiplicity.
Distinct labels do not guarantee pairwise coprime
labels; no artificial independence of their factors
is used.

There is also a small unconditional extension of the
low-label paid sector. If for a fixed \(n\) the actual
old \(b,c\) lie in a raw residue fiber of occupancy at most
\(D\), there are at most \(D\) choices of \(c\) for each \(b\).
For each such pair the nonzero true \(k\) has at most
\(T^{1/3-\eta_{\rm gap}+o(1)}\) mixed representations
by the [uniform genuine difference bound](polylog-friable-energy-inverse-bootstrap.md).
Its contribution summed over labels of size \(T^\nu\)
is bounded by
\(T^{2/3-\eta_{\rm gap}+\nu(4/3-\beta)+o(1)}D\).
For \(D\le T^{\eta_{\rm gap}/2}\) this pays past the
former \(1/7\) low-label threshold as \(\beta\) approaches
\(3/4\). It does not pay intermediate or dense raw
fibers. A next test is to use the actual smoothness of
every \(b,c,d_i\) in the rainbow cycle above, or of all
unmarked cofactors in the high-label sector, in an
upper which cannot be duplicated by the synthetic model.


## 3. A high-label graph when the true opposite gap multiplicity is thin

There is a different genuine source in a high label bin
\(n=T^{\nu+o(1)}\), applicable when the original **whole**
fixed gap \(k\) has at most \(T^\sigma\) opposite old-pair
representations (not just a singleton in one residue row).
If such words carry tagged mass \(T^{\beta-o(1)}\), then
after choosing one real \(p\) make the bipartite graph
between physical old \(a\) and physical marked \(pd\)
with edge \(k=a-pd\ne0\). Each edge forgets at most
\(T^{\sigma+o(1)}\) old partners and labels, by the genuine
gap multiplicity and the divisor bound on \(k\).
Choose one actual label per edge. For that label, at any
vertex at most \(T^{(1-\nu)/3+o(1)}\) neighbors are possible
by the true AP cap and the unit \(p\bmod n\).
A greedy matching thinning within each color loses at most
twice its maximum label degree. The signed exact \(k\)
is already a proper second edge color. The resulting
graph has average degree at least
\[
        T^{(\beta-2/3)(1+\nu)-\sigma-o(1)}.
\]
If this exponent is positive, the same Janzer conflict
theorem gives a bounded-length even cycle with all
labels \(n_i\) and shifts \(k_i=n_i j_i\) separately
distinct. The actual relation is
\(\sum_i(-1)^i n_i j_i=0\), with \(|j_i|\ll T/n_i\);
each edge can still name its genuine original four-root
witness. No independence or coprimality of labels and
no signed cancellation of this stock are asserted.
This compensates for the low-\(\nu\) threshold of the
fixed-\(a\) graph on this separate thin-gap sector.

In a dyadic physical stock, even an arbitrarily high
label is cheaply paid when \(|k|\) is within \(H\) of the
maximum physical gap in the window. Its four roots are
then in the boundary strips of width \(O(H)\), so three
free original coordinates cost \(H\,T^{o(1)}\); the
last root is forced and the tag has divisor-many choices.
The budget is \(H\,T^{\nu(1-\beta)+o(1)}\), which saves
near \(\nu=1\) for \(H\le T^{2\beta-1-\epsilon}\).
This does not pay a generic gap comparable to \(T\).
