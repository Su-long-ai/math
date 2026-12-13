# True raw CRT rectangles: clipping at the integer lag, and the six-cycle price

**Proved supply; the scalar target is open.** Two *raw*
congruences can be crossed in **each** book with cost \(m^3\)
for \(m=pq\), not \(m^4\). At superlinear product this can
deterministically recover all four true targets by mixed CRT.
The signed statement tests a bounded intrinsic weight of the
actual integer lag. At zero displacement there is no need to
retain the weight. Neither assertion supplies an upper bound.

## 1. Statement

As in [the common-colour supply](original-native-one-common-color.md)
use \(z_x=f(x)\), \(F_D(t)=\sum_{x\in D} e(t z_x)\),
\(G_D=|F_D|^4\) on a polynomial-height monotone shell of
\(n\) roots with binary sum and nonzero difference multiplicity
at most \(L=n^{o(1)}\). Suppose
\[
  T=\int G_A^2\ge n^{5+\delta},\qquad
  H_A(d)=\int G_A(t)G_A(t+d)\,dt\ge T/L_0,\quad L_0=n^{o(1)}.
\]
Fix positive exponents with \(P=n^\alpha\ge Q=n^\beta\);
let \(p\asymp P,\ q\asymp Q\) be distinct primes, \(m=pq\).
Take a fixed \(\eta>0\) and one of the regimes

1. \(PQ\le n,\qquad P^2 Q\le n^{1+\delta-\eta}\);
2. \(PQ\ge n^{1+\eta},\qquad
             \max(P^2,PQ^2)\le n^{1+\delta-\eta}\).

Regime 2 is feasible for every \(\delta>1/3\). Indeed one
may first take \(\alpha=2/3,\ \beta=1/3\), and then increase
both slightly. Regime 1 works for all fixed \(\delta>0\).

Call an ordered quartet \(a,b,c,d_0\) a rectangle if its
respective pairs of **raw residues** modulo \((p,q)\) are
\[
               (i,j),\ (i,l),\ (k,l),\ (k,j).
\]
Its integer lag \(v=z_a-z_b+z_c-z_{d_0}\) is divisible by
\(m\). In regime 1 the axis labels may coincide. In regime 2
require \(i\ne k,\ j\ne l\).

For almost all such prime pairs we can choose a subalphabet
\(B\) and even weights \(0\le b_*(v)\le1\), **independently
of the real displacement \(d\)**, such that
\[
 \boxed{\operatorname{Re}
   \sum_{\substack{\text{two rectangles in }B
                      \text{ with the same integer }v\ne0\\
                    \text{eight distinct roots}}}
                  b_*(v)e(-dv)
                   \ \ge\ \frac{T}{L m^3}.}                         \tag{1}
\]
The original positive roots are \(a,c\) of the first book and
\(b,d_0\) of the second. In regime 2 there is at most **one**
root of \(B\) in a cell, so these four roots determine all the
others without a new parameter. At \(d=0\) one can drop the
weights. At arbitrary \(d\) a single superlevel set of the
weights also suffices by layer cake, but that set can depend
on \(d\). No monotonicity of the signed sum under enlargements
is assumed.

## 2. Typical integer prices

Use \(L\) for changing subpower losses. For a fixed root the
mean size of its class modulo \(p\) is \(\le 1+Ln/P\), and
similarly for \(q\) and \(m\) with \(Q\) and \(PQ\).
Indeed each nonzero difference has at most \(L\) divisor pairs.
Trim rows and columns to loads \(Ln/P,Ln/Q\); also trim
cells to \(Ln/m\) in regime 1 or discard **all** nonsingleton
cells in regime 2. As in §2 of the common-colour proof, the
maximum deletion probability per root can be made \(o(L_0^{-8})\)
with any needed subpower slack. Thus for almost all pairs
\[
             H_B(d)=H_A(d)+o(T/L_0)
\]
uniformly. Write \(C(v)=\widehat G_B(v)\), the actual
integer coefficient, so \(C(0)\le Ln^2\). For almost all
pairs also
\[
             \sum_{0\ne v:\ m\mid v} C(v)^2\le LT/m.               \tag{2}
\]
For this, majorize each coefficient by the untrimmed one and
use the divisor average over \(p,q\) on every fixed nonzero
integer lag.

