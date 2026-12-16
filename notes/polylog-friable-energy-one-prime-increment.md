# An incremental largest-prime criterion with one true divisible root

2026-12-16 UTC. This is a sufficient condition, not an estimate
for its unknown signed cubic or a completed proof. It uses full
cutoff closure and the fact that the fourth cofactor belongs
to the same genuinely shortened stock, unlike a generic
two-paired-gap norm.

Freeze \(X\), put \(L=\log X\), \(y=L^{3/2}\), and take
\(\beta<3/4\) sufficiently close to \(3/4\), with \(\beta>2/3\).
Choose \(b_0<4/3\) close enough that
\(3(1-1/b_0)<\beta\).
For \(p\in(L^{b_0},y]\), let
\(F_{<p,H}(\theta)=\sum_{n\le H,\ P^+(n)<p}e(n\theta)\).
Define the literal single-new-prime count
\[
 C_p(T)=\#\{a+b-c=p d:\ a,b,c\in\mathcal S_{<p}(T),\
                              d\in\mathcal S_{<p}(T/p)\}.
\]
In particular \(p\) divides none of \(a,b,c,d\). This is
the actual contribution with exactly one root divisible
by \(p\), and that root has \(p\)-valuation 1.
A sufficient bound is the uniform
\[
 C_p(T)\ll p^{-\sigma}\,
         \|F_{<p,T}\|_{4}^{\,3}\,\|F_{<p,T/p}\|_4,
       \qquad \sigma>1/3-\beta/4,                            \tag{1}
\]
at polynomial heights \(X^\zeta\le T\le X\), where
\(\zeta>0\) can be chosen sufficiently small with fixed
absolute height margins. Constants can depend on these
fixed margins. At the near-target endpoint the threshold
in (1) is just above \(7/48\). A sufficiently small
polylogarithmic loss, with the strict power margin stated,
does not change the criterion.

## 1. Exact triangular recursion

Let \(K_p\) be the supremum of \(E(\mathcal S(T;p))/T^\beta\)
over \(T\le X\), with \(K_{p^-}\) for the immediately earlier
cutoff. The genuine Fourier decomposition is
\[
  F_{\le p,T}(\theta)
     =F_{<p,T}(\theta)+\sum_{j\ge1}F_{<p,T/p^j}(p^j\theta),
\]
where empty short stocks contribute zero.
Dilation preserves the whole-circle fourth norm. In the
literal expansion, all terms with at least two divisible
roots are bounded by mixed fourth-norm Hölder at cost
\(O(K_{p^-}T^\beta p^{-\beta/2})\); sum the true geometric
tail over valuations. The terms with just one divisible
root but its valuation at least two have the same bound.
A term with three divisible and one unit is in fact zero
modulo \(p\), though the general bound need not use that.
The remaining mixed term is \(O(C_p(T))\), exactly (1).
No artificial product stock or pointwise Fourier
majorization is used here. Thus on the polynomial height
range the multiplicative increment for \(K\) is at most
\[
            1+O(p^{-\beta/2}+p^{-\sigma-\beta/4}).
\]
Both powers exceed \(1/3\), so the sum over all \(p\le y\)
is \(o(L)\), even replacing primes by integers. This yields
only a subpower product cost.

At \(p\le L^{b_0}\) the baseline Rankin cardinal count at a
frozen cutoff supplies \(E(T)\le X^{o(1)}T^{3(1-1/b_0)}\).
At heights \(T<X^\zeta\) the full cutoff instead gives
\(E(T)/T^\beta\le X^{\zeta(1-\beta)+o(1)}\).
Cap the recurrence from below by this height-floor estimate,
and choose \(\zeta\) with \(\beta+\zeta(1-\beta)<3/4\).
The consequence of (1) is then the actual requested
fixed-power bound. The argument gives no such consequence
from an isolated \(o(1)\) or unspecified \(X^{o(1)}\) saving
in an individual increment; the explicit exponent matters.

## 2. The same-source cubic projection and its barrier

Write \(F=F_{<p,T}\). With \(P_p\) the exact projection to
frequencies divisible by \(p\) (average over the \(p\)
common shifts), the same integer orthogonality gives
\[
 C_p(T)=\int_0^1 P_p(F^2\overline F)(\theta)
                   \overline{F_{<p,T/p}(p\theta)}\,d\theta .
\]
A local conditional Hölder followed by real interpolation
gives
\[
 \|P_p(F^2\overline F)\|_{4/3}
 \le \|F\|_4^2\,\|P_p(|F|^2)\|_2^{1/2}.
\]
The last squared norm is exactly the energy on gaps
divisible by \(p\), including \(h=0\) (its diagonal can
be paid separately when below the near-target main mass).
Indeed conditional Cauchy gives
\(|P_p(F^2\overline F)|\le(P_p|F|^4)^{1/2}
(P_p|F|^2)^{1/2}\); apply real Hölder with exponents 3/2
and 3 to its \(4/3\) power.
This would need the same \(\gg\) random gap exponent
\(4\sigma>4/3-\beta\), near \(7/12\), on the true weighted
gap, not the elementary mean divisor cap.
The [nonsmooth weighted countermodel](polylog-friable-energy-top-prime-autocorrelation-obstruction.md)
obstructs using that cap or arbitrary CRT projections as a
proof. It does not directly obstruct (1): its two witness
pairs live in different scaled blocks, and it does not
supply \(d\) in the same cutoff-closed stock in a
single-new-prime \(3+1\) equality.
The useful next test is a signed bound for this exact
cubic transfer, or a true averaging of the isolated
increments preserving the height comparison above.


