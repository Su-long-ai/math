# Primitive normalized scores, unit-score penalties, and the cross-word move

2026-12-16 UTC. These are exact primitive comparisons and
conditional relative sector estimates, **not** the global
\(3/4-\delta\) energy theorem. All roots and scores are
physical integers. The frozen cutoff remains \(y=(\log X)^{3/2}\).

## 1. Exact normalized-pair PSD at the true maximum height

Choose the original sum pairing or one of the two positive
difference pairings; use the same sign pattern on both books.
Discard a zero difference score (it can only be trivial in
a proper additive word). Put \(s(X)=u,s(Y)=v>0\) on actual
ordered **primitive** pairs \(X,Y\), \(g=(u,v)\).
Their unique primitive scales are
\[
 d_1=v/g,\qquad d_2=u/g,\qquad s=\operatorname{lcm}(u,v).
\]
The word \(d_1X,d_2Y\) is primitive. Both scales are genuinely
smooth iff the parts of \(u,v\) prime to the old palette
agree exactly. Thus the admissible rough-score condition is
equality of two ordinary integer labels.

Let \(M_X\) be the maximum of the two roots of \(X\), and
\(\lambda_X=M_X/u\), similarly for \(Y\).
The actual maximum physical height is
\(H=s\max(\lambda_X,\lambda_Y)\). For a bank with tilt
\(p^{a_p}\) per depth of the two internal gcds, put
\(a_p=0\) outside the bank and suppose \(0\le a_p\le\beta/2\).
At weight \(H^{-\beta}\) the exact kernel, with one-body
weights \(M_X^{-\beta/2},M_Y^{-\beta/2}\), is
\[
 1_{\mathrm{rough}(u)=\mathrm{rough}(v)}
 \prod_{p\ {\rm old}}p^{-(\beta/2-a_p)|v_p(u)-v_p(v)|}
 \exp\!\left(-\frac{\beta}{2}|\log\lambda_X-\log\lambda_Y|\right).
\]
Both exponential kernels are positive-semidefinite (the
one-dimensional \(e^{-c|x-y|}\) kernel, or its discrete
AR(1) restriction). This gives the true maximum height
with **no opposite-book comparability assumption**.
No common-gcd convolution or finite approximation to an
Euler factor is used. A sharp cap \(H\le T\) is not
asserted PSD; this is an exact homogeneous calculation. In fact
at the permitted boundary \(a_p=\beta/2=1\), on the actual
primitive sum pairs \((2,3),(1,5),(3,4)\), the cap \(H\le25\)
keeps the two edges out of the first pair (physical maxima 25
and 21) but deletes the edge of physical maximum 35.
The normalized Gram off-diagonal entries are then \(18/25,20/21,0\),
with diagonal 1 and negative determinant.

One exact bounded variant, distinct from a sharp height cap:
allow a common physical score multiplier with **un-tilted**
common gcd and cap each score-prime exponent separately at
\(m\). The local kernel is
\(C^{|i-j|}\sum_{e=\max(i,j)}^m p^{-\beta e}\).
For \(i\le j\) it is \(A_iB_j\) with
\(A_i=p^{-ai}\) and
\(B_j=\sum_{e=j}^m p^{-\beta e}p^{aj}\).
The ratio \(A_i/B_i\) increases for \(\beta\ge2a\), so this
is a nonnegative-level minimum kernel after diagonal conjugation.
Independent rectangular caps therefore tensor; covering a
hyperbolic height cap by such boxes without a density loss
is not supplied.

For a bank prime with normalized score exponents \(e,f\),
its contribution to the unit score is \(p^e\) precisely
when \(e=f\) (exponent zero is harmless): unequal exponents
put \(p\) in a physical scale; equal positive exponents
put \(p\) in neither scale and all four roots are units.
Thus a unit-score tilt \(S^\gamma\) remains PSD.
After absorbing \(p^{\gamma e/2}\) into each book, the
local kernel is \(D K D+(I-D^2)\), where
\(K_{e,f}=p^{-(\beta/2-a_p)|e-f|}\) and
\(D_{e,e}=p^{-\gamma e/2}\). Its unequal-exponent entries
have the extra factor at most \(p^{-\gamma|e-f|/2}\).
A duplicate pair in this native chart has forced
\(d_1=d_2=1\). This does **not** remove the large
cross-owner diagonal in the other chart.

