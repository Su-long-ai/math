# Record common-divisor cuts for auxiliary two-root scores

The [long-primitive record cut](extremal-affine-long-primitive-reduction.md)
bounds large gcds between two disjoint actual opposite-sign
chord scores. For a moderate-size family of moduli there is
an extension to **any two disjoint pairs of slots**, with any
unit linear coefficients on their scalar values. The two pairs
need not be actual opposite-sign chords, and the coefficients
may be chosen separately for each modulus. This gives genuine
additional separation of the actual cells in the
[four-exclusive hierarchy](paired-both-open-four-exclusive-primes.md).

Let \(f\) be the primitive integral representative in an
affine-closed maximizing record as in the cited note.
Use the record height \(M\), full eighth moment \(T\), and
\(A\) of size \(n\). One may further restrict to an injective
common-sign piece \(Z\subset A\) with moment comparable to \(T\);
in the estimates below use \(n=|A|\) for the full record unless
stated. Let \(\mathcal G\) be a prescribed set of distinct
positive integer moduli \(g\ge G\), with \(M^\kappa\le G\le M^3\)
for fixed \(\kappa>0\), and of polynomial height. Choose two
disjoint pairs of actual ordered slots \((x_1,x_2)\) and
\((x_3,x_4)\) among the eight slots of the same true scalar
collision. For each \(g\) prescribe four coefficients
\(a_g,b_g,c_g,e_g\) all units mod \(g\). Let \(N_g\) count
collisions for which
\[
  a_g f(x_1)+b_g f(x_2)\equiv0\pmod g,\qquad
  c_g f(x_3)+e_g f(x_4)\equiv0\pmod g.
\]
One can use nonzero offsets on the right as well, since
their Fourier factors have modulus one. All actual
nonnegative counts are kept; no arbitrary complex
weighting of the resulting upper is assumed.

The bound is
\[
 \sum_{g\in\mathcal G}N_g
 \ll_{\epsilon,\eta} M^\eta
   \bigl(TG^{-\epsilon/6}+\sqrt{T}\,n^2+|\mathcal G|n^4\bigr).
 \tag{1}
\]
In particular, for \(T\ge n^{5+\delta}\) and
\(|\mathcal G|\le n^{1+\delta-\xi}\) with fixed \(\xi>0\),
the union costs a fixed negative power relative to \(T\).
For a retained piece of actual size \(n_Z\) with
\(T_Z\gg T\), the last term in (1) may instead use
\(n_Z^4\) (and compare to \(T\gg T_Z\ge n_Z^{5+\delta}\)).
The first two remain in the original record units, which
suffice since \(T\ge M^\epsilon n^5\).

## Proof

Let \(F(\alpha)=\sum_{x\in A}e(\alpha f(x))\), and write the
orthogonality formula for both true scalar equality and the
two congruences. The exact sign of each marked slot need
not agree with its auxiliary coefficient. After absolute
values, a pair contributes products like
\(|F(\alpha+A\beta)|\,|F(\alpha+B\beta)|\), averaged over
\(\beta\in g^{-1}\mathbb Z/\mathbb Z\); converting an original
negative sign negates that \(\beta\) coefficient, still a unit.
Cauchy in this average bounds the pair by
\[
  \frac1g\sum_{\beta\in g^{-1}\mathbb Z/\mathbb Z}
       |F(\alpha+\beta)|^2 .
\]
This is the same mean for both factors because
multiplication by \(A\) or \(B\) permutes the finite group.
The two pair averages are independent for each fixed
\(\alpha\); the other four factors are bounded by
\(|F(\alpha)|^4\).

The displayed mean equals \(U_g(\alpha)+Z_0\), where \(U_g\)
is the real phase of true ordered differences with nonzero
score divisible by \(g\), and \(Z_0\) is the zero-score pair
count. Cubic fibres have size at most three, so \(Z_0\le3n\)
(and \(Z_0=n\) on the injective piece). It is legitimate to
bound the square of the mean by \(2U_g^2+2Z_0^2\).
Thus summing \(g\) and using Cauchy in \(\alpha\) gives
\[
 \sum_g N_g
 \ll \sqrt T\big\|\sum_g U_g^2\big\|_2
                     +|\mathcal G|n^2\int|F|^4.
\]
The \(L^2\) coefficients of \(U_g^2\) are nonnegative as
Fourier coefficients, including the zero coefficient,
so restricting the set of moduli cannot increase their
total \(L^2\) norm. The [record bound (5)](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes)
gives \(\ll M^\eta(TG^{-\epsilon/3}+n^4)\) for its square.
Finally the scalar fourth moment is \(O(M^\eta n^2)\) by
true nonzero difference factorization and the zero score
multiplicity. This proves (1). If \(F_Z\) replaces \(F\),
restricting actual roots only shrinks all these nonnegative
coefficients, hence the same first bound with \(T\)
and the original right-hand side; the fourth and zero
scores use \(n_Z\). No claim is made for an arbitrary
large set of moduli where the final term could dominate.

## Consequence for the four independent actual primes

In the both-open inverse take \(\mathcal G\) to be the union
of its near-square-root prime bands. Their total cardinality
is safely below this error threshold, and the primes are
larger than \(M^\kappa\) by the parameter choice. For any
one declared auxiliary rule on a second disjoint pair,
let the first rule be the designated true marked difference
\(f(x)-f(x')\) divisible by that prime. Then (1) and bounded
multiplicity of genuine labels let us prune all cases where
the second rule vanishes at that same marked prime, without
removing positive mixed lower or the \(p,d\)-only square,
provided the own exponent \(a\) is small against the actual
power gain (use \(2a\) for the square). A bounded number of
rules or an affordable power-small list gives the same
conclusion by a union bound. Rules may vary with the prime
itself, but not with the individual actual block except
through that prime; permitting a completed block to choose
an arbitrary rule would invalidate the estimate.

In particular each marked prime is a unit on **both** the
score difference and score sum of **any disjoint pair of
actual roots**, including two roots of the same original
sign. For pure cubes at inert primes this rules out
equality of their squared root cells modulo that marked
prime itself: \(x^3\pm y^3=0\) iff \(x=\mp y\) with the
appropriate sign. It strengthens the earlier unweighted
true-chord primitivity, which did not apply to arbitrary
same-side pairs. For example the nonzero local
[squareclass mark](both-open-whole-defect-squareclass.md)
for a first block's whole ordinary defect can now use
this disjoint opposite-center exclusion as a separate
proof before squared-\(qs\)-cell transport. The explicit
[genuine pointwise witness](genuine-four-exclusive-open-pair.md)
already has this complete large-prime squared
separation; this is not itself an obstruction to a
pointwise good block.

A variant with coefficients \(a_g,b_g\) fixed by a short
supplied ratio list similarly excludes those small
two-score residues without statistical independence.
It cannot exclude an arbitrary quadratic residue
class of \(\asymp g\) possible ratios from the same
estimate, nor control the generic coupled mean. The
diagonal term \(|\mathcal G|n^4\) is genuinely present
in the unsigned domination and cannot simply be erased.
