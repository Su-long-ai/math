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


## 5. Exact closure lifts and why their norm does not yet match

In the **real** smooth old stock at \(p\), denote by \(E_0(H)\)
the primitive true equalities (common physical gcd 1). Scaling
those at \(T/p\) by all \(j=1,\ldots,p-1\) creates disjoint
equalities at \(T\), because their actual gcds are \(j\) and
every smaller-integer multiplier is supported below \(p\).
Thus \(E_0(T/p)\le E_{<p}(T)/(p-1)\).
More generally if all four short roots lack primes below
\(R=p^\epsilon\), scaling by all actual \(R\)-smooth \(j\le p\)
gives disjoint small-prime gcd parts. For fixed \(\epsilon>0\),
their count is \(\gg_\epsilon p\) by the fixed-parameter
Dickman estimate. With an actual fixed \(R\)-smooth part \(g\)
of the short coordinate, first divide it out and use
the same injective argument with all \(j\le pg\);
the residual roots are genuinely \(R\)-rough.

This would fix the critical log loss **if** the short norm
in the \(3+1\) upper could be replaced by such a contemporaneous
primitive or rough short norm: on a shared top band
\(p\asymp Y=L^{3/2+o(1)}\) its gain would be \(Y^{-1/4}\).
The genuine gap incidence's crude
\(\sum_p E_p/E\ll L/\log L\), and number
\(M\asymp Y/\log Y\), then give
\[
     Y^{-1/4}M^{3/4}(L/\log L)^{1/4}
          \ll L/\log L=o(L)
\]
at the exact upper scale \(Y\asymp L^{3/2}\). A uniform
dyadic or smaller-scale margin, and a shared stock comparison
with positive coefficients, would still be needed in a
complete cutoff recurrence. We have no such primitive norm
replacement. A mixed unbalanced word being primitive does not
make the four short words generated by ordinary \(L^4\)
Cauchy primitive. A positive Möbius substitution would be false.

In fact even exact nonnegative common-gcd orbit convolution
alone cannot give a \(p^{-1}\) whole-short-stock loss. As an
abstract orbit-count example set primitive cumulative counts
\(P(H)=\lfloor H^\beta\rfloor\), and use genuinely smooth
scale multipliers \(g<p^\infty\) with \(P^+(g)<p\). Their
full orbit count is
\[
  Q(H)=\sum_{g\le H}P(H/g)
       =(1+o(1))H^\beta\prod_{\ell<p}(1-\ell^{-\beta})^{-1}
\]
at both polynomial heights \(T,T/p\); the floor error is
\(O(\Psi(H,p))\) and the omitted Euler tail is small by a
fixed slightly smaller Rankin exponent still above \(1/3\).
Then \(P(T/p)\le Q(T)/(p-1)\) holds, but the full ratio
\(Q(T/p)/Q(T)\sim p^{-\beta}\). This describes abstract
counts, not actual additive configurations. Similarly even a
hypothetical exact \(\ell^{4/3}\) projection across all
small parts, combined only with the height-envelope and
individual disjoint lifts, gives the sum budget
\(\sum_{g\ {\rm R\!-\!smooth}}\min((pg)^{-\beta},
 \Psi(pg,R)^{-1})\). By Rankin this is at least
\((1-o(1))p^{-\beta}\), since
\(\Psi(pg,R)\le(pg)^\beta \zeta_R(\beta)\).
The low \(g\le p^C\) pieces can have essentially reciprocal
budget; the large pieces cannot be discarded on this basis.

A second, unconditional *future* lift needs no gcd condition
at all. For each true short word of the old \(<p\) stock choose
a real prime \(q\in(p,(1+\epsilon)p]\), and multiply all its
roots by \(q\). At the future cutoff these words are disjoint
by the unique new common prime \(q\) in that interval, and
they fit height \((1+\epsilon)T\). A bank of size \(M_*\)
therefore gives loss \(M_*^{-1}\) on the old short fourth
energy relative to **future** cutoff and height.
This does not prove the original recurrence: the normalized
cube now involves a future envelope to the power \(1/4\), not
the contemporaneous one. Already at the level of an abstract
monotone envelope along prime indices this cannot be treated
as the old value. For instance an envelope increasing by
\(e^{d}\) per prime at \(d\asymp p^{-1/3}\) has best bound
\(\inf_{m\ge1}e^{dm}/m\asymp d\) from a future bank of
\(m\) primes, much weaker than a relative \(p^{-1}\) gain.
A viable argument must either close that forward dependence
using extra structure, or isolate the primitive short part
inside the same positive/signed \(3+1\) upper.

