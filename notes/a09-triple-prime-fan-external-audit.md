# A09 — rich triple-prime fan: direct eliminant height and external-tool audit

Status: **PROVED algebraic audit + three direct external routes rejected.**
The scalar eighth target remains OPEN.

This note starts from the latest A01 rich-fan theorem.

For almost every rich ordered outer triple
\[
\mathbf U=(U_0,U_1,U_2)
\]
there are \(n^{2-o(1)}\) common inner pair vertices \(V\) carrying
simultaneously

- three pairwise distinct genuine first primes
  \[
  p_i(V)=M^{1-o(1)};
  \]
- an ordered prime triple with subpower fibre;
- an exact pair of resultant differences
  \[
  (D_1,D_2)=(R(U_0,V)-R(U_1,V),\,R(U_0,V)-R(U_2,V))
  \]
  with absolute fibre at most \(6\);
- a nonzero bounded-degree integer polynomial value divisible by
  \(p_0p_1p_2=M^{3-o(1)}\).

The purpose here is to test the most natural external technologies against
this exact object, with exponents.

## 1. A direct low-degree eliminant

Write
\[
U_i=(u_i,v_i),\qquad
s_i=u_i+v_i,\qquad
r_i=u_iv_i,\qquad
Q_i=s_i^2-2r_i,
\]
and for
\[
V=(y,z)
\]
put
\[
S=y+z,\qquad R=yz.
\]

The crossed resultant of \(U_i\) against \(V\) is
\[
\mathcal R_i(V)
=
R^2-s_iRS+r_iS^2+Q_iR-s_ir_iS+r_i^2.
\]
Hence, for \(i=1,2\),
\[
D_i
=
A_i(S)R+B_i(S),
\tag{1}
\]
where
\[
A_i(S)=(Q_0-Q_i)-S(s_0-s_i),
\tag{2}
\]
and
\[
B_i(S)
=
(r_0-r_i)S^2-(s_0r_0-s_ir_i)S+(r_0^2-r_i^2).
\tag{3}
\]

Eliminating \(R\) from the two equations gives
\[
H(S)
=
A_2(S)(B_1(S)-D_1)
-
A_1(S)(B_2(S)-D_2).
\tag{4}
\]
Thus
\[
\deg_S H\le3,
\]
and the actual integer \(S=y+z\) is an exact root of \(H\).

Let the fixed cubic be
\[
P(X)=aX^3+bX^2+cX+d,
\]
and put
\[
C_0=P(u_0)+P(v_0).
\]
For an inner pair,
\[
T(V)=P(y)+P(z)
=
a(S^3-3RS)+b(S^2-2R)+cS+2d.
\]
Define
\[
F(S)=aS^3+bS^2+cS+2d.
\]
Using (1), the first-anchor score condition can be cleared without dividing
by \(A_1\):
\[
J_0(S)
=
A_1(S)(C_0-F(S))
+
(3aS+2b)(D_1-B_1(S)).
\tag{5}
\]
At the actual \(S\),
\[
J_0(S)
=
A_1(S)(C_0-T(V)).
\tag{6}
\]
Hence every first prime \(p_0\mid C_0-T(V)\) divides
\[
K_0(D_1,D_2)
=
\operatorname{Res}_S(H,J_0),
\tag{7}
\]
unless the resultant value itself is zero, which is exactly a bounded-degree
zero-tag branch of the type already isolated in A01/A04.

The same construction, after permuting anchors, gives \(K_1,K_2\).

### Degree

One has
\[
\deg_S H\le3,\qquad
\deg_S J_0\le4.
\]
Both are affine-linear in the \(D_i\).  The resultant is homogeneous of
degree \(4\) in the coefficients of \(H\) and degree \(3\) in the
coefficients of \(J_0\).  Thus the crude total degree
\[
\deg_{D_1,D_2}K_0\le7
\tag{8}
\]
already improves substantially on the generic degree-36 second-eliminant
budget.  No sharper degree is needed for the height audit below.

