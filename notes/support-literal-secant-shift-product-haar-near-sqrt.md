# Literal shifted-secant product has near-square-root rational-Haar operator scale

Date: 2026-12-04.

This removes the largest remaining artificial feature of the actual-name
Haar theorem.  After one constant-loss global color extraction, the signed
observable is no longer the selected divisor packet itself.  It is the
literal characteristic-zero integer

\[
       \mathcal R(s)
          =\prod_{j=1}^J(h+\lambda_j z),
 \qquad s=h/z,\quad (h,z)=1,\ z>0,                                      \tag{1}
\]

evaluated at the exact true secant.

A fixed sufficiently high finite-order rational-prime Haar character of
\(\mathcal R(s)\) has the same near-square-root fixed-moment upper as the
name code.  The selected genuine primes are used only as unavoidable
visible witnesses inside the factors of (1).

The scalar positive-to-signed bridge remains open.

## 1. Uniform bank-prime valuation bound

Work on one hard exact-\(t\) roster with the unconditional \(J\)-slot true
secant supplier.  Its genuine primes satisfy

\[
 q_j(e)\asymp P,\qquad
 q_j(e)\mid h_e+\lambda_j z_e,\qquad
 q_j(e)\nmid z_e.                                                       \tag{2}
\]

All exact secants and global labels have fixed polynomial height.  Hence
there is a constant \(C_*\), independent of the edge and \(n\), such that

\[
 |h_e+\lambda_jz_e|\le M^{C_*}.                                        \tag{3}
\]

At the hard bank \(P\ge n^{\alpha-o(1)}\) for one fixed \(\alpha>0\), while
\(M\le n^C\).  Therefore every bank prime \(q\asymp P\) obeys

\[
 v_q(h_e+\lambda_jz_e)\le V                                             \tag{4}
\]

for one fixed integer \(V=V(C,C_*,\alpha)\).

The factors in (1) are nonzero on the retained supplier: the original mark
requires \(D+\lambda_jC\ne0\), and reducing \(D/C=h/z\) gives the same
nonzero shifted numerator.

## 2. A bank prime divides at most one shifted factor on one edge

If a bank prime \(q\) divided both

\[
 h+\lambda_i z,\qquad h+\lambda_j z
\]

with \(i\ne j\), then it would divide

\[
                         (\lambda_i-\lambda_j)z.
\]

But \(q\mid h+\lambda_i z\) and \((h,z)=1\) imply \(q\nmid z\).  Hence

\[
                         q\mid\lambda_i-\lambda_j.
\]

The global labels lie in the original range \(0\le\lambda_j\le n^c\) with
fixed \(c<1\), whereas \(q\asymp P\ge n^{1+\delta-\eta-o(1)}\) on the hard
source.  Thus, for large \(n\),

\[
                         |\lambda_i-\lambda_j|<q,
\]

a contradiction.

Therefore every bank prime divisor of \(\mathcal R(s)\) has a unique
projection-slot provenance.

## 3. One global coloring makes that provenance visible on every retained edge

For an edge \(e\), let \(\mathcal B_j(e)\) be the set of **all** bank primes
dividing \(h_e+\lambda_jz_e\).  By (3)--(4),

\[
                         |\mathcal B_j(e)|\le V.                         \tag{5}
\]

The sets for different \(j\)'s are disjoint by §2, and each
\(\mathcal B_j(e)\) is nonempty because it contains the genuine selected
prime \(q_j(e)\).

Randomly color every prime in the bank with one color in
\(\{1,\ldots,J\}\), independently and uniformly.  Retain an edge exactly
when

\[
             {\rm col}(q)=j
             \quad\text{for every }q\in\mathcal B_j(e)
             \text{ and every }j.                                      \tag{6}
\]

The edge imposes at most \(JV\) color conditions, so

\[
                    \Pr[e\text{ survives}]
                       \ge J^{-JV}.                                     \tag{7}
\]

Averaging the genuine nonnegative original edge weights gives one single
global coloring retaining at least the same fixed fraction
\(J^{-JV}\) of the full-exponent marked mass.  Fix it.

On this retained corpus, a bank prime's color uniquely identifies the
shifted factor of (1) in which it can occur.

No prime interval or root is changed.

## 4. Choose a finite Haar order which sees every bank valuation exactly

Fix an even moment order \(2k\).  Choose an integer

\[
                              m>2kV.                                    \tag{8}
\]

Let \(\chi_m\) be a random rational \(m\)-power Haar character: for each
rational prime \(p\), choose independently a uniform \(m\)-th root of unity
\(\zeta_p\), and put

\[
 \chi_m(N)=\prod_p\zeta_p^{v_p(|N|)}
\]

for nonzero integers \(N\).  The sign of \(N\) may be put in a separate
finite generator and plays no role below.

For any fixed bank prime \(q\), the total absolute exponent of \(q\) across
the \(2k\) edge factors in a Schatten word is at most \(2kV<m\).  Hence
Haar survival modulo \(m\) forces the **exact** signed valuation balance

\[
       \sum_{\text{positive edges}}v_q(\mathcal R(s_e))
       =
       \sum_{\text{negative edges}}v_q(\mathcal R(s_e)).                \tag{9}
\]

There is no wraparound modulo the character order.

Thus every selected genuine witness prime on a positive edge must occur in
\(\mathcal R(s)\) on at least one negative edge.

