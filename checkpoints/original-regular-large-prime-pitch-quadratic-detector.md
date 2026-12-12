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
                 T_8 \ll M^{o(1)} K^{10+\max(0,(20-5\beta)/11)}.       \tag{1a}
\]
Thus at \(K\asymp\sqrt{|X|}\) the fifth scale follows already for \(\beta\ge4\), including different large primes on every row. The exponent \(115/22\) at \(\beta=3\) is weaker than the independent [common-pitch exceptional-amplitude method](https://github.com/Su-long-ai/math/blob/455e0557/checkpoints/original-short-slope-common-pitch-amplitude.md). The estimate here improves on \(26/5\) when \(\beta>78/25\). It is not an inverse for arbitrary sparse sets.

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

Use \(T\ll K^{1-\kappa}\), and \(W=K^w\) up to constants and subpower
rounding, where
\[
         w=\min(1,(\beta-4+4\kappa)/3).
\]
Let \(\eta=(\kappa+2-a)/3+\delta\) with a small fixed \(\delta>0\), and
call a reconstruction window dense if it has \(\gg W K^{-\eta}\)
hits. Write \(r_0\asymp W K^{-\eta}\). Outside dense windows in each
complementary raw row there are at most \(O(K^{1-\eta})\) hits.

In a dense window, (3)'s determinant argument gives the true primitive
rational polynomial \(P(t)=(At^2+Bt+C)/D_0\). The same CRT proof also
bounds the number of hits in that window by
\[
       M^{o(1)}(1+W\sqrt{T/D_0}).
\]
Indeed at each hit \(\gcd(At^2+Bt+C,D_0)\ge D_0/T\), and one may first
use only the congruence side of the proof, then sum over divisors.
Hence \(D_0\ll M^{o(1)}T(W/r_0)^2\) if \(r_0\) exceeds the subpower
factors. From any three of the true hit positions separated by
\(\gg r_0\), real interpolation gives
\[
              |A/D_0|\ll T/r_0^2,\qquad |B/D_0|\ll TK/r_0^2
\]
in the original row index \(0\le t<K\).
Thus any two dense patches on the same exterior row have **exactly**
the same real \(A/D_0\) and \(B/D_0\) whenever
\[
         p_i\gg M^{o(1)} T^3 K W^{-2}(W/r_0)^6.                       \tag{11}
\]
Indeed both coefficients reduce to those of the same physical
\(J(t)\) modulo \(p_i\), the denominators are \(p_i\)-units, and
their cross products have the indicated upper bound.

Only the constant can now differ, and its values need not be bounded
by the height of the original scores. Fix a dyadic denominator bin
\(D_0\asymp D\) among the dense polynomials, and write their common
leading part \(Q(t)=A_0t^2+B_0t\). Any two distinct constants in that
bin are separated by \(\gg p_i/D^2\), because they have the same
modular value. In any one dense patch in the bin select two hit
indices with spacing \(\gg r_0\); the difference of their two
\(Q\)-values is at most \(2T\). The derivative of a quadratic at
their midpoint is exactly that secant slope. Consequently the
oscillation of \(Q\) on the whole raw row is
\(O(TK/r_0+|A_0|K^2)\). The constants range over an interval of
this length up to \(O(T)\). Each polynomial in the bin has at most
\(M^{o(1)}(1+\sqrt{T/(|A_0|D)})\) eligible indices by the real+CRT
argument in §1. A dense patch has at least \(r_0\) of them, so the
square-root term dominates and \(|A_0|D r_0^2\ll M^{o(1)}T\).
Using also \(|A_0|D\gg1\), the aggregate count in the bin is at most
\[
     M^{o(1)}\left[
           \sqrt T+\frac{D^2T^{3/2}K}{p_i r_0}
                   +\frac{D T K^2}{p_i r_0}\right].                    \tag{12}
\]
In particular no assertion is needed that the constants coincide
or that any modular lift is unique merely by the bound on \(T\).

Take \(\kappa>\max(0,(32-6a-5\beta)/11)\) with small fixed slack.
For \(3\le\beta\le4\) this ensures \(w-\eta>0\),
\(p_i/T^4\) grows by a power, and (11) since
\[
                 \beta>8-2a-\kappa-2w .
\]
With the same slack both nontrivial terms in (12) are at most
\(M^{o(1)}K^{1-\eta}\); substituting
\(D\ll M^{o(1)}T K^{2\eta}\), the relevant inequalities without
the infinitesimal slack are
\(\beta+w\ge7.5-2a-1.5\kappa\) and
\(\beta+w\ge(17-4a-2\kappa)/3\), weaker in this range.
The \(\sqrt T\) term is harmless for \(a>3/2\).
If \(w=1\), the same inequalities are immediate.
For \(\beta\ge4\) it suffices to use the worse value \(\beta=4\)
in these bounds. All dyadic denominators together still give
\(M^{o(1)}K^{1-\eta}\) on one exterior row. Thus
\(U\min(n_*,|\mathcal B_U|)^3\ll M^{o(1)}K^4 n_*\)
for these large \(U\).

For the remaining \(U\) count \(U n_*^3\) directly. The number of
terminal classes at this size is \(O(M^{o(1)}K^{2-a})\).
Their aggregate exponent before Jensen is at most
\[
       2+2a+\max(0,(32-6a-5\beta)/11)
              \ \le\ 6+\max(0,(20-5\beta)/11).
\]
The dense-case sum uses \(\sum n_*\le M^{o(1)}K^2\).
After the same \(K^4\) factor, and arbitrarily small fixed slack
absorbed by \(M^\epsilon\), this proves (1a), including \(\beta=4\).
