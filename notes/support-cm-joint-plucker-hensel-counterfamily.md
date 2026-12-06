# Actual three-recut joint prime hits can be arbitrarily deep and still have primitive integral valuation rank

**Unrestricted E8 OPEN.** This is an obstruction to identifying genuine jointly marked reciprocal branches with a short exact class or a degenerate real row. It is **not** a high-energy construction and does not refute a global fifth-power price for these joint hits.

Use the three literal integer \(R_1=R_{12|34},R_2=R_{13|24},R_3=R_{14|23}\) of [the physical Plücker proof](support-cm-three-recut-plucker-and-diagonal-ratio.md); on the same eight roots \(R_3=R_2-R_1\). For \(f_\kappa(z)=z^3+\kappa z\), the following examples are for both \(\kappa=0\) and \(\kappa=2\).

## 1. Actual four-sum equality and a two-parameter transverse joint mark

For integers \(A,B,t,T\) put
\[
 a=(1+t^2)A,\quad b=(1+t^2)B,\quad
 c=(1-t^2)A-2tB,\quad e=2tA+(1-t^2)B .
\]
The exact norm identity \(a^2+b^2=c^2+e^2\) gives the true four-sum equality between
\[
 U=(T+a,T-a,T+b,T-b),\qquad
 V=(T+c,T-c,T+e,T-e)
\]
for **every** \(\kappa\); the contributions from each symmetric pair are \(2f_\kappa(T)+6T(\text{offset})^2\). Pair the entries of \(U\) with those of \(V\) in order \((0,2,1,3)\) (zero-indexed). Reverse the real second and third chords. In this indexing \(g_1-g_2=g_3-g_4\) is exactly the original cubic equation. Every variable and numerator below is computed from these actual raw integer slots.

The table records six live residue points of \((R_1,R_2)\equiv(0,0)\), and the determinant of their Jacobian in **the two physical parameters** \((t,T)\), modulo the indicated prime. Here \(A,B\) stay fixed in each local lifting.

| \(\kappa\) | prime \(p\) | \((A,B,t,T)\bmod p\) | \(\det\partial_{t,T}(R_1,R_2)\bmod p\) |
|---|---:|---|---:|
| 0 | 59 | \((1,14,52,42)\) | 16 |
| 0 | 71 | \((1,7,43,5)\) | 15 |
| 0 | 83 | \((1,10,39,25)\) | 9 |
| 2 | 47 | \((1,14,3,13)\) | 44 |
| 2 | 59 | \((1,6,13,9)\) | 48 |
| 2 | 67 | \((1,19,25,37)\) | 38 |

