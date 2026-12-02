# A09 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/10

Branch: research/a09-external-tools

Workstream: External theorem extraction / residual matching

## CLAIM

### PROVED 1 — arbitrary dyadic energy large sieve

Baker--Munsch--Shparlinski's sparse-moduli mechanism admits the form
\[
\sum_{m\in\mathcal M}\sum_{a\bmod m}^{*}
\left|\sum_{n\in I}c_ne(an/m)\right|^2
\ll
N\left(E^+(\mathcal M)^{1/4}
 +(1+R^2/N)^{1/4}E_*^+(\mathcal M)^{1/4}\right)
\sum|c_n|^2
\]
for every finite distinct \(\mathcal M\subset[R,2R]\), \(N\ge R\), with
no ordered growth law required after dyadic localization.

Its direct attachment to the older first-prime signed mean is
**CONDITIONAL** because that Fourier denominator is the independent prime,
not the achieved resultant.

### PROVED 2 — finite-field expansion of A04's actual resultant rectangles

Use A04's exact identity
\[
\Delta_\square R
=
(A(U_0)-A(U_1))\cdot(B(V_0)-B(V_1)),
\]
where
\[
A(U)=(p_0,-p_0s,s^2,-s),\qquad
B(V)=(r^2-2v,r,v,rv).
\]

The Hart--Iosevich--Koh--Rudnev weighted finite-field dot-product estimate,
combined with injectivity of both difference parametrizations away from
\(s_0=s_1\) and \(r_0=r_1\), gives for every fixed nonzero exact integer
\(\lambda\)
\[
\boxed{
\#\{\Delta_\square R=\lambda,\ s_0\ne s_1,\ r_0\ne r_1\}
\ll n^{32/5+o(1)}.
}
\]

Since A04 has \(n^{8-o(1)}\) genuine eight-root-distinct rectangles and the
exact pair-sum-degenerate branches cost only \(O(n^7)\), one obtains:

\[
\boxed{
\text{either }n^{8-o(1)}\text{ rectangles satisfy }\Delta_\square R=0,
\text{ or at least }n^{8/5-o(1)}
\text{ distinct nonzero mixed resultants occur.}
}
\]

This is a direct reduction of the current root-level residual.


### PROVED 3 — Elekes–Rónyai removes the zero branch

For a fixed ordered outer pair-pair \(U_0,U_1\), define
\[
F_{U_0,U_1}(y,z)
=
R(U_0,(y,z))-R(U_1,(y,z)).
\]
If the outer pair sums satisfy \(s_0\ne s_1\), then \(F\) has total degree
three, degree two in each variable, and cubic part
\[
-(s_0-s_1)yz(y+z).
\]
A degree comparison shows that it is never of either Elekes--Rónyai
special form.  Raz--Sharir--Solymosi's equal-value incidence bound gives
\[
E_F(A,A)\ll n^{8/3}.
\]
Summing all unequal-sum outer pair-pairs gives \(n^{20/3}\).  Equal outer
sums contribute at most
\[
E_+(A)n^4\le n^7.
\]
Hence the entire zero mixed-resultant rectangle branch is
\[
\boxed{O(n^7)}.
\]

Checkpoint 2's dichotomy therefore collapses to a forced expansion:
A04's \(n^{8-o(1)}\) genuine rectangle reservoir necessarily attains
\[
\boxed{n^{8/5-o(1)}}
\]
distinct nonzero exact mixed-resultant values.


### PROVED 4 — Solymosi–Zahl proximity theorem gives colored two-path expansion

In A04's actual marked root-pair graph there are \(n^{4-o(1)}\) ordered
outer pair-pairs \(U_0,U_1\) with unequal pair sums and
\[
|N(U_0)\cap N(U_1)|=n^{2-o(1)}.
\]
For each such pair, Solymosi--Zahl's asymmetric Elekes--Szabó estimate,
applied to
\[
H(y,z,w)=F_{U_0,U_1}(y,z)-w,
\]
forces
\[
\boxed{
|F_{U_0,U_1}(N(U_0)\cap N(U_1))|
\ge n^{3/2-o(1)}.
}
\]
Along each common-neighbor family the two actual marked edges have fixed
\[
(\Delta t,\Delta h,\Delta q),
\]
so this is a **colored** resultant-difference expansion, not merely an
uncolored rectangle statement.

### PROVED 5 — shifted A03 fibre; its only resonance is negligible

