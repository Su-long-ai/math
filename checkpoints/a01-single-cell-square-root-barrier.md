# A01 checkpoint — one same-prime bad cell crosses \(\sqrt p\)

**CLAIM — PROVED.**

The fixed-ratio lower bound
\[
\sum_{p,t}W_p(t)^2
\ge n^{1+\delta/2-o(1)}
\]
and the global mass bound
\[
\sum_{p,t}W_p(t)\le n^{2+o(1)}
\]
force one nonzero exact cell with
\[
\boxed{
W_p(t)\ge n^{-1+\delta/2-o(1)}.
}
\]

Since every active score row contributes at most \(D=M^{o(1)}\) to
\[
n^2W_p(t)=\sum_g C_g(t)/N_g,
\]
that one cell has
\[
\boxed{
|\mathcal G_{p,t}|
\ge n^{1+\delta/2-o(1)}.
}
\]

Choosing one retained record per active row gives a fixed nonzero level, all marked by the **same genuine first prime**, with distinct score-row colors and
\[
m\ge n^{1+\delta/2-o(1)}.
\]

Because
\[
p=n^{2-o(1)},
\]
\[
\boxed{
m\ge p^{1/2+\delta/4-o(1)}.
}
\]

Thus the endpoint is now a single-prime square-root barrier.  A07's generic-pair and colored-cycle machinery applies entirely inside this one \((p,t)\) family.

**NEXT.** Use the \(> \sqrt p\) row-color set together with nonzero Type-II slope and A07/A02 pair codes to force a finite-field incidence contradiction.  A08 only reaches the sharp \(\sqrt p\) scale, not above it at critical height.
