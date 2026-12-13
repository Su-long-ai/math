# True native cubes: bracket-quadratic receiver and one-prime obstruction

**Receivers and necessary structure, not a bound for the original
scalar eighth moment.** In this note a native residue \(x\bmod q\)
carries at most one genuine integer score \(Z_x=f(r_x)\equiv x\bmod q\).
The raw roots have polynomial height and the occupied scores are
distinct. A true cube has all eight vertices occupied, and its
third difference is zero over the integers, not just modulo \(q\).

## 1. A fixed exact bracket-quadratic profile is impossible at full exponent

Let \(x\in[1,H]\) and let distinct integer scores \(Z_x=f(r_x)\)
be assigned on an arbitrary partial domain, with \(r_x\) of
polynomial height in \(H\) and \(f\) a fixed integral cubic. This
receiver does not require an affine residue for \(Z_x\). Fix \(r\)
and real polynomials \(P_j\) of degrees \(d_j\in\{1,2\}\).
A supplied exact profile
\[
       Z_x=P\bigl(x,\lfloor P_1(x)\rfloor,\ldots,
                        \lfloor P_r(x)\rfloor\bigr)
\]
with outer real polynomial \(P\) of **weighted degree at most two**,
where \(x\) has weight one and the \(j\)-th floor weight \(d_j\),
has \(O(H^{1-\eta_r})\) true hits, for a fixed positive
\(\eta_r\). This includes products of two linear floors and
\(x\) times a linear floor, as well as linear terms in quadratic
floors. It does not include nested floors or arbitrary-degree
outer polynomials.

### Auxiliary image gap and true joint Fourier test

At every sufficiently large good split prime \(p\equiv1\bmod3\),
a nonconstant quadratic \(\bar P\) on a uniformly distributed
feature vector lies in \(f(\mathbb F_p)\) with probability
at most \(2/3+O_f(p^{-1/2})\). Here and below all degrees are bounded.
Indeed a linear output, or a quadratic output with a nonzero
linear direction in its radical, is uniform. A nondegenerate
binary part has output distribution of total variation \(O(1/p)\)
from uniform, also after averaging the other variables. This
follows by enumerating the \(p+O(1)\) representations of each
nonzero value by a nondegenerate binary form, the single zero
value costing \(O(1/p)\) in probability. The remaining case
is a translated scaled square \(Au^2+B\), \(A\ne0\).

