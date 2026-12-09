# Named common divisors of the two actual recuts after five physical roots

**Scope.** This is a conditional receiver on the original integer octet, not a supplier of an auxiliary prime, not a full-\(J=H'/I\) square sieve, and not a signed correlation. The unrestricted eighth moment stays open.

Let \(f(X)=X^3+\kappa X\) with fixed integral \(\kappa\), and use the actual common nonzero lag
\[
 t=f(a)-f(b)-f(y)+f(v)=f(A)-f(B)-f(Y)+f(V)\ne0 .
\]
The roots are taken from a real integer palette of \(n\) points of height \(O(M)\). No independent residues are substituted for real roots. Put
\[
 \ell=a-b,\quad e=y-v,\quad P_1=(a-b)(y-v),\quad P_2=(a-y)(b-v),
\]
\[
 D_G=P_1-(A-B)(Y-V),\quad D_C=P_2-(A-Y)(B-V),\quad
 G=f(a)-f(b)-f(A)+f(B),
\]
\[
 d_1=\ell-(A-B),\quad d_2=e-(Y-V).
\]
In the literal chart \(H'=GD_G/(d_1d_2)\); on the actual \(C\)-cut the integer \(I\) is \(D_C\) times true unary factors and the fixed score \(C\). Exclude exact zero literal words and raw denominators when using the rational expression. Suppose \(P_2(A-V)\ne0\). These two factors also occur as prime vetoes, not as unverified units.

### 1. Four genuine common-support cases

Expose the five physical values \(a,b,y,v,V\), retaining \(A,B,Y\) as unknowns. Let \(q\nmid 6P_2\) be a **named** prime, and retain the cell only with \(q\nmid A-V\). If \(q\mid D_C\) and \(q\) divides at least one of \(D_G,G,d_1,d_2\), there are at most **54** triples \((A,B,Y)\bmod q\) satisfying the original lag on these gates. All four case calculations also retain the full divisibility by powers of \(q\) at the next, six-root read after exposing \(A\).

#### Two determinant factors

Write \(h=A-V\), \(M_+=A+V=h+2V\), \(K=P_1+P_2\), \(\Delta=P_1-P_2\), and \(S=M_+-B-Y\). Simultaneous determinant congruences modulo any \(q^a\) with \(q\nmid6hP_2\) give \(Y-B=W=\Delta/h\), since
\[
 (A-B)(Y-V)-(A-Y)(B-V)=(A-V)(Y-B).
\]
Also \(P_1+P_2=(h^2+W^2-S^2)/2\) modulo that power. The fixed lag, using the cubic score of a binary pair in sum/difference coordinates, gives
\[
 4t=S(3M_+^2+h^2+4W^2-2K+4\kappa)+6M_+(K-W^2).
\]
Consequently \(q^a\) divides the genuine polynomial value
\[
 \begin{split}
 R_D(h)={}&h^2[4t h^2-6M_+(Kh^2-\Delta^2)]^2\\
 &-[(h^2-2K)h^2+\Delta^2]
       [(3M_+^2+h^2-2K+4\kappa)h^2+4\Delta^2]^2.
 \end{split}
\]
For each five-root read this polynomial has degree exactly 12 and leading coefficient \(-16\), because \(M_+=h+2V\). Thus there are at most 12 choices of \(h\bmod q\), then at most two choices of \(S\bmod q\); \(S,W\) give \(B,Y\) uniquely. This is a necessary receiver, not an assertion that every root of \(R_D\) is a genuine match.

#### One determinant and the crossed score

Put \(G_0=f(a)-f(b)\), \(G_1=f(y)-f(v)\). On \(G=0\bmod q^a\) the actual lower lag implies \(f(Y)-f(V)=G_1\bmod q^a\). On \(D_C=0\bmod q^a\), \(A-Y\) is a unit and \(B=V+P_2/(A-Y)\). Write \(L=A-Y\). Then the second score equation, after multiplying out \(L^3\), gives
\[
 F_G(A,Y)=L^3(f(A)-G_0)-(VL+P_2)^3-\kappa(VL+P_2)L^2=0\bmod q^a .
\]
For fixed \(Y\) this is monic of degree 6 in \(A\). There are at most three \(Y\bmod q\), at most six \(A\) per \(Y\), and \(B\) is read uniquely. Also
\[
 R_G(A)=\operatorname{Res}_{Y}\big(f(Y)-f(V)-G_1,F_G(A,Y)\big)
\]
is monic of degree 18 in \(A\), by the norm product over the monic cubic in \(Y\), including multiplicities. The integral resultant identity gives \(q^a\mid R_G(A)\).

#### One determinant and a difference of gaps

If \(d_1=0\bmod q^a\), then \(B=A-\ell\). In \(D_C=0\bmod q^a\), \(L=A-\ell-V\) is a unit and \(Y=A-P_2/L\). The actual lower lag becomes
\[
 R_1(A)=L^3\big(f(A)-f(A-\ell)+f(V)-t\big)
             -(AL-P_2)^3-\kappa(AL-P_2)L^2=0\bmod q^a.
\]
This has degree 6, leading coefficient \(-1\) (the difference of the two cubics in the first term has degree at most two). Each root gives at most one \(B,Y\bmod q\).

If \(d_2=0\bmod q^a\), put \(Y_0=V+e\). Now \(Y=Y_0\), \(L=A-Y_0\) is a unit and \(B=V+P_2/L\). The actual lag gives
\[
 R_2(A)=L^3\big(f(A)-f(Y_0)+f(V)-t\big)
             -(VL+P_2)^3-\kappa(VL+P_2)L^2=0\bmod q^a .
\]
This is monic of degree 6. Again each root fixes the other two residues. Summing the four case caps gives \(24+18+6+6=54\), with overlaps harmless. The unit \(P_2\) was used only to invert a gap factor forced nonzero by \(D_C=0\); it is known from the four upper roots. The condition \(q\nmid h\) is needed on the two-determinant case and is kept uniformly in all four cases.

### 2. Integral support and genuine counting consequences

With \(A\) now exposed, let \(R(A)=R_D(A-V)R_G(A)R_1(A)R_2(A)\). After the five-root read it is a degree-42 polynomial in \(A\) with leading coefficient \(16\); all its values and coefficients have polynomial height. Away from the primes of \(6P_2h\), the whole integer gcd
\[
 \gcd\!\left(|D_C|,\left|\operatorname{num}(H')\operatorname{den}(H')\right|\right)
\]
divides \(R(A)\) at each prime, not merely in radical. Indeed for each of the four raw factors \(F_i\) of \(H'\) we have \(v_q(R_i)\ge\min\{v_q(D_C),v_q(F_i)\}\). The sum of these minima majorizes \(\min\{v_q(D_C),\sum_i v_q(F_i)\}\), which in turn pays the gcd with the reduced rational word. Here the \(F_i\) are \(D_G,G,d_1,d_2\). The rational chart must be live over the integers; no convention for an undefined fraction is used.

The support failure \(R(A)=0\) is globally \(M^{o(1)}n^5\) on the nonzero-lag chart. After choosing the upper four and \(V\), only 42 choices of the actual \(A\) are possible. If \(f(A)+f(V)-t\ne0\), the final equation for \(B,Y\) has \(M^{o(1)}\) finishes: use oddness to write it as a nonzero binary difference and factor its gap. If this sum is zero, choose \(A,V\) first after the upper four: their sum of scores is the known nonzero \(t\), so they have \(M^{o(1)}\) possibilities, and a zero sum of two cubic scores gives \(O(n)\) last pairs. This independently pays that case. Upper roots with a repeated signed-slot pair may be treated by the usual global coincidence deletion; the congruences themselves do not assert a live chart there. The case \(A=V\) is likewise outside this receiver. This is **six-root** early gcd support; it is not a pair of separately readable four-root vocabularies.

For a named squarefree \(m\) whose every prime satisfies the hypotheses and lies in the common support, the CRT gives at most \(54^{\omega(m)}\) residual triples modulo \(m\), even with a different guard at each prime. Given a residual triple, pick the actual \(B,Y\) in their residue classes and read \(A\) from the exact lag, costing \(O((1+M/m)^2)\) lifts for each residual triple. When the true palette is raw-residue-injective at a named \(q\), each of the at most 54 triples gives at most one actual completion without this archimedean loss. In particular the subfamily where this named prime is the original \(p\mid t\), with the stated residue injectivity and unit vetoes, has \(M^{o(1)}n^5\) actual records: the upper four already read nonzero \(t\), so there are divisor-many choices of \(p\) after the fifth physical root. This is not a statement about \(p\) at which \(I\) is required to be a unit: there \(D_C=0\bmod p\) was not eligible. An unknown off-lag \(q\) has no such small five-prefix menu. No fixed-cardinality residue bound at arbitrary prime-power depth, and no global payment for large unsupplied common support, is asserted.

For a fixed integral cubic of degree three, first pass to the standard integral depressed monic coordinates \(x'=3a_3x+a_2\). Its scores are a fixed nonzero integer scaling of the old scores, its gaps are a fixed scaling, and the finitely many new scale primes can be put in the veto.

**Literature check.** [Frenkel–Zábrádi](https://arxiv.org/abs/1712.01054) control valuations of gcds of univariate monic coprime polynomial values once a fixed resultant exists; the calculation above supplies the missing same-record polynomial and its nonzero leading terms. [Bodin–Dèbes](https://arxiv.org/abs/2105.13883) treat ambient integer density, not adversarial palette support. The formal [projective geometric sieve](https://arxiv.org/abs/2109.11167) allows general sets at detector level, but its main power-saving application is over function fields; [Bonolis–Pierce](https://doi.org/10.2140/ant.2024.18.1515) and [Bonolis–Pierce–Woo](https://arxiv.org/abs/2505.11226) require ambient box counting and varying geometry hypotheses, not the same sparse original \(C\)-weighted stock. None supplies the full \(J\) sign or its required mixed norm here.

**Regression.** [Exact integer and finite-field checks](../experiments/check-support-shared-odd-gcd-two-recut-receiver.js) exercise both recuts on distinct actual integer octets with true common lag, all four prime-power valuations, and the named-prime receiver on complete small residual charts. The count and leading-coefficient arguments above, not finite tests, are the proof.
