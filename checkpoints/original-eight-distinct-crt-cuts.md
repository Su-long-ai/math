# A full-scale proper ledger: eight different raw primes and four singleton CRT lifts

**Proved supply and decoding, not the scalar upper.**
At every fixed power excess, a subpower fraction of the
**original** eight-root solutions can be marked with eight
pairwise different primes. In each of the two books draw the
four edges of a square, alternating positive and negative
vertices. Each edge has its own raw-root prime divisor. Every
vertex is uniquely specified in the original alphabet by its
two neighbours and the incident prime names. Products at each
vertex are superlinear. There is no leftover binary-sum rank.

The cost is now in **the names**: this result does not
predict a short list of eight-prime tuples from a source.
The signed assertion below maintains the actual integer lag
and the original real displacement, rather than inferring a
large signal on an adjacent angle.

## 1. Statement

Let \(A\) have \(n\) integer roots on a monotone comparable
shell of polynomial height, with fixed integral cubic scores
\(z_x=f(x)\). As usual put
\[
 e(t)=\exp(2\pi i t),\quad F_B(t)=\sum_{x\in B} e(tz_x),\quad
 G=|F_A|^4,\quad T=\int G^2,\quad H(d)=\int G(t)G(t+d)\,dt.
\]
Use \(L=n^{o(1)}\) for changing losses. In particular the
nonzero score differences have multiplicity \(\le L\): the
raw gap divides the score gap, then there is a quadratic in
the starting root. Thus \(T_4=\int G\le Ln^2\) and
\(T_6=\int |F_A|^6\le L n\sqrt T\).
Assume
\[
           T\ge n^{5+\delta},\qquad H(d)\ge T/L_0,\quad
           L_0=n^{o(1)},\qquad \lambda=\sqrt T/n^2 .
\]
Take horizontal and vertical prime scales \(P=n^a,Q=n^b\),
and optionally an extra lag prime \(\ell\asymp n^c\)
(or \(\ell=1,c=0\)). Use fixed positive \(a,b\) with
\[
               a+b>1,\qquad
               2a<1+\delta,\qquad 2b+c<1+\delta .             \tag{1}
\]
In particular \(P,Q\) are power-below \(\lambda\) and
power-above \(n/\lambda\). The terminal case \(T\le Ln^6\)
follows from \(T_4\), so we need only \(\delta\le1\).

Choose disjoint prime pools \(\mathcal P,\mathcal Q\) in
the two dyads with \(\ge P/L,Q/L\) members. We may and do
remove the negligible fraction of primes at which the number
of **nonliteral** raw-congruent ordered pairs exceeds
\(Ln^2/P\) or \(Ln^2/Q\), respectively, for a sufficiently
large subpower factor. This follows by averaging divisors on
actual nonzero differences. The two dyads can coincide, by
splitting their primes. For \(\ell>1\) use a separate pool
of size \(\ge n^c/L\) and take almost every prime there.

An ordered book is \((x,y,x',y')\in A^4\) with edges
\[
 \begin{array}{ll}
       p\mid x-y,&p'\mid x'-y',\\
       q\mid x-x',&s\mid y-y',
 \end{array}\qquad
 p,p'\in\mathcal P,\quad q,s\in\mathcal Q,
 \qquad v=z_x-z_y-z_{x'}+z_{y'} .
\]
Require the two books to have the same \(v\ne0\) over the
integers with \(\ell\mid v\); require all eight roots
distinct and **all eight edge primes different**. At each
vertex with incident primes \(h,k\), require its raw class
modulo \(hk\) to contain **only that vertex in the entire
original \(A\)**. One can also impose the following harmless
stronger chart condition, used in our proof: each of \(x,y\)
is alone modulo both \(pq\) and \(ps\), and each of \(x',y'\)
is alone modulo both \(p'q\) and \(p's\).

There is an even weight \(0\le b_*(v)\le1\), depending only
on the lag after the pools and alphabet have been fixed,
such that
\[
 \boxed{\quad
  \operatorname{Re}\mathbb E_{\text{eight names}}
   \left[\left(\prod_{i=1}^8 p_i\right)
   \sum_{\text{admissible true pairs of books for the names}}
                   b_*(v)e(-dv)\right]\ \ge\ \frac{T}{L\ell}.
                                                               \quad} \tag{2}
\]
Here \(p_i\) denotes any of the eight edge names. Draw each
independently uniformly from its indicated pool and give
inadmissible name coincidences contribution zero.

* On any **one** proper eight-root record, each nonzero
  literal gap has at most \(L\) possible prime divisors. The
  total normalized weight of this record, including its name
  probabilities, is thus at most \(L\). Consequently (2)
  forces at least \(T/(L\ell)\) distinct true records. For a
  signed version without weights use a superlevel set of
  their total normalized nonnegative weights by layer cake.
  At \(d=0\) simply use all admissible records.
