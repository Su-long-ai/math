# A high-good-gap cut and a numerator-height obstruction on the pure virtual curve

**A scoped pure-cube fixed-cell estimate and a barrier to another proposed near-height cut.** Use the original pure-cube switch with four positive distinct true roots \(X,Y,A,B\), exact \(a=X^3-Y^3,\ t=a+A^3-B^3\ne0\), and exact finite nonzero rational branch in the *cube* source coordinate \(z\). This is the same native cell and real coordinate as the [bounded virtual-fibre inverse](support-collective-rational-branch-virtual-fibre.md). We keep a fixed irreducible polynomial-height bounded-degree \(F_0(a,z)=0\) when one is supplied by that inverse. The good-gap estimate below counts true first four-blocks in this one actual fixed \(t\)-cell. Independently the exact branch formula bounds the numerator height, showing why a tempting cubic-height numerator-divisor shortcut cannot treat this residual. Neither statement infers the required good-gap concentration from the positive trace.

Use the literal integer moments
\[
 H=A-B-Y+X,\quad C=(A-X)^2-(B-X)^2-(Y-X)^2,\quad
 D=(A-X)^3-(B-X)^3-(Y-X)^3.
\]
Then \(t=3X^2H+3XC+D\). The pure critical quadratic in the normalized branch coordinate \(\xi=z/t\) is
\[
 Q(\xi)= (81 C^2H^2-108DH^3)\xi^2+
        (108C^3-162DCH)\xi-27D^2 .
\]
Here \(Q(\xi)=0\) is an exact relation for a true finite branch. Write \(\lambda=A-B,\ \beta=A-Y,\ W=B+Y-2X,\ \Lambda=\lambda\beta\); the exact moment identities are
\[
          C=-H^2+2\Lambda,\qquad D=H^3+3W\Lambda,\qquad W+2H=\lambda+\beta .
\]
All integer coordinates may be bounded by a constant times \(M\); coefficient heights for the supplied forecast are \(M^{O(1)}\).

## 1. High good squarefree support of the literal gap at a simple virtual point

Assume \(F_0(t,t)=0,\ F_{0,z}(t,t)\ne0\), and set \(R=-F_{0,a}(t,t)/F_{0,z}(t,t)\). Over a prime \(\ell\mid\lambda\) outside \(2,3,t,B-Y,F_{0,z}(t,t)\), the leading coefficient of \(Q\) is a unit because \(\gcd(\lambda,H)\mid t\). Reduction at \(\lambda=0\) gives the still-quadratic form \(-27H^6(\xi-1)^2\), so the rational \(\xi\) is \(\ell\)-integral and \(z\equiv t\bmod\ell\). With \(e=v_\ell(\lambda)\) we have \(a-t\in\ell^e\mathbb Z_\ell\). Taylor expanding \(F_0\) at \((t,t)\) with unit \(F_{0,z}\) gives \(v_\ell(z-t)\ge e\) and
\[
                 z-t=R(a-t)\pmod{\ell^{2e}} .
\]
Indeed if \(0<v_\ell(z-t)<e\), the linear z term is the unique term of smallest valuation. Then all quadratic and higher terms have valuation at least \(2e\).

Put \(x=\xi-1,\ w=\Lambda/H^2,\ d=W/H\). Regard \(d\) as a coefficient. After substituting the exact moments, the complete order-two part of \(Q(1+x)/H^6\) at \(x=w=0\) is
\[
                  -27\left[x+3(d+2)w\right]^2 ,
\]
and the constant and linear terms are zero. Here \(d\) is \(\ell\)-integral; terms of total order at least three vanish modulo \(\ell\) after division by \(\lambda^2\). Since \(a-t=-[(B+\lambda)^3-B^3]\equiv-3\lambda B^2\bmod \lambda^2\), the branch condition implies
\[
                      R H^3 B^2=t\beta^2\bmod\ell .
\]
This is a real edge equation at the prime divisors of the genuine companion gap, not a new independent switched q mark.

For a rational branch the quadratic discriminant
\[
 \operatorname{disc} Q=11664(C^2-DH)^3
\]
shows \(C^2-DH\) is an exact rational (hence integral) square, including the zero case. If the quadratic degree drops, \(3C^2=4DH\) (on \(H\ne0\)) and \(C^2-DH=C^2/4\) directly; the retained good \(\ell\) above in fact prevents this degree drop. The exact factorization is
\[
 C^2-DH=(A-B)(A-Y)\big[(A-X)(B+Y-2X)-(B-Y)^2\big].
\]
At an odd exponent \(\ell\mid\lambda\) with the preceding unit exclusions, \(\beta\equiv B-Y\ne0\), so the bracket must vanish mod \(\ell\). It reduces to \(H(2X+Y-3B)\); hence \(X\equiv(3B-Y)/2\bmod\ell\). Now \(t\equiv X^3-Y^3\), \(H\equiv3(B-Y)/2\), and eliminating \(t\) from the contact congruence gives
\[
        F(B,Y)=Y^2-3(R-1)B^2\equiv0,\qquad
        G(B,Y)=(3B-Y)^3-8Y^3-8t\equiv0\pmod\ell .
\]
For the first equation use \((3B-Y)^3-8Y^3=9(B-Y)(3B^2+Y^2)\) and divide only by the designated units. The signs use \(t=a+A^3-B^3\); reversing sign roles must recompute them.

