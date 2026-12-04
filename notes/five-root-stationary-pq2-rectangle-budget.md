# Stationary source rectangles gain an extra own-prime factor

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** sharpens \`five-root-stationary-global-seed-budget.md\`.  The derived B-source quartets are not arbitrary pairs of q²-chords: they are literal rectangles in the physical p-row × q²-cell incidence matrix.  The original p/q/pq lightness therefore saves one additional factor \(P\).  The global stationary derived-pair corpus is
\[
M^{o(1)}\frac{n^5}{P^2Q}.
\]
This improves the large-excess exit, but still does not close arbitrarily small excess.

Use
\[
P=n^a,\qquad Q=n^{1/2+\beta},\qquad M\asymp n^2.
\]

## 1. The derived B-block is a physical p × q² rectangle

For two stationary entries with the same actual \((z_A,z_B)\) and
different levels, write
\[
R_B=(u_1,v_2;\,v_1,u_2).
\]

The two original B-chords satisfy
\[
q^2\mid u_1-v_1,\qquad q^2\mid u_2-v_2,
\tag{1}
\]
while the common stationary colour gives
\[
u_1\equiv u_2\equiv i\pmod p,
\qquad
v_1\equiv v_2\equiv h_B\pmod p.
\tag{2}
\]

Thus the four roots are the four corners of a literal incidence rectangle:

- two p-rows \(i,h_B\);
- two q²-cells, one for each true B-chord.

No score or modular surrogate is used here.

## 2. The original light caps apply to the same physical roots

The common-depth-two source was extracted on actual simultaneously light
root sets.  Uniformly on the retained input:
\[
\boxed{
\text{p-row population}\ll M^{o(1)}\frac nP,
}
\tag{3}
\]
\[
\boxed{
\text{q-row population}\ll M^{o(1)}\frac nQ,
}
\tag{4}
\]
and
\[
\boxed{
\text{p-row}\cap\text{q-row population}
\ll
M^{o(1)}\frac n{PQ}.
}
\tag{5}
\]

A q²-cell is contained in its q-row.  Hence for
\[
m_{i,c}
=
\#\{x\in A:
x\equiv i\pmod p,\ x\in c\pmod{q^2}\},
\]
we have
\[
m_{i,c}\ll M^{o(1)}\frac n{PQ},
\tag{6}
\]
\[
\sum_c m_{i,c}\ll M^{o(1)}\frac nP,
\tag{7}
\]
and, writing
\[
M_c=\sum_i m_{i,c},
\]
\[
M_c\ll M^{o(1)}\frac nQ,
\qquad
\sum_cM_c\le n.
\tag{8}
\]

## 3. Rectangle count at one fixed prime pair

For two p-rows \(i,h\), put
\[
C_{i,h}
=
\sum_c m_{i,c}m_{h,c}.
\tag{9}
\]

The number of ordered p×q² rectangles at fixed \((p,q)\) is bounded by
\[
\mathcal R_{p,q}
\le
\sum_{i,h} C_{i,h}^2.
\tag{10}
\]

First, from (6)--(7),
\[
C_{i,h}
\le
\left(\max_c m_{i,c}\right)\sum_c m_{h,c}
\ll
M^{o(1)}
\frac n{PQ}\frac nP.
\]
Thus
\[
\boxed{
\max_{i,h}C_{i,h}
\ll
M^{o(1)}\frac{n^2}{P^2Q}.
}
\tag{11}
\]

Second,
\[
\sum_{i,h}C_{i,h}
=
\sum_c\left(\sum_i m_{i,c}\right)^2
=
\sum_cM_c^2
\le
(\max_cM_c)\sum_cM_c.
\]
By (8),
\[
\boxed{
\sum_{i,h}C_{i,h}
\ll
M^{o(1)}\frac{n^2}{Q}.
}
\tag{12}
\]

Combining (10)--(12),
\[
\boxed{
\mathcal R_{p,q}
\ll
M^{o(1)}
\frac{n^4}{P^2Q^2}.
}
\tag{13}
\]

Repeated corners or equal rows only enlarge this positive upper; the
genuine stationary source is a subset.

## 4. Sum the native bands

There are
\[
P^{1+o(1)}
\]
eligible first primes and
\[
Q^{1+o(1)}
\]
eligible square-prime labels.

Therefore (13) gives the aggregate labelled source-quartet budget
\[
\boxed{
\sum_{p,q}\mathcal R_{p,q}
\ll
M^{o(1)}
\frac{n^4}{PQ}.
}
\tag{14}
\]

This is exactly one factor \(P\) stronger than the earlier bound
\[
M^{o(1)}n^4/Q
\]
obtained by forgetting the horizontal p-row geometry and counting only two
q²-chords.

One may alternatively view the same \(P^{-1}\) as the average cost of
requiring the two true q²-chords to have both corresponding endpoints in
the same two p-rows.

## 5. Fifth-root budget

For one derived B-source quartet, its p-label and positive p-row \(i\) are
part of the physical source data.  The selected positive root of the
derived A-target lies in that same row:
\[
u_{A_1}\equiv i\pmod p.
\]

The p-light cap (3) gives
\[
\boxed{
\#\{\text{possible fifth roots}\}
\ll
M^{o(1)}\frac nP.
}
\tag{15}
\]

Once that root is exposed, its actual q²-cell is known.  The complete
derived A-target lies in that same regular q²-cell, so
\`five-root-common-cell-scalar-exactification.md\` recovers its exact
ordinary defect from the source-known scalar and leaves only
\[
M^{o(1)}
\]
target completions.

Repeated target endpoints are covered by
\`five-root-stationary-repeated-endpoints-paid.md\`.

The stationary preimage projection costs only \(M^{o(1)}\) by
\`five-root-stationary-projection-fibre.md\`.

Therefore
\[
\boxed{
\#\{\text{all stationary derived source/target pairs}\}
\ll
M^{o(1)}
\frac{n^5}{P^2Q}.
}
\tag{16}
\]

## 6. Updated comparison with the global same-z Cauchy lower

The stationary positive source satisfies
\[
\mathcal H
\gg
M^{-o(1)}
\frac{T}{nPQ^2}.
\tag{17}
\]

The total number of colour-plus-actual-z buckets is at most
\[
M^{o(1)}P^2Q^2n^2.
\tag{18}
\]

Thus Cauchy gives
\[
\#\{\text{same-z paired stationary entries}\}
\gg
M^{-o(1)}
\frac{\mathcal H^2}{P^2Q^2n^2},
\tag{19}
\]
after the same-level diagonal is removed in the strict range.

Compare (19) with (16):
\[
\frac{\mathcal H^2}{P^2Q^2n^2}
\ll
M^{o(1)}\frac{n^5}{P^2Q}.
\]

Using (17),
\[
\boxed{
T
\ll
M^{o(1)}
n^{9/2}P\,Q^{5/2}.
}
\tag{20}
\]

At
\[
P=n^a,\qquad Q=n^{1/2+\beta},
\]
this becomes
\[
\boxed{
T
\ll
n^{\,23/4+a+\frac52\beta+o(1)}.
}
\tag{21}
\]

Hence a hypothetical
\[
T\ge n^{5+\delta}
\]
cannot remain on the stationary branch whenever
\[
\boxed{
2\delta>
\frac32+2a+5\beta
}
\tag{22}
\]
with fixed margin.

This strictly improves the previous threshold
\[
2\delta>\frac32+3a+5\beta.
\]

## 7. Scope

The improvement is real but still does not reach arbitrary small
\(\delta\).

The remaining loss is upstream: entering the common-depth-two stationary
source already costs \(nPQ^2\), and the same-z refinement pays its colour
bucket entropy.

The local target modulus depth is no longer the problem.

The correct stationary successors remain:

1. reduce the positive extraction loss before the stationary colour;
2. prove a weighted upper retaining the p×q² rectangle structure in the
   original normalization;
3. use another exact structural output of the stationary carrier to gain
   against the colour/z-pair entropy.

Do not add another prime merely to deepen the target CRT.
