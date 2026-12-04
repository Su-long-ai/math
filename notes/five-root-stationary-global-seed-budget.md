# Stationary common-cell terminal: global seed budget and the remaining small-excess gap

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** normalization audit after scalar exactification.  The stationary derived-pair corpus has a structural global upper
\[
M^{o(1)}\frac{n^5}{P Q},
\]
not merely \(M^{o(1)}n^5\).  This closes the stationary branch in a large-excess parameter range, but still does not close arbitrarily small excess.  The precise remaining gap is recorded below.

Use
\[
M\asymp n^2,\qquad
P=n^a,\qquad
Q=n^{1/2+\beta}.
\]

## 1. Every derived source block is a pair of true q^2 chords

For two stationary entries at the same actual \((z_A,z_B)\) and different
levels, the derived source block is
\[
R_B=(u_{B_1},v_{B_2};\,v_{B_1},u_{B_2}).
\]

The two original B-chords
\[
e_1=(u_{B_1},v_{B_1}),
\qquad
e_2=(u_{B_2},v_{B_2})
\]
are genuine nonzero physical \(q^2\)-contacts:
\[
q^2\mid u_{B_i}-v_{B_i}.
\tag{1}
\]

Write
\[
W_q
=
\#\{(u,v)\in A^2:
u\ne v,\ q^2\mid u-v\}
\tag{2}
\]
for the true ordered square-chord population at one band prime \(q\).

Ignoring the additional p-row matching can only enlarge the source family.
Thus the number of possible ordered derived source quartets at this \(q\)
is at most
\[
W_q^2.
\tag{3}
\]

## 2. The square-chord diagonal has a Q^{-1} saving

The common-depth-two source has the actual q-light root cap
\[
|A\cap[r]_q|
\le M^{o(1)}\frac nQ
\tag{4}
\]
on every retained ordinary q-row.

Every \(q^2\)-cell lies inside one q-row.  Therefore
\[
W_q
=
\sum_{c\bmod q^2}
m_c(m_c-1)
\le
M^{o(1)}\frac nQ
\sum_c m_c
\le
M^{o(1)}\frac{n^2}{Q}.
\tag{5}
\]

Also
\[
\sum_{q\asymp Q}W_q
\le M^{o(1)}n^2.
\tag{6}
\]
Indeed one fixed nonzero physical gap of size \(O(M)\) is divisible by
\(q^2\) for at most \(O(1)\) band primes; in the present band
\(q^2s^2>M\) for distinct \(q,s\), so eventually the multiplicity is at
most one apart from fixed boundary constants.

Hence
\[
\boxed{
\sum_{q\asymp Q}W_q^2
\le
M^{o(1)}\frac{n^4}{Q}.
}
\tag{7}
\]

This is the same true square-chord diagonal which appears in the existing
same-native-square ledger.

## 3. The fifth root has an additional p-row saving

For every genuine derived source quartet \(R_B\), the stationary colour
retains the own p-row
\[
i
\]
of both positive B-roots:
\[
u_{B_1},u_{B_2}\equiv i\pmod p.
\]

The target A-block has its selected positive anchor in the same p-row:
\[
u_{A_1}\equiv i\pmod p.
\tag{8}
\]

If the two B-chords are different, at least one of
\[
u_{B_1}-u_{B_2},
\qquad
v_{B_1}-v_{B_2}
\]
is a nonzero integer divisible by \(p\).  Thus the band prime \(p\) attaches
to the completed source quartet with only \(M^{o(1)}\) choices.

The retained p-lightness gives
\[
\boxed{
|A\cap[i]_p|
\le
M^{o(1)}\frac nP.
}
\tag{9}
\]
One can also obtain (9) by summing the retained \(pq\)-light cells over the
\(O(Q)\) q-rows.

Therefore, once a derived source quartet is fixed, the number of possible
fifth target roots in the correct own row is at most
\[
M^{o(1)}\frac nP.
\tag{10}
\]

## 4. Common-cell scalar exactification pays every seed

The target A-block has all four roots in one fixed regular \(q^2\)-cell.

