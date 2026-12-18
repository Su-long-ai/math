# Marked product-ratio windows and real Mellin tests

18 December 2026 UTC. **A uniform narrow-window count and a
real-time test estimate on the original marked words. Neither
bounds their value at zero twist or the original signed angular
receiver.** The proof transposes within-cell collisions to actual
short differences; it does not use separation of exact rational
values or assume that a signed angle mask localizes a ratio.

Use the same frozen palette and \(y\le C(\log H)^{3/2}\) in
the genuine stock \(A(H)\) and all actual shorter stocks.
Write \(r_Z(j)\) for the ordered difference count of \(A(Z)\),
\(N_Z=|A(Z)|\), and \(E(H)\) for the true fourth energy.
We use the [uniform nonzero smooth-gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
\(r_Z(j)\ll H^{o(1)}Z^{1/3-\epsilon_0}\) for \(j\ne0\),
with some fixed \(\epsilon_0>0\) on the fixed polynomial
heights in use. The zero difference is always separate.

## 1. Actual cells at a fixed physical difference

Consider any genuine stock of positive ordered words
\[
 x-x'=z-z'=k\ne0,\qquad (x,x',z,z')\in A(H)^4.
\]
One may impose cross-shore coprimality or other substock
conditions. Reverse both orders to write the proof for \(k>0\).
Use the two real readings
\[
 Y_1=\log(xx'/zz'),\qquad
 Y_2=\frac{H}{k}\log(xz/(x'z')) .
 \tag{1}
\]
The second uses the original directed ratio of the
[owner moment](polylog-friable-energy-uncoloured-ratio-owner-moments.md)
but its resolution scales with the **literal** \(k\).
It does not claim an estimate for near collisions of products
of several such ratios.

Fix the actual \(k\) and four true dyads of scales
\(X,X',Z,Z'\). For \(Y_1\) use the independent real cell
widths \(X'/T,Z'/T\) for \(x,z\), where \(T\ge1\).
The derivatives of \(\log(x(x-k))\) and \(\log(z(z-k))\)
on their genuine dyad intervals are comparable to
\(1/X',1/Z'\); this is still so if \(x\) or \(z\) is
close to \(k\), because its smaller positive coordinate
is retained. For \(Y_2\), the derivatives of the two
individual \((H/k)\log(x/(x-k))\) terms have absolute
sizes comparable to \(H/(XX'),H/(ZZ')\). Use widths
\(XX'/(HT),ZZ'/(HT)\) in that case. All these derivatives
are used only on the intersection of a dyad and the
translate of its smaller-coordinate dyad, a real interval.

For either reading, require \(Y_i\) to lie in one given
interval of length \(1/T\). A fixed occupied \(x\)-cell
can meet only \(O(1)\) \(z\)-cells, and conversely: compare
two feasible pairs in that cell, use the derivative upper
bound on that shore, and the derivative lower bound on
the other shore for their \(O(1/T)\) log variation. This
does not require extending an inverse through invalid
dyad endpoints. Widths less than one are allowed.
Cauchy on the true linked cells bounds the count by the
geometric mean of the respective pair-count square sums.

The centre may be prescribed separately for **every**
actual \(k\), and, in the marked version below, for every
actual \((k,p,q)\). It may be taken from the full row
statistics, but cannot be a different fit for each
particular matched word in that row. All Cauchy steps
are at fixed \(k\) before any \(k\)-sum. Different true
height dyads cost only a polylogarithmic factor.

Put \(W\asymp1+H/T\), with a sufficiently large fixed
constant. Each same-cell pair on a shore consists of
\((x,x-k),(\widetilde x,\widetilde x-k)\), with
\(|x-\widetilde x|\le W\). Transpose them to the two
actual pairs with common signed difference
\(\delta=x-\widetilde x\); they recover the same physical
\(k\). Thus the summed ledger on either unmarked shore
is at most \(\sum_{|\delta|\le W}r_H(\delta)^2\), with
\(\delta=0\) bounded by \(N_H^2\). In particular the
sum of the one-window maximum over all true \(k\) is at most
\[
 H^{o(1)}\bigl[H^{2/3}+H^{2/3-\epsilon_0}W^{1/3}\bigr].
 \tag{2}
\]
For the strict term use the uniform nonzero-gap bound
times the **first** mass of the actual differences in
\([-W,W]\), fixing a root and counting the other in a genuine
smooth interval. This is not an estimate by a squared
gap maximum times the number of integer differences.

## 2. Adapt the windows to the original actual marks

Keep the first true mark \(q\mid x\) and the second
\(p\mid z\), at \(q\in[Q,yQ]\), \(p\in[P,yP]\) with
the original coprime condition if required. Use their
real smooth menus. There need not be any condition
\(q\mid k\) or \(p\mid k\). A convenient range here is
\(P=Q=H^{.0025}\) and \(T=H^{.75}\) or \(H^{.751}\);
in particular \(W\gg y\max(P,Q)\).
The original low physical heights may be retained or
discarded as genuine substocks.

In the first-shore cell square both \(x,\widetilde x\)
are true \(q\)-multiples. Transposing at its actual
nonzero \(\delta\) now gives one true cofactor pair at
height \(H/q\), and one true full pair. Hence that
summed ledger is at most
\[
 L_q=\sum_{\substack{|\delta|\le W\\q\mid\delta}}
                    r_{H/q}(\delta/q)r_H(\delta).
 \tag{3}
\]
There is an identical \(L_p\) on the other shore.
For fixed \(p,q\) the window count summed over \(k\)
is at most \(H^{o(1)}\sqrt{L_qL_p}\), independent of
the actual selected centres, by another Cauchy over
the true \(k\)-rows. This is a single-shore transposition
with \(q\mid\delta\), not divisor recovery on a newly
invented gap or only on the complete four-root word.

The literal zero in (3) costs
\(N_{H/q}N_H\ll H^{2/3+o(1)}Q^{-1/3}\).
For the strict part the actual \(H/q\) gap bound is
\((H/q)^{1/3-\epsilon_0+o(1)}\), and the first mass
of the full, \(q\)-divisible short differences is at
most \(H^{1/3+o(1)}(1+W/q)^{1/3}\) by the real
progression bound. Thus
\[
 L_q^\circ\ll H^{2/3-\epsilon_0+o(1)}
                            W^{1/3}Q^{-2/3+\epsilon_0},
\]
and similarly for \(p\). Use the actual menus
\(Q^{1/3+o(1)},P^{1/3+o(1)}\) to sum the square roots
of these **separate** ledgers. The sum of the one-window
maxima over literal \(j=(k,p,q)\) is at most
\[
 H^{o(1)}\!
 \prod_{D\in\{P,Q\}}
 \left[ H^{1/3}D^{1/6}
       +H^{1/3-\epsilon_0/2} W^{1/6}D^{\epsilon_0/2}\right].
 \tag{4}
\]
One must not simply use full-word divisor recovery to
drop the mark menus after taking the separately adaptive
maxima.

At \(P=Q=H^{.0025}\) and \(T=H^{.751}\), (4) has exponent
at most
\[
       \max\bigl\{.6675,\ .7496666\ldots-.9975\epsilon_0\bigr\}.
\]
Thus it is strictly below the fixed \(\beta=.7498\)
even without a numerical lower bound on \(\epsilon_0\).
At \(T=H^{.75}\) the second exponent is instead
\(.75-.9975\epsilon_0\): this is a strict saving below
\(3/4\) but may not beat that preassigned \(\beta\).
These are **one-window** estimates. An arbitrary union
of \(J\) windows per genuine row can be charged \(J\)
times (4); full coverage is not known to fit the budget.

## 3. A real normalized test, not a point evaluation

For each actual group \(j=(k,p,q)\) write \(R_j\) for
its number of words and \(M_j\) for its maximum count
in any \(1/T\) interval of either reading in (1).
Take arbitrary complex weights \(w_{j,W}\) of modulus
at most one, **independent of the real time \(v\)**,
and put \(Z_j(v)=\sum_W w_{j,W}e(vY_i(W))\),
where \(e(u)=e^{2\pi i u}\).
If \(I_j\) is any real interval of length \(O(T)\),
a Gaussian majorant centred at the actual centre of
\(I_j\) gives
\[
               \int_{I_j}|Z_j(v)|^2\,dv\ll T R_j M_j .
 \tag{5}
\]
Indeed its Fourier kernel is \(T\) times a Gaussian
in \(T(Y-Y')\) and a unit phase from the centre.
Take absolute values and use \(M_j\) in each
successive interval of width \(1/T\) about each true
\(Y\). The Gaussian tails sum absolutely. Thus for
possibly different complex tests \(G_j\) supported on
these intervals and satisfying
\(\sup_j\|G_j\|_2\ll T^{-1/2}\), one has
\[
 \left|\sum_j\int G_j(v)Z_j(v)\,dv\right|
       \ll \sqrt{\left(\sum_j R_j\right)\left(\sum_j M_j\right)} .
 \tag{6}
\]
Here full-word endpoint divisors give
\(\sum_jR_j\ll H^{o(1)}E(H)\), which is a different
use of divisor recovery from (3). At \(T=H^{.751}\)
and on the \(\beta=.7498\) envelope this proves a
fixed relative power saving for precisely the tests
in (6). The word weights can include a substock
indicator or fixed complex phases, but not new
time-dependent selections.

A unit-mass test squeezed to width \(L\ll T\) has
\(L^2\) norm at least \(L^{-1/2}\), so approximating
zero twist is not permitted for free. In particular
(6) does not control \(Z_j(0)\) or the original
untwisted word count by replacing it with an
independent uniform time average. The existing
[actual additive signed receiver](polylog-friable-energy-singleton-long-rich-transfer.md)
has rotations and a mask in the literal additive
angle; its Mellin height integral is not this
real-time log-ratio test. Neither an identity
representing that signed remainder by tests of
this class nor a forced narrow physical ratio
menu is known. The full S01 estimate remains open.
