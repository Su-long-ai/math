# One-prime cube obstruction and its cross-prime middle-score-digit limit

**Genuine modular obstruction with a genuine independent-prime bound.**
A clean collection of about \(p\) actual roots of height \(p^2\)
can have cubic eighth energy \(\gg p^6\) modulo \(p^3\).
Thus merely majorizing the exact scalar moment by the full
prime-cube frequency average at a chosen native prime is not
uniformly target-scale. However the same actual fixed root set
cannot concentrate its square-modulus scores in a few
short interval cells across many independently chosen primes:
one can prove a cross-prime power saving for these cells even
when their positions and the retained subsets depend on the
prime. This does not say high modular energy must have such
a middle-digit concentration.

## 1. Exact integer Hensel obstruction

For a good prime \(p>3\), take a fixed integer cubic \(f\);
exclude its finite zero-derivative residue roots and any
zero score. Choose one representative \(r\) per signed
score orbit \(\{\pm f(r)\bmod p\}\).
There are \(\gg p\) representatives since a nonconstant
cubic has at most three roots per value. In particular both
the actual raw residues and their signed scores are
injective in this chosen dictionary (for depressed odd
\(f\); the ordinary score-injective version is enough
without the signed convention).

For each representative choose the unique \(t_r\bmod p\) with
\[
           f(r+p t_r)\equiv [f(r)]_p\pmod{p^2},
\]
where \([f(r)]_p\in[0,p)\) is the chosen least residue.
It exists by the unit derivative and first-order Hensel
lifting. Set \(x_r=r+p t_r\) with \(0\le t_r<p\).
These are true integers in \([1,p^2)\), still native
root/score-injective. Their scores modulo \(p^3\) have
**only** a low digit and a top digit:
\[
          f(x_r) \equiv [f(r)]_p+p^2 z_r\pmod{p^3}.
\]
Four sums have at most \(4p^2\) possible values
(the low digit sum lies in an interval of length \(4p\),
and the top sum is modulo \(p\)). Thus Cauchy gives
\[
 \#\{\text{actual eight roots with equal four sums mod }p^3\}
        \ge |A|^8/(4p^2)\gg |A|^6 .
\]
This is one full power above the proposed exact \(n^5\)
scale. The inequality is a **congruence count**, and
makes no assertion of excess in exact integer score.
In particular a stationary completion valid for smooth
dense weights cannot just be extended uniformly to all
sparse lifted masks at one selected prime.
The same digit idea can be lifted to height \(p^k\)
and modulus \(p^{k+1}\), fixing all intermediate digits
with the true unit derivative.

## 2. Independent-prime score-distance bound

Fix a macroscopic prime band \(p\asymp N\), and assume
the actual value height satisfies \(M^{O(1)}\le N^C\)
with a fixed \(C\). The basic deterministic fact is:
for any fixed integer difference \(D\) away from
\(|D|\ll N\), with \(|D|\le N^C\), uniformly
\[
 \#\{N\le m<2N:\ \|D/m^2\|\le K/m\}
                    \ll_{K,C} N^{1-\delta_C}            \tag{1}
\]
for some \(\delta_C>0\), even using all integer \(m\).
Here \(K\) is a fixed cell width constant. The omitted
near range can be set to \(|D|\le 8(K+1)N\).

For completeness consider
\(8(K+1)N<|D|\le N^{2+\eta_0}\), with
\(\eta_0=1/20\).
The near-integer target for \(|D|/m^2\) is nonzero,
otherwise \(|D|\ll KN\). There are \(O(N^{\eta_0})\)
possible target integers. For each, \(|D|\gg N^2\)
is necessary and the monotone derivative on the
band has magnitude \(\gg1/N\).
An aperture \(K/N\) thus contains \(O_K(1)\)
integer \(m\)'s per target. This proves the small
range without oscillatory estimates.

For larger \(|D|\), apply the elementary discrepancy
inequality with Fourier harmonics
\(1\le h\le N^\eta\) for a sufficiently small fixed
\(\eta=\eta(C)>0\). For
\(g(x)=hD/x^2\), choose
\(k=\lfloor\log_N |D|\rfloor\), \(2\le k\le C\)
(round the fixed upper degree upward if needed).
On the dyadic interval the \(k\)-th derivative
has constant sign and magnitude
\[
                  \asymp_{C} h |D| N^{-2-k}.
\]
If \(k=2\), its magnitude is between constants
times \(N^{-2+\eta_0}\) and \(N^{-1+\eta}\), and
the ordinary second derivative estimate gives
\(\sum e(g(m))\ll_C N^{1-\eta_1}\).
If \(k>2\), use \(k-2\) van der Corput
differences, with shifts at most
\(H=\lfloor N^{1/(100(C+1))}\rfloor\).
Their second derivative is the integrated
\(k\)-th derivative over the shift boxes, and hence
its magnitude is the displayed derivative scale times
the product of the shifts, comparable throughout
the shortened interval because signs do not change.
Discard shift words containing a shift below
\(H^{1/2}\), an \(O_C(H^{-1/2})\) fraction in
the normalized differencing bound.
For the others the resulting second derivative
lies between constants times
\(N^{-2+1/(200(C+1))}\) and \(N^{-0.9}\)
by taking \(\eta\) small enough.
The ordinary second derivative estimate gives
a power saving for each such word, and the
fixed number of differencing square roots still
gives a power saving. The discrepancy inequality
now gives (1). Fixed rational coordinates and a
fixed slope normalization in the input can be
cleared once, with their factors absorbed in the
chosen fixed \(C,K\).

