# Simultaneous shifted smooth labels and a smaller signed root gate

16 December 2026 UTC. **A uniform local count and a conditional
signed-window reduction.** The final paired trace estimate is still
missing. All shifts are fixed integers; none has to be rough.
The argument uses actual labels, not an independent-divisor model.

Use \(y=(\log X)^{3/2}\), \(T=X^{\Omega(1)}\le X^{O(1)}\),
and \(s_B=\prod_{p\le y}p^{v_p(s)}\) for positive integers.
Set \(B_D=\{1\le s\le T:s_B\ge D\}\). We freely use the
elementary smooth-count upper bound \(X^{o(1)}V^{1/3}\) through
height \(V\), with \(1\le V\le X^{O(1)}\). This follows e.g.
from the Euler product at \(1/3\), whose log is \(o(\log X)\).
All constants below may depend on the fixed number of shifts.

## 1. Collective overlap and exact CRT recovery

Fix distinct integer shifts \(\delta_1,\ldots,\delta_r\) of
polynomial height, \(r\ge2\), and an interval of length \(J\ge1\)
inside which \(h\) varies. Require
\[
                   h+\delta_i\in B_{D_i}\quad(1\le i\le r).
\]
Mark a genuine smooth divisor \(d_i\mid h+\delta_i\) in
\([D_i,yD_i]\) by multiplying prime factors greedily.
All multiplicities from choices of these labels are subpower.
Reveal \(e_{ij}=(d_i,d_j)\) for every pair, and put
\[
        G=\operatorname{lcm}_{i<j}e_{ij},\qquad
        g_i=(G,d_i),\qquad b_i=d_i/g_i,\qquad
        M=\operatorname{lcm}_i d_i=G\prod_i b_i .
\]
There are only \(X^{o(1)}\) possible overlap records since
\(e_{ij}\mid\delta_i-\delta_j\ne0\). At each prime the valuation
of \(G\) is the second-largest of the \(r\) valuations, with ties
allowed. Thus \(g_i=\operatorname{lcm}_{j\ne i}e_{ij}\) is
known, and the \(b_i\) are pairwise coprime but **need not be
coprime to \(G\)**. The congruences on \(h\) from the frozen
\(g_i\)'s already give a single class modulo \(G\) when consistent.
For any \(\ell_i\mid b_i\) the moduli \(g_i\ell_i\) have lcm
\(G\prod_i\ell_i\), by the same valuation argument.

* If \(G\ge J\), there are at most two \(h\)'s per record.
* If \(G<J\le M\), choose divisors \(\ell_i\mid b_i\)
  greedily across **all** residual labels so that
  \[
            J/G\le\prod_i\ell_i\le yJ/G .
  \]
  The product is smooth; once given it has only subpower many
  ordered factorizations. The enlarged congruences leave at most
  two \(h\)'s. This costs at most
  \(X^{o(1)}(J/G)^{1/3}\) per record.
* If \(M<J\), use the full residual labels. Their number is
  at most \(X^{o(1)}\prod_i(D_i/g_i)^{1/3}\) (with the
  factors \(y^{O(1)}\) absorbed). Each leaves at most \(2J/M\)
  values of \(h\). On any dyad of \(M\) the resulting bound is
  \[
                        X^{o(1)}\,J G^{-1/3}M^{-2/3}.          \tag{1}
  \]

No coefficient inversion with a missing unit is required.
Keeping the actual overlap gives a saving even if it is spread
over many different pairs.

For \(r=2\), with \(D_1=A\le D_2=D\), \(G\) divides the
nonzero shift difference \(\Delta\) and \(M\ge AD/G\).
Thus (1) yields the localized bounds
\[
 \begin{aligned}
 \#h&\ll X^{o(1)}
       \left(J^{1/3}+\frac{J\,|\Delta|_B^{1/3}}{(AD)^{2/3}}\right),\\
 \#h&\ll X^{o(1)}
       \left(J^{1/3}+\frac{J}{A^{1/3}D^{2/3}}\right).
                                                               \tag{2}
 \end{aligned}
\]
Here \(|\Delta|_B\) denotes the smooth part of \(|\Delta|\).
The second bound uses \(G\le yA\). In particular, for
\(A=D\) the short-interval bound is \(J^{1/3}+J/D\), not
\(T^{1/3}+T/D\). For \(r\) equal thresholds the same upper
bound follows by restricting to any two shifts; the collective
record can improve it on selected families. The \(J/D\) term
cannot be dropped in general: take all shifts to be small
distinct multiples of one smooth \(d\asymp D\) and use \(h\)
multiples of \(d\) away from the endpoints.

