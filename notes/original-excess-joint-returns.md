# Hereditary excess lowers absolute joint collisions below both critical scales

**PROVED implications of excess; scalar cut OPEN.** The improvement over
the [bounded-order relative return](../checkpoints/original-return-bridge-bounded-pte.md)
is an **absolute** bound below \(n^{-6}\) at fixed order, even allowing
a positive power of extra height. At critical height we also go below
\(n^{-4}\) on the raw-plus-score graph. These are on the actual
alphabet, with no conditioning on a large-value witness.

## 1. Statements

Fix an integral cubic \(f\) of degree three. Write \(A\subset[-M,M]\)
for \(n\) distinct integers and \(T(A)\) for the eighth scalar score
count. Assume, for fixed \(0<\delta\le 1\),
\[
  T(A)\ge n^{5+\delta},\qquad
  T(B)\le (|B|/n)^5 T(A)\quad(B\subseteq A).
  \tag{1}
\]
This is the usual hereditary choice: maximize \(T(B)/|B|^5\).
One must apply the height hypothesis below to the **resulting**
cardinality, not automatically the original one. Set
\(L=\log n,\ U=\log L,\ E=L/U\). Take the differences \(\Delta g\)
of sums of \(g(x)\) on two independent uniform ordered \(t\)-words
of actual roots; write \(\Delta_j=\Delta x^j\).

* Suppose \(M\le n^{2+\mu}\) for a fixed \(0\le\mu<\delta/4\).
  There are \(c>0,t_0<\infty\) such that uniformly for
  \(t_0\le t\le L\),
  \[
   \boxed{\Pr(\Delta_1=\Delta_2=\Delta f=0)
                          \le n^{-6}\exp(-c E\log t).}                 \tag{2}
  \]
  In particular a sufficiently large **fixed** order beats
  \(n^{-6}\exp(-P E)\) for every prescribed fixed \(P>0\).
  The gain becomes a power of \(n\) at \(t=\lfloor L^\alpha\rfloor\),
  any fixed \(0<\alpha\le1\). One may replace \(\Delta f=0\)
  by \(|\Delta_3|\le W\) if, for some fixed \(\eta>0,D\ge0\),
  \[
    1\le W\le n^{\delta-4\mu-\eta},\qquad
    |A\cap I|\le e^{D E}\quad (|I|=W^{1/3}).                           \tag{3}
  \]
  In this extension constants may also depend on \(\eta,D\).
  In the exact case take \(W=1,\ \eta=\delta/2-2\mu,\ D=1\).
  On the lower equality \(\Delta f=\operatorname{lc}(f)\Delta_3\).

