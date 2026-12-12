# A local rational-quadratic detector for regular large-prime raw pitches

**PROVED for the stated raw-row family. The unrestricted moment remains OPEN.**
Let \(f\in\mathbb Z[X]\) have fixed degree three. Suppose \(X\subset[-M,M]\cap\mathbb Z\)
is covered by at most \(K\) raw arithmetic rows, each of length at most \(K\).
Fix \(\beta\ge2\). For every nonsingleton row of original pitch \(D_i\)
there is a prime \(p_i\ge K^{\beta-o(1)}\) dividing \(D_i\) with
\(D_i/p_i\le M^{o(1)}\). Assume the regular-offset condition of
[the tilted-moment estimate](https://github.com/Su-long-ai/math/blob/6875c49c/checkpoints/original-regular-offset-tilted-moment-strip.md),
namely \(\gcd(D_i,(3ar_i+b)f'(r_i))\le M^{o(1)}\) for \(f=aX^3+bX^2+cX+e\).
For arbitrary weights \(|w_x|\le1\) the complete moment satisfies
\[
             \int_{\mathbb T}\left|\sum_{x\in X}w_xe(\theta f(x))\right|^8
                         \ll M^{o(1)}K^{\max(10,\,11-2\beta/11)}.                       \tag{1}
\]
Here all subpower hypotheses can equivalently be imposed with sufficiently small fixed powers for each requested \(M^\epsilon\) upper loss. For \(\beta\ge3\), the higher-degree reconstruction at the end strengthens (1) to
\[
        T_8 \ll M^{o(1)} K^{10+(49-15\beta)_+/36}.                       \tag{1a}
\]
Thus at \(K\asymp\sqrt{|X|}\) this is \(n^{91/18+o(1)}\) at \(\beta=3\),
and reaches the fifth scale for \(\beta\ge49/15\), including different
large primes on every row. Unlike the independent
[common-pitch exceptional-amplitude method](https://github.com/Su-long-ai/math/blob/455e0557/checkpoints/original-short-slope-common-pitch-amplitude.md),
this estimate compares actual rational quadratic pieces of the
derivative certificate. It is not an inverse for arbitrary sparse sets. If \(3ac=b^2\), so the cubic is a translated pure cube up to scale and an additive constant, the last section reaches the fifth scale throughout \(\beta\ge3\):
\[
                       T_8 \ll M^{o(1)}K^{10}.                         \tag{1b}
\]

## A prime-congruence sampling lemma

Let \(p>K\) be prime, \(1\le T\ll K\), and
\(J(t)\in\mathbb F_p[t]\) a polynomial of degree exactly two.
For \(t\) in an interval of \(K\) integers, count the distinct \(t\) with
\[
         uJ(t)\equiv v\bmod p,\qquad 1\le u\le T,\quad |v|\le T.     \tag{2}
\]
If \(T^4\ll p\) with a sufficiently small absolute constant, their number is
\[
              \ll M^{o(1)}(1+K(T^4/p)^{1/3})\sqrt T.                 \tag{3}
\]
Choose one pair \((u,v)\) for each admitted \(t\). On each subinterval of width
\(W\asymp\min(K,(p/(100T^4))^{1/3})\), write \(t=t_0+j\). Any determinant
of four rows \((u,uj,uj^2,v)\) is zero modulo \(p\) and has absolute value
\(O(T^4W^3)<p\); it therefore vanishes in \(\mathbb Z\). If three distinct
indices occur, rational interpolation from them gives all ordinates \(v/u\)
as values of one rational quadratic \(P(j)=(Aj^2+Bj+C)/D_0\), with
\(\gcd(A,B,C,D_0)=1\), \(D_0>0\), and all four coefficients of
polynomial height. The common denominator divides a product of the three
\(u\)'s and their three index differences, so it is a \(p\)-unit.
Reduction mod \(p\) is exactly \(J(t_0+j)\), and hence \(A\ne0\).
Cases of one or two points are already harmless.

For completeness, a true rational quadratic with leading coefficient
nonzero has only \(M^{o(1)}(1+\sqrt T)\) integer arguments whose value has
both reduced numerator and denominator at most \(T\) in absolute value,
uniformly at polynomial coefficient height. For each
\(g=\gcd(Aj^2+Bj+C,D_0)\mid D_0\) one has
\(|Aj^2+Bj+C|\le Tg\). This bounds the real argument to at most two intervals
of total length \(O(\sqrt{Tg/|A|})\). Its further roots modulo \(g\)
lie in \(O(4^{\omega(g)})\) progressions of step at least \(\sqrt g\).
For a prime power dividing \(g\), primitivity leaves a linear unit
derivative if the leading coefficient is not a unit, or no roots if both
leading and linear coefficients vanish mod that prime. With a unit leading
coefficient, complete the square and use the valuations of a square root:
zero square has step at least the square root of the modulus, and after a
nonzero even valuation \(2s\) the square-root progressions have exponent at
least the modulus exponent minus \(s\). For \(p=2\) an odd linear coefficient
gives an odd derivative, and an even one allows completing the square
without dividing by two in the final congruence. There are at most four
unit-square roots in that case. CRT and divisor counting give the claim.
Applying this in every subinterval proves (3).

On the true \(f(x)=x^3\) interval example, the derivative ratio with \(r=1\)
has \(u=1,v=y^2\) for \(1\le y\le\sqrt T\). Thus the square-root factor
cannot be lowered for this certificate merely by invoking the absolute
height of \(v/u\). The same true interval has \(T_8\gg |X|^5\) by Cauchy;
this calibration does not assert that the interval is a large-prime family
attaining (1).

## Apply the detector on the same terminal stock

Keep the regular-offset terminal descent, one planar strip, and the
minimization over the four complementary slots in the cited proof,
with its \(M^\epsilon\) bookkeeping. Assign roots once, and use
singletons without their nominal pitch. When a terminal class
\(x=s+mt\) meets an actual row with \(p_i\), the descent rule and the
regularity give \(p_i\nmid m\). Thus its inherited step on the \(t\)-line
is a multiple of \(p_i\). On a same-sign shell of raw size \(N\), set
\(N_*=N/m\). If all inherited rows are singletons, \(n_*\le K\) and
the trivial eighth-moment estimate suffices. Otherwise their maximum
actual progression span \(H\) satisfies
\[
      H\ll \min(K,1+N_*/p_{\min}),\qquad H^3\ll M^{o(1)}N_*.
\]
For the second inequality, take the actual row attaining the maximum span
\(H\): its two extreme hits give \(N_*\gg p_{\min}(H-1)\). Hence
\(H^3/N_*\ll K^2/p_{\min}\le K^{o(1)}\), with no restriction on \(M\)
relative to \(K\). Thus *on every shell* the cited strip condition holds
with no chunk splitting and at most \(K\) test rows.

For a fixed requested height loss, first dispose of \(K\le M^{\epsilon/2}\)
using the trivial \(M^{o(1)}K^{12}\) bound (after earmarking the
necessary part of the loss). Otherwise \(M\le K^{O_\epsilon(1)}\),
and all cofactors and stipulated losses can be taken small powers
of \(K\). Partition rows according to their large prime, and write
\(G_p\) for the genuine subset in a group. A row cannot contain two
possible large primes in its pitch: its cofactor \(D_i/p_i\) is
smaller than \(p_{\min}\). Thus these groups are disjoint. Replace
each original row of the group by a common step-\(p\) row with the
same start, of length \(1+(K-1)D_i/p\le K M^{o(1)}\).
On an angle where any \(F_{G_p}\) has modulus at least \(|F_*|/4\),
use the complete [common-pitch moment](https://github.com/Su-long-ai/math/blob/6875c49c/checkpoints/original-common-pitch-raw-rows-square-root-eighth.md)
for that group and sum over groups. In each terminal state
\(\sum_p n_{*,p}^4\le n_*^4\), so (5) of the regular-offset proof
gives total \(\ll M^{o(1)}K^{10}\) on this case.

At all other angles, for test row \(i\) discard \(G_{p_i}\) from the
complement; this loses less than \(|F_*|/4\). Keep the existing derivative
deletion for that test row separately. All \(G_{p_i}\) roots have
\((3ay+b)f'(y)\) a \(p_i\)-unit by the original row's regularity, and
the cofactor \(D_i/p_i=M^{o(1)}\) is below the derivative-deletion threshold.
Thus the latter deletion is disjoint from \(G_{p_i}\) and its old terminal
amplitude proof applies unchanged. The complementary amplitude remaining
for test \(i\) is at least a fixed multiple of \(|F_*|\). The integrals
are still the real circle integrals on the actual roots; there is no
modular replacement for the final equality.

Where the planar strip has \(U\) collinear readings, every counted
actual complementary root \(y\) satisfies the earlier short-slope
congruence \(u f'(y)\equiv v f'(r_i)\pmod {p_i}\) with
\(T=\lceil O_f(H/U)\rceil\), \(0<u\le T\), \(|v|\le T\).
Each remaining complementary row has pitch not divisible by \(p_i\).
Along its actual raw index the ratio \(f'(y)/f'(r_i)\) is therefore
a genuine degree-two polynomial modulo \(p_i\). Apply (3) separately
on the at most \(K\) raw rows (filling holes is only an upper bound).
The resulting candidate root cap is
\[
 |\mathcal B_U|\ll M^{o(1)}
             (K\sqrt T+K^2 p_i^{-1/3} T^{11/6}).                       \tag{4}
\]
If the short window cannot be used, \(U\ll H p_i^{-1/4}\), and count
the three complementary slots trivially at cost \(n_*^3 U\).
Otherwise the same minimum-slot choice in the earlier proof counts
\[
 U\min(n_*,|\mathcal B_U|)^3
 \ll M^{o(1)}
 \left(K^3H^{3/2}
        +n_*^{27/11}K^{12/11}p_i^{-2/11}H\right).
\]
This follows by splitting off the \(K\sqrt T\) term and maximizing
\(U\min(n_*,K^2p_i^{-1/3}(H/U)^{11/6})^3\) at its crossover.
The small-\(U\) and noncollinear exceptions cost \(M^{o(1)} n_*^3\);
the crossed row diagonal is still absorbed at cost
\(M^{o(1)}H^2n_*^2\). A singleton test row can instead use the ordinary
fourth moment directly.

The same \(K^3\) Jensen inequality and at most \(K\) test rows now cost
\(K^4\), and the terminal multiplicity inequality controls the sums of
the displayed powers of \(n_*\), bounded by the corresponding powers
of \(K^2\) up to \(M^{o(1)}\). With \(H\le K\) the decisive term is
\[
      K^4 K^{54/11} K^{12/11} K^{-2\beta/11}K=K^{11-2\beta/11}.
\]
The diagonal and all smaller terms cost at most \(M^{o(1)}K^{10}\).
The earlier divisor, terminal threshold, and dyadic-shell losses can
be taken arbitrarily small height powers. This proves (1).

A limited relaxation of regularity is also immediate. One may let
\(M^{o(1)}\) of the large-prime groups contain singular rows and
delete those particular rows before applying the argument. Each such
group still has the same common-step cover, and its eighth moment is
at most \(M^{o(1)}K^{10}\), so subpower many exceptional groups can be
assembled with (1) by Minkowski. This is not a bound when a positive
power of distinct large primes supports singular rows.

There is also a purely local composite-modulus version of the sampling
step. If \(D\) replaces \(p_i\) and the complementary pitch is \(D_j\),
use \(Q=\min(D/\gcd(D,f'(r_i)),D/\gcd(D,3aD_j^2))\). The four-row determinant,
multiplied by \(f'(r_i)\), is \(0\bmod D\). With \(W^3\ll Q/T^4\) it
vanishes over the integers. If the resulting true ordinate \(v/u\)
were merely affine, replace \(v\) in the three-row determinant
\((u,uj,v)\) by \(u f'(y)\): this would make \(Q\) divide a nonzero
\(u_1u_2u_3\) times the three-index Vandermonde of absolute value less
than \(Q\), impossible. This variant supplies the local count wherever
that effective modulus is large; it does not itself pay rows with small
effective modulus.



## Recover short genuine rational pieces with a higher-degree determinant

Fix a window of true index width \(W\); shift its index to
\(t\in[0,W]\). Suppose \(t\) has a witness \(0<u\le T\), \(|v|\le T\),
\(v\equiv uJ(t)\pmod p\), with \(p>W,T\), and \(J\) of degree two.
Choose an integer lift of \(J\). For fixed positive integer \(d\),
use the columns
\[
                    t^a u^{d-i}v^i,\qquad
                         0\le i\le d,\quad 0\le a\le 3d-2i .
\]
Writing \(N_d\) for their number, any \(N_d\)-row square determinant
is divisible by \(p^{S_i}\), where \(S_i=\sum_{i,a}i\). Indeed making
the triangular column operation \(v\mapsto v-uJ(t)\) preserves
the determinant over the integers and gives a column factor
\(p^i\) on every genuine row. Before the operation its absolute
value is \(O_d(T^{dN_d}W^{S_a})\), \(S_a=\sum_{i,a}a\).
As \(d\) tends to infinity,
\[
 \frac{N_d}{d^2}\longrightarrow2,\qquad
 \frac{S_i}{d^3}\longrightarrow\frac56,\qquad
 \frac{S_a}{d^3}\longrightarrow\frac{13}6.
\]
Hence for any small fixed \(\sigma>0\), if
\[
                   p\ge C_\sigma T^{12/5+\sigma} W^{13/5+\sigma},       \tag{8}
\]
the determinants all vanish with a sufficiently large fixed \(d\).
Dividing rows by \(u^d\) shows that all hits lie on \(P(t,v/u)=0\)
for one nonzero integral polynomial \(P\) of bounded degree and
polynomial height. The height follows by taking a dependence on
a maximal minor of the original integer evaluation matrix. Factor
\(P\) into primitive integral factors; their heights are polynomial
as well, for example by an injective monomial substitution to one
variable and the bounded-degree factor-height estimate there.

For each factor irreducible over \(\mathbb Q[t,Y]\) with degree in
\(Y\) at least two, all hits except at most boundedly many leading
coefficient zeros give reducible specializations over \(\mathbb Q\).
The planar case of
[Cluckers–Dèbes–Hendel–Nguyen–Vermeulen, Theorem 1.10](https://doi.org/10.1017/fms.2025.10096)
bounds their total by \(O_d(\sqrt W(1+\log M)^{10})\).
A factor independent of \(Y\) gives only boundedly many hits.
This step uses an effective integer-parameter Hilbert irreducibility
bound, not a choice of an unverified small splitting prime.

A factor linear in \(Y\) gives a genuine rational function
\(Y=A(t)/B(t)\) with coprime integer polynomials, normalized to be
jointly primitive. Discard the boundedly many zeros of \(B(t)\).
If the number of its hits is more than a degree-dependent constant,
then \(A-BJ\) is identically zero modulo \(p\): every such index
is a root of this bounded-degree polynomial modulo \(p\), including
the case \(p\mid A(t),B(t)\). Its degree is bounded independently
of \(W\), and \(p>W\) ensures distinct residues. This forces
\(k=\max(\deg A,\deg B)\ge2\), because \(B\) is not identically
zero modulo \(p\) (otherwise \(A\) vanishes modulo \(p\) as well,
contrary to joint primitivity).

At a hit, let \(g=\gcd(A(t),B(t))>0\). It divides a fixed nonzero
integer resultant, so there are \(M^{o(1)}\) options. For a prime
power \(q^e\mid g\), one of the two polynomials has a coefficient
that is a \(q\)-adic unit. Its roots occupy at most \(k\) distinct
classes modulo \(q^{\lceil e/k\rceil}\): otherwise interpolate at
\(k+1\) points from distinct classes; every Vandermonde denominator
has \(q\)-valuation at most \(k(\lceil e/k\rceil-1)<e\), which
would make every coefficient divisible by \(q\). CRT therefore
covers the root set for each \(g\) by \(M^{o(1)}\) progressions of
step at least \(g^{1/k}\). The real inequalities
\(|A(t)|,|B(t)|\le Tg\) put \(t\) in \(O_k(1)\) intervals of total
length \(O_k((Tg)^{1/k})\), using whichever polynomial has degree
\(k\). This last estimate follows also by factoring over
\(\mathbb C\): at least one distance to a root is
\(O_k((Tg)^{1/k})\) since the leading coefficient is a nonzero
integer. Thus the whole function has \(M^{o(1)}(1+T^{1/k})\) hits.

In particular the factors other than true rational functions with
\(k=2\) give at most \(M^{o(1)}(1+\sqrt W+T^{1/3})\) hits in the
window. Suppose a \(k=2\) factor has at least \(r_0\) hits where
\(r_0/W\ge K^{-\eta}\) up to constants. Some \((g,\text{CRT class})\)
contains at least \(r_0/M^{o(1)}\) of them. This gives
\(g\ll M^{o(1)}(W/r_0)^2\) from the progression step bound. Three
such sites separated by \(\gg r_0/M^{o(1)}\) and with
\(|A(t)|,|B(t)|\le Tg\) then bound each coefficient about the local
origin by \(M^{o(1)}T(W/r_0)^4\). In the application below this
is smaller than \(p\) by a power. Since \(A-BJ=0\bmod p\),
the denominator \(B\) is then a true constant: any nonconstant
term would force degree at least three in the product modulo \(p\).
The genuine numerator retains degree two. No rational function with a
nonconstant denominator is silently promoted to a polynomial.

## Keep dense short patches on the same true rational leading form

The loss in (3) treats all small windows independently; that is unnecessary
in the range needed for (1a). Work in a terminal class of size \(n_*=K^a\)
up to bounded dyadic factors and use a fibre threshold \(U=K^\kappa\).
We may take \(3/2<a\le2\) and \(0\le\kappa\le1+o(1)\). Classes with
\(a\le3/2\) cost at most \(M^{o(1)}K^6\) in the proper-word sum before
the \(K^4\) factor: \(U\le O(K)\) and their \(n_*^3\) sum is at most
\(M^{o(1)}K^3\sum n_*\).

Use \(T\ll K^{1-\kappa}\) and \(W\asymp K^w\), where
\[
                    w=\min(1,(5\beta-12+12\kappa)/13-\tau)
\]
with a small fixed \(\tau>0\). This makes (8) valid for a smaller
fixed \(\sigma\), and will only be used when \(w>0\) by a fixed margin.
Let \(\eta=(\kappa+2-a)/3+\delta\) with a small fixed \(\delta>0\),
and write \(r_0\asymp W K^{-\eta}\). The occupied index span \(H_i\)
of the actual test row satisfies \(D H_i\ll_f N_*\) after increasing
the constants for the endpoints. Use this \(H_i\) in the *real*
inequality of (13) in the tilted proof. Since \(|f'(y)|,|f'(r_i)|\asymp_f N^2\),
it gives the extra information
\[
                   |v/u|\ll_f 1+H_i/(Uu)\ll_f T/u .                     \tag{11}
\]
The last inequality uses \(1\le u\le T\) and takes the integer \(T\)
as the certificate bound. This is not a consequence of the congruence.

For each hit in the complementary raw row choose one witness, and
work in one dyadic bin \(u\asymp J\le T\). Partition its raw index range
into intervals of width \(W\). In each window retain the \(k=2\)
rational functions from the preceding section having at least
\(r_0\) hits. All remaining hits are charged \(O_d(r_0)\) per window
when \(r_0\ge M^{o(1)}(\sqrt W+T^{1/3})\) by a power.
There are only \(O_d(1)\) factors per window.
For the retained functions \(M^{o(1)}TK^{4\eta}<p_i\):
without tiny slacks its exponent is at most
\(1-\kappa+4(\kappa+2-a)/3\le2\) for \(a>3/2\), \(\kappa\le1+o(1)\).
They are therefore true primitive rational quadratics
\(P(t)=(At^2+Bt+C)/D_0\) with \(p_i\nmid D_0\),
\(A\ne0\), and \(P\bmod p_i=J\).

The reduced denominator of each hit is at most \(O(J)\) now, not just \(T\).
The CRT count on congruences \(g\mid (At^2+Bt+C)\), \(g\mid D_0\),
\(g\gg D_0/J\), gives at most \(M^{o(1)}(1+W\sqrt{J/D_0})\) hits.
Consequently \(D_0\ll M^{o(1)}J(W/r_0)^2\). On the real side, (11)
bounds the ordinates by \(O_f(T/J)\). Three hit indices separated by
\(\gg r_0\) yield
\[
              |A/D_0|\ll T/(Jr_0^2),\qquad
              |B/D_0|\ll TK/(Jr_0^2)
\]
in the original row index \(0\le t<K\).
Thus two dense patches in this same raw row and \(u\)-bin have
**exactly the same** leading and linear parts whenever
\[
                  p_i\gg M^{o(1)}T^2 K W^{-2}(W/r_0)^6.               \tag{12}
\]
The cross products are bounded by \(M^{o(1)}JT K W^{-2}(W/r_0)^6\)
using the true denominator bound, and are divisible by \(p_i\).
Here \(J\le T\). No denominator has been cancelled modulo \(p_i\)
unless it is a unit.

For a dyadic bin of the real denominators \(D_0\asymp D_1\), write
the now common leading part \(Q(t)=A_0t^2+B_0t\), and let only the
constant differ. Distinct constants are separated by
\(\gg p_i/D_1^2\), since their residues modulo \(p_i\) agree.
Two separated true hit indices in any dense patch give
\(|Q'(\text{midpoint})|\ll T/(Jr_0)\). The oscillation of \(Q\)
on the whole row is therefore
\(O(TK/(Jr_0)+|A_0|K^2)\); all constants lie in an interval of this
length up to \(O(T/J)\), already absorbed. The real+CRT argument
in §1 bounds the hits for each one of these true polynomials by
\(M^{o(1)}(1+\sqrt{T/(|A_0|D_1)})\). In particular
\(|A_0|D_1 r_0^2\ll M^{o(1)}T\) for a dense patch and
\(|A_0|D_1\gg1\). Multiply the number of possible constants by this
cap to get an aggregate at most
\[
      M^{o(1)}\left[\sqrt T+
         \frac{D_1^2 T^{3/2}K}{Jp_i r_0}+
         \frac{D_1 TK^2}{p_i r_0}\right].                              \tag{13}
\]
This pays the true constant shifts rather than assuming a modular
lift is unique.

It suffices to treat \(3\le\beta\le49/15\), with larger
\(\beta\) using the worse value \(49/15\).
Choose \(\kappa>\kappa_0(a)\) with small fixed slack, where
\[
  \kappa_0(a)=\max\left(
       0,\frac{88-26a-15\beta}{10},\frac{75-13a-15\beta}{36},
       \frac{115-26a-23\beta}{24},\frac{193-52a-36\beta}{37},
       \frac{257-52a-54\beta}{62}\right).                               \tag{14}
\]
These five thresholds are respectively the sufficient inequalities
\(w>2\eta\) and \(w>\eta+(1-\kappa)/3\) for the discarded algebraic
factors, \(\beta>7-2a-2w\) for (12), and
\[
               \beta+w>6.5-2a-\kappa/2,\qquad
               \beta+w>(17-4a-2\kappa)/3
\]
for the last two terms of (13) on substituting
\(D_1\ll M^{o(1)}J K^{2\eta}\) and \(J\le T\).
These are computed before allocating the arbitrarily small
fixed slacks \(\delta,\tau,\sigma\). With \(w=1\)
all are automatic if \(a\) is separated from \(3/2\) by a small
fixed margin; the strip \(a\le3/2+\epsilon'\) can be counted
trivially at extra cost \(K^{2\epsilon'}\) in the final bound.
The first term \(\sqrt T\) of (13) has exponent margin
\((2a-1+\kappa)/6>0\) from the target exponent \(1-\eta\).
Together the dense contributions and all discarded hits total
\(O(M^{o(1)}K^{1-\eta})\) per external raw row after summing the
dyadic bins. Thus \(U\min(n_*,|\mathcal B_U|)^3\ll M^{o(1)}K^4 n_*\)
in this large-\(U\) regime.

For the remaining \(U\), count \(U n_*^3\) directly.
At a dyadic size \(K^a\) there are
\(O(M^{o(1)}K^{2-a})\) terminal classes, giving exponent at most
\(2+2a+\kappa_0(a)\) before the \(K^4\) factor, plus the
arbitrarily small slack. The first nonconstant linear piece in
(14) decreases after adding \(2+2a\), and at \(a=3/2\) is at most
\(5.4\) for \(\beta\ge3\). All other pieces increase and may be
bounded at \(a=2\). Their maximum there is
\(6+(49-15\beta)_+/36\). The dense-case sums use
\(\sum n_*\le M^{o(1)}K^2\).
This proves (1a) in all the stated large-prime regimes.


## Pure-score discriminants and the critical prime pitch

Suppose \(3ac=b^2\). For all \(p=p_i\) in the argument, the genuine
derivative ratio on any external row is then
\(J(t)=((3ay(t)+b)/(3ar_i+b))^2\) modulo \(p\), the square of a
nonconstant affine polynomial. Both the leading coefficient of its
square root and its denominator are \(p\)-units.

It suffices to work with \(\beta=3\).
Set \(a_* =114/59\), where \(a\) in the following inequalities
denotes the terminal exponent, not the cubic coefficient.
The preceding general proof already costs at most \(K^6\)
before the \(K^4\) factor for \(a\le a_*\): evaluate its increasing
linear pieces at \(a_*\), the decreasing one at \(3/2\), and
absorb the arbitrarily small slacks. For larger \(a\), count
\(U\le K^{4-2a+\epsilon'}\) directly with an arbitrarily small
fixed \(\epsilon'>0\); and if
\(\kappa=\log_K U\ge (30-13a)/36+\epsilon'\), use the preceding
general proof. For the only remaining ranges,
\[
    a_*\le a\le2,\qquad 4-2a<\kappa\le(30-13a)/36+O(\epsilon'),
    \qquad w=(3+12\kappa)/13-\tau,\quad
    \eta=(\kappa+2-a)/3+\delta .
\]
In particular \(w\) is not capped at one. The previously used
conditions for the Hilbert-irreducibility error, the leading
coefficient comparison, and (13) have uniform positive margins
throughout this range. Use the higher-degree determinant as
before. Its rational curves of \(k\ge5\) now give at most
\(M^{o(1)}T^{1/5}\) points, which are absorbed in
\(r_0=WK^{-\eta}\), since
\[
               w>\eta+(1-\kappa)/5 .
\]
Without tiny slacks this inequality is
\(\kappa>(349-65a-75\beta)/154\), whose right side is
negative here even at \(\beta=3,a=a_*\).

It remains to discard dense rational functions \(A/B\) with
\(k=3,4\). The divisor/CRT argument in the higher-degree section
gives some true divisor \(g\ll M^{o(1)}K^{k\eta}\) whose class
claims at least \(r_0/M^{o(1)}\) distinct indices. The numerator
and denominator bounds at these well-separated interpolation
sites imply, in the window's origin, the real coefficient bounds
\[
 |[t^i]A|\ll M^{o(1)}T W^{-i} K^{(k+\deg A)\eta},\qquad
 |[t^i]B|\ll M^{o(1)}T W^{-i} K^{(k+\deg B)\eta}.                      \tag{15}
\]
All coefficients have absolute value below \(p\); hence their
degrees are preserved modulo \(p\). As \(A=BJ\bmod p\) we have
\(\deg A=k\) and \(\deg B=k-2\).

For \(k=4\), the degree-two common factor of \(A,B\) modulo \(p\)
means their integer Sylvester matrix has rank deficiency two
modulo \(p\). Consequently \(p^2\) divides the integer
\(\operatorname{Res}(A,B)\). This is the full integer valuation
from two independent deficient columns, not just divisibility
by \(p\). However the resultant has degree two in the coefficients
of \(A\), four in those of \(B\), and weighted index eight under
rescaling \(t\). By (15),
\[
            |\operatorname{Res}(A,B)|
                 \ll M^{o(1)} T^6 K^{40\eta} W^{-8}<p^2.
\]
After subtracting six, the exponent at \(\beta=3\) before
slacks is
\(-2\kappa/39+(40/3)(2-a)-24/13<0\), with a uniform margin
for \(a\ge a_*\). The resultant is nonzero over \(\mathbb Q\),
a contradiction.

For \(k=3\), the square in \(J\) implies \(p\mid\operatorname{Disc}(A)\).
The cubic discriminant is homogeneous of coefficient degree four
and index weight six, so by (15)
\[
              |\operatorname{Disc}(A)|
                     \ll M^{o(1)}T^4 K^{24\eta} W^{-6}<p .
\]
For the unslacked powers the last inequality is
\(20\kappa>203-104a\). It follows from
\(\kappa\ge4-2a\), since \(64a-123>0\) for \(a\ge114/59\).
Thus \(A\) has a true repeated factor and has the form
\(A=c L_1^2 L_2\) with integral linear \(L_1,L_2\) and a
nonzero integer \(c\); this includes a true triple factor.
Their leading coefficients and \(c\) are \(p\)-units because
the leading coefficient of \(A\) is a \(p\)-unit.
Reducing modulo \(p\), \(L_1\) must account for the double factor
of \(J\), with no ambiguity when \(B\) shares that root.
It follows that \(L_2\) is proportional to \(B\) modulo \(p\).
Over the integers, the factor-height bound for \(A(Wt)\)
gives
\(|[t^i]L_2|\ll M^{o(1)}TW^{-i}K^{6\eta}\).
Use (15) for \(B\) to see that the \(2\times2\) cross-product
determinant of \(L_2,B\) has size at most
\(M^{o(1)}T^2W^{-1}K^{10\eta}<p\). Since it is divisible by
\(p\), it vanishes, contradicting coprimality of \(A,B\)
over \(\mathbb Q\).

Only the actual rational quadratic patches remain. Apply
the already proved leading-part and constant-price estimate
to them, then the same original stock minimum-slot bound.
Combining with the small-\(U\) and smaller-terminal-class
bounds proves (1b) with an arbitrarily small height loss.
No assumption on the raw additive energy has been used.
The cubic discrimination step needs \(3ac=b^2\); for a
general cubic the degree-three rational functions remain the
barrier to this exact fifth exponent by this argument.
