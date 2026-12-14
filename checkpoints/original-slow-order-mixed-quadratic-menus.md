# Slow-order mixed quadratic menus and true disjoint rows past the \(n^2\) modulus

**Proved here.** This variable-scale version of the
[projected-spectrum theorem](original-below-constant-retuned-quadratic-menu.md)
allows mixtures of a rational grid and many independent real grids.
It lowers the order for a saving past the \(n^2\) modulus from a power
of \(\log n\) to a power of \(\log\log n\). The saving at this shorter
order is subpower; the unrestricted scalar eighth moment remains **open**.

## 1. Spectrum and parameters

Use a fixed integral cubic \(f\) of degree three, \(|X|=n\),
\(X\subset[-M,M]\cap\mathbb Z\), and write
\[
 L=\log n,\quad U=\log L,\quad V=\log U,\quad E=L/U,\qquad
                    M\le n^2\exp(BE)
\]
with \(B\ge0\) fixed. All logarithms are natural. Constants may
depend on \(f,B\).

Choose positive integers \(Q,N_1,\ldots,N_m\), allowing \(m=0\), with
\(K=Q\prod_i N_i\le n^4\). Put
\[
 \beta=\log_n K,\qquad \sigma=2+\beta,\qquad b=\min(2,4-\beta).
\]
Independently draw an integer \(q\) uniformly from \([Q,2Q]\)
and \(\theta_1,\ldots,\theta_m\) from Haar measure on the circle.
Use
\[
 \mathcal B=\{a/q+\textstyle\sum_i j_i\theta_i:\ a,j_i\in\mathbb Z,\
                    |j_i|\le N_i\}\pmod1 .
\]
One may omit the rational term with \(Q=q=1\).

There are large constants \(C_0,C_2\) and a small \(c>0\) such that,
with \(k=\lceil U^{C_0}\rceil\), **any** parameters
\[
 e^{C_2}k\le t\le L,\quad J=E\log(t/k),\quad A\ge0,\qquad
        t(1+A)+m\big(A+\log(2(m+1)L)\big)\le cJ                       \tag{1}
\]
give the following result. Here \(t\) is an integer. Outside an exceptional
fraction \(\le e^{-cJ}\) of the choices, for **all** fixed complex
weights \(|w_x|\le1\),
\[
 \boxed{\left|\left\{\gamma:\sup_{u\in\mathbb T,\ v\in\mathcal B}
       \left|n^{-1}\sum_{x\in X} w_x e(ux+vx^2+\gamma f(x))\right|
                  \ge e^{-A}\right\}\right|
            \le n^{-b} e^{-cJ}.}                                      \tag{2}
\]
Here \(e(s)=\exp(2\pi i s)\). The exceptional set can depend on \(X\)
and the parameters, but not the weights. For \(m=0\) this includes almost
all primes at every fixed positive power scale for \(Q\). With no grid
there are no exceptions.

