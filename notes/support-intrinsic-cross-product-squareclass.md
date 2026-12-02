# The entire cross-product squareclass, independent of the two native recuts

**Proved raw original-scale cut, with a genuine terminal obstruction and an ambient bound there.** The [two-norm gap-class argument](support-projected-gap-squareclass-two-norms.md) needed the squareclass of *one* of the two native gap products. Their product is the intrinsic full cross-gap product \(K\). Even when neither individual squareclass is given, \(\operatorname{sf}(K)\) suffices at a fixed ordinary defect and scalar level, outside an explicitly paid resonance. The resonance cannot be omitted from the pointwise statement: there are power-many literal positive four-root rows on one such fixed-class cell, with both individual gap-product classes varying together.

## 1. A single intrinsic norm gives the two gap-product classes

Work after the fixed rational affine normalization of an integral cubic, on actual integers with \(f(z)=z^3+\kappa z\). A four-distinct ordered block has positive signed slots \(x,w\) and negative signed slots \(y,z\). Write
\[
 \begin{gathered}
  t=f(x)-f(y)-f(z)+f(w),\qquad h=x-y-z+w,\qquad
  Q=x^2-y^2-z^2+w^2,\\
  K=(x-y)(x-z)(w-y)(w-z)\ne0 .
 \end{gathered}
\]
“Positive signed slot” here denotes its coefficient, not its physical sign. The signed gap products of the two possible opposite-role recuts are
\[
                 U=(x-y)(z-w),\qquad V=(x-z)(y-w),\qquad UV=K .
\]
The exact moment bridge is
\[
       12K=h^4+3Q^2-4h(t-\kappa h).
\]
If \(K=D k^2\), with \(D\) the given signed squarefree representative and \(k>0\), this is the uniform quadratic norm
\[
            (3Q)^2-D(6k)^2=3h(4t-4\kappa h-h^3).       \tag{1}
\]
When the right side is nonzero, the bounded-height quadratic norm argument of the preceding note gives at most \(M^{o(1)}\) actual \(Q,K\). For each, the [fixed actual vector count](support-uniform-true-moment-plane-curve-escape.md) gives divisor-many genuine rows at fixed \(t,h,Q\). One can also recover them directly: put \(L=(h^2+Q)/2\); then
\((h x-L)(h w-L)=K\).
Since \(h\ne0,K\ne0\), pick these two signed divisors of \(K\), giving the two actual positive-role roots; the two negative-role roots are fixed up to order by their sum and squares. Thus the two individual recut squareclasses, including their signs, are jointly known among a divisor-sized list. No field-class or height loss is incurred when \(D\) grows.

