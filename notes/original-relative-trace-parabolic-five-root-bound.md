# Relative trace ±2 on actual cubic-score rows costs only five roots

**Unrestricted scalar E8 OPEN.** Let f(X)=X³+κX, A⊂[-M,M] be any integer set of size n, κ fixed, L=M^{o(1)}. Write a row E of four actual roots as the matrix
\[
 C_E=\begin{pmatrix}a&b\\ B&A_0\end{pmatrix},
 \quad a=i-j,\quad A_0=i^2+ij+j^2+\kappa,\quad
 b=o-p,\quad B=o^2+op+p^2+\kappa .
\]
Its signed score is s=det C_E. Write the opposite row F similarly as \(C_F=(\begin{smallmatrix}h&k\\K&H\end{smallmatrix})\), with \(h=x-y,k=v-w,\ H=h^2-3xh+3x^2+\kappa\). We count the *original positive* octets with det \(C_F=s\); any restrictions or weights in [0,1] are allowed by domination.

**Theorem.** The locus \(\det(C_F-C_E)\det(C_F+C_E)=0\) costs \(L n^5\), with no assumptions on gap signs, ambient size relative to \(n\), or genuine-root disjointness. More generally, after seeing the complete four-root row E one may nominate J rational matrices \(C=(\begin{smallmatrix}a&b\\B&A_0\end{smallmatrix})\) of determinant s and polynomial height. For all nominees with \(a bB\ne0\), the union of \(\det(C_F\mp C)=0\) costs \(L J n^5\); the entries do **not** have to belong to another true row. For each fixed E and nominee the bound on the opposite row is \(L n\). The fourth-degree graph below contains the very cubic boundary on which a direct resultant at k=0 is useless: its constant in k is \(-b(hH-s)\). Compare [the fifth-head polynomial receiver](https://github.com/Su-long-ai/math/blob/c1faa6fdba3dd85289a99a69eebe660ff85a14b2/notes/support-dual-ordinary-prime-curves.md). The theorem handles this actual tangency family, **not every cubic-boundary covariant**.

**Proof.** First discard the actual zero score: the nonzero fibers of \(f(i)-f(j)\) contain at most L chords (factor out the nonzero difference; its cofactor fixes a quadratic), the zero fiber is \(O(n)\), so \(U_0\ll Ln^2\). For any fixed s one likewise has \(U_s\ll Ln^2\) by summing over the upper chord, separating zero lower score. An original E with \(a b B=0\), or F with zero lower gap \(k=0\), has only \(O(n^3)\) choices on that shore and so costs \(L n^5\). In the forecast version, zero lower gap on F can just be removed once in the union. Assume \(s a b B k\ne0\), and write \(A_0=A'\) in the formulas below.

Fix E, its forecast C, the sign \(\epsilon=\pm1\), and the genuine upper head x of F. Define
\[
 \lambda=aH+A'h-bK-Bk.
\]
Then \(\det(C_F-\epsilon C)=2s-\epsilon\lambda\), so \(\lambda=2\epsilon s\). Eliminating K using \(kK=hH-s\) gives the true quadratic
\[
 Bk^2-(aH+A'h-\lambda)k+b(hH-s)=0.
\]
The discriminant on this trace is
\[
 \Delta=(aH-A'h)^2+4s(h-\epsilon a)(H-\epsilon A').
\]
If \(h=\epsilon a\), there is only one h, hence at most two k and at most two lower chord lifts for each nonzero k and determined K. Otherwise define \(z=(H-\epsilon A')/(h-\epsilon a)\). Two simultaneous rational squares follow, with no lift chosen:
\[
 \begin{split}
 P(z)&=(az-A')^2+4s z =
 [\, (2Bk-aH-A'h+\lambda)/(h-\epsilon a)\,]^2,\\
 Q_x(z)&=z^2+(6x-4\epsilon a)z+4(\epsilon A'-\kappa)-3x^2
 =(2h-3x-z)^2 .
 \end{split}
\]
Here \(\operatorname{disc} P=-16sbB\ne0\) and
\(\operatorname{disc}Q_x=16(3x^2-3\epsilon ax+a^2+\kappa-\epsilon A')\) vanishes at at most two x. For either root \(\alpha\) of P, \(Q_x(\alpha)\) is quadratic in x with leading coefficient −3. Hence P and Q share a root at at most four further x. Even at these exceptional heads, the y in A gives at most n choices for h, then the prior quadratic gives at most two k and at most two lower chord lifts. These **six heads are counted once for all h**, not six exceptions per h.

At any other head write \(P=p_2z^2+p_1z+p_0,\ Q=q_2z^2+q_1z+q_0\), \(d_P=\operatorname{disc}P,d_Q=\operatorname{disc}Q,\ c=4(p_2q_0+q_2p_0)-2p_1q_1\). The finitely many z with \(PQ=0\) cause no issue. At every other rational z in the true pencil, \(u^2=P/Q\), and
\[
 \omega=2(p_2-u^2q_2)z+p_1-u^2q_1,\qquad
 \omega^2=d_P+c u^2+d_Q u^4.
\]
Thus \(Z=d_Q u^2,\ Y=d_Q u\omega\) gives \(Y^2=Z(Z^2+cZ+d_Pd_Q)\). This elliptic curve is nonsingular: \(d_Pd_Q\ne0,\ c^2-4d_Pd_Q=16\operatorname{Res}(P,Q)\ne0\). It has rational nonzero 2-torsion \((0,0)\). Every original input, resultant, and rational coordinate here has polynomial height; clearing Weierstrass denominators has polynomial cost. [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) with a common sufficiently large fixed polynomial height bound puts at most L rational points here, uniformly in E, C and x. This applies to **rational** z as written: recover \(u^2\) from Z and solve \(P-u^2 Q=0\), never an identically zero polynomial. For each z the equation \(h^2-(3x+z)h+3x^2+\kappa-\epsilon A'+\epsilon a z=0\) permits two h. For each h, the true quadratic permits at most two k; the determined \(k,K\) fix \(v,w\) up to two. Summing the n ordinary heads and at most six exceptional heads proves the claim.

**Scope for congruences.** A product of distinct primes forcing the same signed tangency on all factors forces exact tangency when greater than the absolute integer determinant bound (for the actual C, \(O_\kappa((1+M)^3)\)); if signs vary the product must instead exceed the bound for the *product* of the two signed determinants (or a sufficiently large one-sign subproduct must be known). No earlier secant/translation packets in this project are claimed to supply either criterion. For general relative trace the square completion gains the nonzero constant \(4sbB(1-\lambda^2/(4s^2))\) after centering at \(\lambda/(2s)\). The argument cannot simply be applied to all traces.

[Reproducible exact regression](https://github.com/Su-long-ai/math/blob/fa4aa8d7938cb2f013d90dce1c6ef493146792e3/experiments/relative_trace_rank_one_pencil.py): symbolic identities and all pairs of internally distinct rows on [-6,6], at κ=0,−2,5. With all eight roots distinct and ordinary nonzero elliptic coordinates, the two signs give respectively (317,8), (371,80), (857,79) unordered pairs in the deterministic orientation tested. Examples at κ=0: \((-6,2,3,6;1,-3,-1,-4)\) has \(s=-35,\lambda=-70,z=-7/4\); \((-5,-1,-2,5;-3,3,1,4)\) has \(s=9,\lambda=-18,z=-4\). This tests the identities on actual positive unweighted rows; it is not evidence of a supply of tangent contacts on excess.
