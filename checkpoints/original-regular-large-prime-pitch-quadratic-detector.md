# Fifth-scale eighth moment for regular rows with large prime pitches

**PROVED for the stated raw-row family. The unrestricted moment remains OPEN.**
Let \(f=aX^3+bX^2+cX+e\) be a fixed integral cubic. Suppose
\(X\subset[-M,M]\cap\mathbb Z\) is covered by at most \(K\) arithmetic
rows, each of length at most \(K\), with holes allowed. For each
nonsingleton row of pitch \(D_i\) and origin \(r_i\), assume
\[
 p_i\mid D_i,\quad p_i\text{ prime},\quad p_i\ge K^{25/9-o(1)},\quad
 \frac{D_i}{p_i}\le M^{o(1)},\quad
 \gcd(D_i,(3ar_i+b)f'(r_i))\le M^{o(1)}.                               \tag{1}
\]
The primes may repeat or be different. For arbitrary \(|w_x|\le1\),
\[
       \int_{\mathbb T}\left|\sum_{x\in X}w_x e(\theta f(x))\right|^8
                  \ll M^{o(1)}K^{10}.                                \tag{2}
\]
As usual each subpower premise can equivalently be imposed with a
sufficiently small fixed power for each requested \(M^\epsilon\)
upper loss. If \(K\asymp\sqrt{|X|}\) this is the fifth scale.
No condition on raw additive energy or on \(M\) relative to \(K^4\)
is needed. This theorem does not supply such a row cover for an
arbitrary sparse set.

## Original-stock reduction

Use the descent, one planar strip, and the minimum-slot rule of
[the tilted moment strip](https://github.com/Su-long-ai/math/blob/6875c49c/checkpoints/original-regular-offset-tilted-moment-strip.md).
Assign each root to one row. Dispose of \(K\le M^{c\epsilon}\)
by the elementary \(M^{o(1)}K^{12}\) bound for a sufficiently small
\(c>0\), so remaining subpower height losses can be absorbed as
small powers of \(K\). The case \(K\ge M\) is elementary as well.

In a terminal class \(x=s+mt\) on a same-sign shell \(N\le |x|<2N\),
the descendant modulus \(m\) divides a fixed power of
\(|(3ax+b)f'(x)|\) at every retained root. Hence \(p_i\nmid m\)
whenever its row meets the class, by (1). Write \(N_*=N/m\).
An inherited nonsingleton row has pitch
\(D=D_i/\gcd(D_i,m)\) and actual index span \(H\le K\), with
\(D H\ll N_*\) because its two extreme retained roots lie on
the same shell. Since \(D\ge p_i\), we have \(H^3\ll N_*\).
Thus a whole inherited row is one chunk for the tilted strip;
no extra splitting is necessary. Singleton chunks are harmless.

Group genuine roots by their assigned row's large prime, omitting
singletons from these groups. Each row contains only one eligible
large prime by the small cofactor in (1). On angles where some
group sum has modulus at least \(|F_*|/4\), use that group's
[common-pitch bound](https://github.com/Su-long-ai/math/blob/6875c49c/checkpoints/original-common-pitch-raw-rows-square-root-eighth.md).
Replace each row in the group by one of step \(p\) and length
at most \(K M^{o(1)}\), keeping only the actual roots. With \(n_*\)
the terminal class size, the group sizes \(n_{*,p}\) satisfy
\(\sum_p n_{*,p}^4\le n_*^4\). Thus this part costs at most
\(M^{o(1)}K^2\sum_* n_*^4\ll M^{o(1)}K^{10}\).

At other angles remove the group of \(p_i\) before testing row
\(i\); this loses less than one fourth of \(|F_*|\). Also remove
that row's own derivative-bad palette by the pre-existing
terminal descent test. The two deletions are disjoint: on the
same-\(p_i\) group both derivative factors are units modulo
\(p_i\), and the remaining cofactor of \(D_i\) is subpower,
below the derivative-deletion cutoff. The complementary signed
amplitude in the test still controls a fixed fraction of the
original amplitude. Every exterior nonsingleton row now has
pitch prime to \(p_i\).

For a long genuine collinear fibre of the tilted test, each
eligible complementary root \(y\) has a short slope witness
\[
  u f'(y)\equiv v f'(r_i)\pmod{p_i},\qquad
             0<u\le T,\quad |v|\le T,\quad T\ll_f H/U\le O_f(K/U),
                                                                        \tag{3}
\]
where \(U\) is its dyadic fibre size; vertical or noncollinear
fibres are paid by the old subpower exceptions. On any one
external raw row of index length \(K\), the ratio \(f'(y)/f'(r_i)\)
is a genuine quadratic \(J(t)\) modulo \(p_i\), because its
pitch is a unit and \(p_i\) exceeds the fixed cubic coefficient
primes. The witness can be chosen separately at each genuine
index. We need only (3), not the stronger real short-slope inequality.

The minimum-slot rule in the cited proof bounds the proper
mixed test count at a dyadic \(U\) by
\(M^{o(1)}U\min(n_*,|\mathcal B_U|)^3\), where \(\mathcal B_U\)
is the actual set of roots eligible for (3) after these deletions.
For a triple realizing this count the smallest of the four
fibre sizes is \(\asymp U\); the other three roots therefore
all have the same lower threshold \(U\) on their own fibres.
Diagonal row terms add \(M^{o(1)}H^2 n_*^2\), and subpower
exceptions add \(M^{o(1)}n_*^3\). It will suffice to prove
\(U\min(n_*,|\mathcal B_U|)^3\ll M^{o(1)}K^4 n_*\).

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
                   p\ge C_\sigma T^{12/5+\sigma} W^{13/5+\sigma},       \tag{4}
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

## Enlarge the scale on genuine rational functions

Write \(n_*\asymp K^\alpha\), \(U\asymp K^\xi\), with \(\alpha\le2\),
\(0\le\xi\le1+o(1)\). For \(\alpha\le3/2+\epsilon_0\), the direct
\(U n_*^3\) bound is already \(O(K^{4+2\epsilon_0}n_*)\).
For any other \(\alpha\), the same direct bound pays
\(\xi\le4-2\alpha+\epsilon_1\) with an arbitrarily small slack.
In the remaining range put
\[
 \beta_0=25/9,\qquad
 \eta=(\xi+2-\alpha)/3+\delta,\qquad
 w=\min\!\left(1,\frac{17}{117}+\frac{12\xi}{13}-\tau\right),\quad
 W\asymp K^w,\quad r_0\asymp W K^{-\eta}.
\]
Choose \(0<\delta<\epsilon_1/12\), so
\(\eta\le\xi/2-\epsilon_1/12\), and choose \(\tau\) and the
\(\sigma\) of (4) sufficiently small relative to these margins.
Then (4) holds for \(p=p_i\) from (1) on a \(W\)-window.
We have \(w>2\eta\): if uncapped,
\(w-\xi\ge 17/117-\xi/13-\tau>0\); if capped, use
\(\alpha>3/2+\epsilon_0\). Thus in each window the higher
\(Y\)-degree factors cost \(M^{o(1)}\sqrt W=O(r_0)\).
Also \(w>\eta+(1-\xi)/7\), because \(17/117>1/7\)
and the uncapped left slope is larger (and the capped case is
immediate). All rational functions of degree \(k\ge7\)
therefore cost \(O(r_0)\) each. Keep only rational functions
of degree \(2\le k\le6\) with at least \(r_0\) hits.

If \(w>\eta+(1-\xi)/k\) by a chosen small power margin, each
degree \(k\) factor is already paid by its \(T^{1/k}\) bound on
the individual \(W\)-window. Otherwise we compare different
windows. For a remaining dense factor, the divisor/CRT bound
gives a genuine \(g\ll M^{o(1)}K^{k\eta}\) whose class contains
at least \(r_0/M^{o(1)}\) hits. Using the real numerator and
denominator bounds at well-separated such sites gives, in
that window's integer origin,
\[
 |[t^j]A|\ll M^{o(1)}T W^{-j} K^{(k+\deg A)\eta},\qquad
 |[t^j]B|\ll M^{o(1)}T W^{-j} K^{(k+\deg B)\eta}.                      \tag{5}
\]
For example interpolate \(\deg A+1\) sites separated by
\(\gg r_0/M^{o(1)}\) at which \(|A(t)|\le Tg\), and expand in
the origin of the window. In the range that needs comparison,
the bound \(T K^{2k\eta}\) is less than \(p\) by a fixed power
(as checked below). Thus the degrees do not drop modulo \(p\).
Since \(A=BJ\bmod p\), we have \(\deg A=k,\ \deg B=k-2\).

For one degree \(k\), split the true raw index into macroblocks
of size \(S\asymp K^s\), \(S\ge W\), assigning each \(W\)-window
to the macroblock containing its starting point. Use the same
integer origin for the whole macroblock. The binomial theorem
bounds the coefficient of degree \(i\) after translation by
its bound in (5) times \(O((1+S/W)^{\deg A-i})\), and likewise
for \(B\). Hence for two different dense factors in the same
macroblock
\[
   |[t^i](A_1 B_2-A_2 B_1)|
     \ll M^{o(1)}T^2 K^{(4k-2)\eta} W^{-i}
                                     (1+S/W)^{2k-2-i}.
\]
Each coefficient is divisible by \(p\): both rational
functions reduce to the same physical \(J(t)\) in this same
raw-row coordinate. Every one has size less than \(p\) provided
\[
                 s<
       w+\frac{\beta_0-2(1-\xi)-(4k-2)\eta}{2k-2}.                     \tag{6}
\]
Then the two true rational functions are equal over
\(\mathbb Q(t)\). They need not have overlapping hits or
proportional denominators modulo \(p\). Thus all dense factors
of degree \(k\) in one macroblock only contribute the
\(M^{o(1)} T^{1/k}\) hits of a single actual rational function,
irrespective of where those hits lie. One can sum over at
most \(O(1+K/S)\) macroblocks, obtaining \(M^{o(1)}K^{1-\eta}\),
provided
\[
                         s>\eta+(1-\xi)/k.                             \tag{7}
\]
Use \(s\le1\) if needed.

Here are the numerical margins in (6)–(7).
Ignoring the tiny slacks and putting \(\eta=\xi/2\)
for the worst comparison, the case \(w\le\eta+(1-\xi)/k\)
has \(\xi\le C_k\), where
\[
 (C_2,C_3,C_4,C_5,C_6)=
        (83/216,\ 44/177,\ 7/45,\ 64/729,\ 5/138).
\]
In this range \(w\) is uncapped and
\(1-\xi+2k\eta\le1+(k-1)C_k<2\),
proving the promised degree preservation up to small slacks.
The gap between the upper bound in (6) and lower bound
in (7) is affine in \(\xi\). At zero it is
\(17/117+(7/9)/(2k-2)-1/k>0\) for all five \(k\)
(the smallest gap is \(1/156\) at \(k=3\)).
At \(C_k\) its sign is that of
\(7/9-(2k-3)C_k\), nonnegative in all cases
and zero only for \(k=4\). The available strict margin
\(\eta\le\xi/2-\epsilon_1/12\) opens that one equality,
so \(\tau,\sigma\) and the stipulated subpower losses
can all be absorbed. This also permits a narrow range
past the formal \(C_k\) in case of small slacks. When
\(w\) already beats the lower bound, there is no need
to take \(S\ge W\) subject to (6): use the short
windows individually, as above. Otherwise (6) has
strict room for \(S\ge W\).

In all cases there are at most \(M^{o(1)}K^{1-\eta}\)
eligible indices per exterior row, also counting the
discarded \(O(r_0)\) hits per small window. There are at most
\(K\) genuine exterior rows, plus at most \(K\) singleton
roots. The same total bound \(M^{o(1)}K^{2-\eta}\)
absorbs the singletons, since \(2-\eta>1\). Therefore
\[
 U\min(n_*,|\mathcal B_U|)^3
       \ll M^{o(1)}K^{\xi+6-3\eta}\le M^{o(1)}K^4 n_* .
\]
This is the required proper mixed bound for each test.
The old diagonal and small-fibre contributions are absorbed
at the same size. Finally, the original \(K^3\) Jensen factor,
at most \(K\) tests per terminal class, and
\(\sum_*n_*\le M^{o(1)}K^2\) prove (2) on the remaining angles.
All comparisons were made within the original test supports;
the modular rational graphs were used only to bound the
number of genuinely eligible roots.

[Finite checks](../experiments/original_regular_large_prime_pitch_detector.py)
exercise the integer determinant, wrapped polynomial reads,
nonpure rational macroblock comparisons, and prime-power CRT packing,
plus a true fifth-scale pure-cube interval calibration. They are not a numerical proof of (2).
The [earlier pure-cubic argument](https://github.com/Su-long-ai/math/blob/3bcc0635f1fc90f8274031e7f350aede818f249b/checkpoints/original-regular-large-prime-pitch-quadratic-detector.md)
gives a separate discriminant check at larger prime pitch.