## 2. Exact Archimedean scale of the eliminant

On physical roots of height \(O(M)\),
\[
s_i,S=O(M),\qquad
r_i,Q_i,R=O(M^2),
\]
\[
C_i=O(M^3),\qquad
D_i=O(M^4).
\]

The coefficient of \(S^j\) in \(H\) has size
\[
O(M^{6-j}),\qquad 0\le j\le3,
\tag{9}
\]
while the coefficient of \(S^k\) in \(J_0\) has size
\[
O(M^{5-k}),\qquad 0\le k\le4.
\tag{10}
\]

The resultant is isobaric under scaling the elimination variable:
every monomial in the Sylvester determinant uses four coefficients from
\(H\), three from \(J_0\), and the sum of their \(S\)-indices is
\[
3\cdot4=12.
\]
Therefore every resultant monomial has physical size
\[
M^{4\cdot6+3\cdot5-12}
=
M^{27}.
\]
Consequently
\[
\boxed{|K_i(D_1,D_2)|\ll_P M^{27}.}
\tag{11}
\]

For the three-anchor product,
\[
\boxed{
|\mathcal G_{\mathbf U}(D_1,D_2)|
\ll_P M^{81}.
}
\tag{12}
\]

The first-prime information gives only
\[
p_i\asymp M,\qquad
p_0p_1p_2\asymp M^3.
\tag{13}
\]

Hence, even on a nonzero tag,
\[
|K_i|/p_i
\]
can naturally be as large as \(M^{26+o(1)}\), and
\[
|\mathcal G_{\mathbf U}|/(p_0p_1p_2)
\]
as large as \(M^{78+o(1)}\).

### Consequence

A large-divisor / short-quotient argument cannot attach at the current
scale.  The three first primes are large relative to one root coordinate,
but tiny relative to the natural eliminant value.

In particular, determinant-method technology whose first step is to replace
\[
q\mid G(D_1,D_2)
\]
by a short list of exact equations
\[
G(D_1,D_2)=kq
\]
has no useful short \(k\)-menu here.

This route is rejected unless a new factorization of \(K_i\) isolates a
physical factor of height \(M^{1+o(1)}\) or \(M^{3+o(1)}\).

## 3. Baker--Munsch--Shparlinski sparse-moduli large sieve

The external sparse-moduli theorem is genuinely relevant in shape:
the rich fan gives
\[
|\mathcal Q|\asymp n^2\asymp M
\]
almost-distinct moduli
\[
q(V)=p_0(V)p_1(V)p_2(V)\asymp M^3.
\]

A09 already extracted the dyadic arbitrary-set version of the
Baker--Munsch--Shparlinski local-density argument:
the Farey clustering factor is controlled by fourth roots of the symmetric
and shifted additive energies of \(\mathcal Q\).

However the live coefficient variable is also sparse.
The exact pair score \(T(V)\) ranges in an interval of length
\[
N_T\asymp M^3,
\]
but only
\[
M^{1+o(1)}
\]
physical score values occur in one rich fan.

Even at the **minimal possible** additive-energy scale
\[
E^+(\mathcal Q)\gtrsim |\mathcal Q|^2\asymp M^2,
\]
the BMS local-density factor is at least \(M^{1/2-o(1)}\).
With \(N_T\asymp M^3\), the resulting one-sided large-sieve cost is already
larger than the direct estimate for a coefficient vector supported on only
\(M^{1+o(1)}\) physical scores.

At worst energy \(E^+(\mathcal Q)\asymp M^3\), the loss is larger still.

### Consequence

BMS solves sparsity on the denominator side but not simultaneous sparsity on
the coefficient side.  It does not close one rich fan, even under an
optimistic near-Sidon hypothesis for the moduli.

The next sieve input would have to be genuinely two-sided
(double-large-sieve / spacing-energy on both sets), not another one-sided
sparse-moduli inequality.

