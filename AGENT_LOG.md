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

The live residual exposed by checkpoints 4--5 is now a weighted projection
problem, not an algebraic resonance.

For fixed nonresonant shift \((\tau,\alpha,\beta)\) and fixed resultant
difference \(D\), the shifted normal form is an explicit surface
\[
Aq+Bt+H(h)=0,
\]
where \(A,B\ne0\) and \(H\) is cubic.

Immediate successor:

1. use the repository's global \((t,h,q)\) collision budget to quantify how
   many distinct shift triples are forced by the \(n^{4-o(1)}\) popular
   colored outer pairs;
2. test the exact cubic surface against existing two-phase moment tools;
3. search external literature only for a weighted theorem that applies to
   this precise cubic graph / sparse occupied-cell projection.

Do not return to generic multiplicative energy, generic BSG, or generic
zero-locus incidence: those avenues are already resolved or rejected.
