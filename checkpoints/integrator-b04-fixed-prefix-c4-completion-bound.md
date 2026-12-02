# Checkpoint — exact C4 identity completion bound

On the finite, nonzero, simple-branch chart, fix the first three native edges of an inverse/native/inverse/native \(C_4\) and the closing graph endpoints. The fourth edge has at most **270** possible physical records for which the exact characteristic-zero return correspondence can have an identity component.

Proof:
- Each edge has at most three finite leading multipliers: \(\mu=1\) and the at most two roots of \(Q(\mu)\).
- An identity branch must satisfy \(\mu_1^{-1}\mu_2\mu_3^{-1}\mu_4=1\).
- If \(\mu_4\ne1\), it is forced by the first three branches and the fourth record lies on \(Q_4(\mu_4)=0\). This cubic has no common component with the irreducible exact level curve \(P(A)-P(B)=P(C)-P(D)+t\), so at most 9 fourth records per branch triple; \(27\cdot9=243\).
- If \(\mu_4=1\), at most 9 first-three branch triples remain. The exact \(W^{-2}\) return coefficient is a fixed constant plus \(9a^2t/(\alpha_4-1)\), so identity forces one \(\alpha_4\); its line meets the exact level cubic in at most 3 records. This contributes \(9\cdot3=27\).

Total \(243+27=270\).

**OPEN:** use the bound with A05/B03 two-increment path support to show identity-capable cycles are negligible in a growing selector cell. Projective-infinite and ramified first-three-edge charts are not included in this simple-chart statement.

Primary scalar eighth remains OPEN.
