# Large-q genuine hexagons: integer length norms and weighted cap banks

The [locked large-\(q\) hexagon alternative](locked-q-row-octagons-or-large-q-hexagons.md#repeat-budgets-and-the-forced-hexagon-alternative)
has the true scale \(T/(nP Q^2)\) up to subpower losses. We
remove repeated or critical \(q\)-derivative rows at this scale.
The main cut uses an exact binary norm: two true ordinary
length windows of width roughly \(n\), even if chosen after
the first genuine chord is exposed, suffice at critical height.
An optional weighted quadratic-cap bound uses a different
endpoint allocation hypothesis. Neither geometry is claimed
for arbitrary large-\(q\) hexagons.

Let \(P_0\) be a fixed integral cubic, \(A\subset[1,M]\) have
\(n\) roots on an injective piece, and \(p\asymp P=n^a\),
\(q\asymp Q=n^b\) be the true independent band primes, with
\(b>1/2\) close to \(1/2\) and \(a>0\) small. Write \(f=P_0\).
Exclude fixed primes dividing the leading coefficient, 2 or 3.
As in the inverse use the common light populations
\(n/P,n/Q,n/(PQ)\) up to \(M^\eta\) in each indicated true
root congruence class. Every hexagon has six distinct actual
roots, all three \(p\)-edges and all three \(q\)-edges ordinary,
and zero **exact** alternating score. In the cap-bank sections
assume its roots are in a high comparable dyadic range of
height \(X\), as specified below. The first section does not
need that height restriction.

## 1. The three true q derivatives can be distinct units

Write \(r_1,r_2,r_3\) for the ordinary residue rows of the
three true \(q\)-chords. If \(f'(r_i)=f'(r_j)\bmod q\) for
some pair of positions, each possible \(r_i\) gives at most
2 possibilities for \(r_j\), since \(f'\) is a nonconstant
quadratic at this prime. At fixed \(q\) expose those two
actual chord pairs, at cost \(O(q B_q^4)\), where
\(B_q\ll M^\eta n/Q\) is the light cap. The prescribed
remaining exact scalar chord is nonzero on six distinct
roots and has divisor-many lifts. Append \(p\) by divisors
of any one genuine nonzero own gap after those roots have
been exposed. There is no additional factor \(P\). Sum \(q\)
and the finitely many positions to get
\[
                  O_\eta(M^\eta n^4/Q^2).                 \tag{1}
\]
The same bound holds if any \(f'(r_i)=0\bmod q\): expose its
actual pair from at most two rows, at most \(2B_q^2\) choices,
and one other \(q\)-edge from \(O(M^\eta n^2/Q)\) choices;
complete the third by exact nonzero binary difference.
The addition of \(p\) is unchanged. Consequently (1) is
negligible against \(T/(nP Q^2)\) for \(T\ge n^{5+\delta}\)
if \(a<\delta\) with a fixed margin. In depressed
coordinates this deletes equality up to sign of any two
true \(q\) rows, as well as any vanishing derivative. It
does not force anything resembling a fixed score template
on the remaining distinct derivative rows.

## 2. The exact p-cycle coefficient and a narrow length cut

At fixed actual \(p,q\), and three ordered \(p\)-rows
\(i_1,i_2,i_3\), orient the three \(q\)-chords from plus to
minus, around the \(p\)-cycle: their endpoint row pairs
are \((i_1,i_2),(i_2,i_3),(i_3,i_1)\), after relabelling.
Rows need not be distinct. If \(G_t(\alpha)\) is the actual
phase for the nonzero true \(q\)-edges in one of these three
row pairs, the count is the constant Fourier coefficient
of \(G_1G_2G_3\) before optional deletions. Enlarging any
edge family preserves an upper on actual distinct-root
counts by positivity. An unrestricted such bank has raw
size \(W_0\ll M^\eta (n/P)(n/(PQ))\), and
\[
                   \|G_t\|_2\ll M^\eta n/(P\sqrt Q)       \tag{2}
\]
by the actual nonzero score divisor bound. The raw bound
by exposing two arbitrary banks and completing one gives
\(M^\eta n^4/Q\) over all labels and rows, too large.

There is already a useful one-sided length criterion. If
at one of the three true banks, after an actual first
endpoint is fixed in its known \(p\)-row, its allowed
ordinary mate gap is in a supplied interval of width
\(O(PQ)\), then the actual mate lies in both one \(p\)-row
and one \(q\)-row, hence has \(O(1)\) choices. The band
center may depend arbitrarily on this first endpoint,
as well as on the actual labels and rows. One bank then
has raw size \(M^\eta n/P\), the second may be unrestricted,
and the last exact nonzero chord completes by divisors.
Sum over the \(O(P^3)\) ordered rows and the \(O(PQ)\) labels:
this gives \(O(M^\eta n^3P)\), negligible at the forced
scale if \(2a+2b<1+\delta\). No such one-sided prediction
is asserted for the unmarked input.

## 3. Two adaptive true length windows at the integer norm scale

Normalize the fixed cubic to the signed depressed coordinates
\(f(x)=x^3+kx\); the integer affine change and score rescale
only cost a fixed factor in height, and we exclude primes
dividing that change. Equivalently one can carry out the
same completion of squares in the original integer
coordinates, clearing fixed denominators. Write \(h_t=x_t-y_t\)
and \(S_t=x_t+y_t\) in the directed \(q\)-chord notation.
At each fixed label and \(p\)-row pattern choose the whole
first true \(q\)-chord, of exact nonzero score \(v_1\).
Only **after** that exposure one may prescribe arbitrary
real intervals of widths \(H_2,H_3\) for the other two
signed actual lengths. The original \(p\)-row endpoints
and their actual \(q\)-contacts force each length into
one progression of step \(p q\). Thus there are at most
\[
                     L_t=O(1+H_t/(PQ))
\]
integer candidates in its supplied interval; arbitrary
positions of the intervals do not affect this bound.

Since \(4(f(x)-f(y))=h^3+4kh+3hS^2\), the two chosen
lengths leave the exact center equation
\[
 3 h_2 S_2^2+3 h_3 S_3^2
                         =-4v_1-\Phi_k(h_2)-\Phi_k(h_3),
                 \qquad \Phi_k(t)=t^3+4kt .
\]
At nonzero right side the
[uniform binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform)
counts \(M^\eta\) center pairs, including indefinite and split
cases. Each center and true length determine the two actual
roots before checking membership. This counts at most
\(M^\eta L_2L_3\) completions for the exposed first edge.

The zero right side is different, but does **not** cost a
factor \(L_2L_3\) times a free actual root. With \(v_1\)
already known, its two lengths satisfy
\[
(h_2+h_3)(h_2^2-h_2h_3+h_3^2+4k)=-4v_1\ne0 .
\]
List the nonzero signed first factor by divisors, and solve
a quadratic for the lengths. Only \(M^\eta\) pairs occur,
even when the length windows depend on the actual first
edge. For each, pick one actual root in a known \(p\)-row
in at most \(M^\eta n/P\) ways; its mate is fixed by the
true length. Then the nonzero coefficient of \(S_3^2\)
gives at most two choices for the other center. This is
an upper including any further genuine residue or root
exclusions.

The raw first edge budget per fixed rows and labels is
\(M^\eta n^2/(P^2Q)\). Summing \(O(P^3)\) row patterns
and \(O(PQ)\) labels, the complete adaptive bound is
\[
     O_\eta\bigl(M^\eta[n^2P^2(1+H_2/(PQ))(1+H_3/(PQ))
                                  +n^3P]\bigr).          \tag{3}
\]
More generally a list of \(J\) **joint** possible length
pairs, supplied after the real first edge, replaces the
product in (3) by \(J\). One may keep the corresponding
individual list weights when summing the first edges.
At \(M\asymp n^2\) and \(H_2,H_3\ll n\), the first
term is \(O(M^\eta[n^2P^2+n^4/Q^2])\), and (3) is
negligible at the forced scale for the usual small
\(a,b-1/2\) and \(2a+2b<1+\delta\).
More precisely when both widths exceed \(PQ\), their term
is \(M^\eta n^2H_2H_3/Q^2\), so the relative
condition is \(H_2H_3\le n^{2+\delta-a-\xi}\) for fixed
\(\xi>0\). No spectral or root-occupancy hypothesis is
used in (3).

For a pure (or fixed affine) cube there is a further exact
depth statement on the zero-norm branch of this argument.
Since \(q\mid h_2,h_3\), its equation implies \(q^3\mid v_1\).
The first \(q\)-row is a unit after §1, so the difference
quadratic \(x_1^2+x_1 y_1+y_1^2\) is a \(q\)-unit, and
therefore \(q^3\mid h_1\). In the zero-norm step one can
replace the raw first edge count by
\(M^\eta(n/P)(1+M/(PQ^3))\) from actual \(p q^3\) spacing.
Consequently its aggregate \(n^3P\) term is bounded also by
\(M^\eta(n^2P^2 Q+n^2 M P/Q^2)\). This extra depth condition
is not asserted for the \(k\ne0\) depressed cubic.

## 4. Weighted broad cap banks after CRT

Assume now all actual endpoints in a comparable high
dyadic range of height \(X\), with \(|f'|\asymp X^2\),
\(|f''|\asymp X\) on the relevant short intervals. Fix
\(p,q\) and the two prescribed \(p\)-rows of one genuine
\(q\)-bank. Let it satisfy the [true length window plus
quadratic score caps](quadratic-long-score-cap-banks.md#4-a-true-length-window-gives-automatic-endpoint-pools),
using a template of fixed long ordinary length \(u_0\asymp X\),
step \(D\), and \(J\) caps with \(J^2D\ll X\). For each
cap \(j\), the supplied true length tolerance \(O(D^2/X)\)
and score tolerance in the inner \(O(XD^2)\) cap force both
actual endpoints into physical intervals of length at most
\(B=O(1+D^2/X)\) near the respective template endpoints.
These intervals are pairwise disjoint over \(j\) in each
of the two roles. Alternatively one may directly supply
such interval-supported actual endpoint pools in each cap
without imposing global length windows. A bound retaining
actual cap populations rather than the maximal physical
width is given below. The templates may depend arbitrarily
on the actual \(p,q\)-labels and the original cyclic
\(p\)-row pattern; they do not depend separately on an
unexposed actual edge. Impose for now \(B\gg P\) and
\[
                         B^2\ll X P Q,\qquad
                         B^3\ll X (P Q)^2 .              \tag{4}
\]
All these conditions hold in the explicit parameter
window below.

**Sharp local eighth on p×q cells.** Within either physical
interval of a cap, restrict to one given \(p q\)-cell. Its
root progression has step \(g=pq\), and index diameter
\(L\ll B/g\) (use the trivial singleton bound if \(B<g\)).
Taylor expansion at its first root has linear and
quadratic coefficients of sizes \(X^2g\) and \(Xg^2\),
and third coefficient of size \(g^3\). In the local eighth
equality the first signed index power sum consequently
has \(O(1)\) possibilities by \(gL^2/X\ll1\); given it,
the second has \(O(1)\) possibilities by \(gL^3/X\ll1\),
and the third is determined exactly. The two numerical
conditions are exactly consequences of (4). Each fixed
three-defect term is bounded by the joint three-phase
eighth mean, hence by the [Bourgain–Demeter–Guth bound](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf)
\(O(M^\eta m^4)\) on a cell of actual population \(m\).
Thus the root phase on that cell has \(L^8\) norm at most
\(M^\eta\sqrt m\). No local assumption on sparsity beyond
actual root membership has been made.

At cap \(j\), write \(m_j^+,m_j^-\) for the two root
populations in the automatic intervals and respective
\(p\)-rows. Enlarge the bank inside these intervals to
all pairs sharing their genuine \(q\)-row, apply the cell
\(L^8\) estimates and Cauchy in those \(q\)-rows. The
resulting unconstrained enlarged cap phase has \(L^4\)
norm \(O(M^\eta\sqrt{m_j^+m_j^-})\). Project back to the
inner contiguous scalar interval by the bounded circle
\(L^4\) Riesz projection (or a smooth positive multiplier
in the available middle cap). This preserves a positive
coefficient majorant on the original actual edge bank.
Use the same smooth linear operator interpolation in
[the cap-bank decoupling](quadratic-long-score-cap-banks.md#1-a-quadratic-template-for-genuine-long-scores),
now at \(p=4\) between disjoint-support \(L^2\) and the
primary short-sequence \(\ell^2L^6\). It gives
\(\|G\|_4^2\ll M^\eta\sum_j m_j^+m_j^-\). For each role
its total over \(j\) is at most the light \(p\)-row
population \(M^\eta n/P\), and each interval contains
\(O(1+B/P)\) roots by actual spacing in its \(p\)-class.
So the bank has a positive majorant of norm
\[
                         \|G\|_4\ll M^\eta\sqrt{nB}/P .  \tag{5}
\]
The per-cap endpoint intervals are supplied by the
length/score arithmetic in the automatic variant.

## 5. Two or three weighted cap banks

Apply (5) to **two** of the three true cyclic banks and
(2) to the remaining unrestricted bank. Exact orthogonality
and Hölder \((4,4,2)\) give at fixed rows and labels the
product of these norms. Summing \(O(P^3)\) row triples and
\(O(PQ)\) labels gives the actual labelled hexagon upper
\[
          O_\eta\bigl(M^\eta n^2\sqrt{B_1B_2}\,P\sqrt Q\bigr).
                                                               \tag{6}
\]
For example, when \(X\asymp n^2\) and
\(D\asymp X^{17/25}\), each \(B\ll n^{18/25}\), the
conditions (4) hold, and the allowed true long score
cap widths reach \(X^{59/25}\), strictly wider than
\(X^{7/3}\). The exponent in (6) is
\(2+18/25+a+b/2=2.97+a+(b-1/2)/2\). With small \(a\)
and \(b-1/2\), (6) is even below \(n^3\), and a fortiori
negligible against \(T/(nP Q^2)\) in the relevant margins.
This broad-bank application genuinely benefits from both
original congruence axes. Treating the marked edges as
arbitrary uncoloured score intervals would miss (4). However, if both banks really have one
supplied true ordinary interval of width \(O(B_i)\) over
all caps, the integer norm (3) is numerically stronger in
this example. The decoupling estimate applies separately
to true cap families with the indicated endpoint allocation
but without a short global ordinary length interval. It
can also keep \(\sum_j m_j^+m_j^-\) instead of the worst-case
\(B_i\), or use any sharp local \(L^8\) estimates on the
actual cells in place of the displayed short intervals.

For comparison, if all **three** banks have these templates
and \(B\gg P Q\), then at one cap the actual raw count is
at most \(O((B/(PQ))\min(m_j^+,m_j^-))\): fix one actual
endpoint and the other lies in its prescribed \(p q\)-cell
inside the automatic physical interval. The same estimate
holds for the positively enlarged projected phase, dropping
zero scores if needed. Apply its exact binary \(L^2\) bound
and interpolate with its \(L^4\) bound from §4. At \(L^3\)
its squared norm is at most
\[
 M^\eta (B/(PQ))^{1/3}\min(m_j^+,m_j^-)^{1/3}
                     (m_j^+m_j^-)^{2/3}.
\]
Using the same \(p\)-row counts and \(\ell^2L^3\) across
the disjoint caps gives \(\|G\|_3\ll
M^\eta\sqrt{nB}/(P Q^{1/6})\) for such a bank. Three
such factors and the row and label sums therefore give
\(O(M^\eta n^{3/2}\sqrt{B_1B_2B_3}P\sqrt Q)\). For
\(D\asymp X^{7/10}\) at critical height this is
\(n^{2.95+a+(b-1/2)/2+o(1)}\), with even wider allowable
score caps. The more general bound uses the exact
occurrence weights instead of the coarse \(B/P\) caps.

## 6. Why the whole-hexagon mean is not inferred

The normalized score in a true \(q\)-row \(r\) satisfies
\((f(x)-f(y))/q\equiv f'(r)(x-y)/q\bmod q\). Even after
(1), distinct derivatives do not separate these normalized
frequencies across true rows: the true ordinary indices
can range through most or all second digits. Likewise
simply partitioning every light \(p q\)-cell into its
maximal sharp-sixth intervals has no generic packing
saving at critical height. Its physical sharp-sixth
length is \(\sqrt{X p q}\), whereas the raw cell could
already have its \(n/(P Q)\) roots spaced on average at
\(X P Q/n\), larger in this regime. The actual score caps
and actual length restrictions in §§3–4 repair this in a
specific structured sector only; the generic sixth-scale
upper remains open.

The [finite exact check](../experiments/large_q_hexagon_length_norm_checks.py)
verifies the genuine alternating \(p,q\)-cycle orientation,
the scalar center identity and both zero and nonzero right-side
norm branches. Its zero example intentionally has a critical
\(q\)-row; it is a regression for the unpruned arithmetic.
