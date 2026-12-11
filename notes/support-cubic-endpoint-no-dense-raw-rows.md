# No dense raw AP does not give a fixed power below the fifth scale

This is a **lower-bound family on actual original scalar cubic
octets**, not a counterexample to the desired upper \(M^{o(1)}n^5\).
In particular it does not settle the stricter raw-Sidon question.

For a finite \(A\subset\mathbb Z\), let \(T_{\rm pr}(A)\) count
ordered solutions of
\[
 x_1^3+x_2^3+x_3^3+x_4^3=x_5^3+x_6^3+x_7^3+x_8^3
\]
with all eight original roots distinct. There is a sequence of
alphabets \(A\) with \(|A|=n\to\infty,\ \max A\asymp n^2\),
such that

* \(A\) has no nontrivial raw three-term progression;
* both \(\gcd A=1\) and the gcd of \(\{x^3-y^3:x,y\in A\}\)
  are 1;
* \(T_{\rm pr}(A)\ge n^5\exp(-O(\sqrt{\log n}))\).

The alphabets consist of two equal-size actual populations, **each**
of which individually supplies that order of proper moment. Neither
is a sparse height-setting padding set. By the
[Kelley–Meka theorem](https://arxiv.org/abs/2302.05537), for any
physical raw AP \(P\) of \(H\) terms, with **any** integer step, the
pullback of \(A\cap P\) to \([1,H]\) is still 3AP-free. Hence
\[
      |A\cap P|/H\ \le\ \exp(-c(\log H)^\beta)
\]
for some absolute \(\beta>0\) when \(H\) is sufficiently large.
In particular no raw AP of length at least \(n^\alpha\) has constant
density, for any fixed \(\alpha>0\). This covers \(\alpha=1/3+\eta\)
in either raw pitch convention.

## 1. The two active blocks

Use the elementary Behrend construction: fix \(d\) digits from
\([0,k-1]\), with radix \(2k\), and take a largest level of their
squared Euclidean norm. There are at most \(1+d(k-1)^2\) levels
and \(k^d\) digit words. Equality \(x+z=2y\) has no carry, so the
digit vectors would be collinear with their equal-norm middle
point between two others; strict convexity of the squared norm
then gives equality of the three vectors. Taking \(d\asymp
\sqrt{\log N}\) yields a 3AP-free set of size
\(m\ge N\exp(-C\sqrt{\log N})\) in \([0,N]\). Translate its minimum
to zero, multiply by 5 and add 1. With a constant enlargement of
\(N\), this gives \(B\subset[1,N]\), \(B\equiv1\pmod5\),
\(1\in B\), and \(\max B\asymp N\) after replacing \(N\) by the
actual maximum. All the lower cardinality bounds remain valid.

The actual cube score of an ordered quartet of \(B\) occupies
\(O(N^3)\) integer values. By Cauchy with the **full genuine**
\(m^4\) quartet mass,
\[
                  T_8(B)\gg m^8/N^3.
\]
Words with any repeated physical root cost
\(O(m T_6(B))\), including repeats with the same sign: the grouped
root contributes either a constant \(m\), or a sum at twice the
angle bounded pointwise by \(m\), leaving the absolute sixth
power. On the actual interval \([1,N]\), the classical fourth
moment divisor bound and Hua's eighth-moment lemma give
\(T_6(B)\le T_6([1,N])\le
\sqrt{T_4([1,N])T_8([1,N])}\ll_\epsilon N^{7/2+\epsilon}\).
These are the ordinary scalar pure-cube moments, not a planar
restriction inequality. Since \(m=N^{1-o(1)}\), the repetitions
are power-small, and
\[
                   T_{\rm pr}(B)\gg m^8/N^3.                  \tag{1}
\]

Write \(X=m^2/N\) and choose \(D\in[X,2X]\), \(D\equiv1\pmod5\).
Define
\[
                         A=DB\ \dot\cup\ (D+1)B.             \tag{2}
\]
The colors of these disjoint blocks modulo 5 are 1 and 2.
A three-term progression in the two colors must be monochromatic:
none of the nonconstant choices from \(\{1,2\}\) satisfies
\(a+c=2b\pmod5\). In each of the two colors pull back by its
own exact dilation; there is no nontrivial progression.
Both \(D,D+1\) themselves belong to \(A\), giving raw gcd 1.
The physical height in (2) is comparable to \(m^2\), since
\(\max B=N\). Each block preserves (1) exactly by homogeneity
of the cubic; in particular both supply proper, not just
diagonal, octets. Neither block has to contribute mixed-block
octets for the lower bound.

## 2. Primitive score differences as well

Let \(g_B=\gcd\{b^3-1:b\in B\}\), positive once \(B\) has at
least two roots. Within the two blocks, compare the endpoints
to the roots \(D,D+1\). Since \(D,D+1\) are coprime, the full
score-difference gcd divides \(g_B\). Comparing those two roots
also makes it divide \(3D^2+3D+1\). We can ensure
\(\gcd(g_B,3D^2+3D+1)=1\) with the same size \(D\) and color.

To see this, impose \(D\equiv0\pmod p\) at each \(p\mid g_B\)
below \(c\log m\), except \(p=5\) at which the original
\(D\equiv1\pmod5\) is safe. By the elementary Chebyshev estimate
for the product of primes, the resulting CRT step is
\(Q_0\le m^{1/4}\) with sufficiently small fixed \(c>0\).
The other primes dividing \(g_B\ll N^3\) number
\(O(\log m/\log\log m)\), and each removes at most two classes
from the \(D\)-progression. The absolute removed fraction there
is at most
\[
 \sum_{\substack{p\mid g_B\\p>c\log m}}
     \left(2/p+O(Q_0/X)\right) =o(1).
\]
There are \(\gg X/Q_0\) such candidates to begin with. This
chooses an actual primitive-score alphabet of critical height,
without adjoining any one-off root.

## 3. Quantitative obstruction even to a power-density hypothesis

Fix \(0<\sigma<\min(\alpha,1)\). On the same full Behrend population
\(B\), retain every root other than 1 independently with probability
\(\rho=|B|^{-\sigma/(1+\sigma)}\), forcing retention of 1.
Let \(B'\) be the resulting set. With probability \(1-N^{-C_1}\)
for any prescribed \(C_1\), one has
\[
 \begin{split}
  m'=|B'|&\asymp \rho |B|,\\
  |B'\cap I|&\le 2\rho |I|+C_2\log N
        \quad\text{for every integer AP }I\subset[1,N].
 \end{split}                                                  \tag{3}
\]
This is a Chernoff bound and a union over a polynomial number
of relevant progressions; take \(C_2\) sufficiently large.
For the height it is also harmless to force retention of
\(\max B=N\): this adds at most one to (3) and can only
increase survival probabilities. In fact some sample satisfying
(3) retains
\[
                   T_{\rm pr}(B')\gg \rho^8\,|B|^8/N^3.        \tag{4}
\]
The expectation follows from (1) for eight **distinct** roots.
The contribution from bad samples is at most \(|B|^8 N^{-C_1}\),
negligible compared to that expectation. No variance assumption
on the underlying cube octets is required for existence.

Apply (2) to this realized \(B'\), with \(X=(m')^2/N\); it is
polynomially large since \(\sigma<1\), so the elementary
primitive choice of \(D\) still works (take \(c\) small enough
that \(Q_0=o(X)\)). For any raw AP \(P\) with \(H\ge
n^\alpha\) terms, intersecting its positions with multiples of
\(D\) or \(D+1\), dividing and intersecting \([1,N]\) gives a
new integer progression of length at most \(H\), or the empty
set or a singleton. Thus (3) bounds the true raw occupancy by
\(4\rho H+O(\log N)=O(n^{-\sigma}H)\).
Equation (4) on the same physical input gives proper moment
\[
 T_{\rm pr}(A)\ge n^{5-3\sigma}\exp(-O_\sigma(\sqrt{\log n})).
\]
Therefore a purported power gain **strictly larger than**
\(3\sigma\) cannot follow just from an \(O(n^{-\sigma})\)
density cap on all raw APs longer than \(n^\alpha\).
This does not contradict a smaller gain, let alone \(Ln^5\).

### Matching whole-moment upper on this Bernoulli model

This is a benchmark for the random model, not for every fixed
power-cold raw input. For independently retaining any fixed
population inside \([1,N]\) with probability \(\rho\),
\[
           \mathbb E\,T_8(B')\ll_\epsilon
             N^\epsilon\big[(\rho N)^4+\rho^8N^5\big],
           \qquad \rho N\ge1.                                \tag{5}
\]
Classify a true original word by its number \(r\) of distinct
physical labels. A class of equal labels contributes to the
single-angle integral one \(F_N(c t)\) with integer \(c\), or
\(N\) if its signed coefficient \(c\) vanishes. Dropping the
inter-class inequalities is safe on the upper side. For
\(c\ne0\), its \(L^s\) moment is exactly that of \(F_N\); Hölder
handles any pattern of these multipliers. The full ambient scalar
bounds are \(T_2=N,\ T_4\ll LN^2,\ T_6\ll LN^{7/2},\
T_8\ll LN^5\), and intermediate moments follow by interpolation.
Thus the number of ambient octets at \(r=8\) is \(LN^5\); at
\(r=7\) it is at most \(LN^{9/2}\) (the worst case is one canceled
pair, a factor \(N T_6\)); at \(r=6,5\) it is \(LN^4\)
(the worst cases are two canceled pairs or three canceled pairs
respectively); \(r\le4\) is at most \(O(N^r)\). Weight by
\(\rho^r\). The \(r=7\) term \(\rho^7 N^{9/2}\) is at most
the sum of the two displayed terms (for \(\rho\ge N^{-1/4}\)
compare it to \(\rho^8N^5\), otherwise to \((\rho N)^4\)).
The \(r=5,6\) terms are at most \((\rho N)^4\).

For completeness the proper lower in (4) can also be made to
hold with probability \(1-o(1)\) before forcing any anchor
retention. For a proper ambient word, prescribe \(j\) of its
real root values in another proper word. Fourier orthogonality
and the same ambient moment estimates bound the numbers of
remaining choices (over all assignments to slots), for \(j=1\)
through 8 respectively, by
\[
    L\,N^{17/4},\ L\,N^{7/2},\ L\,N^{11/4},\ L\,N^2,\
    L\,N^{3/2},\ L,\ O(1),\ O(1).
\]
For \(j=6\) this uses the physical binary divisor bound, since
the last two distinct **positive** roots cannot realize a
centred cancellation. Prescribed equalities between the
two words count their intersection, not an additional mask
inside one word. For one proper word the covariance with an
independent disjoint word is zero; for overlap of \(j\) distinct
roots it is at most \(\rho^{16-j}\). If \(a_j\) denotes the
displayed exponents and \(C=T_{\rm pr}(B)\ge N^{5-o(1)}\), then
\[
 {\operatorname{Var}(T_{\rm pr}(B'))\over
                  (\mathbb E T_{\rm pr}(B'))^2}
          \ll N^{o(1)}\sum_{j=1}^8 \rho^{-j}N^{a_j-5}.
\]
Each term is power-small for \(\rho=N^{-t+o(1)}\) with
\(0\le t<1/2\), covering all \(0<\sigma<1\) above. Restoring
the two forced anchors only increases the proper count, and
changes the upper in (5) by at most an absolute factor and
constant, by the \(L^8\) triangle inequality.

The actual two-block union similarly has \(T_8(A)\le
2^8T_8(B')\) by the \(L^8\) triangle inequality and integer
dilation invariance, even when the pitches are picked later
to enforce primitive score. Thus the same power-cold sample
can be taken with
\[
 n^{5-3\sigma-o(1)}\le T_{\rm pr}(A)\le T_8(A)
       \le n^{o(1)}(n^4+n^{5-3\sigma}).
\]
The proper lower may of course be below the whole diagonal
when \(\sigma>1/3\). None of this random calculation is a
supremum estimate over cold deterministic alphabets.

## 4. What this leaves open

This is not a low-raw-energy construction. In each block,
\(E_2^{\rm raw}(B)\gg m^4/N=m^{3-o(1)}\), by the true
additive Cauchy–Schwarz bound. In the power-thinned case the
same complementary lower is \(\gg n^{3-\sigma-o(1)}\).
The results therefore separate **long raw row absence** from
a near-minimal raw additive energy assumption such as true
Sidonicity. The latter still needs its own upper bound or a
different obstruction.

Two apparent external transfers do not answer that case.
[Wooley's subconvex set hypothesis, Definition 1.1(a)](https://arxiv.org/html/2508.13384#S1)
requires raw \(L^p\) mass \(\ll M^{-1+\epsilon}n^p\) for \(p<2\),
which he notes already forces a near-dense raw alphabet.
More specifically if \(E_2^{\rm raw}\ll Ln^2\), interpolation
between \(L^p,L^2,L^4\) gives raw \(L^p\) mass at least
\(L^{-1}n^{p/2}\), not the required upper at \(M\asymp n^2\).
[Croot–Mao–Pohoata–Sheffer–Yip, §1.3](https://arxiv.org/html/2606.17487v1#S1.SS3)
study the numerical size of subsets of cubes with **already
bounded** three-score multiplicity; this hypothesis is about
the image, not a Sidon or 3AP-free raw alphabet. Likewise the
higher energies of [Shkredov, §2](https://arxiv.org/html/2103.14670#S2)
are powers of single differences, not the four-fold score-sum
convolution here. None of these theorems implies that the
physical Sidon middle branch is small.


## 5. A receiver for an independently supplied score progression

This is a separate positive implication of a raw-cold or raw-Sidon
hypothesis; it does not supply a score progression. For **any**
fixed cubic \(f\), if \(I=b+q[1,W]\) is an actual score progression,
then \(\{a\in A:f(a)\in I\}\) lies in \(L\) actual raw APs, each
with \(O_f(1+W^{1/3})\) terms. In the nonpure case the length is
\(O_f(1+W^{1/3}q^{-1/6})\). A singleton is immediate and when
two score labels are in range \(q\) is automatically
polynomial-height.

Indeed the real preimage of the containing interval has at most
three monotone pieces, each of length \(O_f((qW)^{1/3})\).
For the length bound one can take four equally spaced points in
one piece: their third finite difference is six times the cubic
leading coefficient times the cube of the spacing, and is
\(O(qW)\) as all four values lie in the containing interval.
For every pure-cube local factor \(p^h\Vert q\), if the score
target is zero mod \(p^h\) the raw pitch is at least
\(p^{\lceil h/3\rceil}\). Otherwise a live score target has
valuation \(3e<h\); divide by that power and restore the
unit-root classes to obtain pitch \(p^{h-2e}\ge p^{h/3}\).
The fixed integral depression reduces a shifted pure cubic
to this argument (intersect raw APs with the fixed lattice
before pulling back). In the nonpure case the
[uniform half-depth root covering](https://github.com/Su-long-ai/math/blob/964349c8/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#remove-the-squarefree-restriction-for-every-fixed-cubic)
gives pitch at least \(p^{h/2-O_f(1)}\), with losses confined
to the fixed bad primes. There are \(L\) joint CRT classes.
Intersect with the real preimage intervals **on the same
physical roots** and divide interval length by the respective
minimum pitches. This proves the raw AP cover.

As a consequence if every raw AP of length at least \(H_0\) has
\(A\)-density at most \(\rho\), the root occupancy of \(I\) is
\(\ll L\rho(H_0+W^{1/3})\): one can pad a shorter raw AP to
length \(H_0\) without changing its step. For a true raw Sidon
alphabet, a raw AP of length \(H\) contains only
\(O(1+\sqrt H)\) roots, by distinct nonzero differences.
The resulting score occupancy is \(L(1+W^{1/6})\).
More generally let \(E_{\rm raw}=\sum_d r_{A-A}(d)^2\).
On a union of \(J\) supplied score APs of total length \(W\), assign
physical roots disjointly to the actual raw AP cells of the
covers. If a cell has \(m_i\) roots on \(D_i\) terms, its raw
energy is \(\gg m_i^4/D_i\). Sum these energies (they are actual
nonnegative subsets of the starting raw energy) and use Hölder:
\[
     \#\{\text{retained roots}\}
        \ll E_{\rm raw}^{1/4}\left(\sum_i D_i^{1/3}\right)^{3/4}
        \ll L E_{\rm raw}^{1/4}J^{2/3}W^{1/12}.
\]
In particular near-minimal \(E_{\rm raw}\le Ln^2\) allows
only \(Ln^{3/4}\) real roots in one score AP of length \(n^3\).
This transfers a *supplied* compact score host back to the raw
obstruction. It gives no restriction on a generic adaptive
score fit lacking the short-AP cover.

The exact gap in trying to globalize this by raw row counting
alone is not only an issue of saving logarithms. A four-score
window of length \(W\sim n^2\), at step 1 and true maximal raw
magnitude \(D\asymp n^2\), leaves a last-root real interval of
width \(O(W/D^2)\asymp n^{-2}\) for each first-three-root
physical packet. Even strict Sidonicity does not make a
singleton interval contain less than one root.
The existing \(Ln^3\) whole-four-score bound includes the
aggregate price of exactly these singleton tests; applying a
long-row density factor there would be false reasoning.

## 6. The same endpoint evades bounded-degree raw **and score** charts

The random thinning in §3 can be required to satisfy a strictly
stronger uniform condition than coldness on integer progressions.
Fix \(d\). A chart of length \(H\) is \(P(t)\), \(1\le t\le H\),
where \(P\) is any nonconstant polynomial of degree \(\le d\).
A raw hit is an actual \(b=P(t)\), a scalar hit is an actual
\(b^3=P(t)\). The counts refer to distinct \(b\)'s; each selected
raw root can be assigned at most one genuine index as in the
[higher-difference row test](https://github.com/Su-long-ai/math/blob/55c369e8/checkpoints/original-arbitrary-pitch-raw-rows-scalar-fourth-test.md#a-genuine-curved-row-extension-with-no-shared-polynomial).

For \(H\le N^3\), charts with at least \(d+1\) candidate roots
\(b\in[1,N]\) can be listed via \(d+1\) true pairs \((t,b)\).
The corresponding \(d+1\) ordinates \(b\) or \(b^3\) determine
the chart uniquely by interpolation, even if its coefficients
were initially arbitrary real numbers. The family of actual
candidate sets is therefore polynomial in \(N\) for fixed \(d\);
each candidate set has at most \(H\) roots (a positive cube
root is single-valued). Lower-hit charts have bounded occupancy.
A uniform Chernoff union bound now gives
\[
         \#\{\text{retained roots on a chart}\}
                  \le 2\rho H+O_d(\log N)
\]
with arbitrarily high polynomial confidence, in the same draw
as both the moment and AP statements from §3. For \(H>N^3\)
the claim holds trivially by cardinality in the range of
\(\rho\) used there. The same reasoning even permits real
rational-function charts of numerator and denominator degrees
\(\le d\), away from poles: \(2d+1\) distinct regular knots
determine such a function, since cross-multiplication gives a
polynomial difference of degree at most \(2d\).

After the true primitive two-pitch construction, pull the raw
chart back using \(P(t)/D\) or \(P(t)/(D+1)\); for the literal
score chart use \(P(t)/D^3\) or \(P(t)/(D+1)^3\).
These are still charts in the already uniformly controlled
family. Thus for every fixed \(d,\alpha>0\) and
\(\rho=\exp(-\sqrt{\log N})\), the critical primitive final
alphabet still has \(n^{5-o(1)}\) proper octets but has \(o(1)\)
density on **all** such raw or score charts of \(H\ge n^\alpha\),
including charts selected after observing it. The power-cold
alternative of §3 gives \(O_d(n^{-\sigma})\) chart density
and \(n^{5-3\sigma-o(1)}\) proper words for \(\sigma<\alpha\).
There is no exotic-height chart loophole in this obstruction,
but there is also no fixed-power excess above \(n^5\).

## Verified physical regressions

[GitHub Actions 48836266871, job 150163761358](https://github.com/Su-long-ai/math/actions/runs/48836266871/job/150163761358)
ran the [exact checked source](https://github.com/Su-long-ai/math/blob/3686c43df599e3db32991c62e876ab005cbc2794/experiments/support_ap_cold_primitive_cubic_endpoint.js).
It exhaustively confirmed no raw 3AP and raw/score primitiveness
on a 260-root two-block Behrend fixture. An independent actual
finite witness, also with no raw 3AP and primitive after the
two-pitch construction, has
\[
       1^3+111^3+261^3+446^3=6^3+16^3+21^3+476^3.
\]
At pitches \(6,7\) each active block contributes 1,152 proper
ordered solutions. The exact union has 1,300,720 ordered words
and 2,304 proper words. The finite fixtures verify the arithmetic
and physical-slot conditions, not the asymptotic exponents.
