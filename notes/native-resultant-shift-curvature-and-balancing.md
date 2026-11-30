# Real affine virtual chords and a forced spread of shifted native classes

**A proved quantitative marked result, not a short selector for the whole
cubic fibre.** In a long record at the actual \(p,d\)-only marked square,
a polynomial number of integer shifts have almost disjoint ratio
squareclasses. Except for a bounded loss, every one of those classes
records all four distinct actual \(q,s\) marks with odd parity. A second
application gives genuinely private exterior odd factors for a growing
list of fixed shifts, accommodating even a whole-pair, nonseparable mask.

## 1. The actual resultant over its true horizontal is a rational code

Put \(H=a+b-c-e\), \(Q_0=a^2+b^2-c^2-e^2\), and
\(R=(a-c)(a-e)(b-c)(b-e)\) for real roots \((a,b;c,e)\). As usual
use \(R,H,d\ne0\). In monic depressed units \(d=f(a)+f(b)-f(c)-f(e)\)
and \(f(X)=X^3+kX\). Define
\[
 L_\pm=\tfrac12(Q_0/H\pm H),\qquad N=(4Hd-H^4-4kH^2)/3 .
\]
The four-point identity \(4R=Q_0^2-N\) gives the exact physical
\[
 L_+-L_-=H,\qquad f(L_+)-f(L_-)=d+3R/H .
\]
This is a rational approximate chord whose scalar error is exactly
\(3R/H\), not a claim that either endpoint belongs to the input. In the
true native crossed notation \(q\mid a-e,\ s\mid b-c\), with \(q,s\nmid H\),
one has respectively \((L_+,L_-)=(b,c)\bmod q\) and
\((L_+,L_-)=(a,e)\bmod s\), since the ratio \(Q_0/H\) is the other
crossed pair's centre modulo each prime. By the
[rank-one gap identities](true-rank-one-gap-codes-at-ordered-native-lock.md),
the distances \(L_+-b,L_+-a,c-L_-,e-L_-\) are the four entries there.

For counting and height in the remainder we work in **original**
coordinates, even if the primitive cubic \(F(X)=\alpha X^3+\beta
X^2+\gamma X+\zeta\) has moving polynomial-height coefficients. Put
\(Z=R/H\) in these units and let \(d\) denote the corresponding nonzero
original score. If a prime \(\ell\mid H\) does not divide \(d\), then
\(a+b=c+e=S\) over the residue field, and
\[
 d=(3\alpha S+2\beta)(ce-ab),\qquad R=(ce-ab)^2
                         \pmod\ell .
\]
In particular \(v_\ell(Z)=-v_\ell(H)\) exactly. Hence for any supplied
nonzero exact rational \(Z=z\), every prime of the true \(H\) belongs
to the support of \(d\,\operatorname{den}(z)\). The bounded-height
smooth-support lemma gives \(M^{o(1)}\) values of \(H\). Then \(R=Hz\)
is known and its four signed factors determine the shape up to a
common translation. An actual translation has quadratic leading
coefficient \(3\alpha H\ne0\) in the exact scalar equation and so at
most two choices. Thus at fixed \(d\), \(Z\) codes the **entire** true
block up to \(M^{o(1)}\) multiplicity, including freely attached actual
marks (divisor-many on their nonzero true gaps). This covers any fixed
integer cubic as well. Affine depression \(X\mapsto A X+B\) scales
\(R/H\) by \(A^3\); it must not be used to turn bounded original heights
into bounded moved heights in the estimates below.

There is a useful native valuation comparison even if foreign
horizontal denominators vanish at the actual marked primes. For the
true four-exclusive pairs from the
[marked square](paired-both-open-four-exclusive-primes.md),
\(R_1\) is divisible by \(q_1,s_1\) and prime to \(q_2,s_2\), and
vice versa. At its own primes \(H_i\) is a unit. Therefore
\[
 \begin{array}{ll}
 v_r(Z_1/Z_2)>0 & (r=q_1,s_1),\\
 v_r(Z_1/Z_2)<0 & (r=q_2,s_2).
 \end{array}
\]
Foreign horizontal divisibility reinforces these strict inequalities.
They do not imply odd valuation. Alternatively for fixed nonzero
integer \(\lambda\) the Möbius coordinate \(R/(R+\lambda dH)\) is
\(0\) modulo its native \(q,s\) away from \(\lambda\), and \(1\) to
the full depth of an actual pole \(\ell\mid H,\ell\nmid d\) (exact
depth when \(\ell\nmid\lambda\)). It has a new pole where its denominator
vanishes away from \(\lambda dH\). This Möbius statement uses a shift
unit at the native axes. It is not the same as shifting by multiples
of \(q s\) below.

## 2. Exact elimination of the proportional resonance at the \(p,d\) square

