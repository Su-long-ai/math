# A01 — weighted rich-fan extraction from the genuine first-prime conditional mass

Status: **PROVED positive weighted transfer.**  This retains the genuine first-prime conditional normalization through the rich-fan extraction.  The remaining step is to transfer the same-\((p,t)\) *collision energy*, not merely the positive heavy mass.

Work on a fixed-ratio Fourier band.  Let \(\mathcal P\) be the usable first-prime set after the standard root-residue cleanup.  For every \(p\in\mathcal P\), let
\[
\lambda_{p,e}\ge0
\]
be the genuine positive atom of a retained heavy four-root output
\[
e=(U,V)
\]
of the one-prime conditional walk.  We keep only the heavy-deletion outputs from A02.

A02 proves for all but \(o(|\mathcal P|)\) primes
\[
d_p:=\sum_e\lambda_{p,e}\gg1
\tag{1}
\]
at fixed ratio, while
\[
|\mathcal P|=n^{2-o(1)}.
\tag{2}
\]
Every atom satisfies
\[
\lambda_{p,e}\le n^{-2}.
\tag{3}
\]

## 1. Aggregate the genuine prime weights without losing the atom scale

Define
\[
w_e=\sum_{p\in\mathcal P}\lambda_{p,e}.
\tag{4}
\]
Every retained edge has nonzero exact scalar level \(t(e)\), and any prime contributing to (4) divides \(t(e)\).  Since the first primes have polynomial size and
\[
|t(e)|\ll_P M^3,
\]
one nonzero level has only \(O_P(1)\) divisors in the fixed-ratio first-prime interval.  Hence
\[
\boxed{
w_e\le n^{-2+o(1)}.
}
\tag{5}
\]

On the other hand, summing (1) over the heavy-deletion primes gives
\[
\boxed{
\sum_e w_e
=
\sum_p d_p
=
n^{2-o(1)}.
}
\tag{6}
\]

Rescale
\[
a_e=n^2w_e.
\tag{7}
\]
Then
\[
\boxed{
0\le a_e\le n^{o(1)},\qquad
\sum_ea_e=n^{4-o(1)}.
}
\tag{8}
\]

Thus the genuine weighted heavy family is as dense as the unweighted marked graph even before replacing its weights by indicators.

## 2. Weighted triple-codegree identity

The outer and inner pair-vertex sets have size at most
\[
N=n^2.
\]
For an inner vertex \(V\), put
\[
d_a(V)=\sum_U a_{U,V}.
\]
For an ordered outer triple
\[
\mathbf U=(U_0,U_1,U_2),
\]
define its weighted triple codegree
\[
c_a(\mathbf U)
=
\sum_V
a_{U_0,V}a_{U_1,V}a_{U_2,V}.
\tag{9}
\]

Exactly,
\[
\sum_{\mathbf U}c_a(\mathbf U)
=
\sum_V d_a(V)^3.
\tag{10}
\]
By Hölder / power-mean,
\[
\sum_Vd_a(V)^3
\ge
\frac{\left(\sum_Vd_a(V)\right)^3}{N^2}.
\]
Using (8),
\[
\boxed{
\sum_{\mathbf U}c_a(\mathbf U)
\ge
n^{8-o(1)}.
}
\tag{11}
\]

Also, by \(a_e\le n^{o(1)}\),
\[
c_a(\mathbf U)
\le
N\,n^{o(1)}
=
n^{2+o(1)}.
\tag{12}
\]

A standard threshold argument now gives
\[
\boxed{
n^{6-o(1)}
}
\tag{13}
\]
ordered outer triples satisfying
\[
\boxed{
c_a(\mathbf U)=n^{2-o(1)}.
}
\tag{14}
\]

These are genuinely **weighted rich triple fans**.

## 3. Repeated outer pair vertices and shared outer roots are negligible

There are only \(O(N^2)=O(n^4)\) ordered outer triples with two equal pair vertices.  By (12), their total contribution to (11) is at most
\[
n^{6+o(1)}.
\]

Likewise, an ordered triple of outer pair vertices with a repeated underlying physical root has only \(O(n^5)\) choices in the six root slots, hence total weighted contribution at most
\[
n^{7+o(1)}.
\]

