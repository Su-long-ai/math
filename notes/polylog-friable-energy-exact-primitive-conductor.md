# Absorbing characters with a missing conductor factor

2026-12-15 UTC · **Proved signed reduction at the true extremal height.
The near-primitive small-character fourth moment remains open.**

Start with the raw unweighted smooth stock \(G\) at the [extremal height
\(H\)](polylog-friable-energy-primitive-envelope.md#2-main-new-reduction-proved-not-the-target)
for a fixed \(\beta\in(2/3,3/4)\). In an alleged fixed-power excess
this height is macroscopic, so \(y\asymp(\log H)^{3/2}\).
Use \(H\) as the physical \(X\)-scale in the notation below and let
\(Q=\lfloor H^{11/18}\rfloor\). If \(E=I_4(G)\), the genuine \(d\)-multiple
substock, with or without any further filtering, satisfies
\(E_d\le d^{-\beta}E\) after dividing all its roots by \(d\).
Its mass \(W_d\ll H^{1/3+o(1)}d^{-1/3}\).
This is an application of the extremal height to the **raw** stock;
an arbitrary representation majorant is not asserted to satisfy the
same bound simply from pointwise coefficient size.

The [large-mode reduction](polylog-friable-energy-small-character-residual.md)
already pays light gcd lanes and relatively strong multiplicative
coefficients. We can now demand, **also for arbitrary small
coefficients**, that every surviving character in the lane
\(d=\gcd(n,q)\), \(m=q/d\), has true conductor \(h\) with
\[
      m/h<V
\]
for a sufficiently large **fixed** integer \(V\). This requires no new
exceptional set of moduli beyond the earlier arc/alias reductions.
It absorbs a small multiple of the same unknown \(E\); it does not
estimate the remaining signed bulk.

## 1. Projection resums exactly by CRT

For a fixed \(q=dm\) let
\(F_{d,m}(a;j)=\sum_{(u,m)=1} w_{du}\,e(au/j)\)
for \(j\mid m\). In particular the restriction to units is always
the **original one modulo \(m\)**, even when reading modulo \(j\).
Let \(\Pi_j\) be the orthogonal projection on functions of \(U_m\)
onto characters induced from \(U_j\), applied to \(F_{d,m}(\cdot;m)\).
For \(v=m/j\) the Gauss formula gives zero unless \(v\) is squarefree
and coprime to \(j\); in the other case CRT gives exactly
\[
 \Pi_j F_{d,m}(a;m)
   =\frac{\mu(v)}{\varphi(v)}F_{d,m}(a v^{-1};j).
\]
Indeed write the additive unit Gauss sum as the product on \(U_j\)
and \(U_v\), use \(\mu(v)\) for the latter, and sum *all* characters
on \(U_j\). The induced \(\chi(v)^{-1}\) enters the argument
\(a v^{-1}\). The projector for exact conductor \(h\) is
\(\sum_{j\mid h}\mu(h/j)\Pi_j\). Thus pooling all \(h\) with
\(m/h\ge V\) gives a linear combination of \(\Pi_{m/v}\) with
\(v\ge V\), whose coefficient at \(v\) has magnitude at most
\(\tau(v)\). In particular the operation is signed and on the
same residue function, not a bound by a positive character count.

## 2. Integrated absorption with no new bad moduli

Take \(0<s<\min(\beta/3,1/9)\) and
\(D_s(q)=\sum_{b\mid q}b^{-s}\). Split the previous linear
combination by \(v\) and then by \(d\mid q\).
Writing \(Z_{d,v}\) for the term of that combination, use
\[
 |\sum_{d\mid q}Z_{d,v}|^4
       \le D_s(q)^3 \sum_{d\mid q}d^{3s}|Z_{d,v}|^4.
\]
Average over \(q\asymp Q\), \(a\in U_q\), normalized by \(Q^{-2}\).
For \(q=dvj\), the lift \(U_q\to U_j\) has equal fibres of size at
most \(q/j\), and the shift by \(v^{-1}\) permutes \(U_j\).
The complete additive moment modulo \(j\) of the original unit-filtered
lane is the true equality count plus a nonzero integer alias count.
For fixed \(d,v\), as \(j\) varies in \(q\asymp Q\), the sum of
the latter is at most \(H^{o(1)}W_d^4\): each nonzero actual
integer \(\Delta=u_1+u_2-u_3-u_4\) is counted at most its divisor
number. The unit condition is discarded **only in this positive
upper bound**. This is not subtracting a Jensen alias.

For the literal zero shifts,
\(D_s(dvj)\le D_s(d)D_s(v)D_s(j)\) and
\(\sum_{j\le T}D_s(j)^3\ll_s T\). For the last fact expand the
three divisor sums: the mean is bounded by the Euler product
of the local sums \(\sum_{i_1,i_2,i_3\ge0}
p^{-s(i_1+i_2+i_3)-\max i_a}\), with local factor
\(1+O_s(p^{-1-s})\). Using \(E_d\le d^{-\beta}E\), the fourth root
of the literal contribution for fixed \(v\) is at most
\[
 E^{1/4}\,
 \frac{\tau(v)D_s(v)^{3/4}}{\varphi(v)v^{1/4}}\,
 O_s\!\left((\sum_{d\ge1}d^{3s-\beta-1}D_s(d)^3)^{1/4}\right).
\]
The \(d\)-sum converges and the \(v\)-factor is \(v^{-5/4+o(1)}\).
Minkowski over \(v\ge V\) therefore makes its coefficient of
\(E^{1/4}\) as small as desired by fixing \(V=V(\beta,s)\).

For the nonzero shifts use \(D_s(q)\le H^{o(1)}\).
For fixed \(v\), the fourth root of their combined contribution
is at most
\[
 H^{1/3+o(1)}Q^{-1/4}\frac{\tau(v)}{\varphi(v)}
      (\sum_{d\ge1}d^{3s-4/3})^{1/4}.
\]
The \(d\)-sum converges and the \(v\)-sum up to \(Q\) is
\(H^{o(1)}\). The alias term in the fourth moment is consequently
\(H^{4/3+o(1)}/Q\), already below target. No new density-one
divisor event, \(q/\varphi(q)\) cutoff or independence of CRT
numerators is needed. Both arguments also apply when the rational
moment is restricted to any subfamily of the ordinary denominators.

Finally keep only \(\chi\) with \(m/\operatorname{cond}(\chi)<V\),
then apply the same normalized strong-mode HY bound to that smaller
set. Positivity for the actual real arc integrals and the fourth-norm
triangle for the signed projections give the desired absorption. Every
macroscopic prime-power component that survives in \(m\) is thus present
at its full power in the remaining true conductor. In the prime case
this removes only the principal character, as it should.


## 3. A subpower Dirichlet base removes **every** imprimitive character

For the same raw extremal stock one can instead choose a different
ordinary rational cover with an exact primitive residual, still at the
same exponents. One can use fixed sufficiently large \(P_0,S\); to force a growing
ramified alphabet take instead
\(P_0=\log H/(\log\log H)^4\) and \(S=\lfloor\log\log H\rfloor\).
Put
\[
 R=\prod_{p\le P_0}p^{k},\qquad k=\lfloor(\log\log H)^2\rfloor,
 \qquad M=\lfloor H^{11/18}\rfloor .
\]
Then \(R=H^{o(1)}\), since \(\log R\ll kP_0\). Remove roots with
\(v_p(n)\ge k-S-2\) for some \(p\le P_0\): their total fourth norm
is \(o(E^{1/4})\) by the true extremal dilation bound, summing
\(\sum_{p\le P_0}p^{-\beta(k-S-2)/4}\) even over all integers
at least two. Denote the remaining stock by \(G'\).
Apply Dirichlet to **\(R\theta\)**. The centers are \(b/(Rm)\) for
\(m\le M\), \(b\bmod Rm\), \((b,m)=1\), with actual real radii
\(1/(R m M)\). Do not assume \((b,R)=1\).
With the same real offset for each center, the numerator sum on an
actual difference \(h\) is exactly
\[
    R\,\mathbf1_{R\mid h}\,c_m(h/R).
\]
This follows by writing \(b=b_0+m t\) and doing the complete
length-\(R\) sum. Thus the ordinary absolute Ramanujan bound pays the
entire off-zero stock at \(H^{4/3+o(1)}/M\); the \(R\) in the numerator
sum cancels the one in the real arc radius. For \(m\le cM\) the
diagonal is at most \(2cE\).

Exclude centers where \(p^S\mid b\) for any \(p\le P_0\). Such a
\(p\) is necessarily coprime to \(m\); for each excluded family
replace \(R\) in the exact numerator sum by \(R/p^S\), keeping the
original arc radii. The absorbed diagonal costs at most
\(2E\sum_{p\le P_0}p^{-S}\); the off-zero term is still paid.
Also remove \(m\) with \(p^2\mid m\) for some \(p>P_0\), at cost at
most \(2E\sum_{p>P_0}p^{-2}\) plus the paid term.
The total diagonal coefficient can be made as small as desired by
choosing fixed \(P_0,S\) large and \(c\) small, in that order.
For the growing choice the two large-parameter losses are \(o(E)\).
For \(m>cM\), directly replacing \(G'(\theta)\) by \(G'(b/(Rm))\)
on the same arcs introduces pointwise error at most
\(H^{4/3-2(11/18)+o(1)}\). The weighted sum of all arc lengths is
\(O(1)\), so this substitution is admissible even where arcs overlap.

Reduce each remaining center by \(g=(b,R)\), one of \(H^{o(1)}\) choices. In the gcd lane of that reduced modulus, every \(p\le P_0\)
still has exponent at least two; on that component all nonzero
Gauss terms are already primitive. Every other prime in the
modulus occurs to the first power. Hence a nonzero imprimitive term
can only miss a squarefree factor \(v>1\) of \(m\), supported on
primes \(>P_0\) and coprime to \(Rm/v\). For fixed \(v\), CRT and
Möbius inversion (now projecting to the complement of the **full
primitive** group) give
\[
 -\frac1{\varphi(v)}
     \sum_{\substack{n\ {\rm in}\ G'\\(n,v)=1}}
       e\big(n b\,\bar v/(R m/v)\big).
\]
Indeed the coefficient of each induced-\(j\) projector in the
imprimitive complement is \(-\mu(v)\); its Gauss factor in
Section 1 is \(\mu(v)/\varphi(v)\). Summing the genuine gcd lanes
recombines all \(n\) coprime to \(v\), since being able to omit \(v\)
forces exactly that coprimality. This formula is independent of
\(g\), so there is no need to sum over reductions separately when
estimating it.

To bound its fourth norm use the original arc weights
\(2/(R m M)\). Write \(m=v m'\). For each numerator modulo \(Rm'\)
coprime to \(m'\) there are exactly \(\varphi(v)\) eligible lifts
modulo \(Rm\); multiplication by \(\bar v\) permutes the base
numerators. Upper bound by summing all these lifts, including any
previously excluded ones. The **same** numerator identity now at
\(m'\) gives the fixed-\(v\) fourth norm at most
\[
 \frac{2E}{v^2\varphi(v)^3}
 +O\!\left(\frac{H^{4/3+o(1)}}{M\,v\varphi(v)^3}\right).
\]
The first bound uses \(m'\le M/v\); the second uses
\(\sum_{m'\le M/v}|c_{m'}(h/R)|/m'\le H^{o(1)}\) for each nonzero
actual shift divisible by \(R\). Summing fourth roots over \(v\)
is justified: for the true term the coefficient is at most
\(2^{1/4}(\prod_{p>P_0}(1+p^{-1/2}(p-1)^{-3/4})-1)\), tending to
zero as \(P_0\to\infty\), and for the alias term the corresponding
prime factors are \(O(1/p)\), with sum of products only \(H^{o(1)}\).
Consequently the entire imprimitive projection is absorbed, leaving
only exact primitive characters in every remaining gcd lane.

The gcd/strong-mode estimates of the [ordinary cut](polylog-friable-energy-small-character-residual.md)
retain their exponents in this cover. Explicitly, remove \(m\) whose
\(y\)-smooth part exceeds \(H^{\zeta/2}\) by the same short divisor
charge, and any genuine \(d\) is then at most \(H^\zeta\).
For a fixed reduction \(g\) and \(d\), write
\(d_0=(d,R/g)\), \(d'=d/d_0\), \(R'=(R/g)/d_0\).
The permitted \(m\) have \(m=d' j\), and the lane modulus is \(R'j\).
The true nonzero congruence aliases averaged over \(j\asymp M/d'\)
are again bounded by the **literal integer divisor number**. The
normalized loss relative to averaging arbitrary moduli is at most
\(R'=H^{o(1)}\); bad-\(m\) counts sum since
\(\sum_{d\le H^\zeta}1/d'\le R\sum_{d\le H^\zeta}1/d=H^{o(1)}\),
and the \(H^{o(1)}\) choices for \(g\) are absorbed.
Thus all earlier heavy-mode and light-lane estimates still apply
on the exactly primitive subset. The real residual remains the
fourth moment of the primitive characters with normalized
multiplicative coefficient below \(H^{-0.079}\), not a set of
independent CRT samples.


## 4. A conditional short-product identity on the ramified part

For the growing choice, all retained lanes can also be required
to retain a \(1-o(1)\) fraction of \(\log R\) in these ramified primes.
For example, trim roots with \((n,R)\ge R^{(\log H)^{-1/25}}\).
The weighted multiplier sum for this trim is bounded by
\(R^{-\beta(\log H)^{-1/25}/8}\zeta(\beta/8,P_0)=o(1)\)
using the previous Rankin bound and \(\log R\asymp
(\log H)/(\log\log H)^2\).
A retained numerator has \(\log g\le S\sum_{p\le P_0}\log p
=o(\log R)\). Thus the retained small-prime part \(R_d\) of
the reduced lane satisfies
\(\log(R_d/\operatorname{rad}R_d)\ge(1-o(1))\log R\).

For any genuine units \(U,V\),
\[
 \mathbb E_{\chi\bmod R_d\ {\rm primitive}}\chi(U/V)=0
 \quad\text{unless}\quad R_d/\operatorname{rad}R_d\mid U-V .
\]
Locally subtract the characters modulo \(p^{j-1}\) from all
characters modulo \(p^j\), then use the CRT. Consequently, fixing
**any** character on the coprime outside factor, the \(2h\)-th
moment of a unit top-prime polynomial
\(\sum_{p\le y,\ p\ {\rm unit}} z_p\chi_{\rm outside}(p)\chi(p)\)
for \(y^h<R_d/\operatorname{rad}R_d\) is its exact integer
multiplicative-diagonal moment, at most
\(h!(\sum |z_p|^2)^h\). All contributing short forms are literal
prime products; their coincident products cancel the outside
character, so no independence assumption is used. The usable
\(h\) is still sublinear relative to the full profile length
\(\asymp\log H/\log y\). In particular this identity does not
control the cofactor-dependent Jacobi argument of the signed
fourth moment.


The fully primitive requirement by itself has a non-smooth obstruction.
Place the carry-free base-29 example from the ordinary spectral note
in \(1+\operatorname{rad}(R)\cdot\mathbb Z\), optionally dilating by
two to fix \(v_2=1\), so all other forced primes are units. Because
\(\operatorname{rad}(R)=H^{o(1)}\), its progression cap and energy
exponents are unchanged (use \(H\) for its new physical height).
On the subfamily \(m\) a rough prime, the only possible missing
unramified factor is that single prime, whose projection is pointwise
at most \(N/(m-1)\). The lane of multiples of that prime is light
by the literal progression cap. The true diagonal on this subfamily
has weight \(\gg (\varphi(R)/R)/\log M=H^{-o(1)}\), whereas its
off-zero discrepancy is at most \(H^{4/3+o(1)}/M\), using
\(|c_R|\le R\) and the exact prime divisor charge over \(m\).
The same strong-mode estimate pays the stronger characters on
density-one primes (the extra factor \(R\) is subpower). Therefore
even the fully primitive **small** modes preserve the super-target
fourth moment on this nonsmooth proxy. This does not model positive
full-height prime factorization of the actual roots.

## Finite replay

[Branch GitHub Actions replay](https://github.com/Su-long-ai/math/actions/runs/49527989793/job/152484487934) passed 49,941 ramified numerator identities (including admissible numerator divisibility subfamilies) and 7,800 signed conductor projections on three genuine dyadic heights. Integer counts are exact; roots-of-unity comparisons use long-double arithmetic. This checks the finite identities, not the remaining asymptotic estimate.
