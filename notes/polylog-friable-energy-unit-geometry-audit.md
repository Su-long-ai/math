# December 13 subexponential unit-equation claims: scope for smooth energy

2026-12-15 UTC · **Primary-source audit and conditional receiver.
No change to the unconditional target.**

The [December 13 Dave Goel manuscript, Thm. 1.1 and Cor. 1.2](https://hexagonmath.org/pdf/2612.01634v1)
claims a bound \(C(n,d,\epsilon)\exp(\epsilon r)\) for nondegenerate
unit equations (including arbitrary coefficient/coset data at the stated
degree). Its proof explicitly uses OpenAI's effective truncated Vojta
preprint. The latter is still listed in the [current release history](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md);
its [Lean family scope](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md)
and [effective comparator](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/EffectiveVojta.json)
document the actual registered claims. This is a source readback, not
our independent Lean build or a claim of referee acceptance. The Goel
paper leaves quantitative dependence on \(\epsilon\) open (Section 8.3).
The [second December 13 paper](https://hexagonmath.org/pdf/2612.01636v1)
also explicitly assumes the same Vojta input.

Let \(L=\log X\), \(y=L^{3/2}\), and \(N=\Psi(X,y)\).
For a fixed **nonzero** true gap \(h\), every representation
\(u-v=h\) gives \(u/h-v/h=1\) in a coset of a multiplicative
group of rank at most \(2\pi(y)\). There is no need to enlarge
the palette with the prime factors of \(h\) if the estimate
really allows arbitrary cosets. These two-variable solutions are
nondegenerate and the map from the literal ordered pair is
injective. Thus a **uniform** two-variable rational coset bound
\[
 \#\{\text{nondegenerate solutions in any rank-}r\text{ coset}\}
           \le \exp(O(r^{2/3}))
\]
would already imply \(r(h)\le X^{o(1)}\), uniformly in arbitrary
\(h\ne0\), and then \(E^+(\mathcal S(X,y))\le N^2+N^2X^{o(1)}
=X^{2/3+o(1)}\). A Goel-style estimate
\(\log C(2,1,\epsilon)=O(\epsilon^{-2})\) would suffice by
optimization. The actual fixed-\(\epsilon\) result does not give this:
\(r\asymp L^{3/2}/\log L\) substantially exceeds \(L\).
Choosing \(\epsilon\) depending on \(X\) without controlling the constant
does not justify any exponent. For the fixed palette one cannot simply discard primes dividing the
non-smooth gap. The correction below shows that enlarging a thinned
palette by those primes removes the need for coefficient uniformity.

The same limitation appears in Goel's contact compression (Lemma 2.5):
a fixed pruning parameter \(\delta\) can lose
\(\exp(-\Theta(\delta r))\), while the bound on contact weight
relative to minimum height grows like \(1/\delta\).
Taking \(\delta\) small enough for a power-scale loss here requires
growing fiber-power data in the subsequent Vojta argument. Computability
for each fixed geometric presentation is not a uniform bound for those
growing presentations or their exceptional sets.

A useful constraint on possible rank reductions is elementary:
the positive \(y\)-smooth points at height \(\le X\) in **any**
multiplicative coset of rank \(r=O(L)\) in \(\mathbb Q^\times\)
number at most \(X^{o(1)}\), uniformly for a fixed constant in
\(r=O(L)\). To prove it, fix the exponents at primes
\(p\le L^{1-\kappa}\) for a fixed \(0<\kappa<1\), at cost
\(\exp(O(L^{1-\kappa}\log L))=X^{o(1)}\).
In the remaining affine exponent subspace take at most \(r\)
coordinate pivots giving an injective projection. Their exponents
are nonnegative with sum at most \(K=L/((1-\kappa)\log L)\);
stars and bars costs at most \(\binom{r+\lfloor K\rfloor}{\lfloor K\rfloor}
=X^{o(1)}\). The argument also applies to the first-coordinate
projection of any multiplicative coset covering the normalized
solutions to a fixed gap, after multiplication by \(h\).
Therefore a genuine nonzero gap fiber of size \(X^\lambda\)
cannot be captured by \(X^{o(1)}\) rank-\(O(L)\) cosets;
it requires \(X^{\lambda-o(1)}\) of them. This is not an
assertion that there is no other algebraic parametrization.

An even more direct support obstruction does not depend on Goel's
rank loss. A prescribed set \(S\) with total log-prime mass
at most \(L^{1+a}\) can support at most \(X^{a+o(1)}\) positive
roots of height \(\le X\) with fixed valuations outside \(S\):
remove the same small coordinates, count at most
\(O(L^{1+a}/\log L)\) remaining allowed coordinates, and use
the same exponent total. Letting the small-prime exponent
\(\kappa\) tend to zero gives the stated bound (or trivial
\(X\) if \(a\ge1\)). For a fixed gap \(h\), outside the contact
support of the normalized pairs the valuations of each root
are those prescribed by \(h\). Hence a polynomial-size
subpopulation of size \(X^\lambda\) requires genuinely growing
union contact mass at least \(L^{1+\lambda-o(1)}\);
it cannot fit inside \(O(L)\) contacts even with a different
compression scheme.

Finally, [the sharp higher-abc statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/SharpHigherABC.lean)
has an exceptional hypersurface for four-term equations. Applying
it directly to separated primitive smooth roots sees height
\(\log X+O(1)\) but union radical of order \(4\log X\), so gives no
contradiction. Binomial powering gives longer identities of much
larger projective height and the same prime support, but their images
lie in a fixed proper subvariety; no argument supplied here excludes
that subvariety from the theorem's exceptional locus. Neither that
formal trick nor the new preprint currently proves this energy bound.


## A sharper conditional interface using one explicit Vojta tower

There is also a direct receiver that does not optimize any
\(\epsilon\)-dependent unit-equation constant. On
\(W_m=(\mathbb P^1)^m\) over \(\mathbb Q\) let \(D_m\) be the coordinate
\(0,1,\infty\) boundary. The log-canonical bundle is
\(\mathcal O(1,\ldots,1)\); take that same big bundle for the error,
tolerance \(1/2\), degree bound one, and prescribe additive
constant zero. Use standard product/Segre heights and integral model,
so all this data is fixed by \(m\), not by the gap or height.
The claimed effective Vojta theorem then gives a proper closed
exceptional subset \(Z_m\). Let \(d_m\) be the total degree of a
nonzero affine polynomial vanishing on its intersection with
\(\mathbb A^m\); such a polynomial exists, but no claimed quantitative
bound on this special \(d_m\) has been used.

Fix \(h\ne0\) and one literal \(g=\gcd(u,v)\mid h\) among pairs
\(u-v=h,\ X/2<u,v\le X\). Put \(P=u/h\). Its projective height is
at least \(\log(X/g)-O(1)\), because \(\gcd(u,h)=g\).
Any ordered \(m\)-tuple of these points has total height at least
\(m(\log(X/g)-O(1))\), whereas the once-truncated union contact is at
most \(\sum_{p\le y}\log p+\log |h|\ll L^{3/2}+L\); primes of
the fixed \(h\) are paid only once. The field is rational, so the
discriminant term is zero. If \(X/g\ge X^a\) for a fixed \(a>0\),
choose \(m=\lceil C\sqrt L/a\rceil\) with a sufficiently large
absolute \(C\). The inequality would fail for **every** point of
the literal Cartesian grid, so the entire grid lies in \(Z_m\).
A nonzero polynomial of total degree \(d_m\) cannot vanish on a
Cartesian grid with more than \(d_m\) choices in each coordinate
by repeated univariate interpolation. Thus there are at most
\(d_m\) pairs in this literal gcd sector. If \(X/g<X^a\) use
\(\Psi(X^a,y)\le X^{a/3+o(1)}\) instead, and there are at most
\(\tau(h)=X^{o(1)}\) gcd sectors.

Therefore \(\log d_m=o(m^2)\) **on this one explicit tower**,
together with the asserted Vojta inequality, would imply
\(r(h)\le X^{o(1)}\) and \(E^+(F_X)\le X^{2/3+o(1)}\).
For \(y\ll\log X\) and primitive height at least a fixed power of
\(X\), a fixed \(m\) already works, so no quantitative degree growth
is needed in that narrower conditional regime. The current effective
solver statement gives a partial recursive procedure with a proper
cut and prescribed constant; it does not supply the needed bound on
the cut degree as \(m\to\infty\). It is precisely that quantitative
interface, not mere computability or the fixed-multiplier theorem,
that remains open in this approach.


## A power-weighted palette improves the conditional threshold

Keep exactly the same product tower, with tolerance \(1/2\) as
above. There is a sufficient condition somewhat weaker than
\(\log d_m=o(m^2)\): any bound
\[
                          \log d_m=O(m^\kappa),\qquad \kappa<16/7          \tag{3}
\]
for this explicit family would imply the requested strict energy
exponent. This is conditional on the Vojta statement and on (3);
neither an algorithm for the exceptional locus nor finiteness
at each fixed dimension establishes (3).

Fix a real \(t>0\), \(t<1/24\), independently of \(X\).
In a literal nonzero-gap, fixed-gcd sector sample each prime
\(p\le y\) independently with probability \(p^{-t}\).
A genuine pair survives if all primes of its normalized roots
are sampled: its probability is
\(\operatorname{rad}((u/g)(v/g))^{-t}\ge X^{-2t}\).
Here the two roots and the gap have not changed, and no
independence between the survival of different pairs is assumed.
The sampled log-prime mass is \(O(y^{1-t})\) except with
probability \(\exp(-\Omega(y^{1-t}/\log y))=X^{-\omega(1)}\).
Indeed normalize each independent summand by \(\log y\);
their means sum to \(O(y^{1-t}/\log y)\) by the usual
prime-count bound and partial summation, and the exponential
Markov bound for independent variables in \([0,1]\) gives
the asserted tail. The bad event's maximum pair count
costs a negligible fraction of the survival expectation;
some good palette retains \(\gg X^{-2t}\) of the original
fixed-gcd fiber. The palette is **not** input data of the
Vojta statement; it only estimates the contact set.

If the primitive root height is at most \(X^\sigma\),
with fixed \(\sigma>0\), the sector count is at most
\(X^{\sigma/3+o(1)}\) by direct smooth counting.
Otherwise, \(m\) of size \(C_\sigma L^{1/2-(3/2)t}\)
suffices for the entire retained Cartesian grid to violate
Vojta (the shared gap contributes only \(O(L)\) to contact).
If \((1/2-(3/2)t)\kappa<1\), (3) implies \(d_m=X^{o(1)}\).
The interpolation argument then bounds every original
fixed-gcd fiber by \(X^{2t+o(1)}\), taking \(\sigma\) small
and summing the subpower gcd menu. Including the diagonal,
\(E(F_X)\le X^{2/3+2t+o(1)}\).
A choice with \(t<1/24\) exists exactly for every
\(\kappa<16/7\) (with room), proving the stated sufficient
condition. Taking the tolerance to be another fixed value
strictly between zero and one changes the upper-receiver
dimension constant, not this power trade; the particular
cut degrees need not agree across tolerances.

## A lower bound on the very same exceptional degrees at tolerance \(1/2\)

It is not safe to assume very small cut degree just because the
geometric family is simple. Any valid sequence of exceptional
polynomials for the above \(W_m,D_m\), the same heights, tolerance
\(1/2\), rational points, and prescribed constant zero must have
\[
                         \log d_m\gg \frac{m^2}{(\log(2m))^3}            \tag{4}
\]
for all sufficiently large \(m\). This conditional necessity
is also much stronger than a fixed-dimension computability claim
and still does **not** contradict the sufficient window (3).

First, for \(a>0\) and fixed \(0<\epsilon<1\), there is an
explicit bank of \(O_\epsilon(Q^2)\) rationals in a bounded
range, \(Q=X^{a/(2-\epsilon)}\), such that every rational
\(\alpha\in[1/2,2]\) has a center \(p'/q'\) in the bank with
\[
                   |\alpha-p'/q'|\le X^{-a}(q')^{-\epsilon}.
\]
Take the first continued-fraction convergent that qualifies.
If \(q'\le Q\), include it in the ordinary Farey portion.
Otherwise the preceding convergent \(p/q\) failed; the standard
continued-fraction error \(<1/(q q')\) gives
\(q'<Q^{2-\epsilon}/q^{1-\epsilon}\), in particular \(q<Q\).
Consecutive convergents have determinant of magnitude one.
Thus for each \(p,q\) the possible \(q'\)'s lie in at most
two classes modulo \(q\), giving
\(O(1+Q^{2-\epsilon}q^{\epsilon-2})\) choices of \(q'\)
and corresponding numerators. Summing over \(O(q)\)
previous numerators and all \(q<Q\) is \(O_\epsilon(Q^2)\).
Every rational eventually qualifies at its exact convergent.
The implicit constant is uniform in \(a\).

At the actual cutoff \(y=L^{3/2}\), split the odd primes
in \([y/10,y]\) into two disjoint near-equal palettes.
Each has \(B=(.45+o(1))y/\log y\) primes.
For \(k=\lfloor\log(X/2)/\log y\rfloor\), use every product
of \(k\) distinct primes from a given palette, times the
unique power of two that places it in \((X/2,X]\).
All ratios \(u/v\) of the two resulting shores are distinct:
the odd parts of their reduced numerators and denominators
recover the two disjoint-palette choices. Direct Stirling,
including \(k^2/B=o(k)\), gives
\[
 \log\binom Bk
  = k(\log(B/k)+1)+o(k)
  = L/3+\big(1+\log(.45)+o(1)\big)\frac{2L}{3\log L}.
\]
In particular the shore-pair ratio stock exceeds
\(\exp(2L/3+c_0 L/\log L)\) for a fixed \(c_0>0\).

Apply the bank with \(\epsilon=1/2\) and
\(a=1/2+\zeta\), \(\zeta=c_1/\log L>0\) sufficiently small.
Its size is \(O(\exp(2L/3+(4/3)c_1 L/\log L))\).
Some center \(p/q\) receives \(\exp(c_2 L/\log L)\)
distinct actual ratios. Delete the one equal to the center
if present. For their normalized projective coordinate
\(z=qu/(pv)\), put \(g=(qu,pv)\).
Its height is at least \(\log(Xq/(2g))\). The moving third
integer in the contact set satisfies
\[
          |qu-pv|/g\le X^{1/2-\zeta}q^{1/2}/g .
\]
Therefore half the coordinate height exceeds its log
contribution by at least \(\zeta L+\tfrac12\log g-O(1)\).
The shared palette and center primes cost only
\(O(L^{3/2}+L)\) once over the entire grid. For
\(m\ge C\sqrt L\log L\) with a sufficiently large fixed
constant, the grid is all exceptional. This forces
\(d_m\ge\exp(c_2 L/\log L)\) by polynomial interpolation.
Choose \(L=A m^2/(\log m)^2\) for each sufficiently large \(m\),
with sufficiently small fixed \(A>0\), to obtain (4).
No hypothesis on the gcd of an individual ratio is used
here, and the shift from the raw ratio to \(z\) changes
the points being tested, not \(W_m,D_m\) or its cut data.

## Correction (17 December): ordinary primitive S-units suffice after palette thinning

No theorem uniform in *coefficients* is needed here. Write \(U(s)\) for
the supremum, over sets \(S\) of at most \(s\) rational primes, of the
number of ordered coprime positive triples \(A+B=C\) on those primes.
Including the primes of one fixed sum or gap in \(S\) is cheap. The
[1988 Erdős–Stewart–Tijdeman conjecture, §2, p. 49](https://www.numdam.org/item/CM_1988__66_1_37_0.pdf#page=14)
asserts \(U(s)\le \exp(s^{2/3+\eta})\) for every fixed \(\eta>0\) and all
large \(s\). The **upper** direction in that paper ranges over arbitrary
sets of primes, not just initial segments. It is a conjecture, not an
input to any unconditional proof below.

**Finite transfer.** Fix a row of \(R>0\) pairs of positive \(y\)-smooth
integers \(a,b\le X\), all with the same \(a+b=m\) or all with the
same positive \(a-b=m\). Set \(L=\log X,\ y\le C L^{3/2}\). For any
fixed \(0<t<1/3\), sample each \(p\le y\) independently with probability
\(p^{-t}\). Let \(\mu=\sum_{p\le y}p^{-t}\ll_t y^{1-t}\) and
\(K=\lfloor 2\log X/\log 2\rfloor+\lceil2\mu\rceil\). For any one
pair, all primes of \(ab\) survive with probability
\(\operatorname{rad}(ab)^{-t}\ge X^{-2t}\). Conditional on that event
at most \(2\log X/\log 2\) primes have been forced, and the expected
number of other sampled primes is at most \(\mu\). By Markov, with
conditional probability at least \(1/2\) the sampled set has at most
\(K\) primes. Summing the indicators, some single sample of size at most
\(K\) retains at least \(RX^{-2t}/2\) row pairs. No assumption about
independence between different pairs is made.

Adjoin **all** prime divisors of \(m\), including those exceeding \(y\).
Their number is \(O(L)\), since \(m\le2X\). If \(g=(a,b)\), then in
the sum row the triples are \((a/g,b/g,m/g)\), and in the difference
row they are \((b/g,m/g,a/g)\). They are coprime positive ordinary
solutions, on a *single* prime set for this row. The marked coordinate
\(m/g\) fixes \(g\) because \(m\) is fixed, so both maps are injective
even across different gcds. Adjoining the prime divisors of a fixed
shift and dividing by the gcd already occur in the proof of EST
Theorem 4; thinning is what improves the exponent here. Hence, for a constant \(C'_{t,C}>0\),
\[
           R\le 2X^{2t}\,
              U\!\left(\left\lceil C'_{t,C}
                           (L+L^{(3/2)(1-t)})\right\rceil\right).       \tag{5}
\]
This bound is uniform in the actual sum or nonzero difference. The
[finite replay](../experiments/polylog_friable_unit_palette.mjs)
checks the conditional sampling and the primitive maps on real rows.

**Conditional consequences and the obstruction.**
If \(\log U(s)\ll s^\theta\) for a fixed \(2/3<\theta<16/23\),
choose
\[
                  1-\frac{2}{3\theta}<t<\frac1{24}.
\]
Then the argument of the exponential in (5) is \(o(L)\), so
\(R\le X^{2t+o(1)}\). Since \(\sum_m r_+(m)=N^2\), the true energy
is at most \(N^2\sup_m r_+(m)\le X^{2/3+2t+o(1)}\), a fixed saving
below \(3/4\). More strongly, **under the ordinary EST upper
conjecture**, for each arbitrarily small fixed \(t>0\) one may choose
\(\eta>0\) with \((3/2)(1-t)(2/3+\eta)<1\). Hence \(R\le X^{2t+o(1)}\)
for every such fixed \(t\); since it is arbitrarily small, uniformly
\(R\le X^{o(1)}\) and \(E\le X^{2/3+o(1)}\).
All choices are fixed before \(X\) tends to infinity. In fact at this
conditional endpoint, rowwise Cauchy gives the coefficient-uniform
estimate for arbitrary complex weights on the original stock:
\[
 \int_0^1\left|\sum_n c_n e(n\alpha)\right|^4d\alpha
 \le (\sup_m r_+(m))\left(\sum_n|c_n|^2\right)^2
 \le X^{o(1)}\left(\sum_n|c_n|^2\right)^2.
\]

Conversely, failure of S01 would give, for every fixed
\(2/3<\gamma<16/23\), arbitrarily
large prime sets of size \(s\) with \(\log U(s)\ge s^\gamma\)
already witnessed by actual retained pairs in *one* row. Indeed failure
supplies rows of size \(X^{1/12-o(1)}\) from \(E/N^2\); choose
\(t<1/24\) close enough that \((3/2)(1-t)\gamma<1\).
Their retained logarithmic count is \(\gg_t L\), while \(s^\gamma=o(L)\).
The prime sets can if necessary be padded to size of order
\(L^{(3/2)(1-t)}\). This would exceed the conjectural \(2/3+\eta\)
for small fixed \(\eta\). For scale, [Konyagin–Soundararajan,
Theorem 1](https://arxiv.org/abs/math/0604453) gives an unconditional
construction with exponent \(2-\sqrt2-\epsilon\), **not** this
counterfactual exponent. Neither a new unconditional S-unit lower bound
nor the missing S01 upper bound follows from the transfer.
