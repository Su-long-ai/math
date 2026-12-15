# Fixed-cutoff auxiliary receivers at the true height

2026-12-15 UTC · **Proved sector bounds and one packing supplier.
The global smooth fourth moment is still open.**

## 1. Diagonal-order quotient moments at height extremality

Fix \(y\) and take the true smooth height extremizer \(T\) for
\(E_y(T)/T^\gamma\), with \(\gamma>2/3\), as in the
[primitive envelope](polylog-friable-energy-primitive-envelope.md).
Write \(E=E_y(T)\). After its genuine height/gcd reductions, keep
a fixed coefficient cell \(x_i=c_i b_i\), with actual \(b_i\)
nearly full height and pairwise private on each word, but no
need for a globally fixed prime coloring in this paragraph.
Let \(K\) be the primitive quotient polynomial of the
[transport receiver](polylog-friable-energy-transport-max-cut.md).
For each fixed \(k\),
\[
                         \|K\|_{2k}\le E T^{-\gamma/2+o(1)}.       \tag{1}
\]

For proof, at any step of a sequential transport decoding, incoming
divisors \(d_i\) divide the actual original roots \(x_i\).
Forget restrictions except smoothness and membership in these four
divisibility slices. Additive orthogonality and Hölder bound the
completions by the product of the four actual slice \(L^4\) norms,
hence by \(E(\prod_i d_i)^{-\gamma/4}\) by height extremality.
A prescribed literal affine shift can also be included by an
absolute Fourier phase. The total log weight of the prime transport edges is \(4k\log T+o(\log T)\), because a vertex's incident
weight is \(4\log T+o(\log T)\) and each edge is counted twice.
Along any complete order each edge is incoming exactly once. Thus the
product of completion bounds is \(E^{2k}T^{-\gamma k+o(1)}\).
Outgoing destination encodings and dyadic height bookkeeping
are subpower at fixed \(k\). This proves (1). Near \(E=T^{\gamma+o(1)}\)
it is of diagonal order.