For a fixed label shift
\[
(t',h',q')=(t+\tau,h+\alpha,q+\beta)
\]
and fixed \(D=R'-R\), put
\[
\xi=3a\beta+2b\alpha.
\]
A03's normal form gives
\[
36a^2D
=
2\xi X+\xi^2+
C_{t+\tau}(h+\alpha)-C_t(h).
\]
For fixed base \((t,h)\) and \(\xi\ne0\), this determines both compressed
cells, hence the actual record-pair fibre is \(M^{o(1)}\).

On an actual common-neighbor two-path,
\[
\xi=\Xi(U_0)-\Xi(U_1),\qquad
\Xi(x,w)=Q(x)+Q(w),\quad Q(u)=3au^2+2bu.
\]
The resonance \(\xi=0\) is an equality of two sums of two integer squares
after completing the square.  Hence only
\[
M^{o(1)}n^2
\]
ordered outer pair-pairs are resonant.  Almost all \(n^{4-o(1)}\) popular
colored pairs are therefore nonresonant.


### PROVED 6 — Jing–Wu surface energy upgrades colored shift support to \(n^{3-o(1)}\)

For an outer pair \(U=(x,w)\), the moment point
\[
\Phi(U)=
\bigl(s=x+w,\ u=x^2+w^2,\ T=P(x)+P(w)\bigr)
\]
lies on the irreducible cubic surface
\[
2T+a s^3-3asu-2bu-2cs-4d=0.
\]
Every affine line on this surface has constant \(s\): substituting a line
with \(s=s_0+\lambda t\) leaves cubic coefficient \(a\lambda^3\), so
\(\lambda=0\).

Hence the active physical moment set meets every surface line in at most
\(n\) points.  Jing--Wu's 2026 theorem
\[
E(X)\ll_\varepsilon\Lambda_F(X)|X|^{2+\varepsilon}
\]
therefore gives
\[
E_+(X)\ll n^{5+o(1)}
\]
for the \(n^{2-o(1)}\) active outer moment points.  Consequently
\[
|X-X|\ge n^{3-o(1)}.
\]

After trimming shifts with multiplicity \(>n^{1+\rho}\), only
\(n^{4-\rho+o(1)}\) moment-pair mass is lost.  Thus the
\(n^{4-o(1)}\) popular marked outer pair-pairs from checkpoint 4 still
occupy
\[
\boxed{n^{3-o(1)}}
\]
distinct nonresonant \((\Delta t,\Delta h,\Delta q)\) shifts.


### PROVED 7 — physical ruling arithmetic removes the Jing–Wu line loss

A09 re-runs the Jing--Wu partition proof on the actual pair-moment surface
and replaces its general affine-line wall estimate by the physical
fixed-sum arithmetic.

For every finite physical moment subset
\[
X\subseteq
\{(x+w,x^2+w^2,P(x)+P(w)):x,w\in A\},
\]
\[
\boxed{
E_+(X)\ll_{P,\varepsilon,\eta}M^\eta|X|^{2+\varepsilon}.
}
\]

The key points are:

- the moment surface has trivial translation stabilizer;
- every surface line is a fixed-sum ruling;
- on such a ruling,
  \[
  2u=(2x-s)^2+s^2,
  \]
  so hereditary line energy is \(M^\eta|L|^2\) by the
  sum-of-two-squares divisor bound;
- nonlinear partition-wall curves have bounded nonzero difference fibres
  by Bézout.

For the active outer moment set this gives
\[
E_+(X)\le n^{4+o(1)},\qquad
|X-X|\ge n^{4-o(1)}.
\]
After trimming high shift multiplicities, checkpoint 4's popular outer
pair-pairs occupy
\[
\boxed{n^{4-o(1)}}
\]
distinct nonresonant \((\Delta t,\Delta h,\Delta q)\) shifts.

Together with the \(n^{3/2-o(1)}\) raw resultant-difference support per
popular pair, this gives at least
\[
n^{11/2-o(1)}
\]
distinct \((\Delta t,\Delta h,\Delta q,\Delta R)\) tuples.

### PROVED 8 — A03 centered joint code is \(n^{6-o(1)}\)

A03 checkpoint 5 proves that every popular nonresonant outer fan has
\[
n^{2-o(1)}
\]
centered \(W_\square\)-values and fixed-\(W_\square\) fan fibre
\(n^{2+o(1)}\).

Checkpoint 7 makes the outer shift multiplicity \(n^{o(1)}\).  Hence on the
retained popular rectangle family:
\[
\boxed{
\#\{(\Delta t,\Delta h,\Delta q,W_\square)\}
\ge n^{6-o(1)},
}
\]
\[
\boxed{
N(\Delta t,\Delta h,\Delta q,W_\square)
\le n^{2+o(1)},
}
\]
and
\[
\boxed{
\sum N^2\le n^{10+o(1)}.
}
\]

This improves A03's previous \(n^{5-o(1)}\) support /
\(n^{11+o(1)}\) energy by one full power of \(n\).


### PROVED 9 — Hu threefold energy gives \(n^{6-o(1)}\) raw compressed-cell differences

The full compressed-cell set
\[
(t,h,q,R)
\]
lies on the irreducible threefold
\[
4ht+12aR-3aq^2-4bhq-ah^4-4ch^2=0.
\]

A09 adapted Hu's 2026 two-crossing variety-energy recurrence to this
specific physical threefold.

Top-level geometry:
- \(\dim(V-V)=4\), hence \(\sigma(V)=2\) and intrinsic exponent \(7/3\);
- the translation stabilizer is trivial;
- there are no exceptional top-level translations;
- \(V\) contains no affine plane;
- every affine line fixes \((h,q)\).

For a genuine marked record, fixing \(h,q\) and one endpoint \(z\) gives
the exact factorization
\[
(x-h-z)(w-h-z)
=
\frac{2hz+h^2-q}{2}.
\]
Divisor counting, including the single possible zero-right-side exception,
shows that every affine compressed-cell line contains at most
\[
L=M^{o(1)}n
\]
occupied genuine cells.

Hu's cell recurrence plus Jing--Wu on the two-dimensional partition wall
then gives
\[
E_+(C)
\ll
L^{2/3}|C|^{7/3+\varepsilon}.
\]
The marked heavy family has
\[
|C|=n^{4-o(1)},
\]
so at \(M=n^{2+o(1)}\)
\[
\boxed{E_+(C)\le n^{10+o(1)}},
\qquad
\boxed{|C-C|\ge n^{6-o(1)}}.
\]

Thus the original raw exact code
\[
(\Delta t,\Delta h,\Delta q,\Delta R)
\]
already has \(n^{6-o(1)}\) support, matching checkpoint 8's centered-code
scale.

## IMPACT

Checkpoint 2 turns the nondegenerate A04 bilinear branch from a qualitative
kernel identity into a quantitative expansion theorem.  A high branch can no
longer concentrate its nonzero mixed resultant difference on a short menu.

The only concentration branch left by this external theorem is the explicit
algebraic orthogonality locus
\[
(A(U_0)-A(U_1))\cdot(B(V_0)-B(V_1))=0.
\]

This interfaces directly with A02/A04 classification, while the nonzero
branch can be combined with A03's additive resultant normal form and, if a
phase/modulus bridge is later found, checkpoint 1's dyadic energy large sieve.

## PROOF / MECHANISM

For an auxiliary prime \(\ell\), the outer difference map is injective when
\(s_0-s_1\not\equiv0\pmod\ell\), and the inner difference map is injective
when \(r_0-r_1\not\equiv0\pmod\ell\).

If
\[
S_2(\ell)=\sum_{a\bmod\ell}
\#\{x\in A:x\equiv a\pmod\ell\}^2,
\]
the weighted difference functions satisfy
\[
\|f\|_1,\|g\|_1\le n^4,\qquad
\|f\|_2,\|g\|_2\ll S_2(\ell)^2.
\]

Choose a good prime
\[
\ell\asymp n^{8/5}.
\]
Band averaging, using \(\ell^2\gg M\asymp n^2\), yields
\[
S_2(\ell)=n^{1+o(1)}
\]
and at most \(n^{12/5+o(1)}\) modularly degenerate outer/inner pair-pairs.
For fixed \(\lambda\ne0\), also take \(\ell\nmid\lambda\).

The four-dimensional dot-product estimate gives
\[
n^8/\ell+\ell^{3/2}n^{4+o(1)}
=
n^{32/5+o(1)}.
\]
The modularly degenerate parts have the same exponent.

Full derivations:
- notes/a09-dyadic-energy-large-sieve-audit.md
- checkpoints/a09-external-theorem-extraction-1.md
- notes/a09-finite-field-dot-product-resultant-expansion.md
- checkpoints/a09-external-theorem-extraction-2.md

## EXPONENT LEDGER

Checkpoint 2:
- auxiliary prime: \(\ell=n^{8/5+o(1)}\);
- incidence main term: \(n^8/\ell=n^{32/5+o(1)}\);
- incidence error: \(\ell^{3/2}n^4=n^{32/5+o(1)}\);
- modularly degenerate term: \((n^4/\ell)n^4=n^{32/5+o(1)}\);
- exact fixed nonzero fibre: \(n^{32/5+o(1)}\);
- A04 reservoir: \(n^{8-o(1)}\);
- forced nonzero value support: \(n^{8/5-o(1)}\);
- exact sum-degenerate branch: \(O(n^7)\).

Earlier Reiher--Schoen audit:
- structured subset size \(\ge n^{2-11\delta}/P\);
- rank-two double-shift lower \(n^{4-o(1)}/P^3\);
- current arithmetic upper \(n^{4+o(1)}/P^2\);
- unresolved deficit: one factor \(P\).

## OBSTRUCTIONS / FAILED CANDIDATES

1. **BMS direct-resultant application at the older signed-prime step:**
   denominator mismatch \(p\neq R\).
2. **Reiher--Schoen is already fully absorbed:** the repository already uses
   the optimal \(K^{-1/2}\), \(K^4\) theorem; it does not repair the
   downstream factor \(P\).
3. **Kerr--Mohammadi--Shparlinski polynomial-image energy:** consecutive
   interval input does not cover arbitrary sparse actual root rows.
4. **Finite-field dot product at zero:** the theorem used in checkpoint 2
   has a genuine zero-level orthogonality obstruction.  No bound for
   \(\Delta A\cdot\Delta B=0\) is claimed.

## DURABLE FILES

- notes/a09-dyadic-energy-large-sieve-audit.md
- checkpoints/a09-external-theorem-extraction-1.md
- notes/a09-finite-field-dot-product-resultant-expansion.md
- checkpoints/a09-external-theorem-extraction-2.md
- AGENT_LOG.md

Checkpoint-2 commits:
- a1676c9244a8547844ec758c16ebc0f8e29a394b
- 28a9cafa205d55b1c42e2afa529e9c74e7e89146

## NEXT

Both the raw and centered exact four-coordinate codes now have
\(n^{6-o(1)}\) support and \(n^{10+o(1)}\)-scale energy.

The only high-value external target left is **assigned-prime modular
correlation**.

Latest A02 input closes the colored mass-transfer side:
same-prime, same-level cross-switch mass is
\(n^{5+\delta/2-o(1)}\) at fixed ratio, and already forces
\(n^{1+\delta/2-o(1)}\) exact centered \(W_\square\)-values.
Its surviving obstruction is exactly that many exact \(W_\square\)'s may
collapse modulo their own prime colors.

A01's first-prime walk is row-normalized by the common exact-score residue.
Before invoking any Kloosterman theorem, rewrite that row normalization as a
finite Fourier/operator identity and determine whether a genuine
modulus-coupled large sieve exists for the resulting operator.

Reject scalar/bilinear Kloosterman theorems unless the actual first-prime
operator is first converted to their kernel without losing the row
normalization.


### PROVED 10 — dual-hyperbola Mellin reduction isolates the true external target

For one good first prime, let (H_gamma(kappa)) be the three-code Fourier
mass on (rs=kappa).  For every nontrivial multiplicative character
(chi),
[
sum_{kappa
e0}chi(kappa)H_gamma(kappa)
=
	au(chi)^2
sum F_gamma(A,B)overline{F_gamma(A',B')}
overline{chi}((A-A')(B-B')).
]
Since (W_square=-Delta ADelta B), this is exactly the multiplicative
Fourier transform of the true centered-(W_square) correlation.

The ambient one-coordinate character-convolution operator has norm
(sqrt p), so the two-coordinate tensor has sharp norm (p).  Therefore
arbitrary-set (L^2) information alone cannot beat the dual-hyperbola
barrier.

A01 supplies the extra structure:
[
widehat f(gamma,r,s)
=
n^{-2}sum_gN_g^{-1}L_g(gamma,r,s)L_{-g}(gamma,r,s),
qquad sum_gN_g=n^2.
]
At (p=n^{2-o(1)}), fixed rows have only constant average size at exponent
scale.  This gives a precise structural rejection of the current scalar
Kloosterman black boxes:

- Pascadi 2026 level averaging permits a specific scalar phase
  (e(t_qn/q)), not the reciprocal row mixture;
- Xu--Zhang 2026 permits arbitrary sets but two independent scalar
  coefficient vectors, not the common-row vector coupling;
- Blomer--Pascadi 2026 reaches the critical square-root range on
  interval/dyadic supports, not these sparse rows.

The smallest viable adaptation is now exact: Gauss-expand
(overlinechi(Delta A)overlinechi(Delta B)) **before Cauchy** and test
whether A01's complete cofactor-chirp orthogonality kills the (g
e h)
row interactions.

Durable files:
- notes/a09-dual-hyperbola-mellin-audit.md
- checkpoints/a09-dual-hyperbola-mellin-interface.md

## NEXT — updated

Substitute the exact chord formula for (L_g) into the multiplicative
Gauss expansion.  Separate (g=h) and (g
e h), and keep the reciprocal
row weights (1/N_g) throughout.  If the off-row phase is the existing
A01 cofactor chirp, derive the many-prime signed (L^2) saving.  If not,
record the surviving four-row phase and search only for an external theorem
matching that kernel.  Do not return to generic scalar Kloosterman,
sum-product, raw resultant energy, or positive conditioning.


### PROVED 11 — Mellin expansion lands on an exact physical chirp

Using the A03 endpoint potential
\[
\phi(u)=3au^2+2bu
\]
and a physical chord \((y+j,y)\), define
\[
G_j^{r,s}(y)=r\phi(y+j)+s\phi(y).
\]
Then
\[
G_j^{r,s}(y)-G_k^{r,s}(y)
=
r(j-k)(6ay+3a(j+k)+2b).
\]
Hence for every good prime \(p\nmid6a\), \(r\ne0\), and \(j\ne k\),
\[
\sum_{y\in\mathbf F_p}
e_p(G_j^{r,s}(y)-G_k^{r,s}(y))=0.
\]

Thus the dual-hyperbola Mellin-to-Gauss expansion reaches exactly the same
complete-field orthogonal-chirp mechanism already present in A01.

The reciprocal score-row normalization is also an exact contraction:
\[
\sum_gN_g^{-1}\left|\sum_{e\in E_g}z_e\right|^2
\le\sum_e|z_e|^2.
\]
So \(1/N_g\) is not itself a loss.  The only surviving analytic obstruction
is the coupling of two physical row factors
\[
N_g^{-1}L_gL_{-g}
\]
whose coefficients depend jointly on gap and endpoint.

Durable files:
- notes/a09-endpoint-potential-chirp-orthogonality.md
- checkpoints/a09-endpoint-potential-chirp.md

The attempted arithmetic bypass
\[
p\mid t,\qquad p\mid(W-W')
\]
does not currently create a new large-gcd divisor theorem: the first
condition primarily fixes the score row, while A02's natural-coordinate
identity does not combine the two divisibilities into one nonzero
polynomial factor.  Treat direct \(\gcd(t,W-W')\) counting as low priority.

## NEXT — updated after checkpoint 11

The signed row-coupled route remains live.  In parallel, reinterpret
\[
W_\square=-(A-A')(B-B')
\]
as a split quadratic distance on the actual planar \((A,B)\)-code and test
finite-field quadratic-distance energy theorems **without discarding the
record graph**.  A useful theorem must improve the modular \(W\)-collision
energy for one genuine \((p,t)\) layer; generic Cartesian-product
sum-product estimates are not enough.


### PROVED 12 — support-sensitive multiple-character theorem gains \(n^{-1/2}\)

A09 adapted the \(\nu=1\) proof of Shkredov--Shparlinski's multiple
character theorem rather than using only its cardinality corollary.

For a nonprincipal character and a coupled composite label \(\lambda\),
\[
|S|
\le
p^{1/2}\|\alpha\|_2
\left(\sum_\lambda K(\lambda)^2\right)^{1/2}.
\]
The physical quadratic potential satisfies
\[
\phi(x_1)-\phi(x_0)
=
(x_1-x_0)(3a(x_1+x_0)+2b),
\]
and after singling out \(w_1\),
\[
\Delta A
=
\phi(w_1)+\lambda,\qquad
\lambda=-\phi(w_0)+\phi(x_1)-\phi(x_0).
\]

The divisor-Sidon energy of \(\phi(A)\) gives
\[
\sum_\lambda r_3(\lambda)^2\ll M^\eta n^4.
\]
Therefore, even for an **arbitrary joint three-root weight**
\(|\beta_{w_0,x_1,x_0}|\le1\),
\[
\boxed{
\left|\sum
\alpha_{w_1}\beta_{w_0,x_1,x_0}\chi(\Delta A)
\right|
\ll
M^\eta p^{1/2}n^{5/2}
\ll
M^\eta n^{7/2+o(1)}.
}
\]
This is a full \(n^{-1/2}\) saving against the four-root trivial scale.

Consequently every low \(1|3\) projective-slice component of the current
character tensor is power-small.  More importantly, the same \(\nu=1\)
argument has an exact Hilbert-valued form:
\[
\left|\sum_{s,\lambda}
\langle A_s,B_\lambda\rangle_H\chi(s+\lambda)\right|
\le
\sqrt p\,
\|A\|_{\ell^2(H)}\|B\|_{\ell^2(H)}.
\]
This is the correct external interface for storing the first-prime score row
as an orthogonal Hilbert coordinate instead of paying an \(\ell^1\) slice
rank.

Durable files:
- notes/a09-weighted-multiple-character-row-cut.md
- checkpoints/a09-weighted-multiple-character-row-cut.md

## NEXT — updated after checkpoint 12

Build the Hilbert vectors directly from A01's exact partial-permutation
decomposition
\[
\Lambda_{g,t}=(n^2N_g)^{-1}P_{g,t}.
\]
Use the row coordinate \(e_g\) with \(N_g^{-1/2}\) normalization and test
whether the grouped three-root vector energy is bounded by the already
proved potential energy plus the reciprocal-row contraction.  If this
works, the coherent many-\(\tau\) character alignment receives a fixed
power saving.  If it fails, record the exact row cross-energy term rather
than retreating to scalar Kloosterman or positive incidence estimates.


### CORRECTION TO PROVED 12 — integer energy is not modular energy

The first version of PROVED 12 overstated the consequence of the
Shkredov--Shparlinski \(\nu=1\) reduction.

The repository's divisor-Sidon theorem controls the exact integer energy of
\[
\phi(A),\qquad \phi(u)=3au^2+2bu,
\]
but the multiplicative-character theorem groups labels in
\(\mathbf F_p\). Since \(\phi(A)\) has height \(O(M^2)\) while the genuine
first prime has size \(p=M^{1-o(1)}\), nonzero \(p\)-carries can create
additional modular collisions.

The corrected unconditional reduction is
\[
|S|
\ll
p^{1/2}n^{3/2+o(1)}
E^+_{\mathbf F_p}(\phi(A'_p))^{1/2}.
\]
At \(p=n^{2+o(1)}\), this gives a power saving only under the additional
hypothesis
\[
E^+_{\mathbf F_p}(\phi(A'_p))
\le n^{3-\varepsilon}.
\]
The generic \(n^3\) bound is exactly critical and gives no saving.

The durable note/checkpoint were corrected in commits
e6083e95110d2c04028ccdb7121a565f2311d886 and
69f5c3b4cfea8fecdb84f3187c60a9fdc96ef859.

Do not cite the earlier unconditional \(n^{-1/2}\) sentence as a proved
result.

### A01 latest supersedes the local modular-potential successor

A01 has since moved beyond the single-prime many-\(\tau\) bottleneck.

On almost every rich ordered outer triple
\[
\mathbf U=(U_0,U_1,U_2)
\]
with \(n^{2-o(1)}\) common inner neighbors, almost every inner pair \(V\)
simultaneously carries

1. three pairwise distinct genuine first primes
   \[
   (p_0(V),p_1(V),p_2(V)),
   \]
   with subpower fibre and \(n^{2-o(1)}\) support;

2. an exact two-resultant-difference code
   \[
   (D_{01}(V),D_{02}(V))
   \]
   with absolute fibre at most \(6\);

3. a bounded-degree nonzero polynomial divisibility
   \[
   p_0(V)p_1(V)p_2(V)
   \mid
   \mathcal G_{\mathbf U}(D_{01}(V),D_{02}(V)),
   \]
   where
   \[
   p_0p_1p_2=M^{3-o(1)}.
   \]

The two possible positive-dimensional two-resultant degeneracies are only
\[
n^{4+o(1)}
\]
outer triples, negligible against the forced \(n^{6-o(1)}\) rich-triple
reservoir.

Hence A09's highest-value external target is now cross-prime sparse
moduli / large-divisor polynomial value technology on this near-bijection,
not another local modular-potential or single-prime character estimate.

Immediate audit order:

1. compute the actual degree and Archimedean height of the second
   eliminants \(\mathcal K_i\) / product \(\mathcal G_{\mathbf U}\);
2. test whether the \(M^{3-o(1)}\) three-prime divisor forces a short
   quotient or a small algebraic level menu;
3. if not, revisit sparse-moduli large sieve / polynomial-value divisor
   theorems with the genuine moduli
   \[
   q(V)=p_0(V)p_1(V)p_2(V)\asymp M^3
   \]
   and \(n^{2-o(1)}\) almost-distinct moduli per fan.


### PROVED 13 — rich triple-prime external audit; direct large-divisor and generic sieve routes rejected

Absorbing A01 continuation 3, almost every rich outer triple has
\(n^{2-o(1)}\) common inner pairs with

- an almost-injective ordered triple of distinct genuine first primes;
- an absolute-six-to-one exact two-resultant code
  \((D_{01},D_{02})\);
- a nonzero divisibility
  \[
  p_0p_1p_2\mid \mathcal G_{\mathbf U}(D_{01},D_{02}).
  \]

A09 constructed a direct low-degree eliminant.  With inner symmetric
coordinates \(S=y+z,R=yz\),
\[
D_i=A_i(S)R+B_i(S),
\]
so
\[
H(S)=A_2(B_1-D_1)-A_1(B_2-D_2)
\]
has degree at most \(3\).  Clearing the first-anchor cubic pair-score
equation gives a degree-at-most-\(4\) polynomial
\[
J_0(S)
=
A_1(S)(C_0-F(S))
+
(3aS+2b)(D_1-B_1(S)),
\]
with
\[
J_0(S)=A_1(S)(C_0-T(V))
\]
at every physical root.  Hence
\[
p_0\mid
K_0(D_1,D_2)
=
\operatorname{Res}_S(H,J_0)
\]
off the already-isolated zero-tag branch.  The same holds for the other
anchors.

Physical coefficient scaling is
\[
H_j=O(M^{6-j}),\qquad
J_k=O(M^{5-k}),
\]
and resultant isobaricity gives
\[
\boxed{|K_i|\ll_P M^{27}},
\qquad
\boxed{|\mathcal G_{\mathbf U}|\ll_P M^{81}}.
\]
Therefore the divisor
\[
p_0p_1p_2=M^{3-o(1)}
\]
is far too small to force a short quotient.  Direct
large-divisor/determinant-level enumeration is rejected unless a new
low-height factorization is found.

External sieve audit on one rich fan:

1. **Baker--Munsch--Shparlinski sparse-moduli large sieve:** the modulus set
   has size \(M^{1+o(1)}\) at scale \(M^3\), but the coefficient side is
   also only \(M^{1+o(1)}\) physical scores inside an interval of length
   \(M^3\).  Even minimal modulus energy leaves an \(M^{1/2}\) local-density
   factor, so the one-sided large sieve is worse than direct estimation.

2. **Bombieri--Iwaniec double large sieve:** after the best generic spacing
   gains on both sparse sides, the critical range product still leaves
   approximately \(M^{3/2-o(1)}\).  This is an exponent obstruction.

3. **Triply well-factorable distribution theorems:** they require
   factorization of the **modulus weight**, not merely support
   \(q=p_0p_1p_2\).  The shared-\(V\) near-bijection permits arbitrary
   joint weights on the achieved prime triples, so the hypothesis is not
   present.

4. **Pascadi 2026 Kloosterman fractions:** the raw CRT phase
   \[
   e\!\left(T(V)
   \left(\frac{r_0}{p_0}+\frac{r_1}{p_1}+\frac{r_2}{p_2}\right)\right)
   \]
   contains no modular inverse.  It is not a Kloosterman-fraction phase.
   Pascadi becomes relevant only after a genuine switching identity
   introduces an inverse.

Durable files:
- notes/a09-triple-prime-fan-external-audit.md
- checkpoints/a09-triple-prime-fan-external-audit.md

## NEXT — updated after checkpoint 13

The only currently promising Pascadi attachment is A02's exact switching
recovery
\[
\Delta
\equiv
\bigl(6\Delta_\square R-abK-3cd\bigr)
\bigl(2(a-b)\bigr)^{-1}
\pmod p.
\]
Here the inverse variable \(a-b\) and the genuine first prime \(p\) are both
at the balanced physical scale \(M\).

Next determine whether the numerator, after reduction modulo \(p\), can be
grouped with sufficiently small fibre/energy or separated coefficient rank
to fit Pascadi's bilinear/trilinear Kloosterman-fraction theorem.  Also
derive the unequal-level rectangle identity: a rich triple fan does not
automatically supply same-level pairs, so the current A02 formula cannot be
used across three colors without checking this hypothesis.


### PROVED 14 — arbitrary-level switching identity

For a root-pair rectangle define
\[
\alpha=T(U_1)-T(U_0),\qquad
\beta=T(V_1)-T(V_0).
\]
The exact pure-cubic identity is
\[
\boxed{
6\Delta_\square R
=
abK(h,a,b)+2a\beta-2b\alpha+3cd.
}
\]
A02's former same-level identity is exactly the special case
\(\alpha=\beta\).

Thus a rich fan does not automatically inherit the balanced inverse
\((a-b)^{-1}\).  General recovery uses either \(a^{-1}\) or \(b^{-1}\),
with the numerator generated by the same physical rectangle.

Durable files:
- notes/a09-unequal-level-switching-identity.md
- checkpoints/a09-unequal-level-switching-identity.md

### PROVED 15 — balanced same-level translations are thin in a rich fan

For
\[
r(C)=\#\{(y,z):P(y)+P(z)=C\},
\]
the positive cubic two-sum theorem gives
\[
\max_Cr(C)\ll M^\eta,\qquad \sum_Cr(C)=n^2.
\]
Therefore every fixed nonzero translation satisfies
\[
\sum_Cr(C)r(C+\alpha)\ll M^\eta n^2.
\]

A rich fan has \(n^{2-o(1)}\) inner vertices and hence
\(n^{4-o(1)}\) ordered inner pair-pairs.  The same-level condition
\[
\beta=\alpha
\]
needed for the balanced A02 switching formula occurs on at most
\(n^{2+o(1)}\) pairs, relative density \(n^{-2+o(1)}\).

So the balanced same-level Kloosterman candidate cannot carry the dominant
rich-fan mass.

Durable files:
- notes/a09-rich-fan-score-translation-bound.md
- checkpoints/a09-rich-fan-score-translation-bound.md

### PROVED 16 — the switching inverse is algebraically tautological

The apparent numerator in the general recovery of \(\alpha\) is
\[
N_b=abK+2a\beta+3cd-6\Delta_\square R.
\]
But the exact rectangle identity gives
\[
\boxed{N_b=2b\alpha}
\]
over the integers. Hence
\[
N_b(2b)^{-1}\equiv\alpha\pmod p.
\]
There is no residual Kloosterman oscillation in \(b^{-1}\).

Similarly the numerator in the recovery of \(\beta\) is exactly
\(2a\beta\), and on the same-level branch
\[
6\Delta_\square R-abK-3cd=2(a-b)\Delta.
\]
Thus A02's inverses are coordinate-recovery devices, not direct
Pascadi/Bettin--Chandee kernels.

Crossing two such identities also does not help: the common denominator
factors cancel before any analytic phase remains.

Durable files:
- notes/a09-switching-inverse-kloosterman-no-go.md
- checkpoints/a09-switching-inverse-kloosterman-no-go.md

### LATEST INTEGRATED STATE — the only local obstruction is \(\beta=0\)

A02 has since reached the target hybrid exact-shift/modular energy:
for any secondary label \(\rho\),
\[
\sum_{t,\tau,\rho}|\nu_{p,t}(\tau,\rho)|^2
\ll M^\eta n^{-2}.
\]
For the hybrid Fourier--Mellin transform
\[
\mathcal H_{p,t,\chi}(\beta)
=
\sum_{\tau,\rho}\nu_{p,t}(\tau,\rho)\chi(\rho)e(\beta\tau),
\]
Parseval gives the target averaged scale.

The physical same-level signed coefficient, however, is the single point
\[
\beta=0.
\]
Thus the surviving issue is not another positive fibre or modular energy
estimate but coherent phase alignment across many individually light exact
switching frequencies.

Main now also proves a uniform mutual-Sidon theorem for every pair of
nonzero score rows:
\[
\sum_d r_{G,H}(d)^2\ll N_GN_H,
\]
equivalently
\[
\sum_{r,s}|L_G(r,s)|^2|L_H(r,s)|^2
\ll p^2N_GN_H.
\]
A02's scaled-potential Gram classification shows every generic dual
scaling has absolute constant root fibre, with only the explicit
\(\lambda=\pm1\) gap directions exceptional.

These results optimize the available **positive** pairwise energies, but
they do not by themselves control the point evaluation \(\beta=0\).
Indeed for a scalar sequence \(c_\tau\),
\[
\left|\sum_\tau c_\tau\right|^2
\le |\operatorname{supp}c|\sum_\tau|c_\tau|^2
\]
is sharp when all \(c_\tau\) have the same phase.

## NEXT — external target narrowed again

Do not search for another arbitrary-set character estimate, scalar
Kloosterman theorem, positive incidence bound, or norm-only almost
orthogonality argument.

Audit only external theorems that can force **phase decorrelation across a
family of algebraically distinct score-row kernels with one common physical
coefficient vector**.

The highest-value candidate family is large-sieve / bilinear theorems for
algebraic trace functions (Fouvry--Kowalski--Michel--Xi,
Perret-Gentil, and the newer Fouvry--Kowalski--Michel--Sawin bilinear trace
function work).  Exact questions:

1. can the complete score-row potential kernel be realized as a coherent
   bounded-conductor trace-function family in the row parameter \(G\)?
2. do the theorems allow arbitrary coefficients supported on the common
   physical root set at the critical \(p^{1/2}\) scale?
3. can main's mutual nontranslation / scaled-Gram classification verify the
   required non-isomorphism or generous-family hypotheses?
4. can the reciprocal \(1/N_G\) row normalization be retained without
   replacing the physical coefficients by independent row weights?

Reject the trace-function route unless all four points attach.


### PROVED 17 — pure finite-field trace-family theorems are blind to the lifted carry

For one genuine first prime (p), a physical score row
[
mathcal R_G={c:omega(c)equiv Gpmod p}
]
has the exact property
[
C_G(t)
e0Longrightarrow pmid t.
]
Thus the current hard variable is
[
k=t/p,
]
an integer lift.  Every pure finite-field row theorem sees all of these
different exact carries as the same modular zero frequency.

This gives a structural rejection, not merely a bad exponent, for the current
direct trace-function candidates:

- Fouvry--Kowalski--Michel--Sawin Type-II trace bounds: one fixed finite-field
  kernel (K(m^bn^c)); arbitrary sparse coefficients are allowed, but the
  exact lift (k) is absent.
- Xi's arbitrary-set trace bilinear theorem: same fixed-kernel obstruction.
- Perret-Gentil finite-field trace large sieve: separates Frobenius/finite-field
  data only, after the exact carries have already collapsed.
- full algebraic spectral-graph bounds: complete-connection cancellation is
  not hereditary under deleting connection elements; main's mutual-Sidon
  theorem is already the surviving hereditary fourth-moment statement.

The exact smallest viable external interface is now
[
int_{mathbb T}
left|
sum_{2le N_G<n^{1-o(1)}}
rac{|S_G(	heta)|^2-N_G}{N_G}
ight|^2d	heta
ll n^{3+o(1)},
]
equivalently
[
sum_{t
e0}
left|
sum_{2le N_G<n^{1-o(1)}}
rac{C_G(t)}{N_G}
ight|^2
ll n^{3+o(1)}.
]
After the genuine (n^{-4}) normalization this is exactly the missing
(n^{-1+o(1)}) per-prime bound.

This theorem must simultaneously retain: algebraically distinct row family,
one common physical coefficient vector, exact/Archimedean lift sensitivity,
and reciprocal (1/N_G) normalization.

Durable files:
- notes/a09-trace-family-zero-mode-audit.md
- checkpoints/a09-trace-family-zero-mode-audit.md

Commits:
- 7c2225c857121d4e8d35a79c25bb0a0a41df1d89
- 3f224738a5b5a6dd8dd4aad2a3a742c7d048d524

## NEXT — updated after checkpoint 17

Search only for **hybrid finite-field/Archimedean family large sieves** or
trace-family estimates with an additive real twist and a common coefficient
vector.  Reject any theorem which averages away the exact lift, replaces
the reciprocal row projection by independent row weights, or only controls
one fixed trace function.

If no existing theorem attaches at (pasymp n^2), adapt the proof of a
trace-family theorem directly to the lifted row representation rather than
returning to another pure (mathbf F_p) black box.


### PROVED 18 — optimal BSG is quantitatively useless on the surviving medium/small rows

On one dyadic row-size layer
[
N_Gasymp s=n^alpha,
]
a critical unnormalized cross-row contribution
[
sum_{G,H}rac{E(G,H)}{N_GN_H}gtrsim n^{3-o(1)}
]
implies only average pair energy
[
E(G,H)gtrsim n^{-1-o(1)}s^4.
]
Relative to the (s^3) maximum this is the BSG parameter
[
oxed{Klesssim n/s=n^{1-alpha+o(1)}}.
]

Even granting the strongest favorable reduction to the optimal
Reiher--Schoen theorem, the output has

[
|A'|gtrsim sK^{-1/2}
=n^{(3alpha-1)/2+o(1)},
]
and difference-set ratio
[
oxed{K^4=n^{4(1-alpha)+o(1)}}.
]

This is subpower only when
[
alpha=1-o(1),
]
exactly the near-linear row sector already paid by A01's orthogonal-projection
large-row pruning.  Therefore ordinary, asymmetric and optimal BSG do not
reduce the actual medium/small-row residual.

A08.17 also shows the pointwise linear active-row scale is sharp at critical
height, but one such carry contributes only (n^2) to the aggregate
(sum_tR_p(t)^2), below the natural (n^3) threshold.  The true hard case
requires simultaneous coherence across many exact carries.

Durable files:
- notes/a09-family-bsg-exponent-audit.md
- checkpoints/a09-family-bsg-exponent-audit.md

Commits:
- 51104a54c4e40ad15d69e0249846f773652b1e9e
- cdaaacc419c6f1ba0078542351dbb11268a8598f

## NEXT — updated after checkpoint 18

Audit only **simultaneous/family inverse theorems**: many-set popular-difference
results, additive almost-periodicity, or spectral inverse statements that can
extract one common additive model from aggregate cross-energy across many
different lifted score rows.

A theorem is useful only if, for
(sle n^{1-arepsilon}), its common-model loss is subpower or is directly
payable by main's mutual-Sidon / physical-row geometry.  Do not return to
one-set BSG or pairwise asymmetric BSG.


### PROVED 19 — generic family inverse theorems cannot distinguish the physical zero mode

Absorbing A08.18--A08.19, there is an abstract family of (n^2/2) rows,
each of size two and each with the same exact nonzero difference (T), such
that exact score multiplicity is one and all known pairwise mutual-Sidon /
Hilbert bounds hold, but
[
W(T)=1/4,qquad
sum_{t
e0}W(t)^2ge1/8.
]
Therefore any theorem whose input is only row sizes plus pairwise
additive/spectral data is logically insufficient.

This also closes the generic simultaneous-inverse search: family BSG or
Croot--Sisask will merely recover the genuinely present common difference
(T), not contradict it.

In contrast, A08.17--A08.19's genuine critical-height cubic family has
[
Masymp pasymp n^2,
]
a sharp pointwise active-row count (R_p(t_0)asymp n), but the complete
physical scan gives
[
sum_{t
e0}W_p(t)^2
=
0.2950181985,n^{-2}.
]
Its affine architecture has only one synchronous nonzero exact level up to
sign; every other carry has bounded row support.

Thus the missing theorem must use **multirow polynomial provenance**.  The
clean support interface is
[
mathcal I
=
sum_tR_p(t)^2
=
sum_{G,H}|D_Gcap D_H|,
]
with each incidence represented by
[
t=P(x_1)-P(y_1)-P(x_2)+P(y_2),
qquad
P(x_1)-P(y_1)equiv P(x_2)-P(y_2)equiv Gpmod p.
]
A bound
[
mathcal Ill n^{3+o(1)}
]
would close the support version of the endpoint, but A08.18 proves it cannot
follow from abstract family axioms.

Durable files:
- notes/a09-multirow-provenance-boundary.md
- checkpoints/a09-multirow-provenance-boundary.md

Commits:
- e6f02affd9dc3d815a8c26ccce289363116b8411
- fcc5391cb85461622b61025b72e74f29412c96a2

## NEXT — updated after checkpoint 19

Audit higher-dimensional Elekes--Szabó, Cartesian-product incidence and
determinant-method rigidity theorems directly on the polynomial provenance
above.  A theorem is useful only if it controls many rows and many exact
carries simultaneously or classifies the exceptional composition; one-fixed-
carry and abstract additive-family results are no longer candidates.


### PROVED 20 — the exact carry hypersurface is Elekes--Szabó group-related

For fixed nonzero exact carry (t),
[
F_t(x_1,y_1,x_2,y_2)
=
P(x_1)-P(y_1)-P(x_2)+P(y_2)-t
]
is explicitly an additive-group configuration:
[
F_t=0
iff
P(x_1)-P(y_1)-P(x_2)+(P(y_2)-t)=0.
]
Hence the Raz--Sharir--de Zeeuw four-dimensional Elekes--Szabó theorem
places the direct carry incidence in its exceptional group-related class.
Makhul's 2026 geometric degeneracy criterion detects this exception rather
than removing it.

The only genuinely non-group information is the first-prime row condition
[
P(x_i)-P(y_i)=G+pk_i,
qquad
t=p(k_1-k_2).
]
Treating (G,k_i) as ordinary complex variables and eliminating them returns
to the same additive exceptional hypersurface.  Their integral/residue-lift
meaning is essential.

Therefore direct higher-dimensional Elekes--Szabó, generic polynomial
expansion of the carry graph, and purely complex Cartesian-product incidence
are rejected for the zero mode.

Durable files:
- notes/a09-elekes-szabo-group-exception-audit.md
- checkpoints/a09-elekes-szabo-group-exception-audit.md

Commits:
- 39c738b60190d306fda2d76b00b98bb0c7f84715
- bbed29d6cb8332681d42f905a9056f7c33b8d379

## NEXT — updated after checkpoint 20

Audit only arithmetic-algebraic tools that retain the genuine congruence/lift
data ((G,p,k)): determinant method for congruence-restricted polynomial
families, polynomial congruence energy with varying targets, and
large-sieve-for-varieties results where the modulus remains an active
coordinate.

A candidate is useful only if it controls many exact quotient lifts
simultaneously; a fixed-(t) complex incidence bound is no longer relevant.


### PROVED 21 — Lai--Wu 2026 gives a fixed-power gain in the live ((t,h)) projection

Lai--Wu, arXiv:2611.32210v1, Theorem 1.1 proves
[
I_8(b)ll_arepsilon
N^{1/2-1/47500+arepsilon}
left(sum|b_n|^2ight)^4.
]

For any fixed integral cubic
[
P(X)=aX^3+bX^2+cX+d,
]
the affine integer coordinate (m=3aX+b) satisfies
[
27a^2P(X)=m^3+3(3ac-b^2)m+C_P.
]
Once the linear sums are equal, the extra linear term cancels, so the
repository's simultaneous ((P(X),X)) collision system is exactly the
((m^3,m)) cubic-curve system.  Zero-filling the fixed-step progression
transfers Lai--Wu with no exponent loss.

Hence every marked four-root family has
[
sum_{t,h}m_{t,h}^2
ll_{P,arepsilon}
M^{1/2-1/47500+arepsilon}n^4.
]
At (Masymp n^2), with
[
ho=rac1{23750},
]
this becomes
[
oxed{
sum_{t,h}m_{t,h}^2
ll n^{5-ho+o(1)}.
}
]

Therefore the fixed-ratio heavy branch can be trimmed so that every retained
heavy level satisfies
[
oxed{
{mathsf H}(t)ge n^{delta/2+ho-o(1)}
}
]
instead of only (n^{delta/2-o(1)}), and the global occupied projection
improves to
[
oxed{
#{(t,h):m_{t,h}>0}ge n^{3+ho-o(1)}.
}
]

The gain is fixed and survives (delta	o0).

This does not yet directly bound A01's normalized colored energy because its
positive atoms contain first-prime conditioning and reciprocal row weights
(1/N_g), which do not factor as one coefficient sequence.  The immediate
next use is to recompute A01/A02/A04 modular/fan thresholds with this stronger
budget and to test whether Lai--Wu Proposition 2.8 can be localized after the
row projection.

Durable files:
- notes/a09-lai-wu-l8-defect-dispersion.md
- checkpoints/a09-lai-wu-l8-defect-dispersion.md

Commits:
- fa3ccef428454a0aae85864d4e0f34ceba768ff4
- 51abf99a542f70cd19c11844518c719360f6ec9f

## NEXT — updated after checkpoint 21

1. Recompute the live A01/A02/A04 exponent deficits using the fixed
   (ho=1/23750) gain.
2. Audit a row-projected/localized version of Lai--Wu's hereditary short-chord
   difference-set Proposition 2.8.
3. Continue external search only where it can exploit the exact first-prime
   projection or the newly stronger broad-(h) support.


### PROVED 22 — Lai--Wu saving survives the genuine first-prime coloring

For genuine first-prime colored record counts (m_{p,t,h}), the colors form
a partition up to harmless subpower overlap, so
[
sum_p m_{p,t,h}^2
le
left(sum_p m_{p,t,h}ight)^2.
]
Checkpoint 21 therefore upgrades directly to
[
oxed{
sum_{p,t,h}m_{p,t,h}^2
ll n^{5-ho+o(1)},
qquad
ho=rac1{23750}.
}
]

Define
[
{mathsf H}_p(t)
=
rac{m_{p,t}^2}{sum_hm_{p,t,h}^2}.
]
A02 already forces the unweighted same-color reservoir
[
sum_{p,t}m_{p,t}^2
ge
n^{5+delta/2-o(1)}.
]
Hence cells with
[
{mathsf H}_p(t)
<
n^{ho+delta/2-eta}
]
contribute at most
[
n^{5+delta/2-eta+o(1)},
]
which is power-negligible.  Thus the live same-((p,t)) reservoir may be
trimmed to
[
oxed{
{mathsf H}_p(t)
ge
n^{1/23750+delta/2-o(1)}.
}
]

Also
[
oxed{
#{(p,t,h):m_{p,t,h}>0}
ge
n^{3+1/23750-o(1)}.
}
]

This is the direct colored form of the Lai--Wu residual shrink: the fixed
power survives inside the genuine first-prime cells rather than only after
forgetting color.

Durable files:
- notes/a09-lai-wu-colored-defect-dispersion.md
- checkpoints/a09-lai-wu-colored-defect-dispersion.md

Commits:
- 29a792af0ea70cf0d56d6a43dec92190011a1caf
- 38e421b5d574e413633e423be200b338c99239fe

## NEXT — updated after checkpoint 22

Translate the four-root ordinary defect into A01's current pair-vertex /
quadratic-chirp coordinates, then recompute the tiny-row zero-mode and A02's
(eta=0) obstruction on the colored defect-broad sector.  In parallel,
localize Lai--Wu Proposition 2.8 after first-prime row projection.


### PROVED 23 — colored defect spread is exactly double-chirp separation; fixed separation has bounded frame

For row-internal score chords \((x,y)\), \((z,w)\), let
\[
h_1=z-x,\qquad h_2=w-y.
\]
Then
\[
\boxed{
h_{\rm rec}=x-y-z+w=h_2-h_1.
}
\]
So checkpoint 22's fixed-power colored ordinary-defect spread occurs
**exactly** in the difference of A01's two endpoint-transition chirp gaps.

For fixed
\[
d=h_2-h_1
\]
and nonzero additive frequency, the normalized tensor double-chirps
\[
V_{h,d}(\xi_1,\xi_2)
=
p^{-1}e_p(s[\tau_{h+d}(\xi_2)-\tau_h(\xi_1)])
\]
have, after diagonal unitary conjugation, exact Gram matrix
\[
\boxed{
G_d=
\left(1-\frac1p\right)I+\frac1pJ.
}
\]
Hence
\[
\boxed{\|G_d\|_{\rm op}<2.}
\]
The two Gauss factors remove the Paley \(p^{-1/2}\) accumulation completely.

The true physical coefficient has further rank-one structure:
\[
u_x\overline{u_{x+h}}
e_p(s[P(x+h)-P(x)])
=
z_x\overline{z_{x+h}},
\qquad
z_x=u_xe_p(-sP(x)).
\]
Thus it is a finite ambiguity-function atom and satisfies the exact finite
Moyal identity
\[
\sum_{h,r}|\mathcal A_z(h,r)|^2
=
p\|z\|_2^4
\]
and its cross form.

Therefore the remaining analytic obstruction is now specifically a
**score-row restricted Moyal inequality**: the reciprocal \(1/N_g\) row
projection is applied before global ambiguity orthogonality.

Durable files:
- notes/a09-double-chirp-moyal-bridge.md
- checkpoints/a09-double-chirp-moyal-bridge.md

Commits:
- 9161eead703b07a663f5aba68bbcd0c7d48aeb13
- ab5de4e49b36a091bd09eefc98f6880310fd06f2

## NEXT — updated after checkpoint 23

Audit finite Gabor/ambiguity **erasure / restricted-Moyal** theorems on sparse
row masks.  A useful result must remain uniform across the
\(n^{1+\delta/2-o(1)}\) tiny active rows; fixed two-atom or one-window
stability is insufficient.


### REJECTED 24 — finite Gabor erasure robustness acts on the wrong side of Moyal

The current score-row projection
\[
(\Pi_pf)(c)=N_{g(c)}^{-1}\sum_{c'\in\mathcal R_{g(c)}}f(c')
\]
acts on physical chord/operator entries **before** ambiguity analysis, and the
target is the fourth-order variance of
\[
n^{-2}\|\Pi_pz_\theta\|_2^2.
\]

Finite Gabor NERF/full-spark/measurement-erasure theorems instead delete
time-frequency measurement atoms after analysis for a fixed window.
Salanevich--Strachan's finite erasure theory and Li's 2026 robustness results
therefore do not implement the needed restricted-Moyal estimate.  In
particular Li's strongest uniform erasure statement is local to each fixed
two-atom Gabor subspace and does not compare different pairs, whereas A09
needs simultaneous control across polynomially many tiny score rows.

Durable files:
- notes/a09-gabor-erasure-mismatch.md
- checkpoints/a09-gabor-erasure-mismatch.md

Commits:
- 80d1c1b990a791d92d524413186dd55e7d6db420
- 4bbe182ed5a92a203dab2157b638d36d63402888


### REJECTED 25 — current Schatten/quantum decoupling cannot lift Lai--Wu \(L^8\)

Quantum harmonic analysis gives an equivalence between classical decoupling
and Schatten-class operator decoupling, but this does not transport the
Lai--Wu saving.

For the cubic curve \((x,x^3)\), discrete \(L^8\) restriction is strictly
weaker than decoupling; the corresponding decoupling estimate fails in the
range
\[
6<p<12,
\]
so in particular at \(p=8\).

Lai--Wu's fixed
\[
N^{-1/47500}
\]
saving is produced by integer-chord arithmetic, not by a scalar decoupling
theorem.  The newer Schatten Fourier restriction theory is continuous
phase-space restriction and contains no corresponding integer-chord input.

Therefore there is no existing operator-decoupling black box that upgrades
checkpoint 21 to score-row matrix coefficients.

Durable files:
- notes/a09-schatten-decoupling-mismatch.md
- checkpoints/a09-schatten-decoupling-mismatch.md

Commits:
- c4c2f57d8b285af24b3c436b45b73592815bd997
- 82bd51674dae6420f815106117eb1593377bbf0d


### ABSORBED A01 — generic physical rank-one chirp bounds are false

A01 continuation 6 supplies a genuine physical countermodel to the
unrestricted bilinear chirp/Moyal route.  Choosing
\[
u_x=e_p(-sP(x))
\]
cancels the cubic transition phase identically and reduces the endpoint
kernel to the additive energy of \(\phi(A)\).  At critical height one may have
\[
E_+(\phi(A))\gg n^3.
\]

Thus checkpoint 23 cannot be closed by a row-free rank-one Moyal theorem.
The score row and exact quotient lift must remain visible throughout.


### PROVED 26 — exact score-row lift = two-digit polynomial quotient plus one-bit borrow

Choose least residues
\[
P(x)=r_x+pQ(x),\qquad0\le r_x<p.
\]
For a chord in score row \(g\),
\[
P(x)-P(y)=g+p\,k(x,y),
\]
and exactly
\[
\boxed{
k(x,y)=Q(x)-Q(y)+\varepsilon_{xy},
\qquad
\varepsilon_{xy}\in\{0,-1\}.
}
\]

Decompose
\[
Q(x)=q_0(x)+pq_1(x),\qquad0\le q_0(x)<p.
\]
Then
\[
\boxed{
q_0(x)=q_{P,p,R}(x)
}
\]
is precisely the Chen--Winterhof polynomial quotient for least residues.

For two chords in the same row, \(t=pK\) with
\[
K=
q_0(x)-q_0(y)-q_0(z)+q_0(w)
+\varepsilon_{xy}-\varepsilon_{zw}
+p[q_1(x)-q_1(y)-q_1(z)+q_1(w)].
\]

Hence the live zero mode is a **two-digit polynomial-quotient energy** plus a
bounded borrow.

Chen--Winterhof's small-degree character-sum theorem does not directly
attach: its interval sum bound is of order
\[
\deg(P)\,p\log p,
\]
so it is not nontrivial at \(N\asymp p\), much less on the arbitrary physical
support \(|A|\asymp p^{1/2}\).  It also sees only the first quotient digit
modulo \(p\).

Nevertheless this identifies the exact arithmetic object and replaces the
previous generic “\(p\)-adic lift” language by a concrete quotient hierarchy.

Durable files:
- notes/a09-polynomial-quotient-lift-interface.md
- checkpoints/a09-polynomial-quotient-lift-interface.md

Commits:
- 25ad7fa3662c96da4d344496b7a2443162c271ef
- 843f9560992c530a691e420792c617cac2f15437

## NEXT — updated after checkpoint 26

Search only for higher polynomial quotients / arithmetic \(p\)-derivatives
modulo \(p^2\), or sparse-set energy/character-sum theorems for polynomial
quotients at support size \(p^{1/2+o(1)}\).

If no such theorem exists, derive the second quotient digit directly and
test whether A01's tiny score rows create a bounded-degree
mod-\(p^2\) relation with divisor-sized physical fibres.


### PROVED 27 — first quotient digit is the \(p^2\)-score refinement; ordinary square-modulus large sieve is two powers short

For a chord score
\[
S=g+pk,
\]
the pair
\[
(g,k\bmod p)
\]
is exactly the residue of \(S\) modulo \(p^2\).  Grouping exact carries by
their first digit gives a positive coarse energy dominating the exact carry
energy.

If
\[
S_{g,a}
=
\sum_{c\in\mathcal R_g}e_p(a\,k(c)),
\]
then with
\[
F_{p,c}
=
\sum_{x\in A}e_{p^2}(cP(x))
\]
one has the exact identity
\[
\boxed{
\sum_g|S_{g,a}|^2
=
\frac1p\sum_{b\bmod p}|F_{p,a+bp}|^4.
}
\]

Dropping the favorable reciprocal row normalization and applying Jensen gives
\[
\sum_\kappa W_p^{[1]}(\kappa)^2
\le
\frac1{n^4p^2}
\sum_{\substack{c\bmod p^2\\(c,p)=1}}|F_{p,c}|^8+\frac1p.
\]

Writing
\[
F_{p,c}^4
=
\sum_m\alpha_m e_{p^2}(cm)
\]
gives
\[
\sum_m|\alpha_m|^2=E_8(P,A),
\]
and the coefficient length is
\[
N\asymp M^3\asymp Q^3
\]
for the first-prime scale \(p\asymp Q\asymp M\).

Even Zhao's conjecturally optimal square-modulus large sieve would then yield
only
\[
\sum_{p,\kappa}W_p^{[1]}(\kappa)^2
\ll
Q^{-1+o(1)}E_8(P,A)
\asymp
n^{3+o(1)}
\]
at the desired scalar eighth scale, while the colored endpoint requires
\(n^{1+o(1)}\).

Baier's October 2026 conditional improvement under Hooley \(R^*\) still has
an extra \(Q^{1/3}=n^{2/3}\) loss at the same critical point.

Therefore the ordinary square-modulus large-sieve route is rejected even
conjecturally after the row geometry is discarded.  Any useful \(p^2\)-level
input must preserve the reciprocal row projection before the fourth-order
squaring.

Durable files:
- notes/a09-p2-digit-large-sieve-audit.md
- checkpoints/a09-p2-digit-large-sieve-audit.md

Commits:
- eefdd725bea1bc40d2adf3e5cb890c06d09c618b
- 5b00e95f517f06f815e9314a2b3f5ac1dc69551e

## NEXT — updated after checkpoint 27

Keep the \(p\)-adic digit refinement but search only for theorems which
preserve conditional/fibre weights \(1/N_g\) before squaring.  In parallel,
audit sparse additive energy of polynomial/Fermat quotients and
quotient-value fibres; ordinary square-modulus large sieve is closed.


### REJECTED 28 — global projector/Fourier-complexity bounds miss the directional zero mode

For the first-digit row matrix
\[
B_{g,j}=n_{g,j}/\sqrt{N_g},
\]
the live coarse zero mode is the horizontal displacement slice
\[
\mathcal E_{\rm hor}
=
n^{-4}\sum_\kappa
\left|
\sum_{g,j}B_{g,j}\overline{B_{g,j+\kappa}}
\right|^2.
\]
It uses only
\[
\Delta g=0.
\]

The 2026 theorem *Additive energy and Fourier complexity of graphs* controls
the full two-dimensional Fourier/projector collision energy and proves
near-circulant stability only near its global extremum.

Even in the ideal row-orthogonal case
\[
BB^\ast=I_m,
\]
the corresponding full-energy estimate gives only
\[
\mathcal E_{\rm hor}\lesssim
\frac{p^2m}{n^4}\asymp m
\]
at \(p\asymp n^2\).  One bad A01 cell already has
\[
m\ge n^{1+\delta/2-o(1)},
\]
whereas the required per-prime scale is
\[
n^{-1+o(1)}.
\]
Thus the global-energy route is short by at least \(mn\), i.e. more than two
powers of \(n\).

A bad horizontal slice also does not force the projector into the paper's
near-circulant stability regime; A08's abstract coherent-row examples rule
out such a generic implication.

Durable files:
- notes/a09-projector-collision-slice-audit.md
- checkpoints/a09-projector-collision-slice-audit.md

Commits:
- 97d3a37aa15bb0ce5ee124979254b8d9f11276d6
- be1f5a88ecca6b62134bc480eaf0eafd7938f347

## NEXT — updated after checkpoint 28

Audit only directional/fibrewise/conditional additive-energy or Fourier-
complexity theorems that preserve the distinguished slice
\(\Delta g=0\).  Any theorem whose first step sums all displacement
directions is automatically too weak at the live scale.


### REJECTED 29 — Browning--Verzobio side-condition determinant method misses the critical pair-sum scale

Browning--Verzobio 2025, Theorem 1.2, is the closest general determinant-
method theorem found to A02's new primitive-matrix formulation.  In an equal
box it uses
\[
K=
B^{1/\sqrt{m_1+m_2+m_3}}
q^{-m_1/[2(m_1+m_2+m_3)^{3/2}\deg g]}
\]
and covers the congruence-restricted points by \(O(KB^\epsilon)\) bounded-
degree curves plus \(O(K^2B^{2\epsilon})\) exceptions.

Even granting the optimistic relevant model
\[
m=(3,0,0),\qquad \deg g=2,\qquad q=p\asymp B,
\]
one gets
\[
K=B^{\sqrt3/4}=B^{0.433\ldots},
\qquad
K^2=B^{0.866\ldots}.
\]
This is far above the critical active-row/pair-sum threshold
\[
n^{1+\delta}=B^{1/2+\delta/2}.
\]

Their specialized quadric estimate likewise stays at \(B^{1+o(1)}\) when
the large coefficient/modulus is only \(\asymp B\).

Structurally, A02's
\[
p\mid s_0a_0-r_0b_0
\]
is the modular shadow of the same exact fixed-level identity
\[
s_0a_0-r_0b_0=\tau/(gh),
\]
not an independent side condition.  Applying a generic congruence-side
determinant method therefore loses the divisor-sized physical completion
fibres already proved by A02.

Durable files:
- notes/a09-browning-verzobio-determinant-audit.md
- checkpoints/a09-browning-verzobio-determinant-audit.md

Commits:
- cf1e917e849f2bb5d52878145e628fb535a1ca32
- 9487b2fbcaaedfbf02a50128d534b1b1418825df

## NEXT — updated after checkpoint 29

Search fixed-determinant / rank-one-mod-\(p\) primitive matrix incidence
theorems and projective-slope collision bounds.  The useful output must count
distinct physical pair-sum/slope classes directly at \(n^{1+o(1)}\), rather
than all ambient points on a low-degree surface.


### REJECTED 30 — arbitrary-set determinant saving starts at \(3\times3\); \(2\times2\) box geometry is intrinsically too large

Shkredov--Shparlinski 2025 Theorem 1.1 gives arbitrary-real-set power
savings only for

\[
3\times3:
\quad
D_3^\ast(\mathcal X)\ll X^{59/8-\eta},
\]
and
\[
n\times n,\ n\ge4:
\quad
D_n^\ast(\mathcal X)\ll X^{n^2-13/8-\eta}.
\]

There is no \(2\times2\) theorem to apply to A02's live primitive matrix
\[
\begin{pmatrix}s_0&r_0\\ b_0&a_0\end{pmatrix}.
\]

The 2026 complete \(2\times2\) box theory shows this is a genuine scale
obstruction, not just a missing statement.  For fixed nonzero determinant,
Afifurrahman's uniform asymptotic has main term \(\asymp X^2\); more sharply,
Dhanda--Haynes--Prasala prove at the critical prime point
\[
S_{2,\|\cdot\|_\infty}(p,\sqrt p)
=
4\left(\frac{12}{\pi^2}-1\right)p
+
O(\sqrt p\log p).
\]
Thus generic \(2\times2\) determinant geometry naturally supports
quadratically many solutions at critical height.

A02 needs a linear-scale bound on **physically generated** pair-sum classes,
so any successful theorem must retain the correlated cubic maps
\[
(x,w)\mapsto(s,a),
\qquad
(y,z)\mapsto(r,b),
\]
rather than treat the four determinant entries independently.

Durable files:
- notes/a09-2x2-determinant-matrix-no-go.md
- checkpoints/a09-2x2-determinant-matrix-no-go.md

Commits:
- 70ee1ddb07e1ea9d07d9535ed6201cc96f9fb20d
- 59b21f9d425aa1d2a11530b04c3db464f9d520ec

## NEXT — updated after checkpoint 30

Audit bilinear/projective incidence theorems for
\[
sa-rb=\tau
\]
when both pairs \((s,a)\), \((r,b)\) come from the same physical cubic
two-root map, and keep the genuine first-prime projective slope relation.


### REJECTED 31 — modern finite-field spectral incidence stops exactly at the A02 positive barrier

A02's normalized three-code incidence already satisfies
\[
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\ll n^{-1+o(1)},
\]
while the final signed target is
\[
n^{-2+o(1)}.
\]

Yao Zhi's October 2026 spectral incidence theorem reaches the Vinh scale
\[
q^{1/2}\sqrt{|\mathcal P||\Omega|}
\]
when the intrinsic coefficient curve has degree at most two.  This is the
optimistic algebraic regime for A02's quadratic cofactor/potential maps.

At the genuine first-prime scale
\[
q=p\asymp n^2,
\]
the Vinh coefficient is
\[
q^{1/2}=n,
\]
exactly the one missing factor between the positive \(n^{-1}\) estimate and
the signed \(n^{-2}\) endpoint.

Arala--Chow's 2026 \(q^{5/6}\) non-diagonal polynomial incidence is weaker
in the live sparse regime: the physical point-set product is only
\(\asymp q^2\), below the \(q^{11/3}\) mixing threshold.

Therefore generic spectral incidence, even with the best quadratic
coefficient-curve theorem currently available, cannot cross the live
barrier.  The remaining theorem must use signed physical coefficients,
exact integer shift, reciprocal row weights, or shared-root provenance
before absolute values.

Durable files:
- notes/a09-finite-field-spectral-incidence-barrier.md
- checkpoints/a09-finite-field-spectral-incidence-barrier.md

Commits:
- b3185d8bf47736658338e1b7e0d6854fcd6b87e2
- 6d5d1d6d5fd3e9afc3ef24948cb23769a8183b04

## NEXT — updated after checkpoint 31

Search only for signed/bilinear incidence or large-sieve theorems whose
coefficient cancellation survives before the Vinh spectral absolute-value
step.  Generic positive incidence at \(q^{1/2}\) is now closed as a route.


### PROVED 32 — hereditary Jing--Wu surface energy transfers to genuine phase-aligned fan weights

Suppose a physical set has the hereditary bound
\[
E_+(Y)\le C|Y|^{2+\varepsilon}
\]
for every subset \(Y\).  A dyadic weight decomposition plus Fourier Hölder
gives the weighted extension
\[
\boxed{
E_+(w)
\ll_\varepsilon
C\,
\|w\|_\infty^{2-\varepsilon}
\left(\sum_xw(x)\right)^{2+\varepsilon}.
}
\]

Apply this to A02's resultant--potential cubic surface and to one genuine
A01 phase-aligned weighted rich fan with
\[
w_V
=
a_\alpha(U_0,V)
a_\alpha(U_1,V)
a_\alpha(U_2,V).
\]
A01 supplies
\[
\sum_Vw_V=n^{2-o(1)},
\qquad
\max_Vw_V=n^{o(1)}.
\]
At critical height,
\[
\boxed{
E_{\rm surf}(w)\le n^{4+o(1)}.
}
\]

Therefore the **actual conditional weights**, not merely the unweighted
support, realize
\[
n^{4-o(1)}
\]
effective exact surface differences.  After deleting negligible weighted
pair mass, each surviving shift has only subpower weight.

Appending coordinates can only reduce collisions, so this remains true for
A02's full exact switching code
\[
\boxed{
(\Delta T,\Delta S,\Delta D,W_\square).
}
\]

Thus the heavy conditional weights cannot re-concentrate the maximally
dispersed physical switching code.  The remaining obstruction is a true
cross-code correlation between the near-bijective prime-triple code and the
near-bijective weighted transition code.

Durable files:
- notes/a09-weighted-resultant-surface-energy.md
- checkpoints/a09-weighted-resultant-surface-energy.md

Commits:
- a9e07c9cc9d966ca148a56b71241da9da38a34f8
- d97352694f50452bf948523379703124d16e789e

## NEXT — updated after checkpoint 32

Stop searching for additional positive or weighted-energy upgrades.  Those
are now complete on the rich fan.

Search for a signed **cross-code** theorem: the same weighted fan carries
both a near-injective ordered prime triple and a near-injective exact
four-coordinate transition.  A useful external result must exploit their
joint incidence/correlation before absolute values.


### PROVED 33 — scalar projected-fiber codegree is only a horizontal-gap support problem

Using the exact Lai--Wu triple-label graph, take two vertices
[
P_0=(s,v),qquad P_1=(s+d,v-kappa d),qquad d
e0,
]
in one scalar projected fiber (v+kappa s=mathrm{const}).

A common neighbor gives two positive physical chords with gaps (h,h-d)
(after choosing the side of the two columns) and equal depressed-cubic
score.  Writing their endpoint sums as (S,T), the equality is exactly
[
3hS^2-3(h-d)T^2
=
d(-3h^2+3dh-d^2-4kappa).
]

Hence:
- for fixed (d,S,T), the gap (h) has at most two values;
- for fixed (d,h), this is a binary quadratic norm;
- unless
  [
  3h^2-3dh+d^2+4kappa=0,
  ]
  the uniform nonzero norm theorem gives only (M^{o(1)}) physical
  common neighbors at that gap;
- the homogeneous resonance has at most two (h)-values for fixed (d),
  and its split lines contribute only (O(nM^{o(1)})) total;
- for (kappage0) and same-side positive gaps there is no homogeneous
  resonance at all.

Therefore
[
operatorname{codeg}(P_0,P_1)
ll
M^{o(1)}|mathcal H(P_0,P_1)|+nM^{o(1)},
]
where (mathcal H) is the set of realized horizontal chord gaps.

This pinpoints exactly what is lost relative to Lai--Wu's same-column
lemma: there the nonzero vertical displacement forces the horizontal gap
into a divisor menu; under scalar projection the linear (kappa d) term
cancels that displacement, so only the number of realized gaps remains.

Durable:
- `notes/a09-projected-fiber-gap-quadratic.md`
- `experiments/a09_projected_fiber_gap_quadratic.py`

### NEXT — updated after checkpoint 33

Do not search for another pointwise algebraic fibre theorem.  The local
multiplicity at fixed horizontal gap is already paid.  Attack the weighted
average of (|mathcal H(P_0,P_1)|) on the A01/A05 endpoint-disjoint
row-normalized residual.  A useful result must beat the linear matching
boundary only on the superlinear/cycle-rich mass, and must survive B08's
fixed-low-direction and fixed-lift controls.


### PROVED 34 — the projected-fiber homogeneous branch is one fixed Eisenstein norm

Checkpoint 33's exceptional condition
[
3h^2-3dh+d^2+4kappa=0
]
becomes, with the two actual chord gaps (h'=h-d),
[
oxed{h^2+hh'+h'^2=-4kappa.}
]

This is independent of the projected vertices.  Since (P) is fixed,
(kappa) is fixed.  The left side is the positive-definite Eisenstein
norm.  Therefore:
- if (kappage0), there is no nonzero physical resonance;
- if (kappa<0), the whole theorem has only a fixed finite
  (O_P(1)) menu of resonant gap pairs.

A05's chord-feature covariance lemma pays any fixed finite ordinary-gap
menu at (n^{-1+o(1)}).  Thus the homogeneous/split branch may be removed
globally, not merely bounded by (O(n)) for each projected pair.

Durable:
- `notes/a09-projected-fiber-eisenstein-resonance.md`

### NEXT — updated after checkpoint 34

The surviving projected-fiber codegree is purely nonresonant:
[
operatorname{codeg}(P_0,P_1)
ll M^{o(1)}|mathcal H_{m nr}(P_0,P_1)|.
]
Any linear-sized codegree must therefore spread over linearly many genuinely
nonresonant horizontal gaps.  Attack only this many-gap support; the
homogeneous branch is closed.
