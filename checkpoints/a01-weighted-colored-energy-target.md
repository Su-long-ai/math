# A01 checkpoint — normalized weighted energy target

**CLAIM — PROVED lower bound / reduction.**

Let \(W_p(t)\) be the genuine positive first-prime conditional mass in exact heavy cell \((p,t)\).

A02's per-prime heavy deletion and heavy-level count imply
\[
\boxed{
\sum_{p,t}W_p(t)^2
\gg
\frac{\lambda^{20}n^{1+\delta/2}}
{D^2(\log n)^2}.
}
\]
At fixed ratio,
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ge n^{1+\delta/2-o(1)}.
}
\]

Therefore it suffices to prove the normalized upper bound
\[
\boxed{
\sum_{p,t}W_p(t)^2\ll n^{1+o(1)}.
}
\]

The A01 row criterion gives
\[
W_p(t)\le D R_p(t)/n^2.
\]
Hence the sharp linear row theorem
\[
R_p(t)\ll n^{1+o(1)}
\]
would give per-prime energy \(n^{-1+o(1)}\), and summing over \(n^{2-o(1)}\) primes gives exactly the desired \(n^{1+o(1)}\).

The rich-fan prime-color large sieve also gains exactly one factor \(n\), so the row route and shared-root route now meet at the same normalized exponent.

**NEXT.** Prove the weighted upper bound directly.  First test whether broad ordinary-defect support upgrades the active-row projection to the sharp linear bound; if not, transfer the weighted cell energy to a rich shared-root fan.
