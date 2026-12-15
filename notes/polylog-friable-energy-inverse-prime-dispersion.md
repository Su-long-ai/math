# A true reciprocal defector seldom has several short ordinary-prime readings

2026-12-15 UTC · **Proved dispersion for a genuine auxiliary arithmetic
reading (independently checked). Not a proof of the main energy target.**

Put \(P=X^{1/3}\), \(y=(\log X)^{3/2}\), and use ordinary primes
\(p\in[P,2P]\). Let \(x,z\in(X/2,X]\) be distinct positive
\(y\)-smooth integers. A short reading means that the centered residue
\(r\) of \(x^{-1}-z^{-1}\bmod p^2\) has \(|r|\le C_0P\),
where \(C_0\) is fixed. Use the literal reduced rational
\(1/x-1/z=C/D\), so \((C,D)=1\), \(C\ne0\),
\(D\mid\operatorname{lcm}(x,z)\), and \(X/2\ll D\le X^2\).
Write \(D=HM\) where \(H\) contains entire prime powers of exponent
at least two and \(M\) is squarefree. If
\[
                           H\le X^{1/3-1/100},                \tag{1}
\]
the number of eligible ordinary primes \(p\) is
\[
                                \ll P X^{-1/2000}.            \tag{2}
\]
In particular no common-gcd condition on the two true roots is needed;
if both are squarefree, (1) is automatic.

Indeed \(p\) is a unit at \(D\). The actual integer
\(k=(rD-C)/p^2\) satisfies
\[
       |k|/M\ll_{C_0}H/P,\qquad k\equiv -C\bar p^{\,2}\pmod M.
\]
The size uses \(|C|/D\ll 1/X\); the congruence is the exact
primitive-denominator one. It is enough to count **all** integers
\(n\in[P,2P]\) whose residue \(-C\bar n^{\,2}/M\) is in the cyclic
interval \(\|\,\cdot\,\|\ll_{C_0}H/P\); when \(n\) is not a unit we
include it using the pole convention below. This enlargement counts
the prescribed genuine prime hits with positive weights only.

## 1. A uniform short character-sum bound in the source modulus

For each prime \(\ell\mid M\), define \(g_\ell(n)=n^{-2}\bmod\ell\)
on its units, and set it to zero at its single pole. Let \(g_M\)
be its CRT lift, and \(F_s(n)=e_M(-sC g_M(n))\).
The CRT factors have **unit complex modulus even at poles**, so
the factors canceled by class differencing really cancel.
For \(1\le s\le X^{1/50}\),
\[
                     \left|\sum_{n\in[P,2P]}F_s(n)\right|
                      \le P X^{-1/1280+o(1)}.                \tag{3}
\]

For clarity all powers can be read from the following elementary
\(q\)-van der Corput argument. Write \(\mu=\log_X M\), so
\(\mu\ge 2/3+1/100-o(1)\), \(\mu\le2\), and let
\(j=\lceil(\mu-1/2)/(3/10)\rceil\in\{1,\ldots,5\}\).
Greedy splitting with subpower prime factors gives pairwise
coprime \(M_1,\ldots,M_j\) of size
\(X^{(\mu-1/2)/j+o(1)}\) and a residual \(M_0=X^{1/2+o(1)}\).
All ranges \(B_i=\lfloor P/M_i\rfloor\) are
\(X^{1/30-o(1)}\) or larger. Class Cauchy, successively modulo
\(M_i\), bounds the \(2^j\)-th power of the normalized sum by
\[
 \ll_j \sum_i M_i/P+
     \mathbb E_{\substack{0<|h_i|\le B_i\\1\le i\le j}}
           P^{-1}|S_{\mathbf h}|.
\]
One step follows by squaring the sums in each residue class
and gathering the diagonal and shifts by \(h_iM_i\).
The surviving support is the intersection of the translated
integer intervals, of length at most \(P+1\). Jensen iterates
the inequality; shifts outside the intersection contribute
zero. The complete phases left at the last step are alternating
sums of the inverse squares with offsets
\(\sum_i\epsilon_i h_i M_i\), \(\epsilon_i\in\{0,1\}\),
modulo each prime of \(M_0\).