## 2. An energy bound for the score shore

The direct menu gives \(|B_D|\ll X^{o(1)}TD^{-2/3}\).
At \(D=T^\nu,\ 2/3\le\nu\le1\), (2) bounds every nonzero
difference multiplicity by \(X^{o(1)}T^{1/3}\), so
\[
 \begin{split}
 E^+(B_D)&\le |B_D|^2\left(1+
          \max_{\Delta\ne0}r_{B_D-B_D}(\Delta)\right)\\
         &\ll X^{o(1)} T^{7/3-4\nu/3}.                       \tag{3}
 \end{split}
\]
For fixed \(\nu<1\), \(|B_D|=T^{1-2\nu/3+o(1)}\):
take products of \(j=\lceil\log D/\log(y/2)\rceil\)
distinct primes from \((y/2,y]\), then all ordinary integer
multiples through \(T\). The prime number theorem and the
binomial coefficient count give \(D^{1/3+o(1)}\) such products,
all of size \(D^{1+o(1)}\), and each multiple has subpower
multiplicity. Hence (3) saves \(T^{2(1-\nu)/3}\) in the
leading power against the cubic bound on this shore. At
\(\nu=1\) (3) itself gives only exponent 1; this is not the
required sub-\(3/4\) estimate for smooth roots.

## 3. Averaging the shift and lowering the independent root gate

Return to the notation of the
[smooth-shell signed window](polylog-friable-energy-smooth-shell-window.md):
\(D=T^\nu,\ .62\le\nu\le.754\), \(A=T^\lambda\le D\)
and \(H=T^\sigma\), \(0<\sigma<\nu\). Use the same true
score words \(m=dk\), \(D\le d\le2D\), \(k\le O(T/D)\)
with their divisor-bounded multiplicities. For fixed \(h>0\)
let \(W(h)\) count such words with \(0<|m-h|\le C H\).
We can now discard the old condition
\(\lambda>1-\nu+\sigma\).

One needs an average with a subpower factor, not a constant
independent of the cutoff. Indeed
\[
 \sum_{1\le n\le V}n_B^{1/3}
   \le V\sum_{\substack{a\le V\\a\ \mathrm{smooth}}} a^{-2/3}
   \le V\prod_{p\le y}(1-p^{-2/3})^{-1}
   \ll VX^{o(1)}.                                             \tag{4}
\]
Use (2) with \(J=O(T)\), then (4), and retain the elementary
local bound \(W(h)\ll X^{o(1)}H^{1/3}\) from a score mark
larger than \(2CH\). Putting
\[
       Q=T^{1/3}+\frac{T}{(AD)^{2/3}},
       \qquad q=\tfrac13+\tfrac23(1-\lambda-\nu)_+ ,
\]
we have \(Q\asymp T^q\) and
\[
     \sum_{h_B\ge A}W(h)\ll X^{o(1)} H Q,\qquad
     \sum_{h_B\ge A}W(h)^2\ll X^{o(1)}H^{4/3}Q .
\]
The proper primitive square from that note, with
\(\beta=.7498,\gamma=.334\), gives exactly as before
\[
 \sum_{h>0}L_A(h)r(h)W(h)
 \ll X^{o(1)}\left(HQ+
    K_\gamma^{1/2}H^{2/3}Q^{1/2}T^{\beta/2}A^{-\gamma/2}\right).
                                                               \tag{5}
\]
This covers positive differences of the actual primitive smooth
roots; \(K_\gamma\ge1\) is still an envelope, not an established
constant. Against exponent \(e_\nu=.7496-.334\nu\) the
following choices work on the **entire** indicated band:
\[
 \begin{array}{c|c|c}
  \lambda &\sigma&\text{uniform power margin}\\ \hline
     .27 & .001 & >.0005\\
     .30 & .006 & >.002\\
     .47 & .048 & >.002
 \end{array}
\]
Check \(e_\nu-q-\sigma\) and
\(e_\nu-(q+\beta-\gamma\lambda)/2-2\sigma/3\) at
the two endpoints and any internal kink \(\nu=1-\lambda\).
The margins survive replacing \(\sigma\) by
\(\sigma+.0001\). Thus the same arbitrary-center additive band
identity and the dyadic Mellin identity hold with these smaller
root gates, using the Schwartz tails as before. This does not
turn either identity into an upper on its paired main term.

[Exact finite replay](../experiments/polylog_friable_shifted_shells.py)
checks collective overlaps, partial CRT marks including
non-coprime residuals, the shifted divisor sum, the energy
identity and all piecewise-linear margins.
