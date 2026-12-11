# Exact repeated-root payment for the actual quartic difference

**Scope.** This handles integer discriminant zero, not arbitrary square discriminants, not an unknown nonzero square class, and not the unrestricted eighth-moment bound. The polynomial is the actual difference of the two literal four-root products in the [multiplicative projection](https://github.com/Su-long-ai/math/blob/e3b63c6586dd069620dea65c7db9009d83ab3c6a/checkpoints/original-paired-evaluations-and-negative-quartic-difference-discriminant.md).

Let \(A\subset[1,M]\cap\mathbb Z\) have \(n\) roots, with \(M\) polynomial in \(n\), and \(f(x)=\alpha x^3+\beta_0 x^2+\gamma_0x+\nu\) a fixed integral cubic, \(\alpha\ne0\). Put
\[
 P_X(Z)=\prod_{j=1}^4(Z-x_j),\qquad
 P_Y(Z)=\prod_{j=1}^4(Z-y_j),\qquad D=P_X-P_Y .
\]
The actual \(X,Y\) have identical exact \(f\)-subtotal. Count only proper words (in particular all eight real raw roots distinct) and \(\deg D=3\). The following fixed-height bound holds, with \(L=M^{o(1)}\):
\[
 \#\{\text{such actual words with }\operatorname{Disc}(D)=0\}
  \ \ll\ L n^5 M^{\,17-12\sqrt2}.
\]
At \(M\asymp n^2\), this exact class is therefore negligible against \(n^{5+\delta}\) for \(\delta>34-24\sqrt2\), in particular the existing two-evaluation \(\delta>1/3\) window. For general polynomial height use the displayed comparison, not a blanket all-height statement.

## 1. True early divisor and exact Newton polynomial

A repeated root of a cubic over \(\mathbb Q\) is rational: otherwise all its distinct conjugates would be repeated and the degree would be at least four. Write it as \(\tau=t/u\), \(u>0,\ (t,u)=1\). Gauss's lemma over \(\mathbb Z\) gives
\[
 D(Z)=(uZ-t)^2(aZ+b),\qquad a,b\in\mathbb Z,\quad a\ne0.
\]
This also includes a triple root. Freeze the **actual** four \(X\) roots and one actual \(Y\) head \(y_0\). Let \(m=uy_0-t\), \(w=Z-y_0\), and \(B=ay_0+b\). Since \(D(y_0)=P_X(y_0)\ne0\),
\[
           m^2 B=P_X(y_0),\qquad (m,u)=1,\quad m B\ne0 .
\]
The early integer \(P_X(y_0)\) is nonzero by raw privacy. Both signs of \(m\), and hence \(B\), lie in a genuine \(L\)-size early divisor list; we do not assume \(u\) is early.

Write \(E_i=e_i(X-y_0)\) and \(D(w)=D_3w^3+D_2w^2+D_1w+D_0\) in the shifted variable. The \(Y-y_0\) elementary symmetric functions of orders \(1,2,3\) are \(E_1+D_3,E_2-D_2,E_3+D_1\). Let \(\beta=3\alpha y_0+\beta_0\) and \(\gamma=3\alpha y_0^2+2\beta_0y_0+\gamma_0\). The sectional exact score equation is the difference of
\[
 {\cal F}(E_1,E_2,E_3)
     =\alpha(E_1^3-3E_1E_2+3E_3)+\beta(E_1^2-2E_2)+\gamma E_1
\]
at the two elementary vectors. Initially, \(D_3=u^2a,\ D_2=u^2B+2um a,\ D_1=m^2 a+2umB\). Modulo \(u\), the score equality therefore gives \(u\mid3\alpha m^2 a\), and hence \(u\mid K a\) for \(K=|3\alpha|\). With the **integer** \(v=K a/u\ne0\), the coefficients become
\[
 D_3=u^3 v/K,\qquad D_2=u^2(B+2m v/K),\qquad
 D_1=u(m^2 v/K+2mB).
\]
In particular \(u^3 |v|\ll_f M\) since \(|D_3|=|\sum Y-\sum X|\ll M\). Write \(W(u,v)\) for the displayed score difference after substitution; multiply by a constant to clear rational coefficients if desired. It is divisible by \(u\), and \(G=W/u\) has degree three in \(v\), degree eight in \(u\), and total degree eleven, with unique top monomial proportional to \(\alpha u^8 v^3/K^3\).

For any accepted pair \((u,v)\), the known sign of \(m\) gives \(\tau=y_0-m/u\). The actual nonzero \(u^4P_X(\tau)=\prod_X(t-u x_j)\) equals the corresponding \(Y\) product. If \(\tau\) were an actual raw \(X\) root it would also be a \(Y\) root, contradicting privacy. The integer divisor bound gives at most \(L\) actual \(Y\) completions at known \((m,u,v)\), uniformly at the stated polynomial height. In particular the subfamily with an integer repeated root is already \(\ll L n^5\).

## 2. Independent pole calculation and absolute irreducibility

Work on the smooth projective normalization of any geometrically irreducible component of \(G=0\) containing admissible points. There is no vertical line: for \(u\ne0\) the leading \(v^3\) coefficient is nonzero, and
\[
 G(0,v)=3\alpha(m^2 v/K+2mB)
\]
is a nonzero polynomial. There is no horizontal line with \(v\ne0\) by the leading \(u^8\) coefficient; also \(G(u,0)=B(A_0u+6\alpha m)\), \(A_0=3\alpha E_1+2\beta\), is not identically zero. Thus both coordinate functions are nonconstant on each component.

At a pole of \(u\) of order \(r>0\), if \(\operatorname{ord}(v)<2r\), then \(D_3\) has pole order \(k=3r-\operatorname{ord}(v)>r\). The leading \(\alpha D_3^3\) then strictly dominates the mixed \(e_1e_2\) term and all other score terms. More explicitly, if \(v\) has a pole of order \(s\), then \(D_2,D_1\) have pole orders at most \(2r+s,r+s\); if \(v\) is finite they are at most \(2r,r\). Thus every \(u\)-pole is a \(v\)-zero of order at least \(2r\), in particular \(v\to0\) above \(u=\infty\).

Every \(v\)-pole lies over \(u=0\): at finite nonzero \(u\), \(D_3^3\) alone dominates as \(v\) grows. Suppose \(u\) has zero order \(r\) and \(v\) pole order \(e\). If \(e\le r\), the only term of smallest vanishing order \(r-e\) in the score difference is \(3\alpha D_1\), whereas \(D_2,D_3\) have orders at least \(r,2r\); impossible. If \(r<e\le3r\), \(D_1\) alone gives the maximal pole order \(e-r\). If \(e>3r\), put \(k=e-3r\); the potentially maximal three Newton terms have orders \(3k,2k+r,k+2r\). Unless \(k=r\), one uniquely dominates. Thus any \(v\)-pole has \(e=4r\), and the nonzero residue \(c=\operatorname{Res}(u^4v/K)\) satisfies
\[
           \alpha c(c^2+6mc+3m^2)=0 .
\]
Indeed \(uD_3\), \(u^2D_2\), \(u^3D_1\) have residues \(c,2mc,m^2c\), respectively; all lower score terms vanish after multiplying by \(u^3\). Consequently \(c=m(-3\pm\sqrt6)\).

This proves **absolute irreducibility for every actual early prefix** in §1, rather than a generic irreducibility assertion. If \(G\) has a factor linear in \(v\) over \(\overline{\mathbb Q}\), it gives a rational function \(v(u)\), with no pole except possibly \(u=0\) and tending to zero at \(u=\infty\). It must have a pole at zero (else it is the constant zero). Then its residue \(u^4v/K\) must be one of the two nonzero displayed irrational values; a linear factor defined over \(\mathbb Q\) cannot do this. There are at most two such rational-function branches over \(\overline{\mathbb Q}\): substitute \(v=Kz/u^4\); the polynomial \(u^4G(u,Kz/u^4)\) is regular at \(u=0\), specializing there to \(\alpha z(z^2+6mz+3m^2)\), whose two nonzero roots are simple. Each admits at most one formal power-series lift, by the nonzero derivative, and cannot support a repeated factor. Because \(G\) is cubic in \(v\) and has no factor in \(u\) alone, geometric reducibility must fall into either degrees \(1+2\) in \(v\), whose unique linear factor descends to \(\mathbb Q\), or three linear factors, impossible with only two distinct lifts. Thus \(G\) is absolutely irreducible **of total degree eleven**. No sign choice for \(B\), preassigned early raw ordering, or coefficient-height condition is used in this argument.

## 3. Uniform integer-point bounds and exponents

A symmetric fallback is [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf#page=17), the coefficient-uniform \(O_{d,\varepsilon}(H^{1/d+\varepsilon})\) bound for an absolutely irreducible affine plane curve in an \(H\)-side square. Translating the box and increasing \(H\) by a constant is harmless. Dyadically \(u\asymp U, |v|\ll M/U^3\). Use \(O(U)\) for small \(U\), \(O(M/U^3)\) for large \(U\) (each fixed nonzero \(v\) has bounded roots in \(u\)), and the square bound in the middle. With the degree-eleven gate this gives \(LM^{1/14}\): in the middle band \(M^{1/14}\le U\le M^{13/42}\) one has \(V\ll M^{11/14}\), so the square side is \(\ll M^{11/14}\). All dyadic seams can be absorbed into \(L\); this fallback is not needed for the stronger exponent.

For the actual anisotropic bound use [Chow–Dietmann, Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6). Its hypotheses are an irreducible integer polynomial of fixed degree and a genuine integer coordinate box with separate bounds \(U,V\ge1\). Its uniform bound is
\[
 T_{\rm box}^{\varepsilon}\exp\!\left(\frac{\log U\,\log V}{\log T_{\rm box}}\right),
 \qquad
 T_{\rm box}=\max_{\text{occurring }u^i v^j}U^iV^j .
\]
Here it applies to the degree-eleven geometric component and \(T_{\rm box}\ge U^8V^3\) by the actual nonzero top monomial. Take \(V\asymp\max(1,M/U^3)\). Ignoring fixed factors in the logarithms, write \(U=M^a,V=M^b\); \(3a+b\le1\). Then
\[
 \max\frac{ab}{8a+3b}
   =\max_{3a+b=1}\frac{1}{8/b+3/a}
   =\frac{1}{(\sqrt8+3)^2}=17-12\sqrt2.
\]
The degenerate endpoint where \(U\) or \(V\) is \(O(1)\) has \(O(1)\) integer solutions by the polynomial per-coordinate root bounds. Summing the dyads and early divisor choices, then the \(O(n^5)\) true early prefixes proves the stated bound.

## 4. Literal pointwise exception and independent finite audit

The exponent bound does not say exact repeated roots are impossible. For example \(X=(4,24,10,30)\), \(Y=(8,12,5,60)\), and fixed \(f(x)=17x^3-176477x\) give an actual proper word. Here \(P_X-P_Y=Z^2(17Z-180)\), so the integer discriminant vanishes even though the actual prime 67 supplies two distinct eligible sites 0 and 50.

The main multi-prime factor-type proof is not repeated here. Its different-matching step uses actual raw congruence graphs: if all marked polynomial differences vanish mod several primes, fix the separate match permutations; leave one nonzero-score pair open in one chosen prime's matching. On the other six raw vertices three edges survive for that prime and at least two per other prime. A predetermined raw palette with bounds \(L n/R_I\) in each residue class at every marked subproduct \(R_I\) counts the known vertices by ordering them and reading all earlier-neighbor residue constraints together. Distinct matchings or alternating cycles do not reduce the number of edges paid this way. The last actual nonzero binary score difference has \(L\) lifts. The palette reduction retains original weight for typical tuples **without** ratio extremality: any fixed true raw root has average occupancy \(\ll 1+Ln/R_I\), since each other actual root has bounded candidate prime divisors; hence each true original octet has only \(o(1)\) probability of losing any vertex when the cutoff is made larger by a subpower factor. This is separate from simultaneity of factor types or root-site masks.

[GitHub run 48816901609](https://github.com/Su-long-ai/math/actions/runs/48816901609) at source f85ec67b5087e94f7dd65ed5e5b3b28c2c71fdb8 independently verifies both evaluations, direct multiplicative-character expansion, true proper non-diagonal \(D\equiv0\), the quadratic-extension projector, and simple vs repeated finite-field factors. Finite integer double-root and multi-prime joined regressions are checked separately from the asymptotic assertions above.


[GitHub run 48819438103](https://github.com/Su-long-ai/math/actions/runs/48819438103) at source 462603b09cde2322d64193ae09a42aa8cae902f7 verified the joined actual \(p=7,q=5\) case on positive pure cubes: 47,232 proper all-null raw words with genuinely different matchings and 6,912 proper opposite-sign marked incidences. For example \(X=(1,9,10,18),Y=(3,4,15,16)\) has actual score \(7562\), with first matching \((1,15),(9,16),(10,3),(18,4)\) and second \((1,16),(9,4),(10,15),(18,3)\). It also independently verified the above exact integer double root, and a proper fractional repeated root \(1/2\) for \(X=(11,18,5,158)\), \(Y=(4,53,23,32)\), \(f(x)=20x^3-939431x\). For this latter actual word, \(y_0=4,(u,m,v,B)=(2,7,-600,308)\); the exact expanded Newton curve vanishes at that pair and its computed highest Laurent edge is proportional to \(c(c^2+6mc+3m^2)\), as used in §2.

A simpler bounded-height receiver for any proper \(D\ne0\) with an integer rational root (repeated or not) is worth distinguishing: \((Z-t)\mid D\) yields \(y_0-t\mid P_X(y_0)\) on five actual early roots, and the exact product then finishes as in §1, at \(Ln^5\). For a rational root denominator at most \(U\), the same primitive linear factor gives \(Ln^5U\). This does not pay the remaining nonsingular rationally reducible or fixed nonsquare-class octets.


The independent [Github Actions 48821073872](https://github.com/Su-long-ai/math/actions/runs/48821073872), source b6d068898db9d9cbb36226761803775d80e34c6c, checked complete complex Fourier transforms on all binary-cubic coefficient vectors for \(p=5,7\), and the centered evaluation-frame overlaps on the entire actual constraint graph at each test level. The three exact nonzero-discriminant type counts (completely split, linear times irreducible quadratic, irreducible) are respectively \((80,240,160)\) and \((336,1008,672)\). Off-diagonal finite-site overlaps are \(1/5,1/7\) as applicable; \(\infty\)-site centered characters are orthogonal to all finite ones. The run verifies pure and nonpure score graphs, the exact null and triple-root corrections in the bounded factor-type kernels, and a separately weighted actual cubic exact level \(C=9828\). These Fourier and factor-type arguments are independently now associated with the main ledger; this note only gives the additional absolute singular count and audit.
