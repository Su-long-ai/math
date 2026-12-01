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
