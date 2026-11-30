# Crossed-displacement norms and diversity across heavy levels

This is a genuine arithmetic exclusion and a separate density
consequence for the [fully locked both-open inverse](forced-both-open-supercritical-crossed-product.md).
There is still no uniform upper on its generic paired mean.

Use pure cubes and write two actual blocks at the same exact
nonzero level as
\[
 d=U+V=U'+V',\qquad
 U=x^3-x'^3,\quad V=y'^3-y^3,
\]
and likewise for the second block. Their actual labels are
the same \((p,q,s)\): each \(U\) is a nonzero \(q\)-stride
score, each \(V\) is a nonzero \(s\)-stride score. Define
\[
          \Delta=U-U'=V'-V.
\]
Thus \(qs\mid\Delta\), despite \(q,s\nmid d\) in this
inverse. The \(\Delta=0\) branch costs \(M^{o(1)}\) per first
actual block and labels because both remaining exact chord
scores are then fixed nonzero numbers, each with a
divisor-sized actual binary fibre. Its full locked square
cost is \(M^{o(1)}n^4/P\). Below suppose \(\Delta\ne0\).

Let \(W_q,W_s\) be the counts of actual nonzero ordinary
\(q\)- and \(s\)-strides in the entire \(A\). We can restrict
to typical labels with
\[
 W_q\ll n^{2+\nu}/Q,\qquad W_s\ll n^{2+\nu}/S .
\]
Indeed \(\sum_q W_q,\sum_s W_s\ll n^2\) by actual nonzero
gap divisors, so deleting the atypical \(o(Q/\log n)\) and
\(o(S/\log n)\) primes before the inverse preserves its
full-order families. The fixed \(\nu>0\) can be chosen
arbitrarily small. All upper bounds below may discard the
own \(p\)-matching after using the fact that any completed
genuine block has divisor-many \(p\)'s (from a nonzero own gap,
or from its nonzero exact level).

## 1. Exact norm degenerations

Write \(h_1=x-x'\), \(h_2=\bar x-\bar x'\) for the two
true signed \(q\)-lengths, and \(S_1=x+x'\), \(S_2=\bar x+\bar x'\)
for their positive midpoint sums. Then
\[
 4\Delta=h_1^3-h_2^3+3(h_1S_1^2-h_2S_2^2).                 \tag{1}
\]

If \(h_1S_1^2=h_2S_2^2\), write \(h_1=k a^2,h_2=k b^2\)
with \(a,b>0\) coprime and \(k\ne0\) signed. At a fixed actual
first top chord, \(a^2\mid h_1\), and \(aS_1=bS_2\) gives
\(b\mid S_1\). These divisor choices determine the other
top chord, by determining \(h_2,S_2\). Thus the number of
top pairs with this exact norm degeneration, over all \(q\),
is \(M^{o(1)}\sum_q W_q\ll M^{o(1)} n^2\).
For each, its true nonzero \(\Delta\) gives only
\(M^{o(1)}\) possible \(s\)'s. Choose one actual bottom
\(s\)-stride in \(W_s\) ways; the other has known nonzero
score and divisor-many completions. Including the finite
\(p\)-labels, the complete count is
\[
                         M^{o(1)}n^4/S.                   \tag{2}
\]
For \(h_1=h_2=h\), use the other direction of counting:
for a fixed bottom pair and its \(\Delta\), the relation
\(4\Delta=3h(S_1^2-S_2^2)\) gives divisor-many \(h\) and
then divisor-many \(S_1,S_2\) from the two nonzero difference
factors. The raw bottom pairs cost
\(\sum_s W_s^2\ll n^{4+\nu}/S\), giving the same bound (2).
There is no assumption on the relative size of \(Q,S\);
the reversed statements have denominator \(Q\).

More generally, suppose that after the actual bottom pair
and its labels are fixed, at most \(J\) genuine rational
ratios \(h_1/h_2\) are supplied. Outside the norm-zero branch,
for each supplied ratio write \(h_1=g a,h_2=g b\) with
\(g>0\) and a primitive signed pair \(a,b\), allowing either
overall sign. Equation (1) gives \(g\mid4\Delta\). For each
of these actual divisor choices the remaining equation
\[
       h_1 S_1^2-h_2 S_2^2=(4\Delta-h_1^3+h_2^3)/3\ne0
\]
has \(M^{o(1)}\) integer lifts in the boxed ranges, by the
[uniform fixed inhomogeneous binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform).
If the form splits, this is direct factorization.
The coefficient heights of any realized ratio are polynomial,
regardless of how the list was supplied. This gives
\(M^{o(1)}J n^4/S\) instead of (2).
It does not give such a bound for an unsupplied ratio family.
For both crossed primes just above \(\sqrt n\) and small \(p\),
(2) is strictly below the fully locked lower
\(T_8/(P^2QS(\log n)^{O(1)})\).

## 2. Cross-level diversity forced by the whole mean

For a fixed \(\xi>0\) much smaller than the margins, the
original mixed inverse may be restricted to true levels with
\[
                      R_4(d)\ge n^{1+\delta-\xi};
\]
otherwise its raw \(M^{o(1)} n^4/P\) budget would give at most
\(M^{o(1)}n^{5+\delta-\xi}/P\) mixed mass, negligible against
\(T_8/(P(\log n)^{O(1)})\). Here \(R_4(d)\) is the
unrestricted actual four-root scalar profile. Now perform
the fully labelled Cauchy lower on those heavy levels.
Remove \(\Delta=0\) and, by (2), the top norm-zero sector.

There are \(M^{o(1)}n^4/S\) possible actual ordered bottom
pairs with their common \(s\): the two chords need not yet
have any other precise property, so this follows from
\(\sum_s W_s^2\). For each such pair the nonzero \(\Delta\)
is known and there are \(M^{o(1)}\) candidate \(q\)'s.
Comparing with the true no-\(\Delta=0\) fully locked lower
forces one actual bottom pair and fixed \(q,s,\Delta\) with
\[
 \gg M^{-\eta}\frac{T_8}{P^2Q n^4}
       \ \ge\ M^{-\eta} n^{1+\delta-2a-b}
\]
actual top pairs for every fixed small \(\eta>0\).
The displayed exponent counts pairs over all possible
\(p\)'s; fixing one \(p\) costs at most \(O(P)\) if desired.
Each specified exact original level \(d\) has only
\(M^{o(1)}\) top pairs here: \(d\) fixes both nonzero
scores \(U=d-V\), \(U'=d-V'\). Likewise each specified
top length ratio has only \(M^{o(1)}\) lifts by (1) and
the nonzero norm argument. Thus there are power-size
families of **different heavy original levels** and
**different true top length ratios**, at the same fixed
actual bottom pair and same nonzero crossed displacement.
The levels share their predetermined residue modulo \(q\);
one can additionally fix a residue modulo \(s\) at a cost
\(O(S)\).

This is complementary to the power-size fixed-\(d\)
disjoint matching from the same inverse. It also identifies
why a fixed or narrow ratio bank is not a generic conclusion.
The missing upper is a coupled estimate for the true q/s
self-difference profiles at their common nonzero \(\Delta\),
not just a bound for a binary norm after choosing its
actual length coefficients.
