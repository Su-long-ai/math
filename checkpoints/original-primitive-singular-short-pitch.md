# Primitive-strip fifth-scale test for short-pitch singular rows

**Proved under the stated row-cover and raw-energy hypotheses.**
The unrestricted scalar eighth-moment assertion is open. This extends the
[actual companion test](https://github.com/Su-long-ai/math/blob/e298fb22dca7e36c9e640cf766125340167f440f/checkpoints/original-raw-companion-fifth.md)
to one class of singular tested offsets. It does not supply a row cover.

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed, \(a\ne0\); write
\(B(x)=3ax+b,\ L(x)=f'(x)\). Let \(X\subset[-M,M]\cap\mathbb Z\)
be assigned to at most \(K\) integer rows \(r_i+d_i[0,K-1]\), \(d_i>0\).
On each same-sign dyadic shell \(N\le |x|<2N\), \(N\ge K^3\),
assume every assigned row meeting that shell satisfies at least one of:
\[
 \gcd(d_i,B(r_i)L(r_i))\le M^{o(1)}
       \qquad\hbox{or}\qquad d_i K^3\ll N.                        \tag{1}
\]
The first option is the old regularity; the second needs no gcd
assumption. Either option may vary with the row and the shell. A
sufficient literal global condition is that every irregular row's
assigned root with \(|x|\ge K^3\) has \(d_i K^3\ll |x|\).
For arbitrary complex \(|w_x|\le1\) put
\[
 E=\sum_{h\in\mathbb Z}\#\{(x,y)\in X^2:x-y=h\}^{\,2},\qquad
 F(\theta)=\sum_{x\in X}w_xe(\theta f(x)).
\]
Then
\[
                 \int_{\mathbb T}|F|^8
                    \le M^{o(1)}(K^{10}+K^6E).                  \tag{2}
\]
As usual, the height-power formulation is uniform: for each desired
\(M^\epsilon\) loss one can allow \(M^\delta\) in the first option of
(1) for some sufficiently small \(\delta>0\).
At \(K\asymp\sqrt{|X|}\), \(E\le M^{o(1)}|X|^2\) gives the fifth scale.
On critical shells \(N\asymp K^4\), arbitrary pitches \(d_i\ll K\)
are allowed by the second option.

## 1. One terminal palette and a primitive complementary condition

Use the product-\(L B\) terminal descent and disjoint root assignment
of the companion test. It is legal without regularity of the tested
rows: the descent only uses actual subprogressions \(t\bmod d'\)
whose roots satisfy \(d'\mid L(x)B(x)\). The class \((m,s)\) is
selected before any individual test. Its sum satisfies the same
domination and class-count bounds as in that proof.

On \(x=s+m t\) use the primitive polynomial
\[
 G=\gcd(L(s),m B(s),m^2a)>0,\qquad
 g(t)=\frac{f(s+mt)-f(s)}{mG}.
\]
In particular \(g'(t)=L(s+mt)/G\) and the quadratic Taylor coefficient
of \(g\) at \(t\) is \(m B(s+mt)/G\), both integers. The content of
\(g'\) divides \(6\).
For a nonsingleton row \(i\), set
\[
       D=d_i/\gcd(d_i,m),\quad P=mD,\quad
       H=1+\text{actual span in the inherited row indices}.
\]
Thus \(PH\le2K d_i\), regardless of the offset.
Against this row delete only complementary roots with
\(\gcd(g'(t),D)>M^{3\eta}\). The [exact primitive quadratic
decomposition](https://github.com/Su-long-ai/math/blob/6875c49c41857836013cc263153ea0ae25def89e/checkpoints/original-unrelated-pitch-terminal-descent.md)
expresses the bad indicator as divisor-many whole \(t\)-classes,
each of modulus \(d'\gg M^{3\eta/2}\) and each satisfying
\(d'\mid g'(t)\mid L(x)\) on its roots. At terminal angles the
discarded complex sum is \(o(|F_*|)\), so the retained complementary
sum still has amplitude at least \(|F_*|/2\).
There is no simultaneous union of discarded roots, and in particular
no need to convert regularity from the physical \(y\bmod D\) to
\(t_y\bmod D\) when \(\gcd(m,D)\) is large.

## 2. The normalized determinant and the vertical fibre

Use the proper row-word identity and signed moments \(h,q,c'\) of
the [tilted strip](https://github.com/Su-long-ai/math/blob/6875c49c41857836013cc263153ea0ae25def89e/checkpoints/original-regular-offset-tilted-moment-strip.md).
Let the first actual root of the inherited row be \(r=s+m t_r\).
Fix three complementary slots. For the fourth, \(y\), the physical
score equation has the form
\[
 f(y)-C=P L(r)h+P^2 B(r)q+aP^3c',
      \quad |h|\ll H,\quad |q|\ll H^2,\quad |c'|\ll H^3.
\]
After subtracting the common constant and dividing by \(mG\), this
prescribes \(g(t_y)\bmod D\). The good derivative restriction and
the primitive residue inverse give \(M^{o(1)+3\eta}\) classes of
\(t_y\bmod D\). Within one such class select an actual solution
\(y_0,h_0\) and write \(y=y_0+P u\). The true score width and
monotonicity on the shell give \(|u|\ll H\). With
\(A=g'(t_{y_0})=L(y_0)/G,\ A_r=g'(t_r)=L(r)/G\), Taylor expansion
gives
\[
 A u-A_r(h-h_0)\equiv0\pmod D,\qquad
 |A u-A_r(h-h_0)|\ll_f N P H^2/G.                                \tag{3}
\]
For the congruence use the integral normalized coefficients
\(mB(x)/G,\ m^2a/G\) in the terminal class. For the real strip,
\(PH\ll N\) since \(H\) is the actual inherited span, with at least
two points on this shell. The normalized lattice in (3) has
determinant \(D/\gcd(D,A,A_r)\gg D/M^{3\eta}\); this uses the
derivative condition on the complementary base \(y_0\), not on \(r\).
The normalized real slope is \(|A|\asymp_f N^2/G\), so the area
inside the \(|u|\ll H\) box is \(\ll_f DmH^3/N\), with \(G\) canceled.

For fixed \((y,h)\), the number of possible last two moments is
\(\ll_f 1+H^3\gcd(B(r),aP)/N\); the step of \(c'\) on their integer
line is \(|B(r)|/\gcd(B(r),aP)\). Each choice has divisor-many
proper row words, by the original three-moment identity.
A fibre whose points all have the same \(y\) has its \(h\) values
spaced by at least \(D/\gcd(D,A_r)\) and confined to an interval
of length \(\ll_f P H^2/N\) by (3).

The three quantities
\[
   \frac{mH^3}{N},\qquad
   \frac{H^3\gcd(B(r),aP)}N,\qquad
   \frac{mH^2\gcd(D,A_r)}N                                      \tag{4}
\]
are subpower under either option of (1). In the regular case,
\(\gcd(m,d_i)\le M^{o(1)}\) by product-divisor descent and tested
regularity, so \(H\ll M^{o(1)}K/m\). Also
\(\gcd(B(r),aP)\le M^{o(1)}m\) and
\(\gcd(D,A_r)\le\gcd(D,L(r))\le M^{o(1)}\).
In the short-pitch case each expression in (4) is at most a fixed
multiple of \(PH^3/N\le 2K^3d_i/N\) (up to the fixed \(a\)), even
when both tested gcds are large. These estimates also show that
the proof works under the direct conditions (4) on each tested
inherited row, without the more convenient sufficient condition (1).

Thus a rank-two fibre has only subpower points by lattice
triangulation; a vertical fibre has only subpower points by (4).
A long fibre is a nonvertical line of genuine roots. Their actual
nonzero differences are divisible by \(d_i\) and have size
\(\ll_f Kd_i\), exactly as in the companion test.

## 3. Companion payment and assembly

For a pitch-reuse group of \(R\le K\) rows let \(m_0\) be its
assigned root count and \(A_i=\sum_{0<|j|\le C_f K}m_{jd_i}\)
the original actual raw companion budget. The same within-row
Cauchy and pitch-reuse count prove
\(m_0^2\sum_i A_i\ll M^{o(1)} E K R^2\).
For a long true fibre of size \(U\), at most \(2A_i/U\) roots
can occur in that slot. Singling the smallest fibre among the four
complementary slots costs
\(U\min(m_*,2A_i/U)^3\ll A_i m_*^2\) per dyadic size, where \(m_*\)
is the terminal count. Short fibres cost \(m_*^3\) up to height
losses; the crossed repeat cost is still absorbed by \(K^2m_*^2\).
Use separate nonnegative full-circle tests for each retained
complementary sum. The main test and class count therefore give
the same group bound
\[
   M^{o(1)}\{R^4(K^2m_0^2+m_0^3)+R^3m_0^2\sum_i A_i\}
      \le M^{o(1)}(K^{10}+K^6 E).
\]
The low-shell bound is unchanged: Cauchy on actual raw differences
gives \(n_0^4\ll K^3 E\) for \(|x|\le K^3\) and the common unit
pitch test costs \(\ll M^{o(1)}n_0^4 K^3\). Minkowski over the
dyadic shells and pitch groups proves (2).

[Finite regression](../experiments/original_primitive_singular_short_pitch.py):
a genuine eight-root matched word with a singular tested row,
a shared original/terminal pitch factor and a primitive
determinant different from the unnormalized one.