Let \(L_\lambda\) denote the product of all such odd-exponent good primes, also omitting the fixed denominator of \(R\). The resultant in \(Y\) of the two displayed polynomials (clear the denominator of \(R\) in \(F\)) is a nonzero polynomial \(R_B(B)\): at \(B=0\), \(F\) is a nonzero scalar times \(Y^2\) and \(G(0,0)=-8t\ne0\); the indicated Y degrees remain two and three. Thus no slope exception, not even \(R=1\), makes \(R_B\) identically zero. At a literal \(B\) with \(R_B(B)\ne0\), \(L_\lambda\) is one of its divisor-many actual values. At each fixed \(L_\lambda\), \(F(B,Y)\bmod L_\lambda\) leaves at most \(2^{\omega(L_\lambda)}\) classes by CRT, since its leading coefficient is a unit at every included prime. If
\[
                              L_\lambda\ge M/n^\theta ,
\]
there are \(O(n^\theta M^{o(1)})\) choices for the actual \(Y\) in its true interval. For boundedly many literal \(B\) with \(R_B(B)=0\) simply choose \(Y\in A\) arbitrarily. Each known negative pair fixes \(X^3+A^3=t+B^3+Y^3\ne0\) on the positive true support; factoring the binary sum of cubes gives \(M^{o(1)}\) actual positive completions. Thus the high-good-gap sector of this one supplied simple pure virtual curve has
\[
                         O_\eta(M^\eta n^{1+\theta})
\]
true four-blocks. The hypothesis is on the odd good support, not on merely \(|\lambda|\ge M/n^\theta\).

### 1a. Some of the small-\(L_\lambda\) complement is paid by actual shared prime powers

