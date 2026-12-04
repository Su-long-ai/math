# Actual prime-name Haar pays every fixed even Schatten moment

Date: 2026-12-04.

This extends
\`support-actual-prime-name-haar-s4-codegree.md\`.
The conclusion is a uniform fixed-\(k\) cycle-codegree theorem for the
genuine record-dependent prime vectors.  It still gives an auxiliary
signed upper, not a scalar lower.

## 1. Setup

Fix one exact nonzero \(t\)-roster and its retained genuine marked pair
graph.  For every edge \(e=(E,F)\), choose one actual admissible secant
vector

\[
 \mathbf q(e)=(q_1(e),\ldots,q_J(e))
\]

at the common global labels \(\lambda_1,\ldots,\lambda_J\), exactly as in
the current unconditional supplier.

Let \(J_0\) be a fixed CRT threshold: any \(J_0\) distinct genuine slot
primes at the supplier's bank scale, together with their distinct labels,
determine the exact rational secant of the marked edge.

For a fixed integer \(k\ge2\), let \(\mathcal P^{\rm even}_{2k}\) be the
finite set of set partitions of \(2k\) labelled positions into blocks of
even cardinality, and put

\[
                         B_k=|\mathcal P^{\rm even}_{2k}|.
\]

Run the supplier with

\[
                         J\ge B_k(J_0+2).                               \tag{1}
\]

This is legal for every fixed \(k\), since the supplier permits arbitrary
fixed \(J\).

Assign independent Rademacher signs \(\varepsilon_{j,q}\) to every
slot/prime pair and define

\[
                         \omega(E,F)
                           =\prod_{j=1}^J
                              \varepsilon_{j,q_j(E,F)}.                  \tag{2}
\]

## 2. Haar survival on a \(2k\)-cycle is an even partition in every slot

Expand the trace of \((KK^*)^k\).  Its physical edge word is an alternating
closed chain with \(2k\) edge positions,

\[
 E_1F_1,\ E_2F_1,\ E_2F_2,\ldots,
 E_kF_k,\ E_1F_k.                                                        \tag{3}
\]

For one slot \(j\), Haar expectation is nonzero if and only if each prime
name among the \(2k\) positions occurs an even number of times.  Equivalently
the equality classes of the slot-\(j\) names form an element of
\(\mathcal P^{\rm even}_{2k}\).

Choose one canonical even partition when additional accidental equalities
make several descriptions possible.  By (1), at least \(J_0+2\) labels
share one common even partition \(\pi\).

There are only \(B_k^J=O_{k,J}(1)\) partition words, absorbed into
\(L=M^{o(1)}\).

## 3. Root the cycle at the last column vertex

Fix all physical vertices in (3) except \(F_k\).  The only two edge
positions whose prime names remain unknown are

\[
                         e_L=(E_k,F_k),\qquad
                         e_R=(E_1,F_k).                                 \tag{4}
\]

Consider the common even partition \(\pi\) on the large label subset.

### Case A: an unknown edge shares a block with a known edge

Suppose the block of \(e_L\) or \(e_R\) contains at least one of the
\(2k-2\) already fixed edge positions.  Choose one such unknown edge and
one fixed representative edge in its block by a deterministic convention.

For every retained label \(j\), the prime name of that unknown edge equals
the already known prime name on the representative fixed edge.  Across
different \(j\)'s these primes are distinct because they belong to one
actual fixed edge vector.

Using any \(J_0\) of the labels, the actual congruences on the unknown edge
therefore cross the exact secant height.  CRT determines its exact rational
secant, and the nonvertical exact line receiver leaves only \(L\) physical
possibilities for \(F_k\).

### Case B: neither unknown edge shares a block with a known edge

Every block has even cardinality and there are only two unknown positions.
Therefore the two positions in (4) must form one two-element block:

\[
                   q_j(E_k,F_k)=q_j(E_1,F_k).                           \tag{5}
\]

The common prime divides the known cleared projection difference of the two
fixed adjacent row vertices:

\[
 N_j(E_k,E_1)
 =
 Q_{E_k}d_{E_1}-Q_{E_1}d_{E_k}
 +\lambda_jd_{E_k}d_{E_1}(d_{E_k}-d_{E_1}).                             \tag{6}
\]

If the two exact moment points are distinct, (6) is nonzero for all but at
most one label.  For the remaining \(J_0\) labels, the common names have
only \(L\) possible tuples by divisor enumeration of the known
polynomial-height integers \(N_j\).

For each enumerated tuple, apply the actual congruences on either unknown
edge.  The primes are distinct across the chosen labels on that edge, so
CRT fixes its exact secant and the exact line receiver leaves \(L\) choices
for \(F_k\).

Thus Case B also has rooted fibre \(L\).

## 4. Exact-adjacent-moment diagonal

If the adjacent fixed rows \(E_k,E_1\) have the same exact moment point,
Case B supplies no nonzero integer (6).  Sum this diagonal directly instead
of applying the rooted theorem.

At a fixed nonzero \(t\), one exact moment point has only \(L\) physical
row lifts.  Hence among \(U\) source-row vertices there are only \(LU\)
ordered choices for \((E_k,E_1)\) on this diagonal.  The remaining
\(2k-2\) physical vertices are unrestricted, giving at most

\[
                              L U^{2k-1}                                 \tag{7}
\]

closed vertex tuples.

This is exactly the target moment scale.

## 5. General rooted cycle codegree

Outside (7), §§2--3 prove:

\[
 \boxed{
 \begin{minipage}{0.86\linewidth}
 For every fixed \(k\), after fixing any \(2k-1\) vertices of an
 alternating \(2k\)-cycle with distinct adjacent source moment points,
 only \(M^{o(1)}\) choices of the final physical vertex can survive the
 actual-prime-name Haar expectation.
 \end{minipage}
 }                                                                      \tag{8}
\]

The proof uses the names precisely where they occur on the actual edges.
No short global menu is introduced.

## 6. Schatten consequence

Let the retained marked graph use at most \(U\) row vertices on each side
and put

\[
 K_\varepsilon(E,F)=a_{EF}\omega(E,F),
 \qquad |a_{EF}|\le A,
\]

where \(a_{EF}\) may include deterministic unit phases and, after ordinary
dyadic localization, the genuine comparable original row weights.

The \(2k\)-th Schatten moment is the sum over the alternating closed chains
(3).  Haar-average first.  By (8), fixing \(2k-1\) vertices leaves only
\(L\) choices for the last one; by (7) the exact-adjacent-moment diagonal
has the same total order.  Therefore

\[
 \boxed{
   \mathbb E_\varepsilon
      \|K_\varepsilon\|_{S_{2k}}^{2k}
      \le
      L\,A^{2k}U^{2k-1}.
 }                                                                      \tag{9}
\]

Hence some single actual-name sign assignment satisfies

\[
 \boxed{
   \|K_\varepsilon\|_{S_{2k}}
      \le
      L\,A\,U^{1-\frac1{2k}}.
 }                                                                      \tag{10}
\]

Against the unsigned complete-square operator scale \(AU\), this is the
fixed-power saving

\[
                              U^{-1/(2k)+o(1)}.                           \tag{11}
\]

For \(k=2\), (9)--(11) recover the audited \(S_4\) theorem.

## 7. Interpretation

The key entropy fact is not a small codebook.  A dense hard roster uses
\(U^{1-o(1)}\) different exact secants and actual prime vectors.

Instead, the code has **high even-moment expansion**:

> every Haar-surviving closed word forces a positive fraction of the fixed
> projection slots to reuse one common equality pattern; those repeated
> true names either expose a known CRT modulus or are divisors of one known
> physical projection difference.

The fourth and higher moments are therefore paid by the actual code
geometry itself.

## 8. Remaining bridge

The auxiliary signs (2) are not the old native B09 character and are not
present in the original positive scalar count.  Thus (9) is a strong
operator upper but not, by itself, a contradiction to scalar positivity.

The exact remaining task is to place this actual-name Haar code inside a
physical positive-to-signed transfer, or to intertwine it with an existing
B09/rational-Haar block without introducing an independent second gain.

The unrestricted scalar eighth remains OPEN.
