# The whole reduced denominator of the single-recut mixed moment ratio

**Unrestricted scalar cubic eighth moment OPEN.** This is an exact arithmetic receiver on an original nonzero layer, for a supplied constant ratio on one recut. Its gain is that **both** cofactor factors of the reduced denominator constrain the *same* real chord, including when its two roots are much shorter than the other chord. In the pure cubic every inert prime power, even one on the true level, is good after division by the actual common content. No distribution of these reduced denominators on the original positive stock is asserted.

On the private one-sign integer-normalized tail, put
\[
 f(z)=z^3+\kappa z,\quad Q(z,w)=z^2+zw+w^2+\kappa,\quad
 t=f(a)+f(b)-f(c)-f(d)\ne0,
\quad \mu=\frac{(a-d)(b-c)}{Q(a,c)Q(b,d)}=\frac{u}{v},
\qquad (u,v)=1,\quad v>0.                                             \tag{1}
\]
This is exactly the double-boundary minimal mixed family \(K_t+\lambda G(G-t)=0\) (up to a proportionality/sign convention), not an extra channel introduced on a completed field. Indeed \(K_t=12(a-c)(b-d)(a-d)(b-c)\), \(G=f(a)-f(c)\), and \(G(G-t)=-(a-c)(b-d)Q(a,c)Q(b,d)\). The two indicated factors are nonzero on the private stock. The following bounds are uniform if \(\mu\) is chosen after seeing a whole opposite four-root row, since a realized value automatically has polynomial height.

## 1. Whole denominator constraints after one actual short head

Use dyadic shells and call \((a,c)\) the shorter chord, after a bounded role exchange if necessary: \(X=\max(|a|,|c|)\), \(Y=\max(|b|,|d|)\), \(1\le X\le Y\), understood within fixed constant multiplicative factors. On the retained tail \(Q(a,c)\asymp X^2,\ Q(b,d)\asymp Y^2\), and \(|(a-d)(b-c)|\ll Y^2\), so
\[
                           v\gg X^2 .                              \tag{2}
\]
There is no comparison assumption \(X\asymp Y\).

From (1), \(v\mid Q(a,c)Q(b,d)\). Choose an integer factor allocation \(v=v_1v_2\) with \(v_1\mid Q(a,c),\,v_2\mid Q(b,d)\). There are at most \(\tau(v)=L\) such allocations. Given the single real head \(a\), the other head of the shorter chord must satisfy the **two genuine congruences**
\[
        Q(a,c)\equiv0\pmod {v_1},\qquad
        f(c)\equiv f(a)-t\pmod {v_2}.                               \tag{3}
\]
The second is because the *other actual chord's* score is \(0\) modulo its cofactor factor. At the other head \(c\) the completely symmetric congruences hold. Thus one does not divide \(v\) into two unrelated partial receivers and lose the shorter length.

For a fixed prime power \(p^e\), the integral solutions of a monic polynomial of degree \(m\) modulo \(p^e\) lie in at most \(m\) classes modulo \(p^{\lceil e/m\rceil}\): after factoring over \(\overline{\mathbb Q}_p\), one root is at \(p\)-adic distance at most \(p^{-e/m}\), and two integral arguments close to the same root are congruent to that depth. Unit-derivative solutions lie in at most \(m\) classes at full depth by Hensel. Consequently two constraints at the *same* prime give the maximum of their available exponents, not the sum. In particular, if \(e=e_1+e_2\) is arbitrarily split between (3), both head orientations give at least depth \(e/5\):
\[
                 \max(e_1/2,e_2/3)\ge(e_1+e_2)/5.                 \tag{4}
\]

