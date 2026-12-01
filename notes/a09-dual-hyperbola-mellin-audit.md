# A09 — dual-hyperbola Mellin reduction and the row-coupled large-sieve barrier

Status: **PROVED exact reduction + external-theorem audit.**  
The scalar eighth moment remains OPEN.

This note starts from the current A01/A03 assigned-prime survivor.  For a good
first prime (pasymp n^{2-o(1)}), the retained three-code is
[
(C,A,B)in mathbf F_p^3,
]
and for two records the nondegenerate centered label is
[
W_square=-Delta A,Delta B,qquad
Delta C,Delta A,Delta B,W_squareinmathbf F_p^	imes.
]
A01 has also identified the only large Fourier Gram correlations as the dual
hyperbolas (rs=kappa).

The purpose here is to put that obstruction into an exact multiplicative
Fourier coordinate and then test the current external Kloosterman large-sieve
theorems against the actual row-normalized operator.

## 1. Exact Mellin diagonalization of the dual hyperbolas

Write
[
e_p(u)=e^{2pi i u/p}.
]
For a fixed additive frequency (gamma) in the (C)-coordinate, put
[
F_gamma(A,B)=sum_C f(C,A,B)e_p(-gamma C)
]
and
[
widehat F_gamma(r,s)
 =sum_{A,B}F_gamma(A,B)e_p(-rA-sB).
]
For (kappainmathbf F_p^	imes), define the dual-hyperbola mass
[
H_gamma(kappa)
 =sum_{substack{r,sinmathbf F_p^	imes\rs=kappa}}
   |widehat F_gamma(r,s)|^2.
]

Let (chi) be a nontrivial multiplicative character of
(mathbf F_p^	imes), extended by (chi(0)=0), and let
[
	au(chi)=sum_{uinmathbf F_p^	imes}chi(u)e_p(u).
]
Then
[
oxed{
sum_{kappa
e0}chi(kappa)H_gamma(kappa)
=
	au(chi)^2
sum_{substack{A,B,A',B'}}
F_gamma(A,B)overline{F_gamma(A',B')}
,overline{chi}ig((A-A')(B-B')ig).
}
	ag{1}
]

Indeed, expanding the square and using (rs=kappa) gives two independent
Gauss sums.  For (Delta A
e0),
[
sum_{r
e0}chi(r)e_p(-rDelta A)
 =chi(-1)overline{chi}(Delta A)	au(chi),
]
and the two factors of (chi(-1)) cancel.  If either difference is zero,
the corresponding character sum is zero.  Thus (1) is exact.

Since (W_square=-Delta ADelta B), (1) is equivalently
[
oxed{
sum_{kappa
e0}chi(kappa)H_gamma(kappa)
=
overline{chi}(-1)	au(chi)^2
sum_{W
e0}
u_gamma(W)overline{chi}(W),
}
	ag{2}
]
where (
u_gamma(W)) is the true complex weighted correlation on exact
centered label (W).

So the remaining dual-hyperbola problem is **exactly** multiplicative Fourier
concentration of the centered-(W) correlation.  No Kloosterman or Weil
loss has yet occurred.

## 2. Generic multiplicative-character (L^2) is exactly at the barrier

For a nontrivial (chi), define
[
(T_chi a)(x)=sum_ychi(x-y)a(y).
]
Additive Fourier diagonalization gives
[
|T_chi|_{ell^2(mathbf F_p)	oell^2(mathbf F_p)}=sqrt p.
	ag{3}
]
The zero additive frequency has eigenvalue (0), and every nonzero additive
frequency has a Gauss-sum eigenvalue of modulus (sqrt p).

Consequently the two-coordinate kernel in (1) has operator norm
[
oxed{
|T_{archi}otimes T_{archi}|=p,
}
	ag{4}
]
and therefore
[
left|
sum F_gamma(A,B)overline{F_gamma(A',B')}
overline{chi}ig((A-A')(B-B')ig)
ight|
le p|F_gamma|_2^2.
	ag{5}
]
This scale is sharp on the ambient space: tensor products of nonzero additive
characters are eigenvectors attaining (4).

Thus an external theorem which only knows that the physical code is an
arbitrary subset with an (L^2) coefficient vector cannot supply the missing
power.  The necessary saving must use the **row-normalized physical
provenance** that A01 retains.

## 3. Why fixed-row scalar Kloosterman bounds lose the problem

A01's exact score-row normalization is
[
N_g=|Scap(S+g)|,qquad |S|asymp n,
]
with
[
sum_g N_g=n^2.
	ag{6}
]
At the genuine first-prime scale (pasymp n^{2-o(1)}), the average row size
is only (n^{o(1)}) (indeed constant at exponent scale).

The three-code transform has the row-factorized form
[
widehat f(gamma,r,s)
=
rac1{n^2}sum_g
rac{L_g(gamma,r,s)L_{-g}(gamma,r,s)}{N_g}.
	ag{7}
]
Therefore:

* fixing (g) destroys the large-set/long-interval hypotheses used by
  scalar bilinear Kloosterman theorems;