## 4. Bombieri--Iwaniec double large sieve

The classical double large sieve does use spacing on both sets.  Normalize
the physical score coordinate by \(M^3\), and the rational frequency by its
natural unit scale.  The product of the two ambient ranges is still
\[
XY\asymp M^3.
\]

The score side is almost injective, so its nearest-neighbor bilinear mass can
save at most about one factor \(M\) over the full interval scale.
Even if the modulus/frequency side achieved near-Sidon Farey clustering, its
best generic energy saving is only another \(M^{1/2+o(1)}\).

Thus the double-large-sieve main factor still misses by about
\[
M^{3/2-o(1)}
\]
on one fan.

This is an exponent obstruction, not a missing logarithm.

## 5. Triply well-factorable distribution theorems

Lichtman and Pascadi obtain distribution beyond the square-root barrier with
triply well-factorable weights.

The hypothesis is on the **modulus coefficient**:
the weight assigned to \(q\) must admit controlled convolution
factorizations across prescribed three-way factorizations of the modulus.

The A01 statement supplies only the support factorization
\[
q=p_0p_1p_2.
\]
Its coefficient is generated by one shared physical inner pair \(V\).
Because
\[
V\mapsto(p_0,p_1,p_2)
\]
is almost injective, an arbitrary sparse physical weight on the \(V\)'s can
push forward to an arbitrary joint weight on the achieved prime triples.

Therefore support factorization does not imply triply well-factorable
coefficient factorization.

No such convolution identity for the true signed weight has been proved.
The well-factorable theorems cannot be invoked merely because every modulus
has three large prime factors.

## 6. Pascadi 2026 Kloosterman-fraction theorem

Pascadi's November 2026 theorem gives a genuine new power saving for
bilinear and trilinear forms of Kloosterman-fraction type, with arbitrary
coefficient sequences.  In the balanced bilinear case it reaches
\[
N^{11/12+o(1)}
\]
in operator scale.

But the raw three-prime CRT projector on the rich fan has phase
\[
e\!\left(
T(V)
\left(
\frac{r_0}{p_0}+
\frac{r_1}{p_1}+
\frac{r_2}{p_2}
\right)
\right).
\tag{14}
\]
There is no modular inverse in (14).

Trying to identify \(m=p_1p_2\), \(n=p_0\) with a Kloosterman fraction
\[
e(a\overline m/n)
\]
would introduce a factor \(\overline{p_1p_2}\pmod{p_0}\) which is not present
in the actual character.

Moreover the natural numerator \(T(V)r_i\) is at or beyond the critical
numerator range if one lets the Fourier residue \(r_i\) vary through a full
prime residue system.

Thus Pascadi's theorem is not a direct black box for the raw triple-prime
projector.

It remains relevant only after a genuine switching/elimination step that
produces an actual reciprocal variable.  A02's single-prime affine switching
formula is such a source of reciprocals, but the current rich-fan theorem has
not yet coupled that reciprocal phase across all three first primes.

## 7. Highest-value surviving external target

The current object has two features no rejected theorem simultaneously uses:

1. the same physical \(V\) creates all three prime factors;
2. the map
   \[
   V\mapsto(D_1,D_2)
   \]
   is absolute six-to-one.

Therefore the next useful external result must preserve the **joint
coefficient on the shared inner vertex**, rather than replace it by an
arbitrary modulus weight or a full interval coefficient sequence.

Two viable theorem shapes remain:

- a trilinear reciprocal estimate after deriving a real three-prime
  switching phase with modular inverses from A02/A04; or
- a signed incidence / trace-function theorem on the six-to-one
  two-resultant image, averaged simultaneously over the three distinct
  first primes.

Do not return to a short-quotient determinant method, one-sided sparse
moduli, generic double large sieve, or well-factorable distribution without
first proving the missing structural hypothesis.