If \(h=0\) and \(t\ne0\), one recut has \(g=x-y=g'=z-w\ne0\) and \(4t=3g(S-V_0)(S+V_0)\), where \(S=x+y,V_0=z+w\). Integer division already gives the whole row, with no squareclass needed. The \(t=0,h=0\) rows are paid with the entire \(t=0\) scalar layer below.

## 2. Terminal resonance paid at fourth scale in the complete scalar moment

When \(h\ne0\) and \(4t=h^3+4\kappa h\), (1) vanishes. Since \(K\ne0\), then \(D=1\) and \(4K=Q^2\). This does not give an individual gap-product class. Nevertheless all such terminal four-blocks, **summed over all actual \(t,h\),** number \(O_\eta(n^2M^\eta)\), by the following independent arithmetic check (also obtained by the trace audit).

With \(g=x-y,g'=z-w,S=x+y,V_0=z+w\), the true cubic identity gives
\[
                             gS^2-g'V_0^2+gg'h=0.    \tag{2}
\]
If \(S\ne0\), choose the first literal chord in \(n^2\) ways. Then \(g'\mid gS^2\ne0\). For each signed divisor \(g'\), \(h=g-g'\) is fixed, and (2) fixes \(V_0^2\); hence only boundedly many actual second chords. If \(S=0\), \(y=-x\); choose \(x,z\) and use \((z+w)^2=g(g-z+w)\), a genuine quadratic in \(w\). Both cases remain valid for signed integer roots. At any nonzero \(t\) the other block of a scalar equality has at most \(n^2M^{o(1)}\) choices by choosing one true chord and fixing the other difference. The case of zero prescribed difference is at most a fixed number of distinct pairs for \(f\) on integer inputs (or \(O(n)\) if permitting repeated roots, with only divisor-many corresponding first chords). Thus scalar eight-root collisions with any nonzero-\(h\) resonant block cost \(M^{o(1)}n^4\). The \(h=0,t\ne0\) rows are individually divisor-thin per \(t\), and their pairings with all possible other blocks sum to \(n^4 M^{o(1)}\) as well. For \(t=0\), the entire raw four-block count is \(n^2 M^{o(1)}\) by the ordinary binary divisor estimate for \(E_4\), so its square is again paid.

Consequently, after seeing the first full true block, a menu of \(J\) candidate pairs
\[
              (H,\mathfrak d)=\big(h_1-h_2,\ \operatorname{sf}(K_1K_2)\big)
\]
costs \(O_\eta(M^\eta(n^4+Jn^4))\) in the original **eight-distinct** scalar collision count; one can replace \(Jn^4\) by the sum of the actual menu sizes over first blocks. Knowing \(h_1\) and its full product class recovers \(h_2\) and the signed class of \(K_2\); the terminal part was independently paid before this read-back. This label is invariant under the two recuts **within each fixed signed quartet**, not under arbitrary regrouping into two different quartets. A genuine fixed-power scalar excess needs at least \(n^{1+\delta-o(1)}\) distinct full-product labels paired with the true total ordinary shift, in every fixed signed grouping. This is raw unit-count bookkeeping; no normalized prime rows or weighted sum is identified with it.

## 3. Actual positive terminal families and a second way to pay their classes

Fix any positive even \(h\). For each integer \(m\ge1\) put
\[
 a_0=hm,\ b_0=h(m+1),\ r=4m+3,\ u=4m+1,\quad
 S_-=a_0r^2,\ S_+=b_0u^2=S_-+h.
\]
The displayed equality follows from \((m+1)(4m+1)^2-m(4m+3)^2=1\).
Take the two same-role ordinary gaps \(A=a_0 r,\ B=b_0u\), and set
\[
 x=(S_++A)/2,\quad w=(S_+-A)/2,\quad
 y=(S_-+B)/2,\quad z=(S_--B)/2 .
\]
These are literal positive integers. Indeed \(B-A=h(2m+1)>h\) and \(A+B>h\), so \(z<w<x<y\), with no same-side or cross-side repetition. Also all four roots of one \(m\) lie strictly before the roots of \(m+1\): \(2(z_{m+1}-y_m)=h(40m^2+78m+38)>0\).

The exact score is \(t=h^3/4+\kappa h\), since \(B^2/S_+-A^2/S_-=b_0-a_0=h\) and
\(4(t-\kappa h)=S_+^3-S_-^3+3(S_+A^2-S_-B^2)=h^3\).
The two native gap pairs in the indicated orientations are
\[
       (-hm,-h(m+1)),\qquad (h(2m+1)^2,\ 4hm(m+1)).
\]
Hence both individual signed classes are \(\operatorname{sf}(m(m+1))\) and
\[
                    K=[\,2h^2(2m+1)m(m+1)\,]^2.
\]
There are \(\gg_h M^{1/3}\) such records in height \(M\). Each individual class can occur only \(M^{o(1)}\) times in the growing family, by
\((2m+1)^2-\operatorname{sf}(m(m+1))(2\sqrt{m(m+1)/\operatorname{sf}(m(m+1))})^2=1\).
Thus both recut classes grow over at least \(M^{1/3-o(1)}\) possibilities while the full cross-product class is constantly \(1\). The family is linear in the number of actual available roots, not a counterexample to the eighth-moment theorem. When \(\kappa=-1,h=2\), it even has equal scores \(t=0\) and nonzero ordinary shift. This is a counterexample to a divisor bound on the literal chord-pair dictionary with this single terminal class, not a claim that every constructed pair lifts to the same positive Lai–Wu triple-neighbor label.

For a fixed terminal \(h\ne0\), a useful conditional substitute is the signed squareclass of \(S_+S_-\) (the true same-role pair sums). Neither center can be zero for four-distinct terminal roots, since equation (3) below would then force one same-side gap to vanish. Put \(d=\gcd(S_+,S_-)>0\), so \(d\mid h\), and write the signed decompositions \(S_-=d a r^2,S_+=d b u^2\), with coprime signed squarefree \(a,b\). Knowing the product class fixes \(ab\), hence only divisor-many factorizations \(a,b\). The terminal identity is
\[
                  S_+ A^2-S_- B^2+h S_+S_-=0.         \tag{3}
\]
Reducing modulo the coprime factors \(a r^2,b u^2\) gives \(A=a r R,\ B=b u U\) with integers \(R,U\). Now
\[
                b u^2-a r^2=h/d,\qquad
                b U^2-a R^2=dh .
\]
Multiply each by \(b\) to get two nonzero norms in the same quadratic algebra with \(ab\). Hence the additional class gives a divisor-sized terminal fibre, even with signed roots. Another sufficient substitute is the class of the intrinsic leading discriminator \(\Delta_{\mathrm{lead}}=36K-3h^4\): if it is nonzero its given class yields \((6k)^2-\operatorname{sf}(\Delta_{\mathrm{lead}})v^2=3h^4\), also a nonzero norm. If \(\Delta_{\mathrm{lead}}=0\) then \(K\) is fixed already.

## 4. Sharp ambient fixed-shift terminal exponent \(1/3\) on positive roots

For fixed \(h\ne0\) the number of all four-distinct terminal rows of positive height \(M\) is \(O_{h,\eta}(M^{1/3+\eta})\), sharp up to the subpower loss by §3 for each fixed positive even \(h\). This is a separate small-shift bound, not uniform with a constant independent of growing \(h\). Swap the signed pairs if necessary to take \(h>0\), and orient the two same-side gaps \(A,B>0\); signs/order only cost constants. In the preceding decomposition \(a,b,r,u,R,U>0\). Positivity implies
\[
 B<S_-=d b u^2-h,\quad A<S_+=d a r^2+h,
\]
so \(U<du\) and \(R\le dr\) whenever \(ar\ge h\). If \(ar<h\) then \(S_-=d a r^2=O_h(1)\), so that case is harmless. Define the positive real norm-one ratio
\[
 q=\frac{bu+r\sqrt{ab}}{(bU+R\sqrt{ab})/d}
   =\frac{b u U-a r R+(rU-uR)\sqrt{ab}}{h}>1 .
\]
The denominator has the same norm as the numerator by the two identities in §3. The inequality follows from \(U<du,R\le dr\). Its integer coefficient \(rU-uR\) cannot vanish: proportionality would force \(R=dr,U=du\) by the two nonzero norms. Put \(\ell=rU-uR>0\) and \(j=b u U-a r R>0\), so the norm identity is
\[
            j^2-ab\ell^2=h^2,\qquad q-q^{-1}=2\ell\sqrt{ab}/h .
\]
Since the numerator of \(q\) is \(\le2bu\) and its denominator at least \(bU/d\), this yields the exact useful inequality
\[
                  ab\,T\,\ell^2\le d h^2 S_+\ll_h M,\qquad T=bU^2.        \tag{4}
\]
If \(T\le2dh\), both \(a,b=O_h(1)\) and both norms cost divisor-many. Otherwise \(aR^2=T-dh\asymp T\), so \(T\gg_h\max(a,b)\).

Let \(J=A_0B_0\) in a dyadic region \(a\asymp A_0,\ b\asymp B_0,\ T\asymp L\). First, the number of \(R,U\) pairs is \(O(L/\sqrt J)\). For each pair the linear equation \(bU^2-aR^2=dh\) gives \(O_h(1+J/L)\) choices of \(a,b\), using \(\gcd(R,U)^2\mid dh\) in its integer progression. This bounds the number of **distinct** class pairs \(a,b\) by \(O_h(L/\sqrt J+\sqrt J)\), irrespective of duplicate witness pairs. Second, (4) restricts \(\ell\ll_h\sqrt{M/(JL)}\). For each such \(\ell\), \(1\le j\ll_h\ell\sqrt J\), and the integer pair \((j,\ell)\) determines \(ab=(j^2-h^2)/\ell^2\), leaving only divisor-many ordered signed-factor choices (positive here). Thus the second class bound is \(M^{o(1)}O_h(M/(\sqrt J L))\). There is also the trivial \(O(J)\) class bound.

When \(L\le\sqrt M\), use the first count to get \(O_h(\sqrt{M/J}+\sqrt J)\); when \(L>\sqrt M\), use the second and get \(M^{o(1)}O_h(\sqrt{M/J})\). Since \(J\max(A_0,B_0)\ll_h M\) by (4), \(\sqrt J\ll_h M^{1/3}\). For \(J\le M^{1/3}\) use the trivial count; for \(J>M^{1/3}\) each remaining bound is \(M^{1/3+o(1)}\). After fixing \(a,b\), both actual norms in §3 leave only \(M^{o(1)}\) records. Sum the logarithmically many dyadic bands. Thus at critical height this exceptional raw dictionary is sublinear for every fixed \(h\) (in projected \(t=0\) the only nonzero exceptional \(h\) satisfy \(h^2=-4\kappa\), so are fixed for the given cubic). This does not bound the uncolored nonterminal codegree or the unrestricted scalar eighth.

[Exact regression](../experiments/check_support_intrinsic_cross_squareclass.js) checks the norm and terminal reconstruction on actual signed roots, the growing positive family, and the direct fourth-scale divisor read-back.
