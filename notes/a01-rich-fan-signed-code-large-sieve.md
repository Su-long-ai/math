# A01 — signed large-sieve inequalities on a rich shared-root fan

Status: **PROVED vector inequalities.**  These inequalities recover the missing full factor \(n\) once the global same-prime collision mass is transferred to one rich shared-root fan.  The transfer itself remains OPEN.

Fix a generic rich outer triple
\[
\mathbf U=(U_0,U_1,U_2)
\]
and let
\[
\mathcal N=\mathcal N(\mathbf U)
\]
be its retained common inner neighborhood.

For every
\[
V\in\mathcal N
\]
assign one genuine first prime
\[
p_i(V)
\]
to each edge \((U_i,V)\), \(i=0,1,2\).

Let
\[
b_V\in\mathbf C
\]
be arbitrary complex coefficients.  No positivity or factorization of \(b_V\) is assumed.

## 1. One-anchor prime-color large sieve

Fix one outer row \(U_i\).

For one first prime \(p\), the assigned color class
\[
\mathcal N_{i,p}
=
\{V\in\mathcal N:p_i(V)=p\}
\]
satisfies
\[
|\mathcal N_{i,p}|
\le
n^{1+o(1)}.
\tag{1}
\]

Indeed
\[
p\mid T(U_i)-T(V).
\]
For \(V=(y,z)\), this fixes
\[
P(z)\equiv T(U_i)-P(y)\pmod p.
\]
Choose \(y\in A\).  On the injective first-prime core there is at most one \(z\); before the harmless core deletion the fixed cubic residue multiplicity and \(M/p=M^{o(1)}\) give the same exponent.

Since every retained edge has been assigned to exactly one first prime, the sets \(\mathcal N_{i,p}\) partition \(\mathcal N\).

Cauchy on each color class gives
\[
\left|
\sum_{V\in\mathcal N_{i,p}}b_V
\right|^2
\le
|\mathcal N_{i,p}|
\sum_{V\in\mathcal N_{i,p}}|b_V|^2.
\]
Summing over \(p\),
\[
\boxed{
\sum_p
\left|
\sum_{V:p_i(V)=p}b_V
\right|^2
\le
n^{1+o(1)}
\sum_{V\in\mathcal N}|b_V|^2.
}
\tag{2}
\]

The trivial coherent estimate on a fan of size \(n^{2-o(1)}\) would lose \(n^{2+o(1)}\).  Thus the genuine first-prime coloring supplies a full factor
\[
\boxed{n^{1-o(1)}}
\]
of energy saving.

This is exactly the exponent missing from the one-prime positive Fourier--Mellin estimates.

## 2. Prime-triple large sieve is near-isometric

Define the ordered prime-triple code
\[
\mathbf p(V)
=
(p_0(V),p_1(V),p_2(V)).
\]

After deleting the \(n^{1+o(1)}\) repeated-color neighbors, the A01 prime-triple theorem gives
\[
\boxed{
\max_{\mathbf p}
\#\{V:\mathbf p(V)=\mathbf p\}
=
M^{o(1)}.
}
\tag{3}
\]

Therefore
\[
\boxed{
\sum_{\mathbf p}
\left|
\sum_{V:\mathbf p(V)=\mathbf p}b_V
\right|^2
\le
M^{o(1)}
\sum_{V\in\mathcal N}|b_V|^2.
}
\tag{4}
\]

Thus the complete three-color provenance is an almost-isometric code on the shared-root vector.

No multiplicative-character estimate is needed for (4).

## 3. Two-resultant large sieve has absolute constant loss

On almost every rich outer triple, the A01 two-resultant theorem gives the absolute fibre bound
\[
\#\{V:
(D_{01}(V),D_{02}(V))=(d_1,d_2)
\}
\le6.
\tag{5}
\]

Hence for the exact resultant-difference code
\[
\mathbf D(V)
=
(D_{01}(V),D_{02}(V)),
\]
\[
\boxed{
\sum_{\mathbf d}
\left|
\sum_{V:\mathbf D(V)=\mathbf d}b_V
\right|^2
\le
6
\sum_{V\in\mathcal N}|b_V|^2.
}
\tag{6}
\]

This is a genuine signed inequality with an absolute constant.

## 4. Joint prime/resultant code

On the generic branch, the same \(V\) also satisfies
\[
p_0(V)p_1(V)p_2(V)
\mid
\mathcal G_{\mathbf U}(\mathbf D(V))\ne0.
\tag{7}
\]

For a fixed exact resultant pair \(\mathbf d\), the nonzero polynomial value in (7) has only \(M^{o(1)}\) first-range prime triples.  Conversely, a fixed prime triple has only \(M^{o(1)}\) physical lifts.

Thus the bipartite relation
\[
\mathbf p(V)
\longleftrightarrow
\mathbf D(V)
\]
has subpower degree on both sides, and both supports have size
\[
n^{2-o(1)}.
\tag{8}
\]

In particular either code may be used as an almost-orthogonal basis for arbitrary shared-root coefficients.

## 5. Why (2) is the important exponent

The current A01/A02 local modular estimates miss the target by one full factor \(n\).

On a rich fan:

- there are \(n^{2-o(1)}\) inner vertices;
- a single genuine first-prime color contains at most \(n^{1+o(1)}\);
- the first-prime partition therefore gains exactly one \(n\) in squared norm.

Equation (2) is therefore at the correct missing scale.

The stronger equations (4) and (6) show that once three outer rows share the same inner vector, no further local harmonic obstruction survives in either the prime-color code or the two-resultant code.

## 6. Exact remaining bridge

The unresolved step is now a transfer statement, not a local large sieve:

> show that a power-scale part of the global same-\((p,t)\) collision reservoir can be represented as one or a controlled sum of shared-root fan vectors to which (2), (4), or (6) applies before absolute values.

A purely positive graph supersaturation statement is not enough; it must retain the genuine complex edge coefficient
\[
B_U\overline{B_V}
\]
or the same-prime conditional weight.

Once such a transfer is available, the fan color inequality (2) already supplies the missing factor \(n\).

## 7. Practical successor

The next calculation should regularize the colored collision matrix by inner pair vertex \(V\), not by scalar label:

1. write the same-\((p,t)\) collision form as a second moment of edge vectors indexed by \(V\);
2. extract three popular outer rows without taking absolute values of the shared \(B_V\);
3. apply (2) to the retained same-prime coordinate, or (4)/(6) after two further Cauchy expansions.

No stronger one-prime character estimate is required at this stage.
