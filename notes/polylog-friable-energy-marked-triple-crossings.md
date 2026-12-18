# Physical near-crossings and the long modulus of the true marked triple

18 December 2026 UTC. These are **paid sectors and a calibrated
remaining congruence**, not a proof of S01. Continue the
[three genuine marked gaps](polylog-friable-energy-centered-marked-triple.md)
with \(a_1=.23,\ a_2=.06,\ \beta\) just below \(3/4\).
Use the same exact \(G\), \(B_i\), true positive cofactor stocks
\(F_i\) with gap measures \(D_i\), and \(E_i\le
ET^{-\beta a_i+o(1)}\). Sizes and all physical cofactor
weights are as in that note. Write \(N_i=D_i(0)\le
T^{(1-a_i)/3+o(1)}\).

## 1. Pay actual near-crossings, not merely zero marked gaps

A word of the true cubic is an equality of three positive
physical roots and three negative ones, drawn in pairs
from \(qF_1,q'F_1,rF_2\). Each within-pair difference is
nonzero. An opposite-sign cross-pair may nevertheless have
equal, or nearly equal, actual roots. Fix such a physical
difference \(s\), with sign chosen to orient the remaining
two-root difference. The untouched third **original** pair
still supplies a genuine nonzero difference.

First suppose the near-crossing is between a \(q\)-root
and an \(r\)-root. There are at most
\(T^{o(1)}(T/(qr))^{1/3}\) ways at each fixed \(s\), because
\(q u-r v=s\) gives an actual progression for \(u\) of
length at most \(O(1+T/(qr))\), with \(v\) forced, and
the two palettes give \((q,r)=1\). The same estimate at
\(s=0\) counts actual multiples of \(qr\).
After fixing the crossing the remaining single \(q\)- and
\(r\)-roots have a true difference vector \(R_{q,r}\). The
remaining \(q'\)-pair supplies a nonzero genuine gap, so the
shifted matching cost is
\[
 B_1^{-1}\sum_{q'\in\mathcal Q_1}\sum_{h\ne0}
       D_1(h)R_{q,r}(q'h\pm s)
    \le T^{o(1)}(E_1/B_1)^{1/2}\|R_{q,r}\|_2 .          \tag{1}
\]
In fact for fixed actual \(u=q'h\pm s\), one charges
the divisor-many \(q'\) of the same nonzero \(u\mp s\);
the cofactor difference is then determined. Cauchy on the
original weighted ledger gives (1), uniformly over \(s\).

The exact squared norm of the two-root difference vector is
a zero-gap self term \(N_1N_2\) plus the genuine mixed
nonzero gap sum of \(qF_1\) and \(rF_2\). Averaged over the
two actual palettes, the latter is at most
\(T^{o(1)}\sqrt{E_1E_2/(B_1B_2)}\): on each lane charge the
opposite label by divisors of the same nonzero physical
gap, then use Cauchy. Hence
\[
 \operatorname{Avg}_{q,r}\|R_{q,r}\|_2^2
 \le T^{o(1)}\bigl(N_1N_2+\sqrt{E_1E_2/(B_1B_2)}\bigr).
\]
For \(E=T^{3/4+o(1)}\), the resulting fixed-\(s\) exponents
for (4) of the preceding note are \(0.772083\ldots\) and
\(0.783541\ldots\), from the two terms respectively.
The factor from \(E\) occurs to powers \(1/2\) and \(1\)
respectively, not to a power larger than one.

Now suppose the near-crossing is between the two first-bank
physical pairs. Put \(g=(q,q')\). The progression upper for
the crossing at a fixed \(s\) is
\(T^{o(1)}(Tg/(qq'))^{1/3}\) and \(g\mid s\). The untouched
\(r\)-pair is now the pair to which the divisor transposition
is applied, giving \((E_2/B_2)^{1/2}\|R_{q,q'}\|_2 T^{o(1)}\)
in place of (1). Here
\[
        \operatorname{Avg}_{q,q'}\|R_{q,q'}\|_2^2
                \le T^{o(1)}(N_1^2+E_1/B_1).
\]
For the off-zero term, the relation \(qh=q'h'\ne0\)
admits only divisor-many \(q'\) at fixed \(q,h\), even
when the two labels are not coprime. At \(s=0\) the
factor \(g^{1/3}\) in the crossing bound can be handled by
Cauchy, using
\[
 \operatorname{Avg}_{q,q'}g^{2/3}
    \le T^{a_1/3+o(1)} .
\]
Indeed count pairs divisible by each genuine smooth \(g\)
using \((Q_1/g)^{2/3}T^{o(1)}\), and sum the actual \(g\)'s.
The limiting fixed-\(s=0\) exponents are \(0.8175\) and
\(0.81125\). For \(0<|s|\le V\), the actual \(g\mid s\)
leaves only \(O(V/g)\) shifts, so the \(g^{1/3}\) cost is
absorbed in this sum and the \(g^{2/3}\) moment is no longer
needed. Before the factor \(V\), the exponents are
\(0.779166\ldots\) and \(0.772916\ldots\).

Thus the three-gap target \(0.82\) permits removing
**every word with an opposite-sign physical cross-pair
at distance \(\le T^\xi\)**, for example \(\xi=.03\).
The \(q\)–\(r\) near-crossing requires
\(\xi<0.82-0.783541\ldots\), and the closest zero-crossing
margin is \(0.82-0.8175=0.0025\). Take \(\beta\) and the
threshold slack sufficiently close to their limiting values.
For \(E\ge T^\beta\) rather than \(E\asymp T^\beta\), compare
with the actual \(E^2\) target after (1) of the preceding
note: all displayed contributions depend on \(E\) to
power at most one, so the relative savings improve as \(E\)
increases. This argument says nothing about pseudo-gaps
between freely reselected roots or about same-sign pairs.

## 2. Keep the long first-bank gap as an unknown actual modulus

In the long box write \(m=|h'|=T^{\mu+o(1)}\). In
\(q h+q'h'+rt=0\), the first-bank label \(q'\) is determined
by the other true variables and is nonzero. Relax its
smoothness and menu constraints but **retain**
\(q h+rt\ne0\); the equation becomes
\[
                  qh+rt\equiv0\pmod m .                   \tag{2}
\]
The genuine \(q,r,h,t,h'\), their weights, and the original
normalization \(1/(B_1^2 B_2)\) remain. In the unit subfamily
\((q r h t,m)=1\), expand (2) by multiplicative character
orthogonality. Its principal upper, before subtracting the
forbidden zero, is
\[
 T^{o(1)} B_1^{-1}
      T^{2(1-a_1)/3+2(1-a_2)/3}
      \sum_{|h'|\asymp T^\mu} \frac{D_1(h')}{|h'|}.
\]
The true short-AP first-mass estimate gives exponent
\[
       5/3-(4a_1+2a_2)/3-(2/3)\mu .                    \tag{3}
\]
Thus it fits the cubic threshold when \(\mu>3(1-\beta)\)
with margin; in the full \(\mu=1-a_1=.77\) box it is
\(1-2(a_1+a_2)/3=0.806666\ldots\), strictly below \(0.82\).
This is only the principal term, for the specified unit
subfamily and long \(h'\), not uniformity of the genuine
remaining character correlation.

One cannot simply include \(q h+rt=0\) in the positive
relaxation. In the **broad relaxation without unit
restrictions**, take \(h=r v,\ t=-q v\) from two real
residual roots in \(B\); both corresponding lane weights
majorize the same \(r_B(v)\). Summing \(v\ne0\) gives at least
\(|B|(|B|-1)\). The long \(D_1(h')\) first mass is at least
\(T^{2(1-a_1)/3+o(1)}\) on some long dyad. To see this directly
in the completed stock, choose a richest bounded-ratio
sub-bin of actual second-bank labels and choose independently
a high residual root in \((V/2,V]\) and a low one in
\((V/16,V/8]\), \(V=T/(Q_1Q_2)\). Each interval contains
\(V^{1/3+o(1)}\) genuine roots by taking distinct actual
top-prime products below its lower bound and appending a
uniquely determined power of 2 into that dyad (the original
products are odd). With bank labels of ratio at most two,
the resulting gap is positive at scale \(T^{1-a_1+o(1)}\),
and the complete product weights retain all those choices.
It follows that the forbidden zero has size at least
\[
 T^{(4-5a_1-2a_2)/3+o(1)}=T^{.91+o(1)}
\]
in the broad normalized relaxation. This lower bound is
not asserted in its stricter unit subfamily. Within that
unit subfamily the zero contribution is removed **from
each character term**: an exact unit match has character
factor identically one.

A full estimate still has to control the signed nonprincipal
sum over the actual \(h'\)-moduli, along with nonunit and
intermediate-size sectors. Even an optimistic separated
Cauchy calculation with ideal square-root cancellation in
the \(q\)-bank and with no second-lane modular alias loss
would cost \(T^{1.02958\ldots+o(1)}\) at the example's
threshold \(E=T^{.75+o(1)}\), so that route alone cannot
supply the missing long-gap upper.