* From \(x_1,y'_1,x'_2,y_2\), the original four positive
  roots, **and the eight names**, recover all four negative
  roots by raw CRT. For example \(x'_1\) has residues \(x_1\)
  mod \(q_1\) and \(y'_1\) mod \(p'_1\); \(y_1\) has residues
  \(x_1\) mod \(p_1\) and \(y'_1\) mod \(s_1\). The other book
  uses the reverse orientation. Each specified class has a
  unique actual lift or the record is absent. The singleton
  condition is essential: \(PQ>n\) alone does not give this
  at polynomial height.
* For a **single fixed tuple** chosen by signed averaging
  the guaranteed stock is only \(T/(L\ell P^4Q^4)\).
  No assertion of full mass for that tuple is intended.
* At \(\ell=1\) one may take \(a=b=1/2+\xi\) for any
  \(0<2\xi<\delta\). More generally \(c<2\delta\) is
  possible by taking \(a\) just below \((1+\delta)/2\)
  and \(b\) just above \((1-\delta)/2\). Thus a simultaneous
  old prime \(\ell\asymp n\) is available here if
  \(\delta>1/2\), **not** at every positive excess.

## 2. Launch on the original wave with singleton charts

For each \(p,q,s\), remove from \(A\) every root in a
nonsingleton raw class modulo \(pq\) or \(ps\), obtaining
\(B_{pqs}\). For a fixed root the mean deletion probability
is at most \(\epsilon=Ln/(PQ)\): take the other root first
and count the two different prime divisors of their
nonzero difference. This is power-small. Hence
\[
   \mathbb E_{p,q,s}\int |F_A-F_{B_{pqs}}|^8
                             \le\epsilon T                       \tag{3}
\]
by looking at one slot of an actual octet in the deletion set.

For fixed vertical primes define the directed chord wave
\[
 A_{xy}(t;q,s)=
   1_{x\ne y}\mathbb E_{p\in\mathcal P}
     p\,1_{x,y\in B_{pqs}}1_{p\mid x-y}\ e(t(z_x-z_y)),
 \qquad V_{qs}(t)=\sum_{x,y} A_{xy}(t;q,s).
\]
It is important that both endpoints of a given chord use the
**same** trimmed alphabet. Thus \(V_{qs}\) is real and
\[
 V_{qs}
   =\mathbb E_p p\left(
        \sum_{i\bmod p}|F_{B_{pqs}\cap(i+p\mathbb Z)}|^2
                       - |B_{pqs}|\right)
   \ge \mathbb E_p |F_{B_{pqs}}|^2-2Pn .
\]
Jensen and (3) give
\[
 \left\|\mathbb E_{p,q,s}|F_{B_{pqs}}|^2-|F_A|^2
                                \right\|_{L^2(G(t+d)\,dt)}
               \le 2\epsilon^{1/8}\sqrt T .
\]
Indeed bound the norm first by the ordinary fourth norm times
\(T^{1/4}\), then use Hölder on the difference of squares
and \(\int|F_{B_{pqs}}|^8\le T\). The constant \(2Pn\)
has weighted norm \(\le LP n^2=o(\sqrt{T/L_0})\).
The pointwise bound on \(V_{qs}\), the positive part,
and Jensen now give
\[
          \int\mathbb E_{q,s} V_{qs}^2 G(t+d)\,dt\ge T/L .        \tag{4}
\]

Place a positive square on the two **actual endpoint**
labels and include the two normalizing factors:
\[
 U(t)=\mathbb E_{q,s}qs
       \sum_{i\bmod q,\ j\bmod s}
         \left|\sum_{\substack{x\equiv i(q)\\ y\equiv j(s)}}
                             A_{xy}(t;q,s)\right|^2
       \ge\mathbb E_{q,s} V_{qs}(t)^2.
\]
This is nonnegative everywhere. Therefore with
\(G_{\ell,d}(t)=\ell^{-1}\sum_{j\bmod\ell}G(t+d+j/\ell)\),
\[
                 \int U G_{\ell,d}\ge T/(L\ell).                \tag{5}
\]
In the expansion the two horizontal primes are independent
because the average over \(p\) is **inside** the square.
This is not the same weight as reusing one raw row modulus.

## 3. First-book deletions and clipping

Write \(C(v)=\widehat G(v)\). It is even, nonnegative and
at most \(Ln^2\); \(\sum C(v)^2=T\).
The mixed sum in (5) pairs a marked first book against
one ordinary four-root coefficient at the same lag.
Horizontal nonliteral chords already have bounded normalized
weight \(L\), by the divisor bound. For a vertical edge the
corresponding bound is \(L\) if its gap is nonzero but
\(2Q\) if the gap vanishes. We account for the latter
explicitly.

* For \(v=0\) there are \(\le Ln^2\) choices of the two
  horizontal chords by nonzero difference multiplicity.
  Thus \(C(0)\) gives total price \(\le LQ^2 n^4\).
  This is negligible in (5) by \(Q^2\ell\ll\lambda^2\)
  with a power margin.
* At \(v\ne0\), if \(x=x'\), then \(y\ne y'\) and
  the absolute coefficient is at most \(LQ n\) for each
  nonzero tail score difference: choose the common head,
  then the tails by the divisor bound. The squared sum over
  the at most \(n^2\) possible differences is \(\le LQ^2 n^4\).
  Cauchy against \(C\) gives \(\le L Q n^2\sqrt T\)
  **before** the lag mark. The same holds for \(y=y'\).
  Both are power-small relative to \(T\).
* All other internal repetitions with nonzero vertical gaps
  cost at most \(L nT_6\) before the lag mark. Indeed among
  ordinary true octets, an opposite-sign coincidence contributes
  \(nT_6\), and a same-sign one is bounded by this using
  \(|F_A(2t)|\le n\) and the remaining six factors.
  Every surviving normalized name weight here is at most \(L\).

For nonzero \(v\), all these absolute prices gain \(L/\ell\)
for almost every extra lag prime by the divisor average and
Markov; likewise \(\sum_{0\ne v:\ell\mid v} C(v)^2\le LT/\ell\).
All exceptional sets are independent of \(d\).
Keep in \(R(v)\) the normalized count of internally proper
first books at nonzero \(v\), **including** the singleton
tests but not yet requiring distinct prime names. Thus
\[
            \operatorname{Re}\sum_{\ell\mid v} R(v) C(v)e(-dv)
                                   \ge T/(L\ell).
\]
Use \(b_*(v)=\min(1,C(v)/(K R(v)))\) for \(R(v)>0\),
zero otherwise. Since
\(0\le RC-K b_* R^2\le C^2/(4K)\), a large subpower \(K\)
suffices to give
\[
            \operatorname{Re}\sum_{\ell\mid v} b_*(v)R(v)^2 e(-dv)
                                    \ge T/(L\ell).                \tag{6}
\]
This preserves the same real \(d\); simply squaring a signed
quantity would not suffice. Reversing the two horizontal
chords, with their two names, preserves the counts and
negates \(v\), so \(b_*\) is even. The two sets of four names
are now independently averaged. All cross-book slot
coincidences have absolute price \(\le LnT_6\) before the
lag test, as each of the eight nonzero edge gaps has bounded
normalized name weight. These too are negligible after the
same nonzero-lag average.

## 4. Eight pairwise different names

We include the repeated-prime price to handle edges from
**different books** as well. Because the pools are disjoint,
a repeated prime can only occur on two horizontal edges or
two vertical edges. Each such pair of edges has four distinct
endpoints, and each edge joins a positive to a negative
slot. Recut the original octet along this pair of edges,
orienting the score differences from positive to negative.
The sum \(u\) of these two differences is an integer, not
necessarily the old lag \(v\).

Ignore the old lag mark temporarily, keeping \(v\ne0\).
All other proper edge labels cost \(\le L\). Use
\(\mathcal D=\mathcal P\) or \(\mathcal Q\) at scale
\(D=P\) or \(Q\); let \(r_h\) be the nonzero score difference
count with raw edge divisible by \(h\in\mathcal D\).
The chord caps and Young's inequality give
\[
   \|r_h\|_1\le Ln^2/D,\quad
   \|r_h\|_\infty\le L,\quad
   \|r_h*r_h\|_2^2\le Ln^6/D^3.
\]
The two equal names, still drawn in the original independent
average, cost \(h^2/|\mathcal D|^2\le L\) per possible \(h\).
At \(u\ne0\) each such \(h\) divides \(u\).
Thus their price against the remaining four slots is at most
\[
 \begin{split}
 L\sum_{h\in\mathcal D}\sum_{0\ne u:h\mid u}
                   (r_h*r_h)(u) C(u)
 &\le L\left(\frac{n^6}{D^2}\right)^{1/2} T^{1/2}
            =\frac{Ln^3\sqrt T}{D}.
 \end{split}
\]
Here \(\sum_{h,u\ne0:h\mid u} C(u)^2\le LT\) by divisors.
The ratio to \(T\) is at most \(Ln/(D\lambda)\),
power-small by (1). At \(u=0\) just bound the possible
common labels of a nonzero raw gap by \(L\), the two
opposite nonzero score chords by \(Ln^2\) and the other
coefficient by \(Ln^2\). This costs \(Ln^4\). Since the
**original** \(v\) was nonzero throughout, restore its
independent prime mark by averaging, gaining \(L/\ell\)
on both absolute prices, not by assuming \(u\ne0\).
This proves (2).

The proof combines the [independent four-chord test](../notes/support-astra63-proper-c6-true-translate-lift.md#both-books-four-distinct-auxiliary-primes)
with the [head-cut lag clipping](original-independent-head-cuts.md).
The [integer controls](../experiments/original_eight_distinct_crt_cuts.py)
check the singleton decoders, signed expansion, clipping and
the recut repeated-name price separately on genuine cubic data.

**Remaining challenge.** Even though the *vertices* have
unique lifts, each true edge only pays for its own possible
prime names **after** both endpoints are seen. At
\(\ell=1\) a bound \(n^{5+o(1)}\) on the total normalized
proper inventory, or an early \(n^{1+o(1)}\)-size menu of
name tuples per positive source accounting for it, would
suffice. This is the next test, not a consequence of the CRT
singleton property. No general scalar upper is proved.
