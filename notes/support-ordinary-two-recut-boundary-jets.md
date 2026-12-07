# The same two physical moment recuts pay moving binary-boundary jets

**Unrestricted scalar cubic eighth moment OPEN.** On a genuine common nonzero lag, two distinct physical \(2+2\) sign recuts of the **same four roots** pay \(Ln\) rows at each lag if their exact supplied many-moment surfaces give finite joint boundary slopes. This includes arbitrary nonzero univariate slopes in both recuts (not just monomials), or two appropriate rational forecasts in their actual shared unsigned second moment. We do not assert that the positive excess always supplies both surfaces on the same physical stock. Positive-dimensional shared jets are real exceptions.

Use the fixed monic depressed cubic \(f(X)=X^3+\kappa X\), \(\kappa\in\mathbb Z\). An arbitrary fixed integral cubic reduces to this one by \(X=3ax+b\), which multiplies the scalar lag by \(27a^2\) and gives \(\kappa=9ac-3b^2\); constants cancel. Signed role palettes can be reflected, with cardinalities and height increased by at most fixed constants. In the chosen coordinates let the signed contributions be \(r=(x,v,-y,-u)\), \(h=\sum_i r_i\), \(t=\sum_i f(r_i)\ne0\). We use distinct real roots \(x,y,u,v\) in the original orientation and, when reducing a moment surface, in its reflected orientation as well. A new exact reflected collision costs \(Ln\) per true nonzero \(t\): fix the repeated magnitude as one genuine root, leaving a prescribed binary sum or difference. Off its zero-score resonance it is divisor-thin; if the fixed two contributions cancel, \(t\ne0\) already excludes that resonance, and otherwise the zero branch fixes the repeated magnitude to at most three possibilities. Each of those leaves at most \(O(n)\) genuine opposite pairs.

Take recuts with positive groups \(\{1,2\}\) and \(\{1,3\}\), negating the remaining contributions to restore the raw negative roles. Their actual second defects are
\[
   g_1=r_1^2+r_2^2-r_3^2-r_4^2,\qquad
   g_2=r_1^2+r_3^2-r_2^2-r_4^2 .
\]
They have literally the same \(h,t\). The unsigned second moment \(W=\sum_i r_i^2\) is also the same. On an original high-\(D\) raw-matching chart \(x\equiv u,\ v\equiv y\bmod Q\), **both** of these recuts retain actual raw matching (the second uses \(x\equiv u,\ -y\equiv-v\)); this is not assumed for a third grouping.

## 1. A true two-recut integer divisor receiver

Assume on the same row both \(h\mid P_1(g_1)\), \(h\mid P_2(g_2)\), with nonzero integer polynomials of bounded degree, polynomial height, allowed to depend on the actual already-selected \(t\). Then there are \(Ln\) true rows. The \(h=0\) cut is paid by the [exact ordinary curve receiver](support-ordinary-moment-curve-integer-receiver.md).

For \(h\ne0\), work modulo the entire \(|h|\). Put \(A=r_1+r_2,\ B=r_1+r_3,\ C=r_2+r_3\). Setting \(r_4=-r_1-r_2-r_3\bmod h\) in the actual signed formulas gives
\[
              t=-3ABC,\quad g_1=-2BC,\quad g_2=-2AC,\quad W=A^2+B^2+C^2 .
\]
In particular \(3Ag_1=3Bg_2=2t\), \(4tC=-3g_1g_2\), and \(2r_1=A+B-C\). Without dividing a single residue (including at primes dividing \(2t\)), obtain
\[
      24t r_1g_1g_2-8t^2(g_1+g_2)-9(g_1g_2)^2\equiv0\pmod h.       \tag{1}
\]
The exact pair sum/cube formula in each true recut gives \(\gcd(h,g_i)\mid2t\). Write each \(P_i=G^{a_i}P_{i,0}\). Prime by prime, \(h\mid (2t)^{a_i}P_{i,0}(g_i)\): if a valuation of \(g_i\) reaches that of \(h\), use the gcd bound; otherwise its valuation is already bounded by \(v_p(2t)\). Hence after replacing \(|h|\) by \(h_0=|h|/\gcd(|h|,(2t)^{a_1+a_2})\), \(h_0\mid P_{i,0}(g_i)\), and both \(P_{i,0}(0)\ne0\). A constant polynomial is immediately enough. Otherwise let \(c_i\) be the leading coefficient of \(P_{i,0}\), and replace its variable \(G_i\) by \(Y_i/c_i\), multiplying by \(c_i^{\deg P_{i,0}-1}\) to get a monic integral polynomial. This passes to \(Y_i=c_i g_i\) exactly modulo \(h_0\).