The finite regression evaluates the **integer** \(R_i\) polynomials and verifies each derivative by the exact difference \((R_j(x+p e_i)-R_j(x))/p\bmod p\). At each seed all 16 raw signed values and all 16 cubic-score signed values are distinct residues, and the four chord scores \(g_i\) are nonzero and distinct. The three genuine common scores \(s,t',P\) are units. All six \((d_{ij},g_i-g_j)\) have nonzero entries with \(d_{ij}\not\equiv\pm(g_i-g_j)\bmod p\), and the true paired determinant sums in all three pairings are units. In particular in both same-score orientations the prime lies on the reciprocal affine branch of \(A_0\) and does **not** hit its other affine branch or the normalized \(N/s=0,\pm1\) holes. All six displayed primes are inert in \(\mathbb Q(i)\). These are actually simultaneous legitimate roots with the two transversal conditions, not abstract \(p\)-adic coordinates unconnected to \(f_\kappa\).

Because the determinant is a unit, for any prescribed \(R_1,R_2\bmod p^m\) in \(p\mathbb Z/p^m\), lift \(t,T\) digit by digit by solving the corresponding invertible two-by-two linear system modulo \(p\). This leaves both \(A,B\) and all raw/cubic and score privacy conditions mod \(p\) unchanged. The exact Plücker identity gives the prescribed difference \(R_3\) on those same lifts. Each of the three units \(R_i/p^v\), when its valuation is specified, is thus an actual measured digit on the same physical row; one should not treat the three units as independent of the linear relation.

## 2. Same actual integers: shared arbitrary depth, no integral power relation

Fix any \(m_0\ge1\). Use the three primes of the chosen cubic and lift the pairs \((R_1,R_2)\) to precision \(p^{m_0+3}\) so that their valuation rows for \((R_1,R_2,R_3)\) are respectively
\[
 (m_0,m_0,m_0+1),\qquad
 (m_0+1,m_0+1,m_0+2),\qquad
 (m_0,m_0+1,m_0).
\]
For example prescribe \(R_2=R_1+p^{m_0+1}\) in the first row with \(R_1=p^{m_0}\), \(R_2=R_1+p^{m_0+2}\) in the second row with \(R_1=p^{m_0+1}\), and \(R_1=p^{m_0},R_2=p^{m_0+1}\) in the last row. All valuations are strictly below the chosen precision. CRT in the four actual parameters combines the three local rows. Increase \(T\) by a multiple of the CRT product so that every raw integer is positive; this changes none of the imposed local conditions and preserves the exact physical four-sum equation. If the modulus is \(Q\), choose the first three parameters with size \(O(Q)\), then offsets and the chosen positive \(T\) of size \(O(Q^3)\). The sample therefore has an explicit integer height bound.

The displayed valuation matrix has determinant \(1\): subtract the first row from the second and then remove the common all-ones multiples, leaving the three rows \(e_3,(1,1,1),e_2\). Thus the three \(R_i\)'s are nonzero and independent even against every integral power order: if an integral monomial of them is a rational \(\ell\)-th power, then the exponent vector is in \(\ell\mathbb Z^3\). All three nevertheless vanish to any prescribed shared depth at **each of the same three actual inert primes**. The residue roots at those primes are fully live in all three pairings. This addresses the stronger potential shortcut that a sufficiently high same-prime conjunction on (P) forces exact cancellation, or even a global class relation.

This is not a proof that the joint prime products occur often in a hereditary excess. The physical Prouhet shape has real raw midpoint relations built into it. A separate hard-domain reduction may specifically exclude such exact geometry; a local or shape-blind joint-mark argument cannot infer that exclusion from the congruences alone.

## 3. Unbounded live primes, with the same true family

Keeping the integers \(A,B\) of any one tabulated seed fixed, the same unit Jacobian gives a solution of \(R_1=R_2=0\) in \(\mathbb Z_p^2\) in that residue neighbourhood. The point is isolated in the two-variable characteristic-zero zero-locus (the Jacobian stays a unit), so its two coordinates are algebraic over \(\mathbb Q\) and give a fixed number field \(K\) with an embedding in \(\mathbb Q_p\). All live conditions from the table and the Jacobian determinant stay nonzero at that algebraic point. A primitive integral element of \(K\) has roots over infinitely many prime fields by the elementary prime-divisor theorem for a nonconstant polynomial (if all values used only finitely many primes, translate to constant term \(d\ne0\), substitute \(d m\prod p\), and divide by \(d\) to get values congruent to 1 at all those primes). Outside finitely many norms and denominators these roots specialize the same algebraic point to a live smooth joint hit. Then lift to nonzero \(R_i\)'s of arbitrary assigned depth as above. Thus the examples are not limited to three fixed small primes or one frozen prime bank. If inert primes are needed as well, \(i\notin K\) because the seed gives \(K\subset\mathbb Q_p\) at \(p\equiv3\bmod4\); the quadratic extension \(K(i)/K\) has infinitely many inert **degree-one** prime ideals by Chebotarev (degree at least two ideals have density zero), yielding arbitrarily large rational primes inert in \(\mathbb Q(i)\) and the same live residue embedding. No claim about a preassigned dyad is made.

[Regression](../experiments/check_support_cm_joint_plucker_hensel.js) reproduces the raw physical seeds, exact two-coordinate lifts, CRT, all nonzero integer values, and the unimodular valuations at several prescribed depths, for both cubics.
