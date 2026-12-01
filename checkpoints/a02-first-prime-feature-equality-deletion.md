# A02 checkpoint — first-prime feature-equality deletion

**CLAIM — PROVED.** Fix a real first-prime color \(p\) and exact scalar
level \(t\).  For any bounded-degree nonconstant polynomial feature
\[
\Phi(x,w)=\varphi(x)+\varphi(w)\pmod p,
\]
one feature-residue bucket contains at most
\[
O(M^\eta n)
\]
actual colored records: choose one outer root, the second has \(O(1)\)
possible residues, and the exact inner cubic two-sum has divisor-size
multiplicity.

Since one exact nonzero level has only \(O(1)\) first primes in the band,
summing equal-feature pair collisions over all \((p,t)\) costs
\[
O(M^\eta n^5).
\]

Applied to colored cross-switches, the high fixed-ratio branch may assume
simultaneously
\[
p\nmid a,\quad p\nmid b,\quad p\nmid(a-b),\quad
p\nmid\Delta,\quad p\nmid\xi,\quad p\nmid\zeta.
\]
Hence A03's centered label
\[
W_\square=\xi\zeta
\]
is a unit modulo the **actual assigned first prime**.

For the pure cube this says
\[
p\nmid a\,b\,(a-b)\,c\,d\,\Delta,\qquad
W_\square=9cd\in\mathbf F_p^\times.
\]

**IMPACT.** Assigned-prime residue collapse is now a genuinely nonzero
multiplicative problem; all one-coordinate zero/equality degeneracies cost
only the fifth scale.

**FILES.**
- \`notes/a02-first-prime-feature-equality-deletion.md\`

**NEXT.** Bound nonzero residue fibres of
\[
W_\square=\xi\zeta
\]
inside the same-\((p,t)\) colored family, using the joint exact increment
\((\Delta,\xi)\) profile rather than treating \(\xi,\zeta\) independently.
