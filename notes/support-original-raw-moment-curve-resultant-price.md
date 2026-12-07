# Any supplied early curve in the two raw moments has fifth-power cost

**Unrestricted scalar eighth moment OPEN.** This is an exact receiver on original eight physical roots, not a claim that the positive source supplies a curve or that a single modular curve lifts. After exposing a complete actual four-root side \(E\), allow an arbitrary nonzero real polynomial \(\Gamma_E(h,q)\) of bounded degree to be chosen. On the opposite four real roots, require
\[
  h=x+y-u-v,\qquad q=x^2+y^2-u^2-v^2,\qquad
  t=f(x)+f(y)-f(u)-f(v),\qquad \Gamma_E(h,q)=0.                  \tag{1}
\]
Here each shore uses the actual two positive and two negative score slots, and \(t\) is their prescribed common original exact score difference. A reflected physical chart may be used if its actual raw moments and centered score match these signs. It is not permission to change signs only in the newly introduced raw moment equation.

On the original all-distinct sufficiently far one-sign tail for a fixed integral cubic, there are \(L n\) true targets per complete \(E\) for \(t\ne0\), where \(L=M^{o(1)}\). In particular the total is \(L n^5\) for one such forecast per actual source. No coefficient height or uniform common curve is required, and a menu of \(J\) bounded-degree choices per source gives \(LJ n^5\). The entire \(t=0\) ordinary scalar branch is \(L n^4\) by the true binary cubic divisor estimate on each four-side. The only exclusions are existing actual repeated-root/tail gates; an arbitrary modular \(h,q\) forecast is not enough.

### 1. Fixed normalization and bounded-height equation without a forecast naming price

It is enough to prove the depressed cubic case \(f(z)=z^3+\kappa z\) with fixed integral \(\kappa\). For \(P(x)=a x^3+b x^2+c x+d\), take the fixed integral affine root \(z=3a x+b\); then
\[
          27a^2 P(x)=z^3+3(3ac-b^2)z+\text{fixed constant}.
\]
The balanced signs in (1) remove the constant, and the actual raw moment coordinates are transformed invertibly by
\[
                      h_z=3a h_x,\qquad q_z=9a^2 q_x+6ab h_x.
\]
All scores and raw values retain polynomial height, and the transformed roots are distinct and of fixed sign on the original far tail. No per-curve change of the raw parameter is made. We work below in these fixed depressed coordinates.

For a given \(E\), the actual target \((h,q)\)'s lie in a finite integer-height set on some nonzero real polynomial of degree at most \(D\), with \(D\) fixed. The homogeneous equations on its coefficient vector use the integer evaluations of the bounded list of degree-\(\le D\) monomials. Hence their rational solution space is nonzero, and fixed-dimensional minors supply a nonzero integral equation of polynomial height on the **same target set**. This is only a counting device after the forecast has been specified; it does not claim that an adaptive choice informed by the unknown roots was supplied to the original process. Replace its equation by this bounded-height \(\Gamma\). A finite menu is treated one member at a time.

### 2. The universal resultant obstruction is exactly physical overlap

For \(t\ne0\) define
\[
                       \mathcal C_t(s,q)=3q^2+s^4+4\kappa s^2-4ts .
\]
Its quadratic in \(q\) is irreducible over \(\overline{\mathbb Q}(s)\): the \(q\)-discriminant has a simple zero at \(s=0\), as \(t\ne0\). On **every true** quadruple in (1), without dividing by any score,
\[
 \boxed{\quad \mathcal C_t(h,q)
          =12(x-u)(x-v)(y-u)(y-v).\quad}                          \tag{2}
\]
Indeed put \(S=x+y,T=u+v,d_1=x-y,d_2=u-v,s=S-T\). Then \(2q=s(S+T)+d_1^2-d_2^2\) and \(4t=S^3-T^3+3(Sd_1^2-Td_2^2)+4\kappa s\). Substitution yields \(4\mathcal C_t/3=s^4-2s^2(d_1^2+d_2^2)+(d_1^2-d_2^2)^2\), the product of \(s\pm d_1\pm d_2\) with all four independent signs. These are twice the four cross gaps.

