# Two independently averaged head cuts and a true four-source decoder at every fixed excess

**Proved supply. The unrestricted scalar estimate is open.**
Use only one shared raw modulus in the two books. Impose a
second raw congruence on the two *heads* of each book, but
do **not** require that congruence on its tails. Average those
head cuts **before** clipping the integer lag. This gives a
parameter-free (after the global chart choice) two-head CRT
decoder for every fixed excess, with just an ordinary integer
binary sum left. Near sixth power it reaches signed stock
\(n^{4-o(1)}\) on one source rule, not just \(n^{3-o(1)}\).

This is different from [full rectangles](original-raw-crt-rectangle-hexagon.md):
the complementary two tails need not be congruent at a
head prime, those primes need not agree between books,
and the real lag need not be a multiple of either one.

## 1. Result

Use the conventional monotone comparable shell of polynomial
height, fixed integral cubic scores \(z_x=f(x)\), \(n=|A|\).
Write \(e(t)=\exp(2\pi i t)\),
\(F_D(t)=\sum_{x\in D}e(tz_x)\), \(G_D=|F_D|^4\).
Binary score sums and nonzero differences have multiplicity
\(L=n^{o(1)}\); losses denoted by \(L\) may change. Suppose
\[
 T=\int G_A^2\ge n^{5+\delta},\qquad
 H_A(d)=\int G_A(t)G_A(t+d)\,dt\ge T/L_0,\qquad L_0=n^{o(1)}.
\]
Take distinct prime scales \(p\asymp P=n^a,\ q\asymp Q=n^b\)
in the sense that the primes must be distinct, but the two
scales may be equal. Optionally take a third distinct prime
\(r\asymp R=n^c\), or just \(r=R=1\). Put \(m=pr\).
Use fixed exponents \(a,b>0,\ c\ge0\) with
\[
   a+b>1,\qquad 2\max(a,b)<1+\delta,\qquad
                         a+b+c<1+\delta.                    \tag{1}
\]
For almost all choices of \(p,r\) fix charts \(B_q\subset A\)
at almost all \(q\), with at most one root per *raw*
residue modulo \(pq\). All these choices precede \(d\).

A book in chart \(q\) is four distinct roots
\((x,y,x',y')\in B_q^4\) with
\[
 \begin{split}
  x&\equiv y,\quad x'\equiv y'\pmod p,\qquad x\equiv x'\pmod q,\\
  0\ne v&=z_x-z_y-z_{x'}+z_{y'}\in m\mathbb Z .
 \end{split}
\]
Take two books, with the **same integer** \(v\), requiring all
eight roots distinct. There are two global head primes
\(q_1,q_2\asymp Q\) from the chosen charts, **possibly equal**,
such that
\[
 \boxed{\quad
 \operatorname{Re}\sum_{\text{these pairs at }q_1,q_2}
                 b_*(v)e(-dv)\ \ge\ \frac{T}{L p^3r Q^2}.
                                                              \quad} \tag{2}
\]
The even weight \(0\le b_*(v)\le1\) depends only on the
integer lag once the prime pool and charts are fixed, not on
\(d\). The two selected primes can depend on \(d\).
At zero shift discard the weight. At other shifts one can
also select a superlevel set by layer cake.

### True source-only rule

