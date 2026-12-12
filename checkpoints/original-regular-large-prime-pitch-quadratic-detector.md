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
Here all subpower hypotheses can equivalently be imposed with sufficiently small fixed powers for each requested \(M^\epsilon\) upper loss. For \(\beta\ge3\), the dense-block reconstruction at the end strengthens (1) to
\[
                 T_8 \ll M^{o(1)} K^{10+(4-\beta)_+/3}.       \tag{1a}
\]
Thus at \(K\asymp\sqrt{|X|}\) the fifth scale follows already for \(\beta\ge4\), including different large primes on every row. At \(\beta=3\) the bound is \(K^{31/3}\), or \(n^{31/6}\) for \(K\asymp\sqrt n\). Unlike the independent [common-pitch exceptional-amplitude method](https://github.com/Su-long-ai/math/blob/455e0557/checkpoints/original-short-slope-common-pitch-amplitude.md), this estimate compares actual rational quadratic pieces of the derivative certificate. It is not an inverse for arbitrary sparse sets.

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


## Keep dense short patches on the same true rational leading form

The loss in (3) treats all small windows independently; that is unnecessary
in the range needed for (1a). Work in a terminal class of size \(n_*=K^a\)
up to bounded dyadic factors and use a fibre threshold \(U=K^\kappa\).
We may take \(3/2<a\le2\) and \(0\le\kappa\le1+o(1)\). Classes with
\(a\le3/2\) cost at most \(M^{o(1)}K^6\) in the proper-word sum before
the \(K^4\) factor: \(U\le O(K)\) and their \(n_*^3\) sum is at most
\(M^{o(1)}K^3\sum n_*\).

Use \(T\ll K^{1-\kappa}\), and \(W=K^w\) up to constants and
subpower rounding, where \(w=\min(1,(\beta-4+4\kappa)/3)\).
We will apply the reconstruction only when \(w>0\) by a fixed margin.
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
into intervals of width \(W\). Outside windows with at least \(r_0\) hits
there are \(O(K^{1-\eta})\) hits in this bin. In a dense window the
determinant of rows \((u,ut,ut^2,v)\) has absolute value \(O(J^3 T W^3)<p_i\)
after shifting the index origin; it vanishes because it also vanishes
modulo \(p_i\). Using \(T^4\) gives the indicated safe common \(W\).
As before, this gives a primitive true rational quadratic
\(P(t)=(At^2+Bt+C)/D_0\), with \(p_i\nmid D_0\), \(A\ne0\), and
\(P\bmod p_i\) equal to the same physical \(J(t)\) of (2).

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

It suffices to treat \(3\le\beta\le4\), with any larger \(\beta\)
using the worse value \(4\).
Choose \(\kappa>\kappa_0(a)\) with small fixed slack, where
\[
             \kappa_0(a)=
       \max\left(0,\frac{29-6a-5\beta}{8},\,\frac{6-a-\beta}{3}\right).
\]
Then \(w>\eta\) and (12) follow from
\(\beta>7-2a-2w\), ignoring the arbitrarily small \(\delta\) and
subpower losses before allocating the slack. The cap \(w=1\)
is harmless. Substitute \(D_1\ll M^{o(1)} J K^{2\eta}\), \(J\le T\)
in (13). The last two terms are \(O(M^{o(1)} K^{1-\eta})\) provided
\[
   \beta+w>6.5-2a-\kappa/2,\qquad
   \beta+w>(17-4a-2\kappa)/3,
\]
again before allocating slack. These are weaker: already with
\(w\ge(\kappa+2-a)/3\) the first margin is at least
\((13\beta+25a-75)/18>0\) by \(\kappa\ge(6-a-\beta)/3\), and the
second follows from \(\beta+\kappa\ge 5-a\), since \(2\beta\ge9-2a\).
The \(\sqrt T\) term is also \(O(K^{1-\eta})\); without slack its
exponent margin is \((2a-1+\kappa)/6>0\).
Summing the dyadic bins and restoring sparse windows gives
\(O(M^{o(1)}K^{1-\eta})\) per external raw row.
Thus \(U\min(n_*,|\mathcal B_U|)^3\ll M^{o(1)}K^4 n_*\)
for the large \(U\).

For the remaining \(U\), count \(U n_*^3\) directly.
At this dyadic size the number of terminal classes is
\(O(M^{o(1)}K^{2-a})\). Their exponent before the \(K^4\)
factor is at most \(2+2a+\kappa_0(a)\) plus the arbitrarily
small slack. Each linear piece is increasing in \(a\).
At \(a=2\) this is at most \(6+(4-\beta)_+/3\); in particular
\((17-5\beta)/8\le(4-\beta)/3\) throughout \(3\le\beta\le4\).
The dense-case sums use \(\sum n_*\le M^{o(1)}K^2\).
This proves (1a) in all the stated large-prime regimes.
