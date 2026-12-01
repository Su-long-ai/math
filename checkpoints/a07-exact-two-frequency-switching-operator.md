# Checkpoint: exact \((\delta,\alpha)\) switching has subpower operator norm

**A07 status: PROVED weighted operator theorem; generic positive fixed-level target remains OPEN.**

For one same-sign pair \(U=(x,w)\), write
\[
s(U)=x+w,\qquad T(U)=f(x)+f(w).
\]
Fix exact shifts
\[
\Delta T=\delta,\qquad \Delta s=\alpha.
\]

On the eventual one-sign depressed tail, a fixed source pair \(U_0\) has at
most two target pairs \(U_1\): \(s(U_1)\) and \(T(U_1)\) are both fixed, and
\[
4T=s(s^2+3d^2+4\kappa)
\]
determines the pair difference \(d^2\).  The same holds backwards.

Therefore any pair-level matrix supported on exact
\((\delta,\alpha)\)-switches, with arbitrary entries of modulus at most one,
has
\[
\|K_{\delta,\alpha}\|_{2\to2}\le2.
\]

For records \(r=(U,V)\) on one exact scalar level \(t\), after choosing the
\(O(1)\) target outer pair, the inner pair score is fixed.  Binary same-sign
cubic-sum factorization gives only \(M^{o(1)}\) inner lifts.  Hence the full
record-switching graph has subpower row and column degrees and
\[
\boxed{
\|\mathcal K_{t;\delta,\alpha}^{\,\omega}\|_{2\to2}
\ll M^\eta
}
\]
for **any** edge phase \(|\omega|\le1\), including
\(\chi(W_\square\bmod p)\).

This is the weighted/operator form of A07's subpower
\(N_t(\delta,W_\square,\alpha)\)-fibre.

At the critical first-prime scale \(p\asymp n^2\), it removes the full
\(\sqrt p\asymp n\) loss present in the A01 one-frequency character
operator **provided exact ordinary frequency \(\alpha\) can also be kept
orthogonal**.

The remaining obstruction is therefore not the fixed two-frequency
operator; it is coherent aggregation over \(\alpha\).

Proof:
\`notes/a07-exact-two-frequency-switching-operator.md\`.
