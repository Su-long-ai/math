# Thick gap transport, and two constraints from actual smooth factors

18 December 2026 UTC. **Partial: a graph obstruction and two genuine
multiplicative constraints, not an upper bound on the thick receiver or
a proof of S01.** In the
[strict singleton band ledger](polylog-friable-energy-strict-singleton-band-feedback.md#4-a-relative-squarefree-progression-bound-pays-the-thin-part-of-5)
the unbounded term is supported on the same actual old squarefree stock
and on both high missing-prime count and high strict row multiplicity.
Throughout, a missing prime is absent from the old palette; consequently
all actual stock values are units at it.

## 1. The positive transport does not synchronize labels

For a finite set \(A\), write \(r(h)=\#\{x:x,x+h\in A\}\), and set
\[
 W(h,k)=\#\{x:x,x+h,x+k,x+h+k\in A\}.
\]
On \(h,k\ne0\) this is an exact symmetric positive transport with row
mass \(r(h)(r(h)-1)\). It is not a positive semidefinite matrix, even
on even real tests: the actual squarefree stock \(\{1,3,11,13\}\)
has no three-term progressions, whereas \(W(2,10)=1\); the even
test supported at \(\pm2,\pm10\) with opposite signs is negative.
For any \(D\) with transport mass \(Q_D=\sum_{h\in D}r(h)(r(h)-1)\),
the mass going to columns \(r(k)\le R\) is at most \(R|A|^2\).
This alone only forces \(R\) of order \(Q_D/|A|^2\).
A prime dividing both \(h,k\) divides both diagonals \(h\pm k\);
a prime dividing \(h\) but not \(k\) divides neither diagonal.

There is a stronger limitation even with the short-window AP cap and
the missing labels themselves. The following is an **integer proxy,
not a smooth stock or an S01 counterexample**. Put \(L=\log H\),
\(P\asymp L^{3/2}\), take the actual primes \(J\subset[P,2P]\) (the
whole band suffices), and let \(q_0\) be a product of
\(\lceil L^{.65}\rceil\) different primes of \(J\).
Use \(v=.145\), \(u=1/3-v\). Let \(d=2^\ell=H^{v+o(1)}\),
let \(C\) be the integers with \(\ell\) base-eight digits in
\(\{0,1\}\), and let \(T'\asymp H^{3u}\) be a multiple of \(q_0\).
For instance take \(T'=2^a q_0\), changing only a fixed multiplicative
constant. Choose a Sidon set \(B\subset[1,T'/8]\) of size
\(n\asymp H^u\), as specified below, and start from
\(A^*=B+T'C\). Remove each actual point that is not a unit at some
\(p\in J\), obtaining \(A\). Constant multiples in the ambient
height \(\asymp T'8^\ell\) do not change any exponent.

Base-eight digit sums have no carries, so \(E(C)=6^\ell\). Likewise
\(B\) lies in a short enough slot that every true equality or signed
difference in \(A^*\) splits uniquely into its \(B\) and \(C\) parts.
For the vertical nonzero gaps \(D=\{T'j:j\in C-C,\ j\ne0\}\),
the predeletion strict masses are exactly
\[
 Q_D=n^2(6^\ell-d^2)-n(d^2-d),\qquad
 Q-Q_D=n(n-1)(6^\ell-d^2).
\]
The latter uses uniqueness of a nonzero ordered \(B\)-difference.
Thus \(Q_D\sim n^2 6^\ell\), \(Q\sim 2n^2 6^\ell\), and
\(n^2 6^\ell=H^{2/3+(\log_2 6-2)v+o(1)}>H^{3/4+\delta}\)
for some fixed \(\delta>0\). Almost all vertical strict mass is
also from thick rows: every occupied predeletion vertical row has
size at least \(n\), and rows cut below \(n/2\) would lose a fixed
fraction of their predeletion energy. The total loss is \(o(Q_D)\)
as checked below. Since \(n=H^{u+o(1)}\) is larger by a fixed power
than \(1+Q/|A|^2\), these rows exceed the strict ledger's threshold
even after its stretched-exponential multiplier. Each vertical \(h\) has
\(d_J(h)=\#\{p\in J:p\mid h\}\ge L^{.65}\).
Almost all of the vertical mass flows to nonvertical \(k\):
the two base choices are independent in the full grid, and choosing
the same base point costs only \(O(1/n)\) of the mass. The nonvertical
outgoing differences and both actual diagonals can, simultaneously,
have \(d_J=0\) on \(1-o(1)\) of this transport.

Here are the choices and bounds needed for these assertions:

* Before the Sidon deletion choose independently from \([1,T'/8]\)
  with sufficiently small constant times \(T'^{-2/3}\).
  The expected number of nontrivial ordered equal sums with four
  distinct base points is \(O(c^4 T'^{1/3})\) at density
  \(cT'^{-2/3}\), and the repeated-root three-term cases cost
  \(O(c^3)\). Deleting all vertices in such words gives a true
  Sidon set retaining a fixed fraction of its expected
  \(\asymp cT'^{1/3}\) cardinality. Take \(c\) small and use Markov
  for the deletion count and concentration for the starting size.
* The same random choice, by a union bound, gives
  \(O((1+W/q)^{1/3}\log H)\) points in every actual length-\(W\)
  progression window of step \(q\) in the base slot. Its expectation
  for \(j\) candidates is \(O(jT'^{-2/3})=O(j^{1/3})\).
  There are only polynomially many different intersections with the
  finite slot (for \(q\) exceeding the slot width, at most one point).
  Uniformly for \(q\le\exp(O(L^{.4}\log L))\) there is also the
  stronger bound \(O(n/q)\) on each residue class: the predeletion
  mean is of order \(n/q\), which is \(H^{u-o(1)}\).
  Sidon deletion cannot increase either count.
* The AP window cap persists in \(A^*\) for **all** positive
  integer steps \(q\). If \(q<T'\), multiply the base slot AP cap
  at length \(\min(W,T')\) by the number
  \(O((1+W/T')^{1/3})\) of occupied \(C\)-slots. If \(q\ge T'\),
  choose \(j\) with \(T'8^j\le q<T'8^{j+1}\).
  A physical digit block of width \(T'8^j\) contains at most one
  candidate of a given AP; the occupied blocks have the ordinary
  Cantor window count \(O((1+W/(T'8^j))^{1/3})\).
  For \(q\) beyond the whole height the claim is immediate.
  The Cantor window count used here follows by grouping its lower
  digits into a power-of-eight block comparable to the window.
  The relative \(O(nd/q)\) cap for the stated smaller \(q\) follows
  by summing the base residue estimate over the actual \(C\)-slots.
* For the unit deletion use each true point \(b+T'c\), not a
  whole-column deletion for primes outside \(q_0\).
  For a fixed \(c\) and prime \(p\) the expected affected proportion
  is \(O(1/p+1/T')\), and \(\sum_{p\in J}1/p=O(1/\log L)\).
  Thus the point deletion is \(o(nd)\). After the Sidon cut every
  base vertex has the same per-slot additive degree \(2n-1\);
  each Cantor vertex has per-slot degree \(3^\ell\) by independent
  digit reflections. The resulting deletion loses \(o(n^2 6^\ell)\)
  of both the total and vertical strict mass.
* For any fixed physical offset \(j_0\), before deletion the
  expected number of ordered distinct base pairs with
  \(p\mid b-b'+T'j_0\) is \(O(n_{\rm exp}^2(1/p+1/T'))\),
  where \(n_{\rm exp}\) is the starting expected size. This
  follows by fixing the candidate \(b'\) and counting choices
  of \(b\) in the one required residue. Sum these expectations
  with the exact Cantor
  quadruple weight for \(k\) and \(h\pm k\), and then use Markov.
  This gives \(o(n^2 6^\ell)\) contaminated transport. All
  random events can hold on the **same** choice: the AP and size
  events have probability \(1-o(1)\), the deletion budget for
  Sidon words fails with arbitrarily small fixed probability, and
  the vanishing unit and transport exceptions each fail with
  probability \(o(1)\) using thresholds tending slowly to zero.

Finally, the relative residue cap at the smaller \(q\) gives the
same thin first mass as in the actual palette argument:
for \(j=\lfloor L^{.4}\rfloor\), sum the genuine
\(\binom{d_J(h)}j\) over actual pairs. Each literal product of \(j\)
distinct missing primes costs \(O(|A|^2/q)\), and there are
\(\binom{|J|}j\) such products. Divide by
\(\binom{\lceil L^{.60}\rceil}j\) and use \(q\ge P^j\),
\(|J|\ll P/\log P\). This proves
\(\sum_{d_J(h)\ge L^{.60},h\ne0}r(h)\ll
 |A|^2\exp(-c L^{.4}\log L)\).
Yet the vertical strict mass is of the stated order, with high
missing-prime weight. In particular all the vertical mass can be
high-label while almost all of its true outgoing and diagonal
transport is low-label. The residue cap and the graph transport alone do not give
the desired upper bound. In particular the two true gap labels
need not share a prime.

## 2. A log-factor budget for true smooth meshes

Let \(U,V\) be real integer-coordinate sets (distinguish the set \(V\)
here from the frozen Mellin ceiling). Every selected edge \((a,b)\)
is required to give a **literal** \(y\)-smooth squarefree integer
\(c_0+a+b\in[cH,H]\), where \(c>0\) is fixed and \(c_0\) is fixed.
Allow probability weights \(w_a,w'_b\ge0\), and let
\(\rho=\sum_{\rm selected}w_a w'_b\).
Write \(D_U=\max(1,\operatorname{diam}U)\),
\(\theta(y)=\sum_{p\le y}\log p\), and
\[
 B_U=(1-\|w\|_2^2)\log D_U+\|w\|_2^2\theta(y),
\]
with the analogous \(B_V\). Then the actual multiplicative budget is
\[
                    \rho\log(cH)\ \le\ (B_U B_V)^{1/2}.
\]
Indeed each selected edge pays its entire \(\log(c_0+a+b)\)
because it is squarefree. Enlarge the divisibility sum for each
\(p\) to the entire true residue matching
\(a+b\equiv-c_0\bmod p\); Cauchy in the joint \((p,\text{residue})\)
space with weights \(\log p\) bounds it by the product of the
two same-coordinate collision norms. Expanding one norm gives
\(\theta(y)\sum_a w_a^2+\sum_{a\ne a'}w_aw_{a'}
\log\operatorname{rad}_{\le y}(a-a')\), at most \(B_U\).
The nonzero differences are genuine integers; when the set is
a singleton the first term of \(B_U\) is absent, not a limiting
use of a zero difference.

For uniform weights, \(\log H\asymp L\), and sizes \(\gg L^{1/2+\epsilon}\), the
diagonal terms are \(o(L)\) at \(y\ll L^{3/2}\).
Thus if the physical spans are \(\le H^\alpha,H^\beta\),
a large mesh of density \(>\sqrt{\alpha\beta}\) by a fixed
amount is impossible. This excludes the preceding near-full
Cartesian mesh in the actual squarefree smooth stock:
the small physical direction has size \(H^{3u+o(1)}\),
with \(3u<1\), and the other direction is at most \(O(H)\).
It does **not** prove that a general high strict row mass
contains such a mesh. A mere count of thick gaps and their
degrees may give bipartite density only a negative power of
\(H\); no dense polylogarithmic-size rectangle was inferred.

## 3. A true outgoing factor certificate on the same thick row

Fix a genuine \(h\ne0\) and primitive actual squarefree witnesses
\((x_i,y_i)\) with \(x_i-y_i=h\), \(1\le x_i,y_i\le H\).
Suppose both \(\log x_i,\log y_i\ge aL\) for a fixed \(a>0\)
on the selected witnesses, with \(L\) the frozen logarithmic scale
(\(\log H\le L\)). For actual nonnegative weights \(w_i\), put
\(M=\sum_i w_i\), \(D=\sum_i w_i^2\), and
\(G^+_{ij}=\log\gcd(x_i,x_j)\), \(G^-_{ij}=\log\gcd(y_i,y_j)\).
Squarefreeness gives the exact identity
\[
 \sum_{i,j}w_iw_jG^+_{ij}G^-_{ij}
   =\sum_{p,q\le y}\log p\log q
        \left(\sum_i w_i\,1_{p\mid x_i,\ q\mid y_i}\right)^2.
\]
Here \(p=q\) is zero for primitive witnesses. Cauchy
on the weighted full prime menu gives a lower bound
\((\sum_i w_i\log x_i\log y_i)^2/\theta(y)^2\gg L M^2\).
Subtract the actual ordered \(i=j\) cost at most \(L^2D\);
the remaining indices give nonzero \(k=x_i-x_j=y_i-y_j\).
The one-coordinate version similarly has lower bound
\(\gg L^{1/2}M^2-O(LD)\).

These statements also apply to the exact positive compatibility
weight in the
[cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
For each fair prime coloring replace the \(i\)-th weight by
\(w_i\,2^{\omega(x_i)+\omega(y_i)}\) if its two supports are
respectively entirely red and blue, and by zero otherwise.
The weight's mean is \(w_i\) by primitiveness. Jensen supplies
\({\bf E}M_{\rm color}^2\ge M^2\); the expected actual
diagonal is at most
\(\exp(O(L/\log L))D\). Thus for an effective row much larger
than \(L\exp(C L/\log L)\) (with a sufficiently large fixed
\(C\)), the diagonal is negligible. The resulting lower bound
is relative to the **averaged colored strict weight**, not to
the unweighted cross-coprime count. For two true distinct
witnesses the averaged weight is zero unless they are
cross-shore coprime, and otherwise is their original product weight
times \(2^{\omega(g_+g_-)}\) with the actual same-shore gcds
\(g_+,g_-\). These are coprime and \(g_+g_-\mid k\).

This certifies actual old-palette factor mass on a third
nonzero difference without losing any of the original
missing-prime labels on \(h\). It certifies only a **mean**:
using \(G^+G^-\le(\log|k|)^2/4\le L^2/4\), the conclusion
forces at least \(\gg L^{-1}\) of the compatible weighted mass
to have product \(\gg L\) and \(|k|\ge \exp(c\sqrt L)\).
It does not say the bulk of the row has those properties or
that \(k\) inherits the missing primes. The one-coordinate
mean analogously yields only a \(\gg L^{-1/2}\) fraction at
its natural \(\sqrt L\) log scale. That scale is below the
available roughly \(L^{.706}\) log scale of the true
[rough-squarefree relative tail](polylog-friable-energy-squarefree-mellin-comparison.md#3-the-remaining-squarefree-cross-coprime-problem).
No upper bound for the general high-label thick receiver follows.
