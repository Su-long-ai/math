# A global prime coloring converts slot Haar into one rational-prime Haar

Date: 2026-12-04.

The actual-name Schatten theorem was first stated using independent signs
\(\varepsilon_{j,q}\) indexed by both projection slot and rational prime.
This note removes that formal extra slot index on a constant fraction of the
same original weighted corpus.

After one global extraction, a rational prime itself determines its slot.
The edge sign is then one ordinary rational-prime quadratic Haar character
evaluated on the genuine squarefree divisor packet

\[
                         Q_{\rm code}(e)=\prod_{j=1}^Jq_j(e).
\]

This still does **not** identify the code packet with the literal B09
rational checkerboard value, but it puts the entropy upper in the same
rational-prime character category.

## 1. Start from one genuine selected vector per edge

Use the unconditional full-exponent secant corpus and the globally fixed
ordered projection tuple

\[
                         (\lambda_1,\ldots,\lambda_J).
\]

For each retained original edge \(e\), choose one actual admissible vector

\[
                         (q_1(e),\ldots,q_J(e)).
\]

The current supplier guarantees that the \(J\) names are pairwise distinct
on every edge.

This deterministic selection does not multiply the original edge weight:
each physical edge remains present once.

## 2. Randomly color the rational primes once, globally

Independently assign every prime in the relevant bank one color in

\[
                         \{1,\ldots,J\}
\]

with uniform probability.  Keep an edge \(e\) exactly when

\[
                         {\rm col}(q_j(e))=j
                         \qquad(1\le j\le J).                            \tag{1}
\]

Because the names on one edge are distinct, the \(J\) color conditions are
independent and

\[
                         \Pr[e\text{ survives}]=J^{-J}.                  \tag{2}
\]

Let \(w(e)\ge0\) be the genuine original edge weight, including any already
fixed dyadic reciprocal-row normalization.  By linearity,

\[
 \mathbb E_{\rm col}
   \sum_{e\ {\rm survives}}w(e)
 =
 J^{-J}\sum_e w(e).                                                      \tag{3}
\]

Therefore one **single global coloring**, chosen independently of the later
Haar signs, retains at least

\[
                         J^{-J}\sum_e w(e)                               \tag{4}
\]

of the original marked mass.

Since \(J\) is fixed, \(J^J\) is an allowed constant and is absorbed into
\(L=M^{o(1)}\).  No edge-dependent recoloring is used.

Fix such a coloring from now on.

## 3. Projection order is now encoded by the prime itself

On the retained corpus,

\[
              q_j(e)\in\mathcal P_j
              :=\{q:{\rm col}(q)=j\}.                                   \tag{5}
\]

The color classes \(\mathcal P_j\) are disjoint.  Thus if the same rational
prime occurs on two retained edges, it necessarily occurs in the **same
projection slot** on both edges.

The global order
\((\lambda_1,\ldots,\lambda_J)\) has not been permuted.  Condition (1)
only deletes edges.

This is exactly the property needed to remove the formal slot index from
the Haar system.

## 4. One genuine squarefree code packet

Define

\[
 \boxed{
     Q_{\rm code}(e)
       =\prod_{j=1}^J q_j(e).
 }                                                                      \tag{6}
\]

It is a squarefree positive integer because the names on the edge are
distinct.  It has polynomial height for fixed \(J\), and every prime factor
is a genuine name attached by the original secant supplier.

Let \(\chi\) be one random quadratic character of the rational squareclass
group: choose independent Rademacher signs \(\chi(q)\) on rational primes
and extend multiplicatively modulo squares.

Then

\[
 \boxed{
   \chi(Q_{\rm code}(e))
       =\prod_{j=1}^J\chi(q_j(e)).
 }                                                                      \tag{7}
\]

Because of the disjoint color classes (5), the family of random variables

\[
                         \{\chi(q):q\in\mathcal P_j\}
\]

for different \(j\)'s is independent, and no prime can migrate between
projection slots.

Consequently all slotwise Haar parity arguments in
\`support-prime-name-haar-near-sqr-root-operator.md\`
apply verbatim with the **single** edge sign (7).

## 5. Exact equivalence of even-moment survival

For a \(2k\)-edge closed word, rational Haar gives

\[
 \mathbb E_\chi
   \prod_{r=1}^{2k}\chi(Q_{\rm code}(e_r))\ne0
\]

if and only if every rational prime appears an even number of times in the
total packet product.

By (5), each prime belongs to one and only one slot color.  Hence this is
equivalent to saying that for every slot \(j\), the \(2k\) true names

\[
                         q_j(e_1),\ldots,q_j(e_{2k})
\]

have even multiplicities.

Thus the common-even-partition proof and its CRT exactification are
unchanged.  On a \(U\)-row hard roster, for every fixed \(k\),

\[
 \boxed{
 \mathbb E_\chi
   \|K_\chi\|_{S_{2k}}^{2k}
   \le
   L\,A^{2k}U^{k+1},
 }                                                                      \tag{8}
\]

for

\[
                         K_\chi(E,F)
                          =a_{EF}\chi(Q_{\rm code}(E,F)),
 \qquad |a_{EF}|\le A.
\]

Therefore for every fixed \(\epsilon>0\), after choosing fixed \(k,J\),

\[
 \boxed{
   \|K_\chi\|_{2\to2}
      \le
      L_\epsilon A U^{1/2+\epsilon}
 }                                                                      \tag{9}
\]

for at least one **single rational-prime quadratic Haar character**.

## 6. Why the coloring is not a prime menu

The color classes may each contain polynomially many primes.  No prime
identity is predicted from a shorter prefix, and the occupied
\(Q_{\rm code}\)'s remain polynomially numerous on a dense hard roster.

The coloring only records which projection slot a prime is allowed to
serve on the retained constant-fraction corpus.

It is therefore an entropy-preserving extraction, not a support
compression.

## 7. Remaining physical gap

The code integer \(Q_{\rm code}(e)\) is a genuine divisor packet selected
from the actual projector names.  It is not yet proved to be the squareclass
of the literal B09/checkerboard rational value, nor to occur as the same
rational-Haar coordinate in the original positive-to-signed lower.

So (9) removes the artificial **character type** mismatch:

\[
 \text{slot-indexed formal Haar}
 \quad\longrightarrow\quad
 \text{one ordinary rational-prime Haar}.
\]

The remaining mismatch is the **physical observable**:
\(Q_{\rm code}\) versus the existing literal rational checkerboard /
native-B09 quantities.

That is a narrower intertwining problem.

The unrestricted scalar eighth remains OPEN.