Clear the fixed \(c_i\) denominators in (1) and take the determinant of multiplication by the resulting polynomial in the free integral tensor quotient defined by the two monic polynomials. This gives a polynomial \(\mathcal R_t(X)\) of bounded degree and polynomial height. Every geometric root pair has both \(g_1g_2\ne0\); thus the product of their linear equations in \(X\) is nonzero, and equals the determinant with multiplicities. By the adjugate identity (or the monic resultant polynomial combination), \(h_0\mid\mathcal R_t(r_1)\) over the entire integer modulus. In particular
\[
                       h\mid (2t)^{a_1+a_2}\mathcal R_t(r_1).        \tag{2}
\]
This is genuine fixed-head division, not a separate prime roster or a field-inversion assertion.

Given the original actual head \(x=r_1\), either \(\mathcal R_t(x)=0\) (only \(O(1)\) heads, each with \(Ln\) rows by the fixed-head binary estimate), or there are \(L\) values of the exact \(h\). For a given \(x,h\), put \(z=x-h=v-(v-y)-(v-u)\). As in the [many-moment receiver](support-ordinary-many-moment-binary-boundary.md), the true nonzero product \((v-y)(v-u)\) divides \(t-f(x)+f(z)\). If that integer is nonzero, choose its two divisors and solve the resulting cubic in \(v\), giving \(L\) rows. If it is zero, the physical cubic mixed difference is
\[
 (v-y)(v-u)\bigl(6v-3[(v-y)+(v-u)]\bigr)=3(v-y)(v-u)(v+z),
\]
so \(v+z=y+u=0\). Thus the negative pair has zero score and the positive pair has the same exact nonzero \(t\); its binary divisor bound gives \(L\) pairs, and the zero pair costs \(O(n)\). This last branch is counted once at the full level. This proves \(Ln\) at fixed \(t\), hence \(Ln^5\) after one actual opposite quartet; a menu of \(J_1,J_2\) ordered pairs costs \(LJ_1J_2n^5\).

## 2. Every supplied moment surface produces a bounded nonzero jet