Given the four positive roots \(x_1,y'_1,x'_2,y_2\), recover
\[
  x'_1\equiv (y'_1\bmod p,\ x_1\bmod q_1),\qquad
  x_2 \equiv (y_2\bmod p,\ x'_2\bmod q_2).
\]
Each named chart has at most one true lift. The last two
roots now have the **integer sum of scores**
\[
 z_{y_1}+z_{y'_2}
   =z_{x_1}+z_{y'_1}+z_{x'_2}+z_{y_2}-z_{x'_1}-z_{x_2}.
\]
Enumerate the at most \(L\) ordered pairs and test the
conditions. This needs no incoming \(v\) or unknown target
root. If desired, sort these actual candidates lexicographically
for each source and choose **one global rank** by signed
pigeonhole, losing at most \(L\). That gives at most one
output per source on the retained part. A selected rank is
not an assertion that a binary sum has a unique lift.

With \(r=1\), \(a=b=1/2+\xi\) works for any sufficiently
small fixed \(\xi>0\). More economically for \(0<\delta<1\),
take \(a=(1-\delta)/2+2\xi,\ b=(1+\delta)/2-\xi\).
Then (2) is at least
\(n^{(5+3\delta)/2-4\xi-o(1)}\).
Along a near-sixth sequence \(T=n^{6-o(1)}\), diagonalizing
fixed exponents gives \(n^{4-o(1)}\) with \(p=n^{o(1)}\) and
\(q_i=n^{1-o(1)}\). This means subpower density of the four
sources, **not** a \(1-o(1)\) proportion, and not full mass
in the eight-slot equation.

## 2. Charts and integer prices

For almost all \(p,r\), cap raw rows modulo \(p\) at \(Ln/p\)
and the simultaneous cells
\((x\bmod p,z_x\bmod r)\) at
\(D=L(1+n/m)\). Call the retained set \(B\). For a fixed
root, the mean original class sizes are bounded by these
quantities by the divisor average on nonzero root and score
differences, before any trimming. Markov with arbitrarily
large subpower slack applies. Then remove from \(B\) all
nonsingleton raw classes modulo \(pq\) to form \(B_q\).
A fixed root sees another in its cell with probability
\(\le Ln/(PQ)\) on average over the primes.

As in the [one-colour proof](original-native-one-common-color.md#2-a-fixed-genuinely-injective-alphabet),
the eighth moment of a discarded set in expectation is at
most \(T\) times the maximum single-root deletion probability,
by looking at one slot of a true octet. After Markov and
Hölder we have uniformly in \(d\) as above
\[
            \int G_{B_q}(t) G_B(t+d)\,dt\ge T/L
\]
for almost every pair \(p,r\) and then almost every \(q\).
Keep such a pool \(\mathcal Q\), of size \(\ge Q/L\).
Writing \(C(v)=\widehat G_B(v)\), we also have
\[
 C(v)\le Ln^2,\qquad
                 \sum_{v\ne0:\ m\mid v} C(v)^2\le LT/m.        \tag{3}
\]
For the second bound majorize before averaging by the
original coefficients and apply the divisor average to each
nonzero integer \(v\). This condition on \(p,r\) is fixed
before the head primes.

## 3. One-book signed supply

For each \(q\) use nonliteral horizontal chords \((x,y)\)
of \(B_q\) in a common raw row modulo \(p\). Write
\(g=z_x-z_y\). Their sum \(V_q(t)=\sum e(tg)\) is
\(\sum_{i\bmod p}|F_{B_q\cap(i+p\mathbb Z)}(t)|^2-|B_q|\).
Thus \(V_q^2\ge G_{B_q}/(2p^2)-n^2\). Partition these chords
by \(x\bmod q\) and \(g\bmod r\), and let \(U_q\) be the sum
of the squared absolute values of their waves over those
classes. By Cauchy
\[
 U_q\ge V_q^2/(qr),\qquad
       \int U_q(t)G_B(t+d)\,dt\ge T/(Lp^2Qr),                 \tag{4}
\]
since \(n^4p^2=o(T/L)\). The expansion has the two head
and lag marks, before paying the following deletions.

* At \(v=0\) choose one horizontal chord in \(\le Ln^2/p\)
  ways; its prescribed nonzero difference gives at most \(L\)
  mates. The price against \(C\) is at most \(Ln^4/p\),
  negligible since \(mQ\ll T/n^4\) with a power margin.
* For \(x=x'\) and \(v\ne0\) the two tails are in one
  simultaneous cell modulo \(p,r\). Their nonzero differences
  have total count at most \(nD\), multiplicity \(\le L\), and
  each permits at most \(Ln/p\) choices of the common head.
  By (3) the mixed price is at most
  \[
                      \frac{Ln}{p}\sqrt{nD T/m}.
  \]
  Relative to (4) this is at most
  \(L Q n^{3/2}\sqrt{mD/T}\), power-small by (1):
  for \(m\le n\) use \(Q^2n^4\ll T\), and above \(n\)
  use \(n^3mQ^2\ll T\) from \(mQ\ll T/n^4\) and \(Q<n\)
  with power margins (the binary bound gives \(T\le Ln^6\)).

After these deletions the heads lie in **different** raw
\(p\)-rows by the \(pq\)-singleton condition. All four roots
are automatically distinct. Let \(R_q(v)\) count the
surviving books and \(R_*(v)=\mathbb E_{q\in\mathcal Q} R_q(v)\).
The lower (4) holds for their average paired with \(C\),
including the phase \(e(-dv)\).

## 4. Clip after averaging, then use two actual divisors

Set \(b_*(v)=\min(1,C(v)/(KpQ R_*(v)))\) on positive
denominators and zero elsewhere. By
\(0\le R_*C-KpQ b_*R_*^2\le C^2/(4KpQ)\) and (3),
a sufficiently large subpower \(K\) gives
\[
       \operatorname{Re}\sum_v b_*(v) R_*(v)^2 e(-dv)
                              \ge T/(L p^3 r Q^2).             \tag{5}
\]
The average in this square has two independently summed prime
names; both are free variables even on configurations for
which the actual allowed names happen to coincide.

Here is the absolute contact price. Temporarily forget
\(q_1,q_2\) and the dependent charts, keeping \(B\), both
nonzero head differences and the other book conditions.
For a fixed same-position repeated head \(x_1=x_2\), choose
the two opposite chords \((x'_i,y'_i)\) in \(\le Ln^4/p^2\)
ways. The exact equality of lags prescribes \(z_{y_1}-z_{y_2}\).
If nonzero, there are at most \(L\) tail pairs, then the
common head has at most \(D\) choices: its raw row and score
residue mod \(r\) are fixed. If zero, the opposite chord
differences agree, giving \(\le Ln^2/p\) opposite pairs;
choose the common tail in \(\le n\) ways, then the head in
\(\le D\) ways. Thus the total is \(\le Ln^4 D/p^2\).
For a common tail use the same proof with the prescribed
difference of the two heads; swapping the two horizontal
chords takes care of the other slots.

For each such configuration the two nonzero literal head
differences each permit at most \(L\) prime divisors, giving
the **product** \(L/Q^2\) in the normalized double sum.
This would not follow for a single reused prime. Cauchy in
the shared root and \(v\) bounds any two different positions
by the same-slot square estimates for the averaged counts.
Hence all contacts in (5) cost at most
\[
                    \frac{L n^4 D}{p^2Q^2}.
\]
The relative loss is at most \(L n^4 mD/T\), power-small by
(1) and the original excess. Signed pigeonhole now gives (2).

More generally, keeping only lags admitting at least
\(T/(L n^4(n+m))\) pairwise disjoint books across the
whole pool still works after increasing the subpower loss:
apply the maximal-matching argument of the
[fixed-centre proof](original-fixed-center-affine-slope.md#4-a-matching-in-a-single-true-fibre)
to the averaged incidence counts. This does not assert that
the matching lies at a single chosen head prime.

**Next test.** At \(d=0\) an upper \(n^{5+o(1)}/(p^3rQ^2)\)
for the averaged proper inventory in (5), for some admissible
choice, would close the gap. Test the *linked* binary-sum
hits after the two deterministic head lifts. A hit bound for
one predetermined sum does not count how often the moving
sum lands in the binary image. The exact finite regression
checks that distinction; it is not evidence of any hypothetical
asymptotic excess.