Take \(t=\lfloor U^{C_0+2}\rfloor,\ A=L/U^{C_0+4}\).
Then \(J=(2+o(1))EV\), and (1) holds even with \(m\le U^{C_0+2}\).
At every \(K\le n^2\) the measure is at most
\(n^{-2}\exp(-c'EV)\); at \(K=n^{3+o(1)}\) the baseline instead is
\(n^{-1+o(1)}\).

For the **entire** quadratic continuum, replace \(b\) by zero,
\(k\) by 6, \(m\) by zero and allow all \(e^{C_2}6\le t\le L\).
There are no exceptions. Thus for any prescribed \(P>0\), some
\(a_P>0\) gives measure at most \(e^{-PE}\) at normalized amplitude
\(e^{-a_P E}\), with both lower phases free: take \(t\) a sufficiently
large fixed constant and then \(a_P\) sufficiently small. This assertion
does not include the factor \(n^{-2}\).

## 2. Two starts, at different orders

For the mixed grids use **integer** lower labels
\[
 R(x)=\left(x,\; x^2\bmod q,\;
       (\lfloor D_i\{\theta_i x^2\}\rfloor)_{1\le i\le m}\right),
 \qquad D_i=\left\lceil100(m+1)e^A N_i\right\rceil ,
 \quad G=(R,f).
\]
Use least nonnegative residues. Omit the residue label when the
rational grid is omitted. In the continuum case take \(R=(x,x^2)\),
\(\sigma=6\). We prove (2) with arbitrary linear phases on
**all** the labels \(R\) and threshold \(e^{-A}/2\), which suffices:
substituting the rounded fractions has error at most
\(2\pi\sum_i N_i/D_i<e^{-A}/2\).

Write \(a_j(Y),b_j(Y)\) for independent positive length-\(j\)
collision probabilities on \(G,R\) with letters uniform on nonempty
\(Y\subset X\). For \(j\le 2L\), the lower support satisfies
\[
               |jR(X)|\le n^\sigma e^{O_B(E)+O(cJ)}.                  \tag{3}
\]
Indeed the raw and residue ranges cost \(O(jM)\) and \(O(jq)\);
the other ranges cost \(O(jD_i)\) each. In the continuum case use
\(O(j^2 M^3)\). All full and lower supports in use are polynomial,
even when the dimension varies.

For \(\eta=1/100\), on one good event,
\[
 \begin{split}
      a_k(X)&\le n^{-\sigma-b}\exp(O_{f,B}(E)+O(cJ)),\\
      a_{k_1}(X)&\le n^{-\sigma-b+\eta}
                         \quad\text{for a fixed } k_1=k_1(f,B,\eta).
 \end{split}                                                         \tag{4}
\]
For the first line take the
[quantitative chord start, §§1–2](../notes/support-astra63-quantitative-chord-start-variable-projected-amplitude.md)
from the independent secant-algebra calculation (af34147c), increasing
\(C_0\) if needed. By contraction at order \(k\) the raw-plus-score
return is at most \(n^{-4}e^{O(E)}\). If the exact square defect \(z\)
is zero as well, use the
[three-coordinate start at 6](original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
to bound that contribution by \(n^{-6}e^{O(E)}\). If \(z\ne0\),
one needs \(q\mid z\) and simultaneously
\(\|\theta_i z\|\le k/D_i\) for every \(i\).
The divisor bound for \(0<|z|\le 2kM^2\) and independence give probability
at most \(e^{O(E)}(2k)^m/K\), where \(m\log(2k)=O(cJ)\).
The minimum of \(6\) and \(4+\beta\) is exactly \(\sigma+b\).
Apply Markov with a factor \(2e^{cJ}\).

For the second line start at a **fixed** \(k_1\ge6\) at which
the raw-plus-score return is at most \(n^{-4+\eta/4}\), by
[the four-chord theorem, (8)](original-zero-raw-four-chords.md#5-arbitrary-linear-compensation-and-high-moments).
The same average and Markov work since \(m=O(L/\log L)\),
\(J\le L\) and \(c\) is sufficiently small. The union of the exceptional
sets has probability at most \(e^{-cJ}\). In the continuum both statements
use the exact three-coordinate start, \(k=k_1=6\).
On any \(Y\) the trivial inheritance factor is \((n/|Y|)^{2j}\).
It is crucial to use the fixed line of (4) for a subset of unspecified
full-exponent density.

## 3. Uniform lower-law cap, also for sufficiently large fixed orders

Suppose the stronger assertion in §2 fails on good grids. Denote its
high set by \(\mathcal E\), so \(|\mathcal E|\ge n^{-b}e^{-cJ}\).
The [real-part selection](original-below-constant-retuned-quadratic-menu.md#3-paying-for-the-lower-projection-at-the-final-order)
gives \(X_0\subset X\) with \(|X_0|\ge ne^{-A}/8\) such that
for every nonempty \(Y\subset X_0\) and every positive \(j\)
\[
          a_j(Y)\ge |\mathcal E|(e^{-A}/16)^{2j+1}/|jR(Y)|.           \tag{5}
\]
Indeed choose phases and rotate on \(\mathcal E\) to have real part
at least \(e^{-A}/4\), keeping roots whose average rotated real part
is at least \(e^{-A}/8\). Any subset then has real part at least
\(e^{-A}/16\) on a fraction at least \(e^{-A}/16\) of \(\mathcal E\).
Use Cauchy in the true lower rows of the \(j\)-th power and integrate;
absolute domination by the unweighted collision count is legitimate.

On this same \(X_0\), uniformly once \(t\) is large enough,
\[
                           b_t(X_0)\le n^{-\sigma+1/10}.               \tag{6}
\]
Here are details avoiding any dependence of a fixed-order choice on a
moving grid. If (6) failed for arbitrarily large \(t\) at arbitrarily
large \(n\), take a sequence with \(t,n\to\infty\) and \(\sigma,b\)
converging. We use just \(c\le\eta\) and (1), so \(A=o(L)\).
By monotonicity of the lower returns their limiting exponents at
every fixed order, after diagonal extraction, have supremum
\(s\le\lim\sigma-1/10\). The
[lower-only flattening](original-projected-high-vertical-equivalence.md#2-two-flattenings-without-a-loss-for-the-lower-coordinates)
gives \(Y\subset X_0,\ |Y|=n^{1-o(1)}\), with
\(|k_1R(Y)|\le n^{s+o(1)}\).
Specifically choose slowly growing orders \(l,4l\le2L\) with exponents
converging to \(s\). A heavy dyadic level in the law of the \(2l\)-sum
has additive energy ratio and mass \(n^{-o(1)}\), as in §2 of the
quantitative chord start. Polynomial Balog–Szemerédi–Gowers, averaging
all but one letter and fixed-fold Plünnecke give the asserted subset;
these arguments are dimension free in the integer group.
The fixed line of (4) and (5) at \(k_1\) then imply
\(s\ge\lim\sigma-\eta-c\), a contradiction (replace \(c\) by
\(\eta\) here if it varies). Thus (6) holds for all \(t\ge t_0\) and
all sufficiently large \(n\). Choose \(C_2\) large enough to have
\(t\ge t_0\).

## 4. The chart has small actual vertical

On the selected alphabet \(X_0\), (3)–(6) and inheritance at
\(k\) on this selection give
\[
 \begin{split}
 D&=\log(a_k/a_t)\le O_{f,B}(E)+O(cJ),\\
 B'&=\log(b_t/a_t)\le (b+1/10)L+O_{f,B}(E)+O(cJ).
 \end{split}                                                         \tag{7}
\]
Indeed \(k(1+A)\le t(1+A)\le cJ\). All constants here are
independent of \(C_2\) and of small \(c\). The
[return-bridge construction, §§2.1–2.3](original-return-bridge-bounded-pte.md#21-small-doubling-at-an-earlier-scale-with-mass-on-the-same-return)
with \(h=1+\log L+D/\log(t/k)\) gives rank \(r=O(h)\) and cost
\[
 h\log(2h)\ \le\ O_{f,B}(L/C_2)+O(cL)+o(L).
\]
Its use here is uniform in the ambient dimension. The signed walks,
entropy comparison, dyadic bands and packing require only polynomial
support and the homomorphic projection. In the
[short Bohr cover](original-short-bohr-rank-and-single-log-eighth-saving.md#12-small-and-large-radii-with-many-no-wrap-sums)
the same Parseval argument works on every finite-dimensional torus
with probability Haar measure. One sufficiently small axis frequency
per ambient coordinate recovers the whole integer vector, so discreteness
still holds. The no-wrap packing bounds the **address rank** by \(O(h)\)
independently of the ambient dimension.

Thus for any small fixed \(\epsilon>0\) take \(C_2\) sufficiently
large, then \(c\) sufficiently small, so that \(n^{1-\epsilon}\)
actual \(G\)-letters lie in a translate of a symmetric convex progression
of rank \(o(L)\), every fixed lower fibre having at most
\(n^{b+1/10+\epsilon}\) different score readings. Here we used
\(|X_0|\ge ne^{-A}/8\), \(A\le cL\), and the fibre bound
\(\exp(B'+O(D+h\log(2h)))\) in the construction.

For the mixed grids apply the
[true-coordinate lift](original-below-constant-retuned-quadratic-menu.md#4-use-the-return-bridge-before-projecting-and-lift-the-lower-digit-back-afterwards)
simultaneously. Recenter at one retained root in the doubled address
body. Each lower fibre in that body costs at most \(5^r\) times as
many score readings, by grouping modulo five in the lattice. Intersect
with the digit slabs \(|r_0|\le q,\ |r_i|\le D_i\), where \(r_0,r_i\)
are the respective linear digit readings on differences. Add the true
square coordinate \(y\) and \(m\) integer coordinates \(z_i\), using
\[
 |y|\le M^2,\qquad y\equiv r_0\pmod q,\qquad
                   |D_i\theta_i y-D_i z_i-r_i|\le1 .
\]
For actual differences use differences of \(\lfloor\theta_i x^2\rfloor\)
in \(z_i\). At \(y=0\) each digit has at most nine possible readings,
including the three possibilities for \(r_0\). The exact vertical
(raw and true square readings zero) therefore has at most
\(5^r9^{m+1}n^{b+1/10+\epsilon}\) different score readings.
The rank remains \(o(L)\). The continuum case already has
the true coordinates. By
[exact vertical occupancy, (2)](original-vertical-convex-occupancy-projected-cubic-spectrum.md)
this forces \(1-\epsilon\le (2+1/10+\epsilon)/3+o(1)\), impossible.
This proves (2), including the stronger lower-phase assertion.

## 5. Disjoint subsets at short growing order

In the example following (2), take \(K\le n^2\), a good grid and
\(\ell=\lceil 20U^{C_0+4}\rceil\). Draw two independent uniform
positive words of this length. Let \(T,T'\) be their score sums;
let \(P,P'\) be their sums of \(R\) **or any homomorphic image**
of these sums. In particular one can use just the raw total and
the total square residue modulo \(q\). Then
\[
       \Pr(T=T'\mid P=P')\le n^{-2}\exp(-c' EV).                      \tag{8}
\]
Indeed average the \(2\ell\)-th power over the dual of the discrete group
generated by the projected labels. Its characters pulled back to the
integer labels are among the phases already bounded: even on a subgroup
of the integer lattice every character extends by Smith normal form,
since every torus element admits roots of every positive order.
On the high set
the average is \(\le\Pr(P=P')\) by the triangle inequality on these
rows, and elsewhere it is \(\le e^{-2\ell A}\le n^{-40}\).
The denominator is at least \(n^{-7}\) for large \(n\) by (3).
This proves (8).

For **any** integer \(1\le D\le n^3\) and real \(W\ge0\), the conditional
chance of a bad pair given \(P=P'\) and \(T\equiv T'\pmod D\), where bad
means \(|T-T'|\le W\) or a repeated root anywhere, is at most
\[
                   (D+2W)n^{-2}e^{-c' EV}+n^{-1+o(1)} .               \tag{9}
\]
For the score term use Cauchy on the \(D\) residues in each \(P\)-row
and then on every shifted score equality on that row. For repeats let
\(d_j\) be the probability of return after \(j\) steps on the projected
label including the score residue. It is log convex by Fourier and
\(d_\ell\ge n^{-10}\) by support. A specified coincidence costs at
most \(d_{\ell-2}/n\) unconditionally: condition the equal letters,
and the other two letters if necessary, and bound the remaining shifted
return by the central one. By log convexity
\(d_{\ell-2}/d_\ell\le d_\ell^{-2/\ell}=n^{o(1)}\).
Sum over at most \(2\ell^2\) choices.

In particular if \(D,W\le n^2 e^{c'EV/2}\), one true common
\((P,T\bmod D)\) row has \(\ge e^{c'' EV}\) **pairwise disjoint**
\(\ell\)-subsets with scores separated by more than \(W\).
Use squared row masses, discard words with internal repeats on a good
row, sample independent words there and remove one endpoint per bad
pair as in the [disjoint row argument](original-mixed-real-modular-disjoint-pte.md#1-a-mixed-row).
There is **no** spacing assumption here. The square label
is a grid reading, not an exactly fixed square sum.

The [finite controls](../experiments/original_slow_grid_return.py)
exercise the contracting start, mixed integer labels, actual
score-difference atoms and the repeat budget, not asymptotic constants.
For \(f(x)=x^3,\ X=n[1,n]\), Cauchy gives \(T_8\ge n^5/4\);
also \(q=n^2\) makes every square digit zero. This remains a real
exceptional-grid calibration. The slow order in (8) still diverges:
fixed-fold support \(n^{2+o(1)}\) gives no upper bound of that strength
at this order, and no fixed-power improvement for the unrestricted
eighth moment follows. A next test is to control the entropy growth of
an actual scalar small-doubling host **through** this order without
raising its doubling loss to the number of letters.
