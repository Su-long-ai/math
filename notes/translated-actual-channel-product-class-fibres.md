# Many translated endpoint channels with thin product classes

**Exact fibre bound in one actual endpoint variable, not the unrestricted
energy bound.** At a supplied real horizontal \(h\), the virtual
quadratic field controls the squareclass of any product of distinctly
translated A/B channels. This is the forward counterpart of the
[multiquadratic determinant in the reverse variable](reverse-actual-endpoint-class-rank.md):
here a factor of degree at most two is always available in the
*same* quadratic field. No unknown elliptic rank or quartic class
group estimate is needed.

Use \(f(X)=X^3+kX,\ h,d\ne0\) and the genuine
[A/B channels](actual-endpoint-two-prime-channels.md).
All initial integer heights, and the heights of the individual
supplied shifts, are bounded by \(M^{C_0}\) for some fixed \(C_0\).

## 1. The pole separates all integer translates

Require a prime \(\pi>3\) with \(v_\pi(h)>v_\pi(d)\).
This is an intrinsic prune: at fixed \(d\), all excluded
integers \(h\ne0\) of polynomial height consist of a sign,
a divisor of the prime-to-6 part of \(d\), and powers of 2 and 3.
There are \(M^\eta\) such \(h\)'s. At fixed \(d,h\) one
actual root and the nonzero three-pair-sum product give
\(M^\eta n\) true blocks, with all true marks divisor-attached.
Fixing the other whole block first, the deletion costs
\(M^\eta n^5\) in the original mixed count (or \(M^\eta n^5/P\)
when the other block supplies the true marks). For \(a<\delta\)
with slack this is negligible at \(T/P\), before either
smaller lock is formed.

Let \(z+w=h,\ zw=(h^3+kh-d)/(3h)\) be the virtual pair,
and extend \(v_\pi\) to an algebraic closure. The product has
negative valuation and the sum positive, so both endpoints have
the same negative valuation \(v_\pi(z)=v_\pi(w)\) and
\(w/z\) reduces to \(-1\). If \(f(u)=f(z)\) or \(f(w)\),
then \(v_\pi(u)=v_\pi(z)\). Dividing the equation by \(z^3\)
shows that the three respective residues of \(u/z\) are the
three roots of \(t^3=1\) or \(t^3=-1\): both reduced cubics
are separable, and the two triples disjoint. Thus all six
inverse roots are distinct, and **the difference of any two
distinct ones has negative valuation**. In particular it
cannot equal a rational integer.

Take distinct integer shifts \(t_1,\ldots,t_L\); the roots of
\(A(h,X+t_i),B(h,X+t_i)\) are two and four of the six
inverse roots translated by \(-t_i\). All these \(2L\)
polynomials are squarefree and pairwise coprime over the
algebraic closure. The argument even shows none can vanish
at any integer \(X\). The shifts need not be selected by
genericity or an adaptive avoidance rule.

## 2. Thinness of every fixed product class

Choose any nonempty subset of the \(2L\) polynomials and
let \(F(X)\) be its product. If \(L\) is bounded, every
prescribed rational squareclass of \(F(x)\) has only
\[
                         O_{L,C_0,\eta}(M^\eta)                 \tag{1}
\]
integer actual endpoints \(x\) of polynomial height.
Only a constant number of independent binary norms are used,
irrespective of the degree of \(F(X)\).

