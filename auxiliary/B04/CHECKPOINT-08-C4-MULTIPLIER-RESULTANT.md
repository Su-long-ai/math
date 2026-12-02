# B04 checkpoint 08 — compressing the C4 multiplier test to a quartic resultant

**Status: exact algebraic reduction, checked on checkpoint 07.** The first identity-component obstruction for an alternating four-cycle can be tested without enumerating all 16 branch tuples. It is equivalent to a common-root condition for two explicit quartics built from the pairwise products of leading multipliers. This gives a single bounded-degree resultant in the four edge shapes, which is the natural candidate to pull back to the rooted integer gap tracker.

## 1. The exact C4 multiplier resonance

Let the four native leading-multiplier quadratics be
\[
Q_i(\mu)=A_{2,i}\mu^2+B_i\mu+C_i,
\]
where
\[
B_i=-2A_{2,i}+3A_{1,i},\qquad
C_i=A_{2,i}-3A_{1,i}+3(\alpha_i-1).
\]
Assume \(A_{2,i}\ne0\), and write the monic form as
\[
\mu^2-S_i\mu+P_i,\qquad
S_i=-B_i/A_{2,i},\quad P_i=C_i/A_{2,i}.
\]
Its two roots are exactly the two leading branches on edge \(i\).

For the traversal inverse/native/inverse/native, the total leading multiplier is
\[
M=\mu_1^{-1}\mu_2\mu_3^{-1}\mu_4.
\]
Thus \(M=1\) if and only if
\[
\mu_1\mu_3=\mu_2\mu_4.
\tag{1}
\]

For any two monic quadratics with root sums/products \((S_i,P_i)\) and \((S_j,P_j)\), define the pair-product quartic
\[
\boxed{
\Pi_{ij}(z)
=z^4-S_iS_jz^3
+(P_jS_i^2+P_iS_j^2-2P_iP_j)z^2
-P_iP_jS_iS_jz+P_i^2P_j^2.
}
\tag{2}
\]
Its roots, with multiplicity, are exactly the four products \(\mu_i\mu_j\) obtained by choosing one root from each quadratic. Therefore
\[
\boxed{
\text{some branch has }M=1
\iff
\gcd(\Pi_{13},\Pi_{24})\text{ has positive degree}
\iff
\operatorname{Res}_z(\Pi_{13},\Pi_{24})=0.
}
\tag{3}
\]
This is an exact equivalence, including repeated roots. It compresses the 16 branch choices to one quartic gcd/resultant. It detects only the first obstruction \(M=1\); any common product must still be lifted to its branch choices and tested for \(H=0\), then \(J=0\).

## 2. Exact specialization to checkpoint 07

For the \(p=43\) fully A05-rainbow cycle, the leading roots are
\[
\{10,20\},\quad\{4,19\},\quad\{16,33\},\quad\{21,36\}.
\]
The monic root sums/products are
\[
(S_1,P_1)=(30,28),\quad
(S_2,P_2)=(23,33),\quad
(S_3,P_3)=(6,12),\quad
(S_4,P_4)=(14,25)
\pmod{43}.
\]
Formula (2), with coefficients written in ascending order, gives
\[
\Pi_{13}(z)=z^4+35z^3+42z^2+21z+21,
\]
\[
\Pi_{24}(z)=z^4+22z^3+26z^2+4z+21.
\]
Their monic gcd is
\[
\boxed{\gcd(\Pi_{13},\Pi_{24})=z-15.}
\]
The common product \(15\) lifts uniquely to
\[
(\mu_1,\mu_3)=(20,33),\qquad
(\mu_2,\mu_4)=(4,36).
\]
The corresponding branch tuple is \((20,4,33,36)\), for which checkpoint 07's inverse-aware Laurent recurrence gives
\[
(M,H,J)=(1,10,24).
\]
Thus the quartic resultant isolates the only possible \(M=1\) branch, and the next coefficient rules it out. The other 15 branches have \(M\ne1\).

The regression now checks the two quartics, their gcd, the unique branch lift, all 16 \((M,H,J)\) values, the physical return germ, and the five projective \(\mathbf F_{43}\)-cycles.

## 3. Pullback to actual rooted gaps: the useful next interface

Fix the first three edge records and the actual common anchor. The coefficients of \(Q_4\), hence those of \(\Pi_{24}\), are rational functions of the fourth edge's actual shape \((\alpha_4,L_4)\). Clearing denominators in
\[
\operatorname{Res}_z(\Pi_{13},\Pi_{24})=0
\tag{4}
\]
gives a bounded-degree algebraic condition on that fourth edge. It is a **superset** of the identity-branch locus: if (4) is nonzero, every branch has \(M\ne1\); if it vanishes, the surviving product branches must still be tested at \(H,J\).

**Crucial limitation:** (4) is presently a congruence over \(\mathbf F_p\), not an exact integer curve. Choosing integer representatives and clearing denominators gives a divisibility statement \(p\mid H_x(J,L)\), not \(H_x(J,L)=0\). The rooted integer tracker cannot be applied to that congruence alone.

The tracker applies to a supplied primitive irreducible bounded-degree integer polynomial \(H_x(J,L)\) only after its exact hypotheses are checked: it must depend on \(J\), not be vertical, and \(H_x(J,0)\) must be nonzero and not divisible by
\[
G_x(J)=P(x)-P(x-J)-t.
\]
The missing bridge is therefore to use the exact lift digits, common \(T\), and integer transition sums to turn the modular resonance into an exact integer relation, or to prove a separate controlled divisibility-count estimate. Only after that bridge may the resulting integer factors be tested against the tracker. A resonant zero specialization or vertical component is not covered.

This is the key quantifier check: a finite list of branch choices is cheap, but a varying family of shape tuples is not automatically a supplied integer curve. **No divisor saving is claimed from (4) at present.**

## 4. Scope and successor

This quartic resultant is a local C4 selector, not a global count. The checkpoint 07 example lies on its zero locus but has \(H=10\), so merely deleting \(M=1\) is too crude. The next target is first to lift the modular divisibility in (4) using the exact borrow digits, common \((t,T)\), and integer transition sums; do not treat a residue polynomial as an exact curve. Then factor any resulting integer relation, certify the rooted tracker hypotheses, and use the branch lift to test \(H\) on the small surviving set. Preserve all physical roots, the \(1/N_g\) row normalization, and integer \(\Omega\).

No primary-owner file, global STATUS/HANDOFF, or upstream PR was changed.