Let \(G\) be the product of primes of \(M_0\) at which some two
offsets collide. For \(T=X^{1/40}\), if \(G\ge T\) it has an
actual smooth divisor \(d\in[T,yT]\). Assign each prime of \(d\)
one colliding offset pair, with at most \(X^{o(1)}\) choices
since \(j\le5\) and \(\omega(d)=o(\log X)\).
Group the primes by the least active index in this collision's
linear equation in the \(h_i\)'s, with group products \(d_i\).
Each such coefficient is \(\pm M_i\), a unit; given later
variables, Chinese remaindering fixes one class for \(h_i\bmod d_i\).
Since \(d_i\le yT\ll B_i\), the fraction satisfying all conditions
is \(O_j(1/d)\), by successively counting the choices of each
earlier variable. Summing over actual divisors \(d\) and assignments
costs \(X^{o(1)}\). Thus the fraction of these bad shifts is
\(X^{-1/40+o(1)}\), including any exact integer offset collision.

For every other shift, at primes \(\ell\mid M_0\) outside
\(2sG\) the offsets are all distinct and every coefficient is
nonzero mod \(\ell\), since \((C,M)=1\).
The completed rational phase has finite poles of order exactly
two, prime to the odd characteristic, even after the linear
completion twist. It is not an Artin–Schreier difference:
a nonconstant such difference has pole order divisible by the
characteristic. The complete additive Weil bound is
\(O_j(\sqrt{\ell})\) ([Cochrane–Pinner, rational-function sum
statement](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf)).
Restoring the prescribed values at the finitely many poles
costs \(O_j(1)\). Use the trivial bound on exceptional primes,
CRT, and interval completion; the resulting incomplete sum is
\[
                  |S_{\mathbf h}|
                    \ll X^{o(1)}\sqrt{M_0\,2sG}
                    \le X^{0.2725+o(1)} .
\]
The factor for completion is \(O(\log(2M_0))\) because
\(M_0>X^{1/3}\); the bounded local constants give \(X^{o(1)}\).
The largest normalized contribution to the differencing
inequality is \(X^{-1/40+o(1)}\). Taking the worst root
\(2^j\le32\) proves (3). With Erdős–Turán at \(X^{1/50}\),
the cyclic interval count is
\(\ll P(X^{-1/100}+X^{-1/50}+X^{-1/1280+o(1)})\);
this proves (2).

## 2. The same-pair and weighted consequences

The bank has \(P X^{o(1)}\) primes, more precisely order \(P/\log P\).
For each fixed clean non-diagonal pair, the fraction of ordered
\(m\)-tuples of **distinct** bank primes at which it passes all
the short readings is at most \(X^{-m/2000+o(1)}\), for fixed \(m\).
Thus any nonnegative weights \(w_{xz}\) on the genuine clean pairs,
fixed before choosing the primes, satisfy
\[
 \mathbb E_{\boldsymbol p} \sum_{x\ne z}
    w_{xz}\prod_{i=1}^m
       \mathbf1_{\{|x^{-1}-z^{-1}|_{p_i^2}\le C_0P\}}
 \ll X^{-m/2000+o(1)}\sum_{x\ne z}w_{xz}.
\]
This works for genuine fourth-moment projection weights \(r(x-z)\)
when the two endpoints and their original shift are retained.
For the unweighted total, the non-clean dyadic pair stock is
\(\ll X^{2/3-(1/3-1/100)/6+o(1)}\).
To see this, let \(H_x,H_z\) be the full repeated-prime parts of
the genuine roots: \(H\le H_xH_z\).
Powerful friable numbers at height \(U\) number at most
\(U^{1/6}X^{o(1)}\), by \(s^2t^3\) with squarefree \(t\), the
friable counting bound for \(s\), and the harmless sum of \(t^{-1/2}\).
In dyadic boxes \(H_x\asymp U\), \(H_z\asymp V\) the pair count
is at most \(X^{2/3+o(1)}(UV)^{-1/6}\); sum \(UV\) above the
threshold. On a hypothetical fixed-cutoff energy envelope
with exponent \(\beta>2/3\), roots with \(H_x\ge X^a\) also have
\(L^4\) norm at most \(E_*^{1/4}X^{-a(\beta/4-1/6)+o(1)}\):
use triangle over those actual powerful divisors and the height
envelope. This latter gate is for an energy-weighted reduction,
not an unconditional upper bound on the fourth moment.


