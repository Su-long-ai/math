# Cross-book difference overlap with the same actual native derivative

This is a local exact saving in the [genuine fourth books](polynomial-native-theta-and-fourth-books.md).
Equal native derivatives give an absolute pooled overlap
bound. Different derivatives give a genuine affine lattice;
a binary quadratic norm bounds all but divisor-many gap
pairs at divisor cost. A single line occurs only at shorter
physical scales. The generic target-scale upper remains open.

Let \(f(X)=X^3+kX\) be a fixed monic depressed cubic
on the common nonzero-sign injective piece.
Write \(M\asymp n^2\), \(r\asymp n^{1/2+\beta}\) with
fixed \(\beta>0\), so \(r^4\gg M\) with power margin.
Book \(j\) has an actual short endpoint score \(\Lambda_j\)
and two true \(c\)-pools \(C_{j,+},C_{j,-}\) in one
literal \(r^2\) cell \(b_j\bmod r^2\), as in (4) of
the linked note. Its long-score difference set is
\[
       I_j=\{\Lambda_j-f(c_+)+f(c_-):
                          c_\pm\in C_{j,\pm}\}.
\]
Each pool pair is disjoint within its book.
Put \(t_j=\max(|C_{j,+}|,|C_{j,-}|)\).
No assumption about the other book's overlap of
actual roots is made.

Suppose
\[
            f'(b_1)\equiv f'(b_2)\pmod {r^2},
            \qquad r\nmid f'(b_1).
\]
If the real \(\Lambda_1\ne\Lambda_2\), then
\[
             |I_1\cap I_2|\ll M^\eta\min(t_1,t_2),        \tag{1}
\]
even counting the full four actual \(c\)-choices
rather than distinct scalar differences. If
\(\Lambda_1=\Lambda_2\), the same estimate holds
off the exact repeated ordered \(c\)-chord.
This includes the case of a single actual cell
and for pure cubic unit cells allows their
opposite classes modulo \(r^2\).

Indeed an overlap forces real
\(Z=\Lambda_1-\Lambda_2\) as the signed scalar
closure of the four genuine \(c\)-roots.
Write their signed ordinary closure as \(w\);
both \(Z,w\) are multiples of \(r^2\).
Expanding each root around its literal cell
representative yields
\[
              Z/r^2\equiv f'(b_1)\,w/r^2\pmod {r^2}.
\]
Because the derivative is a unit, \(w\) is
specified modulo \(r^4\) and \(|w|\ll M\),
thus has at most one actual value for large \(M\).
All distinct \(c\)-outputs at this fixed \(Z,w\)
are completed by exposing one actual root from
the smaller book. In signed square coordinates
\(Z=f(a)+f(d)-f(b)-f(c)\),
\(w=a+d-b-c\), the exact identity is
\[
                 Z-f(a)+f(a-w)=3(b+c)(d-b)(d-c).
\]
The right side is nonzero by the common sign
and genuine distinctness; its factors determine
the other three roots up to divisors.
A repeated root across books is also harmless
when \(Z\ne0\). At a specified shared root,
opposite signs cancel to a prescribed nonzero
binary score difference; equal signs leave an
exact binary score sum. The binary sum is
divisor-size even if its score is zero, using
the definite norm \(s^2-st+t^2=-k\) on the
common nonzero-sign piece.
When \(Z=0\), opposite signed cancellation
could force the other two roots equal,
which is precisely the repeated ordered
\(c\)-chord, excluded in this version.
A bounded number of repeated-slot choices
therefore proves (1).

