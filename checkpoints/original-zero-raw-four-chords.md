# Four true chords at zero raw displacement: joint expansion and a projected large-value bound

**Proved here.** No small-doubling or raw-energy hypothesis.
At critical height, even four positive raw chords, two on each
side, force at least \(n^{2-o(1)}\) distinct integer cubic
displacements on the **same zero raw fibre**. In particular the
linear-plus-cubic support expands to \(n^{4-o(1)}\) in a bounded
number of folds. This is not a bound of \(n^{4+o(1)}\) for the
joint eighth moment, nor \(n^{5+o(1)}\) for the scalar eighth
moment. The latter remains **open**.

## 1. Statement, including congruence and short-interval localization

Take \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\to\infty\) and
\(f(x)=a x^3+b x^2+c x+e,\ a\ne0\), integral. Even coefficients
depending on the set are allowed, with absolute values at most
\(n^C\), \(C\) fixed. Enlarge \(M\) to at least \(n^2\), and put
\(\sigma=n^2/M\). Fix \(\eta>0\), a positive integer \(d\) and
a real \(H\) (these last two may vary) with
\[
                    n^{1+\eta}\sigma^{-5}\le H,\qquad dH\le 2M .
\]
In particular the parameters have polynomial height. Form
\[
 G=\{(x-y,f(x)-f(y)):x,y\in X,\quad x-y=dj,\ 1\le j\le H\},
\qquad Z_{2i}=\{v:(0,v)\in iG-iG\}.
\]
Here \(iG\) denotes an ordinary sumset, not scalar multiplication.
Then, uniformly,
\[
 \boxed{\displaystyle |Z_4|\ge H\sigma^5 n^{-o(1)},\qquad
                  |3G-2G|\ge H^2\sigma^6 n^{-o(1)}.}                  \tag{1}
\]
One may forbid any \(O(\sigma H n^{-\eta'})\) of the **ordered
physical chords** for any fixed \(\eta'>0\) before forming \(G\).
The proof does not permit arbitrary thinning to a subpower fraction
of the chords; thinning the original set of roots is different.

One can also take a partition of \(X\) into at most
\(n^{o(1)}M/H\) classes with all within-class differences in
\(d[-H,H]\) (integer multiples of \(d\)), and **only** admit
chords within classes. Both parts of (1), including the deletion
option, still hold. This covers simultaneous short intervals and
residues with further subpower refinements.

In particular for \(M=n^{2+o(1)}\), \(d=1,\ H=2M\), if
\(V=\{(x,f(x)):x\in X\}\), then
\[
 |\{v:(0,v)\in 4V-4V\}|\ge n^{2-o(1)},\qquad
                    |5V-5V|\ge n^{4-o(1)}.                          \tag{2}
\]
For \(M=n^{2+\mu+o(1)}\), fixed \(0\le\mu<1/4\), the first
exponent in (2) can be replaced by \(2-4\mu\).
At critical height (1) also applies simultaneously to the
short grids of the [low-fold model](original-critical-all-grids-and-raw-square-lifting.md)
for \(H\ge n^{1+\eta}\). In that model *all* score displacements
of fixed order in the corresponding real and divisibility window
number at most \(Hn^{o(1)}\). Already the raw-zero slice in (1)
attains this exponent. The upper there is not an assumption of (1).

## 2. Build a dense table of true chords without assuming rough gaps have divisors

Write \(L=n^{o(1)}\) for changing subpower factors, including the
ordinary divisor bound on nonzero integers of polynomial height.
Let \(m_h\) count admitted ordered chords of raw difference \(h>0\)
in the grid. Then
\[
                  \sum_h m_h^2\le 2\sum_h m_h+L|Z_2| .               \tag{3}
\]
Indeed for a common \(h\), bases \(x,y\) have score-gap difference
\[
        v=h(x-y)\big(3a(x+y+h)+2b\big).
\]
A nonzero \(v\) permits only \(L\) triples: take signed divisors
\(h,x-y\) then solve for \(x+y\). At zero, each individual chord
admits at most two partners. In particular
\(\sum_{m_h\ge3}m_h\le L|Z_2|\), since \(m_h^2-2m_h\ge m_h\)
there and the proof counts the nonzero part for each \(h\)
separately.

Suppose for a contradiction that \(|Z_4|\le H\sigma^5 n^{-\epsilon}\)
for fixed \(\epsilon>0\) along a sequence. Choose
\(0<\delta<\min(\eta,\epsilon)\) and set
\[
 R=\sigma^{-4}n^\delta,\qquad P=\sqrt R,\qquad
 {\cal K}=\{k=pr:\ P\le p<2P\text{ prime},\ P\le r<2P,\ r\in\mathbb Z\}.
\]
We have \(|{\cal K}|\ge R/L\): there are \(\gg P/\log P\)
primes, and a product has boundedly many prime divisors of this size.
For **each** \(k\) split the root interval into pieces of length
\(dH\), and by residues modulo \(dk\) inside each piece. There
are \(O(M k/H)\) cells. Before forbidden-chord deletion, Cauchy,
removing the diagonal, and ordering the pair give
\[
              \#\{x-y=d k D,\ 1\le kD\le H\}\gg \sigma H/k.
\]
In fact \(\sigma H/k\gg n^{1+\eta-\delta}\). Thus summing over
\(k\) supplies at least \(\sigma H/L\) incidences. Forbidding the
stated chords costs \(O(L\sigma H n^{-\eta'})\) total, since
each chord participates for only divisor-many \(k\). This also
shows \(\sum_h m_h\gg \sigma H\) by the same cell argument at \(k=1\).

Now \(Z_2\subset Z_4\). Removing all \(m_h\ge3\) costs at most
\(L|Z_4|\) incidences by (3) and the divisor bound. We have at least
\(\sigma H/L\) **distinct** pairs \((D,k)\), since the remaining
multiplicities are at most two. Discard all \(D\)'s with
\[
                         (Z_4\setminus\{0\})\cap dD\mathbb Z\ne\varnothing .
\]
There are at most \(L|Z_4|\) such \(D\), each losing \(O(R)\)
indices. Their total cost is
\(O(L|Z_4|R)=O(L\sigma H n^{\delta-\epsilon})\), negligible.
As \(D\le H/R\), some surviving \(D\) has
\[
          B=\{(k,g_k):g_k=(f(x)-f(y))/(dD),\ x-y=dD k\},\qquad
          m=|B|\ge\sigma R/L\gg R^{3/4}n^{\delta/5},                \tag{4}
\]
selecting one actual chord per participating \(k\in{\cal K}\)
for this one \(D\). In particular \(k\mid g_k\).
In the partition variant, instead split each given class by the
residue of \((x-x_0)/d\bmod k\) for a representative \(x_0\)
of that class. There are at most \(LMk/H\) cells, so the lower
bounds on the number of pairs lose at most \(L\). In particular
the diagonal remains negligible, and (4) still holds with
changing \(L\).

No assumption about the distribution of *large* divisors of
individual raw gaps was used: the small factors \(k\) were
forced first, and the complementary \(D\)'s came out of the count.

Two ordered differences in \(B-B\) having the same first coordinate
have the same second coordinate. Otherwise subtract them and restore
\(dD\) to get a forbidden nonzero multiple in \(Z_4\).
Consequently
\[
                              |B-B|\le 8R+1 .                        \tag{5}
\]

## 3. Force a low-degree curve on this table

We detail the sieve step, related to the
[partial interaction sieve, §5](original-native-partial-interaction-sieve.md#5-a-characteristic-polynomial-for-many-rich-rows)
and [Walsh's characteristic sets](https://arxiv.org/abs/1105.1551).
Here the moduli come directly from the very same true gap factors
in (4). All coordinates have size \(R^{O_{C,\delta}(1)}\).

For primes \(P\le p<2P\) let \(b_p=\#\{k\in\operatorname{pr}_1 B:p\mid k\}\).
Then \(\sum b_p\ge m,\ b_p\ll P\). These points have **both**
coordinates zero modulo \(p\). Subtracting them from one
representative of each occupied residue class gives disjoint
sets in \(B-B\); hence
\[
                         |B\bmod p|\le  9R/b_p\quad (b_p>0).          \tag{6}
\]
Discard primes with \(b_p<C_0 R/m\), for a sufficiently large
absolute \(C_0\). This loses \(O(P R/m)=o(m)\) total \(b_p\)
by (4). For each remaining prime at least half the targets
\(u\in B\) have at least \(c_0 m b_p/R\) **other** points of
\(B\) congruent to \(u\) in both coordinates: count the small
classes using (6), choosing \(c_0\) sufficiently small and
\(C_0\) sufficiently large. On averaging with weights \(b_p\),
a positive fraction of the targets have such good primes of
total weight \(\gg m\).

Draw \(K=\lfloor P\rfloor\) independent points uniformly from \(B\).
For such a target let \(Y\) be the number of distinct good primes
matched by a draw other than the target. For each good \(p\), the
probability is at least \(1-(1-c_0 b_p/R)^K\gg K b_p/R\),
since \(K b_p/R\ll1\). Hence \(\mathbb EY\gg m/\sqrt R\).
Each draw other than the target can match only \(O(1)\) primes,
as they divide a nonzero first-coordinate difference of size
\(\le4R\); a self-draw counts for nothing. Exposing one draw at a
time, each difference in the martingale of conditional expectations
is therefore bounded by an absolute constant, so
\(\operatorname{Var}Y=O(K)\) by orthogonality. By (4) the mean is
larger than \(\sqrt K\) by a power. Chebyshev and averaging now
give a single sample on which \(\gg m\) targets each match
\(\gg m/\sqrt R\) distinct primes.

A nonzero integer polynomial \(Q(U,W)\) of degree
\(s=O(\sqrt K)=O(R^{1/4})\) and coefficient height
\(R^{O_{C,\delta}(s)}\) vanishes at the sample. Indeed use
\(2K\) monomials of degree at most \(s\), and coefficients in
\([0,R^{C_1s}]\). The vector of \(K\) evaluations has at most
\(R^{(C_1+O_{C,\delta}(1))sK}\) possibilities. Take \(C_1\)
large and subtract two choices with identical evaluations.
At every well-covered target these prime divisors force \(Q=0\):
their log product is \(\gg(m/\sqrt R)\log R\), greater by a
power than the \(O_{C,\delta}(R^{1/4}\log R)\) log-size bound
for a nonzero evaluation.

## 4. True slopes and translated curves

On an affine line containing at least two points of \(B\), two
such integer points give an equation
\(A g_k=B'k+C'\) with integer coefficients of polynomial height,
\(A\ne0\), since \(k\) is unique. If \(C'\ne0\), then \(k\mid C'\),
so there are only \(L\) points. If \(C'=0\), the genuine
divided difference
\[
           g_k/k=a(x^2+xy+y^2)+b(x+y)+c
\]
is a fixed integer \(u\). Therefore, with \(X'=3ax+b,\ Y'=3ay+b\),
\[
          X'^2+X'Y'+Y'^2=9a(u-c)+3b^2 .
\]
A positive right side has at most divisor-many representations by
the Eisenstein norm (by unique factorization in the Euclidean
Eisenstein integers; an element of norm \(N\) divides \(N\),
with six units and at most two prime factors above each rational
prime). A nonpositive right side gives no pair with \(x>y\).
Thus every line costs at most \(L\) points. This is where the
actual cubic, not just an arbitrary divisibility table, enters.

Factor \(Q\) over \(\mathbb C\). For every irreducible nonlinear
component of degree \(j\), its intersection with any nonzero
translate has at most \(j^2\) points by Bézout. Indeed a translation
period would put an entire line in the curve, by taking all integer
multiples of the period through any point and restricting the
polynomial to that line. If this component contains \(t\) points
of \(B\), then \(t(t-1)\le j^2|B-B|\), so \(t\ll j\sqrt R\).
Sum over all components, using the **sum** of their degrees:
at most \(O(s(\sqrt R+L))=O(R^{3/4})\) points of \(B\) can lie on
\(Q=0\), contradicting (4) and §3. This proves the first part of (1).

For the second part write \(s_0=\#\{h:m_h>0\}\), \(N=\sum m_h\gg\sigma H\).
Adding to \(\{0\}\times Z_4\) one true chord for each raw reading
gives \(s_0|Z_4|\) distinct elements of \(3G-2G\). If \(s_0\ge N/4\)
we are done. Otherwise (3) gives \(s_0|Z_2|\ge N^2/(2L)\) by Cauchy,
which is even stronger. This completes (1).


## 5. Arbitrary linear compensation and high moments

Assume \(M\le n^{2+o(1)}\). Take any fixed weights \(|w_x|\le1\),
not depending on the angles. For any subpower threshold,
\[
 \left|\left\{\gamma:\ \sup_{\alpha\in\mathbb T}
      \left|\sum_{x\in X}w_x e(\alpha x+\gamma f(x))\right|
                         \ge n^{1-o(1)}\right\}\right|
                    \le n^{-2+o(1)}.                               \tag{7}
\]
Indeed if the measure were at least \(n^{-2+\epsilon}\), use the
[projected high-set theorem, §1](original-projected-high-vertical-equivalence.md)
with lower reading \(x\), last reading \(f(x)\), \(b=2-\epsilon\).
On a single subset of \(n^{1-o(1)}\) roots its \(D_4\) would have
size at most \(n^{2-\epsilon+o(1)}\), contrary to (2), which still
applies after this thinning. The optimizing linear phase in (7)
need not have any regularity.

Likewise for each \(\epsilon>0\) and every sufficiently large
**fixed** \(s=s(\epsilon,C)\), the *normalized* joint moment
satisfies
\[
 \int_{\mathbb T^2}\left|n^{-1}\sum_{x\in X}
               e(\alpha x+\gamma f(x))\right|^{2s}\,d\alpha\,d\gamma
                    \le n^{-4+\epsilon}.                            \tag{8}
\]
Otherwise the monotone fixed-order collision exponents along a
diagonal subsequence would have supremum at most \(4-\epsilon\).
The first flattening in
[§2 there](original-projected-high-vertical-equivalence.md#2-two-flattenings-without-a-loss-for-the-lower-coordinates)
on the **joint** reading would put a translate of \(n^{1-o(1)}\)
true readings inside a set of doubling \(n^{o(1)}\) and size at most
\(n^{4-\epsilon+o(1)}\). Plünnecke–Ruzsa bounds its fivefold
difference set by \(n^{4-\epsilon+o(1)}\), contradicting (2).
Bounded weights are also allowed by absolute domination of the
equality expansion.

There is a relative version. Take any sufficiently large fixed
number \(s\) of independent variables \(x_i\) with possibly different
inputs as above and probability masses at most \(n^{-1+o(1)}\).
Write \(U=\sum_i L_i(x_i)\) with arbitrary integral affine maps
of polynomial height to an integer space of fixed dimension, and
\(W=\sum_i f_i(x_i)\) for the permitted cubics. Then for an
independent copy
\[
          \Pr(U=U',W=W')\le n^{-2+\epsilon}\Pr(U=U').               \tag{9}
\]
For completeness, by the subsequence criterion (7) gives for
some fixed \(\nu>0\) the bound \(n^{-2+\epsilon/2}\) at normalized
amplitude \(n^{-\nu}\); probability weights only require rescaling by
a subpower factor. Outside the union of these exceptional
\(\gamma\)-sets, the product of squared factors is at most
\(n^{-2\nu s}\), independently of the lower phases. Inside, its
integral over the lower phases is at most \(\Pr(U=U')\) by the
triangle inequality on the original equalities. This lower
collision probability is at least an inverse polynomial by the
range of \(U\), with exponent bounded independently of fixed \(s\).
Choose \(s\) large in terms of the height and dimension bounds as
well. This proves (9) by orthogonality. The affine, not quadratic,
restriction on the lower maps is essential to this application.

## 6. A varying number of freely retuned classes

Still at critical height, take the partition version above and
\(H\ge n^{1+\eta}\) with fixed \(\eta>0\); the partition is fixed
before seeing the angle. Write \(X_i\) for its nonempty classes.
For fixed \(|w_x|\le1\) we have
\[
 \boxed{\quad
 \left|\left\{\gamma:\ \sup_{\alpha\in\mathbb T}
       \sum_i\left|\sum_{x\in X_i}w_x e(\alpha x+\gamma f(x))\right|
                    \ge n^{1-o(1)}\right\}\right|
                      \le H^{-1} n^{o(1)} .\quad}                   \tag{10}
\]
All the class phases and the **common** linear phase can be
chosen after seeing \(\gamma\). For example one can retune
arbitrary phases on all residues modulo \(d\le n^{1-\eta}\)
at cost \(d\,n^{-2+o(1)}\) by taking \(H=2M/d\), reducing the
fixed margin slightly if needed. Using a separate formal basis
vector for each class in (7) would not prove this: the collision
exponents of that lower reading need not have bounded supremum.

Instead draw \(x\) uniformly and then draw \(y\) uniformly in
its class, including the diagonal. Let \(\mu\) be the probability
law of \((x-y,f(x)-f(y))\). For every \(\epsilon>0\) and all
sufficiently large fixed \(s\),
\[
                  \|\mu^{*s}\|_2^2\le H^{-2}n^\epsilon .            \tag{11}
\]
Otherwise pass to a subsequence with \(H=n^{\lambda+o(1)}\)
and fixed-order collision exponents of supremum at most
\(2\lambda-\epsilon\). As in (8), flattening supplies a host
of size at most \(H^2 n^{-\epsilon+o(1)}\), doubling \(n^{o(1)}\),
with some translate carrying \(\ge n^{-o(1)}\) of \(\mu\).
The same level argument works for probabilities, not just uniform
index weights: after extracting a heavy dyadic level and applying
Balog–Szemerédi–Gowers, condition on all but one independent draw
by averaging. Only polynomial joint height is needed here.

For each class fix a base \(y_i\) maximizing the number of
its \(x\)'s landing in this translate. Altogether at least
\(n^{1-o(1)}\) roots survive, by the exact weight \(1/(n|X_i|)\)
of a pair in class \(i\). Every genuine within-class chord on
these survivors is in the difference of the host with itself.
The partition variant of (1) on the survivors, still at critical
height and with a fixed positive margin in \(H\), now forces a
fixed fold of the host to have size at least \(H^2 n^{-o(1)}\).
This contradicts Plünnecke–Ruzsa and proves (11).

Finally, on the set in (10), weighted Cauchy gives for some
\(\alpha\)
\[
 J(\alpha,\gamma)=\frac1n\sum_i\frac1{|X_i|}
     \left|\sum_{x\in X_i}w_x e(\alpha x+\gamma f(x))\right|^2
                       \ge n^{-o(1)} .
\]
As a polynomial in the linear phase, \(J^s\) uses only
\(2\lfloor sH\rfloor+1\) possible frequencies, all multiples
of \(d\). By Cauchy and Parseval,
\(\int |J|^{2s}\,d\alpha\ge n^{-o(1)}/H\) on that set.
The double integral is bounded by (11), since each weighted
coefficient is dominated by the corresponding true probability
before convolution. Letting \(\epsilon\) be arbitrarily small
proves (10).

## 7. Calibration and next test

For \(f=x^3,\ X=t[1,n]\) with \(1\le t\le n\), the scalar eighth
moment is at least \(n^5/4\) by Cauchy on four-term sums. Scaling
does not change the count. Its **joint** fixed-fold support has
at most \(O_s(n^4)\) points by undoing the dilation, so the
exponent four in (2) and (8) cannot be increased in general.
One cannot demand (2) at arbitrary polynomial height: for example
encode \(x_i=i+B i^2+B^2 i^3+B^3 i^4,\ 1\le i\le n,\ B=5n^4\).
An equality of four raw sums fixes the multisets by reading the
digits and Newton's identities, so its cubic vertical difference is
always zero. The [finite audit](../experiments/original_zero_raw_four_chords.py)
checks the actual chord and projection identities and both controls;
it is not an asymptotic argument.

**The remaining issue is scalar.** The critical near-sixth
low-fold model can still have joint support of exponent four:
raw range \(n^{2+o(1)}\) times score range of fixed-fold
*cardinality* \(n^{2+o(1)}\). The useful next falsifiable test is to
force extra **score** growth in a dense complementary-\(D\) table
without assuming that \(D\) avoids its vertical differences.
In the saturated case one must allow about \(R\) scalar
multiples at a typical scale \(D\asymp n^2/R\). In particular
(5) must not be used on that stock without proof.