In detail, work over \(K=\mathbb Q(z,w)\) of degree at most two.
At each selected shift, \(A/3h\) factors as two linear
forms \(X+t_i-z,\ X+t_i-w\); \(B/(3h)^2\) factors as two
quadratics
\[
 F_z(X+t_i),\ F_w(X+t_i),\quad F_z(U)=U^2+zU+z^2+k.
\]
Multiplying each by \((3h)^2\) gives coefficients in
\(\mathcal O_K\). All individual coefficient and evaluation norms
have polynomial height with exponents independent of \(L\).
If a \(B\) is selected, inspect just one of its two scaled
quadratic factors. If none is selected, inspect the two scaled
linear factors of any one selected \(A\).
Each inspected factor is coprime to all other scaled factors
as a polynomial. Outside the rational primes dividing the
norms of its relevant resultants, the coefficient clearers,
and the given class representative of \(F(x)\), its value has
even ideal valuation. For otherwise it is the unique factor
contributing at that prime ideal and the specified product
has odd valuation. A realized rational class representative
is automatically of height at most \(M^{O_{C_0}(L)}\).
The ideal parity profile of each inspected value thus has
only \(M^\eta\) possibilities when \(L\) is bounded.
For each fixed such parity profile there are \(M^\eta\)
possible element squareclasses in \(K\): the unit square quotient
has bounded size in degree two, and \(\mathrm{Cl}(K)[2]\)
is bounded by quadratic genus theory. The discriminant
of \(K\) has polynomial height. This is precisely the
[fixed-height class mechanism](endpoint-conjugate-norm-and-odd-classes.md#2-fixing-h-two-endpoint-channels-take-any-single-squareclass-only-thinly-in-x),
applied to these actual factors rather than the whole product.

With a chosen quadratic factor, complete its square.
The coefficient \(3z^2+4k\) is nonzero (already by its
negative pole valuation), so at fixed \(K\)-class the result
is a nonzero inhomogeneous binary norm. With the pair of
linear factors, their two exact values differ by the fixed
nonzero \((3h)^2(w-z)\); writing each value as a class
representative times a square gives the same norm bound.
The needed representatives can be one realized value per
inspected factor class, thus of polynomial height even
though the prescribed class of the *whole* product may be
taller. Counting integral ideal divisors and logarithmically
packed units in a field of degree at most four gives
\(M^\eta\) actual \(x\)'s per choice, as in the linked proof.
This establishes (1), uniformly over the bounded number of
translates, even if the shifts depend on the entire known first block.

## 3. A controlled sublogarithmic number of true shifts

One can take \(L\le(\log M)^\zeta\) for a sufficiently
small fixed \(0<\zeta<1\). The same proof bounds the
fibre in (1) by \(M^{C_1\zeta+\eta}\), with \(C_1\)
depending on the individual height exponent, not on
\(\zeta\). Indeed a selected factor's squarefree ideal
divisor itself has norm at most \(M^{C_2}\), so it uses
at most \(D\ll_{C_0}\log M/\log\log M\) prime ideals.
The total allowed support, even including **all** pairwise
resultant norms and an extra source mask of height
\(M^{O_{C_0}(L^2)}\), has at most
\[
                   K'\ll_{C_0}
                     L^2\log M/\log\log M
\]
prime ideals by the same product bound. Prime ideals in a
degree-two field have at most two possible occurrences above
any rational prime; the product of the smallest \(j\) distinct
prime-ideal norms is \(\exp(\gg j\log(2j))\), which suffices.
Therefore
\[
             \sum_{j\le D}\binom{K'}{j}
                   \le \exp(O_{C_0}(D(1+\log L)))
                   \le M^{C_3\zeta+o(1)}.
\]
If the available support is smaller than \(2D\), use
\(2^{K'}=M^{o(1)}\) instead. The bound counts the
**actual bounded-height parity divisor**, not all classes
one could build in a much taller product. There are at
most two selected factors; after parity selection the
quadratic genus and binary norm losses are subpower as
before.

More generally, for any supplied support of this same
height and any given squarefree \(e_0\le n^\tau\),
suppose the odd primes of \(F(x)\) outside the supplied
support are all in \(e_0\). We need not enumerate a
complete rational class of \(F(x)\): add \(e_0\) to
the known support of the selected factor(s) in the
preceding proof. It gives \(M^{C_1\zeta+\eta}\) possible
\(x\)'s for that \(e_0\). Enumerating the integer outside
odd part at most \(n^\tau\) thus costs only the factor
\(n^\tau\) in addition. All original heights are still
polynomial, since an individual tag at one shift, not
the complete product, is used as a norm representative.

## 4. Use of the true top atom at the q-only lock

In the positive acquired-scale bins of the
[ordered q lock](locked-q-native-cross-value-transport.md#1-true-product-weights-and-the-two-sparse-codes),
the old shared-\(x\)/shared-\(u\) cuts give a power-small
atom \(n^{-\theta}\) for either designated actual top
role, after making the intrinsic pole prune above.
Fix the whole true source block. It may supply \(L\)
genuine shifts, for example \(t_j=j(x_1-u_1)/q\) using
its own actual top crossed length (all distinct and of
size \(O(LM/Q)\) in fixed cubic normalization).
For a single nonempty subset of channels, the probability
of the small outside odd event in §3 is
\[
                     \ll M^{C_1\zeta+\eta} n^{\tau-\theta}.
\]
For \(n\ge M^\sigma\), choose \(\zeta,\tau\) sufficiently
small that \(C_1\zeta/\sigma+\tau<\theta\).
The number \(2^{2L}\) of subsets is subpower, so all
nonempty subset products have fresh odd part \(>n^\tau\)
outside any supplied source-only mask of the stated height.
The source masked data may include every pairwise resultant;
then even the individual selected supports are disjoint
against every other raw shifted channel at this receiver.
This holds in the actual acquired \(T/(P^2Q^2)\)-scale
eight-distinct branch if it survives, without any power
entropy assumption on its \(h\), and uses neither fictitious
uniform top roots nor their independent coordinates inside a block.

The translated arguments \(x+t_j\) are evaluation points:
they need not be actual roots of the input \(A\), or
exact virtual roots over the integers. This proof allows
arbitrary known **source-only** masks, not arbitrary masks
depending on the whole target, which need a separate
two-sided sieve. No uniform version at log-size \(L\) or
full resultant off-diagonal upper follows.