## 3. A different angular sufficient condition

For an actual \(p\)-orbit \(f_j=F(\theta+j/p)\), the unit
condition gives \(\sum_j f_j=0\) identically. If a bounded
amplitude band uses at most \(m\) actual \(j\)'s on each orbit,
then
\[
 \left(p^{-1}\sum_{\rm band}|f_j|^3\right)^{4/3}
     \le (m/p)^{1/3}p^{-1}\sum_{\rm band}|f_j|^4 .
\]
Thus that band's projected cubic has norm at most
\((m/p)^{1/4}\|F\|_4^3\). An orbit-independent
\(m\ll p^{1-4\sigma}\) would suffice when the residual
band carries at most \(p^{-4\sigma/3}\) times the total
fourth mass (use \(L^{4/3}\)-contraction for the residual).
On a complementary dense grid the exact signed identity is
\[
             P_p(|F|^2F)=p^{-1}\sum_j (|f_j|^2-c) f_j
\]
for any shared \(c=c(\theta)\). Complete orbit flatness
would kill this component, but mere bounded occupancy
does not force flatness or signed cancellation.

## 4. A literal unbalanced countermodel without smooth cofactors

Even complete insertion of the new prime, true short-stock
cofactors, an actual height extremum, and AP caps do not
suffice alone. Take an odd bank prime \(p\), a p-unit
digital stock \(Z\subset(.85T/p,.9T/p)\), a p-unit positive
step \(s\), and \(K=\lfloor C p^{\beta/3}\rfloor<p/4\),
with \(C\) a sufficiently large fixed constant. Define
\[
                A=Z\ \cup\ (pZ+s[1,K]).
\]
Choose \(Z\equiv1\bmod p\) and, for example, take one
translated and scaled base-8 binary digit stock with
all gaps \(\gg T^{2\xi}\), and \(s\asymp T^\xi\), for
a sufficiently small fixed \(\xi>0\). The scale of the
\(Z\) chart is a multiple of \(p\) of height \(T^{2\xi+o(1)}\).
A level of \(\lfloor\beta\log T/\log6\rfloor\) binary digits
has true energy \(E_Z\asymp T^\beta\) and unscaled span
\(T^{3\beta/\log_2 6+o(1)}\); it fits since
\(2\xi+3\beta/\log_2 6<1\).
The binary 2-adic digit argument yields the AP cap for
\(Z\); the \(K\) affine copies preserve it at a polylog
loss. The entire \(A\) also has true pairwise separation
\(\gg T^\xi\). All raw roots are p-units, and at height
\(T/p\) its whole short stock is precisely \(Z\).
Actual insertion of \(p\) adds exactly \(pZ\) at height \(T\)
and no \(p^2\) multiples.

By \(p\) times the \(Z\) spacing exceeding \(4sK\), the
high block trivially separates low and high differences,
so \(E(pZ+s[1,K])=E_Z E([1,K])\asymp K^3 E_Z\).
For each true word \(x+y=z+d\) in \(Z\), the actual three
high roots \(px+si,py+sj,pz+s(i+j)\) give one \(3+1\)
word with the true short \(d\), for each \(1\le i,j\) and
\(i+j\le K\). Thus \(C_p(T)\gg K^2 E_Z\), with no
phantom comparison. The norm ratio is at least
\(c K^{-1/4}\asymp p^{-\beta/12}\), much larger than the
required power. The Fourier addition of \(Z\) affects the
energy comparison by at most the fourth-norm triangle
and cannot change the normalized ratio by a power.

This example can be evaluated at the actual maximizing
height \(T_*\le T\) for \(E(A\cap[1,H])/H^\beta\).
The lower cluster alone has ratios at most
\(O(E_Z(p/T)^\beta)\). Choosing \(C\) large makes the
full upper cluster beat this; hence \(T_*\) is in the
upper cluster. All but at most one of its included upper
fibres are complete. By fourth-norm triangle, the set
\(Z_*\) indexing the complete fibres has
\(E(Z_*)\gg E_Z\), since the one incomplete fibre and
the low cluster have respective fourth norms
\(O(K^{3/4})\) and \(E_Z^{1/4}\), negligible compared
with \(K^{3/4} E_Z^{1/4}\).
All complete fibres have their base roots in
\(A\cap[1,T_*/p]=Z\cap[1,T_*/p]\). Re-use the same true
\(Z_*\)-energy words there, so the lower ratio survives
the exact height envelope. If desired pad the upper band
with \(T^{1/3}\) random p-units, of diagonal-order
energy by exposing one random root in each unbalanced
equality; uniform AP caps hold by Chernoff. This gives
the natural cardinality without changing the energy or
the lower ratio, but does not assert pairwise spacing
for the padding.

Thus (1) needs more than exact p-insertion, a literal
cofactor, an extremal height ratio or ordinary AP caps.
The example does **not** have smooth roots, full
closure under the smaller primes, or a common cutoff
hierarchy. In the true problem a compatible estimate
must exploit the cofactor smooth arithmetic, for example
by excluding these coherent affine families on the same
three-to-one comparison.
