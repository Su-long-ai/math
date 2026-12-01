# A01 checkpoint — conditional edge matrix is a tiny partial-permutation sum

**CLAIM — PROVED.**

For fixed first prime \(p\), exact level \(t\), and score row \(g\),
\[
\Lambda_{g,t}
=
(n^2N_g)^{-1}P_{g,t}
\]
with \(P_{g,t}\) a partial permutation matrix.  Hence
\[
\|\Lambda_{g,t}\|_{\rm op}=(n^2N_g)^{-1},
\]
\[
\|\Lambda_{g,t}\|_{\rm HS}^2=C_g(t)/(n^4N_g^2),
\]
\[
\|\Lambda_{g,t}\|_{S_1}=C_g(t)/(n^2N_g).
\]

For the full same-\((p,t)\) edge matrix, a fixed outer pair \(U\) can meet only \(M^{o(1)}\) inner pairs because
\[
P(y)+P(z)=P(x)+P(w)-t
\]
has only \(M^{o(1)}\) positive integer pair solutions.  The same holds columnwise.  Since every atom is at most \(n^{-2}\),
\[
\boxed{
\|\Lambda_{p,t}\|_{\rm op}\ll M^\eta n^{-2}.
}
\]

Also
\[
\|\Lambda\|_{\rm HS}^2\le n^{-2}W_p(t),
\qquad
\|\Lambda\|_{S_1}\le W_p(t).
\]

**IMPACT.** The true first-prime coupling matrix is not an arbitrary dense matrix; its own operator norm is already at the \(n^{-2+o(1)}\) scale.

**NEXT.** Combine this tiny-\(\Lambda\) Schatten package with the \(36p\) fixed-switch character operator and the \(n^{-2}\)-scale switching-frequency \(L^4\) dispersion.  The remaining problem is a vector-valued estimate for the family of switching operators, not local matrix geometry.
