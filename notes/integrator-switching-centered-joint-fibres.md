# Integrator: exact pair-score slicing and a third-scale switching-centered joint fibre

Status: **PROVED structural reduction.** The assigned-prime residue collapse remains open.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and for an ordered same-sign pair vertex \(U=(x,w)\) write
\[
T(U)=P(x)+P(w),\qquad
\Phi(U)=3a(x^2+w^2)+2b(x+w).
\]
A four-root record is \(e=(U,V)\), with scalar level
\[
t(e)=T(U)-T(V).
\]

All subpower factors below are absorbed into \(M^\eta\).

## 1. One exceptional binary pair-score target

After the fixed depressed-coordinate change, the A08 binary cubic-sum theorem leaves one exceptional exact pair-score target \(S_*\), corresponding to zero sum for the odd depressed cubic. For every \(S\ne S_*\),
\[
\#\{U:T(U)=S\}\ll_{P,\eta}M^\eta. \tag{1}
\]
At \(S=S_*\), the reflection component contributes at most \(O(n)\) actual pairs, while the remaining fixed conic is divisor-thin:
\[
\#\{U:T(U)=S_*\}\ll_{P,\eta}nM^\eta. \tag{2}
\]

For a nonzero scalar level \(t\), the two pair scores \(T(U)\) and \(T(V)\) cannot both equal \(S_*\). Hence at each exact nonzero level the branch
\[
T(U)=S_*\quad\text{or}\quad T(V)=S_*
\]
has
\[
m_t^{\rm exc}\ll M^\eta n. \tag{3}
\]
Its total record mass over all \(t\) is \(O(M^\eta n^3)\), because one chooses the exceptional pair and an arbitrary opposite pair. Therefore
\[
\boxed{\sum_{t\ne0}(m_t^{\rm exc})^2\ll M^\eta n^4.} \tag{4}
\]
This lies below the scalar fifth scale, so the exceptional pair-score target may be deleted from the high branch.

## 2. Fixed exact pair-score blocks are divisor-thin

On the surviving sector, fix a nonzero scalar level \(t\) and an exact outer pair score
\[
C=T(U).
\]
Then \(T(V)=C-t\), and both targets are nonexceptional. By (1),
\[
\boxed{
m(t,C):=\#\{e:t(e)=t,\ T(U)=C\}\ll M^\eta.
} \tag{5}
\]

Thus an \(m_t\)-record exact level occupies
\[
\boxed{\#\{C:m(t,C)>0\}\gg M^{-\eta}m_t} \tag{6}
\]
distinct exact integer pair-score targets.

For an exact switching offset
\[
\tau=C_1-C_0,
\]
the number of ordered same-level record pairs with that offset is
\[
N(t,\tau)=\sum_C m(t,C)m(t,C+\tau)
\ll M^\eta m_t. \tag{7}
\]
So a heavy level is automatically broad in the exact switching variable, not merely away from the residue-zero branch \(p\mid\tau\).

## 3. Add the centered switching product

For a pair-pair \(U_0,U_1\), set
\[
\tau=T(U_1)-T(U_0),\qquad
\xi=\Phi(U_1)-\Phi(U_0).
\]
Use A03's theorem
\[
A(\tau,\xi)
=
\#\{(U_0,U_1):\Delta T=\tau,\ \Delta\Phi=\xi\}
\ll M^\eta n
\tag{8}
\]
whenever \(\tau\xi\ne0\).

For two same-level records \(e_i=(U_i,V_i)\), the inner pair-pair has the same exact switching offset \(\tau\). Put
\[
\zeta=\Phi(V_1)-\Phi(V_0).
\]
The centered A03 identity is
\[
W_\square=-\xi\zeta. \tag{9}
\]
After A02's fifth-scale deletions we may work with
\[
\tau\xi\zeta W_\square\ne0. \tag{10}
\]

Fix exact integers \(t,\tau,W\ne0\). For one factorization
\[
\xi\zeta=-W
\]
and one exact base pair score \(C=T(U_0)\), let
\(O_C(\tau,\xi)\) count outer transitions and
\(I_{C-t}(\tau,\zeta)\) count inner transitions.

By the nonexceptional pair-score bound (1), fixing the base score makes each transition fibre divisor-sized:
\[
O_C(\tau,\xi),\ I_{C-t}(\tau,\zeta)\ll M^\eta. \tag{11}
\]
Also
\[
\sum_C O_C(\tau,\xi)=A(\tau,\xi)\ll M^\eta n. \tag{12}
\]
Therefore
\[
\sum_C O_C(\tau,\xi)I_{C-t}(\tau,\zeta)\ll M^\eta n. \tag{13}
\]

The nonzero exact integer \(W\) has only \(M^\eta\) signed factor pairs \((\xi,\zeta)\) in the polynomial-height range. Summing (13) gives
\[
\boxed{N(t,\tau,W)\ll_{P,\eta}M^\eta n.} \tag{14}
\]

## 4. Joint-code consequences

Let \(\mathcal C_t\) be any surviving collection of ordered same-level record pairs, and let \(N_t(\tau,W)\) be its exact joint-code multiplicity. Restricting only decreases fibres, so
\[
\boxed{\max_{\tau,W\ne0}N_t(\tau,W)\ll M^\eta n.} \tag{15}
\]
Hence
\[
\boxed{\sum_{\tau,W}N_t(\tau,W)^2
\ll M^\eta n\,|\mathcal C_t|.} \tag{16}
\]

If \(|\mathcal C_t|\asymp m_t^2\) after already-paid deletions, then
\[
\boxed{
\#\{(\tau,W):N_t(\tau,W)>0\}
\gg M^{-\eta}\frac{m_t^2}{n}.
} \tag{17}
\]
At the trimmed heavy threshold
\[
m_t\ge n^{1+\delta/2-o(1)},
\]
this forces at least
\[
n^{1+\delta-o(1)}
\]
distinct exact switching-centered pairs.

The argument is compatible with a genuine first-prime mark: one underlying exact configuration admits only \(O_P(1)\) first primes in the power-scale band, so adding the color \(p\) changes only subpower factors.

## 5. Scope

This does not yet prove dispersion of
\[
(\tau\bmod p,\ W_\square\bmod p)
\]
for the record's own assigned first prime. Many distinct exact \((\tau,W)\) can still collapse to one nonzero residue pair modulo their own colors. That assigned-prime collapse is the live A01/A03/A09 residual.

The gain is that future modular arguments may start from the exact fibre bound (14), rather than the older \(n^3\) fixed-\(W\) fibre.
