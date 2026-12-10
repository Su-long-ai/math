# Actual sparse cubic trace: no lossless joint transfer, even without a large covering coset

These are counterexamples to lossless transfer from the genuine two-phase moment to the scalar trace. They are **not** counterexamples to the proposed scalar \(M^\varepsilon n^5\) bound. All weights below are actual indicators and both scores are exact, not approximate.

Write
\[
F_A(x,t)=\sum_{a\in A} e(xa+ta^3),\quad
J_8(A)=\int_{\mathbb T^2}|F_A|^8,\quad
S_8(A)=\int_{\mathbb T}|F_A(0,t)|^8.
\]
[Wooley's ninth moment and Bourgain's sixth moment, as stated in Maldague §1.1](https://arxiv.org/html/2612.07774v1#S1.SS1), imply for a native interval \(I=[m,2m)\)
\[
J_8(I)\le J_6(I)^{1/3}J_9(I)^{2/3}\ll_\varepsilon m^{13/3+\varepsilon}.
\]
[Maldague's Theorem 2](https://arxiv.org/html/2612.07774v1#S1.SS2) improves the contribution on every fixed positive fraction of the native maximum \(m\) to \(O_\varepsilon(m^{4+\varepsilon})\). Indeed its coefficient norm floor is \(C m^{3/4}\).

## 1. Primitive critical shell and matched amplitude gap

Take \(A_0=m[m,2m)\), and \(A=A_0\cup\{m^2+1\}\). Then \(A\subset[m^2,2m^2)\), \(|A|=n=m+1\), and \(\gcd A=1\). The dilation is exactly \(F_{A_0}(x,t)=F_I(mx,m^3 t)\), a Haar-preserving pullback for both ambient tori. The scalar trace has \(S_8(A_0)\gg m^5\), either by Cauchy on its \(O(m^3)\) distinct normalized fourfold sums or by integrating \(|F_I(0,t)|\gg m\) for \(|t|\le c m^{-3}\). Adding a root preserves the scalar full moment lower by positive coefficient comparison; the two-phase \(L^8\) norm increases by at most one.

More strongly fix any \(0<\rho<1\). Choose the constant in the small arc so the native scalar trace is \(\ge (\rho+1)m/2\). Pulling that arc back via the dilation and subtracting the possible one unit from the new root shows
\[
\int_{\{|F_A(0,t)|\ge\rho n\}} |F_A(0,t)|^8dt\gg_\rho n^5 .
\]
On the corresponding full two-phase level, \(|F_{A_0}|\ge \rho n-1\ge \rho m/2\) and \(|F_A|\le(1+O_\rho(1/m))|F_{A_0}|\). The two-phase contribution is \(O_{\rho,\varepsilon}(n^{4+\varepsilon})\) by the cited high-amplitude theorem after exact dilation. Thus matched scalar vs joint at fixed fraction loses a factor \(n^{1-\varepsilon}\); the full-moment gap is at least \(n^{2/3-\varepsilon}\). A mere global gcd-1 hypothesis does not repair it.

## 2. No large covering coset, and no assumed interference cancellation

For any fixed \(0<\eta<1\), there are sets \(A\subset [X,2X)\), \(X\asymp n^2\), of size \(n\) with the properties
\[
\begin{split}
\gcd A&=1,\\
\max_{q\ge n^\eta,\,a\bmod q}|A\cap(a+q\mathbb Z)|&=o(n),\\
J_8(A)&\ll_\varepsilon n^{4+\varepsilon},\\
\int_{\{c_1 n^{12/13}\le |F_A(0,t)|\le c_2 n^{12/13}\}} |F_A(0,t)|^8dt
&\gg n^{60/13}.
\end{split}
\]
In particular no-loss, or even \(n^{8/13-\varepsilon}\)-loss, full scalar-from-joint transfer cannot hold just by forbidding a macroscopic covering by a large-modulus residue class. This intermediate-amplitude witness is distinct from the fixed-fraction one in §1.

Put \(m=\lfloor n^{12/13}\rfloor\), pick a prime \(d\asymp n^2/m\) by Bertrand, \(X=dm\), and take \(A_0=d[m,2m)\). Add a deterministic anchor \(X+1\) and a uniform \((n-m-1)\)-subset \(B\) of nonmultiples of \(d\) in \([X,2X)\) excluding that anchor. There are \(\asymp X\) eligible points. The anchor ensures the overall gcd bound. Exact Haar normalization gives \(J_8(A_0)\ll m^{13/3+\varepsilon}\ll n^{4+\varepsilon}\).

Here is a direct counting bound \(\mathbb E J_8(B)\ll n^4\). Stratify the eight ordered slots by their partition into \(k\) distinct actual roots. If every multiplicity coefficient cancels across the two sides, \(k\le4\) and the expectation is \(O(n^4)\). Otherwise, at least two of the net integer coefficients \(c,c'\) are nonzero, since their sum is zero. Pin the remaining \(k-2\) distinct roots. The ordinary identity gives \(c x+c'y=L\). Substitute into the cubic identity. Its cubic coefficient is nonzero unless \(|c|=|c'|\); its quadratic coefficient is then nonzero unless \(L=0\). If both vanish, the ordinary line would force \(x=y\) or \(x=-y\), forbidden by distinct positive roots. Thus at most three pairs remain. There are \(O(X^{k-2})\) ambient possibilities, and any specified \(k\) eligible roots are all sampled with probability \(O(n^{-k})\), giving \(O(n^{k-4})\le O(n^4)\). A fixed-factor Markov inequality gives the required sampled \(J_8(B)\) with probability bounded away from zero; Minkowski adds \(A_0\) and the anchor.

For a congruence modulus \(q\ge n^\eta\) and \(q\le X\), the mean of the sample in one residue class is \(O(n^{1-\eta})\). The hypergeometric upper tail at \(n^{1-\eta/2}\) is at most \((O(n^{-\eta/2}))^{\lfloor n^{1-\eta/2}\rfloor}\): choose that many points in the residue class and use their joint inclusion probability. A union bound over \(O(X^2)\) residue classes shows the max bound simultaneously with the moment event above. For \(q>X\), each residue class intersects the whole shell in at most one point. The core size \(m=o(n)\) and one anchor do not affect the assertion.

Finally set \(B'=B\cup\{X+1\}\). At \(t=(k+\tau)/d^3\), \(k\in\mathbb Z/d^3\mathbb Z\) and \(|\tau|\le c m^{-3}\), the core has magnitude \(\asymp m\), uniformly in \(k\). For every fixed \(\tau\), discrete Parseval gives
\[
\frac1{d^3}\sum_k |F_{B'}(0,(k+\tau)/d^3)|^2\le
\#\{x,y\in B':x^3\equiv y^3\pmod{d^3}\}\le 3n .
\]
All \(x,y\in B'\) are units modulo \(d^3\); hence each cube value has at most three unit preimages in this modulus, and the actual shell is shorter than the modulus. For all but \(O(n/m^2)=o(1)\) of the \(k\)'s, the padding cannot cancel a fixed fraction of the core, or inflate the total above a fixed larger fraction. Integrate \(\tau\) over these disjoint pulled-back intervals for a contribution \(\gg m^8 m^{-3}=m^5\). No claim that padding phases behave as random independent signs is needed.
