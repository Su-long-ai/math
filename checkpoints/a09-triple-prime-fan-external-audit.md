# A09 checkpoint — triple-prime fan external audit

Latest A01 input:

- one generic rich outer triple has \(n^{2-o(1)}\) common inner pairs;
- \(V\mapsto(p_0,p_1,p_2)\) has subpower fibre;
- \(V\mapsto(D_{01},D_{02})\) has absolute fibre at most \(6\);
- \(p_0p_1p_2\mid\mathcal G_{\mathbf U}(D_{01},D_{02})\ne0\).

A direct lower-degree eliminant can be written explicitly.
With \(S=y+z,R=yz\),
\[
D_i=A_i(S)R+B_i(S),
\]
so
\[
H(S)=A_2(B_1-D_1)-A_1(B_2-D_2)
\]
has degree at most \(3\).  Clearing the first-anchor score equation gives a
degree-at-most-\(4\) polynomial \(J_0(S)\), and
\[
K_0(D_1,D_2)=\operatorname{Res}_S(H,J_0)
\]
is divisible by the actual first prime \(p_0\) on every nonzero tag.

Physical coefficient scaling gives
\[
H_j=O(M^{6-j}),\qquad J_k=O(M^{5-k}),
\]
and isobaricity of the resultant gives
\[
|K_i|\ll M^{27},\qquad
|\mathcal G_{\mathbf U}|\ll M^{81}.
\]
Thus the divisor \(p_0p_1p_2\asymp M^3\) does **not** force a short quotient.
Large-divisor determinant methods are rejected at this scale.

External audit:

- Baker--Munsch--Shparlinski sparse-moduli large sieve: denominator side
  fits, but the coefficient support is itself only \(M\) points inside a
  score interval of length \(M^3\); the one-sided large-sieve cost is worse
  than direct estimation even at near-Sidon modulus energy.
- Bombieri--Iwaniec double large sieve: after both spacing gains, the
  critical \(XY\asymp M^3\) factor still leaves about \(M^{3/2-o(1)}\).
- triply well-factorable distribution theorems: require factorability of
  the **modulus weight**, not merely support \(q=p_0p_1p_2\); shared-\(V\)
  weights need not factor.
- Pascadi 2026 Kloosterman fractions: genuine saving for arbitrary
  coefficients, but the raw triple-prime CRT phase has no modular inverse,
  so it is not of Kloosterman-fraction form.

**Next:** derive a genuine reciprocal phase that preserves all three
first-prime labels, or find a signed/trace-function incidence theorem acting
directly on the absolute-six-to-one \((D_{01},D_{02})\) image.