Both are negligible compared with (11).  Therefore the family in (13)--(14) may be taken with six distinct outer physical roots.

The positive cubic two-sum bound also makes triples with two equal exact outer pair scores negligible, exactly as in the unweighted rich-fan argument.  Thus almost every weighted rich fan may assume
\[
T(U_i)-T(U_j)\ne0
\qquad(i\ne j).
\tag{15}
\]

## 4. The prime labels survive inside the weighted triple product

For each edge write
\[
a_{U,V}
=
n^2\sum_p\lambda_{p,U,V}.
\]
Expanding (9),
\[
c_a(\mathbf U)
=
n^6
\sum_V
\sum_{p_0,p_1,p_2}
\lambda_{p_0,U_0V}
\lambda_{p_1,U_1V}
\lambda_{p_2,U_2V}.
\tag{16}
\]

Thus the weighted fan retains the **actual three first-prime labels**; they were not forgotten by the extraction.

Suppose \(p_i=p_j=p\).  Since both edges are genuinely \(p\)-marked,
\[
p\mid T(U_i)-T(U_j).
\tag{17}
\]
For a fan satisfying (15), only \(O_P(1)\) first-range primes can do this.

For one such \(p\), the number of inner pair vertices satisfying
\[
T(V)\equiv T(U_i)\pmod p
\]
is at most \(n^{1+o(1)}\).  Every scaled edge weight \(n^2\lambda_{p,e}\) is at most \(1\), and the third edge has total scaled prime multiplicity \(n^{o(1)}\).  Hence the total contribution to \(c_a(\mathbf U)\) from prime triples with any repeated color is
\[
\boxed{
n^{1+o(1)}.
}
\tag{18}
\]

This is negligible against the weighted rich-fan mass (14).

Therefore almost all of \(c_a(\mathbf U)\) comes from
\[
\boxed{
p_0,p_1,p_2\ \text{pairwise distinct}.
}
\tag{19}
\]

## 5. Weighted prime-triple support is almost maximal

For one fixed ordered triple of pairwise distinct first primes, the A01 rich-triple prime-code theorem gives only
\[
M^{o(1)}
\]
physical inner-pair lifts \(V\).

Each term in the scaled expansion (16) is at most \(1\).  Hence one fixed prime triple carries only
\[
M^{o(1)}
\]
weighted fan mass.

Since the distinct-prime part of (14) is \(n^{2-o(1)}\),
\[
\boxed{
\#\{
(p_0,p_1,p_2):
\text{positive weighted mass on the fan}
\}
=
n^{2-o(1)}.
}
\tag{20}
\]

So the near-injective prime-triple code survives with the **actual positive conditional weights**, not only after unweighted support extraction.

## 6. The same is true for the two-resultant code

On almost every outer triple, the exact map
\[
V\longmapsto
(D_{01}(V),D_{02}(V))
\]
has fibre at most \(6\).

Since a scaled edge-product term in (16) is at most \(1\), one exact resultant-difference pair carries only \(O(1)\) weighted mass up to the harmless bounded prime multiplicity.

Therefore the same weighted rich fan has
\[
\boxed{
n^{2-o(1)}
}
\tag{21}
\]
occupied exact two-resultant pairs in its positive weighted support.

Thus the fan simultaneously retains:

- weighted mass \(n^{2-o(1)}\);
- \(n^{2-o(1)}\) genuine pairwise-distinct prime triples;
- \(n^{2-o(1)}\) exact two-resultant pairs.

## 7. What this bridge does and does not prove

This theorem closes the **positive-mass** version of the global-to-fan transfer.

It does **not** yet transfer A02's stronger same-\((p,t)\) collision energy
\[
\sum_{p,t}m_{p,t}^2
\]
or its weighted analogue to one fan while preserving the complex Fourier coefficients.

That distinction matters: a dense positive weighted graph can have excellent rich fans even if the signed same-color energy is distributed adversarially.

The remaining bridge is now sharply isolated:

> start from the weighted same-\((p,t)\) cell energy forced by the dyadic-band inverse and extract a rich shared-root fan **before** taking absolute values of the common inner-pair coefficient.

Once that is done, the already-proved rich-fan prime-color large sieve supplies the missing full factor \(n\).
