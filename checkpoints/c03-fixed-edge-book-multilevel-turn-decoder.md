# C03 checkpoint 36 — a fixed-edge return book is a multi-level three-edge path family with near-injective exact turn code

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED structural reduction / multi-level extension of the B03 path decoder. Scalar eighth remains OPEN.

C01's prefix-load dichotomy reduces the only remaining carrier-replication obstruction to a power-large **fixed crossed-edge return book**.

Fix the repeated physical crossed edge
\[
e_*.
\]
Every common-boundary four-edge word containing \(e_*\) may be cut at \(e_*\); the complementary three edges form a physical length-three return arm between the two graph endpoints of \(e_*\).

B03 checkpoint 04 proves that a clean fixed-length path is \(M^{o(1)}\)-determined by its exact consecutive turn vector, under the notation \(t_i\in\{\pm t\}\). The proof never uses equality of the absolute levels. It only uses that the edge levels are **fixed nonzero integers**.

Therefore the same decoder applies verbatim to the present multi-level B04 return arms:

\[
\boxed{
(t_1,t_2,t_3,D_1,D_2)
\Longrightarrow
M^{o(1)}
\text{ clean physical three-edge return arms}.
}
\]

Consequently a power-large fixed-edge book cannot be caused by repeated realization of one exact multi-level turn code. After the usual root-reuse split, it must spread over polynomially many distinct exact level/turn vectors.

This is the correct interface from the C01 fixed-edge book into B03's hypersurface / invariant machinery.

## 1. Fixed-edge book equals fixed-boundary three-edge arms

Let one common-boundary B04 word be
\[
\mathcal C=(e_*,e_1,e_2,e_3)
\]
with orientations absorbed into the ordered traversal.

The graph word is closed. Removing \(e_*\) leaves
\[
\boxed{
\mathcal P=(e_1,e_2,e_3)
}
\tag{1}
\]
joining the terminal graph root of \(e_*\) back to its initial graph root.

Since \(e_*\) is physically fixed throughout the high-load branch, every \(\mathcal P\) has the same ordered graph boundary.

Thus the high-load branch is exactly a weighted family of three-edge return arms.

All original labels remain attached:

- each edge's exact crossed level;
- original score rows;
- first-prime provenance;
- B09/A02/B03 decorations;
- reciprocal row weight.

## 2. Multi-level version of the B03 decoder

Write the path edges as
\[
e_i=(X_{i-1},X_i,c_i,d_i),
\qquad i=1,2,3,
\]
with fixed nonzero exact levels
\[
\boxed{
P(X_{i-1})-P(X_i)-P(c_i)+P(d_i)=t_i.
}
\tag{2}
\]

No relation among \(t_1,t_2,t_3\) is assumed.

Define the consecutive exact turns
\[
\boxed{
D_1=P(d_1)-P(c_2),
\qquad
D_2=P(d_2)-P(c_3).
}
\tag{3}
\]

Assume the clean path chart used by B03:

- all relevant physical roots are distinct;
- the turn differences \(D_1,D_2\) are nonzero;
- every binary cubic difference appearing below is nonzero.

Use the uniform binary cubic-difference fibre
\[
\#\{(u,v)\in A^2:P(u)-P(v)=L\}
\le M^{o(1)}
\tag{4}
\]
for every fixed nonzero polynomial-height integer \(L\).

### Inner companions

Fix
\[
(t_1,t_2,t_3,D_1,D_2).
\]

From (3), (4) gives only \(M^{o(1)}\) choices for
\[
(d_1,c_2),
\qquad
(d_2,c_3).
\tag{5}
\]

### Middle graph edge

Now \(c_2,d_2\) are fixed up to \(M^{o(1)}\).

Equation (2) for \(i=2\) fixes
\[
P(X_1)-P(X_2)
=
t_2+P(c_2)-P(d_2).
\tag{6}
\]

On the clean chart the right side is nonzero, so
\[
(X_1,X_2)
\]
has only \(M^{o(1)}\) choices.

### First boundary edge

With \(X_1,d_1\) known, the first level equation gives
\[
P(X_0)-P(c_1)
=
t_1+P(X_1)-P(d_1).
\tag{7}
\]
Again the right side is nonzero on the clean chart, so
\[
(X_0,c_1)
\]
has only \(M^{o(1)}\) choices.

### Last boundary edge

