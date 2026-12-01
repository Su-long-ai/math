# A01 — the fixed-ratio inverse forces supercritical weighted same-color energy

Status: **PROVED reduction / lower bound.**  This is the normalized target that the signed-dispersion workstream must contradict.

Use A02's per-prime heavy-deletion theorem on one dyadic Fourier band
\[
E_\lambda=\{\lambda n\le |F|<2\lambda n\}.
\]
Let
\[
\lambda_{p,e}\ge0
\]
be the genuine positive conditional atom of a retained heavy output \(e\) for first prime \(p\).  Group the heavy outputs by exact scalar level:
\[
W_p(t)
=
\sum_{\substack{e\\t(e)=t}}
\lambda_{p,e}.
\tag{1}
\]
Thus
\[
d_p=\sum_tW_p(t)
\]
is A02's heavy-deletion positive mass.

## 1. Weighted Cauchy over the actual \((p,t)\) cells

A02 proves that all but an \(o(1)\) fraction of the usable first primes satisfy
\[
d_p\gg\lambda^4.
\tag{2}
\]
The number of usable primes is
\[
N_{\mathcal P}
\gg
\frac{\lambda^4n^2}{D\log n},
\tag{3}
\]
where \(D=M^{o(1)}\) is the nonzero binary-score multiplicity.

Hence
\[
\sum_pd_p
\gg
\frac{\lambda^8n^2}{D\log n}.
\tag{4}
\]

Let
\[
V_p=\#\{t:W_p(t)>0\}
\]
on the retained heavy cells.  A02's heavy-level count gives, with
\[
L=\lambda^4n^{1+\delta/2},
\]
\[
\sum_pV_p
\ll
\frac{n^4}{L}
=
\lambda^{-4}n^{3-\delta/2}.
\tag{5}
\]

Cauchy over the occupied \((p,t)\) cells yields
\[
\sum_{p,t}W_p(t)^2
\ge
\frac{\left(\sum_pd_p\right)^2}{\sum_pV_p}.
\]
Substituting (4)--(5),
\[
\boxed{
\sum_{p,t}W_p(t)^2
\gg
\frac{
\lambda^{20}n^{1+\delta/2}
}{
D^2(\log n)^2
}.
}
\tag{6}
\]

At fixed ratio \(\lambda\asymp1\),
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ge
n^{1+\delta/2-o(1)}.
}
\tag{7}
\]

This is the positive weighted analogue of A02's unweighted
\[
\sum_{p,t}m_{p,t}^2
\ge
n^{5+\delta/2-o(1)}.
\]

## 2. Exact target upper bound

Therefore the fixed-ratio high branch is impossible if one proves
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ll
n^{1+o(1)}.
}
\tag{8}
\]

The exponent gap is exactly \(n^{\delta/2-o(1)}\).

This formulation retains the true first-prime row normalization and no longer carries the irrelevant \(n^4\) counting scale.

## 3. Relation to the active-row criterion

For a fixed prime and exact translation,
\[
W_p(t)
=
\frac1{n^2}
\sum_g\frac{C_g(t)}{N_g},
\]
and the binary-score multiplicity bound gives
\[
W_p(t)
\le
\frac{D\,R_p(t)}{n^2},
\tag{9}
\]
where
\[
R_p(t)=\#\{g:C_g(t)>0\}.
\]

Since
\[
\sum_tW_p(t)\le1,
\]
\[
\sum_tW_p(t)^2
\le
\max_tW_p(t)
\le
\frac{D}{n^2}\max_tR_p(t).
\tag{10}
\]

Thus the row theorem
\[
R_p(t)\ll n^{1+o(1)}
\]
would imply
\[
\sum_tW_p(t)^2\ll n^{-1+o(1)}
\tag{11}
\]
for every good first prime.

There are \(n^{2-o(1)}\) first primes, so summing (11) gives exactly (8).

Hence the previously isolated linear row-count theorem is not merely sufficient qualitatively: it is quantitatively **exactly at the normalized threshold**.

## 4. Relation to the rich-fan large sieve

The new rich-fan theorem proves that, after three shared outer rows are extracted, the genuine first-prime coloring gains one full factor \(n\) in squared norm:
\[
\sum_p
\left|
\sum_{V:p_i(V)=p}b_V
\right|^2
\le
n^{1+o(1)}
\sum_V|b_V|^2.
\tag{12}
\]

Equation (8) shows that this is also exactly the missing global power.

Thus there are now two equivalent-looking closure mechanisms at the correct scale:

1. **one-row projection:** prove \(R_p(t)\ll n^{1+o(1)}\);
2. **shared-root transfer:** transfer (6) to a rich fan before absolute values, then apply (12).

A08 shows the linear row scale is sharp, so neither route should seek a power saving beyond this threshold.

## 5. Remaining task

The live target is now clean:

> prove the normalized upper bound (8), either by the broad-\(h_-\) active-row geometry or by a weighted shared-root fan decomposition.

Any result that only gives \(n^{1+\rho}\) for fixed \(\rho>0\) is insufficient near the endpoint.  Conversely, no \(n^{1-\rho}\) strengthening is needed.
