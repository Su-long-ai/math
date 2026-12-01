# Checkpoint: exact switching frequency and centered label on one bad fixed level

**A07 status: PROVED by combining A07 pointwise zero-sector bounds with A02's fixed-exact-shift theorem; generic fixed-level target remains OPEN.**

For two records on one prescribed nonzero scalar level \(t\), put
\[
\delta=\Delta T_{\rm outer}=\Delta T_{\rm inner},
\qquad
W_\square=-\xi\zeta.
\]

A07's side-score and side-potential fibre theorems give, on a marked
\(m\)-record fixed-level family,
\[
\#\{\delta=0\}\ll M^\eta m,
\qquad
\#\{W_\square=0\}\ll M^\eta m.
\]

A02 proves
\[
\boxed{
N_t(\delta,W_\square)\ll M^\eta n,
\qquad
\delta W_\square\ne0.
}
\]

Therefore a bad level has
\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^2}(\delta,W_\square)
\gg M^{-\eta}\frac{m^2}{n},
}
\]
and
\[
\boxed{
\sum_{\delta W\ne0}N_t(\delta,W)^2
\ll M^\eta n\,m^2.
}
\]

If \(m\ge n^{1+\delta_0}\), the exact integer support is at least
\[
n^{1+2\delta_0-o(1)}.
\]

The important analytic feature is that \(\delta\) is the genuine real
Fourier frequency.  Any first-prime/signed application should retain exact
\(\delta\) through real Fourier orthogonality before reducing only the
centered coordinate modulo its assigned prime.

This structural theorem does not by itself bound the positive fixed-level
fibre: the useful A01 coupled operator uses the true first-prime conditional
weights, and levels such as \(t=\pm1\) need an integer fallback.

Proof:
\`notes/a07-exact-switch-centered-code.md\`.

Cross-workstream input:
\`research/a02-resultant-incidence:notes/a02-fixed-exact-shift-centered-linear-fibre.md\`.
