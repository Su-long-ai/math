# Forced derivative rank in an exact stationary-score triangle bin

This is a score-sensitive inverse for the [two-real-anchor
prime-square flowers](depth-two-hexagon-fixed-own-chord-flowers.md).
In particular repetition in the same third-derivative row
cannot by itself explain a surviving bulk count. It does
not give an upper for the cross-derivative contribution.

Use integral depressed \(f(T)=T^3+kT\), a fixed nonzero-sign
injective piece, \(n=|A|\), \(M\asymp n^2\),
\(p\asymp P=n^\alpha\), and \(q\asymp Q=n^{1/2+\beta}\)
with \(\alpha,\beta>0\) fixed. Implicit losses \(M^\eta\)
can be arbitrarily small. Use the actual \(q\)-light cap
\(O(M^\eta n/Q)\) in every retained ordinary \(q\)-row.
The original positives \(x,a,b\) and negatives \(y,c,d\)
have the genuine matchings
\[
 p\mid(x-y),(a-d),(b-c),\qquad
 q^2\mid(x-c),(a-y),(b-d).
\]
They obey the exact scalar equality and have six distinct
actual roots.

## 1. Exact stationary triple regrouping

Call an ordered actual triple \((z,u;v)\) stationary at
a label \(\mathscr B=(p,q,r,i,W)\) when
\[
 W=f(z)+f(u)-f(v),\qquad z\equiv r\pmod{q^2},
 \quad u\equiv i\pmod p,\qquad
 q^2\mid u-v,\quad p\mid z-v .
\]
Keep only triples with three distinct actual roots, with
\(q\nmid f'(z)f'(u)\), and with distinct \(f'(z),f'(u)\bmod q\),
as in the original regular branch. Let \(r_{\mathscr B,t}\)
count triples at the additional derivative
\(t=f'(u)=f'(v)\bmod q\), and put
\(r_{\mathscr B}=\sum_t r_{\mathscr B,t}\).