## 2. Very high primary, all normalized-row degrees

Use all primes up to \(y\) for the tilt in this section.
For each properly nontrivial primitive word and orientation,
let \(G=G_1G_2\) be the product of its two true internal gcds
and \(S\) the smooth part of the common nonzero score on
primes dividing none of the four roots. Define \(F'(H)\)
with the largest weight \(G^a S^\gamma\) over its three
orientations, summed over proper primitive words of
height at most \(H\). In particular \(GS\mid s\).
At an extremizing height \(T\) for \(F'(H)/H^\beta\),
write \(K=F'(T)/T^\beta\). Use \(T\ge X^\delta\), \(K\ge1\);
a hypothetical fixed-power excess puts the maximum at
a macroscopic height, since \(F'(T)\le T^{1+a}X^{o(1)}\)
for \(a\ge\gamma\). The following finite counts use only
\(F'(H)\le K H^\beta\) for \(H\le T\), not a sharply
cut PSD argument.

Dyad \(G_1\asymp D_1,G_2\asymp D_2\) and let
\(U\asymp T/(D_1D_2)\), \(k=s/(G_1G_2)\).
The primitive normalized scores are \(u=G_2k,v=G_1k\).
If \(k_B\) is the smooth part of \(k\), then \(S\mid k_B\),
\(u_B=G_2 k_B\), \(v_B=G_1 k_B\). For fixed \(u\) there
are divisor-many \(G_2\) and at most \(T^{o(1)}D_1^{1/3}\)
choices of \(v\); the reverse degree is
\(T^{o(1)}D_2^{1/3}\).

A normalized score row is high if it contains at least
four primitive ordered pairs in the chosen sign chart.
At a positive difference, one pair can share a root with
at most two distinct other pairs at the same difference.
At a sum, only reversal is possible. Hence in a high
row, \(r^2\) is at most four times the number of comparisons
with four distinct roots. These comparisons are themselves
primitive, and the score weight \(u_B^\gamma\) is a
true unit score tilt. Low rows have \(r\le3\).

* **Both high.** Use \(S^\gamma\le (u_B v_B)^{\gamma/2}
  (D_1D_2)^{-\gamma/2}O(1)\), and Schur with the two
  degree bounds. The high-row norms are at most constants
  times \(F'(T/D_i)^{1/2}\). This gives
  \[
  K T^{\beta+o(1)}
  (D_1D_2)^{a+1/6-(\beta+\gamma)/2}.
  \]
  Thus it pays any polynomial primary height if
  \(\gamma>2a+1/3-\beta\).
* **Both low.** The total is at most
  \(T^{o(1)}(D_1D_2)^{a+1/3} U\).
  Here \(\sum_{k\le O(U)} k_B^\gamma\ll U T^{o(1)}\):
  expand over smooth divisors and use
  \(\sum_{d\ {\rm smooth}}d^{\gamma-1}=T^{o(1)}\)
  for \(\gamma<2/3\).
* **First low, second high.** Fix \(G_2\), then Cauchy
  over \((G_1,k)\). The real second score \(v=G_1 k\)
  has divisor-many such \(G_1\); the \(v_B^\gamma r(v)^2\)
  term is controlled by proper \(F'(T/D_2)\).
  The reverse Cauchy weight is at most
  \(k_B^\gamma D_1^{-\gamma}\) because \(v_B=G_1 k_B\).
  This gives
  \[
  T^{o(1)} K^{1/2}
    D_2^{1/3}(T/D_2)^{\beta/2}
    D_1^{1/6-\gamma/2} (D_1D_2)^a U^{1/2}.
  \]
  Reverse the books for the other profile.

For example \(a=.34,\gamma=.275,\beta=.748\) give a fixed
margin below \(K T^\beta\) in every profile whenever
\(D_1D_2\ge T^{.98}\), including the maximum-height edge.
At \(\rho=\log_T(D_1D_2)=1\) the worst one-low absolute
power is \(a+\beta/2+1/6-\gamma/2<.744\); at \(\rho=.98\)
it is \(<.746\). The both-high exponent is strictly negative.
The [previous low-private, imbalanced count](polylog-friable-energy-owner-tilt.md#3-separately-pay-low-supply-on-imbalanced-primitive-true-words)
also tolerates this tilt: its exponent becomes at most
\(\max(7/15+\gamma,2/5+a)+O(\epsilon+\kappa)<\beta\),
using \(S\le2T/G\). This does not yet bound mixed and
low profiles at every intermediate \(G\).

## 3. Real cross-product transport and its exact inverse

For a comparable-root proper primitive word
\(a+b=c+d\), write
\[
 a=G_1x,\ b=G_1y,\ c=G_2z,\ d=G_2w,\quad
 x+y=G_2 u,\quad z+w=G_1 u .
\]
Both normalized pairs are primitive and \((G_1,G_2)=1\).
Put \(g'=(y,w)\), \(g''=(x,z)\), \(y_0=y/g'\),
\(w_0=w/g'\), \(x_0=x/g''\), \(z_0=z/g''\).
The three integers \(g',g'',u\) are pairwise coprime:
for a prime in one of the two secondary gcds, the other
root of each normalized pair is a unit, so its score is a
unit. The four genuine smooth roots
\[
 (A,C,D,B)=(x_0w_0,y_0z_0,G_2w_0,G_1y_0)
\]
are organized as two individually primitive difference books.
One has
\[
 A-C=(u/g'')(D-B),\quad
 (A,D)=w_0,\quad(C,B)=y_0,
\]
where the parentheses in the last two equalities denote gcd.
The actual cross weights are therefore preserved whether
\(u\) is smooth or rough. They would also be preserved in
the unscaled \(g''\)-version after multiplication of the
second book by \(u\), since \((x,G_2u)=(z,G_1u)=1\).

The inverse is **injective on the ordered data**: exact gcds
of the crossed slots recover \(w_0,y_0\) and hence
\(x_0,z_0,G_1,G_2\). The nonzero score \(D-B\) yields
\[
 \frac{g'}{g''}=\frac{G_2 z_0-G_1 x_0}{G_1 y_0-G_2 w_0}
\]
in lowest terms, then \(u=(g''x_0+g'y_0)/G_2\) and all
original roots. For fixed small dyads \(g'\asymp J\),
\(g''\asymp L_0\), \(u\asymp U\), rough part of \(u\)
\(\asymp R\), and comparable original roots at \(T\),
the new book heights are \(H_A\ll TU/(JL_0)\),
\(H_B\ll T/J\). The old tilt \(G^a\) relates to
the actual new tilt \((w_0y_0)^a\) by a factor
\(O((J/U)^{2a})\). Here \(S\) is **not** tilted.

For each positive divisor expansion coefficient on the
new cross marks \(d_1\mid w_0,d_2\mid y_0\), count
primitive difference books at their signed scores with
\(d_1\) in the first root and \(d_2\) in the second.
On the part where both actual marked score profiles have
at least four pairs, apply the proper factorial bound
used above. The score ratio is \(u/g''\) in lowest terms,
so it determines \(u,g''\). Each fixed first score sees
at most \(T^{o(1)}L_0^{1/3}\) possible second scores
(\(u\) divides the first score); vice versa at most
\(T^{o(1)}U^{1/3}R^{2/3}\) (\(g''\) divides the second
and the actual rough/smooth parts of \(u\) can be listed).
Schur across scores and then Cauchy across the positive
divisor marks compare to two **proper primitive** tilted
energies in heights \(H_A,H_B\), not to full diagonal
norms. Consequently if \(F_a(H)\le K_a H^\beta\)
for the actual heights (unit-score tilt absent), the
rich-rich part of the original weighted count is
\[
 K_a T^{\beta+o(1)}J^{2a-\beta} L_0^{1/6-\beta/2}
 U^{(\beta+1/3)/2-2a}R^{1/3}.
\]
For smooth \(u\) every displayed variable exponent is
negative (take \(R=1\)) at the specified \(a,\beta\).
It does **not** bound the low-degree marked remainder:
when \(U\gg J\), the full product \(w_0 y_0\) can
exceed \(H_B\); exactly then the marked CRT book can
be forced to have just one pair on a real score.

The next test remains a real bound for intermediate
ownership/score singleton cells or a way to pay them
without introducing either tilted diagonal. This note
does not turn the separate potentials \(F_a,F'\) into
a single global recursion.

[Development exact regression](https://github.com/Su-long-ai/math/actions/runs/49729776691/job/153192870099)
checks the finite rational kernel identity on actual
primitive pairs and the injective transport, including
rough coefficients and two actual secondary gcds.