## 3. One rectangle against an ordinary book

Form the \(p\)-by-\(q\) matrix
\[
 Z_{ij}(t)=\sum_{\substack{x\in B\\ x=i\bmod p,\ x=j\bmod q}}
                 e(t z_x).
\]
Put \(R=\operatorname{tr}((ZZ^*)^2)\),
\(V=\operatorname{tr}(ZZ^*)\). Then \(R\) is the full rectangle
wave. In regime 1 set \(R_*=R\). The operator norm bound
\(|F_B|\le\sqrt m\|Z\|_{\rm op}\) gives \(R\ge G_B/m^2\).
The zero coefficient satisfies \(\widehat R(0)\le Ln^2/Q\):
choose the first \(p\)-edge in at most \(Ln^2/P\) ways;
if its score gap is nonzero the second edge has at most \(L\)
choices. Otherwise both edges are literal equalities and their
two roots must have the same \(q\)-label.

In regime 2 remove the column diagonal:
\[
 R_*=\sum_{j\ne l}\left|\sum_i Z_{ij}\overline{Z_{il}}\right|^2.
\]
Here \(V=|B|\le n\) by the singleton property. Cauchy gives
\[
 R_*\ge q^{-2}\left(\sum_i\Big|\sum_j Z_{ij}\Big|^2-V\right)^2
          \ge G_B/(4m^2)\quad\text{if }|F_B|^2\ge 2pn .
\]
The lost part of the original two-angle integral is
\(\le 4p^2n^2\int G_B\le LP^2 n^4=o(T/L_0)\).
There is now no zero first edge, so
\(\widehat R_*(0)\le Ln^2/P\). For \(i=k\), singleton
cells give literal repetitions and zero lag.

In either regime \(\int R_*(t)G_B(t+d)\,dt\ge T/(Lm^2)\).
Removing the zero lag costs \(\le Ln^4/Q\) in regime 1
and \(\le Ln^4/P\) in regime 2, both absorbed with the
stated strict margins. At nonzero lag, regime 2 already has
four distinct vertices. In regime 1 the adjacent coincidence
\(a=b\) leaves \(c,d_0\) in one cell and \(a\) in their
column: at most \(Ln^3/(mQ)\) choices in total and
\(Ln/Q\) at any fixed nonzero lag. The other adjacent
coincidences are no worse. An opposite coincidence \(a=c\)
puts all corners into one cell; there are \(\le Ln^3/m^2\)
choices overall and \(\le Ln\) per lag by the binary sum
bound after choosing \(a\). Hence the squared mass of the
nonzero-lag coincidence counts is at most
\[
                  L n^4/(mQ^2)+Ln^4/m^2.
\]
By (2) and Cauchy this costs
\(L n^2\sqrt T(1/(mQ)+m^{-3/2})=o(T/(Lm^2))\)
with room for any fixed subpower losses. Let \(r(v)\) count
the remaining proper rectangles in one book. Thus
\[
           \operatorname{Re}\sum_{v\ne0} r(v) C(v)e(-dv)
                                                \ge T/(L m^2).   \tag{3}
\]

## 4. Convert at the same signed lag

With a sufficiently large subpower \(K\), set
\[
 b_*(v)=\min(1,C(v)/(Km r(v)))\quad\text{if }r(v)>0,\qquad
 b_*(v)=0\quad\text{otherwise}.
\]
The reversal that negates the lag swaps signs within each
rectangle, preserving the required axes, so these weights are
even. Pointwise
\[
             0\le r C - Km b_* r^2 \le C^2/(4Km).
\]
This is the quadratic maximum when \(C\ge Km r\), and equality
to zero on the left otherwise. By (2) its **absolute** summed
error is smaller than half the lower bound (3). Dividing by
\(Km\) gives (1) with cross-book repetitions still present.
One cannot just square a signed lower and retain the old shift.

## 5. Cross-book coincidences: a hexagon

