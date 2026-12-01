# Checkpoint: fixed \((t,\delta,W,\alpha)\) has subpower fibre

**A07 status: PROVED branch-local sharpening; generic fixed-level target remains OPEN.**

For two records on one exact nonzero scalar level \(t\), retain
\[
\delta=\Delta T_{\rm outer}=\Delta T_{\rm inner},
\qquad
W_\square=-\xi\zeta,
\]
and the exact outer ordinary-sum switch
\[
\alpha=\Delta(u_1+u_4).
\]

For \(\delta W_\square\ne0\),
\[
\boxed{
N_t(\delta,W_\square,\alpha)\ll M^\eta.
}
\]

Proof: factor \(\xi\zeta=-W_\square\) in divisor-many ways.  For one
\(\xi\), the outer pair-pair has fixed complete moment shift
\[
(\Delta s,\Delta Q,\Delta T)
=
(\alpha,\xi/3,\delta).
\]
A07's fixed-level moment-shift theorem already gives only \(M^{o(1)}\)
full record-pair lifts.

The identical statement holds for the inner ordinary shift
\[
\beta=\Delta(u_2+u_3).
\]

Equivalently, with record unsigned sum \(\Sigma\) and ordinary defect \(h\),
\[
\alpha=(\Delta\Sigma+\Delta h)/2,
\qquad
\beta=(\Delta\Sigma-\Delta h)/2,
\]
so fixed \((t,\delta,W,\Delta\Sigma,\Delta h)\) is also subpower.

After deleting the already-paid \(\delta=0\) and \(W=0\) sectors, a bad
level of \(m\) records therefore occupies
\[
\boxed{
M^{-o(1)}m^2
}
\]
distinct exact integer triples
\[
(\delta,W_\square,\alpha)
\]
and likewise \((\delta,W_\square,\beta)\), with near-minimal exact energy.

This identifies the \(O(n)\) factor in A02's
\(N_t(\delta,W)\ll M^\eta n\): it is exactly the forgotten ordinary-sum
switching direction.

The analytic successor is a two-phase exact-frequency treatment retaining
both the cubic frequency \(\delta\) and ordinary frequency \(\alpha\)
before modular/Mellin handling of \(W_\square\).

Proof:
\`notes/a07-two-frequency-centered-code.md\`.
