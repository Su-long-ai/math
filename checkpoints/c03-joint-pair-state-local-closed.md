# Checkpoint — C03 joint pair-state local geometry is fully closed

**Date:** 2026-12-04  
**Branch:** \`research/c03-r1-common-component-classification-20261204\`  
**Main scalar eighth:** OPEN on global support/correlation, not on local pair-state degree.

The corrected C03 spectral frontier distinguishes two issues:

1. **local joint \((H,\nu)\) pair-state fibre** for fixed physical source/prefix;
2. **global off-diagonal group-parallelogram support/correlation** after all
   centers, outer rows, and exact codes are allowed to vary.

The first issue is now closed on every live algebraic branch.

## 1. Generic pair-state fibre

C03 checkpoint 49 proves that for two fixed source/boundary port states, the
target-companion joint equations

- voltage sum \(H\);
- B09 quotient phase \(\nu\);

are degree-\(\le5\) and degree-\(\le4\) curves.  Off a common component,
Bézout gives absolute fibre.

## 2. Common-component classification

C03 checkpoint 50 lists four possible mechanisms.

### Constant-phase critical reflection

Already bounded by a constant number of source chords for one boundary.

### Identical same-gap/same-score/boundary port

This is the same-port / same-code diagonal.

### Regular--regular R1

Closed by:

- \`notes/c03-r1-regular-common-component-elimination.md\`;
- \`notes/c03-r1-phase-cancellation-terminal.md\`.

Away from the explicit phase-cancellation divisor, the only live residue
pattern is
\[
c_2=-c_1,\qquad
z_2=-z_1,\qquad
16\kappa+21z_1^2=0,
\]
hence \(O(1)\) residue states for fixed \(p,\kappa\).

On the phase-cancellation divisor, exact Möbius elimination forces every
candidate into the already-separated reflected lane
\[
E(c,z)=0.
\]

Thus there is no positive-dimensional regular R1 fibre.

### Reflected--reflected

Closed by
\`notes/c03-reflected-pair-state-cubic-terminal.md\`.

Fixing the first reflected port, the second gap \(j_2\) obeys the genuine
cubic
\[
\begin{aligned}
0={}&
-3j_1j_2^3\\
&+
(-2j_1^2+3j_1y_1+9y_1^2+3\kappa)j_2^2\\
&+
j_1(2j_1+3y_1)^2j_2
+
j_1^2(2j_1+3y_1)^2.
\end{aligned}
\]
Hence at most three off-diagonal partner gaps occur; the voltage relation
then determines the rest of the second port.

## 3. Final local theorem

For every good bank prime and every fixed live source/prefix pair,
\[
\boxed{
(H,\nu)\text{ prescribed}
\Longrightarrow
M^{o(1)}
\text{ physical target companion pairs}.
}
\]

No \(n\)- or \(p\)-scale common-component exception remains.

## 4. What remains open

This does **not** close the full spectral fourth moment.

C03 checkpoint 63 correctly observes that complete group parallelograms
\[
\ell_1\ell_2=\ell_3\ell_4
\]
can use four distinct outer states and four distinct centers.  Local degree
one is compatible with joint label support on a graph
\[
\nu=f(H).
\]

Therefore future work should not seek another local invariant/fibre theorem.

The live object is the **global code-off-diagonal parallelogram**, with the
generic exact code
\[
c=(L,L',J)
\]
already near-atomic and \(L^2\)-delocalized.

A valid successor must prove one of:

1. three generic exact codes plus the group parallelogram determine the
   fourth code/edge with subpower multiplicity;
2. a heavy code-off-diagonal parallelogram family forces a bounded-degree
   algebraic relation between the two joint coordinates;
3. global cross-row Bessel/large-sieve expansion of the one-port image
   measures.

Local pair-state geometry is no longer the bottleneck.
