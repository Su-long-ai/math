# A rational-window classification for cubic Bohr arcs, and the height obstruction

Fix an integer cubic \(P(X)\) with nonzero leading coefficient. In this
note \(k_*=3\) only if its derivative has a repeated complex root, and
\(k_*=2\) otherwise. For every \(q\) of polynomial height in \(M\), all
integers \((a,q)=1\), and any interval \(I\) of \(H\ge1\) consecutive
residues modulo \(q\), the number of roots \(1\le x\le M\) such that
\(aP(x)\bmod q\in I\) is
\[
\boxed{O_{P,\eta}\bigl(M^\eta(1+H+ M/q^{1/k_*}+MH/q)\bigr).}
\tag{1}
\]
If \(H\ge q\), the statement is trivial, so we suppose \(H<q\).
It improves the direct estimate obtained by multiplying the largest
fiber by \(H\). The essential simultaneous data are a residue
restriction of modulus \(J\) on the target and a spacing of pitch
\(Q\) on roots with a fixed target, with \(JQ\gg_P q\).

## 1. The local simultaneous output-and-root restriction

At a prime power \(\ell^e\Vert q\) there are \(O_P(e+1)\) local states.
In each state the possible targets are constrained to one class modulo
\(J_\ell\mid\ell^e\). For each fixed target modulo \(\ell^e\) the roots
in that state occupy \(O_P(1)\) root classes modulo \(Q_\ell\mid\ell^e\).
At all good primes,
\[
 Q_\ell\ge \ell^{e/k_*},\qquad J_\ell Q_\ell\ge \ell^e.
\tag{2}
\]
At finitely many primes depending on \(P\), these inequalities may lose
a bounded factor depending only on \(P\).