## 5. Every positive edge has the same exact secant as one negative edge

Take one positive-orientation edge \(e_+\) in a Haar-surviving
\(2k\)-edge alternating closed word.  Its supplier provides the \(J\)
distinct witness primes

\[
                         q_1(e_+),\ldots,q_J(e_+).
\]

For each \(j\), (9) places \(q_j(e_+)\) in at least one of the \(k\)
negative edges.

Because the global coloring in §3 assigns \(q_j(e_+)\) color \(j\), on
that negative edge it can divide only the **same** shifted factor

\[
                         h+\lambda_j z.                                 \tag{10}
\]

Assign each label \(j\) to one negative edge where this occurs.  By
pigeonhole, one negative edge \(e_-\) receives at least \(J/k\) labels.

Choose the supplier initially with

\[
                              J\ge kJ_0,                                 \tag{11}
\]

where \(J_0\) is the fixed exact-secant CRT threshold.  Then for at least
\(J_0\) distinct labels, the same distinct primes divide

\[
 h_++\lambda_j z_+,\qquad
 h_-+\lambda_j z_-.
\]

Their denominators are units at these primes because each fraction is
reduced.  Therefore

\[
 s(e_+)\equiv-\lambda_j
             \equiv s(e_-)
 \pmod{q_j}.
\]

The product of the \(J_0\) primes exceeds the characteristic-zero secant
height, so

\[
 \boxed{
                         s(e_+)=s(e_-)
 }                                                                      \tag{12}
\]

as exact rational numbers.

Thus every positive edge slope belongs to the set of the \(k\) negative
edge slopes.  In particular every Haar-surviving closed word uses at most

\[
                              k
\]

different exact secant slopes.

Notice that the matching prime on \(e_-\) need not be its *selected* name.
It is enough that it is an actual bank divisor of the same literal shifted
factor.  This is why the full factor coloring in §3 was used.

## 6. Count the surviving closed words

For any fixed exact slope \(s\) and any current physical row, the exact
nonvertical line receiver leaves only

\[
                              L=M^{o(1)}
\]

neighbours of slope \(s\).

A \(2k\)-edge closed word using at most \(k\) slope classes can be counted
by its slope-equality partition, of which there are only \(O_k(1)\).

For a partition with \(b\le k\) classes:

- choose the initial vertex in at most \(U\) ways;
- at the first occurrence of each slope class, choose the next vertex
  crudely in at most \(U\) ways, thereby fixing that exact slope;
- at every subsequent occurrence, the exact slope is known, so the next
  vertex has only \(L\) choices.

Hence

\[
 \boxed{
 \#\{\text{Haar-surviving \(2k\)-words}\}
       \le L\,U^{k+1}.
 }                                                                      \tag{13}
\]

The final closure constraint is ignored in this upper.

## 7. Near-square-root rational-Haar operator upper

Put

\[
 K_{\chi_m}(E,F)
   =a_{EF}\,
      \chi_m\!\left(\mathcal R(s(E,F))\right),
 \qquad |a_{EF}|\le A.
\]

After Haar averaging first and using (13),

\[
 \boxed{
 \mathbb E_{\chi_m}
   \|K_{\chi_m}\|_{S_{2k}}^{2k}
       \le
       L\,A^{2k}U^{k+1}.
 }                                                                      \tag{14}
\]

Thus some single finite-order rational-prime Haar character satisfies

\[
 \boxed{
   \|K_{\chi_m}\|_{2\to2}
      \le
      \|K_{\chi_m}\|_{S_{2k}}
      \le
      L\,A\,U^{1/2+1/(2k)}.
 }                                                                      \tag{15}
\]

Given any fixed \(\epsilon>0\), choose fixed \(k\) with
\(1/(2k)<\epsilon\), then fixed \(J\) by (11), and fixed \(m\) by (8).
This gives

\[
 \boxed{
   \|K_{\chi_m}\|_{2\to2}
       \le
       L_\epsilon A U^{1/2+\epsilon}.
 }                                                                      \tag{16}
\]

The same standard original-weight dyadic localization may place the true
reciprocal-row atom inside \(a_{EF}\).

## 8. Improvement over the selected-code-packet observable

The earlier code integer

\[
                         Q_{\rm code}=\prod_jq_j
\]

depends on a selected divisor packet.  Equation (1) does not: once the true
secant and global projection tuple are known, \(\mathcal R(s)\) is a
canonical exact characteristic-zero integer.

The selected primes now serve only to certify that each of the \(J\)
literal factors contains a large bank prime whose valuation is visible to
the sufficiently high-order Haar character.

Thus the entropy upper has been transferred from

\[
 \text{record-dependent selected names}
 \quad\text{to}\quad
 \text{a literal rational/integer function of the exact secant}.
\]

## 9. Remaining mismatch with the scalar lower

The literal observable (1) is still not the repository's native B09
holonomy or its existing rational checkerboard.  No identity currently
shows that the original scalar positive excess forces a large correlation
with \(\chi_m(\mathcal R(s))\).

What has been removed is the prime-name selection problem itself:
the actual multi-prime supplier now yields, after a constant-loss global
extraction, a canonical rational-Haar operator with near-square-root norm.

The remaining problem is a **physical observable transfer**, not an entropy
or prime-menu budget.

The unrestricted scalar eighth remains OPEN.
