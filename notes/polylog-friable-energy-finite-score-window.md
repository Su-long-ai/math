# Positive finite primitive score windows and a stronger low-private count

2026-12-16 UTC. This is a finite-height refinement of the
[primitive score kernel](polylog-friable-energy-primitive-score.md),
not a bound for its remaining weighted singleton rows.

## 1. Upper innovations give an actual common finite window

Let \(i,j\) be the two normalized score exponents at one old prime.
For \(0<r=p^{-\alpha}<1\),
\[
 r^{|i-j|}=r^{-i-j}\sum_{k\ge\max(i,j)}(1-r^2)r^{2k}.
\]
This is a Gram in upper exponent boxes. In each entry the
normalized slack \(k-\max(i,j)\) is geometric with tail
\(\Pr(L_p\ge t)=(r^2)^t\) for integer \(t\ge0\).
For the actual two positive shape ratios use
\[
 e^{-\beta|\ell_X-\ell_Y|/2}
 =e^{\beta(\ell_X+\ell_Y)/2}
        \int_{z\ge\max(\ell_X,\ell_Y)}\beta e^{-\beta z}\,dz,
 \qquad \ell_X=\log(M_X/s(X)).
\]
The slack of this real upper-box coordinate is an independent
exponential of rate \(\beta\).

Condition on the common off-palette part of the normalized
scores (the equality block in the exact primitive kernel).
Retain only upper-box features with
\[
 \log(\text{common off-palette score part})+
       \sum_p k_p\log p+z\le\log T_* .
\]
This is **one common PSD cutoff** on the feature space.
The new matrix entry is exactly the original primitive
\(H^{-\beta}\) entry times
\[
 W_{T_*}(H)=\Pr\{\log H+E_\beta+\sum_p L_p\log p\le\log T_*\}.
\]
Here \(H\) is the true maximum physical root, not its
geometric two-book proxy. The cutoff vanishes at and past
\(T_*\), even though the sharp indicator by itself need not
be PSD. For \(H\le T_*\exp(-2\mathbb E Z)\)
where \(Z=E_\beta+\sum_p L_p\log p\), the entry has at
least half its original size. At a macroscopic height
with \(y\ll(\log T_*)^{3/2}\) and a uniform
\(\alpha>1/6\), partial summation over actual primes
gives \(\mathbb E Z=o(\log T_*)\).
There is no assertion of a sharp cutoff with zero buffer.

Different palette choices, local character branches with
smaller geometric parameters, and a pure diagonal block can
all use **the identical scalar** \(W_{T_*}\). For a local
parameter \(q\le Q<1\), pad by an independent distribution
whose probability generating function is
\[
 \frac{1-Q}{1-q}\frac{1-q z}{1-Qz}.
\]
Its atom at zero is \((1-Q)/(1-q)\), and at \(j\ge1\)
is \((1-Q)(Q-q)Q^{j-1}/(1-q)\); these are nonnegative
and sum to one. Appending the slack feature turns the
geometric parameter exactly into \(Q\), while keeping
a positive Gram representation. \(q=0\) covers a diagonal
or absent-prime feature. Choose a fixed worst admissible
\(Q_p\) before retaining the upper boxes. This operation
does not change a physical word or its primitive scales.

