# Reusing arbitrary physical moduli on all four original chords

**Proved supply at any winning amplitude, not a global upper.**
No prime averaging is needed. In particular a modulus \(p\) up to
\(\lambda n^{-\eta}\), with \(\lambda=\sqrt{T_8}/n^2\), can be
reused on all four actual root differences at cost **three** factors
of \(p\) when \(p\) is a good prime. This keeps the same signed
real displacement and eight distinct roots. More generally each
book may impose its own score modulus and partition. A further
exact mark on the integer lag costs only the additional factor in
an lcm. We do not infer a full-mass capture by one of these
receivers without paying its stated cost.

## 1. Precise result

Use the notation of [the physical combs](original-physical-combs.md).
On a monotone comparable shell of polynomial height in \(n\), write
\[
 F_D(t)=\sum_{x\in D}e(tf(x)),\qquad G_D=|F_D|^4,\qquad
 T=\int G_A^2,\qquad H(d)=\int G_A(t)G_A(t+d)\,dt .
\]
Here \(A\) has \(n\) roots and \(f\) is an integral cubic, fixed.
We use \(L=n^{o(1)}\) with possibly changing losses. Binary sums
of scores and nonzero differences have multiplicity at most \(L\)
by the cubic divisor bound. In particular \(\int G_D\le Ln^2\)
for \(D\subset A\). Take fixed \(\delta,\eta>0\) and assume
\[
   T\ge n^{5+\delta},\qquad H(d)\ge T/L,\qquad
                  \lambda=\sqrt T/n^2.
\]
There is no bottom-band hypothesis. The real \(d\) can be zero.

Choose any positive integers \(g_1,g_2,\ell\). For \(i=1,2\)
partition \(A\) into at most \(P_i\) classes. A class must have
constant \(f(x)\bmod g_i\), and each residue may contain at most
\(R_i\) classes. Thus \(R_i\) is a **multiplicity of classes**,
not of roots. Set
\[
 m=\operatorname{lcm}(g_1,g_2,\ell),\qquad
 \max(P_1,P_2)\le\lambda n^{-\eta},\qquad
                 m R_1R_2\le\lambda^2 n^{-\eta}.                     \tag{1}
\]
Read two ordered score differences in each book:
\[
 u_j=f(x_j)-f(y_j),\qquad
 v=u_1+u_2=-(u_3+u_4),\qquad 0\ne v\in\ell\mathbb Z .
\]
In the first book \(j=1,2\), require \(x_j,y_j\) to belong to
the same class of partition 1; in the second \(j=3,4\), use
partition 2. The two pairs in a book need not have the same
class as each other. Automatically \(m\mid v\).

There are sets \(B_1,B_2\subset A\) obtained by dyading only
class sizes (not by looking at the targets of any one source),
such that
\[
 \boxed{\displaystyle
 \operatorname{Re}\sum_{\substack{\text{above records, all eight roots distinct}\\
                        \text{book }i\text{ from }B_i}}
              e(-dv)\ \ge\ \frac{T}{L m R_1R_2 P_1P_2}.}              \tag{2}
\]
The choice between dyad cells can depend on \(d\). There is
no assertion that enlarging the cells improves a signed sum.
For \(d=0\), (2) is also a lower bound with no cell restriction.
All constants are independent of the prescribed partitions
subject to (1).

Examples, always within (1):

* Set both \(g_i=p\), use raw residues modulo a prime \(p\)
  for which \(f\bmod p\) is nonconstant, and \(\ell=1\). Then
  \(R_i\le3\), so the mass is at least \(T/(L p^3)\). With
  another prescribed prime \(\ell\ne p\), one pays \(\ell\)
  additionally whenever \(9\ell p\le\lambda^2 n^{-\eta}\).
  At the old scale \(\ell\asymp n\) this allows a common
  extra prime as large as \(n^{\delta-2\eta}\) for small \(\eta\).
* Choose different such primes \(p,q\) on the two books.
  For \(\ell=1\) one gets \(T/(L p^2q^2)\) with
  \(pq\mid v\) on **every** retained original record. Both may
  be of order \(\lambda n^{-2\eta}\); the actual integer
  \(v\) then carries a superlinear divisor for \(4\eta<\delta\).
  This is not the claim that this divisor is prime.
* With score classes the choices \(R_i=1\) work for every
  modulus, including powers, and all factorizations of a given
  \(m\) subject to (1). On raw classes modulo \(p^k\), if all
  roots are noncritical modulo \(p\) one still has \(R_i\le3\):
  each allowed root residue of a prescribed score has at most
  one next digit by the nonzero derivative. We make no such
  raw multiplicity assertion on arbitrary critical classes.
* One can refine score residues by a spatial bin, or any
  other chosen test. The cost \(R_i\) in (1) and (2) should
  not be dropped. In the other direction, a partition with
  fewer occupied classes may use its actual \(P_i\).

