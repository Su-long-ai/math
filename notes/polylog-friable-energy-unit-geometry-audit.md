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
does not justify any exponent. A bound only for the unit-group equation
with no coefficient/coset uniformity is not sufficient for arbitrary
non-smooth gaps.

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