With \(X_2,c_3\) known,
\[
P(d_3)-P(X_3)
=
t_3-P(X_2)+P(c_3),
\tag{8}
\]
hence
\[
(d_3,X_3)
\]
has only \(M^{o(1)}\) choices.

Combining the fixed number of divisor fibres,
\[
\boxed{
\#\{\mathcal P:
(t_1,t_2,t_3,D_1,D_2)
\text{ fixed}\}
\le M^{o(1)}.
}
\tag{9}
\]

The fixed boundary inherited from \(e_*\) only decreases this fibre.

## 3. Why the \(\{\pm t\}\) restriction was inessential

The original B03 checkpoint wrote
\[
t_i\in\{t,-t\}
\]
because it was applied to one native A05 exact-level cycle.

Inspecting the proof shows that no step uses:

- \(t_1=t_3\);
- \(|t_i|=|t_j|\);
- alternating signs;
- one common exact level.

Each \(t_i\) occurs only as a fixed additive constant in (6)--(8).

Therefore (9) is a genuine theorem for arbitrary fixed nonzero multi-level vectors.

This is exactly the C01/C02 crossed-book situation.

## 4. Consequence for a high-load fixed-edge book

Let
\[
\mathscr B(e_*)
\]
be the clean three-edge arms obtained from all common-boundary words containing \(e_*\).

For one exact code
\[
\mathfrak c
=
(t_1,t_2,t_3,D_1,D_2),
\]
let
\[
\mathscr B_{\mathfrak c}(e_*)
\]
be the corresponding subfamily.

Equation (9) gives
\[
\boxed{
|\mathscr B_{\mathfrak c}(e_*)|
\le M^{o(1)}.
}
\tag{10}
\]

Hence an unweighted book of size
\[
n^{\rho-o(1)}
\]
contains
\[
n^{\rho-o(1)}
\]
distinct exact multi-level turn codes.

For the weighted C01 book, the same conclusion applies after the standard dyadic localization of the reciprocal row populations and of the finite role/orientation labels: a fixed-power excess cannot be hidden in one exact code fibre.

## 5. Interaction with graph-gap Fourier

C05's graph-gap projector is genuine on every closed word:
\[
\sum_i\varepsilon_i r_i=0.
\]

On a fixed-edge book, however, deleting \(e_*\) gives a fixed graph boundary, so the total graph-gap of every complementary arm is the same:
\[
\sum_{i=1}^3\varepsilon_i r_i=-\varepsilon_*r_*.
\]

Thus the **total** graph-gap Fourier coordinate does not distinguish the return arms in the book.

This explains why checkpoint 36 needs the internal exact turn vector rather than another global gap transform.

## 6. Root-reuse branch

Equation (9) is a clean-path theorem.

If a power-large fraction of the fixed-edge book violates cleanliness, then the high load is concentrated on:

- a repeated internal graph root;
- an extra companion-root collision;
- or a zero turn / zero binary-difference lane.

These are precisely rooted/shared-root concentration branches already separated in A05/C01.

Thus the fixed-edge book has the exact dichotomy:

\[
\boxed{
\begin{array}{l}
\text{clean branch: many distinct multi-level turn codes};\\
\text{nonclean branch: rooted/shared-root concentration}.
\end{array}
}
\tag{11}
\]

No diffuse third mechanism remains.

## 7. Exact successor

The next theorem should not try to bound the book by positive multiplicity alone.

On the clean branch, the correct question is:

> for one exact return invariant \(J\) — first use the B04 multi-level voltage or canonical return multiplier — does
> \[
> J=\lambda
> \]
> pull back to a nonzero bounded-degree equation in the multi-level turn code
> \[
> (t_1,t_2,t_3,D_1,D_2)
> \]
> on every nonexceptional component?

If yes, the near-injective code (9) converts a power-large fixed-edge book into polynomially many genuinely different return invariant values.

If the invariant equation vanishes identically on one code component, that component is the exact exceptional successor to classify.

## 8. Verdict

**PROVED:** the fixed-edge book is a fixed-boundary length-three return-path family.

**PROVED:** the B03 exact turn decoder extends to arbitrary fixed multi-level vectors.

**FIBRE:** one exact \((t_1,t_2,t_3,D_1,D_2)\) code has only \(M^{o(1)}\) clean arms.

**NEXT:** force variation of a genuine non-coboundary return invariant across these distinct codes.