For example, take \(B\) books with pairwise distinct
real \(\Lambda\) and comparable sizes \(t\) at a
common \((r,f'(b)\bmod r^2)\). Each individual
\(I_j\) has \(\gg M^{-\eta}t^2\) elements by the
binary divisor bound, and (1) bounds its overlaps.
Consequently
\[
              \left|\bigcup_j I_j\right|
                    \gg M^{-\eta}\frac{B t^2}{1+B/t}
\]
by Cauchy. The same moment bound on overlaps holds
for actual weights in \([0,1]\) by coefficient
positivity. This establishes a real saving of \(t\)
over naive pair-overlap size in this coherent cell
sector, but does not force most book pairs to have
matching derivative.

## Absolute same-label sum

Use one book per actual ordered index \((p,r;x,u;y,y')\),
not a list repeating different choices of stars for the same
index. In its simple graph each actual \(c\) at either star
has at most one chosen long completion. Arbitrary true
subsets of leaf pairs with nonzero \(c\)-gaps and long
score differences are allowed. Write \(a_j(W)\) for the
number of retained leaf pairs at exact long difference
\(W\), \(A_j=\sum_W a_j(W)\), and \(\mu\) for the cap
on the true retained native cells.

At any fixed label \((r,\delta)\), \(\delta=f'(u)\bmod r^2\)
a unit, there is the absolute estimate
\[
 \sum_W\left(\sum_j a_j(W)\right)^2
 \ll M^\eta
 \left(\mu^2\sum_j A_j+\sum_{j,j'}\min(t_j,t_{j'})\right). \tag{2}
\]
On both sides the books have this label. Bound the nonrepeat
part by (1), including equal \(\Lambda\). For a repeat of the
ordered actual \(c\)-chord in two leaf pairs at \(W\),
the real \(\Lambda\) is identical. Given the first leaf pair,
this nonzero \(\Lambda\) recovers the second \((y,y')\)
at divisor cost by the binary cubic difference. There are
at most \(\mu^2\) choices of its owners \(x,u\) in the
respective actual square cells, and the nonzero true gap
\(x-u\) attaches divisor-many primes \(p\). The chosen
completions are then known. This proves the first term even
under coefficientwise nonnegative selection. With \(B\)
books of size at most \(t\), the second term is at most
\(tB^2\), without any distinctness assumption on the \(\Lambda\)'s.

## Different derivatives: affine gap lattice and centre norm

Set \(m=r^2\), assume that the two actual \(c\)-gaps satisfy
\(0<|h_i|\le mL\), and put \(z_i=h_i/m\).
With literal slab width \(X\) take \(L=\lceil X/m\rceil\).
For \(Z=\Lambda_1-\Lambda_2\), an overlap requires \(m\mid Z\) and
\[
     \delta_1 z_1-\delta_2 z_2\equiv Z/m\pmod m,
                    \qquad \delta_i=f'(b_i)\bmod m.       \tag{3}
\]
For distinct unit derivatives, let \(\mathcal L\) be the index
\(m\) difference lattice and let \(\lambda_{12}\) be its
shortest nonzero vector in the supremum norm.
The number of candidate gap pairs in \([-L,L]^2\) is
\[
            O(1+L/\lambda_{12}+L^2/m).
\]
Indeed the shortest vector is primitive in the lattice, so
it extends to a basis. The parallel lattice lines in its
direction are separated by its covolume divided by the
Euclidean length of that vector. Thus at most
\(O(1+L\lambda_{12}/m)\) lines meet the box, each with
\(O(1+L/\lambda_{12})\) points. By pigeonholing
\(\lambda_{12}\ll\sqrt m\), which gives the claim.

When \(8L^2<m\) the determinant of any two differences
is zero, since it is divisible by \(m\). Hence all occupied
gap pairs are on a single affine line, and its ordinary
weighted linear relation is then exact. This shorter-width
case requires \(X\ll r^3\), not merely \(r^4\gg M\); at the
critical full-scale small-\(\beta\) range an area term is needed.

For fixed \(h_1,h_2\), let \(S_i=c_{i,+}+c_{i,-}\).
The true equation for the centres is
\[
 3h_1S_1^2-3h_2S_2^2
 =N(h_1,h_2):=4Z-h_1^3+h_2^3-4k(h_1-h_2).
\]
If \(N\ne0\), it has \(O(M^\eta)\) solutions in the
physical box, uniformly in the nonzero signed gaps. Indeed
\(X_0=3h_1S_1,\ Y_0=3S_2\) satisfy
\(X_0^2-h_1h_2Y_0^2=3h_1N\). A square \(h_1h_2\) gives
a factorization. Otherwise count principal integral ideals
of absolute norm \(|3h_1N|\) in the quadratic field,
at most divisor-many by factorization of rational primes.
Generators of any fixed ideal differ by units. The polynomial
height bounds on both embeddings and the nonzero norm bound
the range of the real embedding logs by \(O(\log M)\).
Real quadratic units have an absolute positive log separation
by their integral trace and norm; imaginary quadratic units
are bounded in number. The actual roots are then determined
by their sums and gaps.

For \(N=0\), there are only divisor-many candidate gap pairs,
independently of the lattice. Indeed \(g(h_1)-g(h_2)=4Z\)
with \(g(h)=h^3+4kh\). If \(Z\ne0\), the actual nonzero
\(h_1-h_2\) divides \(4Z\), and then a quadratic fixes the
remaining gap. If \(Z=0\) and \(h_1\ne h_2\), there are
\(O_f(1)\) possibilities by the definite norm
\(h_1^2+h_1h_2+h_2^2=-4k\). In the remaining case
\(h_1=h_2\) and \(Z=0\), equality of exact scores gives
\(S_1^2=S_2^2\); the common sign of roots gives \(S_1=S_2\).
The \(c\)-chords are identical, impossible for different
labels. For each nontrivial zero-norm gap pair, expose one
actual root in either chord and determine its mate by
the prescribed gap; use the nonzero binary-score divisor
bound on the other chord. Its exact score cannot vanish
on an actual solution in the injective piece. Consequently
\[
 \sum_W a_1(W)a_2(W)
 \ll M^\eta\min\{t_1^2,t_2^2,\
                 1+\min(t_1,t_2)+L/\lambda_{12}+L^2/m\}. \tag{4}
\]
The trivial bounds also use the divisor capacity at each
scalar value. For comparable \(t_i\), to gain a fixed power
of \(t\) it suffices that both \(L/\lambda_{12}\) and
\(L^2/m\) be \(O(t^{2-\sigma})\), \(0<\sigma<1\).

## Pooled varying-derivative estimate

At a fixed \(r\), let \(B_\delta\) count books with derivative
\(\delta\), \(B=\sum_\delta B_\delta\), and \(D\) count the
nonempty labels. All books here have size at most \(t\) and the
common native gap cap \(r^2L\). On the label graph put an edge if
\(1\le\lambda_{12}\le K<r\): its degree is \(O(K^2)\),
since each of \(O(K^2)\) possible nonzero short vectors has
unit entries and determines the other label from the first.
The degree is also at most \(D\). Bound \(B_\delta B_{\delta'}\)
on the symmetric graph by the average of their squares.
Dyadic summation of \(\min(K^2,D)/K\) bounds the pairs with
\(\lambda_{12}<r\), weighted by \(1/\lambda_{12}\), by
\(O(\sqrt D\sum_\delta B_\delta^2)\). Larger radii contribute
at most \(L/r\), absorbed in \(1+L^2/r^2\). In conjunction with (2), this gives
\[
 \sum_W\left(\sum_j a_j(W)\right)^2
 \ll M^\eta\left\{
     \mu^2\sum_j A_j+(1+t+L^2/r^2)B^2+L\sqrt D\sum_\delta B_\delta^2
            \right\}.                                    \tag{5}
\]
If the derivative counts are comparable, the radius term
improves \(t^2B^2\) when \(t^2\gg L/\sqrt D+L^2/r^2\)
(also check the repeat term). The small excess that supplies books does
not force this size and balance. The global overlap over all
native primes is bounded by the sum of (5) up to a divisor
factor, since every real \(W\ne0\) attaches \(r\) through
\(r^2\mid W\), and we may use Cauchy over its possible labels.

If the book construction retains both true own \(p\)-rows,
\(y,y'\) in one and the two \(c\)-pools in the other, then \(p\mid W\)
by the exact score identity. Thus \(W\ne0\) attaches both
\((p,r)\). After fixing the pair the expansion (3) is valid with
the larger modulus \(pr^2\) and the shorter
\(L=\lceil X/(pr^2)\rceil\). The difference lattice has determinant
\(pr^2\) unless both derivatives vanish modulo \(p\), in which case
the determinant is \(r^2\). The norm argument is unchanged, and
the short-vector degree estimate still uses the labels modulo
\(r^2\) and the new lattice radius. Thus (5) holds with shorter
\(L\) and fixed own row prime (one may keep the denominator \(r^2\)
in the area term for a uniform bound). This tightening pays the
explicit extra root-row split in the book lower and does not
presume unmarked \(p\mid W\).