For the residual smooth score tilt \(S'=s_B/G_B\)
(where \(s=\operatorname{lcm}(u,v)\), \(G=d_1d_2\), and
subscript \(B\) keeps only bank prime factors), the local
power is \(p^{\gamma\min(i,j)}\). After putting the
one-book powers \(p^{\gamma i/2},p^{\gamma j/2}\) into
the pair weights, its true AR exponent is
\(\alpha'=\beta/2-a+\gamma/2\). Thus it qualifies for the
exact common negligible-height buffer when
\(\alpha'>1/6\). The residual \(S'\) can exceed the
strict unit score (a repeated prime may also divide the
residual score), but is always a real divisor of \(s/G\).
Do not identify these two weights in a source requiring
true unit primes.

## 2. Strict-unit score, fast finite boxes up to subpower distortion

For the strict unit score, the exact diagonal-plus-AR
decomposition has raw exponent
\(\alpha=\beta/2-a\), not the improved exponent
\(\alpha'=\alpha+\gamma/2\) at every feature. Its naive
slack when \(\alpha\le1/6\) need not have negligible width.
There is nevertheless a separate positive approximation
with the faster width.

After conjugating the one-book unit powers as before,
the local strict diagonal is 1. Its off-diagonal entries
for \(i<j\) are \(A_i B_j\), where
\(A_i=p^{(\alpha-\gamma/2)i}\) and
\(B_j=p^{-(\alpha+\gamma/2)j}\).
At feature index \(k\), assign value 1 to \(i=k\), value
\(A_i B_k\) to \(i<k\), and zero to \(i>k\).
The new Gram has its exact desired entry at
\(k=\max(i,j)\), and only a nonnegative geometric tail.
If \(q'=p^{-2(\alpha+\gamma/2)}\), the tail relative to
the desired entry is respectively
\[
 p^{-\gamma j}\frac{q'}{1-q'}\ (i<j),\qquad
 p^{-2\gamma i}\frac{q'}{1-q'}\ (i=j).
\]
Consequently the unwindowed entry lies between the
strict desired entry and its multiple \((1-q')^{-1}\).
After normalization, the upper exponent slack is
stochastically dominated by the geometric law with
parameter \(q'\): this follows from its atom at zero
and the displayed geometric tail. Tensorization and
the same upper-box feature truncation give hard support
\(H<T_*\), upper distortion at most
\(\prod_p(1-q'_p)^{-1}=T_*^{o(1)}\), and a constant
lower bound on the original entry below an
\(\exp(o(\log T_*))\) height buffer when
\(\inf\alpha'>1/6\). This is **not** an exact identical
CDF for strict-unit entries; the subpower comparison
rather than exact matching is what is proved.

## 3. Improve the low-private count by enumerating in both orders

Use the genuine primitive imbalanced low-private sector
from the [owner-pose note](polylog-friable-energy-owner-tilt.md#3-separately-pay-low-supply-on-imbalanced-primitive-true-words):
private valuation-one bank logmass and minor-orientation
repeat bank logmass are at most a small multiple of
\(\log T\). In each actual internal pair divide by its
exact full gcd \(G_i\); at residual valuation one any
bank prime is in \(G_i\), genuinely private at valuation
one, or a minor repeated label. The first selector is
divisor-many; the other two and low-prime parts cost
\(T^{O(\epsilon+\kappa)+o(1)}\).
Write the remaining powerful part of each divided root
as \(C^3Z^2\) with the actual squarefree \(C\).
In a fixed dyadic subdivision put
\(G_i=T^{r_i+o(1)}\), \(U_i\le2(1-r_i)+o(1)\) the
sum of residual root-height exponents of book \(i\),
and \(c_i\) the sum of its two cube-base exponents.

Choose \(G_1\) and the first divided book **keeping**
its two cube-size dyads. Smooth counting costs at most
\(r_1/3+(U_1-c_1)/6\le1/3-c_1/6\) in the exponent.
The true nonzero score gives divisor-many choices for
the other coprime \(G_2\). The binary power count on
the second book costs
\[
 f(U_2,c_2)=\min\{(U_2-c_2)/12,\ c_2/3\}.
\]
The first term fixes the smaller full unknown root
then solves for its partner. The second fixes both
cube parts and uses the uniform binary quadratic
norm bound at its true nonzero score. Now choose
\(G_2\) and its book first instead. Both counts bound
the **same** actual word dyad. Their minimum is at most
their average, and
\(f(U,c)-c/6\le U/30\) (the two linear terms meet
at \(c=U/5\)). For \(\rho=r_1+r_2\),
the absolute un-tilted exponent is therefore at most
\[
 1/3+(U_1+U_2)/60+O(\epsilon+\kappa)
 \le 2/5-\rho/30+O(\epsilon+\kappa).
\]
Either the strict or residual score tilt together
with the primary repeat tilt multiplies this by at
most \(T^{a\rho+\gamma(1-\rho)+o(1)}\).
Thus the entire stated sector has exponent at most
\[
 \max(2/5+\gamma,\ 11/30+a)+O(\epsilon+\kappa)+o(1).
\]
For example \(a=.34,\gamma=.31\) fit below \(\beta=.748\)
with room, improving the earlier allowable unit tilt.
There is no extra conjecture on smooth binary sums.

## Remaining boundary

These inputs address the physical cutoff and the
unconditional low-private count. They do not pay a
large tilted comparator zero, and a normalized book
with a unique real score witness is still legitimate.
In particular a prime appearing at valuation one in
both marked roots, and erased entirely from the lower
primitive book after division, does not magically
become a unit-score mark on that book. Neither the
padding nor the cube refinement claims that debit.
No global closure or outside submission is claimed.

[Exact finite branch CI](https://github.com/Su-long-ai/math/actions/runs/49731017404/job/153196892274)
checks common padding across three types of modes,
hard support with actual coprime physical scales, and
the strict faster approximate finite Gram.
