# One genuine full-H pole has a finite angular receiver and a conditional signed estimate

This uses the original unreversed additive word at its own attached pole, not a generic value of \(H\bmod p\). Multiplying by a specific normalized horizontal factor cancels that pole exactly. The resulting angular value and the full literal \(V\) have a two-dimensional image on the actual pole slice; there is a relative signed upper on that very slice under its stated raw atom caps. There is still no signed lower for the full word and no unconditional scalar eighth-moment bound.

## 1. Cancellation with the actual horizontal factor, including high order poles

Use the original true rows \(E=(x,y;u,v),F=(X,Y;U,V_0)\) at one exact \(t\), with \(f(z)=z^3+\kappa z\), gaps \(j=x-y,k=u-v,r=X-Y,s=U-V_0\), and \(g=f(x)-f(y)\), \(G=f(X)-f(Y)\), \(D=g-G\). As in the [literal whole word](https://github.com/Su-long-ai/math/blob/157c71833fbb8640f896d7dea1eb89c700584364/notes/support-original-pointwise-full-v-carriers.md), put
\[
 H=\frac{D(jk-rs)}{(j-r)(k-s)},\qquad
 \phi_{\rm up}=(f(X)-f(x))\,\frac{N}{B},
\]
where \(N=jQ(X,Y)-rQ(x,y)\), \(B=(X-x)Q(Y,y)-(Y-y)Q(X,x)\), and \(Q(a,b)=a^2+ab+b^2+\kappa\). Then the following **exact characteristic-zero identity** is the same native two-chord geometry, with no new endpoint substitution:
\[
                      N+B=(j-r)(X-y)(Y-x).                  \tag{1}
\]
For example insert \(Y=X-j+(j-r)\) and \(y=x-j\); the constant term in \(j-r\) cancels and the quotient is \((X-x)^2-j^2+(X-y)(j-r)\).

On the nonzero live chart define the canceled angular word
\[
  \mathcal A
     =H\left(1+\frac{\phi_{\rm up}}{f(X)-f(x)}\right)
     =\frac{D(jk-rs)(X-y)(Y-x)}{(k-s)B}.                \tag{2}
\]
Take a true prime \(p>3\) for which \(p\mid j-r,\ p\nmid j(k-s)D\), \(j-r\ne0\) exactly, and retain the original unit conditions of the full \(V\) word. Thus this is a genuine **single upper H-pole**, of depth \(a=v_p(j-r)>0\). At \(r=j\bmod p\) one has \(N=-D\), hence \(B=D\), with both units. It follows that
\[
                     \mathcal A\bmod p
                      = j\big((X-x)^2-j^2\big)\bmod p .     \tag{3}
\]
Equation (2) measures the product of the **actual leading** \(p^aH\) and the **same-depth** \(p^{-a}(1+\phi_{\rm up}/[f(X)-f(x)])\), not the first nonzero digit of the latter when it vanishes at that depth. The latter digit is permitted to be zero. No digit of the entire \(\mathscr V\) has silently replaced this upper factor. With appropriate unit denominators, (3) even holds modulo \(p^a\) when the true contact is at depth \(a\). The lower single-pole analogue interchanges the actual two chords.

A prescribed angular value at the genuine pole gives at most two \(X\)-residues and \(Y\equiv X-j\bmod p\). If each actual raw residue allows at most \(B_0\) raw roots from \(A\), this reads at most \(L B_0^2\) full physical target rows: choose the two actual upper endpoints, then use the exact nonzero signed lower score and the binary divisor bound. The local \(n\)-free receiver is thus valid on a truly raw-isolated bank. It does not create a short menu of angular values or name the pole prime.

There is also a simple exact rational ancillary terminal. For fixed actual \(E,X\) and exact value \(A_0=\mathcal A\), set \(C=(X-y)(Y-x)\), write \(Y=X-r\), and use (2) to obtain
\[
                  s=\frac{k(DCj-A_0B)}{DCr-A_0 B}.          \tag{4}
\]
The physical chart may assume \(DC\ne0,\ r\ne j\); a zero denominator together with a zero numerator would violate these. As a function of the unread \(r\), \(DC\) has degree four with nonzero top coefficient because \(X\ne y\) on the private chart. The denominator in (4) therefore has degree five, the numerator degree four. Even after cancellation the primitive denominator is nonconstant. With prescribed polynomial-height \(E,X,A_0\), integer \(s\) forces that nonconstant denominator value to divide the fixed nonzero polynomial resultant (clear all bounded-degree denominators). Each resulting integer value has boundedly many \(r\)'s, so at most \(L\) \(r,s\). The exact lower score and gap then give at most two lower pairs, or the binary divisor bound alone suffices after \(X,Y\) are read. This is \(L\) completions **after observing \(X\)**, not a new exact phase supplier. A nearby exact \(A_0\) and observed \(X\) can also price the prime names of the upper pole from the nonzero integer \(j[(X-x)^2-j^2]-A_0\) after clearing denominators; exact zero fixes \(X\) to at most two values. No assertion of early naming from \(E\) alone follows.

## 2. Geometry of the same pole, with the full vertical factors intact

At a fixed \(p>3\) and nonzero gap residue \(j\), the complete pole surface has actual target upper mate \(Y=X-j\); its lower fibre at \(X\) is
\[
      f(U)-f(V_0)=\Theta(X),\qquad
             \Theta(X)=jQ(X,X-j)-t .                        \tag{5}
\]
This is a quadratic nonconstant \(\Theta\), and \(t\) may reduce to zero, including at a genuine old prime dividing the actual level. Away from \(O(1)\) values of \(X\), (5) is a smooth geometrically integral plane cubic: singular affine points require \(f'(U)=f'(V_0)=0\), and the three points at infinity are nonsingular for \(p>3\). The statement is also valid over \(\bar{\mathbb F}_p(X)\).

For a source \(E_1\) with \(j,k_1,f'(u_1)\) units, cut this curve at the **actual** lower head \(U=u_1\). Over \(\bar{\mathbb F}_p(X)\), the remaining cubic for \(V_0\) is irreducible: a rational root would have a pole whose order is multiplied by three by \(f\), whereas \(f(u_1)-\Theta(X)\) has pole order two at infinity. Thus any nonzero polynomial in \(V_0\) of degree at most two is a unit at its roots. The lower horizontal numerator at this cut is quadratic with leading coefficient \(k_1\), and its denominator is \(-(V_0-v_1) f'(u_1)\). The target vertical secant numerator at the same cut has quadratic leading coefficient \(j\), and its denominator has quadratic leading coefficient \(u_1-X\). The target vertical head-score factor \(f(u_1)-f(X)\) is also generically a unit. The two upper-head factors in this pole chart have become \(-[f(X)-f(x_i)]\) exactly, hence are generically units along the lower curve. In particular the whole literal \(V(E_1,F)\) has a **private simple zero** at \(U=u_1\), not just an auxiliary stripped factor: its head-score zero is simple and the lower cubic's derivative in \(V_0\) is a unit by the same irreducibility test.

For a second genuine source \(E_2\) with the same gap residue \(j\), assume units \(k_2,f'(u_2)\), \(f(u_2)\ne f(u_1)\). Then \(u_2\ne u_1\); its lower numerator and denominator on this cut have nonzero quadratic leading coefficients \(k_2,u_1-u_2\) respectively and its head-score factor is a unit. The target vertical cancels in the \(\mathscr V(E_1,F)/\mathscr V(E_2,F)\) comparison anyway. These private-divisor assertions hold at every specialization \(X\) except for \(O(1)\) bounded-degree resultant zeros: the nonzero polynomials of degree at most two have nonzero resultants with the just-proved irreducible cubic. Ordinary live cuts on the whole completed curve remove only boundedly many points when not identically empty. The simple zero can witness geometric nontriviality even though the actual boundary point itself is not counted.

For one good source, the same private zero and the nonconstant quadratic (3) imply algebraic independence of \((\mathcal A,\mathscr V)\) on the complete pole surface. If a nonzero equation \(P(\mathcal A,\mathscr V)=0\) held, divide out its power of the second variable and specialize at that private \(\mathscr V\)-zero, leaving a nonzero univariate polynomial in the nonconstant function \(\mathcal A(X)\). Thus any degree-\(D_0\) implicit curve issued from a genuine source cuts this actual pole surface to \(O_{D_0}(p)\) residue points (after clearing denominators). This is dominance on the pole, not on a full raw carrier restricted to some unrelated shell.

## 3. A relative operator estimate on an actual physical pole block

Suppose the source and target actual subprobability measures on a **common \(j\)-block** of this pole have native raw atoms \(\ll p^{-2+\eta}\) measured against the real normalized block (arbitrary bounded separate vertex weights allowed). For every \((\xi,\chi)\) with \(\xi\in\mathbf F_p\), \(\chi\) a multiplicative character, not both principal, their actual signed normalized sum with kernel
\[
             e_p(\xi\mathcal A)\,\chi(\mathscr V)
\]
has squared absolute value
\[
                         \ll p^{-1/2+\eta}+p^{-1+2\eta}.     \tag{6}
\]
Arbitrary separate additive gauges and multiplicative amplitudes can be absorbed into the real weights. The same estimate for \(\chi\ne1\) permits \(\mathscr V\) divided by any source-dependent rational \(G_E(\mathcal A)\) of fixed degree, or multiplied by any target-only unit gauge: along the private lower zero \(G_E(\mathcal A(X))\) is constant in the lower fibre, and for generic \(X\) nonzero and finite.

For the proof Cauchy in the actual target raw cells then extends the second moment to the complete pole surface. For reference pairs satisfying §2 and \(\chi\ne1\), the complete inner Gram is \(O(p^{3/2})\): at each good \(X\) the lower smooth cubic has an order-one Kummer class (hence no top cohomology), so the ordinary curve trace estimate is \(O(\sqrt p)\); there are \(p\) first coordinates and the finitely many bad fibres cost \(O(p)\). The additive phase only depends on \(X\) and does not touch this estimate. For \(\chi=1,\xi\ne0\), for distinct source upper-head residues \(x_1,x_2\) the additive difference of (3) is the nonconstant affine linear function \(j(x_2-x_1)(2X-x_1-x_2)\). The number of live points at each good \(X\) is \(p+O(\sqrt p)\) by the smooth plane cubic count and bounded punctures. Its principal \(p\) term cancels in the complete additive sum, again giving \(O(p^{3/2})\). The \(O(1)\) omitted fibres never require further geometric cancellation. A specified source upper head or specified source lower head-score has only \(O(p)\) source raw cells inside its \(j\)-block, by the literal \(Y=X-j\) and the degree-three equation for the remaining mate. Thus the bad source pair or critical-source mass is \(O(p^{-1+\eta})\) under the atom cap and its trivial completed Gram is \(O(p^2)\). Multiplying by the true target maximal atom proves (6).

On actual full-diffuse integer rosters at a **typical independent small prime**, if their raw atom bound before gap selection is \(\ll p^{-3+\eta}\), this produces a genuine relative estimate on the positive true pole mass. Write \(\mu_j\) for actual residue-gap frequencies on a roster, discarding \(j=0\) whose original mass is \(O(p^{-1+\eta})\). Its same-gap product measure has mass \(\sum_j\mu_j^2\gg1/p\). Gap blocks with \(\mu_j<p^{-1-\eta}\) account for at most \(p^{-1-\eta}\), power-small against that denominator. Every retained block then has actual conditional cap \(\ll p^{-2+2\eta}\). Unit failures \(D=0\bmod p\) and \(s=k\bmod p\), and the other nontrivial native cuts, have \(O(p)\) target cells per good source and hence power-small conditional mass by the same cap. Separately the **exact integer** \(j=r\) pairs cost \(Ln^5\) across all levels: fix the first whole row, at most \(n\) choices for the target upper head, and read its exact mate and lower score. This is negligible relative to a retained diffuse original product mass \(\gg T/p\), when \(T\ge n^{5+\delta}\) and \(p\le n^\beta,\beta<\delta\) with a fixed margin (or use the actual retained diffuse total). Thus cancellation (6) is transferred with the original gap block weights and a real pole denominator, not compared to the unconditional scalar mass at a different prime. On a different geometric rich surface intersected with \(r=j\), or a large-old-prime block without these caps, no such inherited estimate has been proved here.

## 4. The honest positive constraint and its limit

At each such pole \((\mathcal A+j^3)/j=(X-x)^2\bmod p\), a nonzero square on the unit chart since \(D\ne0\bmod p\). Thus the pole itself supplies an exact quadratic restriction **only** on the angular coordinate. There can be a deterministic nonlinear angular symbol even though its nonzero linear additive tests and its joint tests with a nonprincipal full \(\mathscr V\) character have (6). The forced square is not a nonprincipal lower with the full \(\mathscr V\), nor do (3) and (6) survive an arbitrary coupled mask on a later gap digit. More explicitly, a separately desired leading symbol of \(H\) has an extra \(p\)-adic digit of \(j-r\) in its denominator; product weights or the first-residue cap do not supply the needed digit law. In particular \(\mathcal A\) is not known from \(H\bmod p\) (undefined at the pole) and an ordinary unit \(V\bmod p\) alone.

[Physical regression](https://github.com/Su-long-ai/math/blob/f5ce00e378fe6b143fcfaf4a154685c76109c4b0/experiments/support-original-single-pole-angular.js) checks 39,170 genuine private original eight-root pole instances and 832 depth-at-least-two contacts, including 3,308 instances at an actual old \(p\mid t\). A pure witness at \(p=5,t=-539,E=(4,11;10,12),F=(45,2;47,23)\) has \(v_p(H)=-2\), the angular normalizer of order \(+2\), and product residue 1. A separate real old \(p=11\mid t=-539\) witness \(E=(2,11;6,10),F=(25,23;37,36)\) has angular residue 5; completing only its actual pole geometry permits eight different full-word \(V\) residues at a single angular value. These are exact checks of the actual canceled word and boundary multiplicity, not of a hypothesized signed lower.