At an ordinary prime \(p\nmid 6t(27t^2+16\kappa^3)\), allocation cannot overlap since a common prime of the two cofactors divides \(t\). A wholly own-cofactor power \(p^e\mid v_1\) gives depth at least \(e/2\) in **both** head directions by the quadratic constraint. A wholly opposite power \(p^e\mid v_2\) gives depth at least \(e/3\) in both, and depth \(e\) in at least one: if both derivatives \(f'(a),f'(c)\) vanished, either the critical roots coincide and \(t=0\bmod p\), or they are opposite and \(27t^2+16\kappa^3=0\bmod p\). Thus the sum of the two available depths is at least \(e\) in every good case. The identity just invoked follows by \(f(\alpha)=2\kappa\alpha/3\) for \(f'(\alpha)=0\).

If the displayed bad integer is nonzero, let \(v_{\rm bad}\) be the full prime-power part of \(v\) supported on its prime divisors. Use (4) for the bad primes. For each actual row choose the head orientation with greater sum of depth weighted by \(\log p\); it gives a **single whole CRT step**
\[
                      \gg \sqrt v\,v_{\rm bad}^{-3/10}.             \tag{5}
\]
This choice does not know the unseen endpoint for free: before scans, enumerate the choice of \(v_1,v_2\) and which head has unit derivative at primes where that flag is used. There are at most \(O(1)^{\omega(v)}L=L\) tags in all. On each tag fix the winning orientation once. The local allowed residue unions and then CRT give \(O(1)^{\omega(v)}\) classes at the product of those depths. Each class has \(O(1+X v_{\rm bad}^{3/10}/\sqrt v)\) integers in the true shell. After either head has been read, each resulting true partner determines the exact other nonzero binary score and there are only \(L\) actual complementary chords. Therefore the actual layer has at most
\[
                L n\big(1+X v_{\rm bad}^{3/10}/\sqrt v\big)
                \ \le\ L n(1+v_{\rm bad}^{3/10})                    \tag{6}
\]
hits at the prescribed ratio, with a separate \(L\) factor for summing all dyadic shells. In (6) the first display is its shell version. If \(27t^2+16\kappa^3=0\) literally, this is at most two fixed exact levels for fixed \(\kappa\), already cost \(Ln^4\) in the paired scalar population; no assertion of (6) with an undefined bad part is made there.

## 2. Pure cube: inert powers on the level are also good

Let \(\kappa=0\). First divide all four actual roots by \(h=\gcd(a,b,c,d)\). The true \(h^3\mid t\) supplies \(L\) integer choices (no prime-name cost); the new exact level is \(t/h^3\) and ratio is \(\mu h^2\), reduced again. Work with the new denominator and shortened real shell. Write \(t,\mu,v\) again for these transformed quantities in this subsection. The total alphabet never exceeds \(n\), and at every prime at least one of the four resulting roots is a unit.

For an inert \(p\equiv2\bmod3\), including \(2\), the Eisenstein norm satisfies
\[
                 v_p(Q(a,c))=2\min(v_p(a),v_p(c)) .
\]
Indeed its reduction has no projective zero over \(\mathbb F_p\). At most one of the two cofactor polynomials has positive valuation, by the common-content removal. If an inert \(p^e\mid v\) is on the shorter chord's own cofactor then it costs at most square-root depth in either head direction. Otherwise both roots of the other chord are \(p\)-divisible, so the **shorter actual chord** has a unit head. Thus at least one head direction has full cubic precision and the other at least cubic-root precision. This applies even at \(p\mid t\). Allocations at these primes must be the true sole factor.

At \(3\), \(v_3(Q(a,c))=2s+\epsilon\) for \(s=\min(v_3(a),v_3(c))\) and \(\epsilon\in\{0,1\}\); this follows directly from \(Q=(a-c)^2+3ac\) after scaling to a primitive pair. A primitive chord's factor costs at most one power of \(3\); if the other owns many powers, give the whole \(3^{e-1}\) part to it. The same two-direction estimate then holds up to an absolute constant, since unit cube roots modulo \(3^e\) occupy at most three classes at full precision (the unit group has cube kernel of size at most three). Bounded valuations \(e\le2\) can simply be dropped.

### Four actual head orientations at simultaneous split factors

One can use the same length \(O(X)\) in **each** of the four head orientations. Indeed, if a head on the higher chord is read, the literal score there is the true level minus the score on the shorter chord, the latter bounded by \(O(X^3)\). Therefore the other actual higher-chord root has its cube in a real interval of length \(O(X^3)\), so it lies in a real interval of length \(O(X)\) by the real cube-root Hölder inequality. This holds even when the two dyadic heights \(Y,X\) differ by a power. We may thus take the best of the four full CRT steps, rather than require it to come from the shorter chord.

At a split prime \(p>3\), first consider the case where \(p\) divides just one cofactor. Its own quadratic gives two depth-\(e/2\) directions; on the complement there is at least one unit head, by primitivity of the whole quartet if the first chord is nonprimitive, or alternatively because a nonzero level is a unit at that prime. More generally the complementary chord might have both endpoints divisible when the first chord is primitive, but then its own cofactor is divisible too, contradicting this case. Thus the two complementary cubic depths total at least \(e\). There is no split loss from a sole cofactor. If both cofactors are divisible and both chords are primitive, all four roots are units; the corresponding primitive quadratic and complementary cubic constraints both have unit derivative on the four target directions. Each direction therefore has depth at least \(\max(e_1,e_2)\ge e/2\) even if the exponent \(e\) of \(v\) was split between both constraints at this same prime.

It remains that both cofactors are divisible but one true chord has content \(p^r\), \(r>0\), and the other is primitive. Since \(p>3\) and the second norm vanishes modulo \(p\), its two roots are units. Consequently both cross numerator gaps are units. In this case the two norm valuations \(A,M\) are named by the **actual** denominator allocation \(e=A+M\), with \(A\ge2r\) on the imprimitive chord. The exponent \(r\) is a divisor tag of \(v\); simultaneously guessing it, the allocation, and the bounded types/directions at all primes is still \(L\), not a free independent supply.

* In both directions of the imprimitive chord we know divisibility by \(p^r\). If \(A>2r\), after dividing by \(p^r\) the primitive chord satisfies a simple norm congruence of depth \(A-2r\); the two endpoints there are units and discriminant \(-3\) times a unit. The original depth is therefore at least \(B=A-r\) in either direction, also when \(A=2r\).
* Both directions of the primitive chord have quadratic norm depth \(M\). They also have simple cubic depth \(A+r\), since the full actual complementary score \((a-c)Q(a,c)\) has valuation at least \(A+r\), which is stronger than using only the other denominator factor. Thus both directions have depth at least \(D=\max(M,A+r)\).

Define the actual local deficit
\[
 D_p=\min\big((M-A)_+,r\big).
\]
Then \(D+B\ge e-D_p\); it equals \(e-D_p\) when \(M\ge A\). Moreover \(D_p\le e/5\), yielding the useful uniform consequence \(D+B\ge4e/5\).
If \(M\le A+r\), then \(D+B=2A\) and \(r\le A/2\); if \(M\ge A+r\), then \(D+B=A+M-r\) and \(A+M\ge5r\). Hence the average of the four head depths is at least \(2e/5\) at a split bad prime, and at least \(e/2\) at every other prime (bounded \(3\)-loss). A bad prime must divide the actual transformed \(t\), since it divides both cofactors. Choose a single winning head orientation by the sum of available depths times \(\log p\), *after fixing the \(L\) tags*, not separately at each prime. The product step is at least a constant times
\[
                   \sqrt v\,v_{\rm bad}^{-1/10},
\]
where \(v_{\rm bad}\) is the post-content denominator part on split primes dividing the transformed true \(t\); on each tag we may also restrict to the actual doubly divisible, one-imprimitive cases above. Accordingly the pure layer bound improves to
\[
          L n\big(1+X v_{\rm bad}^{1/10}/\sqrt v\big)
          \ \le\ L n(1+v_{\rm bad}^{1/10}).                         \tag{7}
\]
More precisely, after naming the same divisor tags, put \(H_*=\prod p^{D_p}\) on the actual one-imprimitive split primes. It divides the product of the two post-content actual chord gcds. The true step lower bound is \(\gg\sqrt{v/H_*}\), proving the sharper shell count \(Ln(1+X\sqrt{H_*/v})\). In particular if each unscaled true chord gcd is at most \(B_0\), the step loss is at most \(B_0\), regardless of the sizes of the split powers. This estimates actual restricted candidates, not the number or probability of those gcds.

An optional Archimedean refinement uses that one of the two high-chord orientations reads a mate actually in the fixed size-\(Y\) shell. At this one orientation, the derivative of the cube bounds its allowed interval by \(O(X^3/Y^2)\); the other three interval bounds are \(O(X)\). Choose the winning orientation by the geometric mean of depth **divided by interval length** rather than by depth alone. This yields
\[
     L n\big(1+(X/Y)^{1/2}X\sqrt{H_*/v}\big)
         \ \le\ L n\big(1+\sqrt{X H_*/Y}\big).
\]
The same bound with \(H_*\) replaced by \(v_{\rm bad}^{1/5}\) follows from the local worst case. Dyadic shells and the tag of the actual larger unknown on its high chord can be fixed before choosing the winning anchor.

If the bad part is subpower, this is a full \(Ln\) exact price, with all inert, ramified, and prime-to-level powers arbitrary. No claim has been made that the remaining bad split regime is absent. For example the plain two-congruence depth ledger permits \(A=2r,M=3r\) on a split factor, and the imprimitive chord can switch between primes. A different argument would be needed to remove the entire bad factor in general.

The four-head \(O(X)\) interval observation is due to the independent main-lane audit; it is genuinely needed to combine the split-prime depth average with the original physical shell. These are not four independently filled-in curves. Whatever head is ultimately used, one fixes an actual raw value, reads its actual mate in the proper interval, and finishes by the original binary divisor. This is not a replacement for the known paired-recut terminal or a same-native signed supplier.

## 3. Independently, an exact derivative-content defect for every fixed cubic

There is a second true CRT bound that does not need a restricted set of primes. Four head orientations again have available intervals \(O(X)\); for the fixed nonpure tail this follows directly from \(|f(z)-f(z')|=|z-z'|\,|Q(z,z')|\gg |z-z'|^3\). One high-chord orientation also has interval \(O(X^3/Y^2)\) by the fixed \(f'\) derivative on its prescribed shell.

Use the name allocation \(v=v_1v_2\) above. At any \(p^{e_i}\mid v_i\) attached to one true chord \((z,w)\), put \(r_z=v_p(f'(z))\) at the *unread partner* \(z\). (The finite fixed derivative zeros are excluded on the retained tail.) The integral identity
\[
 f'(z)=Q(z,w)+(z-w)\,\partial_z Q(z,w)
\]
implies \(v_p(\partial_z Q(z,w))\le r_z\) if \(r_z<e_i\). Applying ordinary strong Hensel to the fixed quadratic in \(z\), if \(e_i>2r_z\) there is one of at most two \(p\)-adic roots within congruence depth at least \(e_i-r_z\) of the actual \(z\). If \(e_i\le2r_z\) simply use the trivial depth zero. Thus every orientation is covered by a bounded union of classes at depth at least \(e_i-2\min(r_z,e_i)\), with negative depth interpreted as zero. This argument does not use the other cubic constraint or assume the \(v_i\)'s coprime.

The defect can be **billed to both raw endpoints**, via the exact integral resultant identity
\[
\begin{gathered}
 r=3z^2+\kappa,\qquad T_w=3w^2+2\kappa,\qquad
 R(w)=(3w^2+\kappa)(3w^2+4\kappa),\\
 R(w)=(3 Q(z,w)-r)(T_w-3zw)+3w^2 r.
\end{gathered}
\]
Hence each actual defect factor \(d_z=\prod_{p\mid v_i}p^{\min(r_z,e_i)}\) divides \(\gcd(f'(z),R(w))\). The \(d_z\)'s are not free adaptive outputs: each divides its already fixed \(v_i\), so at most \(L\) joint tags read them. Write \(\mathcal D=d_a d_b d_c d_d\). The product of the four oriented CRT depths is at least \(v^2/\mathcal D^2\): at one prime add the two own-quadratic depths at \(e_1\) and the two at \(e_2\). Choose a single orientation on each tag as in §2. The true shell price is at most
\[
   L n\big(1+(X/Y)^{1/2}X\sqrt{\mathcal D/v}\big)
        \ \le\ L n\big(1+\sqrt{X\mathcal D/Y}\big).
\]
In particular an upper bound \(\mathcal D\le B_1\) on the actual candidates gives \(Ln(1+\sqrt{B_1})\), and can be supplied by an upper bound on the product of the four indicated two-head gcds or by any sharper divisor information. A general nonpure theorem for an arbitrary target set is not deduced by calling such gcds rare. In particular the pure rescaling induction cannot be invoked for an arbitrary fixed nonpure cubic without handling its changed coefficients.

## 4. The numerator is not needed; fixed common denominators suffice

The receiver above never reads \(u\) at a genuine hit, only \(v\). Its real lower bound \(v\gg X^2\) uses merely \(u\) a nonzero integer and the physical value of the ratio. All congruences, tag cardinalities, inverse score intervals and local depth losses involve only \(t,v\) and the actual root choices. Therefore the same theorem holds when the numerator is unrestricted and \(v\) itself is supplied, or when one supplied polynomial-height nonzero integer \(D_0\) is a multiple of the reduced \(v\) (take its divisor list). The dependent defect in §§2–3 must be bounded on the actual candidates if that is the estimate being used.

In particular, after the full opposite quartet one may prescribe the ratio by a bounded-degree polynomial in any fixed list of genuine polynomial-height **integer** features of the target. For rational coefficients, its common coefficient denominator \(D_0\) works. For arbitrary real coefficients rationalize the graph on its true hits: the monomial evaluation matrix is a bounded-column integer matrix of polynomial height, and each right hand value is the physical rational ratio (1) of polynomial height. Solve on a maximal independent set of rows by Cramer's rule, setting free coordinates to zero; consistency ensures the equation on the other rows and gives polynomial height. One coefficient denominator works for all those hits. The coefficients and \(D_0\) may change between opposite source quartets.

For a rational forecast \(B_0(G)/A_0(G)\) in the **actual first score**, both coefficient polynomials rational and \(A_0(0)A_0(t)\ne0\), clear their common denominators once. At an actual hit \(v\mid A_0(G)\); for the allocation \(v_1,v_2\) the identities \(G\equiv0\bmod v_1\) and \(G\equiv t\bmod v_2\) now imply
\[
                v_1\mid A_0(0),\qquad v_2\mid A_0(t),\qquad
                v\mid A_0(0)A_0(t).
\]
The same argument permits an integer denominator \(A_0(G,s,q)\) whose two *full* boundary restrictions are nonzero constants; its numerator can vary with the actual integer features. If a reduced rational forecast only in \(G\) has a pole at \(G=0\) or \(G=t\), the [exact two-boundary receiver](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-native-two-boundary-moment-surfaces.md) instead directly applies to
\[
               K_t A_0(G)-12G(t-G)B_0(G).
\]
At a pole with \(B_0\) coprime to \(A_0\), peel the displayed whole boundary factor: at that boundary the remaining section has a nonzero constant term modulo \(K_t\). The condition "full boundary restrictions constant" is not claimed automatically for multivariate denominator forecasts, nor does any congruence modulo an assigned prime alone provide a true integer denominator.

For a real-coefficient one-variable rational forecast, the rationalization equations are \(B_0(G)-\mu A_0(G)=0\) on the actual hits. More than the fixed degree number of distinct scores ensures a nonzero rational null vector cannot have \(A_0\equiv0\). Its at most boundedly many new pole scores can be paid by their true binary difference scores \(G,t-G\); then cancel common factors and use the preceding dichotomy. If the input has only boundedly many distinct genuine scores, the same true fixed-score divisor receiver suffices at the outset.

## 5. A variable denominator in a rational forecast of one actual directed gap

There is a separate exact use of the denominator-only argument when neither boundary denominator is constant. Let the forecast be \(\mu=B_1(j)/A_1(j)\) in the actual ordinary gap \(j=a-c\) of one designated chord, with coefficient polynomials of bounded degree. After reading a single real head \(a\), the two allocated denominator factors divide respectively
\[
 \begin{split}
 v_1&\mid\gcd\big(A_1(j),\,Q(a,a-j)\big),\\
 v_2&\mid\gcd\big(A_1(j),\,t-f(a)+f(a-j)\big).
 \end{split}
\]
Therefore \(v\) divides the product of the two integer resultants in \(j\). Outside \(O_D(1)\) true \(a\)'s both are nonzero: at every root \(\zeta\) of the fixed nonzero \(A_1\), \(Q(a,a-\zeta)\) is a genuine quadratic in \(a\), and \(t-f(a)+f(a-\zeta)\) is a genuine quadratic in \(a\) for \(\zeta\ne0\) and equals \(t\ne0\) otherwise. The true other head \(c\) gives its own identical argument with \(a=c+j\). Constant denominators need no exception. An exceptional known head costs \(Ln\) actual rows by reading its mate on this same chord and finishing with the true complementary binary score. Boundedly many genuine pole gaps also cost \(Ln\), since at a fixed gap a single actual head reads the other head. These two provisions allow real rational coefficient forecasts through the same bounded-height rationalization on actual points, without asserting that a prescribed pole value is a physical ratio.

Unlike §§2–3, we must use **one of the two orientations of this designated chord**, because only there are the relevant denominator names in the known-head divisor list. This chord may be the higher one: the true score interval for its unknown mate has length \(O(X)\) as before. For the pure cubic, the two orientations together lose at most \(2r\) in average depth at an imprimitive split case, with \(p^r\) the content of the designated chord after removing the global content. For each named \(h\), rescale the forecast itself as \(\mu'=h^2 B_1(hj')/A_1(hj')\), where \(j'=j/h\). Indeed a primitive designated chord has both depths \(D=\max(M,A+r)\ge e/2\). If the designated chord is imprimitive write \(A\ge2r\) for its norm valuation, \(M\) for the other one. When \(A>2r\) both designated endpoints have exact valuation \(r\), so they each have depth at least \(\max(A-r,M-2r)\), using the opposite cubic and unit roots after dividing \(p^r\) whenever \(M>3r\). When \(A=2r\), at least one unread endpoint has valuation \(r\); for \(M>3r\) its cubic depth is at least \(M-2r\), while the other has the universal cubic depth \(M/3\). If \(M\le3r\) both already have own norm depth \(r\). Thus the mean of the two depths is at least \(e/2-2r\) in all cases. Consequently a bound \(B_0\) on the designated chord's actual raw content is enough for
\[
          L_D n(1+B_0^2)
\]
true rows per forecast, at arbitrary polynomial-height denominator. To see no names have gone missing, assign each row to its winning oriented known head by the tagged depth sum; at that head, the nonzero resultant fixes a single polynomial-height *multiple* of its whole reduced denominator, so enumerate its divisors before solving the CRT.

For every fixed normalized monic cubic there is also a same-chord derivative variant. Let \(e_1\) be the designated chord allocation and \(e_2\) the opposite allocation at \(p\). Write \(r_a,r_c\) for the actual derivative valuations. If \(e_2\le3e_1\), each orientation can use depth at least \(\max(e_1,e_2)-3\min(r_z,e_1)\). This follows from the quadratic or cubic strong Hensel bound of §3 when \(r_z<e_1\), and from the trivial bound otherwise. The deficit tags are those in §3, each dividing a genuine two-head derivative resultant gcd at the designated chord. If \(e_2>3e_1\), one orientation has cubic depth at least \(e_2-2\min(r_a,r_c)\), the other depth at least \(e_2/3\). Their mean is at least \(e/2-\min(r_a,r_c)\), a defect dividing the actual pair \(\gcd(f'(a),f'(c))\) product over the relevant primes. At leading primes of a primitive integral cubic in uncentered coordinates the own quadratic derivative is a unit if \(p\) divides the leading coefficient but not the quadratic coefficient; then use own depth \(e_1\) on one orientation and cubic depth \(e_2-2\min(r_a,r_c)\) on the other. If \(p\) divides both those coefficients, the cofactor is a unit. This last observation is a local extension only: all global minimal-height and real-sector bookkeeping for the general coefficients belongs to the uniform scalar reduction, not to an independent unconditional conclusion here.

## 6. A two-actual-endpoint rational forecast: regular and most pole cases

Let the supplied reduced forecast be \(\mu=B_2(a,c)/A_2(a,c)\) in the two true endpoints of one designated chord, with bounded-degree rational coefficient polynomials chosen before seeing that target row. Put
\[
      Q_1=Q(a,c),\qquad S=t-f(a)+f(c)=VQ_2,\quad V=b-d,\quad
      L_{\times}=(a-d)(b-c).
\]
The polynomials \(Q_1,S\) are irreducible over \(\mathbb Q[a,c]\): for \(Q_1\) the binary leading form \(a^2+ac+c^2\) has no rational linear factor. A reducible cubic \(S\) must have a rational linear factor, and its top homogeneous term forces its line to have direction \(a-c=\mathrm{constant}\). The score on such a line is a nonconstant quadratic if this constant is nonzero, and zero otherwise; it cannot be the nonzero \(t\). This proof works unchanged at an arbitrary nonzero rational leading coefficient.

If \(A_2\) is coprime to both \(Q_1,S\), the receiver of §5 applies directly: on fixing either true head on this chord, take the two univariate resultants of \(A_2\) with \(Q_1,S\) in the remaining endpoint. Each resultant is a nonzero polynomial of bounded degree in the fixed head. Exclude only \(O_D(1)\) actual exceptional fixed heads as before. Thus the true denominator divides their fixed product. For example a denominator in \((j,G)\) whose boundary restrictions \(A_2(j,0),A_2(j,t)\) are nonzero polynomials satisfies this same receiver, by taking the resultants directly in \(j\). No unsupported bound on derivative-content tags is imposed in this regular case.

There are two stronger pole cases, which need **no derivative-gcd or large-content cull**:

1. If \(Q_1^2\mid A_2\), the true relation \(A_2L_\times=B_2Q_1Q_2\) implies \(Q_1\mid B_2Q_2\). Since \(\gcd(Q_1,Q_2)\mid t\) and \(B_2\) is coprime to \(Q_1\) as a polynomial, fixing a true \(a\) gives \(Q_1\mid t\,\operatorname{Res}_c(B_2,Q_1)\), outside \(O_D(1)\) exceptional \(a\)'s. So there are only divisor-many actual \(Q_1\)'s; its true quadratic in \(c\) reads the mate, then the true binary score reads the complement. Each exceptional fixed head costs \(Ln\).
2. If \(S\mid A_2\), write \(A_2=S A_3\). Cancel the nonzero true \(Q_2\) to get
   \[
                       V A_3 L_\times=B_2 Q_1 .
   \]
   Since \(V\mid S\) and \(\gcd(S,Q_1)\mid t\), this implies \(V\mid t\,\operatorname{Res}_c(B_2,S)\) at each actual \(a\) outside finitely many exceptional heads. Thus there are only \(L_D\) real \(V\)'s after that \(a\). For each \(a,V\) the fixed-score curve
   \[
                      f(b)-f(b-V)=t-f(a)+f(c)
   \]
   is geometrically integral (quadratic in \(b\) with a genuinely odd-degree cubic discriminant as a polynomial in \(c\)). Intersect it with the numerator equation above with \(d=b-V\). If it is not the entire curve, this gives boundedly many actual points. The exceptional whole curves are all paid together: reduce the numerator in \(b\) modulo the quadratic and clear powers of its leading coefficient. Some resulting coefficient in \((a,V)\) is a nonzero fixed polynomial. Indeed the forecast in \((a,c)\) is not identically true on the full fixed level: at generic fixed \(a,c\) the genuine complementary chord of score \(S\ne0\) is a smooth plane cubic, and \(\mu=V L_\times/(Q_1 S)\) has a nonzero pole of order three at either of its primitive infinity branches. The coordinate pair \(b,d\) there has leading ratio a nontrivial cube root of unity, so neither \(V\) nor either of the cross gaps loses its pole. Thus reducing to the zero polynomial on every \((a,V)\) fibre is impossible. The [actual opposite-gap curve receiver](https://github.com/Su-long-ai/math/blob/afda25ef546d5f150ffedcf29a9d648e18b6c59e/notes/support-native-opposite-gap-curve-and-exceptional-fibres.md) now pays all actual rows on this one fixed nonzero coefficient curve in \((a,V)\) at cost \(L_D n\).

The conclusions in these two pole cases are an absolute \(L_D n\) real layer count per supplied forecast, regardless of the companion size. Bounded-height rationalization is harmless if a real forecast has the stated algebraic guard: divisibility of the denominator by specified rational factors is a linear constraint on its coefficient space, and nondivisibility of the numerator/denominator by specified factors excludes finitely many proper linear subspaces. Choose a bounded-height rational combination of a bounded-dimensional rational nullspace meeting these constraints. A new denominator-zero curve in the two supplied endpoints costs \(L_D n\) directly by its finite-degree raw fibres and the exact complementary score. Only the residue with a **single \(Q_1\) pole and no \(S\) pole** is not handled by this pole argument; cancellation there gives \(A_0 L_\times=B_2 Q_2\) but supplies no whole-denominator name in general. This limitation is distinct from the genuinely two-recut receiver and is not removed by the original paired self moment.

[Exact finite regression](../experiments/check_single_recut_whole_reduced_denominator.js): 131,024 true signed quartets, 436,000 local exponent checks, 1,744,000 actual derivative-resultant checks, 524,096 variable-denominator gap resultant checks, 524,096 conjugate pole receipts, 5,312 inert-on-level incidences and 224 pure one-imprimitive split valuations. The standalone CRT fixture has opposite nonprimitive chords at the two split primes \(7,13\), norm valuations \((2,3)\) and \((3,2)\), both reduced denominator valuations \(5\), and the same actual integer nonzero level. This is a regression for the local depth ledger, not a counterexample to a sharper joint arithmetic argument.