## 3. Prime powers: every actual smooth pair qualifies after a smaller saving

The powerful-part restriction (1) can be removed. We record the
weaker absolute constant from this extension separately; the
\(1/2000\) saving above is not asserted without (1).
Keep the entire primitive denominator \(D\), now with
\(|k|/D\ll_{C_0}1/P\). Use the CRT inverse square on units at
each prime power. For the counting bound we retain a unit
indicator at the heavy primes defined below, and extend the
function arbitrarily, as zero inverse square, at the other
nonunits. The ordinary prime bank consists of genuine units
everywhere.

Take \(j=8\), \(J=100000\), \(\mu=\log_X D\),
\(\gamma=1/10\), and \(a=\gamma/\mu\).
If \(\ell^e\Vert D\) and \(e<J\), call it light. Divide these
entire light prime powers into \(j\) buckets and the residual,
with log-mass proportions \((1-a)/j,\ldots,(1-a)/j,a\).
Greedy splitting has only \(o(\log X)\) rounding error (each
light power has fixed bounded exponent). At a heavy power
\(e\ge J\), put \(\ell^b\) into every shift period, where
\(b=\lfloor(1-a)e/j\rfloor\). Each shift period \(D_i\)
thus has size at most \(X^{.2375+o(1)}\);
again the \(j\) residue-class Cauchy steps have shift ranges
\(B_i\ge X^{.09+o(1)}\). The heavy unit indicator is unchanged
by **every** shift. At stage \(i\) its period need only
freeze the corresponding light bucket; the heavy phases
are not prematurely declared canceled.

For a heavy prime, write the actual shifts as
\(A_i=h_iD_i\); each is divisible by \(\ell^b\).
The repeated rational difference of \(u^{-2}\) for units \(u\)
is \(\prod_i A_i\) times an analytic function with leading
term \(9!u^{-10}\) and remainder divisible by \(\ell^b\).
For example, expanding \((u+\sum \epsilon_i A_i)^{-2}\)
and summing with the alternating cube signs removes exactly
the terms lacking some \(A_i\). Terms with positive
degrees \(d_1,\ldots,d_8\) have integer coefficient
\((-1)^{\sum d_i}(\sum d_i+1)!/\prod d_i!\), up to a common
sign from the difference convention. The same power-series
argument also applies to the derivative on units.
After dividing the coefficient by \(\ell^{v_\ell(9!)}\),
the derivative has valuation exactly \(v_\ell(10)\),
since \(b>v_\ell(9!)+v_\ell(10)\).
CRT unit factors and the primitive \(C\) do not alter this.

The effective exponent at that prime is
\[
        L_\ell=e-j b-\sum_i v_\ell(h_i)-v_\ell(s)-v_\ell(9!).
\]
One may truncate the subtracted valuations at \(e\);
if the expression is nonpositive, the heavy phase is constant
on units. The period always retains \(\ell^{\max(1,L_\ell)}\)
for the unit indicator. If \(\lfloor L_\ell/2\rfloor>v_\ell(10)\),
split a unit variable \(u=v+\ell^{\lceil L_\ell/2\rceil}z\).
The linear Taylor term is a nontrivial character in \(z\);
higher terms vanish at the effective conductor. The **complete
zeroth mean** over that prime power, including the unit
indicator, is exactly zero. If there is no such heavy prime,
their total effective log-mass is at most \(3\log\operatorname{rad}
(D_{\rm heavy})\le (6/J)\log X\).