At good primes, first take the regular residue classes where \(P'\)
is nonzero. Each target modulo \(\ell^e\) lifts in at most three root
classes modulo \(\ell^e\), by the simple-root lift. No output restriction
is imposed, so \(J_\ell=1\), \(Q_\ell=\ell^e\).
Outside the primes dividing the fixed nonzero coefficients and
derivative discriminant, the critical classes have distinct Hensel
lifts \(\xi\in\mathbb Z_\ell\); if the derivative has a repeated
root in characteristic zero it is rational and one discards its
finitely many denominator primes instead. In either case, at each
critical lift
\[
 P(\xi+t)=P(\xi)+t^k U(t),\qquad U(0)\in\mathbb Z_\ell^\times,
 \qquad 2\le k\le k_*.
\]
For \(w=v_\ell(t)>0\) with \(kw<e\), targets are fixed modulo
\(J_\ell=\ell^{kw}\). With \(t=\ell^w u\), reducing the normalized
equation modulo \(\ell\) gives a unit multiple of \(u^k\), so
there are at most \(k\) simple unit solutions modulo \(\ell^{e-kw}\).
This gives root pitch \(Q_\ell=\ell^{e-(k-1)w}\).
The entire range \(kw\ge e\) is a single saturated state:
\(Q_\ell=\ell^{\lceil e/k\rceil}\), \(J_\ell=\ell^e\).
Multiplication of output by a unit \(a\) changes no spacing.

For a fixed bad prime, take disjoint small balls around the finitely
many roots of \(P'\) in \(\mathbb Z_\ell\). Off these balls,
compactness and nonvanishing of \(P'\) bound its valuation.
The complement is a finite union of balls small enough so that on
each of them, writing \(t=\ell^B u\), the map
\(P(x_0+t)-P(x_0)\) divided by \(\ell^{B+v_\ell(P'(x_0))}\) is an
invertible linear map modulo \(\ell\) plus a polynomial all of whose
nonlinear coefficients are divisible by \(\ell\). Thus it has one
lift per target, supplying the asserted spacing with fixed loss.

Inside a small ball about a critical root \(\xi\), use the same form
\(P(\xi+t)-P(\xi)=t^k U(t)\), now with
\(v_\ell(U(0))=\gamma\ge0\). Choose the ball so small that for
\(t=\ell^w u\), the polynomial
\(f_w(u)=\ell^{-\gamma}u^k U(\ell^w u)\) is a unit multiple of \(u^k\)
up to coefficients divisible by \(\ell^{v_\ell(k)+1}\). For fixed
unit class \(u\bmod \ell^L\) with \(L>v_\ell(k)\), and any two
members \(u,v\) of the class, factoring differences gives the exact
valuation identity
\[
 v_\ell(f_w(u)-f_w(v))=v_\ell(u-v)+v_\ell(k).
\]
Indeed the divided difference of \(u^k\) is congruent to \(k u^{k-1}\)
modulo \(\ell^L\), and the perturbation has larger valuation. For
\(\gamma+kw<e\), each fixed target has its roots in one class per
unit class, at least to precision
\(\max(0,e-\gamma-(k-1)w-v_\ell(k))\), clamped above by \(e\).
The target restriction modulus is \(\ell^{\gamma+kw}\).
These exponents satisfy (2) up to bounded losses, since
\(w\le(e-\gamma)/k\); the remaining range \(\gamma+kw\ge e\)
is again one saturated state. This proves the local assertions.

## 2. CRT and rational arcs

There are at most \(M^\eta\) global states, up to changing \(\eta\)
by a fixed factor, from the divisor and distinct-prime-factor bounds.
In a global state use \(J=\prod J_\ell\) and \(Q=\prod Q_\ell\).
The output interval has \(O(1+H/J)\) compatible targets.
Every one has \(O_{P,\eta}(M^\eta(1+M/Q))\) actual lifts by CRT
and the local class bound. Expanding the product, using
\(Q\gg_Pq^{1/k_*}\), \(JQ\gg_Pq\), proves (1).

For a real frequency \(\omega=a/q+\beta\), put
\(V=1+\max_{x\le M}|P(x)|\ll_P M^3\).
The condition \(\|\omega P(x)-\theta\|\le\epsilon\) puts
\(aP(x)\bmod q\) in a circular interval of length
\[
H\ll 1+q(\epsilon+|\beta|V),
\tag{3}
\]
where wrapping costs at most a factor of two. For \(M\asymp n^2\),
\(\epsilon=n^{-3+O(\delta)}\), a fixed margin \(\rho>0\), and
\[
 n^{k_*+\rho}\le q\le n^{4-\rho},
 \qquad q|\beta|V\le n^{1-\rho},
\tag{4}
\]
(1) gives \(O(n^{1-c\rho})\) hits on choosing the losses sufficiently
small in \(\rho\). This rules out a near-full carrier in the rational
denominator gap (4), with lower threshold \(n^{2+\rho}\) for a cubic
without a double derivative root. It says nothing about the natural
balanced real lattice case with both best approximant denominators
of order \(n^{9/2}\).

The same calculation is structural: states with \(J\le H\) contribute
only \(O(M^\eta(H+MH/q))\), replacing \(1+H/J\) by \(O(H/J)\).
Every remaining state has at most a bounded number of exact targets
in the interval. If this error is much smaller than an observed \(K\)
hits, one true residue fiber of \(P\bmod q\) carries at least
\(K M^{-\eta}\) of them. Likewise states with \(Q>Q_0\) contribute at
most \(O(M^\eta(1+H+M/Q_0+MH/q))\).
If in addition \(|\beta|V<1/10\), each such fiber's actual retained
\(P(x)\) values are in at most two integer intervals of width
\(O(1+\epsilon/|\beta|)\) (for \(\beta=0\), omit this localization).
At roots on the monotone tail \(x\ge M_0\) where
\(|P'(x)|\gg_P M_0^2\), the resulting root intervals have width
\(O_P((1+\epsilon/|\beta|)/M_0^2)\); each is further restricted to
root classes of pitch \(\gg q^{1/k_*}\). In particular near-full
tail occupancy forces
\(|\beta|\ll M^{O(\eta)}\epsilon/(M_0^2 q^{1/k_*}K)\),
when the root count is larger than all fixed/subpower errors.
For \(H=O(1)\), exact fibers also follow directly regardless
of the structural small-error condition.

## 3. Obstructions and literature scope

The bare conclusion is false for the stated general polynomial
height range \(M=n^{O(1)}\). Take \(M=2n^4\) and divide the circle
into \(\lceil n^3\rceil\) equal arcs. For **every** real \(\omega\)
one arc contains at least \(n\) root values; choose those roots as
\(A\). This is not reliant on tuning \(\omega\) near a major rational:
take \(\omega=d/N\) nearest to a fixed badly approximable quadratic
irrational, with prime \(N\) larger than any required power of \(M\).
For such frequencies \(|\omega-a/q|\gg q^{-2}\) uniformly for
\(q\le c\sqrt N\). To avoid initial nonmonotone values or ensure roots
are high, apply pigeonhole to a terminal interval of \(2n^4\)
actual roots, at most changing the fixed constant in \(M\).
For critical \(M\asymp n^2\) the standard major example is
\(P=X^3\), \(A=n\{1,\ldots,n\}\), and \(\omega\) within \(O(n^{-9})\)
of \(1/n^3\); the denominator is not subpower-small.

[Letendre, The number of integer points close to a polynomial](https://arxiv.org/abs/1901.10004)
uses a generalized Vandermonde argument with a base term
\(M\epsilon^{1/6}\) for cubic graphs, which is \(n^{3/2+o(1)}\)
here. [Kerr–Mohammadi, Points on polynomial curves in small boxes
modulo an integer](https://arxiv.org/abs/1803.10373) give a
VMVT/lattice argument: in its full-rank case the anisotropic
power-moment volume ratio for a rectangle \([1,M]\times[1,H]\)
is \(HM^6/q\), whose sixth root is \(n^{3/2+o(1)}\) when
\(H=q n^{-3+o(1)}\). Their low-rank branch is useful, but these
generic published exponents do not prove the missing uniform
critical-scale inverse. No claim is made that the rank-two
minor arc class is impossible.

## 4. At the \(n^{-4+o(1)}\) width: no skipping the balanced denominator band

Assume \(M\asymp n^2\), \(\epsilon\le n^{-4+\chi}\), and count only
actual hits on the monotone high tail \(x\ge M_0=n^{2-\sigma}\).
Take parameter and divisor losses small relative to the fixed
margins below. For a reduced approximation \(\omega=a/q+\beta\),
(1) now excludes a near-full population in the wider range
\[
 n^{k_*+\rho}\le q\le n^{5-\rho},\qquad q|\beta|V\le n^{1-\rho}.
\]
Indeed (3) gives \(H\ll n^{1-\rho+\chi}\), and each term in (1)
has a fixed saving.

There is a separate bound when \(q\epsilon<1/4\) and \(\beta\ne0\),
regardless of whether \(|\beta|V\) is small. Multiplying the original
inequality by \(q\) gives an integer \(k\) with the joint conditions
\[
 |q\beta P(x)-q\theta-k|\le q\epsilon,\qquad
 aP(x)\equiv-k\pmod q. \tag{5}
\]
There are \(O(1+q|\beta|V)\) possible \(k\). For each, the \(P(x)\)'s
lie in one real interval of width \(O(\epsilon/|\beta|)\) and in one
exact residue modulo \(q\). The derivative bound on the tail and
the root-pitch bound from Section 1 imply
\[
 K\ll_{P,\eta} M^\eta(1+q|\beta|V)
       \left(1+\frac{\epsilon}{|\beta|M_0^2q^{1/k_*}}\right).
 \tag{6}
\]
Here \(K\) is the number of actual hits.

Let \(q_0,q_1\) be consecutive continued-fraction convergent
denominators. The approximation \(\beta_0=\omega-a_0/q_0\) obeys
\((q_0(q_0+q_1))^{-1}\le|\beta_0|\le(q_0q_1)^{-1}\),
including a rational terminal convergent. Suppose the denominators
jump from \(q_0<n^{5-\rho}\) to \(q_1>n^{5+\rho}\). If
\(q_0\ge n^{k_*+\rho}\), the preceding gap applies. Otherwise (6) gives
\[
 K\ll M^\eta(1+V/q_1)
       \left(1+\frac{\epsilon q_0^{1-1/k_*}(q_1+q_0)}{M_0^2}\right).
 \tag{7}
\]
The term \(V/q_1\ll n^{1-\rho}\) is negligible for near-full \(K\);
so is the cross term
\(O(n^{-2+\chi+2\sigma}q_0^{1-1/k_*})\). Thus near-full \(K\) forces
\[
 q_1\gg M^{-O(\eta)}\,\frac{K M_0^2}
                              {\epsilon q_0^{1-1/k_*}}.
 \tag{8}
\]
This is at least \(n^{7-O(\rho+\chi+\sigma+\eta+o(1))}\) in the
worst \(k_*=3\) case, and \(n^{8-O(\rho+\chi+\sigma+\eta+o(1))}\)
if \(k_*=2\). Consequently \(q_0|\beta_0|V\) has a fixed negative
power, so (5) uses only a bounded number of exact rational residues.

For the [fine-grid spectral carrier](fine-grid-cubic-spectral-carriers.md)
with a small deck \(d=n^{o(1)}\), \(L_2=n^{4+o(1)}\), and physical
deck width before normalization \(n^{-6+o(1)}\), this approximation
puts the full carrier in a comb of period \(\operatorname{lcm}(d,q_0)\)
and normalized width
\[
 \ll n^{k_*+\rho-6+o(1)}+n^{4+o(1)}/q_1.
\]
This is \(O(n^{-2-c})\) for a fixed \(c>0\) with sufficiently small
losses, and is excluded by the uniform comb argument. Thus a surviving
critical carrier must have a convergent in
\([n^{5-\rho},n^{5+\rho}]\).

## 5. Inverse-curve discrepancy for a small or divisible predecessor

Suppose \(q_1\in[n^{5-\rho},n^{5+\rho}]\), and use \(q_0\)'s
approximation above. Let \(\lambda=q_0\beta_0\), so
\(|\lambda|\asymp1/q_1\). By (5) every hit is of the form
\[
 x=f(k)+O(E),\qquad
 f(k)=P^{-1}((k+q_0\theta)/\lambda),\qquad
 E\ll\epsilon q_0q_1/M_0^2. \tag{9}
\]
Use the monotone branch on the high tail, extended slightly beyond
the endpoints. The number of possible indices is \(O(n^{1+\rho})\).
On each dyadic shell \(U\le f(k)\le2U\),
\[
 |f'''(k)|=|\lambda|^{-3}
   \frac{|3(P''(f(k)))^2-P'''(f(k))P'(f(k))|}{|P'(f(k))|^5}
 \asymp_P q_1^3 U^{-8}.
\]
It has fixed sign and varies by at most a constant factor in the shell.

The positive Fejér majorant and the third-derivative test
[Heath-Brown, equation (1) at \(s=3\)](https://arxiv.org/abs/1601.04493)
bound the number of \(j\)'s with \(\|g(j)\|\le e<1/4\) on \(N\)
consecutive integers, when \(|g'''|\asymp\Lambda\), by
\[
 O(Ne+N/H+N\Lambda^{1/6}H^{1/6}+N^{1/2}\Lambda^{-1/6}).
 \tag{10}
\]
Indeed take the Fejér order \(\min(H,\lfloor(4e)^{-1}\rfloor)\)
and sum its nonzero harmonics using that derivative test. For
\(q_0\le n^{3-\gamma}\), (9) gives
\(E\ll n^{-\gamma+\chi+\rho+2\sigma}\). Take
\(H=\lfloor n^{1/7}\rfloor\) in (10) and sum over shells. All terms
save a fixed power if the losses are small in \(\gamma\), since
\(n^{-1-3\rho}\ll\Lambda\ll n^{-1+3\rho+8\sigma}\).
Also \(E<1/4\), so at most one actual root contributes per \(k\).

Here is a useful extension for a predecessor with a suitable divisor.
Let \(d\mid q_0\), \(d\asymp n^D\), \(0<D<1\) fixed. Split the
\(k\)'s into residue classes modulo \(d\). By the exact congruence
in (5), each class has only \(M^\eta\) admissible root AP classes
\(z\bmod\ell\), with \(c_P d^{1/k_*}\le\ell\le d\).
The pitches may depend on the residue and on the particular class.
The phase \((f(k_*+dj)-z)/\ell\) has tolerance \(E/\ell\), with
\(N\ll n^{1+\rho}/d\) indices up to a constant, and on each shell
its \(s\)-th derivative is
\[
 \Lambda_s\asymp_{P,s}q_1^s U^{1-3s}d^s/\ell
     =n^{2-s(1-D)-v+O_s(\rho+\sigma)},\qquad \ell=n^v .
\]
For the first comparison, \(P^{-1}(t)\) has a convergent Puiseux
expansion in \(t^{-1/3}\) at infinity by the analytic implicit
function theorem; the leading \(t^{1/3}\) term gives a fixed
nonzero leading \(s\)-th derivative for every fixed \(s\).
The same holds on the negative output branch using \(-t\).
After dyadic shell and pitch splitting, apply the classical
\(s\)-th derivative estimate in the cited equation (1):
\[
 N\Lambda_s^{1/(2^s-2)}
       +N^{1-2^{2-s}}\Lambda_s^{-1/(2^s-2)}.
\]
With \(T=(2-v)/(1-D)\) choose \(s=\lfloor T\rfloor+2\).
The first term saves over \(N\) because \(s>T\), and the
second saves because
\((s-4+2^{3-s})(1-D)<2-v\).
The possible derivative orders are bounded in terms of fixed
\(D\), and all margins remain valid for a sufficiently small
fixed power of \(n\) of Fejér harmonics and small losses.
After summing the \(d\) index classes, both derivative terms
and the \(N/H\) term save. The interval term also saves provided
\[
 q_0\le n^{3+D/k_*-\gamma},
\]
since it is at most \(M^\eta n^{1+\rho}E/d^{1/k_*}\).
If \(d\) is squarefree away from the finitely many primes
dividing the leading coefficient, one can use full root
pitch \(d\) with at most three roots per prime per residue,
giving instead \(q_0\le n^{3+D-\gamma}\). Neither assertion
requires the root classes to be uniform as \(k_*\) varies.

## 6. The weighted auxiliary determinant

The exact congruence and analytic approximation can simultaneously
force determinants to vanish even when the inverse-curve discrepancy
does not yet save. In a \(k\)-interval of length \(L\), the actual
\(x\)-diameter is \(X\ll n^{1+\rho+2\sigma}L+E\) by (9).
Consider integer evaluation determinants with columns \(x^i k^j\)
for \(i+3j\le W\), after translations to the box. Let \(S_i,S_j\)
be the sums of the corresponding exponents. Triangular replacement
by \(x^i(k+a_0P(x))^j\) (restoring the translation constant)
proves divisibility by \(q_0^{S_j}\), using (5). Triangular
replacement by \(x^i(k-\lambda P(x)+q_0\theta)^j\) instead bounds
the determinant by \(O_W(X^{S_i}(q_0\epsilon)^{S_j})\).
Thus it vanishes when \(X^{S_i/S_j}\epsilon\) is smaller by a
fixed power. The ratio tends to three as fixed \(W\) grows.
For the consequent point bounds on such auxiliary curves and
on subboxes, see the [balanced-predecessor argument](balanced-cubic-carrier-local-determinants.md).
This determinant does not by itself handle those curves.

The [finite check](../experiments/real_cubic_bohr_window_checks.py)
exhaustively checks local profiles at small prime powers and
compares 100 composite windows against their CRT state bounds.
It checks exact arithmetic, not any asymptotic counting claim.
