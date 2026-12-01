# A09 — same-level inner translations are only linear-size inside a rich fan

Status: **PROVED translation bound; balanced Pascadi branch is thin.**

Continue the arbitrary-level switching note.

Fix a rich outer triple
\[
\mathbf U=(U_0,U_1,U_2)
\]
and its common-neighbor set
\[
\mathcal N(\mathbf U)
\]
of size \(n^{2-o(1)}\).

For an inner pair vertex \(V=(y,z)\), write
\[
T(V)=P(y)+P(z).
\]
Let
\[
r(C)
=
\#\{V\in A^2:T(V)=C\}.
\]

The positive-domain cubic two-sum theorem already used throughout the
repository gives
\[
\boxed{
\max_C r(C)\ll_{P,\eta}M^\eta.
}
\tag{1}
\]
Also
\[
\sum_C r(C)=n^2.
\tag{2}
\]

## 1. Every fixed nonzero pair-score translation has only linear-size mass

For any fixed nonzero integer \(\alpha\),
\[
N(\alpha)
=
\#\{(V_0,V_1)\in A^2\times A^2:
T(V_1)-T(V_0)=\alpha\}
\]
satisfies
\[
N(\alpha)
=
\sum_C r(C)r(C+\alpha).
\]
Using (1)--(2),
\[
\boxed{
N(\alpha)
\le
(\max_Cr(C))\sum_Cr(C)
\ll
M^\eta n^2.
}
\tag{3}
\]

The same bound holds after restricting both vertices to any common-neighbor
set, in particular to \(\mathcal N(\mathbf U)\).

Thus, for every fixed outer score difference
\[
\alpha=T(U_j)-T(U_i)\ne0,
\]
the number of inner ordered pairs satisfying
\[
T(V_1)-T(V_0)=\alpha
\]
is at most
\[
\boxed{M^\eta n^2.}
\tag{4}
\]

## 2. Density inside one rich fan

A rich fan has
\[
|\mathcal N(\mathbf U)|=n^{2-o(1)}.
\]
Therefore the total number of ordered inner pair-pairs is
\[
n^{4-o(1)}.
\]

But the same-level condition needed for A02's balanced switching identity
is precisely
\[
\beta=\alpha,
\]
where
\[
\beta=T(V_1)-T(V_0).
\]
By (4), this branch has only
\[
n^{2+o(1)}
\]
ordered inner pair-pairs.

Hence its relative density inside the full rich-fan pair-pair family is
\[
\boxed{n^{-2+o(1)}.}
\tag{5}
\]

This is not a logarithmic loss; it is a full two powers of \(n\).

## 3. Consequence for Pascadi's balanced Kloosterman interface

Only on \(\beta=\alpha\) does the general switching identity
\[
6\Delta_\square R
=
abK+2a\beta-2b\alpha+3cd
\]
collapse to
\[
6\Delta_\square R
=
abK+2\alpha(a-b)+3cd,
\]
and hence expose the balanced variable inverse
\[
(a-b)^{-1}\pmod p.
\]

Equation (5) shows that, inside the rich triple fan which now carries the
strongest cross-prime structure, this balanced same-level branch is at most
linear in the number of inner vertices rather than quadratic.

Therefore the A02 same-level reciprocal formula cannot carry the dominant
rich-fan mass.  Pascadi's balanced Kloosterman-fraction theorem is not a
closing input through this subfamily, even if one could perfectly separate
its numerator coefficients.

## 4. Surviving reciprocal shape

The unrestricted rectangle identity still permits
\[
\alpha
\equiv
\bigl(abK+2a\beta+3cd-6\Delta_\square R\bigr)
(2b)^{-1}
\pmod p.
\tag{6}
\]

Here:

- \(\alpha\) is fixed by the outer pair;
- \(b\) is the inner ordinary-sum increment and varies with
  \((V_0,V_1)\);
- the numerator is jointly coupled to the same two inner vertices.

Any external Kloosterman theorem must therefore tolerate a variable inverse
\(b^{-1}\) with a jointly generated numerator, or the numerator must first
be decomposed by a new low-energy/fibre theorem.

This is the correct rich-fan reciprocal target.

## 5. Next

Study the exact physical numerator
\[
N
=
abK+2a\beta+3cd-6\Delta_\square R
\]
as a function of the two inner pair vertices for fixed outer pair.

The first tasks are:

1. simplify \(N\) in symmetric inner coordinates;
2. determine the fibre/energy of the map
   \[
   (V_0,V_1)\mapsto(b,N);
   \]
3. test whether the resulting Kloosterman fractions
   \[
   N\overline b/p
   \]
   have a product-coefficient or low-energy decomposition compatible with
   Pascadi 2026.

Do not spend further effort on forcing the balanced same-level subfamily.