For that case depress and normalize \(f\) to \(t^3+\kappa t\),
absorbing affine output constants into \(A,B\). Let \(k(u)\)
count its preimages of \(Au^2+B\). A quadratic character sum
in \(t\) gives \(\sum_u k(u)=p+O(\sqrt p)\): the polynomial
\(t^3+\kappa t-B\) has odd degree and is not a square. To count
\(\sum_u k(u)(k(u)-1)\), use the off-diagonal collision conic
\[
 (t-\omega t')(t-\omega^2t')=-\kappa,\qquad
               \omega^3=1,\ \omega\ne1 .
\]
When \(\kappa\ne0\), parametrize by \(z=t-\omega t'\ne0\).
Then \(t(z)\) is a linear combination of \(z\) and \(1/z\)
with both coefficients nonzero. The rational function
\(t(z)^3+\kappa t(z)-B\) has odd poles, so the quadratic
character bound again gives \(p+O(\sqrt p)\) after the bounded
diagonal deletion. For \(\kappa=0\) either of the two split
lines gives the requisite \(p-O(\sqrt p)\). Use
\(1_{k>0}\le k-k(k-1)/3\). This also gives the ordinary cubic
image gap (or count the same conic without the variable \(u\))
needed in the uniform-output cases. The quadratic character
bounds are the usual [Weil bounds](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/).
This argument deliberately does not assert an image gap for
higher-degree exterior \(P\), which could itself be a cubic.

Normalize each inner polynomial by subtracting its integer-coefficient
part and substituting that integer part into \(P\), keeping the
weighted degree. The normalized floor values now have polynomial
height. The real outer coefficients can be replaced by rational
ones of polynomial height, preserving all true equalities:
solve a maximal independent subsystem of the linear equations
on the integer feature monomials by Cramer's rule. With more
than one hit the resulting polynomial is nonconstant.

Suppose the true density is at least \(\rho\). Take many good split
primes \(p\asymp Q=(\rho^{-1}\log(3H))^C\), omitting the
denominator primes and primes dividing one surviving nonconstant
coefficient of \(P\). There are enough primes by the prime number
theorem in progressions; the exclusions cost only \(O(\log H)\).
At each prime center the image test at its expectation **for uniform
feature vectors**:
\[
 C_p(\mathbf y)=1_{f(\mathbb F_p)}\bigl(P(\mathbf y)\bigr)
                  -\mathbb E_{\mathbf v\bmod p}
                       1_{f(\mathbb F_p)}\bigl(P(\mathbf v)\bigr).
\]
Independently add to each inner floor a small symmetric smooth real
noise supported on \([-1/4,1/4]\). At a true hit all floors
remain unchanged with probability at least \(2^{-r}\). Average the
\(C_p\) on the **same perturbed feature vector** at every prime, and
square. On the surviving true hits this average is bounded below by
a fixed positive constant, so the expected square is \(\gg_r\rho\).
The diagonal terms cost at most the reciprocal of the number of
primes, smaller than \(c_r\rho\). Consequently a distinct pair
\(p,p'\) has correlation \(\gg_r\rho\).

Expand \(C_p C_{p'}\) in additive characters of all the features
modulo \(D=pp'\). The all-zero mode is exactly zero by centering and
CRT, and the coefficient \(\ell^1\)-norm is at most
\(D^{(r+1)/2}\) by Parseval. Modes with zero frequency in every floor
and a nonzero \(x\)-frequency have mean \(O(D/H)\), negligible in
total for \(\rho\ge H^{-\eta}\) with sufficiently small fixed
\(\eta\). Thus one mode with at least one nonzero floor frequency
has normalized correlation \(\gg_r\rho/D^{(r+1)/2}\).

### Exact elimination

For \(v\in[0,1)\) the smoothed function
\(\mathbb E_U e(v\lfloor t+U\rfloor)\) is \(e(vt)\) times
a smooth periodic function with uniformly rapidly decreasing
Fourier coefficients. This follows by convolution with the fixed
smooth density and removal of the factor \(e(vt)\). The preceding
mode therefore supplies one genuine polynomial exponential sum
\[
  \left|\mathbb E_{x\in[1,H]}
     e\left(k_0x/D+\sum_j(v_j+\ell_j)P_j(x)\right)\right|
       \gg_r \rho/D^{(r+1)/2},
\]
where the \(\ell_j\) have polynomial bounds in the reciprocal
correlation and at least one \(v_j\) is nonintegral. For a
zero floor frequency use the constant function, so only its
zero Fourier term is retained. The
[quantitative inverse Weyl estimate](https://terrytao.wordpress.com/2015/08/06/equidistribution-for-multidimensional-polynomial-phases/)
gives a denominator \(b\) of polynomial size in the reciprocal
correlation and denominator-scaled errors of order \(H^{-j}\)
for the coefficient of \(x^j\), up to the same polynomial loss.
Multiplying by \(Db\) removes the \(x\)-character and makes
\(c_j=Db(v_j+\ell_j)\) integers, not all zero. Uniformly for
\(x\in[1,H]\) the resulting linear combination of the inner
polynomials is within \(\rho^{-O_r(1)}(\log H)^{O_r(1)}\)
of an integer polynomial \(J(x)\). A constant can be rounded
independently. Replacing inner polynomials by floors preserves
this bound. Thus on the genuine hits
\[
 \sum_j c_j\lfloor P_j(x)\rfloor-J(x)
\]
takes only that many integer values. Partition by this exact value
and eliminate a participating floor of largest inner degree.
The degree of \(J\) and weights of all other participating floors
are at most its weight, so substitution preserves exterior
weighted degree at most two. The new true density still exceeds
\(\rho^{O_r(1)}(\log H)^{-O_r(1)}\). With no floors the
centered CRT argument has only the negligible \(x\)-only modes.
A sufficiently small initial fixed exponent leaves all
boundedly many elimination steps in range, proving the claim.

## 2. A synthetic single-native-prime obstruction

Choose even \(r\to\infty\), an integer \(A\to\infty\), a prime
\(q\asymp A^r\) with \(q\ge A^r\), and a base \(B=A^C\) for
a fixed integer \(C>2\). For digits \(0\le t_j\le A/100\)
(using integer endpoints), put \(x=\sum_{j<r}A^j t_j\) and
pair the digits as \((u_i,v_i)\). Use the actual integer scores
\[
             Y_x=x+q\sum_{i<r/2}B^i(u_i^2+2v_i^2).
\]
Their number \(N=q^{1-o(1)}\), they are score-injective modulo
the native \(q\), and their height is polynomial in \(q\).
For any fixed \(k\), the sum of the \(x\)-labels has at most
\((O_k(A))^r\) possibilities and the summed norm digits at most
\((O_k(A^2))^{r/2}\). Hence \(|kY|\le N^{2+o(1)}\)
and the numerical eighth count is \(\ge N^{6-o(1)}\).

Their numerical fourth count is only \(N^{2+o(1)}\): a two-score
sum decodes both actual \(x\)-sum and norm sum (no \(q\)-carry),
and then the separate radix digit sums (no radix carries). In
each paired block the supplied sums and sum of norms prescribe
the definite norm of the two digit differences. A nonzero
integer norm has \(A^{o(1)}\) representations uniformly at
size \(O(A^2)\), by unique factorization and the divisor bound
in the norm-Euclidean ring \(\mathbb Z[\sqrt{-2}]\); zero has
only the zero vector. The product over blocks costs \(N^{o(1)}\).

Choose the base point and the three increment digit vectors
in \([0,A/1000]^r\). No carries occur in their eight vertices,
and the displayed integer score is a quadratic polynomial of
the digit vector. Its third difference vanishes exactly.
There are \(q^{4-o(1)}\) such parameter tuples. The repeated
vertex tuples are at most \(O(q^3)\) by a linear equation in
the four field parameters, so one may keep eight distinct
vertices. These numerical scores are **not asserted to be
values of a fixed cubic**. They demonstrate the limitation
of using only near-sixth low-fold bounds, numerical Sidon
multiplicity, and the structure at a chosen native prime.
They do not give large cubes at typical fresh primes.

## 3. What many native primes would actually give

For one prime, fixing the four actual scores at \(0,a,b,c\)
fixes all four target residues and hence the target words
in its own single-valued genuine alphabet. A true cube which
is also a residue cube in the same ordering at several primes
has all three base two-faces divisible by their product.
If the product exceeds the polynomial-height score bound, the
faces vanish as integers. Such cubes are integer-affine
because the third face is already zero. The number of proper
integer-affine cubes is \(O(LN^2)\) on genuine cubic scores:
all four parallel chords share one true nonzero binary difference,
and each such difference has only \(L\) literal representatives.
Otherwise at least one nonzero face permits only \(O(1)\) primes
of scale \(q\asymp N\) for that exact cube.

More explicitly, for each native prime discard source quartets
whose \(ab,ac\), or \(bc\) base face is exactly affine. For any
one of those cases, fix the base score and one increment score;
the other two scores of the face have a prescribed true nonzero
difference, hence at most \(L\) literal choices. The arbitrary
fourth source slot costs \(N\), for a total of \(LN^3\)
discarded source quartets at one prime. Therefore, if \(N^{1-o(1)}\)
primes each really supply \(N^{4-o(1)}\) proper cubes, there are
\(N^{4-o(1)}\) fixed physical source quartets each admitting
\(N^{1-o(1)}\) prime-decoded genuine target quartets. For each of the
three two-face target slots, any fixed target score can occur
at only \(O(1)\) of those primes, since its exact deviation from
the corresponding affine prediction is nonzero and has polynomial
height. This is joint multi-prime coverage. It does not itself
force a fixed-complexity univariate bracket profile or a profiled
table, and the unrestricted cube and scalar bounds remain open.

## 4. A stronger native receiver: fixed finite generalized-polynomial expressions

The native affine residue allows a different, stronger univariate
argument. Let \(q\) be prime, \(x\in[1,q]\) its integer residue
representative, and \(Z_x=f(r_x)\equiv x\bmod q\) on true hits,
with \(r_x\) of polynomial height in \(q\). For any **fixed finite
expression** formed from \(x\), real constants, \(+,-,\times\)
and the floor operation, the exact profile \(Z_x\) equal to
that expression has at most \(O(q^{1-c})\) true hits. The
constant \(c>0\) depends on the expression's finite complexity
and on the height exponent, not on its real coefficients.
This includes arbitrary bounded nesting and arbitrary fixed degree.
It uses the native affine score residue; §1 did not.

First, for any fixed finite list of real polynomials on \([1,N]\)
there is a partition of the entire interval into genuine
arithmetic progressions, each with length at least \(N^\gamma\),
such that on each progression every polynomial is an
integer-coefficient polynomial in its local integer parameter
plus a real constant and a uniformly bounded error of absolute
value at most \(1/4\). Here \(\gamma>0\) depends only on the
degrees and number, and may be decreased to absorb constants.
Prove this by induction on the maximum degree \(D\).
For positive degree, apply
[Maynard's simultaneous recurrence, Corollary 1.3](https://link.springer.com/article/10.1007/s00039-021-00559-3)
to the leading coefficients \(\alpha_j\) of degree \(D\) and
the powers \(d^D\). Thus for some \(1\le d\le N^{1/4}\) all
\(\alpha_j d^D\) are within \(N^{-c_0}\) of integers, with
\(c_0>0\) fixed. The linear case also follows from ordinary
simultaneous Dirichlet approximation. Partition into the
residue progressions of stride \(d\), then partition each
of their parameter intervals into blocks of lengths between
\(K\) and \(2K\), with \(K=\lfloor N^{c_0/(4D)}\rfloor\)
(decrease \(c_0\) if needed). No short leftover is necessary.
On each block, in local parameter \(t\), subtract the integer
leading monomial. The remaining degree-\(D\) term has size
\(O(N^{-c_0}K^D)=o(1)\); the other terms are arbitrary
polynomials of degree at most \(D-1\). Apply the induction
to those terms on that entire block. Earlier integer
polynomials remain integer-coefficient under an integer
affine change of parameter. Taking the small residual at
each of the fixed number of levels below \(1/(4D)\)
gives the assertion, with no restriction on the magnitude
of any real coefficient.

It follows that on every progression each of the indicated
floors is an exact integer polynomial plus **one of two constant
integer offsets**, pointwise. To handle nesting, localize the
innermost floors first. On each progression there are only
constantly many choices of the offset labels. For each choice
substitute its integer polynomials and constants into the
next layer. This gives a fixed finite list of ordinary polynomial
templates on the *whole* local parameter interval, regardless
of which points have that offset label. Refine that interval
simultaneously for all templates, then repeat through the fixed
nesting depth. This produces a partition by progressions still
of power length and, on each progression, only constantly
many exact ordinary polynomial profiles for the score. The
sets of parameters assigned to the profiles may be completely
scattered; the next bound does not require an interval of
hits for any one profile.

Fix one local parameter interval of length \(K\ge q^\gamma\)
and one score profile \(A(t)\). With only boundedly many true
hits there is nothing to prove. Otherwise interpolate its real
coefficients at distinct true integer parameters (all
differences have absolute value less than \(q\)). It is a
rational polynomial with denominator prime to \(q\), and
reduces modulo \(q\) to the affine residue \(a+dt\) of that
progression: the degree is bounded and there are more distinct
parameters than the degree. Its step \(d\) is nonzero modulo
\(q\), because the original progression lies in \([1,q]\)
and has length at least two.

The factors of \(f(Y)-A(t)\), after division by the leading
constant of \(f\), have positive \(Y\)-degree and can be made
monic in \(Y\). An absolute factor not defined over the
rationals has only boundedly many rational points by
intersection with a distinct conjugate. For each rational
absolutely irreducible factor of \(Y\)-degree at least two,
the [unequal-box determinant estimate](https://arxiv.org/pdf/math/0506497),
equation (3), in the box of sides \(K\) and
\(\max(K,\max_x|r_x|)\) gives \(O(q^\epsilon K^{1/2})\)
integer hits: its maximal monomial box weight is at least the
large side to the \(Y\)-degree. Finally a factor linear in
\(Y\) has form \(Y-B(t)\) with \(B\) a polynomial, by monicity.
If it has more than its degree many true hits, interpolate
\(B\) too with \(q\)-unit denominators. The identity
\(f(B(t))=A(t)\) modulo \(q\) is impossible: its left side
has degree zero or a positive multiple of three, while the
right side has degree one. Thus each profile hits at most
\(O(q^\epsilon K^{1/2})\) points. Summing over the partition,
using \(K^{1/2}\le K q^{-\gamma/2}\), proves the receiver.

This proof does not require the bracket-quadratic sieve of
§1. It rules out any supplied bounded-complexity native
generalized-polynomial sheet, but a large exact \(U^3\)
inventory is not yet shown to supply one.

## 5. A polylogarithmic upper for the exact native \(U^3\) inventory

**Unconditional with polynomial root height; no low-fold hypothesis.**
There is a constant \(c>0\) (for fixed height exponent and \(f\))
such that
\[
 \#\{(x,a,b,c)\in\mathbb F_q^4:
       \text{all cells occupied and }\Delta_a\Delta_b\Delta_cZ_x=0
       \text{ over }\mathbb Z\}
          \ll \frac{q^4}{(\log(3q))^c}.
\]
This is not a fixed-power upper. The exact equality formulation,
not just a correlation of scalar phases, is important. Explicitly,
for any vertex weights \(|w_x|\le1\), put
\(F_\theta(x)=1_{\mathrm{occ}}(x)w_x e(\theta Z_x)\). With
normalized counting measure on \(\mathbb F_q\), ordinary
\(U^3\) orthogonality yields
\[
 \int_0^1\|F_\theta\|_{U^3(\mathbb F_q)}^8\,d\theta
  =q^{-4}\!\!\sum_{\text{actual exact cubes}}\,
       \prod_{\omega\in\{0,1\}^3}
           \mathcal C^{|\omega|}w_{x+\omega\cdot(a,b,c)},
\]
where \(\mathcal C\) denotes conjugation. Even a bounded
nonfactorized cube weight or an extra physical signed phase
costs at most the very same unweighted count in absolute
value. Properness, nonzero lag or other restrictions can be
imposed by deletion. No weighted **structure inverse** is
asserted: an assumed large weighted value merely certifies
at least that many genuine exact unweighted cubes. The upper
is uniform for every such single-valued alphabet and every
sufficiently large good native prime, under the fixed height
bound; “typical prime” or near-sixth hypotheses are not used.

Write \(\delta\) for the normalized count. Apply
[Manners' exact approximate-polynomial theorem, Definition 1.3.1
and Theorem 1.3.3](https://arxiv.org/pdf/1811.00718) with degree two,
domain \(\mathbb F_q\), and the actual partial real-valued function
\(Z\). It gives exact agreement on at least \(\delta^{O(1)}q\) of
the occupied arguments with a degree-two nil-polynomial
\(F(r(x))\), of dimension \(D\ll\delta^{-O(1)}\) and complexity
\(M_0\le\exp(\delta^{-O(1)})\). The quantitative prime threshold
in this application is at most \(\exp(\delta^{-O(1)})\);
see the degree-two bound and threshold in Theorem 4.1.1 and
the degree-two specialization giving Theorem 1.3.3. Only
\(q\) much larger than this will be used.

Here are the needed coordinate and complexity details. In the
notation of that paper, pull back \(r\bmod\Gamma\) to \(\mathbb Z\)
and lift it to an actual polynomial \(G\)-valued map by
Proposition C.17. In its proposed coordinates the first-layer
functions are ordinary linear polynomials in \(x\), and the
second-layer functions have degree at most two, by Propositions
C.13–C.14. Proposition C.16 gives weighted-polynomial group
operations of the same layer degrees. Canonical right reduction
into the unit fundamental domain proceeds in **two** rounds,
not a number of rounds proportional to \(D\): subtract all
integer first-layer coordinates and then all integer second-layer
coordinates, with the corresponding group corrections.
This is the layer-by-layer construction in Proposition C.6.
The true inverse-theorem lift \(r(x)\), which need not be
canonical, is at bounded \(d_G\)-distance \(M_0\) from the identity.
Proposition C.19 bounds its coordinates by \((DM_0)^{O(1)}\).
By the polynomial group laws it differs from the canonical lift
on the right by one of at most \((DM_0)^{O(D)}\) lattice elements.
For any fixed choice of this lattice element the real output
\(F\) is a polynomial of weighted degree two in the canonical
coordinates (Propositions C.11 and C.13–C.14).

For the quantitative progression partition used here the ranks
are allowed to grow. First localize the at most \(D\) linear
coordinates by simultaneous Dirichlet on a step
\(d\le N^{1/4}\) on an interval of length \(N\): all transformed
linear coefficients have fractional parts \(\ll N^{-c/D}\).
Partition the residue progressions into blocks of lengths between
\(N^{c/(2D)}\) and twice that length, reducing absolute \(c\)
if needed. On each block every first floor is integer-affine
plus one of two constant offsets. Refine each possible offset
branch **separately on the whole block**. This costs at most
\(2^D\) in total cover multiplicity but does not multiply the
number of polynomials in a recurrence. The second-layer
coordinate formulas on a first-offset branch are now ordinary
polynomials of degree at most two. Localize their leading
quadratic coefficients simultaneously using the explicit
[Green–Tao quadratic recurrence, Proposition A.2](https://arxiv.org/pdf/math/0610604):
for \(d\le N^{1/4}\) their errors are
\(O(D N^{-c/D^2})\). Subdivide into blocks of length between
\(N^{c'/(D+1)^2}\) and twice that length, for sufficiently
small absolute \(c'\); on each block the noninteger
quadratic leading remainder is uniformly small. Apply the
linear Dirichlet step to the remaining linear polynomials
inside these blocks. Thus the final progression lengths
are at least \(q^\gamma\) with
\(\gamma\ge c_1(1+D)^{-4}\), when
\(\log q\ge C(1+D)^5\). The second offset branching costs
at most another \(2^D\). Integer-coordinate corrections and
the chosen lattice translate now give an exact polynomial
score profile of degree at most two in each local integer
parameter. The overall progression/profile family has
total length at most \(q\exp(\delta^{-O(1)})\), including
overlaps from these finite labels. The quadratic recurrence
with its explicit dimension dependence avoids any assumption
about the dependence of the implicit constant on a growing
list in the general recurrence theorem.

For completeness one can replace the fixed-\(\epsilon\)
unequal-box input here by a uniform small determinant. On a
progression of length \(K\ge q^\gamma\), either there are at most
two true hits or interpolate the quadratic score profile \(A(t)\)
at three of them. Its coefficient height is \(q^{O(1)}\) by
the actual root heights, and the denominators are prime to
the native \(q\). The profile is nonconstant (true scores are
distinct), so \(f(Y)-A(t)\) is absolutely irreducible: it is
monic in \(Y\) up to a fixed scalar, and a linear-in-\(Y\)
factor would give a polynomial \(B(t)\) with
\(f(B(t))=A(t)\), impossible since \(1\le\deg A\le2\).

Clear denominators and use auxiliary primes \(r_0\asymp K^{3/5}\).
Each nonsingular actual integral point has a nonzero partial
derivative of logarithmic size \(O(\log q)\), so is smooth
modulo a \(1-o(1)\) proportion of these primes, in the range
of \(\delta\) used below. Singular points cost \(O(1)\).
For a fixed smooth residue cell use the \(2k\) integral
monomials \(t^iY^j\), \(0\le i<k\), \(j=0,1\), with
\(k\asymp_{f,C}\log q/\log K\) and a sufficiently large fixed
constant. A local integral one-variable implicit chart makes
each evaluation determinant divisible by
\(r_0^{k(2k-1)}\). The archimedean bound is
\((2k)!\,K^{k(k-1)}q^{Ck}\), strictly less than that prime
power. There is a nonzero auxiliary polynomial of \(Y\)-degree
at most one in each cell with enough points; it is coprime to
the cubic and gives \(O(k)\) points by Bézout. There are
\(O(r_0)\) smooth residue cells. Averaging primes proves an
upper \(O(kK^{3/5})\) per progression/profile, without a
nonuniform small-\(\epsilon\) constant.

Summing the upper via \(K^{3/5}\le K q^{-2\gamma/5}\) and
the total cover length gives at most
\[
               \exp(\delta^{-O(1)})q^{\,1-c_2\delta^{O(1)}}
\]
true hits. If \(\delta\ge(\log q)^{-c_3}\) for a sufficiently
small fixed \(c_3>0\), this contradicts the inverse theorem's
\(\delta^{O(1)}q\) exact hits. This proves the polylogarithmic
upper above. In particular the argument does **not** exclude a
cube density such as \(\exp(-\sqrt{\log q})\); the synthetic
obstruction of §2 is consistent with the quantitative range.
