# Real residue spread at a common score with independent native and own axes

A real common-score fibre can generate a polynomial-degree
residue coupling graph even with genuine separated derivatives
on both native and own axes. This is a two-axis variant of
the [fixed-defect Vieta example](nonlinear-fixed-h-counterexample.md),
adapted to the [coherent conductor cut](coherent-translated-score-residue-fourth-cut.md).
It is **not** an obstruction after removing the
whole ordinary-defect-zero sector, and does not
give counterexample mass for the fourth benchmark.

Take distinct odd primes \(p,q,L\) with \(q,L\asymp
N^{1/2}\), \(N=Lq\), and \(11<p\ll q\) with
\(q/p\to\infty\). One may choose \(p\asymp N^a\)
for any fixed \(0<a<1/2\), taking \(q\to\infty\)
and \(L\asymp q\) distinct, by the existence of
primes in each fixed proportional interval.
Take \(N/8\le j\le N/7\), and put
\[
 \begin{split}
 h&=8pqL^2, &
 X&=4L^2(p^2+q^2)-4j^2,\\
 Y&=4pLj, &
 Z&=4qLj,\\
 (a,b,c,d)&=\tfrac14(X+h+Y+Z,\ X+h-Y-Z,\
                        X-h+Y-Z,\ X-h-Y+Z).
 \end{split}
\]
All endpoints are genuine positive integers of height
\(O(N^2)\). Pair native contacts \((a,c),(d,b)\)
as directed chords of the same bank, and pair own
contacts \((a,d),(b,c)\). The four true gaps before
orientation are \((h+Z)/2,(h-Z)/2,(h+Y)/2,(h-Y)/2\),
none zero for all sufficiently large \(q/p\).
The native contacts are long \(\asymp N^2\); the
own-axis ones have size \(\asymp (p/q)N^2\), so
a stronger requirement that all own-axis gaps be
nearly of full height can also exclude this family.

The positive roots \(a,b\) and negative roots \(c,d\)
have constant whole ordinary defect \(h\) and
constant exact score
\[
 \mathcal D=a^3+b^3-c^3-d^3
          =8pqL^6(p^2+3q^2)(3p^2+q^2)\ne0 .
\]
Indeed the usual identity is
\(16\mathcal D=h^3+3h(X^2+Y^2+Z^2)+6XYZ\).
On setting \(X_0=-4L^2(p^2+q^2)\), the expression is
constant in \(j\) at \(X_0\), and replacing \(X_0\)
by \(-2YZ/h-X_0=X\) preserves it. The square defect
is \((hX+YZ)/2\) and varies strictly in positive \(j\).
The actual resultant equals
\((h^2-Y^2)(h^2-Z^2)/16\) and varies strictly as
well: writing this as a quadratic in \(j^2\),
the ratio of its positive derivative term to the
absolute negative one is
\(j^2/(2L^2(p^2+q^2))<1\).
Thus different \(j\)'s yield true unequal resultants.

At the native prime \(q\), the two genuine ordinary
rows represent
\[
            L^2p^2-j^2\ \pm pLj\pmod q.
\]
They give distinct unit derivatives if these two
values are nonzero and are not equal up to sign.
This and exact depth one of both native contacts
exclude at most nine \(j\)-classes modulo \(q\):
the two quadratic equations, \(j=0,\pm pL,\pm2pL\).
At the own prime \(p\), the same check with \(p,q\)
interchanged applies to rows \((a,d),(b,c)\).
Fix one good literal \(j\bmod p\), which locks the
two named own rows throughout. The admissible \(j\)'s
still have a representative of every residue modulo
\(L\): in the combined \(pL\)-class, the interval has
\(\gg q/p\) entries, consecutive in its \(pL\)-step
index, and each block of \(q\) entries only loses at
most nine classes modulo \(q\).
The common score itself has exact depth one at \(q\).

Use the fixed independent large modulus \(m=L^6\),
coprime to \(pq\), dividing every actual \(\mathcal D\).
The first directed native chord score \(v_1=a^3-c^3\)
satisfies
\[
                   v_1/L\equiv6qj^5\pmod L .
\]
Indeed \(a-c=2qL(2pL+j)\) and both endpoints are
\(-j^2\) modulo \(L\). The other directed score
\(v_2=d^3-b^3\) has \(v_1-v_2=\mathcal D\), so both
lie in the same true translated residue modulo
\(m\). There are \(\gg L\) possible such residues,
already distinguished by the first native chord
modulo \(L^2\), since the fifth power map on
\(\mathbb F_L^\times\) has fibres of size at most five.
Choose one actual square for each of these distinct
classes and retain a fraction so their endpoints are
pairwise distinct: each root value belongs to at most
eight parameter-role pairs, since each of the four
displayed root maps has degree two. A bounded-degree
greedy deletion suffices.

To realize the light critical-scale parameters, use
all admissible endpoints and pad with \(N\) consecutive
integers in a disjoint interval of height \(O(N^2)\).
Then \(n\asymp N\), \(M\asymp n^2\), \(q\asymp n^{1/2}\),
\(m\asymp n^3\). The displayed endpoint set has
\(O(N/p)\) roots in each of its two own rows.
For any genuine \(q\)-row, each endpoint role
satisfies a nonzero quadratic in \(j\bmod q\) and
thus contributes \(O(1+N/(pq))\) roots with the fixed
own residue. The added consecutive interval has the
usual \(O(1+N/p),O(1+N/q),O(1+N/(pq))\) caps.
This supplies true lightness at the actual selected
labels; it is not a simultaneous good-prime record.

At this named bank and fixed exact score
\(\mathcal D\), every pair of the retained
\(\gg L\) pairwise vertex-disjoint squares is genuine.
The complete graph on their different translated
residues is part of the actual residue-coupling
graph. It cannot be majorized by a bounded-degree
graph without discarding these actual pairs.
However both squares always have the same whole
ordinary defect \(h\), and this is only a single
fixed score fibre, not a benchmark-size fourth
construction. Thus the result disproves a bare
deterministic implication from \(D\)-agreement and
the displayed two-axis light/derivative facts,
not the desired upper on the fully pruned residual.

[Exact checks](../experiments/two_axis_common_score_residue_checks.py)
test the directed bank, depth, derivatives, resultant
and strict residue spread on genuine integer roots.
