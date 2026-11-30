# Mixed sixth bound and rich prime-square cells for actual hexagons

This concerns only the three-depth-two sector of the
[large-\(q\) six-root alternative](locked-q-row-octagons-or-large-q-hexagons.md)
and its [prime-power cuts](large-q-hexagon-prime-power-depth.md).
It gives a mixed-cell bound uniform in each \(q\), a forced
many-prime incidence if this sector survives, and the exact
ordinary geometry of intersections for two distinct square
moduli. It does not give the required sum over all \(q\).

Let \(M\asymp n^2\), \(P=n^a\), \(Q=n^b\) with \(b=1/2+\beta\)
and \(\beta>0\) fixed, and \(T\ge n^{5+\delta}\). The target count
for this branch is \(T/(nP Q^2)\) up to \(M^\eta\), with \(\eta>0\)
arbitrarily small and all losses in exponents having fixed margins.
The contact edges have nonzero actual gaps and scores. The three
\(q\)-rows can be taken noncritical and derivative-separated, and
the input has the actual \(q\)-light bound \(M^\eta n/Q\).
All weights in the counting argument may be set to 1; the local
restriction statement itself allows arbitrary complex weights.

## 1. A weighted sixth estimate for an individual true cell

Fix \(q\), a root residue \(r\bmod q^2\) with \(q\nmid f'(r)\),
and an actual subset \(A_r\subseteq A\) in that residue class.
For \(F_r(\alpha)=\sum_{x\in A_r} w_x e(\alpha f(x))\),
\[
 \int_{\mathbb T}|F_r|^6\ll M^\eta\Big(\sum_{x\in A_r}|w_x|^2\Big)^3 .
 \tag{1}
\]
Indeed \(f(x)\equiv f(r)+f'(r)(x-r)\pmod{q^4}\) for these roots.
If two genuine triples have the same scalar score, subtraction
gives equality of their ordinary sums modulo \(q^4\), hence exactly:
\(q^4>3M\) eventually. For normalized \(f(x)=x^3+kx\), the
ordinary sum \(s\) and the scalar score therefore fix the product
\[
 (s-x_1)(s-x_2)(s-x_3)
   =\tfrac13\bigl(s^3-\sum_i x_i^3\bigr).
\]
It is nonzero on a common nonzero sign piece. The triple has
\(O(M^\eta)\) possibilities by the divisor bound; Cauchy in each
exact scalar fiber then gives (1) with the displayed weighted
right side. For a general fixed integral cubic use the fixed
integer affine depression and omit its fixed scale primes. The
three-root height bound and fixed powers of \(M\) in the divisor
estimate are only modified by constants; work on a common sign
piece in the depressed coordinate.

For three specified \(q^2\) cells \(r_1,r_2,r_3\), any actual
directed six-root zero-score subfamily with its three \(q^2\)
contacts in these cells is at most
\[
 \int_{\mathbb T}|F_{r_1}|^2|F_{r_2}|^2|F_{r_3}|^2
       \ll M^\eta\,m_{r_1}m_{r_2}m_{r_3},                 \tag{2}
\]
where now \(w_x=1\) and \(m_r=|A_r|\). In (2) **enlarge by
positive orthogonality** to full ordered endpoint pairs before
applying Hölder. The odd-norm monotonicity of a selected
Fourier bank is neither asserted nor needed. One can keep
the exact cyclic \(p\)-matching if desired: for each fixed
\(p\) substitute the six actual pools \(A_{i,r}\) in their
prescribed \(p\)-rows and use Hölder with the six sixth norms.
For example, writing \(B_{i,r}=\sqrt{|A_{i,r}|}\) gives the
upper \(M^\eta\operatorname{tr}((BB^t)^3)\) for the ordered
\(p,q\)-cycles after summing their allowed choices of cells and
rows, or the corresponding restricted trace sum if some
patterns are excluded. This trace by itself is bounded by
\(M^\eta n^3\), with no generic off-diagonal saving.

Alternatively ignore the \(p\) matches completely before
applying (2) and reattach \(p\) to each completed true ordered
six-tuple: an actual nonzero directed own gap determines \(p\)
up to a bounded number of fixed-power-band prime divisors.
This removes even the \(P\) factor for a **fixed \(q\)**.
In particular the count aggregated over \(p\) at each given
\(q\) is \(O(M^\eta n^3)\), rather than \(O(M^\eta Pn^3)\).
The crude sum \(O(M^\eta Qn^3)\) is not a fifth-threshold cut.

## 2. The same roots must be rich at many different prime squares

Write \(D_q(x)=|A\cap[x]_{q^2}|\) and
\[
 U_q(K)=\{x\in A:D_q(x)>K\},\qquad N_q(K)=|U_q(K)|.
\]
Use the original retained sets for counting, but define
\(U_q\) on \(A\) itself so that this is a genuine ownership
condition on the same input for all primes. If one specified
contact is in a cell with \(D_q\le k\), its actual ordered
nonzero edge bank has size \(O(nk)\). Expose this edge and one
arbitrary \(q\)-contact, the latter with at most
\(O(M^\eta n^2/Q)\) actual choices by \(q\)-lightness. Complete
the third prescribed nonzero scalar score by the binary
divisor bound and attach \(p\) by an actual difference.
Summing over \(q\) gives \(O(M^\eta n^3 k)\). Similarly two
specified contacts in cells with \(D_q\le K\) cost at most
\(O(M^\eta Q n^2 K^2)\) in total. These estimates are for
actual pairs and true score completions, not for modular rows.

Thus if this branch is at the forced scale, one may retain
only cycles all of whose contacts have \(D_q>k=n^\lambda\)
and at least two of whose contacts have \(D_q>K=n^\kappa\),
where the fixed positive exponents obey
\[
 \lambda<\delta-a-2\beta,\qquad
 2\kappa<2+\delta-a-3b,\qquad \lambda\le\kappa .
 \tag{3}
\]
Each of these is a strict margin; for the intended small
parameters, \(\kappa\) can approach \(1/4\) as the margins shrink.

Apply (2) with these actual root populations:
\[
 \sum_{q\asymp Q} N_q(K)^2 N_q(k)
 \ \gg_\eta\ M^{-\eta}\frac{T}{nP Q^2}.                   \tag{4}
\]
For each of the three possible choices of the two large
slots, summing the product of its three cell masses gives
at most \(N_q(K)^2 N_q(k)\). The \(p\) label incurs bounded
multiplicity at the tuple level as above. In particular the
right side of (4) divided by \(n^3\), \(n\), or \(n^2\)
is respectively a lower bound for the number of contributing
primes (up to factors), for \(\sum_q N_q(K)^2\), or for
\(\sum_q N_q(K)\). Thus if
\(\epsilon=\delta-a-2\beta>0\), the same actual input satisfies
\[
 \sum_q |U_q(K)|\gg M^{-\eta} n^{1+\epsilon},
 \qquad
 \sum_{q\ne s}|U_q(K)\cap U_s(K)|\gg M^{-\eta}n^{1+2\epsilon}.
 \tag{5}
\]
The last claim is Cauchy across actual roots for the number
of rich square moduli at each root, after choosing losses
smaller than the fixed positive \(\epsilon\). In particular
\(\gg M^{-\eta}n^{1+\epsilon}/Q\) actual roots belong to
\(\gg M^{-\eta}n^\epsilon\) different rich square-modulus cells:
otherwise the incidence sum cannot reach (5), since every
root has at most \(O(Q)\) labels. This is distinct from ordinary
difference popularity; it says that many actual vertices have
many different root residue classes containing whole rich banks.

The elementary packing bound does not contradict (5).
Every nonzero true gap is divisible by the square of at most
one band prime, since \(q^2s^2>M\) for distinct such primes
and large \(n\). Consequently
\(\sum_q N_q(K)(K-1)\le n(n-1)\), which is still compatible
with (5) for \(K\) near \(n^{1/4}\) and small \(\epsilon\).
For example this bound alone would need
\(K n^\epsilon>n\) by a fixed power to contradict (5),
far from (3).

## 3. Exact arithmetic in two rich-axis intersections

For \(q\ne s\) in the band, form the graph on \(U_q(K)\cap U_s(K)\)
whose edges are actual roots, with row and column residues
modulo \(q^2,s^2\). It is simple by \(q^2s^2>M\). Any bounded
even alternating cycle has exactly zero whole ordinary signed
sum: it is zero modulo both \(q^2,s^2\) and lies in a range
smaller than their product. In fact for the same cyclic
orientation the sum of the true \(q^2\)-edge gaps is itself
zero, as is the sum of the \(s^2\)-edge gaps. They are
multiples of \(q^2,s^2\) respectively, opposite by telescoping,
and each has absolute size \(O(M)\) for bounded length.
In particular an actual four-rectangle is a true integer
parallelogram. It has no genuinely four-distinct **zero
cubic score** on a common sign/injective piece: \(x_1+x_2=
y_1+y_2\ne0\) and equal cubic scores imply \(x_1x_2=y_1y_2\),
by the two-root cubic identity. The same argument applies
in depressed coordinates.

These are arithmetic statements about the graph, not a
forced new score equality. At the low fixed \(\delta\) scale,
(5) gives only an average intersection lower of order
\(M^{-\eta}n^{1+2\epsilon}/Q^2\) over the \(q,s\) band.
That alone is much below what guarantees even an ordinary
rectangle at the available row counts. Also the true sixth
phases of the original \(p,q\) cycle do not force simultaneous
coherence on the new \(s^2\) rows. One cannot use the
no-zero-rectangle statement to remove a factor \(Q\) from
(2) without a new coupled input. In particular (1) by itself
does not establish a uniform all-prime mixed sixth bound.

## 4. Dyadic amplification to many genuine bounded ordinary cycles

The raw average in §3 loses important information from (4).
Use \(N_q(k)\le n\) there and dyadicize \(N_q(K)\).
There is a set \(\mathcal Q_0\) of \(R\) primes with
\[
 N\le N_q(K)<2N,\qquad
 RN^2\gg M^{-\eta}\frac{T}{n^2 P Q^2}
      \gg M^{-\eta}n^{2+\epsilon},\qquad
 \epsilon=\delta-a-2\beta .
 \tag{6}
\]
Here and below harmless logarithms are absorbed in the
arbitrarily small loss. In particular \(RN\gg M^{-\eta}
n^{1+\epsilon}\). Cauchy across actual roots in these
\(R\) same-size domains gives
\[
 \sum_{\substack{q,s\in\mathcal Q_0\\q\ne s}}
        |U_q(K)\cap U_s(K)|\gg R^2N^2/n .
 \tag{7}
\]
Indeed the diagonal is \(O(RN)\), smaller by a positive
power. Thus some actual pair has intersection size
\(E\gg N^2/n\). One can even restrict \(q,s\) to the same
prime subinterval of width \(O(Q/B)\): partition the band
into \(B\) pieces and choose one that contains at least
\(R/B\) of the dyadic primes. The diagonal in (7) is still
smaller provided \(B\le n^{\epsilon-\xi}\) with fixed
\(\xi>0\) and a suitably small loss. This proximity
observation does not assert anything about prime gaps.

At the two actual square moduli the graph of §3 has at most
\(O(N/K)\) vertices on each side. Therefore its average
degree is \(\gg NK/n\). Since \(R=O(Q)\), (6) implies
\(N\gg M^{-\eta} n^{1+\epsilon/2-b/2}\), and the degree
is at least \(M^{-\eta}n^{\kappa+\epsilon/2-b/2}\).
Taking the exponent \(\kappa\) near the upper boundary
in (3) gives any fixed degree exponent
\[
                      0<\sigma<\delta-a-3\beta
 \tag{8}
\]
with suitable strict margin, when \(\delta>a+3\beta\).
The use of two large slots, not three, is important:
the estimate comes from \(RN^2\), not \(RN^3\).

This graph has \(\gg_\sigma E\) **edge-disjoint genuine
ordinary cycles** of bounded even length \(O_\sigma(1)\).
To see this, any subgraph retaining at least half its
edges has average degree \(\gg n^\sigma\), and deleting
low degree vertices leaves a nonempty subgraph of minimum
degree \(\gg n^\sigma\). If this subgraph has no cycle of
length at most \(2\ell\), the nonbacktracking breadth-first
neighborhood out to radius \(\ell\) is a tree
(otherwise the two paths give such a cycle). Its size is
at least \((c n^\sigma-1)^\ell\), impossible with \(O(n)\)
vertices when \(\ell>2/\sigma\) is fixed. Repeatedly extract
and remove one such short simple cycle until at least half
the original edges have been removed. Each graph edge is
a distinct actual root by CRT injectivity, and all these
cycles have the exact zero ordinary identities in §3,
separately for the two true colors. They need not have
zero cubic score. The graph argument does not even require
a rectangle when the minimum-degree exponent is small.

## 5. The original hexagons themselves can carry many fresh rich primes

For the same threshold \(K\), let
\[
  \nu(x)=\#\{q\asymp Q:x\in U_q(K)\},\qquad
  S=\{x\in A:\nu(x)<D\}.
\]
If both endpoints of one specified \(K\)-heavy contact of
an original \(q\)-hexagon belong to \(S\), (2), now applied
to actual restricted pools, bounds the tuple count after
summing \(p,q\) by
\[
  O(M^\eta n^2\sum_q |S\cap U_q(K)|)
       \ \le\ O(M^\eta n^3D).
\]
Indeed for that pair both factors use the actual pool
\(S\cap U_q(K)\) in their \(q^2\) cell; the other two
pairs may use full cells. Take \(D=n^{\epsilon-\xi}\)
with fixed \(0<\xi<\epsilon\). This is negligible at the
forced scale, so the retained original hexagons **each**
have one actual endpoint with at least \(D\) rich
prime-square labels on each of their two heavy contacts.
Which of the two endpoints qualifies may vary.

In particular each of these two actual vertices has
\(\gg DK\) choices of an additional actual root with
a genuine square-prime contact at a fresh band prime:
exclude \(q\) and the \(O(1)\) band primes dividing any
nonzero difference among the old six roots. For each
remaining label there are \(>K-1\) other roots in its
actual cell, and the neighbor sets for distinct labels
are disjoint, since \(s^2t^2>M\). If necessary one can also
exclude boundedly many divisors of nonzero derivative
or score values of the existing roots. The two attachments
can be made sequentially with distinct labels and roots,
again excluding the boundedly many label divisors of
the new nonzero differences. These are fresh original
root contacts, not Fourier or modular dummy variables;
however neither attachment is a scored edge of the old
cycle. No additional scalar equality or second matching
on the old six roots follows from this argument.