In each recut write \(g=g_i\), \(J\) for its genuine fourth defect, \(L_0\) for its unsigned total. Use the identities and notation of the [binary-boundary chart](support-ordinary-many-moment-binary-boundary.md#2-the-actual-exceptional-blow-up-coordinate-and-its-divisor-terminal). Given any nonzero bounded-degree, polynomial-height exact \(\Omega(h,g,J)=0\) on the true private row, substitute the identity for \(J\) with \(U=hL_0+g\), clear powers of \(h\) and constants, and obtain a nonzero \(D(h,g,L_0)=0\). This holds without an assumption that \(\Omega\) avoids the binary boundary. Any fixed list of higher ordinary signed moments is also rational in \((h,g,J,t)\) on this chart: both pairs have their first and second sums determined by \(h,g,L_0,t\), with higher power sums recovered by the two-root recurrence. The same proof applies if the supplied higher-moment equation has **nonzero** pullback at fixed \(t\), not if it is a universal identity. The rational substitution is nonzero because its coefficient of \(L_0\) over \(\mathbb Q(h,g)\) is nonzero (\(E_t\) is not the zero polynomial). One may first divide out common powers of \(h\) and \(E_t\); they are nonzero on the chart.

Using the pair-sum expressions for \(t\) and \(g\) in the same real roles gives the true relation
\[
    B(h,g,L_0,W):=3hL_0^2-6gL_0+h^3-8\kappa h-6hW+8t=0 .        \tag{3}
\]
For example \(\sum_{\rm all} r_i^2=2(x^2+v^2)-g\), and eliminating the latter positive-side sum of squares with the cubic identity gives \(6hW=3hL_0^2+h^3+8(t-\kappa h)-6L_0g\). This works on both orientations with their respective physical \(L_0\)'s and the **same** \(W\).

Over \(\mathbb Q(g,W)\) there is a unique finite formal root \(L_-(h)\) of (3) with \(L_-(0)=4t/(3g)\), because \(-6g\) is invertible. Its coefficients lie in \(\mathbb Z[g,W,1/(6g)]\) with the fixed integers \(t,\kappa\). The second root \(L_+=2g/h-L_-\) has one simple pole. The resultant of \(B,D\) in \(L_0\) is nonzero: a root of \(B\) is transcendental over \(\mathbb Q(h,g)\) when \(W\) is free, since \(B=0\) expresses \(W\) rationally back from that root. Thus \(D(h,g,L_-(h))\) has finite order \(k\). Taking the product over the two roots, the resultant has \(h\)-valuation at least \(k\) since \(D(L_+)\) has valuation at least \(-\deg_{L_0}D\), and the resultant prefactor is \((3h)^{\deg_{L_0}D}\). Its polynomial degree in \(h\) bounds \(k\) by a constant depending only on the input degree.

There is consequently a **nonzero integral polynomial jet** \(P(g,W)\) of bounded degree and polynomial height with \(h\mid P(g,W)\) at every actual row on the chart. Here is the all-valuations check. In the localized polynomial ring modulo \(h^{k+1}\), \(L_0\) equals the order-\(k\) truncation of \(L_-\) modulo \(B\): subtract the two quadratic evaluations, and the factor \(3h(L_0+L_-)-6g\) is a unit modulo \(h^{k+1}\). Thus \(D\equiv h^k\) times its nonzero first coefficient modulo \((B,h^{k+1})\). Clear the powers of \(6g\) in this **polynomial identity**, then evaluate the actual \(D=B=0\) and divide the equality by the nonzero integer \(h^k\). No modular division by \(g\) or by a bad prime was used. The resulting nonzero polynomial \(P(g,W)\) is explicit by finite truncation.

This includes two earlier gates. If \(C(0,g,g)\ne0\) in the first \(U\)-chart, take \(P=C(0,g,g)\). If this first specialization vanishes, substitute \(U=g+hL_0\), divide the common power of \(h\), and test whether substituting \(L_0=4t/(3g)\) leaves a nonzero polynomial after clearing denominators. These cases give \(P\) independent of \(W\), so §1 needs no compatibility of the roots of the two \(P_i\)'s. The general higher jet still works, but can depend on \(W\).

## 3. Two actual deeper jets and a finite test with no bad-prime omission

Suppose the same row supplies two bounded nonzero jets \(h\mid P_i(g_i,W)\) as in §2. In addition to (1), without divisions the modular identities in §1 give
\[
    144t^2 g_1^2g_2^2 W-64t^4(g_1^2+g_2^2)-81g_1^4g_2^4
                         \equiv0\pmod h.                         \tag{4}
\]
Indeed multiply \(W=A^2+B^2+C^2\) by \(144t^2g_1^2g_2^2\) and insert the three squared identities for \(Ag_1,Bg_2,tC\). Let \(\mathcal V_t\) be the common algebraic solutions of \(P_1(G_1,W)=P_2(G_2,W)=0\) and (4), on \(G_1G_2\ne0\), over \(\overline{\mathbb Q}\). **If this set is finite**, the actual rows are again \(Ln\) at fixed \(t\).

An elementary elimination keeps all primes. Write (4) as \(D_0 W=N_0\) with \(D_0=144t^2G_1^2G_2^2\). For each \(P_i\), substitute \(W=N_0/D_0\) and multiply by \(D_0^{\deg_W P_i}\), yielding explicit polynomials \(Q_i(G_1,G_2)\). Their evaluations are zero modulo \(h\), by the polynomial identity replacing \(D_0W\) with \(N_0\). Remove all pure \(G_1,G_2\) factors from each. The only lost valuations divide a fixed power of \(2t\), using \(\gcd(h,g_i)\mid2t\) exactly as in §1. Thus both cleaned polynomials vanish modulo \(h_0=|h|/\gcd(|h|,(2t)^{O(1)})\).

By the finiteness hypothesis the cleaned nonconstant polynomials have no common factor: any common curve would meet the torus since its axis factors were removed. If one \(Q_i\) is identically zero, finite intersection on the torus makes the other cleaned polynomial a nonzero constant, which itself suffices. Otherwise nonconstant cleaned polynomials produce nonzero univariate resultants in each coordinate. If both are independent of the variable being eliminated, their same-variable Bézout certificate gives a nonzero fixed integer directly. All determinant and routine polynomial coefficient heights are polynomial in \(M\) (each degree and number of variables is fixed). Consequently \(h_0\) divides the two resulting univariate polynomial values, or directly a fixed integer. Apply §1 to \(h_0\) for the former case (the same integer identities and gcd bounds hold modulo this divisor), and restore the fixed \(t\)-part. This gives the same (2) and true row count.

One useful verified case of finiteness is when each jet is linear in its own \(G_i\) over \(\mathbb Q(W)\), and there is **no shared vertical all-zero value of \(W\)** for the actual coefficient polynomials. More generally it suffices that, for all sufficiently negative real \(W\) outside finitely many values, each \(P_i(G_i,W)\) has only real roots in \(G_i\). A nonvertical complex algebraic component would have points over all but finitely many \(W\). For real \(W\) sufficiently negative both \(G_i\)'s would have to be real, whereas (4) gives
\[
          W=\left(\frac{2t}{3G_1}\right)^2+
            \left(\frac{2t}{3G_2}\right)^2+
            \left(\frac{-3G_1G_2}{4t}\right)^2\ge0 ,
\]
a contradiction. At a fixed vertical \(W\), if at least one jet is not identically zero in its \(G_i\), it fixes finitely many possible nonzero \(G_i\). For each, (4) is genuinely quartic in the other coordinate (leading coefficient nonzero), giving finite possibilities. No \(W\)-content was silently removed from the true modular polynomials.

The shared-vertical and moving exceptions are real. In particular \(P_1=P_2=W-B_0\) need not have a finite torus intersection with (4). This is not just formal: all-head geometric carriers can retain the binary boundary. For pure cubes, \(r=(1,2,-4,-7)\) gives \(t=-398,\ W=70\), and the projective \((2,3)\) complete intersection given by these two exact sums in the four signed roots is smooth. At infinity proportional gradients would force all nonzero coordinates equal with \(k>0\) entries whose squares sum to zero, impossible in characteristic zero. At a finite singularity proportional gradients would give \(t^2=W^3/k\) for \(1\le k\le4\), not true. At a generic actual-head parameter the remaining three-coordinate complete intersection has a smooth projective genus-four curve: the finite bad equations \((t-r_i^3)^2=(W-r_i^2)^3/k,\ 1\le k\le3\), are not identities and the same infinity check applies. On a raw cancellation boundary \(r_i=-r_j=v\), **every** binary pair at this fixed \(t\) lifts geometrically by solving \(2v^2=W-r_k^2-r_l^2\); all ordinary signed-moment images therefore retain the same \(\mathcal B_t\). One actual real row was displayed, not a claim of a rich integer counterexample. The proof does not obtain the needed two exact supplied surfaces or rule out the simultaneous shared moving jets on the full original population.

Regression: `node experiments/ordinary_two_recut_boundary_jets.cjs`.