The [independent four-prime supply, addendum](../notes/support-astra63-proper-c6-true-translate-lift.md#both-books-four-distinct-auxiliary-primes)
is complementary: it allows **different primes on individual
chords** with a large separate old prime on the lag, in a
normalized average. It does not give the common divisors of
\(v\) here, nor does (2) recover it with its costs.

## 2. Dyadic thinning and harmonic gain

Split \(A\) jointly according to the two dyads of original
class sizes. The number of cells is \(O(\log^2(2n))\).
The triangle inequality on \(F_A(t)F_A(t+d)\) in \(L^4\)
gives cells \(B_1,B_2\) with
\[
              \int G_{B_1}(t)G_{B_2}(t+d)\,dt\ge T/L .
\]
In book \(i\) denote by \(D_i\) the upper dyadic endpoint
of the original class sizes, by \(P'_i\) the number of occupied
classes after restriction to \(B_i\). Then
\[
               P'_i\le P_i,\qquad P'_iD_i\le 2n.
\]
This last inequality uses the original sizes; no assumption
of within-cell regularity after restriction is needed.

Write \(F_i=F_{B_i}\), \(G_i=G_{B_i}\), \(n_i=|B_i|\), and
\[
 U_i(t)=\sum_{\text{classes }C\text{ of }i}|F_{B_i\cap C}(t)|^2,
                 \qquad V_i(t)=U_i(t)-n_i .
\]
The real wave \(V_i\) is exactly the sum over ordered same-class
chords with **different** endpoints. Both \(U_i,V_i\) have period
\(1/g_i\). For every \(t\),
\[
 \max_{a\bmod g_i}|F_i(t+a/g_i)|^2\le P'_i U_i(t),\qquad
 \sum_{a\bmod g_i}|F_i(t+a/g_i)|^2\le g_i R_i U_i(t).
\]
The first bound uses Cauchy on classes; the second uses
orthogonality then Cauchy within each score residue. Put
\(G_i^+=G_i1_{\{|F_i|^2\ge 2nP'_i\}}\). Wherever a term
on the following right side is nonzero we have \(V_i\ge U_i/2\).
Consequently
\[
 V_i(t)^2\ \ge\
         \frac{1}{4g_i R_i P'_i}\sum_{a\bmod g_i}G_i^+(t+a/g_i).
                                                                    \tag{3}
\]
Dropping the two low sets loses at most
\(L n^4((P'_1)^2+(P'_2)^2)\) in the paired integral, by
\(\int G_i\le L n^2\). This is power-small by (1).

Consider
\[
      Z=\frac1\ell\sum_{h\bmod\ell}
          \int V_1(t)^2 V_2(t+d+h/\ell)^2\,dt .
\]
It is nonnegative and its expansion uses exactly the original
integer conservation, lag mark and phase in (2), but presently
with \(v=0\) and cross-chord repetitions allowed.
Apply (3) on both sides. Among \((a,b,h)\) in the product of
the three cyclic groups, retain just
\[
                         b/g_2+h/\ell-a/g_1=0\pmod1 .
\]
The map has image the order-\(m\) subgroup of the circle, so
there are \(g_1g_2\ell/m\) such triples, each giving the same
paired high integral after translation. Thus
\[
    Z\ \ge\ \frac{T}{L mR_1R_2 P'_1P'_2}
      \ \ge\ n^{2+\eta}D_1D_2/L .                                    \tag{4}
\]
This explains the lcm rather than the product. In particular one
cannot charge independent aliases at a repeated prime.

## 3. Signed single coincidences

Subtracting every repeated slot by a crude absolute union bound
would needlessly restrict the moduli. Use inclusion-exclusion on
equalities between endpoints of **different** chords, at first
retaining \(v=0\). The two endpoints on an individual chord
were already different. We give bounds for the sums with one
specified coincidence, including possible further coincidences.
Write \(t_1=t,t_2=t+d+h/\ell\) and use \(\mathbb E\) for the
integral and average in \(Z\).

If two chords in book 1 share a specified endpoint, the absolute
value of their combined wave is at most
\[
   \sum_{x\in B_1}|F_{C(x)\cap B_1}(t)-e(tf(x))|^2
              \le 2D_1(U_1(t)+n),
\]
where \(C(x)\) is the class of \(x\) there. This holds for all
signs, since a slot of the opposite sign only conjugates its sum.
The other book still supplies \(V_2(t_2)^2\). Also
\[
            \int V_i^2\le L nD_i                                      \tag{5}
\]
since at most \(nD_i\) nonzero chords occur, with multiplicity at
most \(L\). Using \(U_1\le |V_1|+n\) and Cauchy, the cost of this
single equality is at most
\[
 L D_1(\sqrt Z\sqrt{nD_2}+n^2 D_2)
       \le L(n\sqrt{D_1D_2 Z}+n^2 D_1D_2).
\]
The same works with the books reversed.

For a prescribed equality **across** the books, use Cauchy in
the common root to bound the two joined chords in absolute value
by
\[
       2\sqrt{D_1D_2\,(U_1(t_1)+n)(U_2(t_2)+n)} .
\]
The remaining two chords supply \(V_1(t_1)V_2(t_2)\). Cauchy
in \(\mathbb E\), using \(\int(U_i+n)^2\le Ln^2\) from (5), gives
the same cost. All these estimates are power-small relative
to (4). They are for **signed sums**, not absolute counts of
the single equality events.

## 4. Higher coincidences by a finite graph count

When at least two different equalities of slots are prescribed,
use absolute counts. Decompose into exact equality patterns of
the eight slots, a constant number of possibilities. Join the
two endpoints of each chord by an edge; use as vertices the
actual distinct roots in the pattern. There are four edges,
no loops, no isolated vertices and at most six vertices. Each
edge in book \(i\) costs at most \(D_i\) choices after one of
its endpoints is known. Discard the lag divisibility for the
following bounds, but retain the one true integer conservation.
Put \(D(e)=D_i\) for an edge in book \(i\).

* If two edges are parallel, assign both endpoints in at most
  \(n\min(D(e),D(e'))\) ways. The other two edges have prescribed
  total. By selecting one, then using the nonzero chord bound for
  the other, they cost at most \(Ln\) times the smaller of their
  two \(D\)'s. The product is at most \(Ln^2 D_1D_2\).
* With two disjoint two-edge paths, a path with edges \(e,e'\)
  has at most \(nD(e)D(e')\) assignments. For any prescribed
  reading (the signed sum of its two edges) it has at most \(Ln\):
  fix its middle root; the leaves have prescribed score sum
  or difference, and a zero difference between them would repeat
  a vertex. The \(\ell^2\) norm of its multiplicity function is
  at most \(Ln\sqrt{D(e)D(e')}\). Cauchy between the two paths
  gives \(Ln^2 D_1D_2\).
* With a three-edge component and a disjoint edge, assign the
  component using a spanning tree. A three-edge tree costs
  \(n\prod_{e\text{ in tree}}D(e)\le 2n^2D_1D_2\), since these
  edges involve both books. A triangle costs at most \(n\)
  times two factors, also \(O(n^2D_1D_2)\). The remaining edge
  has a prescribed nonzero score difference, with at most \(L\)
  choices.
* In the connected case, with at most four vertices, use a
  spanning tree of at most three edges as above. With five
  vertices the graph is a tree: strip a leaf, assign the
  remaining three-edge tree, then determine the removed leaf
  from conservation and injectivity of \(f\).

Those are all cases: a simple graph with component edge counts
\(2,1,1\) or \(1,1,1,1\) would have at least seven vertices.
Thus every higher intersection costs at most \(Ln^2D_1D_2\).
After signed inclusion-exclusion, the remaining \(v=0\) costs
at most \(Ln^2D_1D_2\) as well, by (5) applied in both books.
This proves (2). All arguments still work for fixed weights of
modulus at most one on individual roots in either book if their
weighted initial \(H(d)\) meets the same threshold: use the sum
of squared moduli for the subtracted diagonal in \(V_i\), and
keep the induced conjugations. Arbitrary octet weights are not
being asserted.

## 5. What can be required at the same old prime?

Take \(\ell\asymp n\) even **prescribed**, \(g_i=1\), and
partition by \(B=\lfloor n^{\delta/2-\eta}\rfloor\) equal
physical intervals of the ambient shell, with
\(0<2\eta<\delta\). This puts all four literal raw chords
inside length \(O(M/B)\), while retaining the signed lower
\(T/(L\ell B^4)\). Adding one common raw prime \(p\) to
these bins is allowed with \(3B\) classes per score residue and
\(pB\) classes in total whenever
\[
          pB\le \lambda n^{-\eta'},\qquad
          9\operatorname{lcm}(\ell,p) B^2
                         \le \lambda^2 n^{-\eta'}
\]
for fixed \(\eta'>0\). The chords are then also nonzero multiples
of \(p\) in raw space. This application illustrates a tradeoff,
not a claim that short chords of arbitrary prescribed length
still carry the original total mass.

One can take \(p\) of order \(\sqrt n\) and a different \(q\)
of the same order with \(\ell=1\), separately on the two books,
for every fixed \(\delta>0\). This gives a true near-\(n\)
**composite** mark on the original phase coordinate with
same-prime raw comparisons in each book. A falsifiable next
test is to bound this reusable two-factor inventory at
\(n^{5+o(1)}/(p^2q^2)\) for at least one such pair, allowing
size-dyad restrictions. Its unweighted \(d=0\) version would
suffice for the scalar cut. Averaging the two divisibilities
as if four independent primes had been supplied would be
incorrect. No such upper has been established here.

[Exact controls](../experiments/original_reusable_raw_cubic_fibres.py)
test the harmonic inequality, common-shift multiplicities,
signed correlation identity and higher-coincidence bookkeeping,
including finite fifth-scale examples; they do not synthesize
an asymptotic excess.
