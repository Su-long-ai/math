# Ratio classes of the normalized tag and a genuine exact-prime-valuation cut

Use the [normalized resultant profile](normalized-resultant-profile-and-signed-mean.md)
on actual roots of a fixed depressed cubic \(f(X)=X^3+kX\), on its injective
one-sign tail. In the first true block, re-pair the roots as
\((x_1,x_2),(y_2,y_1)\), with nonzero signed gaps \(u,v\) and true
scores \(V_u,V_v\). In the second true block retain the actual
re-paired ordinary gap \(H=x_4-x_s\). The quantities are
\[
 d=V_u+V_v=V_4-V_s\ne0,\qquad r=-uv\ne0,\qquad t=d-Hr\ne0 .
\]
The following first section compares classes of two true labels
rather than supplying the class of \(t\) alone. The second is an
unconditional deletion *inside the inverse*; neither proves the
unrestricted eighth-moment bound.

## 1. Matching the class of the tag to the actual normalized resultant

Fix an integer \(m\ge2\). For each actual exposed \(v\)-pair, supply
a list of at most \(J\) classes in
\(\mathbb Q^\times/\mathbb Q^{\times m}\), with polynomial-height
representatives, independently of both other blocks' unknown roots.
Then the genuine eight-distinct configurations with
\[
                        [t/r]\quad\text{on that list}
\]
cost \(O_{P,m,\eta}(M^\eta J n^5)\).
For example this covers all tuples with \([t]=[r]\), even when their
common class varies arbitrarily. More generally the same bound holds
for \([t/(r^\alpha d^\beta)]\) in such lists, for fixed integral
\(\alpha,\beta\) with \(\gcd(\alpha,m)=1\).
In any fixed polynomial-size prime test range, requiring a prime
label \(p\mid t\) does not worsen the bound: each fixed true nonzero
tag has boundedly many such prime divisors.