Thus every physical alias-free target avoids \(\mathcal C_t=0\). If this irreducible polynomial divides \(\Gamma\), remove all its copies, still keeping the genuine target set and a nonzero polynomial of fixed degree. The rational division, with constant \(q^2\) coefficient 3 of the removed factor and fixed degree, followed by clearing denominators, preserves polynomial coefficient height. If only a constant remains then there were no genuine targets to count.

### 3. Fix one physical target head; the eventual divisor is a true integer

Expose \(a=x\) solely for the upper bound. Write \(b=y,c=u,d=v\), \(H=b-c-d\), \(s=H+a=h\), \(B_0=t-f(a)\), \(A_0=q-a^2\). Then
\[
         b^2-c^2-d^2=A_0,\qquad f(b)-f(c)-f(d)=B_0 .
\]
Expanding \(c^3+d^3\) in its sum and square sum gives exactly
\[
     2B_0=3b(H^2+A_0)-H(H^2+3A_0-2\kappa).
\]
Put
\[
      D_a(s,q)=s^2-2as+q=H^2+A_0,\qquad
      G_a(s)=2(t-f(a)-f(s-a)).
\]
The displayed formula is equivalently \(G_a(s)=(3b-3H)D_a(s,q)\); in particular \(D_a\mid G_a(s)\) when nonzero, and \(D_a=0\) implies \(G_a=0\). Because the true \(\Gamma(s,q)=0\), integer polynomial subtraction also gives
\[
                    D_a(s,q)\mid \Gamma(s,-s^2+2as)
\]
when \(D_a\ne0\), and the latter value is zero if \(D_a=0\). This uses the division by \(q-(-s^2+2as)\) in the ordinary polynomial ring and no prime-specific specialization.

We next check the **fixed-head integer resultant**
\[
             R_a=\operatorname{Res}_s
                         (\Gamma(s,-s^2+2as),\,G_a(s)).
\]
The cubic \(G_a\) has nonzero fixed leading term. If \(R_a=0\), there is a geometric point \((s,q)\) satisfying \(\Gamma=0,D_a=0,G_a=0\) (also when the first polynomial vanishes identically). If \(s=0\), the last condition would force \(t=0\) by oddness. Otherwise \(a=(s^2+q)/(2s)\). Substitution into \(G_a=0\) gives exactly \(\mathcal C_t(s,q)=0\). By §2 the two plane curves \(\Gamma,\mathcal C_t\) have no shared component, so Bézout gives only \(O_D(1)\) such points and hence only \(O_D(1)\) exceptional \(a\)'s. Negative real, repeated, or non-real geometric roots are not missing in this argument; allowing them only enlarges the bounded exception set.

For any other actual \(a\), \(R_a\ne0\) and is an integer of polynomial height, by the bounded-degree Sylvester determinant. The two literal divisibilities imply \(D_a(s,q)\mid R_a\) on the true target, by the integer polynomial combination for the resultant. In fact \(D_a=0\) is now impossible, since both polynomials would vanish. Thus there are \(L\) candidate true values \(D_0=D_a(s,q)\). For each substitute \(q=D_0-s^2+2as\) into \(\Gamma\). This gives \(O_D(1)\) possible \(s\)'s unless the polynomial vanishes identically. The latter means \(\Gamma\) contains the entire irreducible parabola \(q=D_0-s^2+2as\) as a component. There are at most \(D\) such parabolas and each reads the same fixed \(a\) from its linear coefficient. Add those \(O_D(1)\) actual heads to the exceptional set once, not once per divisor.

For a good \(a,D_0,s\), the exact identity above reads \(b\) from \(G_a(s)/(3D_0)+H\). Then \(c+d=b-H,\ c^2+d^2=b^2-A_0\) determine the two remaining raw roots up to order. We have obtained \(L\) completions per good head. For each of the finitely many exceptional actual heads, choose \(b\) in at most \(n\) ways, then the original exact binary sum on \(c,d\) is nonzero on the fixed far tail and costs \(L\) by the true centered cubic factorization. Thus all exceptions cost \(Ln\) together. This proves the claim.

This receiver includes vertical raw \(h\), horizontal raw \(q\), arbitrary real affine lines, and arbitrarily moving bounded-degree exact nonlinear curves known from the complete other physical quartet. Its only potentially shared resultant curve, (2), is a literal overlap factor and is not an unpriced elliptic family. It leaves untouched any proof that the original excess forces such an early exact curve, or that a receiver depending on a forecast created *after* reading the remaining target roots can be charged.