Reject shifts with \((h_i,D)>X^{.001}\). For each one of the
fixed \(i\) this has proportion \(X^{-.001+o(1)}\) by choosing
a true smooth subdivisor between \(X^{.001}\) and \(yX^{.001}\)
and summing the divisor bound. The remaining subtracted
log-mass from the shifts is at most \(.008\log X\);
the factorial valuations cost only a fixed constant.
Take \(1\le s\le X^{.001/J}\).
Before these subtractions the light-residual and heavy exponents
together have log-mass \((.10+O(1/J)+o(1))\log X\),
at least \((.10-o(1))\log X\), and at most
\((.10+16/J+o(1))\log X\).
Including the heavy unit periods never increases this upper bound.

On light residual primes all shift periods are units.
Exactly the triangular CRT payment of §1 rejects the shifts
for which the radical of their colliding primes is
\(\ge X^{.001/J}\), at cost \(X^{-.001/J+o(1)}\) in proportion.
The excluded prime powers on the retained shifts have
combined log-mass at most \(.001\log X\).
Also remove the primes dividing \(2s\), at another
\(.001\log X+O_J(1)\) in log-mass.
At every remaining light prime of exponent \(e<J\) the complete
mean is \(O_j(\ell^{-e/J})\): use the pole-order Weil bound
if \(e=1\); for \(e\ge2\), write \(u=v+\ell^{e-1}z\).
Away from the \(O_j(1)\) pole classes modulo \(\ell\), the
derivative of the alternating rational phase is nonzero
as a rational function modulo the odd prime, having distinct
triple poles and nonzero leading coefficients there. It
vanishes at only \(O_j(1)\) residue classes. At all other
classes the sum over top digits vanishes. Paying the derivative
zero or pole classes by their total density \(O_j(1/\ell)\)
gives the required bound, including the artificial pole values.

Thus either a heavy mean vanishes or the good light powers
retain at least \(.08\log X\) in log-mass. The absolute
complete product mean is \(X^{-.08/J+o(1)}\) in the latter case.
All surviving effective periods have product \(<X^{.11}\).
An interval sum, divided by \(P\), is at most the complete
mean plus \(O(X^{.11}/P)\), by complete periods and a
remainder. In particular **no completion with a linear twist**
is imposed at the heavy primes. Take the \(2^8\)-th root
after Cauchy and then apply Erdős–Turán with cutoff
\(X^{.001/J}\). This gives (2) with \(1/2000\) replaced by
\(c=10^{-6}/J>0\), for **every** distinct genuine pair.

The same proof allows any fixed-power narrower-than-full
reading \(|r|\le P^2 X^{-\lambda}\), with saving a fixed
positive constant depending on \(\lambda>0\), by replacing
the interval length by \(O(X^{-\lambda})\).
For the unscaled reading and sufficiently many independently
sampled distinct ordinary primes, the expectation of the
total number of off-diagonal pairs passing all readings is
\(o(1)\). Consequently for almost every such tuple, **every**
simultaneous joint box of these widths (arbitrary centers)
contains at most one genuine root, up to the fixed factor
of two in passing from two arc points to their circular
difference. This is not a uniform statement over chosen
prime tuples, or over slopes chosen adaptively to the pair.

**Still missing:** no argument forces the same original energetic
pairs to pass simultaneous short inverse readings on the ordinary
prime bank. This result only pays such a hypothetical sector and
does not replace masks or pairs by independently chosen modular ones.

## Finite exact checks

The [checked branch job](https://github.com/Su-long-ai/math/actions/runs/49572712016/job/152642298759) reports 321,480 primitive reciprocal readings (including 6,808 short hits), 17,766 literal top-digit identities, 95,995 Farey admissions (22,500 in the next-convergent branch), and exact local Taylor cancellation fixtures. These exercise the integer transformations, not the asymptotic estimates or a transfer from the full energy.