A second part of the *same actual simple virtual cell* can use two coprime moduli together. For the shared-root modulus require \(R\ne0\) and retain only primes where \(2,3,t,F_{0,z}(t,t),R\) are all units. Define
\[
 g=\prod_{\ell\ {\rm good}}
          \ell^{\min(v_\ell(\lambda),v_\ell(B-Y))}.
\]
Then \(g\mid A,B,Y\), with these full prime-power exponents. Indeed put \(e=v_\ell(\lambda)>0\), \(j=v_\ell(B-Y)\), and suppose \(b=v_\ell(B)<\min(e,j)\). The actual companion score gives \(v_\ell(a-t)=e+2b\) (3 is a unit and \(b<e\)); the simple virtual derivative, with R a unit, gives the same valuation of \(x=(z-t)/t\). Write \(j'=v_\ell(\beta)\ge\min(e,j)>b\). Then \(v_\ell(w)=e+j'\), and \(v_\ell(d+2)=v_\ell(\lambda+\beta)\ge\min(e,j')>b\). Hence in the order-two square the \(x\) term dominates, giving valuation \(2e+4b\). Every higher term has at least one factor w since the exact polynomial has degree two in x; terms \(w^3,w^2x,wx^2\) and their higher w multiples all have strictly larger valuation because \(e,j'>b\). This contradicts exact vanishing, proving the assertion. If \(B-Y\) or \(\beta\) is zero in the local field, the corresponding valuation comparison only simplifies; actual roots still remain distinct as integers.

It follows that \(g^3\mid t-X^3\). At fixed g, the congruence \(X^3\equiv t\bmod g^3\) has at most \(3^{\omega(g)}\) residue roots by Hensel at the retained unit primes. To count, choose actual B, its divisor g, and one of at most \(M^{o(1)}(1+M/g^3)\) actual X in the box. Then \(A^3-Y^3=t-X^3+B^3\) is nonzero on genuine roots and has divisor-sized completion. Thus the shared sector with \(g\ge G\) costs \(M^{o(1)}n(1+M/G^3)\), without requiring g close to the entire height.

The good-gap resultant can also retain **full powers** when the other factor of the derivative discriminant is divisible. Denote that factor by
\[
      \delta=(A-X)(B+Y-2X)-(B-Y)^2,\qquad C^2-DH=\lambda\beta\delta .
\]
At a good prime with \(v_\ell(\lambda)=e>0\), \(\ell\nmid B-Y\) and \(j=v_\ell(\delta)>0\), let \(e'=\min(e,j)\). Write \(Q=A_Q\xi^2+B_Q\xi-27D^2\). The branch condition gives \((2A_Q\xi+B_Q)^2=11664(C^2-DH)^3\), with valuation of its square root \(3(e+j)/2\) (or infinite in the zero case). The linear-in-\((x,w)\) part of \((2A_Q(1+x)+B_Q)/H^6\) is
\[
             -54[x+3(d+2)w],
\]
and the remaining terms have valuation at least \(2e\). It follows that the contact identity after division by \(\lambda\) holds modulo \(\ell^{\min(e,(e+3j)/2)}\), which is at least \(\ell^{e'}\). The earlier linear conclusion \(X\equiv(3B-Y)/2\) also holds mod \(\ell^{e'}\) from \(\delta\bmod\lambda\). Thus \(F(B,Y)=G(B,Y)=0\) holds modulo this prime power, with the same exact resultant. Define \(L_*\) as the product of such \(\ell^{e'}\), also excluding primes at which \(R-1\) is not a unit. At these primes \(B\) is a unit by the contact with \(\beta,t\) both units, and \(F\) then makes Y and its own derivative units. Hensel gives at most two classes per prime power. When \(R=1\) exactly, \(F\) is \(Y^2=0\); one can keep \(\ell^{e'}\) for resultant attachment but use only the contained modulus \(\ell^{\lceil e'/2\rceil}\) on Y. If \(\delta=0\), use \(e'=e\) in this argument.

For a genuine B with \(R_B(B)\ne0\), both \(g\mid B\) and \(L_*\mid R_B(B)\) now attach by divisors. Their prime supports are disjoint, and Y is zero modulo g and belongs to at most \(M^{o(1)}\) classes modulo the indicated effective \(L_*\), hence modulo their product by CRT. The cubic sum completion in §1 applies. Thus in the unit-slope, unit-\((R-1)\) branch the same true \(M^{o(1)}n^{1+\theta}\) cut holds if
\[
                 \max(gL_*,g^3)\ge M/n^\theta ,
\]
with the above halving of \(L_*\) when \(R=1\). This covers near-full squarefree gap support outside the fixed bad-prime numerators and also some genuinely squarefull cases with large \(\delta\)-overlap or large shared endpoint gcd. It does not cover arbitrary \(\lambda\) with high square part and \(\delta,B-Y\) both \(\lambda\)-coprime, a tangent \(R=0\) with shared primes, or the excluded fixed coefficient primes. It is a true complement slice, not a way to sum the full complement.

## 2. An exact normalized numerator representation, and the cubic-height no-go

Write the normalized branch \(\xi=N/V\) in lowest terms, \(V>0,N\ne0\). The displayed quadratic gives \(N\mid 27D^2\). Thus
\[
                   L_N=\prod_{\ell\ne3}\ell^{\lceil v_\ell(|N|)/2\rceil}
\]
divides \(D\). It would be useful to have \(L_N\ge M^3/n^\theta\) on a significant sector, so that \(D/L_N\) were very small and its residue modulo the literal X could be forecast directly. In fact the **exact branch parametrization forbids this scale** at critical height.

Take \(H,D\ne0\), as on the retained smooth pure switch. If \(G(r)=D r^3+3C r^2+3H r\) is the actual source parameter cubic, a nonzero finite branch satisfies \(\xi=1/G(r)\), \(G'(r)=0\). Rationality above gives an integer \(\zeta^2=C^2-DH\), and the critical point has \(Dr=-C\pm\zeta\). Set
\[
       U=-C\pm\zeta,\qquad V_0=-C\mp\zeta,\qquad W_0=C\pm2\zeta
\]
with a consistent sign choice. The derivative identity gives \(G(r)=-r^2W_0\); both \(U,W_0\) are nonzero at a finite nonzero branch. Also \(U V_0=D H\). Consequently the actual branch is
\[
              \xi=-\frac{D^2}{U^2 W_0}
                 =-\frac{V_0^2}{H^2 W_0}.                        \tag{1}
\]
In particular the reduced numerator \(N\) divides \(V_0^2\) as an integer, and hence
\[
       L_N\mid V_0,\quad L_N\ll M^2,\qquad |N|,V\ll M^4 .
\]
Thus the proposed \(M^3/n^\theta\) numerator-support shortcut is empty for \(M\gg n^\theta\), including \(M\asymp n^2\) and the small positive exponents used in the actual superlinear cell. The numerator squarepart is not an independent bonus. For the exact rational labels, (1) does give the better height
\[
       H([a:z:1])\ll M^7
\]
in place of the general degree-six \(M^{12}\) bound: \(z=t\xi\), \(|t|,|a|\ll M^3\) and the reduced normalized denominator is \(\ll M^4\). This improves the large-degree removal cutoff in the rational-curve inverse, but does not bound a low-degree curve.

There is an exact further divisibility worth retaining. Let \(v=v_3(|N|)\), \(S_N=\operatorname{sf}(|N|/3^v)>0\) and \(k=D/L_N\). Then
\[
                       S_N\mid |k| .
\]
Indeed an odd-exponent prime \(\ell\ne3\) in \(N\) must divide \(D,W_0\) by the first expression in (1). If \(\ell\ne2,3\) and \(C\) were a unit, \(\zeta^2\equiv C^2\bmod\ell\) would make \(W_0\) congruent to \(3C\) or \(-C\), both nonzero. For \(\ell=2\) the divisibility of \(W_0\) also makes \(C\) even. Thus \(\ell\mid C,\zeta\), so \(U^2W_0\) has valuation at least three. The positive valuation of \(N\) is then at most \(2v_\ell(D)-3\), and the ceiling exponent in \(L_N\) is strictly less than \(v_\ell(D)\). This proves the divisibility prime by prime. It does **not** imply \(S_N\mid |V_0/L_N|\), which would require a stronger comparison after canceling H in (1).

## 3. A conditional statement with an actually supplied numerator quotient

For completeness there remains a valid, nonautomatic use of this quotient when \(k=D/L_N\) is supplied from a short real menu, independently of any false cubic-height lower. The height barrier in §2 explains why this is not a free prediction. Since \(S_N\mid |k|\) and \(v=O(\log M)\), both are subpower menus once the nonzero exact \(k\) is specified. We have \(L_N^2=|N|S_N/3^v\), hence
\[
              3^v D^2=k^2\,\operatorname{sgn}(N)\,N S_N .
\]
For a known rational-function carrier \(\xi=P(a)/Q_0(a)\) with coprime integer polynomials of bounded degree and polynomial height, the literal gcd \(g=\gcd(P(a),Q_0(a))\) divides a fixed nonzero integer by a cleared Bézout identity. Thus \(N=\pm P(a)/g\) and
\[
                    X\mid 3^v g t^2\mp k^2 P(-Y^3) S_N .
\]
This uses \(D\equiv t,\ a\equiv-Y^3\bmod X\), with no rational congruence division. A known finite denominator menu works for a general irreducible carrier by substituting \(\xi= \operatorname{sgn}(N)3^v D^2/(k^2 S_N V)\), clearing all denominator powers, and then reducing modulo X. For each menu entry this gives a fixed polynomial in Y after specializing \(a=-Y^3,\ \xi=\operatorname{sgn}(N)3^v t^2/(k^2 S_N V)\). If it vanishes identically the irreducible carrier is horizontal at that constant and the exact equation enforces \(D^2=t^2\). In the rational-function case the identical polynomial similarly requires constant \(P\) and \(D^2=t^2\). All other polynomials allow divisor-many X after choosing genuine Y, except \(O(1)\) exact zero Y which cost only n. The true nonzero companion score then fixes \(A,B\) at divisor cost.

The exact branches \(D=0,-t\) attach X respectively to \(t,2t\) and hence cost \(nM^{o(1)}\) on a fixed t-cell. If \(D=t\), \(XH+C=0\). Set \(S=B+Y,\ h_0=A-S\); this becomes \(A^2-B^2-Y^2=Xh_0\). Eliminating \(BY\) between the square and cube expansions gives
\[
                   t-X^3=(3S/2)h_0(X+h_0)+h_0^3 .
\]
Unless \(t=X^3\), choose \(h_0\mid 2(t-X^3)\) (nonzero, and \(-X\) would force \(t=0\)), then S and \(BY\) are determined. If \(t=X^3\), at most one positive X is involved; choosing true B leaves \(A^3-Y^3=B^3\ne0\) and only divisor-many solutions. Hence this exact horizontal degeneracy also costs \(nM^{o(1)}\) without reassignment through each menu.

Consequently a *supplied* menu of \(J_k\) actual quotients yields \(M^{o(1)} nJ_k\) for a rational-function carrier, or \(M^{o(1)} nJ_k J_V\) with a further \(J_V\) exact denominator menu on a general irreducible carrier. No such small catalogue is given by the common switched colour or by the exact ratio (1). In particular the part with smaller good-gap support in §1 and arbitrary large/moving numerator quotients remains open. None of these estimates substitutes a modular model for the actual root counts or reaches the branch-disjoint part of the original trace.

[Exact BigInt regression](../experiments/check_support_pure_virtual_height_cuts.js) verifies the order-two contact on actual positive pure blocks, one genuine fitted virtual line with a good native-gap prime, the nonzero two-variable resultant at its height gate, the exact two numerator representations, and actual rooted \(D=t\) instances.
