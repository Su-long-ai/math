# Closing the forced-common-center frequency sector by retuning the marks

17 December 2026 UTC. **A stronger joint Fourier upper for real
friable stocks, not a proof of S01.** At near-critical native marks,
the upper pays the entire region where the two rational
approximations are forced to have a common center. It works even
when both amplitudes are large, and covers asymmetric
rational-resolution ranges. The contribution with genuinely
different centers, and any deeper common-center contribution
outside the stated range, remain open.

Freeze \(y=(\log X)^{3/2}\) and use an extremizing height \(T\)
and energy \(\mathcal E\ge T^\beta\), as in the
[uniform unweighted word law](polylog-friable-energy-unweighted-marked-rows.md).
Use the actual \(y\)-smooth stock in every Fourier sum.
The proof strengthens the joint cover in
[the low-shell note](polylog-friable-energy-joint-low-shell.md)
by keeping the power in the genuine residue-cell second moment,
then uses a larger, still admissible, order of private marks
from that same word law.

## 1. Fixed saving in a gcd-weighted genuine pair budget

Let \(T^{.8}\le H\le T\), \(A\subseteq S(H)\) an arbitrary genuine
squarefree substock, and \(T^{.01}\le m\le T^{.13}\) an integer.
There is an absolute fixed \(\delta>0\) (within these fixed
scale margins) such that
\[
 \sum_{x,x'\in A}(m,x-x')
       \ll T^{o(1)}H^{2/3}m^{(2-\delta)/3}.                   \tag{1}
\]
In particular (1) includes \(x=x'\), with its genuine integer
weight \(m\). Neither the roots nor their residues have to be
units modulo \(m\).

Write \((m,n)=\sum_{e\mid(m,n)}\varphi(e)\).
For \(e<\sqrt m\), the number of true root pairs in the same
residue class modulo \(e\) is
\(\ll T^{o(1)}H^{2/3} e^{-1/3}\) by the elementary AP cap
times the root count. The whole small-divisor part is at most
\(T^{o(1)}H^{2/3}m^{1/3}\).
For \(e\ge\sqrt m\), use the
[genuine mixed-cell second moment](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution),
with residue modulus \(e\) and no extra real binning, giving
\[
      T^{o(1)}H^{2/3}e^{-(1+\delta)/3}
\]
for the same pair count. To apply that theorem, split the
source into true height dyads above \(T^{1/2}\). The resolution
there is at least \(T^{.005}\), at most \(T^{.13}\), and
hence lies below linear resolution with fixed margins.
Sum the residue-occupancy vectors by the \(\ell^2\) triangle.
The lower stock below \(T^{1/2}\) has vector norm at most
\(T^{1/6+o(1)}\) by cardinality, negligible against
\(H^{1/3}e^{-(1+\delta)/6}\) with small fixed \(\delta\).
Thus the same estimate holds together at height \(H\).
After weighting by \(\varphi(e)\le e\), sum over divisor-many
\(e\); shrink \(\delta\le1\) so that the smaller-divisor
contribution also fits (1). The parameters of this theorem
are fixed, independently of how close the mark order below
is taken to its critical value.

## 2. A two-parameter common-center estimate

Let real native labels \(C,D\) be coprime, with
\[
    T^{1/40}\le C,D\le T^{.13},\qquad U=T/C,\quad V=T/D.
\]
Bound at this stage the positive product
\[
     G(\theta)=|F_U(C\theta)|^2|F_V(D\theta)|^2,\qquad
     I=\int_0^1G(\theta)\,d\theta
\]
for any two actual substocks of \(S(U),S(V)\) with
nonnegative bounded coefficients. In the application
these are the actual \(A'/C\) and \(A/D\) of the
[coupled marked word exterior](polylog-friable-energy-coupled-marked-rows.md).
In particular no four-root event mask is inserted
inside this nonnegative product.

Allow different resolutions \(R_1,R_2\ge1\), both of fixed
polynomial size. Take the part of the torus where one can
choose reduced rational approximants \(a/q,b/q'\) to
\(C\theta,D\theta\), with
\[
 q+U|q C\theta-a|\le R_1,\qquad q'+V|q'D\theta-b|\le R_2,
                    \qquad \frac{a}{Cq}=\frac{b}{Dq'} .
\]
The equality is of the lifted **real centers**, with the
usual consistent choices modulo 1. Denote this common
sector by \(\Omega^{=}_{R_1,R_2}\). There is a fixed
\(\epsilon_*>0\) such that
\[
 \int_{\Omega^{=}_{R_1,R_2}}G
 \ll T^{o(1)}
 \left(\frac{R_1R_2}{T}I+
  T^{-\epsilon_*}\frac{\sqrt{R_1R_2}}{T}
                      (UV)^{2/3}(CD)^{1/6}\right).            \tag{2}
\]

To see this, write the common center as \(b_0/d\) in
lowest terms, put \(m_1=(d,C),m_2=(d,D)\), and write
\(d=m_1m_2k\). The induced denominators are
\(m_2 k,m_1 k\), so
\(k\le K=\min(R_1/m_2,R_2/m_1)\). Define
\(B=\min(R_1m_1,R_2m_2)\). The common arc has width
\(\ll B/(T d)\). Cover by such arcs over all unit \(b_0\bmod d\),
and even over all \(m_1\mid C,m_2\mid D,k\le K\)
without further gcd conditions. This positive cover is
legitimate because \(G\ge0\). Its total measure counted
with multiplicity is \(O(T^{o(1)}BK/T)\), and
\(BK\le R_1R_2\). The zero Fourier coefficient therefore
costs only the first term of (2).

For a nonzero actual four-root frequency
\(s=C(x-x')+D(z-z')\), the Ramanujan sum and the width
give at most
\[
 \frac{T^{o(1)}B}{T m_1m_2}
             (m_1m_2,s)\frac{(k,s)}{k} .
\]
For each such \(s\), the sum of the last factor over \(k\)
is \(T^{o(1)}\), by the divisor expansion of \((k,s)\);
it is crucial that \(s=0\) was treated separately.
Since \((C,D)=1\),
\((m_1m_2,s)=(m_1,z-z')(m_2,x-x')\).
Thus the two genuine gcd-weighted pair budgets enter
simultaneously. If both \(m_i\ge T^{.01}\), (1) gives the
combined factor
\((UV)^{2/3}(m_1m_2)^{(2-\delta)/3}\).
Use \(B\le\sqrt{R_1R_2m_1m_2}\): the result is the
second term of (2), with a gain of at least
\(T^{-.02\delta/3}\) before slack. If one \(m_i\)
is smaller, use the ordinary pair budget on both shores.
Relative to \((CD)^{1/6}\) the factor
\((m_1m_2)^{1/6}\) already saves at least
\(T^{-(.025-.01)/6}\). This proves (2), for example with
\(\epsilon_*=\min(1/1000,\delta/200)>0\).
No individual pointwise cutoff on either Fourier amplitude
is used.

The geometric threshold for *forcing* this common sector
is the product of the two resolutions, not their maximum.
For arbitrary rational approximants as above the cross
numerator of \(a/(Cq)\) and \(b/(Dq')\) is at most
\(2R_1R_2 CD/T\). If \(R_1R_2 CD/T\) is a fixed power
smaller than 1, the integer numerator is zero. Estimate
(2) itself holds on the actual common-center subset
even if \(R_1R_2 CD/T>1\) and other points admit only
unequal centers.

## 3. Remarking close to the critical order

Keep the exact two-private-label derivation
[before the short-row extraction](polylog-friable-energy-coupled-marked-rows.md#1-two-literal-private-marks-in-a-single-uniform-equality-law),
but use \(r=\lfloor\rho L/\log L\rfloor\) with \(\rho\)
very close to \(1/12\) from below, instead of \(1/50\).
The earlier small-gcd/private-root selection is unchanged.
Use a deterministic list of
\(\lfloor\sigma L/\log L\rfloor\) actual primes above
\(L^{21/16}\), with
\(\rho<\sigma<1/12\) and \((5+3\sigma)/21<\beta/3\).
The same marginal estimate makes the short-list
exception negligible. For instance, put
\[
 \eta=\epsilon_*/8,\qquad
 \rho=1/12-\eta,\quad \sigma=1/12-\eta/2,\quad
 \beta=3/4-\eta/8,\quad \gamma=\eta .
\]
Then \(\rho<\beta-2/3\), the displayed marginal
inequality is strict, and \(5/6-\rho-\beta+\gamma
<\epsilon_*\).

For the resulting bin, all the literal comparisons
(1)–(3) of the coupled marked note up to the height
envelope apply with this new \(\rho\): the reciprocal
label menu and the genuine diagonal give
\[
 \begin{gathered}
 (21/16)\rho-o(1)\le v_C,v_D\le 3\rho/2+o(1),\quad
 v=v_C+v_D,\qquad t\le v-2\rho+o(1),\\
 |\mathcal I|=T^{t+o(1)},\qquad
          \mathcal E Z_{D,C}\ge \mathcal E T^{-2t-o(1)} .
 \end{gathered}
\]
The diagonal comparison is valid precisely because
\(2t-v/3\le\rho+o(1)<\beta-2/3\).
The earlier **numerical** primitive-row exponents for
\(\rho=1/50\) are not invoked.

For these actual label pairs \(U,V\ge T^{.8}\), and
\(C,D\) sit in the interval needed for (2). If
\[
                      R_1R_2\le T^{1-v+2\gamma},               \tag{3}
\]
the zero term in (2) is \(o(I)\) with a uniform power
margin. In fact even the individual real mixed energy
bound \(I\ll T^{o(1)}\mathcal E (CD)^{-\beta/2}\) from
Cauchy and the height envelope makes that feedback
negligible relative to \(\mathcal E T^{-2t}\).
For the nonzero term, its exponent minus the required
unnormalized exponent \(\beta-2t\) is at most
\[
    \frac56-v+\gamma-\epsilon_*-\beta+2t+o(1)
      \ \le\ \frac56-\rho+\gamma-\epsilon_*-\beta+o(1)<0 .
\]
Thus each per-label common-center integral under (3)
is \(o(\mathcal E T^{-2t})\) with strict fixed slack.
Use a dyadic mesh in the two resolutions, with at most logarithmic-square
cost and fixed exponent slack. In particular this covers the entire
region where the product of the two actual \(Q\)-parameters is a
fixed power below \(T/(CD)\); no extrapolation to a region with
only unequal centers is used. In particular this pays the whole common-center
side of the geometric threshold (and a fixed overlap
beyond it where the centers really agree). The bound
handles the simultaneous high-amplitude corner without
pricing one shore by its maximum.

For the older \(\rho=1/50\) bin, (2) still gives a
fixed small advance on the former \(r=.40666\ldots\)
common-shell boundary, but does not alone pay all shells
up to \(r=.469\) in that bin. The near-critical marking
is what removes that numerical deficit in the actual
equality law. It leaves uncontrolled the contribution to the same genuine
integral in **different-center** shells or outside the product
bound (3). In particular
this does not improve the full Schur bound by the
required margin.

## 4. An additional paid sector in the original box: heavy native powers

There is a second, independent gain when the residual center
denominator \(k\) has a large factor on the actual primes of
\(CD\). This applies even with the older \(v_C,v_D\le .03+o(1)\)
and \(R_1=R_2=R\le T^{.469}\), without changing \(\rho\).

Keep the exact \((d,C)=m_1,(d,D)=m_2\) for these arcs. Write
\(k=L_0 k_0\) where \(L_0\) is supported on the primes of
\(m_1m_2\) and \(k_0\) is prime to \(CD\). The equality of
these descriptions follows from the two actual gcds: any
prime common to \(k\) and \(CD\) is already a factor of
\(m_1m_2\). Write \(L_0=L_C L_D\) according to the
disjoint prime supports of \(C,D\).

Here is the elementary joint AP bound used for the native
factors. Let \(A\mid m_1 L_C,\ B\mid m_2 L_D\), and set
\(\alpha=(A,C),\ \beta_1=(B,D),\ A'=A/\alpha,\ B'=B/\beta_1\).
Fix the actual roots \(x,z\); count \(x'\in S(U),z'\in S(V)\)
for which
\(C(x-x')+D(z-z')=0\bmod AB\).
Modulo \(A\), \(x'\bmod A'\) injectively determines \(z'\bmod A\),
and all images are in one fixed class modulo \(\alpha\).
Modulo \(B\), \(z'\bmod B'\) injectively determines \(x'\bmod B\),
and all images are in one fixed class modulo \(\beta_1\).
For each \(t\bmod A',u\bmod B'\) the two actual cell
moduli are \(BA'\) and \(AB'\); both sets of cells, as
\((t,u)\) varies, are disjoint. The first is contained
in one class modulo \(\beta_1\), the other in one class
modulo \(\alpha\). Cauchy and genuine AP capacities bound
the total by
\[
  T^{o(1)}(UV)^{1/3}
              (\beta_1\,BA'\,\alpha\,AB')^{-1/6}
        = T^{o(1)}(UV)^{1/3}(AB)^{-1/3}.
\]
For example, the first shore's cell square sum is at most
its maximum occupancy \(\ll T^{o(1)}(U/(BA'))^{1/3}\)
times its total occupancy \(\ll T^{o(1)}(U/\beta_1)^{1/3}\).
All moduli are in range: \(AB\le d\le R\min(C,D)\le
T^{.499+o(1)}\) in this box. The argument works without
assuming root equidistribution in any unit class.

In the nonzero Ramanujan term, sum
\((k_0,s)/k_0\) at subpower cost as before. For the
remaining gcd \((m_1m_2L_0,s)\), expand by \(\varphi\),
use the last joint AP estimate at each \(A,B\), and
sum the fixed roots \(x,z\). The weighted pair estimate
is \(T^{o(1)}(UV)^{2/3}(m_1m_2L_0)^{2/3}\).
The width contributes \(L_0^{-1}\).
Consequently the gain on \(L_0\ge T^\tau\) over the old
\(R\)-shell estimate is \(T^{-\tau/3+o(1)}\): for
\(\epsilon=1/\log\log T\), sum
\(L_0^{-1/3}\le T^{-\tau/3+\tau\epsilon}L_0^{-\epsilon}\)
over the integers supported on the primes of \(m_1m_2\).
There are \(O(\log T/\log\log T)\) distinct such
primes and each log Euler factor is \(O(\log\log\log T)\),
so their product is \(T^{o(1)}\).
The literal zero-frequency term is still absorbed by
the small cover measure, before using the nonzero
divisor sum. At \(R=T^{.469}\) in the original worst bin,
any fixed \(\tau>.187\) now pays this sector.
The ordinary part with little or no native overlap is
not treated by this additional bound.

The [finite replay](../experiments/polylog_friable_asymmetric_centers.mjs)
checks the weighted true occupancy identity, asymmetric
rational geometry and the parameter comparison. It is
not a finite validation of the analytic estimates.