One small true sector is independently paid: if a common
early list contains only \(T^\eta\) genuine values of
\(h=c-pd\ne0\) before \(c,d\) are chosen, the uniform
[true affine and fixed-sum bounds](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
give \(T^{2/3+\eta-\eta_1+o(1)}\) words, with some
\(\eta_1>0\). Here \(c-pd=h\) counts the true smooth pair
at shorter height \(T/p\), and then \(a+b=c+pd\) the
remaining two roots. No such early menu is presently
derived from a high normalized cubic.

Finally the p-unit property gives the exact strengthened
general angular inequality. Put \(A=P_p|F|^2\),
\(V=P_p|F|^4-A^2\ge0\). Then \(P_p F=0\), so
\[
 |P_p(F|F|^2)|^2\le A V,\qquad
 \|P_p(F|F|^2)\|_{4/3}
 \le E_p^{1/4}(E-E_p)^{1/2},
\]
where \(E_p=\int A^2\) and \(E=\int|F|^4\).
The second inequality is Hölder on \(A^{2/3}V^{2/3}\).
The largest possible normalized factor by this estimate
is \((4/27)^{1/4}\), a strict constant but not a log gain.
It cannot simply be multiplied over independent CRT axes:
for a primitive additive character \(\chi\) on any odd
squarefree conductor \(>4\), \(F=\chi+\chi^2\) has zero
mean on every prime coordinate, yet its global cubic
mean is 1 and its fourth mean is 6 independently of the
number of coordinates. That is a projection obstruction,
not a true smooth-root comparison.


## 6. Raw termwise-preserving polynomial phases are formally trivial

For any fixed degree \(D\), sufficiently large \(p\), and any
depth \(k\), suppose a polynomial \(P(a,b,c,d)\) of degree
at most \(D\) over \(\mathbb Z/p^k\) has phase
\(e_{p^k}(P)=1\) on every true \(p\)-free \(3+1\) word.
One can test only genuine words in the same true dyad of physical
roots \(a,b,c,pd\) at height \(T\gg p^2\).
Then the restriction of \(P\) to \(a+b-c-pd=0\) is the
zero polynomial modulo \(p^k\). Thus a bounded-degree raw
phase cannot separate those true words from the formal
\(p^k\)-hyperplane while preserving each of them.

For \(j=1,\ldots,D+1\) put \(\ell=j+1\), choose integer
\(u,v\in[.70p,.74p]\) on fixed classes modulo \(\ell\)
with \(\ell\mid j u+v\), and set
\[
 w=(j u+v)/\ell,\qquad
 a=(p-j)u,\quad b=(p-1)v,\quad c=(p-\ell)w,\quad
 d=(u+jv)/\ell .
\]
Every factor lies below \(p\), the four unscaled roots are units
at \(p\), and the equality is exact. The physical roots are in
one common tight shell at order \(p^2\).
A common \(p\)-unit smooth scale \(g\asymp T/p^2\) places
the shell at the desired height; multipliers of the form
\(2^n b_0\) with \(8\le b_0\le16\) give bounded
successive ratios less than the shell allowance.
Do not assert any small global gcd for these scaled words.

Substitute \(Q(r,s,d)=P(r+pd,s,r+s,d)\), with the exact
integer coordinates \(r=a-pd,\ s=b\).
Modulo \(p\), \(r=-ju,\ s=-v\), and hence \(d\) lies on
the homogeneous plane
\[
              d=-r/(j\ell)-j s/\ell .
\]
Scaling by \(g\) preserves these relations and the large
independent grids in \(r,s\bmod p\).
On each of the \(D+1\) distinct planes, two-variable
interpolation gives the zero polynomial after substitution;
division by the respective monic linear plane polynomial
then shows \(Q=0\bmod p\). Divide all coefficients of \(Q\)
by \(p\) and repeat: the same actual values still vanish
modulo \(p^{k-1}\). This proves the all-depth claim.
For a fixed-degree rational phase with prescribed unit
denominators, discard the bounded number of identically
singular planes unless the denominator itself restricts
identically to zero mod \(p\). On the remaining planes
Schwartz–Zippel leaves enough unit grid points to interpolate
the numerator; use more planes than the sum of the degrees,
and iterate the same divisibility argument.
This obstructs universal raw termwise phases, not phases
on a genuinely private high-height stock, real-angle-dependent
weights, or a signed aggregate.

In particular \(e_{p^k}(J(a+b-c-pd))\), with \(J\) chosen
after seeing a fixed actual outer row, is a common real
translation by \(J/p^k\) inside that row. The short factor
is translated in its own argument by \(J/p^{k-1}\).
On a complete compatible grid the exact row change of
variable returns the original integrated \(3+1\) form.
Keeping the short factor unchanged by imposing
\(p^{k-1}\mid J\) gives phase 1 on the genuine
\(p\mid a+b-c\) projection. It does not create a free
unmatched short phase.

## 7. Move the cutoff to the primitive core: a tagged derivative

There is an exact way to remove the future **cutoff index**
at the price of a new common-tag multiplicity. Let \(E^*_p(T)\)
count the full-\(y\) equalities whose primitive tuple has all
primes below \(p\). Factoring out the entire common smooth
part supported at primes \(\ge p\) gives the exact positive
identity
\[
             E^*_p(T)=\sum_{g:\,P^-(g)\ge p} E_{<p}(T/g).
\]
Advancing \(p\) counts only a genuinely new \(p\) in the
primitive tuple. In particular simultaneous pure \(p\)-dilates
were already present. Write \(E_k(p,T)\) for the \(k\)-th
layer of this identity with \(\Omega(g)=k\).
For a genuine bank of \(M_*\) future primes
\(q\in[p,(1+\epsilon)p]\cap[1,y]\), the same-index donor
inequality is
\[
 M_* \sum_{\substack{g:\,P^-(g)\ge p\\\Omega(g)=k}}
               E_{<p}(T/(p g))
       \le (k+1)E_{k+1}(p,(1+\epsilon)T).
\]
Indeed scale a short word by \(q\); its physical common
high-prime part is now \(gq\), and a destination of
degree \(k+1\) has at most \(k+1\) actual prime donor labels.
No raw primitive count or height law has been substituted.
Summing against \(z^k\) turns the right side into the
\(z\)-derivative of the exact generating envelope.

A formal factorial weight \(k!\) cancels the overlap
exactly, and pure \(p\)-migrations only decrease that
weight. But the untrimmed initial weighted budget is
not subpower: at fixed near-top bank size \(M\) the
ordered words of \(j\) distinct labels have a
\((M/p^\beta)^j\) weight in a homogeneous model.
At the subpower height boundary the same issue becomes
concentration near the last retained grade, where donors
exit. Normalizing by \(\tau^k\) with \(\tau\gtrsim M/p^\beta\)
returns the original \(p^{-\beta}\) loss.
This exact tagged-current-cutoff identity has not led to
a triangular bound for the whole stock. It separates the
real common-tag obstacle from the artificial forward-index
lag of the untagged reservoir.


## 8. Height-corrected reservoir and an arbitrary-order bookkeeping obstruction

Put a positive soft height on each actual four-root word, with weight
\((1+\max_i a_i/T)^{-A}\), for fixed \(A>4\). This is exactly a
positive integral of the sharp energies at height \(H\) against
\((A/T)(1+H/T)^{-A-1}dH\). All the preceding multilinear inequalities
may use the same height integral and Hölder. A bank lift by \(q/p\in
[1,2]\), from short center \(T/p\) to full center \(T\), now costs
between \(2^{-A}\) and \(1\) at the **same** center, so the sharp-height
shift is not required in the exact tagged donor inequality. If
\(p\) approaches the final physical cutoff \(y\), allow auxiliary
common-gcd multipliers up to \(2y\), while keeping the primitive core
cutoff bounded by \(y\). The endpoint then dominates the original
energy. There is no mixed increment to pay for an auxiliary prime.
These fixes leave the common-tag multiplicity unchanged.

More specifically, the following is a **formal counting obstruction**,
not a smooth-additive counterexample. Let \(L=\log X\),
\(P\asymp L^{3/2}\), \(M\asymp P/\log P\) top primes, and
\(K\asymp cL/\log P\) with small fixed \(c>0\). Fix \(\beta<3/4\)
near \(3/4\) and \((\beta+1/3)/4<\alpha<1/3\); put
\(\mu=P^{-\alpha}\). Model a primitive sector of exact support
\(J\) in the top-prime bank by \(H^\beta\mu^{|J|}\) when
\(|J|\le K\). A palette \(I\) then has primitive mass
\[
 H^\beta F(|I|),\qquad F(k)=\sum_{j\le K}\binom{k}{j}\mu^j.
\]
For **any** insertion order \(F(k+1)-F(k)\le\mu F(k)\).
Yet the \(j=K\) term gives \(F(M)\ge X^{c(1/3-\alpha)+o(1)}\)
if \(K\sim cL/\log P\). Add positive common-gcd orbits by an exact
convolution over actual smooth multipliers; on polynomial heights
the model has the usual \(P^{-\beta}\) short/full scale. For instance,
take \(H\ge X^\zeta\) and \(c\ll\zeta\), so the top-support product
threshold \((2P)^{|J|}\) stays far below the active height. The
omitted multiplier tail has relative power decay by taking a
Rankin exponent strictly between \(2/3\) and \(\beta\) for this
top-prime bank (a direct \(g^{-\beta'}\) Euler factor also works
for any fixed \(\beta'>2/3\)).

A modeled primitive event can additionally be marked by all
\(R\)-element selections of future gap tags outside its own prime
support \(J\), with equal mass, where
\(R\asymp M P^{\beta-4\alpha}=o(K)\) (choose the constant large).
Represent each tag set by the actual product of its distinct bank
primes. Every such product is \(X^{o(1)}\) and the p-divisibility
fraction for an unused prime is comparable to \(P^{\beta-4\alpha}\).
Thus the generic divisor budget and the centered cubic bound with
the short scale \(P^{-\beta}\) permit the relative increment \(\mu\)
at every insertion. There is no contradiction to positive gcd
convolution, true multiplier donor counting, the soft height, or
permuting the order of insertion. But the tags and masses here are
**not shown to arise from a single actual additive quartet**.
A useful stronger bound must couple the shorter common factors
to genuine congruences of the old roots, or introduce other
arithmetical information beyond these scalar ledgers.

## 9. Finite exact fixture on real smooth stocks

[Standalone source at 56160d71](https://github.com/Su-long-ai/math/blob/56160d71d8354635ac460459c618cc5d07f8d613/experiments/polylog_friable_one_prime_fixture.cpp)
and [GitHub Actions exact run](https://github.com/Su-long-ai/math/actions/runs/49700631804/job/153096805725)
use all positive \(<p\)-smooth integers up to the literal long and
short heights, not a random or residue-selected subset. For each
of three top cutoff choices at \(T=2^{11},2^{14},2^{17}\), exact
integer NTT/CRT, direct sums and low-height brute force check the
unbalanced \(3+1\) ledger, both true energies, p-divisible gaps,
Möbius primitive short energy, and projected-cubic variance.
The ratios \(C_p/(E^{3/4}E_{\rm short}^{1/4})\), by increasing \(T\), were
\[
 \begin{array}{c|c|c}
 T &p& \text{ratio}\\ \hline
 2048&19,17,13&.455112,\ .462361,\ .485364\\
 16384&29,23,19&.410205,\ .432770,\ .450705\\
 131072&37,31,29&.387611,\ .403787,\ .407695
 \end{array}
\]
Here \(pG_p/E\) is \(1.117\)--\(1.365\), the normalized
projected cubic squared \(L^2\) relative to \(\int AV\) is
\(0.99377\)--\(0.99953\), and the primitive fraction of short
energy is \(0.320\)--\(0.598\). For the six nonempty future
banks, the exact donor utilization in the actual larger
future-cutoff energy is only \(0.00457\)--\(0.00652\).
The normalized cubic times \(p^{7/48}\) lies in \(0.656\)--\(0.706\).
These are **finite** observations. For example at \(131072,37\)
the long stock contains 6948 roots, vastly denser than its
asymptotic cardinal exponent \(1/3\). A featureless finite dense
model would already produce a similar normalized scale
\(p^{-1/4}\); neither the promising ratio nor the observed
nearly saturated \(L^2\) inequality is asymptotic evidence.

A distinct exact receiver uses the actual two-by-two gap
\[
 B_p=\sum_j r_{A-A}(p j)r_{B-B}(j)
    =\int |F|^2|G(p\theta)|^2
\]
for long \(A\) and short \(B\), retaining raw physical shifts
\(p j\) and \(j\); this is not the fixture's sixth-order
\(D_p=\int P_p|F|^4\,|G(p\theta)|^2\). Orthogonality
\(P_pF=0\) gives \(C_p^2\le(E-G_p)B_p\): subtract
\(P_p|F|^2\) in \(\int |F|^2F\overline{G(p\theta)}\) and apply
Cauchy. The term \(j=0\) is just \(|A||B|\) and lies below
the target power. For \(p\asymp L^{3/2}\) on a comparable
common height/energy bench, a bound on the off-diagonal
\(\sum_p B_p/E\ll L^{1/2-\epsilon}\) would pay the top-bank
aggregate by Cauchy. This is an analytic target on true
pair-dilation couplings, not a proved estimate.
