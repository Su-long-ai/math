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
