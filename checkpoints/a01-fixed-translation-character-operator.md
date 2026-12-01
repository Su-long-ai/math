# A01 checkpoint — fixed-translation character kernel has square-root norm

**CLAIM — PROVED; final coupled signed estimate remains OPEN.**

Let
\[
T(x,w)=P(x)+P(w),\qquad
A(x,w)=3a(x^2+w^2)+2b(x+w).
\]
On the cleaned first-prime root core, the already-proved modular pair code
\[
U\mapsto (T(U),A(U))\pmod p
\]
has fibre at most \(6\).

For every nonprincipal multiplicative character \(\chi\bmod p\) and every exact integer switching frequency \(\tau\),
\[
K_{\tau,\chi}(U,V)
=
1_{T(V)-T(U)=\tau}\,
\chi(A(V)-A(U))
\]
satisfies
\[
\boxed{\|K_{\tau,\chi}\|_{\rm op}\le 6\sqrt p.}
\]

Proof:

1. on \(\mathbf F_p^2\), the Cayley kernel \(1_{\Delta T=\tau\bmod p}\chi(\Delta A)\) is diagonal in additive Fourier variables and has norm exactly \(\sqrt p\) by the Gauss-sum identity;
2. pullback through a map of fibre at most \(6\) costs a factor \(6\);
3. exact integer translation is an orthogonal direct sum of rectangular compressions of the modular operator, so it has the same bound.

At \(p=n^{2-o(1)}\), this is a full square-root saving.

**IMPACT.** This proves the explicit fixed-translation character-kernel estimate isolated as the next target in A03's character-twisted switching note. The individual outer and inner switching operators are solved.

**REMAINING OBSTRUCTION.** The true same-\((p,t)\) collision contains both kernels simultaneously with the nonseparable first-prime edge-weight matrix
\[
\Lambda_{p,t}=(\lambda_{U,V}).
\]
One cannot multiply two independent operator bounds because \(\lambda_{U,V}\) couples the outer and inner chords.

**FILES.**
- notes/a01-fixed-translation-character-operator.md
- experiments/a01_character_operator_checks.py

**NEXT.** Derive a Schatten/weighted estimate for the coupled form using the actual conditional structure of \(\Lambda_{p,t}\). In particular compute its Hilbert--Schmidt and row/column marginals from the score-row normalization before applying the two \(6\sqrt p\) kernels.
