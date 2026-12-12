# Fifth-scale eighth moment for regular rows with large prime pitches

**PROVED for the stated raw-row family. The unrestricted moment remains OPEN.**
Let \(f=aX^3+bX^2+cX+e\) be a fixed integral cubic. Suppose
\(X\subset[-M,M]\cap\mathbb Z\) is covered by at most \(K\) arithmetic
rows, each of length at most \(K\), with holes allowed. For each
nonsingleton row of pitch \(D_i\) and origin \(r_i\), assume
\[
 p_i\mid D_i,\quad p_i\text{ prime},\quad p_i\ge K^{216/83-o(1)},\quad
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
 \beta_0=216/83,\qquad
 \eta=(\xi+2-\alpha)/3+\delta,\qquad
 w=\min\!\left(1,\frac{84}{1079}+\frac{12\xi}{13}-\tau\right),\quad
 W\asymp K^w,\quad r_0\asymp W K^{-\eta}.
\]
Choose \(0<\delta<\epsilon_1/12\), so
\(\eta\le\xi/2-\epsilon_1/12\), and choose \(\tau\) and the
\(\sigma\) of (4) sufficiently small relative to these margins.
Then (4) holds for \(p=p_i\) from (1) on a \(W\)-window.
We have \(w>2\eta\): if uncapped,
\(w-\xi\ge 84/1079-\xi/13-\tau>0\); if capped, use
\(\alpha>3/2+\epsilon_0\). Thus in each window the higher
\(Y\)-degree factors cost \(M^{o(1)}\sqrt W=O(r_0)\).
Also \(w>\eta+(1-\xi)/13\), because \(84/1079>1/13\)
and the uncapped left slope is larger (and the capped case is
immediate). All rational functions of degree \(k\ge13\)
therefore cost \(O(r_0)\) each. Keep only rational functions
of degree \(2\le k\le12\) with at least \(r_0\) hits.

At any active window scale \(W_1\ge W\), call a true rational
function dense if it supplies at least \(W_1 K^{-\eta}\) retained
hits. Charge the other hits at cost \(M^{o(1)}K^{1-\eta}\)
over all windows. In a dense window, choose one divisor \(g\)
and one CRT class supporting
\(r_1\gg W_1 K^{-\eta}/M^{o(1)}\) of its hits. These indices
are distinct in an arithmetic progression of step at least
\(g^{1/k}\). Therefore one can choose any bounded number of
interpolation sites spaced by \(\gg r_1 g^{1/k}\),
and \(g\ll M^{o(1)}K^{k\eta}\).
For a polynomial \(A\) of degree \(a'\le k\), interpolate using
\(|A(t)|\le Tg\) on these actual sites, in the window's integer
origin. It gives
\[
 |[t^j]A|\ll M^{o(1)}T W_1^{-j}
                 K^{a'\eta} g^{1-a'/k}
              \ll M^{o(1)}T W_1^{-j}K^{k\eta};                         \tag{5}
\]
the same bound applies to \(B\) with its own degree. Keeping
the true CRT step in the spacing saves a whole factor
\(K^{k\eta}\) over interpolation at arbitrary distinct integers.
This works again after every enlargement of the window.

When the initial \(w\) beats \(\eta+(1-\xi)/k\) by a small
fixed margin, the whole-function \(T^{1/k}\) bound already pays
the short windows. Otherwise, up to the chosen small slacks,
\[
     \xi\le C_k=\frac{1/k-84/1079}{11/26+1/k}
\]
for the relevant \(2\le k\le12\). In this range the exponent
\(1-\xi+k\eta\) of the bound (5) is strictly less than
\(\beta_0\), since
\(1+(k/2-1)C_k<1+13/11<216/83\).
Thus the degrees cannot drop modulo \(p\); the identity
\(A=BJ\bmod p\) gives \(\deg A=k,\ \deg B=k-2\).

For one degree \(k\), enlarge the active windows from size
\(W_1\) to aligned macroblocks of size \(S\ge W_1\).
We may use dyadic integer sizes so that partitions are nested.
For two dense factors in a single macroblock, use its common
integer origin. The binomial theorem and (5) give
\[
 |[t^j](A_1B_2-A_2B_1)|
        \ll M^{o(1)}T^2 K^{2k\eta} W_1^{-j}
                                      (1+S/W_1)^{2k-2-j}.
\]
Each coefficient is divisible by \(p\): the two functions
reduce to the same physical \(J(t)\) in this same coordinate.
The size is less than \(p\) if
\[
             \log_K(S/W_1)<
                \frac{\beta_0-2(1-\xi)-2k\eta}{2k-2}.                  \tag{6}
\]
Thus all the dense functions of this degree in the macroblock
are one true rational function over \(\mathbb Q(t)\),
regardless of overlapping hits.

The numerator on the right of (6) is strictly positive by
a fixed margin. Before the small slacks it is at least
\(\beta_0-2-(k-2)\xi\), and for the relevant range
\(\xi\le C_k\), the inequality
\(\beta_0-2\ge(k-2)C_k\) is equivalent to
\[
     \beta_0(10k^2-9k+26)\ge24k^2 .
\]
At \(\beta_0=216/83\) the difference after multiplying by \(83\)
factors as \(24(k-6)(7k-39)\), nonnegative at every integer
\(k\ge2\). The strict margin \(\eta\le \xi/2-\epsilon_1/12\)
opens the equality at \(k=6\); the other smaller slacks are
chosen accordingly.

After one enlargement, discard macroblocks where the retained
single function is not dense at their new scale, and compute
(5) anew in the others. Iterating (6) increases the scale by
a fixed power of \(K\) per stage, in a number of stages
bounded in terms of the requested loss and not \(K\).
It reaches a scale of exponent \(s>\eta+(1-\xi)/k\),
by a fixed margin, well below one. The whole-function
\(M^{o(1)}T^{1/k}\) bound on at most \(O(1+K/K^s)\)
last macroblocks gives \(M^{o(1)}K^{1-\eta}\) hits.
The finitely many discarded sparse stages have the same total
cost. No sparse component has been used to infer a coefficient
bound at a larger scale.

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