Here is a uniform actual graph bound used twice. For a fixed signed
\(m\)-free integer \(e\ne0\), join two copies of \(A\) by the true
gaps \(X-Y=e a^m\) with \(a\in\mathbb Z\). Distinct first roots
\(X,X'\) sharing an actual second root require
\(e(a^m-(a')^m)=X-X'\ne0\). Whenever the quotient is integral,
the signed divisor \(a-a'\) of that fixed nonzero integer leaves a
polynomial of degree exactly \(m-1\) in the other variable. Hence
there are only \(M^\eta\) possible shared neighbors.
Summing squared right degrees bounds the total true edges by
\(O_{m,\eta}(M^\eta n^{3/2})\). This same proof applies to any
affine equation for the gap in one \(m\)-th power with fixed rational
coefficients of polynomial height and nonzero power coefficient.

Expose the actual \(v\)-pair in \(n^2\) ways, then choose one supplied
ratio class \([e]\), represented by a signed \(m\)-free integer.
If a prime \(\ell\) divides \(u\) but not \(V_v\), then
\(d\equiv V_v\ne0\pmod\ell\) and \(t\equiv d\pmod\ell\),
since \(u\mid V_u\) and \(u\mid r\). The class condition implies
\[
                -\alpha\,v_\ell(u)\equiv v_\ell(e)\pmod m .
\]
In particular the \(m\)-free part of \(u\) is supported on the
known divisors of \(V_v e\), because \(\alpha\) is invertible
modulo \(m\). There are at most
\(2m^{\omega(V_v e)}\ll_{m,\eta}M^\eta\) such signed representatives;
\(V_v\ne0\) by genuine distinctness and injectivity. Each gives only
\(O(M^\eta n^{3/2})\) true choices of the other first-block chord
by the graph bound. Thus the actual first block, not an arbitrary
range of possible \(r\)'s, has been retained at cost
\(O(M^\eta J n^{7/2})\).

For this fixed first block, write \(Q=r^\alpha d^\beta\) and
\((d-rH)/Q=e(a/b)^m\), with \(\gcd(a,b)=1\), \(b>0\).
The reduced denominator of the left side divides the numerator of
\(Q\) in lowest terms. For every prime dividing \(b\), the right
side has denominator exponent \(m v_\ell(b)-v_\ell(e)\ge v_\ell(b)\).
Consequently \(b\) divides a fixed polynomial-height integer and
has only divisor-many possibilities. For each \(b\), the equation
on the actual outer gap \(H=x_4-x_s\) is a fixed affine equation in
\(a^m\), so the same shared-neighbor argument gives
\(O(M^\eta n^{3/2})\) actual pairs \((x_4,x_s)\). The remaining
outer chord has a fixed nonzero true score \(d-(f(x_4)-f(x_s))\).
Its score cannot be zero on the distinct injective branch and
has only divisor-many lifts. This proves the advertised fifth scale.

### A strict improvement at long primitive re-paired lengths

For the natural quotient \(t/r\), write \(d/r=A_0/B\) in lowest
terms with \(B>0\). For the true \(H\), the fraction
\(d/r-H=e(a/b)^m\) has exactly the same reduced denominator \(B\),
so \(B=b^m/\gcd(e,b^m)\) determines \(b\) uniquely, or is impossible.
Writing \(e_\perp=e/\gcd(e,b^m)\), one has
\[
 e_\perp a^m\equiv A_0\pmod B,\qquad
 |a|^m\ll B(M+|d/r|)/|e_\perp| .
\]
Both \(e_\perp\) and \(a\) are units modulo \(B\).
There are only \(O_{m,\eta}(M^\eta)\) roots in the unit group:
use CRT and the standard cyclic odd prime-power group
(and the product of at most two cyclic factors for powers of 2).
If \(B^{m-1}\gg M+|d/r|\), the real interval for \(a\) has length
\(O(B)\) and therefore there are only divisor-many exact possible
\(H\), rather than a graph edge bound on each first block.
The actual outer pair with a given \(H\) has at most \(n\) lifts.
The full upper is now \(O(M^\eta J n^{9/2})\).

In particular it applies whenever
\(|u|,|v|\gg M^{1-\kappa}\),
\(\gcd(|V_u|,|V_v|)\ll M^\kappa\), and \(0<\kappa<1/6\),
because
\[
 \gcd(r,d)\le \gcd(u,V_v)\gcd(v,V_u)
                \le \gcd(V_u,V_v)^2,
 \quad B\gg M^{2-4\kappa},\quad M+|d/r|\ll M^{1+2\kappa}.
\]
All gcds in this display are positive. This is a statement on the
specified long primitive branch, not a claim that the inverse forces
the ratio class list. In fact a class on this branch permits only
divisor-many actual outer gaps for a fixed first block, so obtaining
a short list is already a strong extraction of true structure.

## 2. The dominant selected prime occurs to valuation exactly one

Take the actual nonresonant normalized profiles \(m_d(r)\) and
\(b_d(H)\) of the [canonical inverse](normalized-resultant-profile-and-signed-mean.md#2-direct-real-signed-normalized-resultant-tag).
Their exact squared norms are \(O(M^\eta n^4)\), their fixed-\(d\)
totals are equal, and the common squared total mass \(J_0\) is at
most the exact eighth moment \(T\). Assume \(M\asymp n^2\),
\(T\ge n^{5+\delta}\) and \(P_0\asymp n^{1+\lambda}\) with fixed
\(0<\lambda<\delta\). Then the additional condition
\(p^2\mid d-Hr\) at \(p\asymp P_0\), with \(p\nmid drH\) as in
the inverse, has total
\[
 \ll \frac{T}{P_0\log P_0}
       +M^\eta\sqrt{(P_0n^4+T)P_0n^4}
       =o(T/\log n)                                      \tag{1}
\]
after taking the loss exponent sufficiently small.

Indeed reduce both actual profiles modulo \(p^2\), restrict to
units, and match by the permutation \(H\mapsto d/H\) on units.
For each \(p,d\), subtract the mean over those units on both sides.
The outer ordinary support has span \(O(M)<p^2\), so reduction
is injective there; its centered squared norm is no larger than
its exact squared norm. Summing over \(p,d\) thus gives
\(O(M^\eta P_0n^4)\), with no large sieve or uniformity assumption.
For the inner analogous variance bound, exact equal-\(r\) rows cost
\(O(M^\eta P_0n^4)\), while distinct exact labels that collide
modulo \(p^2\) charge only the boundedly many prime divisors of their
nonzero difference. Their total cost is \(O(J_0)\), since the exact
\(d\) totals on the two sides coincide; unit restrictions only
reduce the variance. The two cross terms of mean against centered
profile vanish because the matching is a permutation. Cauchy on
the product of the two centered parts bounds the error by the
second term of (1). The constant part is bounded by
\(J_0\sum_{p\asymp P_0}1/\varphi(p^2)\ll T/(P_0\log P_0)\).
This proves (1).

Consequently the genuine nonzero-tag inverse can keep
\(v_p(t)=1\) throughout, with the same asymptotic harmonic lower.
The proof is also unchanged for equal-\(r\)-residue common banks at
a fixed auxiliary \(q\) in the same note: replace \(J_0\) by the
actual paired bank mass \(J_q\), keep the fourth-scale budgets,
and use \(P_0n^4=o(J_q)\) with a fixed power margin.

### A global short-list obstruction within that inverse

The mod-\(p\) argument bounding the sum of absolute centered errors,
followed by the same unit/resonance/zero-tag/repeat deletions and
(1), gives \(\gg T/P_0\) genuine valuation-one configurations for
all but a power-small fraction of the \(p\)-band under the strict
margins. This is Markov on the aggregate absolute error plus the
nonnegative discarded counts, compared with the individual
principal \(J_0/(p-1)\asymp T/P_0\).
On each of these true configurations the selected \(p\) must occur
with exponent one in the \(m\)-free part of \(t\), and also in that
of \(t/(r^\alpha d^\beta)\) because \(p\nmid dr\).
An attained class has a polynomial-height representative, so it
can accommodate only boundedly many primes in that band.
Thus a fixed list covering the whole valuation-one extraction
needs \(\gg P_0/\log P_0\) different ratio classes.
In fact a global list of \(K=o(P_0/\log P_0)\) classes captures
\(o(T/\log P_0)\) aggregate mass: it can meet only \(O(K)\) prime
layers, whose principal terms total \(O(TK/P_0)\) and whose absolute
error is bounded by the full aggregate error. This obstruction does
not apply to classes after dividing off the selected \(p\), to lists
depending on the actual anchor pair, or to independent additional
conditions in the weighted Jacobi sieve.

## 3. Both actual quadratic polarities can be retained at the selected prime

The following masks use the same actual input and the same dominant
prime as in §2. They do not yield small lists of global power classes.
For almost every \(p\) in the band, one can prescribe either value of
\(\chi_p(r)\) and still retain \(\gg T/P_0\) genuine canonical tuples
with \(p\nmid drH\) and \(v_p(t)=1\). Here \(\chi_p\) is the
quadratic character extended by zero.

To see the important actual polarity balance, write
\[
 G_p(\alpha)=\sum_{x,y\in A}\chi_p(x-y)
                     e(\alpha(f(x)-f(y))).
\]
For each \(p\), the true signed weighted count before the
dominant match, with the first block re-paired as above, is exactly
\[
 \int |F(\alpha)|^4\,\chi_p(-1)G_p(\alpha)^2\,d\alpha
          =\int |F(\alpha)|^4 |G_p(\alpha)|^2\,d\alpha .
\tag{2}
\]
Indeed the product character is \(\chi_p(-uv)\), and reversing a
chord shows \(\overline{G_p}=\chi_p(-1)G_p\).
In particular (2) is nonnegative, but it is also *small* at typical
dominant primes. To verify that, aggregate the actual phase vector
into residue classes, \(Z_a=\sum_{x\equiv a\bmod p}e(\alpha f(x))\).
The convolution matrix \(\chi_p(a-b)\) has operator norm
\(\sqrt p\) by the Gauss-sum Fourier diagonalization. Thus
\[
 |G_p(\alpha)|\le\sqrt p\sum_a |Z_a|^2
       \le \sqrt p E_A(p),\qquad
 E_A(p)=\#\{(x,y)\in A^2:x\equiv y\pmod p\}.
\]
Distinct actual root differences have bounded prime-label
multiplicity, so \(\sum_{p\asymp P_0}(E_A(p)-n)=O(n^2)\).
Except for a power-small fraction of primes, \(E_A(p)\le2n\).
At such a prime (2) is \(O(M^\eta P_0n^4)=o(T)\) using
\(T_4\ll M^\eta n^2\). The untwisted count with \(p\mid uv\)
has at most \(2E_A(p)T_6\) mass: fix one such actual pair,
then the other six scalar phases have count bounded by
\(T_6\le\sqrt{T_4T}\). This too is \(o(T)\).
Consequently both nonzero polarities start with
\((1/2+o(1))T\) true unfiltered mass at each such prime.

For the comparison after imposing \(H=d/r\bmod p\),
center **only the outer gap profile**. In each residue cell, the
inner polarity-restricted profile is bounded by the original
nonnegative actual profile. Its *uncentered* squared norm summed
over \(p,d\) is \(O(M^\eta(P_0n^4+T))\) by the same exact diagonal
and unequal-label prime-divisor expansion. The outer centered
squared norm from the canonical ordinary large sieve is
\(O(M^\eta P_0n^4)\). Thus the sum of absolute errors after the
matched permutation is still
\(O(M^\eta\sqrt{(P_0n^4+T)P_0n^4})=o(T/\log n)\).
The constant term is the polarity-restricted exact mass divided
by \(p-1\), with the usual unit deletions on \(d,H\) bounded in
the prime average by their nonzero prime labels. Remove the
exact zero tag, public exceptions, and deep valuation part as
in §2. Each typical prime still has \(\gg T/P_0\) genuine tuples
of either prescribed sign.

A useful exact consequence involves a genuinely varying field.
On the nonsquare branch \(\mathbb Q(\sqrt r)\) is inert at the
actual selected \(p\), so no nonzero rational norm from that
field can have its valuation \(v_p(t)=1\). Division by any
\(r^\alpha d^\beta\) does not change this conclusion since
\(p\nmid dr\). On the square branch with \(p\equiv2\bmod3\),
the same statement holds for \(\mathbb Q(\sqrt{-3r})\).
These are forbidden norm groups, not an assertion that the target
tag is globally a norm in one of those fields.

There is also a concrete incompatibility of the nonsquare
branch with a second aligned marker at the same prime.
Write \(S_u,S_v\) for the two actual re-paired centers and put
\[
 Z=u^3+v^3+4k(u+v)+4Huv .
\]
The exact identity
\[
 \frac{u}{3}(4t-Z)=(uS_u)^2-rS_v^2
\]
shows that if \(p\mid t,Z\) and \(\chi_p(r)=-1\), then
\(S_u=S_v=0\bmod p\). These aliases may be removed in the
same selection. The number of actual positive pairs with
\(p\mid x+y\) is typically \(O(n)\) by charging each nonzero
sum to boundedly many primes. Before matching, the total of
tuples with even one such marked pair is \(O(nT_6)=o(T)\).
Deleting their actual inner subprofile leaves the very same
one-sided residual error bound above. Hence the nonsquare
canonical mass may retain \(p\nmid Z\). This does not assert
independence of the two markers at different primes.

### Joint local center ratios, or boundedly many actual bins

For an arbitrary partition of actual oriented re-paired chords
into \(B\) bins, require the first chord and the reverse of the
second to lie in the same bin. The partitions may depend on
\(p\). Before the dominant comparison the true inner Fourier
sum is \(\sum_j|G_{p,j}(\alpha)|^2\ge |F(\alpha)|^4/B\).
It gives a genuine base mass at least \(T/B\). After matching
one can still center only the outer side, leaving the above
error unchanged. This is a valid forceable mask for
\(B\le n^\lambda\), \(2\lambda+\kappa<\delta\), with a fixed
margin, where \(P_0\asymp n^{1+\kappa}\). Zero and repeat deletions
fit the same margin, and exact valuation one still holds.
No short list of exact or global power labels follows from
bin equality alone.

For multiplicative ratios one can instead prescribe arbitrary
fixed cosets, not only equality of the bins. For example one
can prescribe multiplicative character signatures of the
three actual ratios
\[
           -u/v,qquad S_u/S_v,qquad (C_u-k)/(C_v-k)
\]
simultaneously, at any fixed character orders that divide \(p-1\).
Choose \(p\)'s in the applicable fixed progression with positive
density. A nonprincipal vector of the corresponding characters
has true chord kernel
\(\chi(x-y)\psi(x+y)\omega(x^2+xy+y^2)\).
On two unit coordinates put \(z=y/x\); after a diagonal factor
of modulus one the kernel is multiplicative convolution with
\(\chi(1-z)\psi(1+z)\omega(1+z+z^2)\).
Every Mellin multiplier is \(O(\sqrt p)\) by the same
[complete multiplicative Weil bound](normalized-resultant-jacobi-sieve.md):
the branch points at \(1,-1\) and the two primitive cube roots
are disjoint for \(p>3\), so a nontrivial component supplies a
place with order not divisible by the order of the generating
character, irrespective of the Mellin factor at zero. The
added zero row/column have norm \(O(\sqrt p)\).
Orientation reversal changes the gap label's sign and preserves
the other two. Hence the count of any nonprincipal ratio-character
vector, before the match, is again \(\int|F|^4 |G|^2\ll M^\eta
P_0n^4\) at typical primes: comparing a sample to the reverse
of the other sample gives the conjugate character. Principal
characters here are extended by zero on the banned zero labels.
Apart from the actual repeated roots for the gap, every such
zero-label congruence is to a fixed nonzero integer, so at
typical primes the affected actual chord count is \(O(n)\);
they cost \(O(nT_6)=o(T)\) in the unfiltered mass.
Character orthogonality now gives \((1/B+o(1))T\) unfiltered mass
for every prescribed joint signature, where \(B\) is the fixed
product of the character orders. The same one-sided matching
and valuation-one argument applies. These are true local
quadratic-center masks at the actual selected prime, not
a global square-class synchronization.
