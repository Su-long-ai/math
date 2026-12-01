# A09 — endpoint-potential chirp orthogonality after Mellin expansion

Status: **PROVED exact finite-field identities.**  
The assigned-prime signed correlation remains OPEN.

This note continues the dual-hyperbola Mellin audit. The previous checkpoint
showed that the dual-hyperbola obstruction is exactly the multiplicative
Fourier transform of the centered label
\[
W_\square=-\Delta A\,\Delta B,
\]
and that the correct next operation is to Gauss-expand the multiplicative
character **before** applying Cauchy.

The resulting additive phase is not generic: on physical cubic chords it has
an exact orthogonality law.

## 1. Physical quadratic potential on one chord

Let
\[
P(u)=au^3+bu^2+cu+d,\qquad a\ne0,
\]
and use A03's quadratic potential
\[
\phi(u)=3au^2+2bu.
\]
Write an oriented physical chord as
\[
(y+j,y).
\]
For additive frequencies \(r,s\in\mathbf F_p\), define
\[
G_j^{r,s}(y)
=
r\phi(y+j)+s\phi(y).
\]

For two gaps \(j,k\),
\[
\begin{aligned}
G_j^{r,s}(y)-G_k^{r,s}(y)
&=r\bigl(\phi(y+j)-\phi(y+k)\bigr)\\
&=r(j-k)\bigl(6ay+3a(j+k)+2b\bigr).
\end{aligned}
\tag{1}
\]

Hence for every good prime \(p\nmid6a\),
\[
\boxed{
\sum_{y\in\mathbf F_p}
e_p\!\left(G_j^{r,s}(y)-G_k^{r,s}(y)\right)
=0
}
\tag{2}
\]
whenever
\[
r\ne0,\qquad j\ne k.
\]

Thus for fixed \(r\ne0\) the normalized vectors
\[
p^{-1/2}e_p(G_j^{r,s}(y))
\]
are exactly orthogonal as \(j\) varies.

This is the endpoint-potential analogue of A01's already-proved cofactor
chirp identity
\[
q_j(y)-q_k(y)
=(j-k)(3ay+a(j+k)+b).
\]
The Mellin-to-Gauss expansion therefore lands on the same finite-field
orthogonality mechanism rather than on an unrelated Kloosterman phase.

## 2. Restriction to the actual sparse root set

If the complete \(y\)-sum in (2) is restricted to the actual injective root
core \(A'_p\), exact orthogonality is lost. Nevertheless the complete-field
synthesis matrix still gives the sharp Bessel bound
\[
\sum_j
\left|
\sum_{y\in A'_p} c_y e_p(G_j^{r,s}(y))
\right|^2
\le p\sum_{y\in A'_p}|c_y|^2.
\tag{3}
\]

Equation (3) is useful only when the coefficients are common across the gap
rows. The actual chord weight
\[
u_{y+j}\overline{u_y}\,1_A(y+j)1_A(y)
\]
depends on both \(j\) and \(y\), so the unrestricted edge problem is again
outside the scalar Bessel form. This exactly matches A01's earlier
cofactor-chirp obstruction.

## 3. Reciprocal score-row normalization is an exact contraction

Let \(E_g\) be the physical score row of size \(N_g\), and let \(z_e\) be any
complex edge values. Rowwise Cauchy gives
\[
\frac1{N_g}
\left|\sum_{e\in E_g}z_e\right|^2
\le
\sum_{e\in E_g}|z_e|^2.
\]
Summing the disjoint score rows,
\[
\boxed{
\sum_g\frac1{N_g}
\left|\sum_{e\in E_g}z_e\right|^2
\le
\sum_e|z_e|^2.
}
\tag{4}
\]

Thus the reciprocal row weight \(1/N_g\) is not an analytic loss by itself;
it is a built-in \(L^2\) contraction. The obstruction appears only when two
row factors are coupled in the product
\[
N_g^{-1}L_gL_{-g}
\]
and one squares/sums across \(g\).

## 4. Exact surviving kernel after one expansion

Combining the Mellin identity with (1)--(4) shows what a useful theorem must
retain simultaneously:

1. a common physical score-row index \(g\);
2. the reciprocal normalization \(1/N_g\);
3. two endpoint-potential additive frequencies produced by Gauss expansion;
4. the \(g\ne h\) complete-field chirp orthogonality before absolute values.

Any argument that freezes \(g\) and discards the other rows loses the
many-colour gain. Any argument that first takes absolute values loses (2).
Any theorem that treats the two factors as independent scalar coefficient
vectors loses the common-row provenance.

So the smallest viable analytic statement is a **row-coupled Bessel/large
sieve**: after expanding the multiplicative character, off-row interactions
must be estimated while retaining the physical edge incidence and
\(1/N_g\).

## 5. Impact

This closes a conceptual gap in the previous checkpoint.

The dual-hyperbola Mellin transform does not merely suggest a possible
additive treatment; its physical phase is provably one of the exact
orthogonal chirp families already present in A01.

What remains is therefore no longer "find a suitable Kloosterman theorem".
It is:

> transfer complete-field gap orthogonality through the sparse physical edge
> graph and the reciprocal score-row coupling.

This is narrower than the generic arbitrary-set Kloosterman problem and is
the correct interface for any external theorem.

## 6. Next

Two attacks remain high value.

**Signed route.** Expand the exact \(L_g\) definitions, form the \(g,h\)
cross term, and identify whether (2) kills every \(g\ne h\) contribution
except a bounded algebraic degeneracy.

**Arithmetic route.** A same-colour collision has \(p\mid t\), while a
centered residue collision has \(p\mid(W-W')\). Test whether the simultaneous
large-prime divisibility
\[
p\mid\gcd(t,W-W')
\]
can be converted, through A02's natural-coordinate switching identities, to
an already-controlled polynomial/gcd fibre. This route would bypass
Kloosterman cancellation entirely if successful.
