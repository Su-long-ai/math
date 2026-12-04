# Actual prime-name Haar gives near-square-root operator scale at every hard roster

Date: 2026-12-04.

This strengthens the earlier rooted-cycle estimate in
\`support-actual-prime-name-haar-all-even-schatten.md\`.
The stronger observation is that one common even equality partition across
enough projection slots forces **equality of exact secants block by block**.
The resulting moment count has the same \(U^{k+1}\) exponent as an
independently signed dense random matrix, up to \(M^{o(1)}\).

The signs remain an auxiliary entropy Haar ensemble on genuine prime names;
the positive-to-signed bridge is still open.

## 1. Exact secant equality from a common prime-name subvector

Use one exact nonzero \(t\)-roster of \(U\) true private rows after removing
the already-paid edges with undefined projective secant.  For each retained
edge \(e\), choose one genuine vector

\[
 \mathbf q(e)=(q_1(e),\ldots,q_J(e))
\]

at the common global labels \(\lambda_1,\ldots,\lambda_J\).

Let \(J_0\) be the fixed CRT threshold.  If two retained edges \(e,e'\)
satisfy

\[
                         q_j(e)=q_j(e')
 \qquad(j\in S),                                                         \tag{1}
\]

for a set \(S\) of at least \(J_0\) labels, then

\[
 \boxed{
                         s(e)=s(e')
 }                                                                      \tag{2}
\]

as exact rational secants.

Indeed, on every edge in (1),

\[
                         s(e)\equiv-\lambda_j\pmod{q_j(e)}
\]

with the denominator a unit, the primes are distinct across \(j\) on each
edge, and their product over \(S\) exceeds the characteristic-zero
numerator/denominator height.  Both rational secants therefore reconstruct
from the same CRT data.

No prime name is counted or predicted here; (2) is a consequence
**conditional on an equality pattern which Haar orthogonality itself
forces**.

## 2. Haar survival forces a common even partition on many slots

Fix \(k\ge2\).  Let

\[
 B_k
 =
 \#\{\text{set partitions of \(2k\) labelled positions into even blocks}\}.
\]

Run the existing supplier with the fixed number

\[
                              J\ge B_kJ_0.                               \tag{3}
\]

Assign independent signs \(\varepsilon_{j,q}\) and put

\[
                         \omega(e)
                            =\prod_{j=1}^J\varepsilon_{j,q_j(e)}.        \tag{4}
\]

In the \(2k\)-th Schatten expansion, a closed alternating word has \(2k\)
edge positions.  For one slot \(j\), the Haar expectation survives if and
only if the equality classes of the \(2k\) prime names all have even size.
Choose the exact equality partition; it is one of the \(B_k\) possibilities.

By pigeonhole, at least \(J_0\) labels share one identical even partition
\(\pi\).

For every block \(B\in\pi\), all edge positions in \(B\) have the same prime
at every one of these \(J_0\) labels.  By §1,

\[
 \boxed{
    \text{all physical edges in one block of \(\pi\) have the same exact
    secant slope.}
 }                                                                      \tag{5}
\]

The partition has at most \(k\) blocks because every block has size at
least two.

Thus every Haar-surviving \(2k\)-edge word admits a partition into at most
\(k\) slope classes, each occurring an even number of times.

Different partition blocks are allowed to have accidentally equal exact
slopes; that only reduces the number of effective classes and helps the
count.

## 3. A fixed exact slope has subpower rooted degree

For a true row \(E=(d_E,\rho_E)\) and a fixed exact rational slope \(s\),
every neighbour \(F\) with secant \(s\) lies on the unique affine line

\[
                 \rho=s\,d+\bigl(\rho_E-sd_E\bigr).
\]

The exact line receiver in the unconditional secant theorem gives

\[
 \boxed{
        \#\{F:s(E,F)=s\}\le L=M^{o(1)}.
 }                                                                      \tag{6}
\]

This includes multiplicities of distinct physical rows at one exact moment
point inside the same line.  Edges whose secant itself is undefined were
removed in the standard paid diagonal before the marked source.

## 4. Count a closed word with a fixed even partition

Fix one even partition \(\pi\) with \(b\le k\) blocks and traverse an
alternating closed \(2k\)-edge word in cyclic order.

- Choose the initial physical vertex in at most \(U\) ways.
- At the **first occurrence** of each of the \(b\) partition blocks, its
  slope has not yet been determined.  Bound the next vertex crudely by
  \(U\) choices; this fixes the exact slope of that block.
- At every later occurrence of the same block, the exact slope is already
  fixed.  From the current vertex, (6) leaves only \(L\) possible next
  vertices.

Ignoring the final closure constraint only enlarges the count.  Therefore

\[
 \#\{\text{closed words compatible with }\pi\}
    \le
    L\,U^{b+1}
    \le
    L\,U^{k+1}.                                                         \tag{7}
\]

All powers of \(L\) depending on fixed \(k\) are absorbed into \(L\).

Summing the \(O_k(1)\) even partitions gives

\[
 \boxed{
   \#\{\text{Haar-surviving \(2k\)-edge closed words}\}
       \le L U^{k+1}.
 }                                                                      \tag{8}
\]

This avoids the source-diagonal case split from the previous rooted proof:
the line-degree statement (6) already handles repeated exact moment lifts
whenever the edge secant is defined.

## 5. Optimal-order fixed even Schatten moments

Let

\[
 K_\varepsilon(E,F)
   =a_{EF}\omega(E,F),\qquad |a_{EF}|\le A,
\]

on any retained marked subgraph of the roster.  Static unit phases may be
included in \(a_{EF}\).

Haar-average the \(2k\)-th Schatten expansion before taking absolute values.
By (8),

\[
 \boxed{
  \mathbb E_\varepsilon
       \|K_\varepsilon\|_{S_{2k}}^{2k}
       \le
       L\,A^{2k}U^{k+1}.
 }                                                                      \tag{9}
\]

Hence one actual-name sign assignment satisfies

\[
 \boxed{
  \|K_\varepsilon\|_{S_{2k}}
       \le
       L\,A\,U^{\frac12+\frac1{2k}}.
 }                                                                      \tag{10}
\]

For a dense \(U\times U\) matrix this is the standard fixed-moment random
sign exponent.  In particular \(k=2\) recovers the audited

\[
                              L A U^{3/4}
\]

fourth-Schatten bound.

## 6. Arbitrarily close to the square-root operator scale

Because the secant supplier permits **any fixed \(J\)**, we may first choose
an arbitrary fixed \(\epsilon>0\), then choose a fixed \(k\) with

\[
                              \frac1{2k}<\epsilon,
\]

and finally choose \(J\) by (3).  Since operator norm is bounded by every
Schatten norm,

\[
 \boxed{
   \|K_\varepsilon\|_{2\to2}
      \le
      L_\epsilon\,A\,U^{1/2+\epsilon}
 }                                                                      \tag{11}
\]

for at least one sign assignment on the genuine prime-name code.

The constant/subpower factor may depend on the fixed \(\epsilon\), through
\(k,J\), exactly as allowed by the existing fixed-\(J\) supplier.  No claim
is made for \(k\) or \(J\) growing with \(n\), so (11) is
\(U^{1/2+o(1)}\) only in the usual "arbitrarily small fixed exponent loss"
sense, not from a single uniform growing-moment theorem.

After the standard original-weight dyadic localization, the true
reciprocal-row atom may be inserted into \(a_{EF}\); comparability changes
only \(L_\epsilon\).

## 7. Why this is a real entropy payment

A dense hard roster necessarily occupies \(U^{1-o(1)}\) actual prime-name
vectors.  The proof does not reduce that image.

Instead, the high-dimensional code has a strong collision property:

\[
 \boxed{
  \text{Haar-even equality of many codewords}
  \Longrightarrow
  \text{few repeated exact secant slopes}
  \Longrightarrow
  \text{subpower continuation degree}.
 }                                                                      \tag{12}
\]

This is precisely a payable entropy theorem for the record-dependent code.

## 8. Remaining scalar obstruction

The signs \(\varepsilon_{j,q}\) are an auxiliary Haar system indexed by the
actual slot and actual prime name.  They are not the native finite-field B09
character and are not generated by the original positive scalar eighth
moment.

Therefore (11) is an operator upper / signing theorem.  It does not by
itself imply that the unsigned scalar source has small norm.

The next bridge must either

1. transport the original positive source to this same actual-name Haar
   ensemble without an independent Cauchy loss, or
2. identify the name-Haar signed matrix as a contractive Hilbert decoration
   of an already-existing physical signed block.

The unrestricted scalar eighth remains OPEN.
