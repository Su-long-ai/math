# True signed cofactor–score modes: reflection and an exact prime-deficit reduction

This is a reduction and a no-go for height/row bounds alone, not an averaged cancellation theorem. Use the actual synchronized transform and fixed exact tag bound from `cofactor-score-psd-and-signed-banks.md`. Work on its injective positive-cofactor tail. Write \(f(X)=X^3+kX\), \(C(X,Y)=X^2+XY+Y^2+k\), \(h(X,Y)=X-Y\), \(V=hC\); coordinates are the fixed integral affine transforms of the original roots. Here \(e_p(t)=\exp(2\pi i t/p)\).

## 1. Re-pair each reflected row before estimating it

Start with the actual two chords \((a,b),(c,d)\), whose original corresponding endpoint residues match modulo \(q\). Re-pair them as two genuinely \(q\)-internal chords \((a,c),(b,d)\) with gaps and endpoint sums
\[
 (u,x)=(a-c,a+c),\qquad (v,y)=(b-d,b+d).
\]
This is an exact bijection, including repeated roots. No within-cell splitting or approximate weights are used. If \(D=\Delta V\) and \(L=\Delta C\) denote the original inner scalar and cofactor differences, then
\[
 D=V(a,c)-V(b,d),\qquad
 L=ux+vy+\frac{vx+uy}{2}.
\]
Indeed the first two terms of \(L\) are the differences of individual squares and \((vx+uy)/2=ab-cd\). At a prime angle \(\theta=j/p\) with \(j\ne0\), after choosing the true signed third length \(h\), the inner phase becomes
\[
 e\big((\xi+\theta)(V(a,c)-V(b,d))\big)\,
 e_p\!\left(-jh(ux+vy)-\frac{jh}{2}(vx+uy)\right).
\]
The individual chirps in \(ux\) and \(vy\) can be absorbed in the actual packet weights. If \(p\) is odd and \(h\not\equiv0\bmod p\), the remaining \(p^2\)-by-\(p^2\) kernel \(e_p(-jh(vx+uy)/2)\) has exact \(\ell^2\) norm \(p\) by two-dimensional additive orthogonality. Thus the true inner phase is bounded in magnitude by \(p\|U_{\xi,h}\|_2\|W_{\xi,h}\|_2\), where the two vectors are the genuinely re-paired, chirped packets aggregated in \((u,x)\) and \((v,y)\) modulo \(p\). Each squared norm is at most
\[
 D_{p,q}
 =\sum_{r,s\bmod p}\left[
        \sum_{t\bmod q} m(r,t)m(s,t)
                    \right]^2,\qquad m(r,t)=\#\{A:\ X\equiv r\bmod p,\ \text{original root}\equiv t\bmod q\}.
\]
In particular this is a norm statement on the actual CRT table. It does not turn the remaining third-chord coefficient, or its integrated contribution, nonnegative. The re-pairing gives a mixed Fourier operator, not a positive bank for individual third lengths.

