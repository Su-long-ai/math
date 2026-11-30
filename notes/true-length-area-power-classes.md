# A two-factor power sieve on genuine length areas

**True per-bank estimate, not a bound for the unmarked paired energy.**
Fix the original nonzero integer subtotal \(d\) and its own prime \(p\).
Take two nonempty genuine banks \(\mathcal B_i,\mathcal B_j\) of the
[paired both-open inverse](paired-both-open-four-exclusive-primes.md),
possibly the same bank, or any two different fully locked colours at
that same \(p,d\). Subbanks are allowed. Remove the zero-centre-norm
sector as in the [true strip cut](primitive-length-area-strips.md#2-passing-from-lengths-to-true-exact-level-blocks);
it can be removed for the original mixed inner profile before extracting
the rich colours. Let the bank sizes be \(K_i,K_j\) and for an actual
block \(B\) put \(l_B=(u_B,v_B)=(x-x',y'-y)\) in the **original integer**
length units. All these lengths are nonzero.

For fixed \(k\ge2\), let \(t_i(B),t_j(C)\) be any separate nonzero rational
sample labels of polynomial height; a nonzero scalar of polynomial height
may also be supplied once the two banks are known. The number of ordered
actual pairs with \(\Delta_{BC}=\det(l_B,l_C)\ne0\) for which its
class modulo rational \(k\)-th powers equals the class of that scalar
times \(t_i(B)t_j(C)\) is at most
\[
       O_{k,\eta}\big(M^\eta(K_i\sqrt{K_j}+K_j\sqrt{K_i})\big).       \tag{1}
\]
The labels may use everything in their *own* actual block, not the actual
point drawn from the other bank. A menu of \(J\) such separately named
tests costs a factor \(J\). There is no requirement of independence among
the roots of a single block or of shared crossed primes between banks.

## 1. Why the scalar projections really are sparse

Write \(\lambda_B=u_B/v_B\) in lowest rational terms. A single exact
\(\lambda_B\) at fixed \(d\) gives only \(M^{o(1)}\) true blocks, even if
all their crossed labels are allowed to vary. Indeed, two coprime integers
give an oriented primitive direction, leaving a signed common scalar \(g\)
in the original lengths. Both length differences divide their respective
differences of values of the original **integral** polynomial, so \(g\mid d\).
Thus there are only divisor-many admissible length pairs. For each pair the
actual binary centre norm at exact \(d\) is nonzero and has divisor-many
bounded integer solutions. If an affine depression was used to count centres,
multiply the original lengths by its known scale *after* choosing the
divisor: no primitivity or \(g\mid d\) assertion for an artificially
rescaled direction is necessary. Nonzero actual gaps have divisor-many
possible labels. Consequently the exact projected equality energies are
\[
 E_i=\sum_\lambda m_i(\lambda)^2\ll_\eta M^\eta K_i,\qquad
 E_j\ll_\eta M^\eta K_j .
\]
In particular \(\Delta=0\), excluded from the sieve, has at most
\(O_\eta(M^\eta\min(K_i,K_j))\) pairs by exposing the smaller bank.

## 2. Rational labels, moduli and separate twists

Use
\[
           \Delta_{BC}=v_Bv_C(\lambda_B-\lambda_C)
\]
and absorb \(v_B,v_C\) into the separate rational twists. Here are the
details extending the [two-factor additive sieve](bilinear-power-class-sieve.md)
to such moving rational inputs *without* a common denominator. At primes
\(h\in[Q,2Q]\), \(h\equiv1\bmod 2k\), use a nontrivial character of exact
order \(k\), extended to vanish at zero. A rational scalar has a residue
only if its denominator is a unit; set the entire test for that sample
and prime to zero if any needed denominator is not a unit, or any twist
vanishes. For a pair actually passing the class test, at all but
\(O(\log(2M)/\log Q)\) primes the twisted character is \(1\), since
numerators and denominators of the two slopes, twists and their nonzero
difference have polynomial height. Each prime's twist factors into one
weight per side, apart from the common scalar phase; forbidden denominator
rows may be zeroed *separately*. The difference being zero modulo \(h\)
is already handled by the additive kernel. The choice \(2k\) also permits
ignoring a fixed or freely chosen sign for an upper bound.

Square the sum of the tests and average over \(L\gg_k Q/\log Q\) primes,
taking \(Q\) at least a large multiple of \(\log^3(2M)\). The equal-prime
terms cost \(O(K_iK_j/L)\). For distinct \(h,h'\) the difference kernel
on rational values with unit denominators reduces, via CRT, to additive
convolution with the product of their two conjugately paired primitive
characters. Its \(\ell^2\) operator norm is \(\sqrt{hh'}\) by the Gauss sum
at each prime. The absolute value in each twisted bucket is bounded by
the original nonnegative bucket mass. Write \(E_i(hh')\) for the sum of
squared original masses per slope residue, omitting nonunit denominators.
Two distinct rational slopes in lowest terms can coincide at both primes
only if \(hh'\) divides their nonzero cross-multiplied integer difference,
of polynomial height. Hence
\[
 L^{-2}\sum_{h\ne h'}E_i(hh')
     \ll E_i+ K_i^2\log^2(2M)/Q^2,
\]
and likewise for \(j\); exact equal slopes cost \(E_i\) even if further
twist deletions are made. Thus the off-diagonal contribution after the
squared detection is
\[
 \ll Q (E_i+K_i^2\log^2(2M)/Q^2)^{1/2}
        (E_j+K_j^2\log^2(2M)/Q^2)^{1/2}.
\]
As in the integer sieve choose
\(Q\asymp_k\log^3(2M)\min(K_i/\sqrt{E_i},K_j/\sqrt{E_j})\).
This is polynomially bounded and large enough for the prime count,
even at a singleton. Combining the bounds gives (1), with the indicated
divisor losses absorbed. In particular this is a relative power saving
for *each* pair of rich true colours, not an upper depending on an
unjustified independence of their integer lifts.

## 3. Private squarefree direction moduli on every fixed small graph

Use \(k=2\). Fix \(t_0\ge2\). In the true hierarchy we may require the
following stronger property, after making the positive extraction exponent
smaller. For every subset of at most \(t_0\) selected positions and every
edge \(ij\) of that subset, the squarefree part of \(\Delta_{ij}\) has a
divisor \(w_{ij}\ge n^\tau\), all of whose primes are absent from:

* \(d\) and any fixed bounded list of nonzero polynomial-height global tags;
* any fixed bounded list of nonzero actual tags at each of these vertices,
  in particular its two lengths, its nonzero chord scores and resultant,
  and its genuine nonzero whole-defect mark if used;
* every **other** area determinant of two positions in that subset.

Here \(\tau>0\) depends on the rich-colour exponent and can be fixed below
half of it with slack, reducing the sample exponent in terms of \(t_0\).
All edge areas in these subsets are nonzero. In particular the moduli
for distinct edges of **one such subset** are pairwise coprime, and
\[
          u_i/v_i\equiv u_j/v_j\pmod {w_{ij}}
\]
has unit denominators. The modulus can be a squarefree composite; its
size is not a lower bound for its largest individual prime. It need
not be the same private divisor when the containing vertex subset changes.

To verify the power saving, first work at fixed choices for the colours and
hold all vertices but \(i,j\) fixed. Their own samples are independent,
uniform in their respective true banks for this calculation. Let \(E\)
be the integer product of the fixed global and exposed-vertex tags and
the edge areas among exposed vertices. Define \(A_i(B)\) as the product
of the tags of \(B\) and its areas to the exposed vertices; define \(A_j(C)\)
in the same way. If an exposed edge vanishes, put its event into the
separate zero-area exceptional set rather than calling it a nonzero product.
Trials with any zero edge incident to the sampled vertices are also excluded
from this particular nonzero-area estimate. Restrict each bank to the samples
with nonzero prescribed individual factors, or put zero character weights
on the excluded samples. Fixed arity keeps all products polynomial-height.

Let \(W\) be the product of primes of odd valuation in \(\Delta_{BC}\)
not dividing \(E A_i(B)A_j(C)\). If \(W<Z\), its squareclass must be
represented, up to sign, by
\[
                 z\,e_*\,a_i(B)\,a_j(C),\qquad 1\le z<Z,
\]
where \(e_*,a_i(B),a_j(C)\) are squarefree divisors of the three already
specified nonzero absolute integers. For a fixed sample on each side there
are \(M^{o(1)}\) such divisors. Sort each sample's divisors and index its
menu by rank, padding with duplicates if necessary; for each pair of ranks
the twists are genuinely separate. Summing (1) and dividing by \(K_iK_j\)
gives exceptional probability
\[
        O_{\eta,t_0}\big(M^\eta Z(K_i^{-1/2}+K_j^{-1/2})\big).
\]
Zero areas are even cheaper by §1. If all banks have at least \(n^\gamma\)
members (decrease \(\gamma>0\) to absorb the extraction's small slack),
take \(Z=n^\tau\) with \(\tau<\gamma/2\) and a strict margin.

**Sampling point:** this conditional calculation is not applied to a future
step of a sequential sampler after conditioning on its later selections.
At the high \(p,d\) of the existing hierarchy first choose colours randomly
with its specified weights, independently by cluster, and then sample each
position independently and uniformly *with replacement* inside its chosen
colour. For the bound just proved, condition on all the colour choices and
only the other independent draws. All new bad probabilities above are
uniform in those choices. The old within-colour exclusions also work for
this product sampler: fixed root/score neighbours have divisor-size degree
(or the explicitly allowed interval-size degree), and old bad graphs have
the stated small fractions under independent uniform pairs. Old cross-colour
record exclusions use the original independent weighted clusters and their
one-position marginals. Distinct classes of bounded products of vertex
marks are enforced as in the existing conditional per-colour concentration
bound, now with independent draws. Use one union bound for these events and
all \(O_{t_0}((rm)^{t_0})\) tests above; choose \(r,m\ge n^\rho\) with
\(\rho\) small enough that the sum is \(<1\). Thus the new property holds
simultaneously with the stated earlier cuts. Independent sampling is a
proof of existence, not a model for cubic energies.

In particular products of a bounded number of *distinct* edge determinants
cannot be rational squares even after twisting by these vertex labels:
one factor has an odd prime unavailable on the others. This reasoning
does not forbid additive relations. For example the exact two-dimensional
Plücker identity on four lengths remains
\[
       \Delta_{12}\Delta_{34}-\Delta_{13}\Delta_{24}
                     +\Delta_{14}\Delta_{23}=0.
\]
Nor do the new direction congruences force two quadruples to be affine
copies modulo a private modulus: that requires a second independent ratio
of root differences. No generic upper on the residual is proved by asking
for a squareclass comparison which the true tuple need not satisfy.

## 4. A second, coprime mark from the cubic factor of the area

For one pair write \(A=u_iv_j,\ B=u_jv_i,\ z=A/B=\lambda_i/\lambda_j\).
Then \(A^3-B^3=\Delta E\), with \(E=A^2+AB+B^2>0\) an Eisenstein norm.
Both area and norm have a two-bank power-class estimate (1).
Indeed after removing the separate factors \(B\) or \(B^2\), their
symbols are built from \(z-1\) and \(z^2+z+1\). More generally one can
test any fixed product of their powers when at least one exponent is
not \(0\bmod k\). Omit 3 and the denominator primes individually as
in §2. The kernel \(\chi(G(x/y))\) on units of a prime field is a
multiplicative convolution after reflection. Its eigenvalue at any
multiplicative character \(\psi\) is bounded by \(O_k(\sqrt h)\):
at a nonzero algebraic root with valuation not divisible by \(k\),
the factor \(\chi(G)\) has nontrivial multiplicative character
ramification that twisting by \(\psi(z)\) cannot remove, since \(z\)
itself has no zero or pole there. Apply the complete multiplicative
Weil bound, also for rational powers with the poles excluded.
The roots of \(z-1\) and \(z^2+z+1\) are distinct in characteristic
\(\ne3\). CRT and the rational exact-energy argument in §2 apply
unchanged. This is the same principle as the
[shifted-product sieve](normalized-resultant-jacobi-sieve.md); no
multiplicativity of the original sparse sample is required.

At square order, run §3 for \(E\) and for \(\Delta\) separately, counting
edge factors of both types on the other unordered pairs in the fixed small
graph among the possible forbidden supports. The two **same-edge** factors
require an extra argument, since neither is a separate twist in \(i,j\).
Here it is exact: \(\gcd(|A-B|,E)\mid3\gcd(|A|,|B|)^2\), by reducing
the coprime pair after dividing by its gcd. Include \(3uv\) in each
vertex's nonzero tags. Thus the two fresh squarefree moduli on the
same edge are automatically coprime, without a joint-divisor sieve.
At every prime divisor of the modulus \(m_1\) taken from \(\Delta\)
we have \(z=1\); at every prime divisor of the modulus \(m_3\) from
\(E\), \(z\) has order exactly 3 and the prime is \(1\bmod3\).
Each modulus may be chosen \(\ge n^\tau\) with the small-graph
and slack qualifications of §3.

There is a genuine centre identity at this combined integer modulus.
Use pure cubes, original lengths and positive centre sums and put
\(r_i=u_i/v_i,\ T_i=(x_i+x'_i)/v_i,\ W_i=(y'_i+y_i)/v_i\);
write \(r_j,T_j,W_j\) correspondingly. Denominators are units.
Modulo \(m_1m_3\), \(\zeta=r_j/r_i\) obeys \(\zeta^3=1\).
Divide the true block equations by \(v_i^3\) and \(v_j^3\).
Their pure cubic-length terms \(1+r_i^3,1+r_j^3\) **cancel**:
\[
 4d(v_i^{-3}-v_j^{-3})=
 3\big\{r_i(T_i-\zeta^2T_j)(T_i+\zeta^2T_j)
                +(W_i-W_j)(W_i+W_j)\big\}\pmod {m_1m_3}.
\]
Here \((\zeta^2)^2=\zeta\). For the literal depressed cubic \(x^3+kx\)
one adds \(4k[(r_i+1)/v_i^2-(r_j+1)/v_j^2]\) on the right. For an
affinely normalized input use the normalized lengths, centres and
level in this formula and omit any prime dividing the known scale.
This is an exact congruence between *actual* centres from equal integer
levels. The right side need not be a square, and it need not vanish.
The fixed-small-graph existence result is not a claim of simultaneous
private factors for an arbitrarily growing graph.