For the fixed global private palettes already obtainable by
subpower pigeonholing, the basic diagonal-order bound has an
even simpler proof. Each equality of quotient products
separately fixes each of the four column products, since
their prime palettes are globally disjoint. Reveal one half
of the words, then list factorizations of the four products
into the other \(k\) column entries. Fixed-order divisor bounds
give \(T^{o(1)}\) choices for those entries, so
\(\|K\|_{2k}\le T^{o(1)}\sqrt{\#\mathscr W}\). This does not
give a bound uniform at \(k\) a power of \(\log T\):
the destination allocation, or the growing-order divisor bound,
must then be charged. In particular it does not overcome the
all-palette Poisson loss or supply a positive real phase test.

## 2. Two private factors from short top-prime palettes

Suppose the two specified roots in one shore have genuine
coprime marks \(d_1,d_2\), and \(D=d_1d_2\).
Let \(F_i(\theta)\) sum over actual smooth roots in the
\(d_i\)-divisible slice. Orthogonality gives an exact identity:
\[
 \|F_1F_2\|_2^2
    =\sum_l r_{T/d_1}(d_2 l)\,r_{T/d_2}(d_1 l),
\]
where \(r_Z\) is the ordered true difference count for the
corresponding original cofactor set up to height \(Z\).
Bound one factor by its entire root count; summing the other
over \(l\) uses only actual pairs in one arithmetic progression
modulo the other mark. Thus
\[
 \|F_1 F_2\|_2^2 \ll
       T^{2/3+o(1)}D^{-1/3}(1+T/D)^{1/3}.                         \tag{2}
\]
In particular when \(D=T^{1+o(1)}\) the norm costs
\(T^{1/6+o(1)}\) per pair of labels.

Assume the marks come from fixed top-prime palettes
contained in \([c(\log T)^{3/2},(\log T)^{3/2}]\), for fixed
\(c>0\), with at most \((\log T)^\sigma\) primes per palette.
For \(D=T^{\lambda+o(1)}\) the number of label pairs is at
most \(T^{\lambda s_\sigma+o(1)}\), where
\(s_\sigma=\max(0,(2/3)(\sigma-1))\). Indeed there are at most
\((2\lambda/3+o(1))\log T/\log\log T\) distinct primes in
a squarefree marked product of that height, and counting its
subsets and two coprime assignments gives this exponent.
Primitive roots supply squarefree private marks in this use,
not arbitrary composite labels.

For \(D=T^{1+o(1)}\), Cauchy with the unrestricted opposite shore
therefore costs at most \(T^{1/6+s_\sigma+o(1)}\sqrt E\).
This is \(o(E)\) in a putative near-\(3/4\) extremizer at
\(\sigma<21/16\) with a strict margin. If *both* shores each
supply two such marks of product nearly \(T\), Cauchy on
the two constrained scores gives the absolute bound
\(T^{1/3+s_{\sigma_L}+s_{\sigma_R}+o(1)}\).
It is strictly below \(T^{3/4}\) for \(\sigma_L,\sigma_R<21/16\).
For one shore with \(0<\lambda\le1\), the relative saving
condition at exponent \(\beta\) is
\(\lambda(1/3-s_\sigma)>(1-\beta)/2\), directly from (2).

One can specify these palettes by short residue menus:
if \(m\ge(\log T)^{3/16+\theta+\eta}\) is polylogarithmic
and at most \((\log T)^\theta\) residue classes are given,
with fixed \(\theta<1,\eta>0\), counting the ambient integers
puts the top primes from those classes in a palette of size
\((\log T)^{21/16-\eta+o(1)}+(\log T)^\theta\).
All such adaptive menus over polylogarithmic moduli can be
unioned at subpower cost. This is a positive receiver for actual
prime mass in the menus; no theorem here supplies that mass.

## 3. Packing does supply genuine shorter reuse

Take \(M\ge T^{\beta-o(1)}\) actual primitive words in one
fixed cell. Give the two same-side roots \(x_1,x_2\)
deterministic private coprime marks \(q_1,q_2=T^{\gamma+o(1)}\),
where \(\gamma>1/2\). Group words by these marks and a literal
opposite root \(x_3\). There are at most
\(T^{(2\gamma+1)/3+o(1)}\) cells by the actual smooth population
bound. Whenever \(2\gamma+1<3\beta\), Cauchy gives at least
\[
           T^{-o(1)}M^2/T^{(2\gamma+1)/3}
\]
ordered distinct pairs of words in those cells, after subtracting
self pairs. These are not static repeats of one representation.
If two source sums were literally equal, \(q_1q_2\) would divide
the corresponding difference of one same-side root of height
at most \(T\); since \(q_1q_2>T\), both source roots would agree,
then so would the fourth root. Thus the pairs supply a genuine
nonzero relation
\[
      q_1\Delta u_1+q_2\Delta u_2=x_4-x_4'\ne0
\]
with the other root actually shared. One can also group by a
third private \(x_4\)-mark of exponent \(\gamma_4>0\) provided
\(2\gamma+\gamma_4+1<3\beta\). This is substantially below the
corresponding paid ultra-long three-mark threshold in the
[native receiver](polylog-friable-energy-native-second-readings.md#6-three-very-long-marks-suffice-when-the-fourth-root-is-shared).

For the converse warning, a single private squarefree near-full
\(b_i\) has \(O(\log T/\log\log T)\) primes in the retained top bank.
Choosing a fixed fractional number uniformly produces the intended
log-height fraction with variance \(O(\log T\log\log T)\) by
the elementary hypergeometric variance formula. There are many
actual independent choices even in one bounded-ratio dyad by
pigeonholing the log-size window, but their total number is
still \(T^{o(1)}\). This real mark abundance does not bridge the
fixed-power gap between the two exponent thresholds.

## 4. Signed ordinary-modulus parity at all fixed polynomial scales

For a fixed genuine word with four squarefree pairwise-private
\(b_i=T^{1+o(1)}\) supported on the top band, the four
Jacobi parity signs \(((b_i/m))_{i=1}^4\) are equidistributed
with fixed-power relative error on odd squarefree unit moduli
\(m\asymp M=T^\nu\), for every fixed \(\nu>0\).
The error bound for each nontrivial product of signs is
uniform with any additional real linear phase in \(m\).
This strengthens the signed receiver in the
[ordinary-modulus section](polylog-friable-energy-signed-cross-moduli.md#1-sign-balance-on-the-true-integer-diagonal),
not the unsigned moment.

For a nonempty product \(A\) of the four \(b_i\)'s, quadratic
reciprocity after fixing the class modulo 8 gives a primitive
quadratic character of odd squarefree conductor \(A\).
Here \(T^{1-o(1)}\le A\le T^{4+o(1)}\); all prime powers are
at most the original log cutoff, and they avoid any fixed
finite bad primes. Use
[Cochrane–Granville–Zheng, Corollary 1](https://arxiv.org/html/2601.10927v1#S1.SS2)
with the fixed function \(f(x)=x\) and sufficiently small
fixed \(\delta\) depending on \(\nu\).
Expand squarefreeness by the divisor \(\ell^2\) and unit
restrictions by a divisor \(e\) of the polynomial-height
product of the actual roots. First remove \(\ell>M^{1/8}\)
by the elementary square tail; in the remaining sums \(\ell\)
is coprime to the unit restriction, and \(e>M^{1/4}\) costs a
fixed power by the divisor bound and the counting of multiples.
For the other terms the remaining interval has length
\(\gg M^{1/2}\). The fixed modulo-8 restrictions are absorbed
into translations and multiplication by a unit modulo \(A\).
Split into intervals of length at most \(A\). Their general
real linear phase reduces to the nearest frequency \(b/A\)
with bounded partial-summation cost; intervals below the
corollary's lower length threshold are treated trivially.
Choosing \(4\delta(1+\epsilon)<\nu/4\) leaves a fixed margin
in all these estimates. Summing \(M/(\ell^2 e)\) and the
subpower divisor factors gives the asserted power error.
Expand the sixteen sign patterns by ordinary finite Fourier
inversion. On any nonzero real shift the Ramanujan factor
still requires the actual ordinary divisibility; compensating
Gauss signs on the original unsigned expression are not
removed by this scattering result.
