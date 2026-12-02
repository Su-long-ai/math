# Whole sixteen-cross squareclass can cancel both internal pairings on a fixed positive cubic

**Unconditional positive-root obstruction to a proposed divisor-size fibre; not a counterexample to the scalar eighth.** Fix a known four-block \((\widehat X,\widehat Y)\) with two roots of each sign and an unknown four-block \((X,Y)\) likewise. The union is a true scalar collision:
\[
 \sum\! f(\widehat X_i)+\sum\! f(X_i)-\sum\! f(\widehat Y_i)-\sum\! f(Y_i)=0.
\]
For sets with no coincident roots define \(K(U,V)=\prod_{u\in U,v\in V}(u-v)\); the whole \(K_{16}=K(\widehat X\cup X,\widehat Y\cup Y)\), and \(K_{22}=K(X,Y)\). The first-block counterpart is \(K_{\mathrm{hat}}=K(\widehat X,\widehat Y)\). Use the signed rational squareclass \(\operatorname{sf}\). The [two-actual-gap norm](support-projected-gap-squareclass-two-norms.md) and the [compatible two-pairing projection](support-intrinsic-cross-product-squareclass.md) use smaller labels; the present calculation explains why replacing them by the **single** whole \(\operatorname{sf}K_{16}\) fails, even if the total ordinary defect is also supplied.

## 1. An infinite family on the same fixed \(f(z)=z^3+2z\)

Starting at \((s,\nu)=(1,4)\), use the positive integral Pell iteration
\[
       s'=47s+12\nu,\qquad \nu'=184s+47\nu .
\]
It is multiplication of \(3\nu+s\sqrt{138}\) by \(47+4\sqrt{138}\) and preserves \(3\nu^2-46s^2=2\). We have \(s\to\infty\) and \(3.9s<\nu<4s\) after the initial point. At each such \(s\) fix the entire first block and vary only \(T\):
\[
 \widehat X=(7s,3s),\qquad \widehat Y=(4s+\nu,4s-\nu),
 \qquad
 X_T=(4s+T,4s-T),\qquad Y_T=(s+2T,s-2T).
\]
Take \(T\) in \([s/10,s/5]\). The four moving root bands are disjoint from each other and from all four fixed roots, and all coordinates are positive and at most \(M=8s\). Different integer values of \(T\) have no common moving root. For example take \(\lfloor \sqrt{s}\rfloor\) successive \(T\)'s starting at \(\lceil s/8\rceil\) for large \(s\), so the actual single set of roots has \(n=4+4\lfloor\sqrt{s}\rfloor\asymp \sqrt M\). Shorter polynomial-size strips work as well.

The unknown block ordinary defect is \(h=6s\), and its scalar defect is the same \(t=126s^3+12s\) for all \(T\): the quadratic terms \(6\cdot 4s\cdot T^2\) and \(6\cdot s\cdot(2T)^2\) cancel. The known ordinary defect is \(2s\) and its scalar defect is \(-t\) by the Pell relation. Explicitly the whole ordinary defect is \(8s\), the whole cubic defect is \(368s^3-24s\nu^2\), and their combination for \(f\) is zero. Neither block is on the terminal-zero locus of the combined-four-cross norm \(4t-h^3-4\kappa h\): the unknown value is \(288s^3\), the known signed value is \(-512s^3-64s\).

The *actual* crossed factors are
\[
\begin{aligned}
 K_{22}&=9(9s^2-T^2)(s^2-T^2),\\
 K(\widehat X,Y_T)&=16(9s^2-T^2)(s^2-T^2),\\
 K(X_T,\widehat Y)&=(T^2-\nu^2)^2,\qquad
 K_\mathrm{hat}=(9s^2-\nu^2)(s^2-\nu^2)>0 .
\end{aligned}
\]
Consequently
\[
 K_{16} = K_\mathrm{hat}\,
       [12(9s^2-T^2)(s^2-T^2)(T^2-\nu^2)]^2 .
\]
The entire true first quartet, \(t\), the total ordinary defect, and \(\operatorname{sf}K_{16}=\operatorname{sf}K_\mathrm{hat}\) are held fixed as \(T\) varies. This squareclass is allowed to vary between different choices of \(s\), not within a proposed fibre. Nevertheless the number of true unseen quartets in the fibre is \(\asymp \sqrt M\) for the example strip. Further, there are \(M^{1/2-o(1)}\) distinct **unknown internal** squareclasses \(\operatorname{sf}K_{22}\) in that fibre. Indeed a prescribed signed class \(D\) would imply
\[
                (T^2-5s^2)^2-D\,w^2=16s^4.
\]
The right-hand side is nonzero, so the uniform bounded-height quadratic norm estimate gives only \(M^{o(1)}\) actual \(T\)'s per \(D\). This sharply distinguishes the whole squareclass from the product of the two internal block squareclasses.