* summing (g) first produces a vector-valued / row-coupled coefficient,
  because the same row index occurs in both factors and carries the
  reciprocal weight (1/N_g);
* replacing (1/N_g) by a worst-case scalar or taking absolute values
  discards exactly the signed normalization that A01 proved necessary.

This is the concrete reason that the current obstruction is not an ordinary
bilinear Kloosterman sum on two independent coefficient vectors.

## 4. Audit of the three closest current external theorems

### Pascadi 2026 level-averaged large sieve — not directly attachable

Alexandru Pascadi, *Sums of Kloosterman fractions and applications*,
arXiv:2611.34917, Theorem 4.1, genuinely averages over varying levels
(qasymp Q).  This is attractive because A03 proves that almost the whole
first-prime band is populated.

However the allowed level-dependent sequence is very specific:
[
alpha_n(q)approx Psi(n/N)e(t_qn/q),
]
and the level average is absorbed through the congruence
[
(x-ct_q)(y+ct_q)equiv1pmod{cq}.
]
The A01 sequence (7) is instead a reciprocal-row mixture of two physical
chord transforms.  There is no single (t_q) whose additive phase represents
(7), and fixed rows have average size only (O(1)).  Applying Theorem 4.1
after absolute values would lose the row normalization.  **Rejected as a
direct black box.**

### Xu--Zhang 2026 arbitrary-set Kloosterman bilinear forms — scalar mismatch

Sen Xu and Tianping Zhang, *Bounds on bilinear sums of generalized
Kloosterman sums over arbitrary sets*, J. Number Theory 281 (2026), do allow
both variables to range over arbitrary subsets of (mathbf F_p).  Their
object is nevertheless a scalar bilinear form
[
sum_{minmathcal M}sum_{ninmathcal N}
alpha_meta_n,K_p(mn)
]
with independent coefficient vectors.

After (7), the physical coefficients are coupled by the common score row and
(1/N_g).  Freezing the row makes the sets too small; aggregating rows no
longer has the scalar product coefficient shape.  **Rejected as a direct
black box; a Hilbert-valued extension would be relevant.**

### Blomer--Pascadi 2026 critical Kloosterman bilinear bound — support mismatch

Valentin Blomer and Alexandru Pascadi,
*Bilinear forms with Kloosterman sums via quadratic characters*,
arXiv:2607.24311, gives a power saving even at the critical
square-root-of-modulus length.  Its variables are supported on intervals
(or smooth dyadic ranges), while our individual score rows have average
size (O(1)) and the useful mass exists only after the row-coupled sum.
**Rejected as a direct black box.**

These rejections are structural, not merely failures of numerical exponents.

## 5. Smallest viable adaptation: Gauss-expand before Cauchy

Equation (2) suggests a more precise next move than searching for another
scalar Kloosterman theorem.  For (x
e0),
[
overline{chi}(x)
=
rac1{	au(chi)}
sum_{ho
e0}chi(ho)e_p(ho x).
	ag{8}
]
Applying (8) separately to (Delta A) and (Delta B) rewrites the Mellin
mode in (1) as a double average of **additive** chirp correlations.

This is exactly the stage at which A01's already-proved complete-field
cofactor-chirp orthogonality can potentially act before absolute values.
The next calculation should therefore substitute the exact definitions of
(L_g) into (8) and test whether the (g
e h) row interactions reduce to
the existing orthogonal cofactor phases.  If they do, one gets a genuine
row-coupled multiplicative-character large sieve.  If they do not, the
surviving phase is the exact missing kernel that a new external theorem must
control.

## 6. Exponent ledger and residual impact

Current repository input:

* (p=n^{2-o(1)}) on the first-prime band;
* (sum_gN_g=n^2), so row size is (O(1)) on average at exponent scale;
* A03's nondegenerate same-level fixed-(W_square) fibre is
  (M^eta n^3);
* the retained same-prime/same-level reservoir is
  (n^{5+delta/2-o(1)});
* the pooled exact centered support is at least
  (n^{2+delta/2-o(1)});
* A01's modular three-code has absolute fibre at most (36) and normalized
  (ell^2)-mass (n^{-2+o(1)}).

The residual has therefore been narrowed from an unspecified
"Kloosterman/large-sieve" problem to one explicit statement:

> obtain a power saving over the sharp ambient tensor-character bound (4)
> for the row-factorized operator (7), using the common physical score row
> and the exact A01 chirp orthogonality before absolute values.

Generic scalar arbitrary-set Kloosterman estimates do not address this
statement.

## 7. Next

1. Insert the exact (L_g) chord formula into the Gauss expansion (8).
2. Separate diagonal (g=h) from (g
e h).
3. On (g
e h), test A01's identity
   [
   q_j(y)-q_k(y)=(j-k)(3ay+a(j+k)+b)
   ]
   against the resulting additive phases.
4. If exact orthogonality survives the row normalization, turn it into a
   many-prime (L^2) inequality and compare with the
   (n^{5+delta/2-o(1)}) colored lower.
5. Otherwise record the surviving four-row phase and search only for an
   external theorem matching that kernel.

No claim of the final scalar eighth bound is made here.
