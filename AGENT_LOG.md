# A02 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/3

Branch: \`research/a02-resultant-incidence\`

Workstream: Quartic resultant incidence

## CLAIM

The unrestricted scalar eighth and the A02 global incidence target remain
**OPEN**, but four substantive A02 reductions are now proved.

### 1. Intrinsic quartic geometry

For fixed pure-cubic scalar level \(t\),
\[
12R=h^4+3q^2-4th.
\]

* there are no affine lines on the surface, even over \(\mathbb C\);
* no three distinct real cells are collinear;
* the only irreducible real curves of projective degree at most three are
  the fixed-\(h\) parabolas;
* vertical plane sections are rational;
* a nonvertical tangent section has only one real affine point and genus-zero
  normalization;
* every other nonvertical plane section has genus-one normalization;
* two distinct real plane sections meet in at most two real affine points.

Hence every rational plane section capable of carrying many real cells is a
vertical lift of an affine line in the defect plane, already paid by the
adaptive translated-line theorem.

### 2. Target-scale tangent-excess cut

For same-level cells \(p=(h,q,R)\), \(p'=(H,Q,R')\), define
\[
\mathcal E_p(p')
=
12(R'-R)-4(h^3-t)(H-h)-6q(Q-q).
\]
Then
\[
\mathcal E_p(p')
=
(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2\ge0.
\]
Uniformly for \(K\ge1\),
\[
\#\{(p,p'):\mathcal E_p(p')\le K\}
\ll_\eta M^\eta n^4(1+K^{3/4}).
\]
Thus \(K=n^{4/3}\) is target-scale.  If a branch contributes
\(n^{5+\delta}\), one may trim to
\[
\mathcal E_p(p')>n^{4/3+\delta}
\]
at a power saving.

### 3. A04 rank-four determinant-zero branch is closed

Import A04's actual root-pair rectangle and intrinsic determinant
\[
\mathcal D=(2T-S)(2S-T)-4(P+V).
\]
After fixing three pair vertices \(U_0,U_1,V_0\), and writing
\(V_1=(y,z)\), there are explicit fixed integers \(N\) and an affine-linear
quantity \(X\) such that
\[
X^2-12(y-z)^2-N=-12\mathcal D.
\]
Therefore
\[
\mathcal D=0
\]
is one fixed quadratic norm equation and has only \(M^{o(1)}\) fourth-pair
completions.  Globally,
\[
\#\{\mathcal D=0\text{ actual rectangles}\}
\ll_\eta M^\eta n^6.
\]
Against A04's \(n^{8-o(1)}\) eight-root-distinct rectangle reservoir, the
degenerate branch is power-negligible.

### 4. Mixed rectangle-resultant fibres are broad

After fixing \(U_0,U_1,V_0\) and one value of the mixed resultant difference
\[
\Delta_\square R,
\]
there are at most \(2n\) actual fourth-pair completions on the eight-root
distinct class.  Hence a subpower list of mixed differences costs only
\(n^{7+o(1)}\) rectangles, a full power below the rectangle reservoir.



### 5. A02 × A09 zero branch closed; nonzero mixed resultants expand

The fixed mixed-difference fibre theorem applies also to
\(\Delta_\square R=0\), giving at most \(2n^7\) genuine rectangles on the
zero-dot-product locus.  Together with A09's \(O(n^7)\) pair-sum
degeneracies and its
\[
O(n^{32/5+o(1)})
\]
bound for each fixed nonzero mixed-resultant value, A04's
\(n^{8-o(1)}\) rectangle reservoir forces
\[
\#\{\Delta_\square R\ne0\}\ge n^{8/5-o(1)}.
\]

### 6. Colored switching / first-prime bridge

For two same-level diagonal records, with row/column defect increments
\(a,b,c,d\) and cross scalar offset \(\Delta\),
\[
6\Delta_\square R
=
ab(6h^2+6h(a+b)+2a^2+3ab+2b^2)
+2\Delta(a-b)+3cd.
\]
Moreover
\[
a-b=\Sigma_1-\Sigma_0,
\qquad
\Sigma=x+y+z+w.
\]
The joint \((t,\Sigma)\) collision budget is \(O(M^\eta n^5)\).  Since the
real first prime satisfies \(p=M^{1-o(1)}\), the entire
\(p\mid(a-b)\) branch is fifth scale.  Off it, \(\Delta\bmod p\) is recovered
explicitly from the mixed resultant and defect increments.

This is a numerator-side bridge only: it does not identify the achieved
resultant with the real prime modulus.

### 7. Natural record coordinates and a fourth-scale shift budget

Introduce
\[
\Sigma=x+y+z+w,\qquad
\Tau=x^2+y^2+z^2+w^2.
\]
Then
\[
8t=-h^3-3h\Sigma^2+6h\Tau+6q\Sigma,
\]
and \((\Sigma,h,\Tau,q)\) determines the two unordered root pairs, hence the
ordered record with multiplicity at most four.

For same-level records, with
\[
u=\Delta\Sigma,\ v=\Delta h,\ z=\Delta\Tau,\ y=\Delta q,\ 
\omega=\Delta\Omega,
\]
the mixed resultant is
\[
96\Delta_\square R
=
(v^2-u^2)(24h^2+24hv+u^2+7v^2)
+16u\omega+12(y^2-z^2).
\]

The weighted three-phase eighth moment gives the stronger global collision
budget
\[
\sum_{t,\Sigma,\Tau}\mu_{t,\Sigma,\Tau}^2
\ll_\eta M^\eta n^4.
\]
Hence every exact shift \((\Delta\Sigma,\Delta\Tau)\) costs only
\(O(M^\eta n^4)\) same-level pairs, and any \(J\)-shift menu costs
\(O(JM^\eta n^4)\).

## IMPACT

A02 has removed:

1. all intrinsic degree-\(\le3\) exceptional components;
2. every dangerous rational degree-four **plane** section;
3. the complete near-tangent region through the \(K^{3/4}\) interval cut;
4. A04's proposed determinant-zero rank-four rectangle branch;
5. any fixed/subpower mixed-resultant-difference menu after three pair
   vertices are exposed.

The surviving object is a genuinely nondegenerate, broad two-cell /
root-pair incidence problem.

## PROOF / MECHANISM

### Quartic surface

The surface is the graph
\[
f_t(h,q)=\frac{h^4+3q^2-4th}{12}.
\]
Its exact tangent excess is
\[
(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
\]
Plane sections are classified by the \(q\)-discriminant; singular
nonvertical sections are exactly tangent sections.

### Tangent interval

The bounds
\[
\mathcal E\ge \frac{(H-h)^4}{3},
\qquad
\mathcal E\ge3(Q-q)^2
\]
leave only \(O(K^{3/4})\) integer defect differences below excess \(K\).
Each full \((t,H,Q)\) cell has divisor-size multiplicity.

### Rectangle determinant

With
\[
S=s_0+s_1,\quad P=p_0+p_1,\quad r_0=y_0+z_0,\quad v_0=y_0z_0,
\]
and \(V_1=(y,z)\), put \(r=y+z\), \(d=y-z\).  Then
\[
X=6r+4r_0-5S,
\]
\[
N=S^2+20Sr_0-8r_0^2-48(P+v_0),
\]
and
\[
X^2-12d^2-N=-12\mathcal D.
\]
The uniform quadratic norm theorem gives the divisor-size fibre.

### Mixed resultant

For \(A_i(Y)=(Y-x_i)(Y-w_i)\),
\[
R(U_i,(y,z))=A_i(y)A_i(z).
\]
After fixing one \(y\), a prescribed mixed resultant difference gives a
nonzero polynomial of degree at most two in \(z\) on an eight-root-distinct
rectangle.

## EXPONENT LEDGER

* tangent excess:
  \[
  M^\eta n^4K^{3/4};
  \]
  target at \(K=n^{4/3}\);
* determinant-zero rectangles:
  \[
  M^\eta n^6;
  \]
* fixed mixed resultant difference after three pair vertices:
  \[
  O(n)
  \]
  completions, hence \(O(Jn^7)\) for a \(J\)-value list;
* A04 actual rectangle reservoir:
  \[
  n^{8-o(1)}.
  \]

No new fixed \(\delta\)-loss is introduced.

## OBSTRUCTIONS / FAILED CANDIDATES

1. Degree four itself cannot be eliminated: \(q=q_0\) gives the rational
   quartic
   \[
   12R=h^4-4th+3q_0^2.
   \]
   Only its dangerous plane-section subfamily has been classified and paid.
2. A tangent-excess cut is an exclusion theorem, not a forcing theorem:
   the anisotropic difference box genuinely has \(K^{3/4}\) integer
   candidates.
3. A04's label-only DRC/codegree route is false; do not return to the
   compressed \((t,h,q,R)\) support graph.
4. A08 has produced pointwise separated-resultant counterexamples, so the
   remaining closure must use global multiplicity/root provenance/prime data.

## CROSS-WORKSTREAM INPUTS ABSORBED

### From A03

For a fixed cubic \(P(X)=aX^3+bX^2+cX+d\),
\[
36a^2R=X^2+C_t(h),
\qquad X=3aq+2bh.
\]
Outside \(X'=\pm X\), every fixed
\((t,h,h',R-R')\) record-pair fibre is divisor-sized; the entire resonance is
already \(O(M^\eta n^5)\).  Multiplicative/quotient resultant concentration
is also ruled out.

### From A04

The actual \(n^{4-o(1)}\) root-pair edge family has \(n^{8-o(1)}\)
eight-root-distinct rectangles and an exact rank-four resultant kernel.  A02
has now closed its determinant-zero branch.

## DURABLE FILES

- \`notes/a02-quartic-resultant-low-degree-geometry.md\`
- \`experiments/a02_quartic_surface_sections.py\`
- \`checkpoints/a02-quartic-low-degree-sections.md\`
- \`notes/a02-tangent-excess-incidence-cut.md\`
- \`experiments/a02_tangent_excess_checks.py\`
- \`checkpoints/a02-tangent-excess-cut.md\`
- \`notes/a02-rank4-rectangle-degenerate-cut.md\`
- \`experiments/a02_rank4_rectangle_checks.py\`
- `checkpoints/a02-rank4-rectangle-cut.md`
- `notes/a02-colored-switching-prime-bridge.md`
- `experiments/a02_colored_switching_checks.py`
- `checkpoints/a02-colored-switching-prime-bridge.md`
- `notes/a02-natural-record-coordinates.md`
- `experiments/a02_natural_record_coordinates.py`
- `checkpoints/a02-natural-record-coordinates.md`

## NEXT

Work only on the surviving **broad modular two-cell / switching** branch.

The root-level zero mixed-resultant alternative is closed, and the
first-prime bridge is explicit.  The current obstruction is narrower:
after deleting (pmidDeltaSigma), a fixed mixed-resultant residue modulo
the real first prime still allows broad
((Delta h,Delta q,DeltaTau)) variation.

Immediate targets, in order:

1. combine \(\mathcal D\ne0\) with the exact rectangle parallelogram
   identities in \(t,h,q\);
2. retain the genuine first-prime mark on a power-scale rectangle subfamily;
3. use A03's square normal form to test whether the nondegenerate bilinear
   mixed resultant can be converted into a divisor/modulus condition;
4. if this fails, record the exact denominator or fibre obstruction and move
   to the strongest surviving incidence formulation.

Do not edit global \`STATUS.md\` or \`HANDOFF.md\` from this branch.


## 2026-12-02 continuation — assigned-prime residue dispersion and Mellin duality

### 8. Assigned-prime nonzero residue dispersion

For one exact color cell \((p,t)\), map records to the A03 pair-potential
point

\[
(A,B)\in\mathbf F_p^2,
\qquad
W_\square=-\Delta A\,\Delta B.
\]

The first-prime feature-bucket theorem gives coordinate bucket size

\[
L\ll M^\eta n.
\]

For a cell of \(m\) records, a weighted translated-hyperbola incidence
argument proves, for every \(\rho\ne0\),

\[
N_{p,t}(\rho)
\ll
M^{\eta/2}n^{1/2}m^{3/2}.
\]

The zero-product branch is

\[
N_{p,t}(0)\ll M^\eta n\,m.
\]

Hence a cell with \(m\gg M^\eta n\) has nonzero assigned-prime centered
support

\[
\gg M^{-\eta/2}\sqrt{m/n}.
\]

Combining with the fixed-ratio colored transfer

\[
\sum_{p,t}m_{p,t}^2
\ge n^{5+\delta/2-o(1)},
\qquad
\sum_{p,t}m_{p,t}\ll n^{4+o(1)},
\]

and trimming light cells, the live colored mass lies on cells with

\[
\boxed{
\#\operatorname{supp}_{\mathbf F_p^\times}(W_\square)
\ge n^{\delta/4-o(1)}.
}
\]

Even a separately chosen residue menu of size
\(n^{\delta/4-\varepsilon}\) per heavy cell captures only a power-small
fraction after margins.

So bounded/subpower assigned-prime modular collapse is now ruled out.

### 9. Physical-to-dual Mellin bridge

For a complex weight \(f(A,B)\), the physical centered correlation

\[
N_c(f)
=
\sum_{\Delta A\Delta B=c}
f(z)\overline{f(z')}
\]

has additive Fourier representation through the Kloosterman kernel
\(K_c(r,s)\).

For every nontrivial multiplicative character \(\chi\),

\[
\sum_{c\ne0}\chi(c)N_c(f)
=
\frac{G(\chi)^2}{p^2}
\sum_{r,s\ne0}
|\widehat f(r,s)|^2\overline{\chi(rs)}.
\]

Thus physical \(W_\square\)-residues and A01's dual hyperbolas
\(rs=\kappa\) are exact Mellin duals.

The incidence energy implies

\[
\sum_{\kappa}
|E_\kappa-\overline E|^2
\le
p^2\sqrt{3L}\,\|f\|_1^{7/2}.
\]

For genuine conditional atoms of size at most \(n^{-2}\), the absolute
feature-bucket scale is \(L\ll M^\eta/n\).

### 10. Full three-code Fourier--Mellin bridge and exact residual factor

Absorb A01's modular three-code

\[
(C,A,B)
\]

with fibre at most \(36\).  For two records,

\[
\Delta_{\rm sw}=\Delta C,
\qquad
W_\square=-\Delta A\,\Delta B.
\]

For fixed \((\tau,c)=(\Delta C,W_\square)\), the target from each base code
point is one hyperbola in the plane \(C+\tau\), and two such curves meet in at
most two points.  Therefore fixed modular \((\tau,c)\) incidence has
\(m^{3/2}\) scale.

For complex normalized weights with point cap \(K\) and mass \(M_1\),

\[
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\le
\sqrt{3K}\,M_1^{7/2}.
\]

Additive Fourier transform in \(\tau\) and Mellin transform in \(c\) gives,
for

\[
E_{\lambda,\kappa}
=
\sum_{rs=\kappa}
|\widehat F(\lambda,r,s)|^2,
\]

the full variance estimate

\[
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\le
p^3\sqrt{3K}\,M_1^{7/2}.
\]

The genuine row-normalized atoms satisfy

\[
K\le36n^{-2},
\qquad
M_1\le1,
\]

so pure incidence reaches

\[
\boxed{
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}|^2
\ll n^{-1},
}
\]

and, at \(p=n^{2-o(1)}\),

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\ll n^{5+o(1)}.
}
\]

To cross the final signed barrier one needs exactly one further factor:

\[
\boxed{
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}|^2
\stackrel{?}{\ll}
n^{-2+o(1)}.
}
\]

This matches A01's independent static row-kernel obstruction.  Therefore no
further positive marker / local incidence refinement should be pursued here.

## NEW DURABLE FILES

- \`notes/a02-assigned-prime-hyperbola-incidence.md\`
- \`experiments/a02_assigned_prime_hyperbola_checks.py\`
- \`checkpoints/a02-assigned-prime-residue-dispersion.md\`
- \`notes/a02-hyperbola-mellin-dual-bridge.md\`
- \`checkpoints/a02-hyperbola-mellin-dual-bridge.md\`
- \`notes/a02-three-code-fourier-mellin-bridge.md\`
- \`checkpoints/a02-three-code-fourier-mellin-bridge.md\`

## UPDATED NEXT

The only high-value A02 successor is now the missing signed \(n^{-1}\).

1. insert A01's exact cofactor-chirp orthogonality into the physical
   \((\Delta C,W_\square)\) energy before absolute values;
2. target square-root cancellation from each side of the outer/inner
   factorization, giving the required full \(n^{-1}\);
3. if row phases align and prevent this, extract the alignment as a
   shared-root rectangle structure and send it immediately to A04/A09's
   near-injective rectangle codes.

Do not return to bounded residue menus, zero-feature deletions, raw resultant
energy, or additional positive conditioning.


## 2026-12-02 later continuation — exact shifts, dual scaling, and hybrid \(n^{-2}\)

### 11. Fixed-color exact centered fibres improve to second scale

For a fixed exact scalar level \(t\) and nonzero exact centered label
\(W_\square\),

\[
\boxed{N_t(W_\square)\ll M^\eta n^2.}
\]

Reason: factor \(W_\square=-\xi\zeta\), choose the outer pair-pair with fixed
potential increment \(\xi\) in \(M^\eta n^2\) ways, then fixed \(t\) pins both
inner cubic pair sums individually, each with \(M^{o(1)}\) binary lifts.

Hence one heavy \((p,t)\) cell of size
\(m\ge n^{1+\delta/2-o(1)}\) already has

\[
\#\operatorname{supp}_{\mathbb Z}(W_\square)
\ge n^{\delta-o(1)}.
\]

### 12. Fixed exact \((\tau,W_\square)\) fibre is linear

Let

\[
\tau=\Delta T_{\rm outer}=\Delta T_{\rm inner}.
\]

A03 gives \(A(\tau,\xi)\ll M^\eta n\) for \(\tau\xi\ne0\).
Again fixed \(t\) pins both inner cubic pair sums, so

\[
\boxed{
N_t(\tau,W_\square)\ll M^\eta n,
\qquad \tau W_\square\ne0.
}
\]

Thus a heavy color cell has

\[
\boxed{
\#\operatorname{supp}_{\mathbb Z^2}(\tau,W_\square)
\ge n^{1+\delta-o(1)}.
}
\]

The exact shift \(\tau\) is the genuine integer Fourier frequency in A01's
shared-weight factorization and should not be reduced modulo \(p\) before it
is used.

### 13. Dual-hyperbola scaled potential geometry is rigid

Center the quadratic potential:

\[
\Psi(u)=3a\phi(u)+b^2=(3au+b)^2.
\]

For dual-frequency scaling
\((r',s')=(\lambda r,\lambda^{-1}s)\), matching two oriented chords
\((y+j,y)\), \((y'+k,y')\) gives

\[
\Psi(y+j)=\lambda\Psi(y'+k),
\qquad
\Psi(y')=\lambda\Psi(y).
\]

After \(X=3ay+b,\ Y=3ay'+b,\ J=3aj,\ K=3ak,\ \mu^2=\lambda\),

\[
Y=\varepsilon\mu X,\qquad
(1-\delta\varepsilon\lambda)X=\delta\mu K-J.
\]

Therefore:

- \(\lambda\ne\pm1\): at most four solutions;
- a positive-dimensional fibre is possible only for
  \(\lambda=1,\ j^2=k^2\), or
  \(\lambda=-1,\ j^2=-k^2\).

For any fixed modular gap ratio \(j=\mu k\), the cleaned root core has at most
\(n^3\) actual chord pairs, since three endpoints determine the fourth modulo
\(p\).  Hence every exceptional scaling direction saves one full factor
against the \(n^4\) unrestricted chord-pair count.

### 14. Why direct cofactor-chirp insertion is not legitimate

The Gauss-expanded chord phase is exactly

\[
\rho\phi(y+j)+\sigma\phi(y)
=
\frac{\rho+\sigma}{2}(2q_j(y)+aj^2-2c)
+
\frac{\rho-\sigma}{2}j(3a(2y+j)+2b).
\]

Complete-field gap chirps are orthogonal, but the true coefficient carries

\[
1/N_{j q_j(y)},
\]

which depends on the base root \(y\) through the physical score row.
Therefore A01's scalar complete-field orthogonality cannot be inserted after
pretending the row coefficient depends only on \(j\).

The remaining obstruction is the four-row reciprocal-weight coupling.

### 15. Hybrid exact-\(\tau\) / modular-\(W\) energy reaches \(n^{-2}\)

Inside one exact \((p,t)\) cell, fixing one record and exact \(\tau\) fixes the
target outer and inner cubic pair sums.  Each has only \(M^{o(1)}\) binary
representations:

\[
\boxed{\deg_\tau(r)\ll M^\eta.}
\]

For complex record coefficients \(|a_r|\le b_r\le\beta\), total positive mass
\(\mu=\sum b_r\), and **any** secondary label \(\rho\),

\[
\nu(\tau,\rho)
=
\sum_{\Delta T=\tau,\ \rho(r,r')=\rho}
a_r\overline{a_{r'}}
\]

satisfies

\[
\boxed{
\sum_{\tau,\rho}|\nu(\tau,\rho)|^2
\ll M^\eta\beta\mu^3.
}
\]

For genuine conditional atoms \(\beta=n^{-2}\).  Summing the exact \(t\)-cells
for one prime, whose positive masses total at most one, yields

\[
\boxed{
\sum_{t,\tau,\rho}
|\nu_{p,t}(\tau,\rho)|^2
\ll M^\eta n^{-2},
}
\]

in particular for \(\rho=W_\square\bmod p\).

This recovers the entire factor lost by folding \(\tau\) modulo \(p\).

### 16. Exact remaining boundary: the auxiliary zero frequency

Define the hybrid Fourier--Mellin transform

\[
\mathcal H_{p,t,\chi}(\beta)
=
\sum_{\tau,\rho}
\nu_{p,t}(\tau,\rho)\chi(\rho)e(\beta\tau).
\]

Parseval/Mellin gives

\[
\sum_t\int_{\mathbb T}\sum_\chi
|\mathcal H_{p,t,\chi}(\beta)|^2\,d\beta
\ll M^\eta p/n^2
=
n^{o(1)}
\]

at \(p=n^{2-o(1)}\).

But the physical same-level signed coefficient is the single evaluation

\[
\beta=0.
\]

The outer/inner exact \(-\tau,+\tau\) phases cancel there.  An \(L^2(d\beta)\)
bound does not control this point for free.

So the live A02/A01 problem is now precisely:

> transfer the hybrid \(n^{-2}\) energy to the physical \(\beta=0\)
> evaluation, or prove that \(\beta=0\) coherence forces a paid
> shared-root/row-aligned structure.

No further local fibre, positive marker, bounded residue-menu, or generic
dual-hyperbola geometry argument should be restarted.

## NEW DURABLE FILES

- \`notes/a02-fixed-color-centered-second-scale.md\`
- \`checkpoints/a02-fixed-color-centered-second-scale.md\`
- \`notes/a02-fixed-exact-shift-centered-linear-fibre.md\`
- \`checkpoints/a02-fixed-exact-shift-centered-linear-fibre.md\`
- \`notes/a02-scaled-potential-gram-classification.md\`
- \`experiments/a02_scaled_potential_gram.py\`
- \`checkpoints/a02-scaled-potential-gram-classification.md\`
- \`notes/a02-exceptional-gap-direction-sparsity.md\`
- \`checkpoints/a02-exceptional-gap-direction-sparsity.md\`
- \`notes/a02-hybrid-exact-shift-modular-energy.md\`
- \`checkpoints/a02-hybrid-exact-shift-modular-energy.md\`

## UPDATED NEXT — \(\beta=0\) only

Use the full fixed-\(t\) physical record graph before any modular compression.
A fixed outer pair has only \(M^{o(1)}\) inner partners on level \(t\), and
vice versa.  Test whether this almost-matching provenance plus the genuine
row normalization turns \(\beta=0\) coherence into:

1. a target-scale shared-endpoint/shared-pair contribution already paid by
   A05; or
2. a row-aligned rectangle family that A04/A09's near-injective codes can
   count.

Do not replace this by another ambient character/Kloosterman bound.


## 2026-12-02 continuation — two-prime numerator sparsity is false

### 17. The CRT numerator family is complete, not selected

The two-prime fan code
\[
(p_0,p_1,D_{01})
\]
does **not** automatically produce a sparse Fourier-numerator family.

For the two genuine congruences
\[
N=T(V)\equiv C_i=T(U_i)\pmod{p_i},
\qquad q=p_0p_1,
\]
let \(C_\ast\pmod q\) be their CRT target.  The exact Fourier expansion is
\[
1_{N\equiv C_\ast\,(q)}
=
\frac1q\sum_{A\bmod q}e_q(A(N-C_\ast)).
\]

The local mode map
\[
(a_0,a_1)\mapsto A=a_0p_1+a_1p_0\pmod q
\]
is a bijection
\[
\mathbf F_{p_0}\times\mathbf F_{p_1}
\cong \mathbf Z/q\mathbf Z.
\]
After deleting the two local zero modes,
\[
\mathbf F_{p_0}^{\times}\times\mathbf F_{p_1}^{\times}
\cong(\mathbf Z/q\mathbf Z)^\times.
\]

Hence the nonzero two-prime expansion uses the **complete reduced numerator
system**.  Fixing or Hilbert-labeling the achieved resultant difference
\(D_{01}\) does not change this numerator set.

Worse, on the physical solution locus
\[
N-C_\ast\in q\mathbf Z,
\]
so every congruence phase equals one:
\[
e_q(A(N-C_\ast))=1.
\]
The bare two-prime congruence therefore has no residual oscillation on the
actual solutions.

### IMPACT

This corrects the successor after the BMS audit.  The near-injective
\((q,D_{01})\) code is strong physical provenance, but it cannot by itself
repair BMS by "selecting numerators".

A successful two-prime estimate must instead make \(D_{01}\), the centered
\(W_\square\) character, the original root weights, or shared-root data enter
the **phase itself**.

Do not retry:

- scalar/all-numerator BMS;
- a selected-numerator claim derived only from \((q,D_{01})\) near-injectivity;
- a merely vector-valued \(D_{01}\) label with the same BMS kernel.

### NEW DURABLE FILES

- \`notes/a02-two-prime-numerator-density-obstruction.md\`
- \`experiments/a02_two_prime_numerator_density.py\`
- \`checkpoints/a02-two-prime-numerator-density-obstruction.md\`

### UPDATED NEXT

Return to the signed/shared-root side.  The two viable interfaces are now:

1. use
   \[
   \Delta_\square R=D_{01}(V_0)-D_{01}(V_1)
   \]
   inside the centered switching character, so the achieved resultant enters
   the oscillatory phase rather than a passive Hilbert label;
2. use the rich triple fan, where the same inner pair carries an almost
   injective triple of genuine first primes and an absolute six-to-one
   two-resultant code.

Any failure should be converted into the already-classified physical
hyperbola / norm-bank / shared-root degeneracies, not another local marker.


### 18. Resultant + centered phase is an absolute six-to-one star code

For a fixed generic outer pair \(U_0,U_1\), let
\[
D(V)=R(U_0,V)-R(U_1,V)
\]
and
\[
\Phi(V)=3a(y^2+z^2)+2b(y+z)
\]
for an inner pair \(V=(y,z)\).

In symmetric coordinates \(S=y+z,\ R=yz\),
\[
D=A(S)R+B(S),
\qquad
\Phi=3aS^2+2bS-6aR.
\]
If the outer sums satisfy \(s_0\ne s_1\), fixing exact \((D,\Phi)\)
eliminates \(R\) and leaves a genuine cubic in \(S\) with leading
coefficient
\[
-3a(s_0-s_1)\ne0.
\]
Therefore
\[
\boxed{
\#\{V:(D(V),\Phi(V))=(d,\varphi)\}\le6.
}
\]

For nonresonant outer potential increment
\[
\xi=\Phi(U_1)-\Phi(U_0)\ne0
\]
and fixed base \(V_0\),
\[
W_\square(V_0,V)
=
-\xi(\Phi(V)-\Phi(V_0)).
\]
Hence
\[
\boxed{
\#\{V:(D(V),W_\square(V_0,V))=(d,w)\}\le6.
}
\]

A generic rich double fan of size \(n^{2-o(1)}\) therefore has maximal
\(n^{2-o(1)}\) exact support in the **phase-coupled** code
\[
V\mapsto(D(V),W_\square(V_0,V))
\]
for every fixed surviving base \(V_0\).

Also, on the corresponding rectangle,
\[
\Delta_\square R=D(V_0)-D(V_1).
\]

This is the correct replacement for the passive \(D\)-Hilbert label rejected
in Section 17: the resultant coordinate is now coupled directly to the
centered oscillatory phase.

### NEW DURABLE FILES

- \`notes/a02-resultant-centered-star-code.md\`
- \`experiments/a02_resultant_centered_star_code.py\`
- \`checkpoints/a02-resultant-centered-star-code.md\`

### UPDATED NEXT

Use the six-to-one \((D,W_\square)\) star code inside the rich shared-root
expansion.  A coherent centered character can no longer remain on one small
exact resultant-phase menu.  The next calculation should split:

1. bounded exact \(D\)-menu: constant physical fibre, hence negligible;
2. broad \(D\)-motion: combine with A01/A04's two-resultant rich-triple code
   and the identity
   \[
   \Delta_\square R=D(V_0)-D(V_1)
   \]
   before taking absolute values.

Do not revert to all-numerator BMS.


### 19. Resultant--potential cubic surface has hereditary near-diagonal energy

For fixed generic outer pairs \(U_0,U_1\), the inner code
\[
V=(y,z)\mapsto(S,\Phi,D)
\]
with
\[
S=y+z,\qquad
\Phi=3a(y^2+z^2)+2b(y+z),
\qquad
D=R(U_0,V)-R(U_1,V)
\]
lies on the cubic graph
\[
6aD-A(S)C(S)+A(S)\Phi-6aB(S)=0.
\]

When \(s_0\ne s_1\):

- the translation stabilizer is trivial;
- every affine line on the surface has fixed \(S\);
- physical points on a fixed-\(S\) ruling have near-diagonal energy by
  reduction to equality of two sums of two squares.

Therefore the A09/Jing--Wu partition recurrence applies verbatim:
for every physical subset \(X\),
\[
\boxed{
E_+(X)\ll M^\eta |X|^{2+\varepsilon}.
}
\]

On an \(n^{2-o(1)}\) generic rich inner fan this gives
\[
\boxed{
\#\{(\Delta S,\Delta\Phi,\Delta D)\}=n^{4-o(1)}.
}
\]

Appending \(T(V)=P(y)+P(z)\) can only lower collision energy, so
\[
\boxed{
\#\{(\Delta T,\Delta S,\Delta\Phi,\Delta D)\}=n^{4-o(1)}.
}
\]

With fixed nonresonant outer potential increment
\[
W_\square=-\xi\,\Delta\Phi,
\]
equivalently
\[
\boxed{
\#\{(\Delta T,\Delta S,\Delta D,W_\square)\}=n^{4-o(1)}.
}
\]

After standard high-multiplicity trimming, the surviving exact shift
quadruples have only subpower multiplicity.

This simultaneously retains:

1. the exact cubic switching frequency used by the hybrid A02 energy;
2. A07's exact ordinary pair-sum frequency;
3. the achieved resultant difference;
4. the actual centered oscillatory phase.

### NEW DURABLE FILES

- \`notes/a02-resultant-potential-surface-energy.md\`
- \`experiments/a02_resultant_potential_surface.py\`
- \`checkpoints/a02-resultant-potential-surface-energy.md\`

### UPDATED NEXT

The physical switching code is now essentially maximally dispersed.
The only remaining high-value task is a signed **cross-prime row-weight**
estimate on a rich shared-root fan.

Feed the four-coordinate exact difference code into A01/A04/A09.  Any
coherent contribution must align broad exact switching data with broad
genuine prime colors simultaneously; it can no longer be attributed to
repeated \((\Delta T,\Delta S,\Delta D,W_\square)\) labels.


### 20. Fixed outer same-level switching code has absolute fibre at most eight

For fixed outer pairs \(U_0,U_1\), put
\[
a=\Delta s_{\rm outer},\qquad
c=\Delta Q_{\rm outer},\qquad
\Delta=\Delta T_{\rm outer}.
\]
For inner pairs use A02's convention
\[
b=s(V_0)-s(V_1),\qquad
d=Q(V_0)-Q(V_1).
\]

On the live nondegenerate branch \(abc\ne0\), prescribe exact
\[
(b,\Delta_\square R,W_\square).
\]

The pure-cubic identities
\[
6\Delta_\square R
=
abK(h,a,b)+2\Delta(a-b)+3cd,
\]
\[
W_\square=9cd
\]
first fix \(d\), then give at most two values of the base ordinary defect
\(h\).

One \(h\) fixes both inner sums
\[
S_0=s(U_0)-h,\qquad S_1=S_0-b.
\]
Writing \(Q_1=Q_0-d\), the same-level condition
\[
T(V_1)-T(V_0)=\Delta,
\qquad
T=(3SQ-S^3)/2
\]
is linear in \(Q_0\), with coefficient \(-3b\ne0\).  Hence \(Q_0,Q_1\) are
fixed.

Each prescribed pair \((S,Q)\) has at most two ordered endpoint lifts.
Therefore
\[
\boxed{
\#\{(V_0,V_1):
(b,\Delta_\square R,W_\square)=(b_0,D_0,W_0)\}
\le8.
}
\]

This is an absolute algebraic completion theorem on the true scalar-diagonal
slice, stronger than the averaged near-diagonal shift bound.

### NEW DURABLE FILES

- \`notes/a02-fixed-outer-eight-fibre-switching-code.md\`
- \`experiments/a02_fixed_outer_eight_fibre.py\`
- \`checkpoints/a02-fixed-outer-eight-fibre-switching-code.md\`

### UPDATED NEXT

On each fixed generic outer pair, any large same-level switch family must
traverse a comparably large exact set of
\[
(b,\Delta_\square R,W_\square).
\]
The remaining task is therefore entirely cross-prime / reciprocal-row
coherence.  Combine this constant-fibre scalar-diagonal code with the
near-injective prime-triple and two-resultant rich-fan codes before taking
absolute values.


### 21. Arbitrary-level fixed-outer transition code is absolute eight-to-one

A09's arbitrary-level identity
\[
6\Delta_\square R
=
abK(h,a,b)+2a\beta-2b\alpha+3cd
\]
removes the need for the same-level condition.

For fixed generic outer pairs, \(a,c,\alpha\) are fixed.  On \(b\ne0\),
prescribing
\[
(\beta,b,\Delta_\square R,W_\square)
\]
fixes \(d\) through \(W_\square=9cd\), gives at most two base defects \(h\),
then fixes both inner sums and the base inner square sum linearly.
Each \((S,Q)\) has at most two ordered lifts.  Hence
\[
\boxed{\text{fibre}\le8.}
\]

An \(n^{2-o(1)}\) rich fan has \(n^{4-o(1)}\) ordered transitions; the
\(b=0\) branch is only \(n^{3+o(1)}\).  Thus the generic transitions attain
\[
n^{4-o(1)}
\]
distinct exact
\[
(\beta,b,\Delta_\square R,W_\square)
\]
quadruples directly, with no energy theorem.

Durable:
- \`notes/a02-arbitrary-level-eight-fibre-transition-code.md\`
- \`experiments/a02_arbitrary_level_eight_fibre.py\`
- \`checkpoints/a02-arbitrary-level-eight-fibre-transition-code.md\`

### 22. Full genuine rectangle reservoir has a maximal exact master code

Combine Section 21 with A09's hereditary outer moment theorem.

After A09's trimming:

- \(n^{4-o(1)}\) popular generic outer pair-pairs remain;
- every exact outer shift
  \[
  (\alpha,a,c)
  \]
  has only \(n^{o(1)}\) outer realizations;
- every such outer pair has \(n^{2-o(1)}\) common inner neighbors and hence
  \(n^{4-o(1)}\) generic inner transitions.

Therefore the seven-coordinate master code
\[
\boxed{
(\alpha,a,c;\ \beta,b,\Delta_\square R,W_\square)
}
\]
has \(n^{o(1)}\) fibre on a rectangle family of mass
\[
n^{8-o(1)}.
\]
Consequently
\[
\boxed{
\#\operatorname{supp}
(\alpha,a,c;\beta,b,\Delta_\square R,W_\square)
=
n^{8-o(1)}.
}
\]

This is maximal at the eight-root scale.

Durable:
- \`notes/a02-maximal-rectangle-master-code.md\`
- \`checkpoints/a02-maximal-rectangle-master-code.md\`

### 23. Bounded active-row cycles are not a local algebraic discriminator

A05 now forces, under a fixed-power counterexample, one exact
\((p_0,t_0)\) cell with
\[
R_{p_0}(t_0)\ge n^{1+\delta/2-o(1)}
\]
active rows and a dense endpoint-disjoint row graph, hence a bounded cycle.

The **cycle existence by itself is not contradictory**.  A08.17 already
constructs a genuine critical-height cubic family with
\[
R_p(t)=\Theta(n)
\]
generic active rows whose selected witness records have globally distinct
roots.  Its endpoint-disjoint row graph is therefore complete and contains
cycles of every fixed length.

Hence no theorem of the form "one bounded generic active-row cycle forces a
resultant / determinant / secant degeneration" can be correct.

The surviving discriminator is quantitative:

\[
\boxed{
\text{linear active-row scale is attainable; superlinear }
n^{1+\delta/2}
\text{ is the live contradiction target.}
}
\]

### UPDATED NEXT

Stop refining exact physical fibres and stop searching for a local bounded
cycle identity.

The highest-value A02 target is now the **superlinear active-row theorem**:
use the physical cubic two-root provenance, exact carry, and genuine prime
row normalization to rule out
\[
R_p(t)\ge n^{1+\varepsilon}
\]
at critical height, or at least rule out the A05 dense endpoint-disjoint
row graph at that scale.

Any new argument must distinguish A08.17's sharp linear complete-row graph
from the hypothetical superlinear cell.


### 24. Lifted cubic score strip: exact arithmetic form of the active-row theorem

For every cleaned root write
\[
P(x)=r_x+p q_x,\qquad 0\le r_x<p,
\]
and \(Z_x=(r_x,q_x)\).

Every nonzero chord score has a unique code
\[
P(x)-P(y)=g+pk,\qquad 1\le g\le p-1.
\]
Then for \(t=pL\),
\[
C_g(pL)=\sum_k m_p(g,k)m_p(g,k-L),
\]
and
\[
R_p(pL)
=
\#\{g:\exists k,\ (g,k),(g,k-L)\text{ are physical chord scores}\}.
\]

Moreover
\[
(g,k)=Z_x-Z_y+\varepsilon_{xy}(p,-1),
\qquad \varepsilon_{xy}\in\{0,1\}.
\]
Thus two same-row chords with exact carry \(pL\) satisfy
\[
\boxed{
Z_x-Z_y-Z_z+Z_w=(mp,L-m),
\qquad m\in\{-1,0,1\}.
}
\]

Hence A05's hypothetical
\[
R_{p_0}(t_0)\ge n^{1+\delta/2-o(1)}
\]
forces one fixed target vector on one \(n\)-point lifted cubic graph to carry
that many distinct folded horizontal chord-difference classes.

Durable:
- \`notes/a02-lifted-cubic-score-strip.md\`
- \`experiments/a02_lifted_cubic_score_strip.py\`
- \`checkpoints/a02-lifted-cubic-score-strip.md\`

### 25. The first prime is forced entirely into the reduced primitive determinant

Absorbing A07's normal form
\[
\tau=sa-rb,
\]
the sectors \(p\mid s\), \(p\mid r\), and (after \(p\nmid sr\))
\(p\mid a,b\) each cost only \(M^\eta n\) on the genuine first-prime scale.

Thus every superlinear surviving level may assume
\[
p\nmid srab.
\]

Writing
\[
s=gs_0,\ r=gr_0,\ a=ha_0,\ b=hb_0,
\]
A07 gives
\[
s_0a_0-r_0b_0=\tau/(gh).
\]
Since \(p\nmid gh\) and \(p\mid\tau\),
\[
\boxed{
p\mid s_0a_0-r_0b_0,
\qquad
p\nmid s_0r_0a_0b_0.
}
\]

So the primitive matrix
\[
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
\]
has nonzero integer determinant, rank one modulo the genuine first prime,
and all four entries units.  The first prime cannot hide in pair-sum,
cofactor, or derivative-conductor factors.

Durable:
- \`notes/a02-first-prime-reduced-determinant.md\`
- \`experiments/a02_first_prime_reduced_determinant.py\`
- \`checkpoints/a02-first-prime-reduced-determinant.md\`

### 26. Fixed pair-sum fibres are divisor-sized off one paid resonance

For one depressed nonzero level and pair sums
\[
s=x+w,\qquad r=y+z,
\]
internal differences \(u=x-w,\ v=y-z\) satisfy
\[
3su^2-3rv^2
=
4\tau-s(s^2+4\kappa)+r(r^2+4\kappa).
\]

If the right side is nonzero, the uniform quadratic-norm theorem gives only
\(M^{o(1)}\) completions for fixed \((\tau,s,r)\).

If it vanishes,
\[
4\tau=(s-r)(s^2+sr+r^2+4\kappa),
\]
so \(s-r\mid4\tau\) and there are only \(M^{o(1)}\) resonant \((s,r)\).
Each such fibre has at most \(2n\) actual records, so the entire zero-norm
sector costs \(M^{o(1)}n\).

Therefore
\[
m_\tau
\ll
M^{o(1)}
\bigl(
n+|\mathcal P_\tau|
\bigr),
\]
where \(\mathcal P_\tau\) is the nonresonant realized pair-sum support.

A superlinear bad level / active-row witness family thus forces a
superlinear number of distinct nonresonant pair-sum pairs \((s,r)\).

Durable:
- \`notes/a02-pair-sum-plane-fibres.md\`
- \`experiments/a02_pair_sum_plane_fibres.py\`
- \`checkpoints/a02-pair-sum-plane-fibres.md\`

### UPDATED NEXT

The live A02 object is now two-dimensional:

> count the large nonresonant \((s,r)\)-support on one fixed nonzero level
> when every physical completion is a \(p\)-unit primitive matrix whose
> fixed integer determinant is divisible by the genuine large first prime.

Internal pair differences are only divisor-sized fibres and should no longer
be treated as free variables.

The next attack is a congruence-restricted determinant/incidence theorem on
the \((s,r)\)-plane, retaining the physical quadratic-norm completion.
