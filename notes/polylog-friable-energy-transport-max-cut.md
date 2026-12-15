# Exact transportation moments for true sums, gaps and primitive quartets

2026-12-15 UTC · **Proved receivers; no proof of the unrestricted target.**
Here \(X^{o(1)}\) can depend on the fixed moment order, on a fixed
height exponent, and on fixed parameters in the cutoff. All pairs and
words are the actual integers in the indicated stock, not freshly chosen
representatives of independent residues. A torus variable is one
independent Haar phase \(z_p\) per prime; \(z(a/b)\) denotes its exact
rational character.

## 1. Common literal sums or gaps: an unrestricted integer statement

Take any family of \(R\) ordered positive pairs bounded by \(X\), all
with one literal sum \(s\), or all with one literal nonzero difference
\(h\). For either \(r(a,b)=a/b\) or \(r(a,b)=ab\), the number of exact
rational identities
\[
 \prod_{j=1}^{k}r(a_j,b_j)=\prod_{j=k+1}^{2k}r(a_j,b_j)
\]
is at most \(R^k\exp(o(k\log X))\), uniformly for
\(1\le k\le(\log\log X)^C\) with fixed \(C\). This is a bound for
\(2k\)-words, not an equality about residues. No smoothness is needed.

For ratios divide each pair by its gcd \(g\) to get coprime \(A,B\).
For products first restrict to a fixed gcd cell and cancel the common
\(g^{2k}\) on both sides; recombine the cells by the triangle inequality
in \(L^{2k}\). There are at most \(\tau(s)\), respectively \(\tau(|h|)\),
cells, and \(\sum_g\sqrt{R_g}\le \sqrt{\#g\cdot R}\).

At each prime match positive and negative exponent units between the
\(2k\) labelled pair vertices. No edge stays in one vertex, since its
two normalized coordinates are coprime (for products both coordinates
have the same sign). Give each edge weight \(\log p\). A maximum cut
exposes at least half the incident log weight at *every* vertex, or
flipping that vertex would improve it. Reveal the smaller side, adding
arbitrary extra vertices to reveal exactly \(k\). Encode to which still
hidden vertex and coordinate the exposed units go. Keep track of
exponents as aggregate counts at \(p\le(\log X)^\kappa\), \(0<\kappa<1\):
this costs \(O(k(\log X)^\kappa\log(k\log X))\) bits up to a constant.
Above that breakpoint, at most \(O(k\log X/\log\log X)\) units are
allocated, with \(O(k)\) choices per unit. The total is \(o(k\log X)\)
in the stated range. The extra gcd labels for hidden ratios also cost
\(o(k\log X)\). For a hidden pair the revealed divisors \(d_A,d_B\)
are coprime and satisfy \(D=d_A d_B\ge\sqrt{AB}\). Its smaller root
is at most \(D\), and the literal relation \(A+B=s/g\) or
\(A-B=h/g\) puts that root in a single residue class modulo \(D\).
There are at most two orientations for a common sum and one for a
signed nonzero gap. This proves the count, including repeated words.

A useful variant for fixed \(k\) and the actual
\(y=(\log X)^{3/2}\) alphabet allows arbitrary removed divisors
\(d_a\mid A,\ d_b\mid B,\ d_a d_b\le X^\theta\), keeping the trimmed
ratio \((A/d_a)/(B/d_b)\). One may include every allowed mark, with
subpower multiplicity per original pair. The incoming product still
satisfies \(D\ge\sqrt{AB}\,X^{-\theta/2}\). The smaller true smooth
root lies in one progression of at most \(O(1+X^{\theta/2})\) indices,
so the [actual progression receiver](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
gives at most \(X^{\theta/6+o(1)}\) completions. The partner and
its available marks then follow at subpower cost. Revealing exactly
\(k\) now gives the bound \(X^{k\theta/6+o(1)}R^k\).

## 2. Actual real fourth moments twisted by multiplicative phases

For a set \(A\) of \(N\) true smooth roots put
\(r(h)=\#\{(a,b)\in A^2:a-b=h\}\), \(E=\sum_h r(h)^2\), and
\[
 H(z)=\sum_{h\ne0}\left|\sum_{a-b=h} z(a/b)\right|^2.
\]
It is nonnegative and is exactly the real additive fourth moment
of the twisted stock minus its \(N^2\) zero-gap contribution.
From section 1, triangle inequality over \(h\) gives for fixed \(k\)
\[
 \|H\|_k\ll X^{o(1)}\sum_{h\ne0}r(h)\le X^{o(1)}N^2.
\]
The same conclusion with an extra \(X^{\theta/6}\) holds for the
trimmed variant on the very same literal gaps. For nonnegative
subpower weights one can apply the unweighted bounds level by level.

This gives a uniform way to pay words whose true rational quotient
\((a/b)/(c/d)\) lies in any one a posteriori palette of at most
\(B_0\log X/\log\log X\) specified primes, with \(B_0\) fixed.
On each of those phase coordinates place an independent normalized
triangular density supported in \([-c/\log X,c/\log X]\);
else use Haar. Their Fourier coefficients are nonnegative. For any
such quotient the sum of absolute valuations is \(O(\log X)\), so
taking \(c\) small gives expected real character at least \(1/2\).
The product density has supremum \(X^{B_0+o(1)}\) and
\(L^{k/(k-1)}\) norm at most \(X^{B_0/k+o(1)}\).
Hölder with a sufficiently large fixed \(k\) costs
\(O_\varepsilon(X^\varepsilon N^2)\) for that palette, or
\(O_\varepsilon(X^{\theta/6+\varepsilon}N^2)\) in the trimmed case.
This is uniform in the palette but does not pay an exponential
library of unrelated palettes. No such palette concentration is
proved for excess additive energy.

For ordinary primes \(p\asymp Q=X^\beta\) with \(\beta>0\) fixed,
use \(H_p(\chi)\) defined by the same formula with the multiplicative
characters modulo \(p\); there are no zero roots modulo these primes.
For a true nonzero literal gap, character orthogonality first counts
multiplicative words modulo \(p\). An exact rational equality is
controlled by section 1. A nonzero numerator difference of height
\(X^{O(k)}\) has at most \(O_\beta(k)\) prime divisors in the prime
bank. Using the prime-number theorem to average over this bank gives
\[
 \mathbb E_{p\asymp Q}\sum_\chi
       \left|\sum_{a-b=h}\chi(a/b)\right|^{2k}
 \ll X^{o(1)}\big(Qr(h)^k+r(h)^{2k}\big).
\]
Consequently, by Minkowski on the prime-character measure with
counting mass on each character group,
\[
 \left(\mathbb E_p\sum_\chi H_p(\chi)^k\right)^{1/k}
     \ll X^{o(1)}\big(Q^{1/k}N^2+E\big).
\]
If \(E\ge X^{3/4-o(1)}\) and \(N\le X^{1/3+o(1)}\), choose a fixed
\(k>12\beta\). For \(1-o(1)\) of the primes, only \(X^{o(1)}\)
characters have \(H_p(\chi)\ge E/X^{o(1)}\), with a fixed choice of
subpower threshold loss; this is Markov on the displayed estimate.
This does *not* assert the same bound for a threshold losing an
arbitrary fixed power. It also does not itself bound \(E\): the
principal character is necessarily present, and the nonzero aliases
above are not a signed error saving.

## 3. Full primitive rectangles have a stronger fixed-order receiver

At the primitive height \(T\), restrict to one genuine coefficient
cell \(x_i=c_i b_i\) from the
[primitive reduction](polylog-friable-energy-primitive-envelope.md),
with fixed \(|c_i|=T^{o(1)}\), \(b_i=T^{1+o(1)}\) all smooth,
pairwise coprime and coprime to the whole coefficient tuple.
Take any actual family \(\mathscr W\) of \(B\) rectangles
\(x_1-x_2=x_3-x_4\) in this cell and put
\[
 K(z)=\sum_{w\in\mathscr W} z\!\left(\frac{b_1b_4}{b_2b_3}\right).
\]
The same transport now has four endpoints per vertex and degree
\((4+o(1))\log T\). Coefficient coprimality is needed for the actual
CRT step; just a common gcd equal to one is not enough.

If the incoming four coprime divisors have product
\(T^{x+o(1)}\), sort them decreasingly as \(d_1,d_2,d_3,d_4\)
with the corresponding coefficients and signs. Choose the first
two smooth multiples, then select the third in an arithmetic
progression determined by the fourth divisor; the fourth integer
is determined by the literal linear equation. The count is at most
\[
 T^{o(1)}(T^2/(d_1d_2))^{1/3}
          (1+T/(d_3d_4))^{1/3}.
\]
Indeed \(d_3,d_4\) are coprime and \(d_4\) is coprime to the third
coefficient. If the two smaller divisors have product at most \(T\),
the exponent is \(1-x/3\); otherwise the two larger have product
at least \(T^{x/2-o(1)}\). Thus a uniform exponent is
\[
 g(x)=\begin{cases}1-x/3,&0\le x\le 2,\\ (4-x)/6,&2\le x\le4.\end{cases}
\]
Terms of size \(T^{o(1)}\) in heights and dyadic endpoints do not
affect these exponents. A usual maximum cut, revealing exactly
\(k\) words, therefore gives \(\|K\|_{2k}\le
T^{o(1)}\sqrt{BT^{1/3}}\).

There is a stronger sequential encoding. For \(B=T^{b+o(1)}\),
\(1/3\le b\le1\), fix any vertex order; pair it with its reverse.
The two incoming exponents at each vertex add to \(4+o(1)\).
Write \(f(x)=\min(b,g(x))\) since one can instead index the whole
stock. With \(x\le2\), \(f(4-x)=x/6\), and
\(\min(b,1-x/3)+x/6\le(1+b)/2\). The same bound holds for
\(x\ge2\) by symmetry. Thus one orientation has aggregate decoding
cost at most \(2k(1+b)/4\) in the exponent. Record its direction
and subpower divisor-size bins first. Decode each word using its
incoming divisors or a stock index, whichever is cheaper; only
after that reveal which outgoing prime units reach the later
vertices and which slots they enter. These allocation labels have
subpower total cost for fixed \(k\), and require no information
about the later values. This proves
\[
               \|K\|_{2k}\le T^{(1+b)/4+o(1)}
               \quad (k\text{ fixed}).
\]
The direct \(L^2\) bound is \(T^{o(1)}\sqrt B\), since for a true
reduced quotient, dividing its known numerator and denominator
into the respective two private factors costs a divisor factor.

For another estimate, take a balanced \(k+k\) maximum cut.
If \(a_i,b_j\) are the internal weights at vertices on opposite
sides and \(w_{ij}\) is their edge weight, swapping them changes
the cut by \(2(a_i+b_j+w_{ij})-\deg i-\deg j\). Thus one side
has every internal weight at most \((2+o(1))\log T\); hide that
side. The mean cut bound for balanced random partitions implies
the chosen cut has weight at least
\((4k^2/(2k-1)-o(1))\log T\).
For the hidden side use \(g(x)=(4-x)/6\) for each \(x\ge2-o(1)\).
This yields the independent bound
\[
         \|K\|_{2k}\le T^{(k-1)/(3(2k-1))+o(1)}\sqrt B.
\]

The one-palette positive test from section 2 also applies to \(K\):
each Fourier coefficient is nonnegative even though \(K\) can be
complex. This provides a stronger payoff for a supplied true chart.
No such chart is established. All three transport encodings must
charge allocation labels; the fixed-order sequential exponent
cannot be used unchanged when \(k\) grows like a power of \(\log T\).
Indeed even a constant Poisson bias on the full prime palette has
each squarefree word's expectation \(T^{-o(1)}\), but its dual norm
only becomes \(T^{o(1)}\) for \(k\gg\pi(y)/\log T\); it then forces
\(\|K\|_{2k}\ge B T^{-o(1)}\) rather than a stronger
fixed-order exponent. A concentration mechanism using the original
cutoff, not a formal jump to such growing moments, remains necessary.


## 4. Same receiver for a true unit-coefficient relation with gcd overlap

For a word satisfying one fixed signed unit-coefficient equation
\(\sum_i\varepsilon_i b_i=c\), form the reduced rational quotient
with two positive and two negative slots. Allocate the remaining
exponents after opposite-sign cancellations to their actual relevant
slots, up to their true valuations. Pairwise root coprimality is not
needed in this paragraph.

If the incoming divisors at the two late slots have \(g=\gcd(d_3,d_4)\),
every prime of \(g\) lies only on the same sign side of the *reduced
quotient*, hence is coprime to both earlier divisors. The early
pair has its known signed sum modulo \(g\), giving the second
early coordinate the extra coprime modulus \(g\). After choosing
it, the last two variables give the congruence of period \(d_4/g\)
for \(b_3/d_3\). Thus, for sorted logarithmic exponents
\(x_1\ge x_2\ge x_3\ge x_4\), \(z=\log_T g\le x_4\), write
\(u=x_1+x_2,\ w=x_3+x_4,\ x=u+w\). Three times the completion
exponent is at most
\[
 C=1-x_1+(1-x_2-z)_++(1-w+z)_+.
\]
For \(x\le2\), both positive-part arguments are nonnegative,
since \(u\ge w\) and \(x\ge 2x_2+2z\). Hence \(C=3-x\).
For \(x\ge2\), the cases both positive, only late positive, only
early positive, or neither, all give \(C\le(4-x)/2\):
respectively use \(x\ge2\), \(2z\le w+x_1-x_2\), \(u\ge w\),
and \(x\le4x_1,\ x_1\le1\). So the same \(g(x)\) from
section 3 is valid. Small height slacks contribute \(o(1)\).
If the entire quotient loses at most \(2\sigma\log T\) to
opposite-side cancellations, this changes the forward/reverse
exponent by at most \(\sigma/3\), using the \(1/3\)-Lipschitz
property of \(f\). This assertion does not assume a nonunit
coefficient is invertible; for these a gcd loss or explicit
coprimality is additionally required.
