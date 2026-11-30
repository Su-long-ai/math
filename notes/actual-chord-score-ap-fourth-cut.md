# A true fourth cut for short arithmetic progressions of chord scores

An arbitrary-step real score progression contains substantially
fewer actual native cubic chords than the unrestricted bank
unless it is long. This yields an integrated fourth bound for
supplied short score-carrier progressions, with a stronger
saving if both native axes have unit derivatives. No
arithmetic progression is inferred from the relevant
[adaptive prime maximum](large-q-signed-adaptive-prime-dominance.md).

Use \(M\asymp n^2,\ P=n^a,\ Q=n^{1/2+\beta}\) and the
usual actual light own \(p\)-rows. In each true bank
\((p,q,i,j)\), use nonzero score chords \((x,y)\) of
\(f(x)-f(y)\), with \(x,y\) in the prescribed separate
own \(p\)-rows and \(x\equiv y\bmod q\).
Require \(f'(y)\) to be a \(q\)-unit (it is enough that
the actual common \(q\)-row have unit derivative).
The cubic is \(f(z)=z^3+kz\), where \(k\) may have
polynomial height. All true roots and scores have
the stated polynomial-height bounds. A stronger
variant requires \(f'(y)\) to be a \(p\)-unit as well;
for arbitrary roles or orientations it is convenient
to have both endpoint derivatives units at the
specified axes. No matching is replaced by a formal
score congruence.

## 1. Actual intersections with a single score progression

Let an actual arithmetic progression
\[
                         a+d\{0,1,\dots,L-1\}
\]
be given, with integer start and positive integer step.
It may depend on the fixed bank and actual root/chord
data, but is fixed before integration and is not
chosen after exposure of another independent
collision role. If at most one distinct score of the
actual bank lies in it, the nonzero binary-score
multiplicity already gives a divisor-size bound.
Otherwise \(d\) has polynomial height, since it is
no greater than the separation of two true scores
in the progression. The same argument permits a
rational progression: the integer points in it form
a subprogression of length at most \(L\) and integer
pitch, or there is at most one distinct integer
score.

Expose the first actual endpoint \(x\), with at most
\(O(M^\eta n/P)\) choices in its light own row.
The progression imposes both
\[
 f(y)\equiv f(x)-a\pmod d,\qquad
             f(y)\ \hbox{in an interval of length at most }dL.
                                                               \tag{1}
\]
The real preimage of this interval is a union of at
most three intervals, each of diameter \(O((dL)^{1/3})\)
uniformly in \(k\). Indeed a cubic has at most two
critical points. For four equally spaced points
in one of the preimage intervals, with step \(H\),
the third finite difference is \(6H^3\); because all
four values lie in one interval of length \(dL\),
its absolute value is at most \(8dL\).
This is a genuine real length restriction before
using congruences.

For the congruence, at any \(\ell^e\Vert d\) a monic
cubic equation has its integral solutions in at most
three classes modulo \(\ell^{\lceil e/3\rceil}\).
In fact if four solutions were pairwise distinct at
that reduced pitch, each product of three differences
between one and the others would have valuation at
most \(3(\lceil e/3\rceil-1)<e\). The Lagrange formula
for the leading cubic coefficient, summing four
evaluations divided by those products, would give
positive valuation for the leading coefficient 1,
a contradiction. This applies to the exact
integral polynomial in (1) with its constant
shift, irrespective of bad cubic critical residues.

At the actual native \(q\), the known ordinary row
\(y\equiv x\bmod q\) and unit derivative give either
no lift or one class of pitch
\(q^{\max(1,v_q(d))}\): when \(q\mid d\), use simple-root
lifting *within that known row*. Its pitch is at
least \(q^{2/3}\) times the real factor \(q^{v_q(d)/3}\)
already included in \(d^{1/3}\).
When the \(p\)-endpoint derivative is a unit the
same assertion holds independently on the actual
prescribed \(p\)-row. CRT and the divisor bound for
\(3^{\omega(d)}\) give \(O(M^\eta)\) lanes of
pitch at least
\[
   d^{1/3}Q^{2/3}
       \quad\hbox{or}\quad d^{1/3}(P Q)^{2/3},
                                                               \tag{2}
\]
respectively. When the \(p\)-derivative is not known
to be a unit, one may simply use the coarse cubic
count at its powers; no \(p\)-factor in (2) is
then asserted.
Intersecting the exact lanes with the real
preimage intervals in (1) cancels \(d^{1/3}\).
The total actual population in the bank and
progression is thus at most
\[
 \boxed{\displaystyle
     O_\eta\!\left(M^\eta\frac nP
                       \left(1+\frac{L^{1/3}}{K^{2/3}}\right)\right),
     \qquad K=Q\ \hbox{or}\ P Q.}                            \tag{3}
\]
Independent nonnegative weights at most one only
decrease this count. The normalized native score
\(v/q\) can be covered as well, by scaling its
progressions back to actual integer \(v\)'s.

A fixed nonmonic integral cubic works similarly:
at primes dividing its fixed leading coefficient
run the Lagrange argument with \(e\) decreased
by that fixed valuation, losing only a polynomial-
dependent constant in the total real pitch; unit
native derivatives at the two chosen axes are
still assumed as applicable. The displayed constants
are uniform for the monic depressed family at
polynomial height.

## 2. Integrated fourth and mixed removal at the true scale

Allow at most \(J\) such progressions of at most \(L\)
terms in each named bank. They may vary freely
with the named bank, subject to the pre-integration
scope above. For its marked chord phase \(g_{\rm AP}\),
(3) gives mass
\(W_{\rm AP}\ll M^\eta J(n/P)(1+L^{1/3}/K^{2/3})\).
Each nonzero actual score \(v\) has divisor-many
lifts, since the genuine gap \(x-y\) divides \(v\)
and the remaining fixed-gap equation is quadratic.
Thus \(\|g_{\rm AP}\|_2^2\ll M^\eta W_{\rm AP}\),
and \(\|g_{\rm AP}\|_\infty\le W_{\rm AP}\).
Summing the resulting true fourth bound over
\(O(P^3Q)\) actual named banks gives
\[
 \boxed{\displaystyle
     \mathcal E_{4,{\rm AP}}
     \ll M^\eta J^3 n^3 Q\left(1+\frac L{K^2}\right).}      \tag{4}
\]
This is an integrated estimate, retaining the exact
scalar equality and actual weights.

At \(L\ll W=n^2/(P^2 Q)\), comparison with
\(B_4=n^{6+2\delta}/(P^5Q^4)\) gives the baseline
condition \(3\log_n J+5a+5\beta<1/2+2\delta\).
For the \(L\)-dependent term the condition is
\(3\log_n J+a+2\beta<2\delta\) in the two-unit case,
or \(3\log_n J+3a+2\beta<2\delta\) with the \(q\)-unit
alone. All require strict margins against \(M^\eta\).
A larger \(L\) simply scales the \(L\)-dependent term
in (4).

For a mixed signed four-role count of actual native
chords, mark any one independent role by this AP
condition. Orthogonality counts the exact scalar
collisions with their original nonnegative weights.
Hölder with four copies of exponent four, then
Hölder over the actual named bank labels, bounds
the marked contribution by
\[
 \mathcal E_{4,{\rm AP}}^{1/4}
                    \prod_{\text{other three roles}}
                                \mathcal E_{4,\mathrm{role}}^{1/4}.
\]
This remains valid for either orientation of each
signed role. In particular if the other fourth
energies are dominated by a common record above
\(B_4\), the marked portion is negligible under
the stated strict inequalities. This is an exact
positive subcount; no pointwise estimate for
signed four-distinct source aliases, and no
phase-dependent AP cover, is asserted.

## 3. The scale of the elementary per-anchor pitch

The actual \(L^{1/3}K^{-2/3}\) term in (3) is not
merely an artifact of ignoring the simultaneous
real interval and congruence. For a pure cubic
take a fixed nonzero actual first endpoint \(x=mX\),
and mates \(y=m z\) with
\(z=r_0+pq t\), \(t\) in an interval of length
\(T\) at height \(\asymp T\); \(m\) is coprime to
\(pq\). Choose \(X\) in a separated interval so
the two true \(p\)-rows are distinct units, and
\(X\equiv r_0\bmod q\) a unit there.
Then all true score differences lie in one
progression of step \(m^3 p q\), of length
\(L\asymp (p q)^2 T^3\).
After deleting the one \(t\bmod q\) class of
deeper ordinary matches, \(\asymp T\) genuinely
long depth-one mates remain. Their number is of
the order \(L^{1/3}/(p q)^{2/3}\), for that **one**
anchor. This is not a lower bound on a folded
fourth count, nor a capsule achieving the global
upper (4) for a full \(A\).

[Exact regression](../experiments/actual_chord_score_ap_checks.py)
checks coarse root lanes at singular residues,
the native unit lift, real finite differences,
and a genuine one-anchor pure-cubic progression
with long depth-one contacts.