By
\`five-root-common-cell-scalar-exactification.md\`,
the exact source scalar recovers the exact ordinary defect of the target
before the last three target roots are read, because
\[
q^4\gg M.
\]

For every complete source quartet and every allowed fifth target root,
there are only
\[
M^{o(1)}
\]
actual target completions.

Repeated target endpoints are already included in the separate literal
five-root payment
\`five-root-stationary-repeated-endpoints-paid.md\`.

The projection from stationary paired preimages to the derived eight roots
has only \(M^{o(1)}\) fibre by
\`five-root-stationary-projection-fibre.md\`.

Combining (7), (10), and the local completion bound:
\[
\boxed{
\#\{\text{stationary derived same-scalar source/target pairs}\}
\le
M^{o(1)}\frac{n^5}{P Q}.
}
\tag{11}
\]

No free prime-band factor is present.

## 5. Compare with the actual same-z stationary lower

Let
\[
\mathcal H
\gg
M^{-o(1)}
\frac{T}{nP Q^2}
\tag{12}
\]
be the common-depth-two stationary source.

The same-\((z_A,z_B)\), different-level refinement proves, on the
surviving colours,
\[
\#\{\text{paired stationary entries}\}
\gg
n^{\xi-o(1)}\mathcal H
\tag{13}
\]
for one fixed \(\xi>0\) coming from the colour excess.

Equations (11)--(13) give
\[
T
\ll
M^{o(1)}
n^{6-\xi}Q.
\tag{14}
\]

This is a correct stationary-branch upper, but it is not competitive with
the desired \(n^{5+o(1)}\) endpoint for small excess.

## 6. A stronger global Cauchy lower and the large-excess range

One can avoid spending only the local \(n^\xi\) amplification.

Across all stationary colours and actual z-pairs, the number of available
buckets is at most
\[
M^{o(1)}P^2Q^2n^2.
\tag{15}
\]
This is exactly the full colour-capacity estimate from the stationary
rectangle theorem, with the \(z\)-pair refinement replacing
\(m_{r,h_A}m_{r,h_B}\) by its actual pairs.

Thus Cauchy gives
\[
\#\{\text{same-z paired entries}\}
\gg
M^{-o(1)}
\frac{\mathcal H^2}{P^2Q^2n^2}.
\tag{16}
\]

The same-level diagonal is subpower per \((\mathcal C,\zeta,W)\) and is
lower order in the strict large-excess range below.

Compare (16) with (11):
\[
\frac{\mathcal H^2}{P^2Q^2n^2}
\ll
M^{o(1)}\frac{n^5}{PQ}.
\]
Using (12),
\[
\boxed{
T
\ll
M^{o(1)}
n^{9/2}P^{3/2}Q^{5/2}.
}
\tag{17}
\]

At
\[
P=n^a,\qquad Q=n^{1/2+\beta},
\]
this is
\[
\boxed{
T
\ll
n^{\,23/4+\frac32a+\frac52\beta+o(1)}.
}
\tag{18}
\]

Therefore a hypothetical
\[
T\ge n^{5+\delta}
\]
cannot remain on this stationary branch whenever
\[
\boxed{
2\delta> \frac32+3a+5\beta
}
\tag{19}
\]
with fixed margin.

This is not the intended arbitrary-small-\(\delta\) closure, but it is a
real unconditional parameter-range exit obtained from the new scalar
exactification.

## 7. Why the small-excess branch remains open

The source lower (12) has already paid
\[
nP Q^2
\]
to enter the stationary common-depth-two geometry.

The local five-root terminal removes the former target lift width, but it
does not refund that original source normalization.

Even after the true source-rectangle and fifth-root row savings in (11),
the small-excess lower can sit well below the global seed budget.

Thus the remaining obstruction is **not**:

- lack of raw modulus depth;
- repeated endpoints;
- stationary-anchor projection multiplicity; or
- another missing prime.

It is the earlier positive extraction cost which places only a
sub-fifth-scale amount of mass into this stationary carrier.

A further local decoder cannot repair that exponent.

## 8. Correct successor

Further work on this stationary route should therefore target one of:

1. a stronger positive extraction into the same stationary carrier, reducing
   the initial \(nP Q^2\) loss;
2. a weighted upper in the original common-depth-two normalization which
   exploits more than the unweighted five-root seed count;
3. an independent structural consequence of the stationary carrier
   (ordinary energy, repeated length, near-mean concentration, etc.) which
   feeds another global inverse.

Do **not** search for another same-slot prime merely to remove the old
\(M/(pq^2)\) lift width.  On the regular full A-column that width is already
gone.