No same-native clean prime cell, common switched q-colour, four-pad density excess or superlinear graph is asserted. The first block and \(t\) vary between Pell levels; the fibre claim refuted is the uniform bound for each supplied exact first block and level. All roots are positive for one **fixed** cubic \(f\); neither a drifting \(\kappa\) nor artificially assigned residues are used. In particular this is not the signed-reflection or terminal-zero exception.

## 2. What can still be recovered from a protected full tag

For fixed true known block, exact unknown \(t,h\), and unknown \(X=(x_1,x_2),Y=(y_1,y_2)\), put
\[
 G_+(x)=f(x)-f(x-h)-t,\qquad
 G_-(y)=f(y+h)-f(y)-t.
\]
The three-cubes factorization gives the exact identities
\[
  G_+(x_i)=-3(y_1+y_2)\prod_j(x_{3-i}-y_j),\qquad
  G_-(y_j)=3(x_1+x_2)\prod_i(x_i-y_{3-j}).
\]
For example the three signed variables \(x_{3-i},-y_1,-y_2\) have known sum \(h-x_i\), and subtracting its cube from their cubic sum yields minus three times their pair-sum product; the linear terms cancel. Thus \(G_+(x_1)G_+(x_2)=9(y_1+y_2)^2K_{22}\), and likewise with \(G_-\) and the positive sum. This re-encodes \(K_{22}\), but does not make it inferable from the whole tag.

If a prime \(\ell\mid K_{22}\) detects one internal match \(x_i=y_j\bmod\ell\), the complementary chord satisfies
\[
       x_{3-i}-y_{3-j}=h\bmod\ell,\qquad
       f(x_{3-i})-f(y_{3-j})=t\bmod\ell .
\]
If another cross factor makes either complementary root congruent to a known opposite root, that prime divides \(G_+(\widehat y)\) or \(G_-(\widehat x)\) at a *known* root. Let
\[
 J_0=\prod_{\widehat y\in\widehat Y}G_+(\widehat y)
          \prod_{\widehat x\in\widehat X}G_-(\widehat x).
\]
There is an eligible conditional bound: supply a nonzero polynomial-height integer \(J\) whose prime support covers all internal–external overlaps **not** certified by such a complement hit. Then, provided \(J_0\ne0\), the squarefree part of \(K_{22}\) divides \(\big|\operatorname{sf}(K_{16})K_\mathrm{hat}J_0J\big|\) in absolute value. To see this, a prime occurring oddly in the unknown internal product either is already odd in the whole product, divides \(K_\mathrm{hat}\), or must occur in an external cross-factor and be assigned to \(J_0\) or \(J\). Signs are a fixed extra bit. Divisors of this **one now-supplied** number give a subpower menu of internal squareclasses. Thus the fixed-\(t,h,\operatorname{sf}K_{22}\) norm may be used off its paid terminal exception, if a useful support certificate \(J\) really is provided. Even all unresolved primes \(\le C\log(2M)\) fit in one predetermined polynomial-height primorial. Arbitrary bigger shared-endpoint overlaps do not.

The cases \(J_0=0\) need not be lost globally: at fixed first block and nonzero t there are only \(O(1)\) possible \(h\)'s satisfying one of these four cubic equations in \(h\). At fixed actual t,h there are \(O_\eta(nM^\eta)\) true unseen blocks without any squareclass tag. Choose one literal \(x_i\); if \(G_+(x_i)\ne0\) the first identity determines three pair sums by divisors, hence the remaining roots. If this value is zero, the polynomial in \(x_i\) has degree two with nonzero leading coefficient for \(h\ne0\); for \(h=0\) it is the nonzero constant \(-t\). The at most two zero cases require \(y_1+y_2=0\) on genuine disjoint roots, leaving one true root choice. This gives \(O_\eta(M^\eta n^5)\) for \(J_0=0\) across arbitrary first blocks. The nonzero-\(J_0\) conditional conclusion is not a supply of \(J\). In the positive family, the factors \(T\pm s,T\pm3s\) can divide both an internal difference and an external cross difference at the very same matched endpoint, and those are exactly the factors that cancel in the whole squareclass.

[Exact BigInt regression](../experiments/check_support_full_cross_squareclass_obstruction.js) checks four Pell levels on the same fixed cubic, 9,896 true positive disjoint varying quartets across those levels, the raw defect identities, the actual factored full resultant and both unary complement identities.