The original hexagon gives the two stationary triples
\((x,a;y)\), \((c,d;b)\) with the very same true label:
\[
             W=f(x)+f(a)-f(y)=f(c)+f(d)-f(b).
\]
Conversely, two such triples with six distinct roots make an
exact hexagon with both genuine matchings. Its \(q^2\)-pairs
are the two old \(u,v\) pairs and the new \(z,z'\) pair;
its \(p\)-pairs are the two old \(z,v\) pairs and the new
\(u,u'\) pair. Distinct derivatives \(t\ne t'\) preserve
the full \(q\)-derivative separation. This converse needs
no assertion about depth being *exactly* two or about
pairwise distinct own \(p\)-rows; retain those further
marks separately if required.

Each real triple has only boundedly many \(p,q\) labels,
by divisors of the two specified nonzero gaps in their
fixed-power bands. In particular
\[
       \sum_{\mathscr B}r_{\mathscr B}\ll M^\eta n^3.
\]
For a fixed score, if \(z\) is additionally specified,
the other two actual roots have the exact nonzero binary
score difference \(W-f(z)\), hence divisor-many possibilities.
Consequently \(r_{\mathscr B}\ll M^\eta n/Q\), using \(z\)'s
light \(q\)-row. The unrefined energy bound is
\(O(M^\eta n^4/Q)\), not the sought \(O(M^\eta n^3)\).

## 2. The same-derivative part has full target scale

There is an unconditional marked bound
\[
 \boxed{\displaystyle
    \sum_{\mathscr B}\sum_t r_{\mathscr B,t}^{\,2}
              \ll M^\eta(n^3+n^4/Q^2)\ll M^\eta n^3 .}
 \tag{1}
\]
First, if two triples in the square share any actual root,
fix the first triple, the shared value, and its role in the
second. At fixed exact score \(W\) the other two roots have
a prescribed binary sum or difference. An opposite-sign
zero is impossible by injectivity and within-triple
distinctness, and a same-sign zero is impossible on the
common nonzero-sign score piece. Divisors bound the
second triple, so all shared-root pairs cost \(O(M^\eta n^3)\)
including their true label multiplicities.

With six distinct roots, the two stationary triples give
a real hexagon with two \(q^2\)-contacts of the same \(q\)
derivative. Here is the [actual-cap repeated-derivative
bound](large-q-hexagon-actual-cap-banks.md#1-the-three-true-q-derivatives-can-be-distinct-units)
in this incidence notation. At fixed \(q\) each ordinary
row of the first selected chord gives at most two rows of
the second with equal derivative. Expose the four real
endpoints in at most \(O(M^\eta q(n/Q)^4)\) ways and complete
the last true chord by the prescribed nonzero score.
Recover \(p\) by a specified nonzero own gap after the
roots have been exposed. Sum over \(O(Q)\) primes \(q\).
The bin's \(r,i,W\) are already determined by the roots
and \(p,q\); there is no further label factor. This proves
(1); in fact the argument can retain only the ordinary
\(q\)-contacts for this upper bound.

In particular define the effective derivative rank of a
nonempty exact label as
\[
       \operatorname{erank}(\mathscr B)
          =\frac{r_{\mathscr B}^2}{\sum_t r_{\mathscr B,t}^2}.
\]
Labels with effective rank at most \(K\) contribute
\(O(M^\eta K n^3)\) to the full positive pair count,
hence at most this much to any original subcount.
Thus an original \(\mathcal H\ge n^{3+\epsilon-o(1)}\)
forces its mass, except a power-smaller portion, onto
bins with \(\operatorname{erank}(\mathscr B)\ge
n^{\epsilon-\xi}\) for any fixed \(0<\xi<\epsilon\).
This is dispersion over **real derivatives at one fixed
exact score**, not between scores or between different
native prime labels.

## 3. True cliques and stationary-star recovery

In any such high-rank bin, every fixed derivative class
has at most \(r_{\mathscr B}/\sqrt K\) triples. A fixed real
endpoint, in any role, is incident to at most \(O(M^\eta)\)
triples at the fixed score by the same nonzero binary
score argument. Since \(r_{\mathscr B}\ge K\), arbitrarily
fixed many triples can therefore be chosen greedily with
pairwise disjoint endpoint sets and all derivatives
distinct, in \(\gg_j r_{\mathscr B}^{\,j}\) ordered ways
for fixed \(j\), with suitably small loss exponents.
Each pair gives a real derivative-separated \(q^2\)
hexagon with its true \(p\)-matching. Hölder across the
high-rank bins gives at least
\[
  M^{-o(1)}
  \frac{\mathcal H^{\,j-1}}{n^{3(j-2)}}
         \ \ge\ n^{3+(j-1)\epsilon-o(1)}
\]
such genuine \(j\)-cliques (using the usual arbitrarily
small losses). This does not claim a second \(q^2\)-prime
on any individual pair.

For the two-anchor graph viewpoint, fix \((p,x,y)\).
A shared \(a\) is a stationary left triple \((x,a;y)\);
the two other triples are \((c_\nu,d_\nu;b_\nu)\),
\(\nu=1,2\). Subtracting the two exact equalities gives
\[
        f(b_1)+f(c_2)+f(d_2)=f(b_2)+f(c_1)+f(d_1).
\]
Its actual \(q^2\)-pairs are
\((b_1,d_1),(b_2,d_2),(c_1,c_2)\), and its \(p\)-pairs are
\((b_1,c_1),(b_2,c_2),(d_2,d_1)\).
Without the derivative-dispersion step the two old third
derivatives may coincide; ordinary and scalar cancellation
alone does not forbid that coincidence.

One output star exposes its stationary score \(W\).
Given its original \(a\), the two old anchors have fixed
nonzero score \(f(y)-f(x)=f(a)-W\) and are divisor-many.
Without that \(a\), one can choose \(x\) from the derived
\(c_\nu\) light \(q^2\)-row and then recover the binary
difference \(f(a)-f(y)=W-f(x)\). The latter is nonzero by
the original within-triple distinctness. This gives a
single-output inverse of \(O(M^\eta n/Q)\), not subpower.

For **two** outputs from the same old anchor with two
different original hubs \(a_1,a_2\), their displayed
stationary levels satisfy the nonzero difference
\(W_1-W_2=f(a_1)-f(a_2)\). This recovers the genuine hubs
by divisors, then recovers \(x,y\) by their fixed nonzero
score; all remaining roots and labels are already
recorded by the outputs, up to fixed role orderings.
Alternatively different genuine \(q\)'s recover \(x\)
by its two indicated residues since \(q_1^2q_2^2>M\).
Thus the two-output recovery is subpower. It is a
rigidity of *linked* output scores, not an upper bound
for their number. The presently available unrelated
one-output counts do not imply the needed bound for
these two-output records.