In regime 2 the total first rectangle count is \(\le Ln^3/m\):
choose one corner and its two mates, then use the unique
fourth lift. With a fixed common root and lag the other book
has \(\le Ln/P\) completions by choosing its \(p\)-mate and
using the nonzero difference bound on the remaining edge.
The cost \(Ln^4/(mP)\) is negligible by \(PQ^2\le
n^{1+\delta-\eta}\).

In regime 1 take an absolute upper by removing the weight and
all restrictions other than the rectangle incidences and the
common integer lag. By Cauchy, the cost for any two specified
slots is bounded by the geometric mean of the corresponding
sums of squared counts at fixed root and lag. Each of the four
slot sums has the same bound by the symmetries of the rectangle.
With one positive corner \(x=(i,j)\) fixed, the wave in the
remaining three corners is
\(e(t z_x)\overline{(ZZ^*Z)_{ij}}\). Parseval and the cell
cap therefore give the bound
\[
 \frac{Ln}{m}\int\operatorname{tr}((ZZ^*)^3)
        \le \frac{Ln}{m}\int R V .
\]
Here \(V\) has constant coefficient \(|B|\) and nonzero
coefficients at most \(L\) by the binary difference bound.
There are at most \(Ln^4/m^2\) rectangles (choose one corner,
two mates, then the last cell). Consequently the price is
\[
 \frac{Ln}{m}\left(\frac{n^3}{Q}+\frac{n^4}{m^2}\right)
       \le L\left(\frac{n^4}{P Q^2}+\frac{n^5}{m^3}\right)
                       =o(T/(L m^3)).
\]
This uses \(P^2 Q\le n^{1+\delta-\eta}\) and the fixed excess.
It concludes (1).

## 6. A further integer veto independent of accidental carries

The four raw arguments can be replaced by fixed integral
affine coordinates \(X=3a_3 x+a_2\), in which
\(27 a_3^2 f(x)=X^3+\kappa X+\text{constant}\)
for \(f(x)=a_3 x^3+a_2 x^2+a_1x+a_0\),
\(\kappa=9a_3 a_1-3a_2^2\). The nonzero lag becomes
\(v'=27a_3^2 v\). Write the four arguments, in order
\(a,b,d_0,c\), as \(x,x+h,x+k,x+h+k+s\); put \(u=x+h+k\).
Then \(p\mid h,\ q\mid k,\ m\mid s\) and
\[
   v'=3hk(2u-h-k)+s(3u^2+3su+s^2+\kappa).
\]
At fixed \(v\ne0\), zero carry \(s=0\) allows at most \(L\)
proper quartets by the product formula. If \(s\ne0\), prescribe
the rational ratio \(hk/s=A/D\) in lowest terms. Then
\(s\mid D v'\); once \(s\) is chosen, \(hk\ne0\) is fixed,
so there are at most \(L\) possible factorizations and at
most two \(u\)'s from a genuine quadratic. The relevant
denominators have polynomial height since \(D\mid s\).

One may therefore exclude \(s=0\) and any preassigned
\(n^{1+\delta-\epsilon}/m\) such ratios per nonzero lag
(on symmetric menus under the lag reversal, or at double cost
by adjoining reversed **quartets**), before clipping in §4.
Indeed \(\sum_{v\ne0:m\mid v} C(v)\le Ln^4/m\) for almost
all pairs by divisor averaging, so the additional mixed price
in (3) is at most \(Ln^{5+\delta-\epsilon}/m^2\), with the
zero-carry price also absorbed. This changes the clipping
weights if the menus change. The test is not a proof that
a cheap rational ratio menu must capture the true rectangles.

The next obstruction is to use the exact relation across two
integer books with different carry ratios. One test is to
bound, for typical \(p,q\), the number of same-lag proper pairs
outside every small prescribed list by \(n^{5+o(1)}/m^3\)
without replacing integer equality by congruences. The latter
replacement is unsafe even at critical height; see the
[modular collision example on its original branch](https://github.com/Su-long-ai/math/blob/ca81d61a8c90a16a5012caa309bf864a0ef75c2d/notes/support-astra63-critical-crt-rectangle-depth-counterfeit.md).