A distinct switching identity is useful for tracking a proposed alternative signature. For \(L'=C(a,c)-C(b,d)\) and the signed-role differences \(g_+=a-d,\ g_-=b-c\), \(S_+=a+d,\ S_-=b+c\),
\[
 L+L'=g_+(2S_++S_-),\qquad L-L'=g_-(S_++2S_-).
\]
The score \(D\) is unchanged by this re-pairing, but \(L'\) need not be divisible by \(q\) when \(L\) is; actual two-cell matches cannot be silently inherited by the switched tag. Averaging the four signs of \(L,L'\) produces the product of cosines of the two displayed factors (with halves), not a nonnegative scalar multiplier.

## 2. Finite-field units: discard unneeded branches at the correct normalization

Define nonnegative exact weights
\[
 U_D(L)=\#\{\text{two true inner chords with the selected }q\text{ match and }(\Delta V,\Delta C)=(D,L)\},
 \qquad
 H_D(h)=\sum_{\substack{s\text{ actual off-diagonal chord}\\h_s=h}} r(D+V_s),
\]
where \(r(w)=\#\{\text{actual fourth chords of scalar score }w\}=r(-w)\). Put \(Z=\mathcal J_q^{\rm or}(0)=\sum_{D,L,h}U_D(L)H_D(h)\), the value at angle zero, and set \(t=D-hL\). Let \(\mathcal P\) be primes of size \(P\asymp n^a\), excluding any fixed forbidden primes, with \(S=\sum_{p\in\mathcal P}1/p\asymp1/\log n\). For each \(p\), let \(u_{D,p},v_{D,p}\) be the reductions of \(U_D,H_D\) to the nonzero \(L,h\) residues of \(\mathbb F_p\), and \(A_{D,p},B_{D,p}\) their respective masses. Work with \(p\nmid D\).

The total true mass thrown away by deleting the exact strata \(D=0\) or \(L=0\) is \(O_\eta(M^\eta n^4)\): the first is bounded by the squared scalar fourth moment; the second has at most \(O_\eta(M^\eta n^2)\) inner pairs by the cofactor norm row, and for every exact \(D\) at most \(O_\eta(M^\eta n^2)\) outer pairs of chords by the binary scalar score bound (the possible zero-score fourth slot contributes at most \(O_\eta(M^\eta n)\) at nonzero \(D\)). The third chord is already off the diagonal so \(h\ne0\). Each remaining individual integer product \(DLh\) has at most \(O_{a,C}(1)\) divisors in \(\mathcal P\) if \(M\le n^C\). The removed mass for \(p\mid DLh\), weighted by \(1/p\), is therefore \(O_{a,C}(Z/P)\). It is not necessary to bound the unweighted contribution of modular nonunit tuples: all actual counting coefficients are nonnegative, so those can be dropped from a lower bound. Consequently
\[
 \sum_{p\in\mathcal P}\frac{1}{p-1}\sum_{D:\ p\nmid D} A_{D,p}B_{D,p}
   =ZS+O_\eta(M^\eta n^4 S+Z/P).
\]
As usual the total exact \(t=0\) contribution over primes is at most \(O_\eta(|\mathcal P|M^\eta n^4)\) and is separately subtracted; no assumption on the distribution of the other exact tags is made.

For the remaining genuine unit count at \(p,D\), the aligned total before the exact \(t=0\) subtraction is exactly
\[
 \sum_{a\in\mathbb F_p^\times}u_{D,p}(a)\,v_{D,p}(D/a)
   =\frac{A_{D,p}B_{D,p}}{p-1}
      +\langle u_{D,p}^{\circ},\,v_{D,p}^{\circ}(D/\cdot)\rangle,
\]
where the circle means subtract the constant mean on the nonzero residues. Equivalently the second term is the sole nonprincipal multiplicative-character pairing at that exact scalar subtotal, with coefficient \(\overline\chi(D)/(p-1)\) and transforms defined by \(\widehat u(\chi)=\sum_a u(a)\chi(a)\). This is an exact one-sided reduction: a lower only on the aggregate centered pairing is enough. For example, if for some fixed \(\varepsilon,\gamma\in(0,1)\), the bad-set mass satisfies
\[
 \sum_{p,D}\frac{B_{D,p}}{p-1}
  \sum_{\substack{a\in\mathbb F_p^\times\\
     v_{D,p}(D/a)<(1-\varepsilon)B_{D,p}/(p-1)}} u_{D,p}(a)
 \ \le\ (1-\gamma) ZS,
\]
then retaining only the complement gives an aligned count \(\gg_{\varepsilon,\gamma} ZS\), up to the negligible errors above. This asks only for lower-tail avoidance by the *actual* joint weights, not two-sided equidistribution of all residue classes. At \(T_8\ge n^{5+\delta}\), \(q\asymp n^b\), \(2b<\delta\) and \(a+2b<1+\delta\), the exact-zero subtraction is negligible at this normalization, after choosing \(M^\eta\) small. This tail-avoidance inequality is not proved here.

There is no gain from a complete kernel bound at fixed \(D\): inversion \(a\mapsto D/a\) is a permutation and its restriction to the mean-zero space has norm exactly one. In particular the lower can vanish for generic nonnegative modular weights on complementary sets under this permutation. A multiplicative or additive spectral bound must exploit actual variation across exact \(D\), primes, or simultaneous signatures, not complete orthogonality in a single fixed \(D\).

## 3. A fixed-extra-label cut and a no-go for only exact-tag caps

A difference-side lift preserves an extra actual gap label. At fixed \(D,\ L,\ \sigma=h_1+h_2\),
\[
 2D-\sigma L=(h_1-h_2)(C_1+C_2).
\]
If the left side is nonzero, one divisor determines \(h_1-h_2\) and \(C_1+C_2\), after which \(h_1,h_2,C_1,C_2\) are fixed. If it is zero on the positive-cofactor tail, then \(h_1=h_2=h=\sigma/2\); at \(L\ne0\) the endpoint sums satisfy \(3(S_1^2-S_2^2)=4L\), a divisor-sized difference-of-squares row. Each \((h_i,C_i)\) also has bounded lifts by its square identity. Thus every fixed \((D,L,\sigma)\) with \(L\ne0\) has \(O_\eta(M^\eta)\) actual inner lifts. In the unit-aligned branch the formula implies
\[
 (2h_s-\sigma)L\equiv (h_1-h_2)(C_1+C_2)\pmod p .
\]
This describes a residual multiplicative correlation with the true extra signed gap; it does not by itself give a short list or a lower-tail estimate.

Finally the exact fourth-scale cap per tag, polynomial height, divisibility by \(q\), symmetry, and bounded prime-label multiplicity together cannot force the needed one-sided average. For \(P=n,\ 0<\delta<1\), use only nonzero symmetric integer tags \(t=\pm q r s\), where \(r<s\) are distinct primes below \(P\) (choose \(r,s\in[P/4,P/2]\)). Unique factorization gives \(\gg P^2/(\log P)^2\) choices. Assign weight \(n^4\) to any \(\asymp n^{1+\delta}\) of these absolute tags and their negatives, with zero weight elsewhere (one may shrink the number by \(q^2\)). These weights have the allowed height \(O(qP^2)\), support condition and total mass, and no nonzero tag is aligned at any \(p\in[P,2P]\) with \(p\nmid q\). Their nonzero-mode average equals exactly minus the shared zero-angle contribution after prime-grid normalization. This is a deliberately abstract coefficient example, not a claim that the true cubic weights realize it. The missing input must use more than exact isolated-label bounds even when averaged over all the selected primes.

**Successor:** Estimate the modular deficiency in Section 2 with \(v_{D,p}\) coming from the exact scalar completion \(r(D+V_s)\), retaining the reflected CRT table of Section 1. The difference-side label \(\sigma\) is a possible intermediate conditional variable; an independent unweighted norm of the completed prime kernel or a bound on each supplied cubic tag cannot resolve the signed step.

## 4. An exact switching cancellation in the multiplicative part

Reversing both inner chords preserves the actual \(q\)-match and sends \((D,L)\) to \((-D,L)\); swapping the two chord slots sends \((D,L)\) to \((-D,-L)\). Consequently \(U_D(L)=U_D(-L)=U_{-D}(L)\). The modular unit pairing therefore sees only the even part of the genuine outer profile,
\[
 H_D^{+}(h)=\tfrac12\bigl(H_D(h)+H_D(-h)\bigr)
   =\tfrac12\sum_{s:h_s=h}\bigl[r(D+V_s)+r(D-V_s)\bigr].
\]
Every character with \(\chi(-1)=-1\) vanishes exactly. In particular, selecting primes \(p\equiv3\bmod4\) removes the quadratic character as well as every other odd character. This is an exact switched-orientation simplification, not a complete sign theorem: inversion still has mean-zero norm one on the quotient \(\mathbb F_p^\times/\{\pm1\}\) for \(p>3\).

## 5. Complementary profile bounds and the sharp remaining diagonal

The outer exact square-function bound is available without a new hypothesis:
\[
 \sum_{D,h\ne0} H_D(h)^2\ll_\eta M^\eta n^4.
\]
To see this, in the expansion choose the two actual fourth chords; they fix the difference \(t\) of the scores of the two third chords of common gap \(h\). If \(t\ne0\), write their basepoints \(b,b+w\); their score difference is \(3hw(2b+w+h)\) with orientation chosen accordingly. A nonzero factorization determines \((h,w,b)\) in divisor-many ways. There are \(n^4\) choices of fourth chords. If \(t=0\), a fixed third chord has at most two same-gap mates of equal score (solve the quadratic in \(b+w\)), and the fourth chord pair has at most \(O_\eta(M^\eta n^2)\) choices by the scalar fourth moment. At first selecting a typical prime \(q\asymp Q\), the same square sum restricted to nonzero \(q\)-divisible \(D\) gains \(Q^{-1}\) up to logs, by counting prime divisors of each nonzero \(D\).

For the reduction modulo \(p\), additive Parseval in the length \(h\) and the additive large sieve over all nonzero reduced angles give
\[
 \sum_{p\asymp P,D}\sum_{a\bmod p}
   |H_{D,p}(a)-H_{D,\mathrm{tot}}/p|^2
       \ll_\eta M^\eta\frac{M+P^2}{P}\,n^4 .
\]
Here the physical support in \(h\) has length \(O(M)\). Restricting to the units and replacing the mean by the unit mean only improves the sum of squared deviations. The same bound gains the typical \(Q^{-1}\) factor if the exact score subtotals are restricted to nonzero \(q\)-multiples first.

On the inner side, fixing a **nonzero** \(L\) and an exact \(D\) gives
\[
 U_D(L)\ll_\eta M^\eta n.
\]
Indeed fix the first endpoint \(X\) of the first chord and let its other endpoint be \(Y\). Then \(C_2=C(X,Y)-L>0\) divides \(L(X-Y)-D\). Set \(Y_0=X-D/L\), clear denominators, and subtract the quadratic at \(Y_0\). The resulting fixed multiple is
\[
 C_2 \mid L^2(3X^2+k-L)-3LDX+D^2 .
\]
It is nonzero except at at most two \(X\) because \(L\ne0\), so nonexceptional \(X\) give divisor-many \(Y\), and exceptional \(X\) cost \(O(n)\). Then \(C_2,V_2\) determine the second chord up to bounded multiplicity. With \(E_q=\sum_r|A_r|^2\) (the actual internal chord count), this proves \(\sum_{D,L\ne0}U_D(L)^2\ll_\eta M^\eta nE_q^2\). Keeping the additional \(\sigma\) as in Section 3 instead gives \(O_\eta(M^\eta E_q^2)\), but \(\sigma\) disappears from the projective selector \(D/L\). The centered multiplicative estimate would need a method retaining that label without uncontrolled summation over its values.

More precisely, for a fixed \(q\), expanding the modular collision in \(L\) and charging each pair of distinct exact \(L,L'\) to the bounded number of primes dividing \(L-L'\) gives
\[
 \sum_{p,D}\operatorname{Var}_{\mathbb F_p^\times}(u_{D,p})
 \ll M^\eta |\mathcal P| nE_q^2+\sum_D \left(\sum_L U_D(L)\right)^2.
\]
The last term is at most \(T_8\) by dropping the \(q\)-match. Thus the part losing a full power of \(n\) is the **exact** inner weighted joint energy, not this modular collision term. A genuine \(O_\eta(M^\eta n^4)\) bound on \(\sum_{D,L\ne0}U_D(L)^2\) would suffice for the signed extraction at \(M\asymp n^2,\ P\asymp n,\ q=1\): Cauchy on the exact centered permutation gives error \(O_\eta(M^\eta\sqrt{n^5(n^5+T_8)})\), negligible versus \(T_8/\log n\) if \(T_8\ge n^{5+\delta}\). At \(q\asymp n^b\) typical, using the outer \(q\)-gain and the same proposed bound suffices if \(3b<\delta\), still with the separate exact-zero constraint. This remains a conditional extraction, not an upper bound for all the nonzero tags or for the scalar eighth moment.

### The nonzero exact inner fibre has no polynomial progression

There is no nonconstant real polynomial parametrization of the four endpoints on a fixed \((D,L)\ne(0,0)\). If any endpoint had positive degree, \(C_1-C_2=L\) and definite leading norm would force both cofactors to have degree \(2m\), with \(m\) the maximum endpoint degree. But \(C_2\) divides \(Lh_1-D\) in \(\mathbb R[t]\), whose degree is at most \(m\), so \(Lh_1-D\) must vanish identically. For \(L=0\) this contradicts \(D\ne0\). For \(L\ne0\), both gaps must be the same constant \(D/L\); then the difference of the two squared endpoint sums is the nonzero constant \(4L/3\). Its factorization in \(\mathbb R[t]\) makes both sums constant, also a contradiction.

More generally, if all poles of a real rational endpoint parametrization were real, definite leading norm at each real pole forces \(h_1-h_2=(D-Lh_1)/C_2\) to vanish there. This rational function has no possible poles elsewhere and hence vanishes identically. The only nonconstant branch then has \(L\ne0\), fixed \(h_1=h_2=D/L\), and belongs to the same divisor-sized difference-of-squares row on integers. This excludes polynomial progression families as an obstruction, but does not bound the other integral points of the joint surface.