## 3. Apply (1) to the original scores, not artificial combs

For fixed cubic \(f\), on positive roots outside a
fixed small range one has
\(|f(x)-f(y)|\gg_f |x-y|^3\) for distinct actual
roots (factor the difference; the quadratic
cofactor dominates a constant times the squared
ordinary gap).
Thus there are \(O_{K,f}(n N^{1/3})\) actual pairs
with \(|f(x)-f(y)|\ll KN\), including the diagonal.
Apply (1) to every other actual pair difference,
then use the standard size of the prime band.
The same original actual score set satisfies
\[
 \frac1{\#\{p\asymp N\}}
 \sum_{p\asymp N}
 \#\{(x,y)\in A^2:
     \|(f(x)-f(y))/p^2\|\le K/p\}
 \ll_{K,f,C}
        n^2 N^{-\delta_C+o(1)}+nN^{1/3}.                \tag{2}
\]
No score-fibre arbitrary masking or primal mark
\(p\mid t\) is presumed here; these are truly
independent auxiliary primes.

For each prime suppose \(s_p\) **actual** roots
have their scores in a union of \(J_p\) possibly
overlapping cyclic intervals of length at most \(Kp\)
in \(\mathbb Z/p^2\mathbb Z\). The intervals and
the selected subset may vary with the prime.
Assign each selected root to one covering interval.
Same-interval pairs satisfy the test in (2), and
their number is at least \(s_p^2/J_p\).
Thus the same right side bounds the average of
\(s_p^2/J_p\), uniformly over all such selections.
At \(N\asymp n\) a near-full subset in subpower
many cells cannot persist through a positive-density
or subpower fraction of these independent primes.
In particular the explicit one-prime comb cannot be
assumed simultaneously on the same actual set.
This statement does not control a prime distribution
preselected by divisibility of an exact old carry.

[Exact true comb regression](https://github.com/Su-long-ai/math/blob/71e194095bf5bb0a7473e0c54100d8a26433b151/experiments/check_support_middle_score_digit_prime_cube.js):
pure \(p=101,n=50\), exact modular eighth
\(1,993,644,118\); nonpure \(p=103,n=34\),
exact modular eighth \(112,589,174\).
Every root and middle native score digit is checked
as an actual integer; other-prime digit occupancies
are checked separately from the chosen Hensel bank.
These are modular collisions, never substituted for
exact integer ones. The missing inverse is to extract
the stated short score cells from a hypothetical
broad modular or exact high moment. The original
scalar theorem remains OPEN.


## 4. A different genuine obstruction: one top interval

Middle-digit-zero is **not the only** real prime-cube obstruction.
With the same signed-injective residue roster, also choose each
\(r\) with \(f'(r)\) and \(f''(r)\) units (finitely many residues
removed). Let all its \(p\) actual lifts \(r+p t\), \(0\le t<p\),
compete for the \(p\) intervals of length \(p^2\) partitioning
\(\mathbb Z/p^3\mathbb Z\). For a given nonzero integer
\(h=t-t'\), two lifts in the same cyclic top interval require
\[
 \frac{f(r+p(t'+h))-f(r+p t')}{p}
   \equiv h f'(r)+p f''(r)(h t'+h^2/2)\pmod{p^2}
\]
to be at circular distance at most \(p\) from zero.
The coefficient \(h f''(r)\) is a unit modulo \(p\), so as
\(t'\bmod p\) varies this expression runs through one complete
coset of \(p\mathbb Z/p^2\mathbb Z\).
At most three choices meet the stated distance.
The within-one-top-interval pair count over this residue's
\(p\) lifts is therefore \(O(p)\), including the diagonal.
Cauchy shows each actual raw residue hits \(\gg p\)
distinct top intervals. Summing over \(\gg p\) old signed
residues, one top interval meets \(\gg p\) of them.
Choose one actual lift per such residue for that interval.
Its four score sums live in a cyclic interval of length
\(4p^2\), giving again genuine \(E_8\bmod p^3\gg n^6\).
This requires no middle-digit restriction and shows why
an inverse directed only at the middle digit is inadequate.

The independent-prime argument §§2–3 generalizes to any
fixed digit \(j-1\): replace \(D/m^2\) by \(D/m^j\)
and use top cells of length \(O(p^{j-1})\) modulo \(p^j\).
The elementary small-range term goes up to
\(N^{j+1/20}\), and in the oscillatory range choose
derivative index \(\lfloor\log_N |D|\rfloor-j+2\).
It gives the same fixed power saving after replacing
the near-score term by \(nN^{(j-1)/3}\); if roots
are all at height at least \(H\), this latter term
can be refined to \(O(n(1+N^{j-1}/H^2))\) by the
actual real cubic derivative. In particular for the
top intervals modulo \(p^3\) the near term is
\(nN^{2/3}\), still below \(n^2\) at \(N\asymp n\).
This covers arbitrary positions of short cells in the
**untransformed** scores, not arbitrary prime-dependent
multiplicative dilations of those scores.
A general inverse for high modular energy could require
such dilations or a more complicated approximate group;
none is suppressed here.

[Actual top-interval regression](https://github.com/Su-long-ai/math/blob/767aa654239e97862b86bfec46ca69f684f407d1/experiments/check_support_middle_score_digit_prime_cube.js):
pure \(p=101\) has 40 distinct actual roots in one top
interval with congruence eighth \(337,477,368\);
nonpure \(p=103\) has 30 with congruence eighth
\(52,978,634\). These are independent integer lift
choices from the middle-digit examples in §1.