* Suppose \(M\le n^2\exp(B E)\) with fixed \(B\). There are
  \(C,C',c>0\) such that for \(k=\lceil U^C\rceil\) and
  \(e^{C'}k\le t\le L\),
  \[
    \boxed{\Pr(\Delta_1=\Delta f=0)
                         \le n^{-4}\exp(-c E\log(t/k)).}              \tag{4}
  \]
  For just \(M\le n^{2+o(1)}\), every fixed \(0<\alpha\le1\)
  still gives \(n^{-4-c'\alpha}\) at \(t=\lfloor L^\alpha\rfloor\)
  for some \(c'>0\) independent of \(\alpha\).

## 2. A true square vertical, without counting repeated gaps twice

For \(Y\subset[-M,M]\) with \(m\) roots, set
\[
 Z_j(Y)=\{\Delta_2:\Delta_1=0\text{ on two }j\text{-words of }Y\}.
\]
For \(M_0=\max(M,m^2)\le m^{2+\nu+o(1)}\) and
\(0\le\nu<1/4\) we claim
\[
                    |Z_4(Y)|\ge m^{2-4\nu-o(1)}.                    \tag{5}
\]
Here we need all the allowed words, not just sums of preselected
positive chords. We adapt the
[true four-chord sieve, §§2–4](../checkpoints/original-zero-raw-four-chords.md).
There are two differences from the cubic proof.

First, for \(h>0\) let \(m_h\) count the pairs \((x+h,x)\in Y^2\).
For each \(h\) with \(m_h\ge2\), fix the least such base \(x_0\).
Each other base gives the nonzero vertical
\(2h(x-x_0)\in Z_2\subset Z_4\). The number of preimages per
nonzero integer is \(m^{o(1)}\): choose a divisor \(h\), recover
\(x_0\) from the table of minima and solve for \(x\).
Thus \(\sum_{m_h\ge2}m_h\le m^{o(1)}|Z_4|\).
The same argument would not count **all ordered pairs of bases**
with subpower ambiguity.

Put \(\sigma=m^2/M_0\), \(H=2M_0\). Suppose
\(|Z_4|\le H\sigma^5 m^{-\epsilon}\) along a sequence.
Choose \(0<\rho<\min(\epsilon,1-4\nu)\),
\(R=\sigma^{-4}m^\rho,\ P=\sqrt R\).
Sum over distinct \(k=pr\) with \(P\le p,r<2P\), \(p\) prime,
\(r\) integral. There are at least \(R m^{-o(1)}\) choices.
As \(R\le m^{4\nu+\rho+o(1)}=o(m)\), Cauchy in residues modulo
each \(k\) supplies \(\gg m^2/k\) positive gaps \(h=kD\) with
multiplicity. Each pair belongs to at most \(m^{o(1)}\) such
\(k\)'s. Remove the repeated gaps by the previous paragraph.
Then remove every \(D\) dividing a nonzero member of \(2\cdot Z_4\)
(here \(2\cdot\) denotes dilation). This costs
\(\ll m^{o(1)}R|Z_4|\ll m^{2+\rho-\epsilon+o(1)}\) remaining
incidences, since there is now at most one chord per \(D,k\).
Thus some \(D\le H/R\) gives a table
\[
   B=\{(k,g_k): x-y=Dk,\ g_k=(x^2-y^2)/D=k(x+y)\},
   \quad |B|\ge\sigma Rm^{-o(1)}\ge R^{3/4}m^{\rho/4-o(1)}.
\]
Two differences of table points with the same first coordinate
have the same second: otherwise restore \(D\) to get a forbidden
nonzero vertical in \(Z_4\). Hence \(|B-B|\le 8R+1\).

By §3 of the cited sieve a nonzero polynomial of degree \(O(R^{1/4})\)
contains a positive fraction of \(B\) in its zero set. Indeed all
its inputs are as there: \(k\mid g_k\), distinct first coordinates,
the same prime-factor interval, \(R^{O_\rho(1)}\) height (with
\(\nu<1/4\)), the difference bound and the power margin over
\(R^{3/4}\). Nonlinear components of total degree \(s\) cost
\(O(s\sqrt R)\) by translation Bézout as there. An affine line
containing two points has equation \(ag_k=bk+c\) of polynomial
height with integer coefficients, \(a\ne0\). If \(c\ne0\)
then \(k\mid c\), giving \(m^{o(1)}\) points.

The second difference from the cubic case is that a zero intercept
permits a whole **common-sum line**. But two distinct points there
would give \(x+y=x'+y'\) and
\[
   x^2+y^2-x'^2-y'^2=D^2(k^2-k'^2)/2\in Z_2\setminus\{0\},
\]
contrary to the deletion of \(D\). This explains the use of the
full vertical, including this positive-pair comparison. Total
coverage is \(O(R^{3/4})\), impossible. This proves
\(|Z_4|\ge H\sigma^5 m^{-o(1)}\) and hence (5).

## 3. A fixed-order lower-law gain on the excess alphabet

Write \(R_1(x)=x,\ R_2(x)=(x,x^2)\), and \(b_t^{(i)}\)
for the probability of exact equality on \(R_i\).
By [hereditary raw spread, (2)–(3)](original-hereditary-raw-energy-diffusion.md),
for every \(Y\subseteq A\) of size \(m=n^{1-o(1)}\),
\[
  8^{-8}T(A)(m/n)^8\le T(Y)\le m^4 n^{o(1)}|Y-Y|,\qquad
                |Y-Y|\ge n^{1+\delta-o(1)}.                          \tag{6}
\]
The first comparison uses the complement in (1); the second is
the genuine chord factorization, not a converse to Balog–Szemerédi.
Under the height hypothesis for (2), (5) applies with
\(\nu=\mu\) since \(M\le m^{2+\mu+o(1)}\).
Translate the square vertical by a genuine chord for each raw gap.
Then
\[
   |5R_2(Y)-5R_2(Y)|\ge |Y-Y|\,|Z_4(Y)|
                     \ge n^{3+\delta-4\mu-o(1)}.                      \tag{7}
\]
Thus for any fixed small \(\xi>0\) and all sufficiently large
fixed orders \(s\), hence all \(t\ge s\), we have
\[
  b_t^{(1)}\le n^{-(1+\delta)+\xi},\qquad
  b_t^{(2)}\le n^{-(3+\delta-4\mu)+\xi}.                              \tag{8}
\]
Only the second needs the height in (2); for the first any
fixed polynomial height suffices. If either bound failed at
arbitrarily large orders and sizes, take a diagonal subsequence
with limits of every fixed-order negative log collision divided
by \(L\). By monotonicity their supremum is at most the asserted
positive exponent minus \(\xi\). Apply the
[first flattening](../checkpoints/original-projected-high-vertical-equivalence.md#2-two-flattenings-without-a-loss-for-the-lower-coordinates)
to that lower law. It gives such a \(Y\) in a translated host
of at most this exponent plus \(o(1)\), doubling \(n^{o(1)}\).
Fixed-fold Plünnecke contradicts (6) or (7).

## 4. The same return carries a thin enough vertical

For (2) take
\(G=(x,x^2,\lfloor x^3/W\rfloor)\), lower \(R_2\),
\(k=6,\ r=3,\ g=\delta-4\mu\).
For (4) take \(G=(x,f(x))\), lower \(R_1\),
\(k=\lceil U^C\rceil,\ r=1,\ g=\delta,\ W=1\);
choose \(0<\eta<\delta\) in this case. Write \(a_j\) for the
exact collision probability on \(G\), \(b_j\) for that on the
lower reading. In both cases
\[
            a_k\le n^{-r-3}\exp(C_1 E),\qquad
            b_t\le n^{-r-g+\eta/4} \quad(t\ge s).
\]
The starts are respectively
[the coarse Schippa bound (8)](../checkpoints/original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
(its required margin \(3-\log_n W\) is at least two) and
[the quantitative chord start](support-astra63-quantitative-chord-start-variable-projected-amplitude.md).
The second bound is (8).

Suppose \(a_t\ge n^{-r-3}e^{-cJ}\),
\(J=E\log(t/k)\), \(e^{C'}k\le t\le L\).
Choose \(C'\) large enough that \(t\ge s\) and \(t/k\ge64\).
The parameters in
[the bridge §§2.1–2.3](../checkpoints/original-return-bridge-bounded-pte.md#2-a-relative-growth-dichotomy)
then satisfy
\[
 D_*=\log(a_k/a_t)\le C_1 E+cJ,\quad
 B_*=\log(b_t/a_t)\le (3-g+\eta/4)L+cJ,\quad
 h=1+\log L+D_*/\log(t/k).
\]
The bridge construction through its (7) does not require \(B_*\)
small. In particular it supplies a convex chart of rank \(O(h)\)
carrying at least \(n e^{-O(h\log(2h))}\) true roots and with at
most \(\exp(B_*+O(D_*+h\log(2h)))\) distinct last readings at
zero lower reading. It works also in two coordinates as detailed
in §3 of the quantitative chord start. As \(J\le L\),
\[
 h=o(L),\qquad D_*+h\log(2h)\le O(c+C_1/C')L+o(L).
\]
For (2), append the actual cubic via the width-\(W\) slab in
the bridge; the vertical costs at most a further \(2W+1\).
For (4), append \(x^2\) on an independent integer coordinate
in \([-M^2,M^2]\); the exact vertical does not enlarge. Thus
in either case the true vertical in this rank \(o(L)\) chart
has size at most \(n^{3-3\eta/4+O(c+C_1/C')+o(1)}\). By
[exact vertical occupancy (2)](../checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md)
the count of carried roots is at most the cube root of this
size times \(n^{o(1)}\), a contradiction for large enough \(C'\)
and then small enough \(c\). In (2), \(|\Delta_3|\le W\) allows
at most \(2t+3\) integer last-coordinate defects, each with
probability at most \(a_t\) by Cauchy. This factor and the change
from \(\log(t/6)\) to \(\log t\) are absorbed by decreasing \(c\).

Finally if \(M\le n^{2+o(1)}\) and \(t=\lfloor L^\alpha\rfloor\)
in (4), take the
[qualitative fixed start (8)](../checkpoints/original-zero-raw-four-chords.md#5-arbitrary-linear-compensation-and-high-moments)
at \(a_k\le n^{-4+\tau\alpha}\) with \(\tau>0\) small and
\(k=k(\tau\alpha)\) fixed. The same argument gives
\(D_*+h\log(2h)\le O(\tau+c)L+o(L)\) since
\(\log(t/k)=(\alpha+o(1))U\), with constants independent of
\(\alpha\). This proves the last assertion.

## 5. Sharpness of the two reference exponents

For \(f=x^3,\ A=d[1,n]\) with \(1\le d\le n\), the scalar
count is \(\ge n^5/4\). For fixed \(t\), joint positive sums
on the full moment curve or on \((x,x^3)\) occupy at most
\(O_t(n^6)\) or \(O_t(n^4)\) cells respectively after undoing
the dilation. Cauchy prevents both improvements on that family.
The square vertical has size at most \(O(n^2)\) there as well.
The extra information in (1) is essential to this proof.

[Actual octet transfer and next test](../checkpoints/original-excess-joint-returns.md)
 · [Exact finite audit](../experiments/original_excess_joint_returns.py).