For an actual labelled pair put
\[
       b_i=q_i s_i H_i,\quad
       A_i(c)=R_i+c\,b_i,\quad
       Y_i=R_i/b_i,\quad
       \Delta=R_1 b_2-R_2 b_1 .
\]
We use \(A_i(c)\) for these integer shifts, not for the input root
set. Unlike a prescribed field singularity, \(\Delta=0\) is an
exactly detectable relation of two entire physical codes. At fixed
first full record and target true \(q_2,s_2\) it determines
\[
             Z_2=Z_1(q_2s_2)/(q_1s_1)
\]
exactly. By §1 there are \(M^{o(1)}\) true target blocks in that
case, regardless of the bounds on their individual horizontal atoms.
With raw full first record budget \(M^{o(1)}n^4/P\), summing the
\(O(QS)\) possible labels gives an absolute
\(M^{o(1)}n^4QS/P\) bound on this precise resonance.

The actual marked squared lower at \(p,d\) only is
\(T/(P^2(\log n)^{O(1)})\). For \(P=n^a,Q=n^b,S=n^{b'}\)
and \(T\ge n^{5+\delta}\), the resonance is negligible at the strict
inverse margin \(a+b+b'<1+\delta\), since its ratio to the lower
is at most \(M^{o(1)}n^{a+b+b'-1-\delta}\).
Use this on genuine labelled records, before any sampling of shifts.
The four-exclusive and long-gap prunes from the same square can be
made independently, since every actual pair there carries only
divisor-size label multiplicity and they have the stated power
saving on the original record. No \(q,s\)-locked relabelling is used.

## 3. Bounded-curvature integer comparison

Suppose in original coordinates every one of the genuine four gaps
in each block is \(\gg M^{1-\rho}\), so
\[
 M^{4-4\rho}\ll |R_i|\ll M^4,\quad
 |H_i|\ll M,\quad QS\ll M^\beta .
\]
The notation \(\beta\) in these size constraints is solely the height
exponent of the large-prime product, not the quadratic coefficient
of the primitive cubic. Let
\[
 L=\lfloor M^\lambda\rfloor,\quad
 1<L<\min(q_1,s_1,q_2,s_2),\quad
 \lambda+\beta+2\rho<1,\quad 3\lambda+2\beta+12\rho<2 .
\]
There are positive margins for \(n\asymp M^{1/2}\), \(Q,S\) just
above \(n^{1/2}\), small fixed \(\rho\), and small fixed \(\lambda>0\).
The result holds wherever the explicit inequalities hold, not for
arbitrarily near-full density or after a coordinate dilation. It
does not require \(|H_i|\) to have a near-maximal lower bound.

Each \(A_i(c)\) has its original sign and \(|A_i(c)|\asymp |R_i|\) on
\(1\le c\le L\). All those values for one \(i\) have **different**
signed squareclasses. In fact if two belong to \(e\), they are
\(e z^2,e w^2\) for nonzero integers with distinct absolute values;
their difference has absolute value \(\gg\sqrt{|R_i|}\) by the integer
square spacing and \(|e|\ge1\). But
\(|b_i|L\ll M^{1+\beta+\lambda}=o(M^{2-2\rho})\).
This applies even if all these original resultants are negative.

There is also a mixed estimate that is not inferred from the individual
injectivity. For any prescribed signed squarefree \(e\), membership of
\([A_1(c)/A_2(c)]\) in that class implies that
\[
 y(c)=\sqrt{A_1(c)A_2(c)/e}\in\mathbb Z_{>0}.
\]
When the signs disagree there are no such arguments. Otherwise the
smooth function on the whole real interval has
\[
    y''(c)=
    -\frac{\Delta^2}{4\sqrt{|e|}\,|A_1(c)A_2(c)|^{3/2}},\qquad
    |y''(c)|\ll M^{-2+2\beta+12\rho}.
\]
This follows by differentiating the square root of the product of two
linear factors; the identity \(2A A''-(A')^2=-\Delta^2\)
for \(A=A_1A_2\) gives the numerator. If \(\Delta\ne0\), three
different integer arguments with integer ordinates would give a
nonzero integer area determinant by strict concavity. Its absolute
value is at most \(\frac12L^3\sup|y''|<1\), by bounding the
interpolation error at the middle point and multiplying by the
extreme horizontal separation. This is impossible. Thus each
signed ratio class occurs at most **twice** among all \(L\) shifts,
not just with an average over data.

For each such true pair exclude at most eight \(c\)'s in the range.
At own \(q_i\) and \(s_i\), \(r\mid R_i,b_i\) and \(b_i/r\) is a unit.
Exactly one residue of \(c\) per axis can cause depth at least two.
At each foreign prime \(r\), \(R_i\) is a unit so there is at most
one residue giving a cancellation (none if \(r\mid H_i\)). As
\(L\) is below all four primes, each exclusion costs at most one
integer \(c\). All remaining comparisons consequently have the
four genuine native axis primes appearing at valuations \(+1,+1\)
and \(-1,-1\) in \(A_1(c)/A_2(c)\), even when they were originally
at even or higher depth in a native resultant. Their signed
squareclass contains the primes of both genuine colours. Any
specified polynomial-height squareclass allows only \(O(1)\)
possible label quadruples in the power bands, by divisor count
on distinct large prime factors of its canonical representative.
In a family with disjoint prime supports across colours this records
the two native colours up to the finite orientation ambiguity.
Thus *at every surviving true pair* there are \(\gg M^\lambda\)
different short-height squareclasses with this actual parity
certificate. This rules out compression of its shift family to a
supplied class list of length \(o(M^\lambda)\). It does not show
that one given shift has a globally short class list.

## 4. An arbitrary whole-pair mask and simultaneous private real contacts

At each genuine nonresonant pair take any nonzero integer mask \(B_0\)
of polynomial height **supplied before the shifts**, even depending
jointly on both full actual records. Include \(\Delta\), all native
labels and both denominators \(b_i\). For any fixed such pair and fixed
integer mask \(B\), a condition that the outside odd support of
\(A_i(c)\) has product at most \(V\) is a menu of at most
\(2V M^{o(1)}\) signed squareclasses, if \(B\) has polynomial height.
Indeed enumerate the outside squarefree part and sign; the remaining
squarefree part divides \(B\) and itself has polynomial height,
bounded by the individual \(A_i(c)\). By the same reasoning and §3
this failure holds at \(\ll V M^{o(1)}\) shifts. For a ratio
\(A_1(c)/A_2(c)\) the statement is also available by the mixed
multiplicity-two bound, with its own constant height exponent.

The menu bound still holds if \(B\) is the product of
\(m=(\log M)^{o(1)}\) polynomial-height factors. Only divisors up
to \(M^C\), for a **fixed** \(C\) from one target, are needed:
for fixed \(0<u<1\) their number is
\[
 O\!\left(M^{Cu}
      \exp\{O_u((1+\log|B|)^{1-u})\}\right).
\]
This is the [truncated Rankin bound](anchored-invariant-mark-river.md):
order the primes of \(B\) and use the elementary lower bound for the
\(j\)-th prime by \(j+1\). Since \(\log|B|\ll m\log M\), taking fixed
\(u\) arbitrarily small gives \(M^{o(1)}\), uniformly in the fixed
height constants. Unrestricted divisors of \(B\) are not used.

Take \(m=\lfloor\exp(\sqrt{\log\log(3M)})\rfloor\), sample \(c_j\)
independently and uniformly from \([1,L]\), and take \(V=M^\tau\)
with \(0<\tau<\lambda\). For each \(j\) expose all other choices.
Add their entire \(A_1(c_k),A_2(c_k)\), \(k\ne j\), to \(B_0\).
The resulting mask is independent of the remaining \(c_j\), so
the failure at either orientation has probability
\(O(M^{\tau-\lambda+o(1)})\) by the individual spacing and the
truncated divisor menu. Invalid native parities and repeated
shifts add \(O(m/L+m^2/L)\) by a union bound. This conditional
argument is carried out after fixing the two true records; no
independence of their coordinates, masses, or their original primes
is assumed.

Sum the uniform small exceptional probability against the actual
nonnegative marked pair count. By averaging there is a **single,
distinct shift list** of size \(m\) retaining \(1-o(1)\) of that
real nonresonant, long, exclusive squared mass. On every surviving
pair both integers \(A_i(c_j)\) now have exterior odd products
\(D_{ij}>M^\tau\) private from all the *other* displayed integer
shifted comparisons. For a different shift this is by its entire
integer in the conditional mask. At the same shift, their gcd
divides \(\Delta\), already in \(B_0\). Thus all \(2m\) genuine
outside odd products are mutually coprime and avoid the full
initial joint mask, not just its squareclass. The frozen primed
native valuations remain recorded independently. This conclusion
uses positive weighted selection but **no separated-mask assumption**.

Finally \(Y_i\equiv-c_j\bmod D_{ij}\), since every \(D_{ij}\) is
prime to \(b_i=q_i s_i H_i\). If the actual products are supplied
with their labels then finitely many already reconstruct \(Y_i\)
uniquely at polynomial height, by rational CRT; all \(m\) are
more than sufficient. With its native labels this determines \(Z_i\)
and the full real block up to divisor multiplicity by §1.
These congruences are proved on the original genuine marked scale
and still depend on the very block to be reconstructed. Neither
the large total product nor the class-parity inequalities supply
short numerical \(H\) or \((H,Q_0)\) menus from the other block alone.

[Exact regression](../experiments/native_resultant_shift_curvature_checks.py)
uses a genuine pure-cubic common level with \(p=19\) and distinct
marked primes \(41,61;37,223\), all foreign resultants coprime to
the corresponding marked pair. Its initial \(41\)-valuation is
at least two, and the accepted shifted values have exact \(41\)-depth
one, while preserving the other three true parity marks.
The script also checks the two affine virtual residues, the exact
scalar error, a rational integer curvature inequality, and the
observed distinct classes. It is a local regression, not evidence
for the asymptotic mass.
