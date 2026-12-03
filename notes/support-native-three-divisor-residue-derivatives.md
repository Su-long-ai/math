# Three actual native divisor residues control a fixed one-port derivative

**Result.** Fix the actual center, nonzero exact score shift \(U\), and common one-port derivative \((b,m)\) of [the heavy derivative source](https://github.com/Su-long-ai/math/commit/2c8b5453f738e8c4e3fd71748811a73dbff9153a). If any three of the four original binary-pair sum residues on the same two target records are prescribed, and their three divisor branchpoints at the native prime are distinct, at most **320** native columns survive. Either missing endpoint role is allowed, also for non-pure fixed cubics. The excluded residue characteristics are a fixed finite set; the distinct-branchpoint hypothesis is an independently payable collision cut on the original CRT supplier. With all four residues prescribed, at most **80** native columns survive regardless of branchpoint collisions, using the additive derivative alone. This does **not** supply a short list of actual residue templates.

## 1. Physical equations and labels

At a good native prime \(q>3,\ q\equiv2\bmod3\), translate to the depressed cubic \(f(z)=z^3+\kappa z\), as in [C02's divisor normalization](https://github.com/Su-long-ai/math/blob/911d8732737c6fec97fd707cc291643f9674d2de/checkpoints/c02-heavy-derivative-divisor-normal-form.md). Write \(S\) for the **normalized** upper score of the initial record, \(u\ne0\) for the residue of the normalized true shift \(U\), and \(a,v,a',v'\) for the four actual active port endpoints. The four actual binary pairs (upper/lower of each record) have scores \(S,S,S+u,S+u\) modulo \(q\), since the common exact level \(h\) is divisible by \(q\). Let their actual root sums be \(s_i\), all nonzero in \(\mathbf F_q\) on the signed raw clean support. With \(c_i=0,0,u,u\),
\[
 B_i=(s_i^3+4\kappa s_i)/4-c_i,\qquad
 Y_i^2=\frac{4(S-B_i)}{3s_i},\qquad
 a_i=(s_i+Y_i)/2.
\tag{1}
\]
Here \(a_i\) is one chosen endpoint of the corresponding binary pair, with the direction sign kept in \(Y_i\). Within one physical record the two \(s_i\)'s are distinct modulo \(q\): they have the same score modulo \(q\), and equal sums would recover the same unordered quadratic roots via (1), violating signed root injectivity and privacy. Opposite records with equal \(s_i\) have different \(B_i\), because the actual \(u\ne0\) is nonzero at the native prime by distinct score columns.

The true fixed source chord \(c=(x,y)\) has \(j=x-y\) and \(G=f(x)-f(y)\) nonzero. Its phases on target \(d=(a,v)\), \(r=a-v\), \(D=f(a)-f(v)\), are
\[
 \zeta=\frac{r(G-D)}{j-r}
      = D-G+\frac{j(D-G)}{r-j},
 \qquad
 \theta=
 \frac{(f(a)-f(x))(j^2R(a,v)-Gr)}
      {Gj[(a-x)R(v,y)-(v-y)R(a,x)]},
 \quad R(a,v)=a^2+av+v^2+\kappa .
\tag{2}
\]
The two equations are \(\zeta'-\zeta=b,\ \theta'/\theta=m\ne0\). Inequations defining the live chart are retained rather than clearing denominator components as if they were physical.

## 2. Four prescribed sums: arbitrary branchpoint collisions

Over the algebraic closure, the four square-root equations in (1) define a finite cover of the \(S\)-line, with at most 16 sheets. In an irreducible component the radicals with the same branchpoint are proportional with fixed signs; the radical classes at distinct branchpoints have independent sign automorphisms. The latter follows by valuations at their distinct simple zeros.

At infinity write \(z=\sqrt S\) and
\[
 a=s_1/2+\alpha z+O(z^{-1}),\quad
 v=s_2/2+\gamma z+O(z^{-1}),\quad
 s_1\alpha^2=s_2\gamma^2=1/3,
\]
and analogously for the translated record. Since \(\alpha^2/\gamma^2\) lies in the base field and \(s_1\ne s_2\), one has \(\alpha^3\ne\gamma^3\): otherwise \(\alpha/\gamma\) is a cube root of unity with square in \(\mathbf F_q\), hence itself in \(\mathbf F_q\), then \(1\). In particular \(r\) has nonzero \(z\)-coefficient. The coefficient of \(z^2\) in \(D=f(a)-f(v)\) cancels identically because \(s_1\alpha^2=s_2\gamma^2\). Hence
\[
 \zeta=C z^3+\frac{jC}{\alpha-\gamma}z^2+O(z),
 \qquad C=\alpha^3-\gamma^3\ne0 .
\tag{3}
\]
If \(\zeta'-\zeta\) is constant on a component, (3) fixes both the difference and the difference of cubes of the two translated slopes. Thus \((\alpha',\gamma')=(\alpha,\gamma)\) or \((-\gamma,-\alpha)\): the common slope difference and difference of cubes fix the squared sum of slopes. In either case the two unordered pairs of divisor residues are identical. Since each within-record pair is distinct, the assignment of which translated slope is supposed to equal its base mate up to sign is now unique and fixed by the order of those residues. Each matched equal residue across records has **distinct** branchpoints by \(u\ne0\). An independent sign flip of one of those branchpoint classes contradicts the required fixed sign relationship. Hence no component has constant additive derivative. The cleared equation has degree at most 5; four quadratic equations in (1) then give the bound \(2^4\cdot5=80\). This includes the non-pure fourfold branchpoint coincidence case: no distinctness assumption was used.

## 3. Three prescribed sums: reduction to two rational expressions at infinity

By interchanging the two compared records and replacing \((b,m)\) by \((-b,m^{-1})\), assume the missing sum is in the translated record. The other three branchpoints are prescribed and distinct. On a positive-dimensional physical fibre with nonconstant \(S\), the three fixed radicals therefore allow independent signs. Every embedding of this three-radical field at \(S=\infty\) extends to a branch of the fibre over the algebraic closure. This remains true after adjoining an arbitrary algebraic function for the missing active endpoint. Thus a positive-dimensional fibre must pass the following check for **all** fixed-radical sign choices.

At infinity the first record has slopes \(\alpha,\gamma\) as above. Its additive leading coefficient is \(A=\alpha^3-\gamma^3\ne0\), and its multiplicative phase has pole order exactly two in \(z\). More generally when both active target coordinates have distinct nonzero slopes \(L,M\), with \(L^3\ne M^3\), the leading coefficient of \(\theta\) is
\[
 \Theta(L,M)
 =-\frac{j}{G}\frac{L^2(L^2+LM+M^2)}{M(L-M)} .
\tag{4}
\]
This follows by expanding the cross bracket in (2), which has leading coefficient \(-LM(L-M)\) at order three. The target cofactor quadratic has leading \(j^2(L^2+LM+M^2)\).

The missing coordinate cannot grow faster than \(z\), because then the additive label has higher pole order than (3). A coincidence of its slope with the known translated slope would make the cross bracket have order strictly less than three while the numerator retains order five, contradicting the nonzero constant phase ratio to the first record. For a **missing second endpoint**, growth strictly below \(z\) is impossible: the numerator retains order five in (2) while the denominator cross bracket has order less than three. For a **missing first endpoint**, slower growth can occur only when the additive leading equation forces its slope to be zero. The argument below allows precisely that special branch and does not use (4) there. All statements concern pole orders, so a Puiseux branch with a fractional smaller order is covered.

### Missing second active endpoint

Let \(\alpha'\) be the fixed first slope on the translated record. Set
\[
 \Psi(t)=\frac{1+t+t^2}{t(1-t)},\quad
 u_0=\gamma/\alpha,\quad w=u_0^2,\quad x=A/\alpha'^3 .
\]
In this paragraph \(u_0\) is a **slope ratio**, not the score jump \(u\). Equations (3)–(4) require \(t=\gamma'/\alpha'\) to satisfy \(t^3=1-x\) and
\[
 \Psi(t)=C_+=m(\alpha/\alpha')^2\Psi(u_0).
\]
Flipping the independent \(\alpha'\) radical gives a second root \(t_-\) with the same \(\Psi\) value and cube \(1+x\). Both are finite nonzero with finite nonzero \(\Psi\), and are distinct since \(x\ne0\). If \(P=t_+t_-\), the quadratic equation \(\Psi(t)=C_+\) gives \(P=(1+C_+)^{-1}\) and \(t_++t_-=1-2P\). The sum of cubes being 2 forces
\[
 (P-1)(8P^2-10P-1)=0.
\]
The root \(P=1\) gives both cubes 1, impossible; equivalently it gives the excluded \(C_+=0\). Thus \(C_+^2+12C_++3=0\) and \(x^2=1-P^3\).

Flip the independent \(\gamma\) radical too, so \(u_0\mapsto-u_0\). The two resulting \(C_+,C_-\) must be **distinct** roots of \(C^2+12C+3=0\), because otherwise the two squares \((\alpha^3-\gamma^3)^2/\alpha'^6\) and \((\alpha^3+\gamma^3)^2/\alpha'^6\) would coincide. Their sum and product, using
\[
 \Psi(u_0)+\Psi(-u_0)=\frac{2(2+w)}{1-w},
 \qquad
 \Psi(u_0)\Psi(-u_0)=-\frac{1+w+w^2}{w(1-w)},
\]
give \(11w^3-4w^2-4w-12=0\). The two corresponding \(P\)'s are roots of \(8P^2-10P-1\); the numbers \(1-P^3\) have sum \(-27/64\) and product \(-729/512\). Applying these to \((\alpha^3\mp\gamma^3)^2/\alpha'^6\) gives
\[
 (1-w^3)^2+32(1+w^3)^2=33w^6+62w^3+33=0.
\]
The two integer polynomials are coprime: at prime five their degrees are preserved and Euclidean reduction ends in the constant two. Excluding primes dividing the fixed nonzero resultant gives the contradiction.

### Missing first active endpoint

Let \(\gamma'\) be the fixed second slope on the translated record. Set \(u_0=\alpha/\gamma,\ x=A/\gamma'^3\), and
\[
 \Xi(t)=\frac{t^2(t^2+t+1)}{t-1}.
\]
For a nonzero first slope \(t=\alpha'/\gamma'\), leading identities require \(t^3=1+x\) and
\(\Xi(t)=C=m(\gamma/\gamma')^2\Xi(u_0)\). The independent sign flip of \(\gamma'\) produces the same \(C\) and cube \(1-x\).

If \(x^2\ne1\), both slopes here are nonzero. Put \(p_0=(t_+/(t_+-1))^2\). Since
\[
 \Xi(t_\pm)=\pm x\left(\frac{t_\pm}{t_\pm-1}\right)^2,
\]
the other squared ratio is \(-p_0\). Writing \(t=P/(P-1)\), \(P^2=p_0\), and using \(t^3=1+C/p_0\), gives
\[
 E_0(p_0,C)
  =(p_0+C)^2(3p_0+1)^2-p_0[(C+3)p_0+3C]^2=0 .
\]
The same holds at \(-p_0\). Its even and odd parts give
\[
 9p_0^4+(1-6C+3C^2)p_0^2+C^2=0,\qquad
 (C^2-12C+3)p_0^2=2C-3C^2.
\]
Away from the fixed characteristics \(2,3,41\) this forces
\[
 H(C)=6-24C+74C^2-99C^3+108C^4-8C^5=0,
 \qquad
 x^2=r(C):=\frac{C(C^2-12C+3)}{2-3C}.
\tag{5}
\]
In deriving this, \(C,p_0\ne0\). If either \(C^2-12C+3=0\) or \(2-3C=0\), both would vanish and \(C=2/3\) would force characteristic 41, so no other exceptional denominator has been divided out.

If \(x^2=1\), choose the sign whose equation is \(t^3=2\). Its first slope is nonzero regardless of what happens at the other infinity place. At this one sign \(p_0=C\), and \(E_0(C,C)=0\) yields
\[
 E(C)=C^3-24C^2+12C-4=0,\qquad r_{\rm exc}=1 .
\tag{6}
\]
This uses no leading \(\theta\) formula on a potential zero-slope branch.

Now flip the independently prescribed \(\alpha\) radical, so \(u_0\mapsto -u_0\). With \(C,D\) the two phase constants, their accompanying \(x^2\)'s are in ratio
\((u_0^3-1)^2:(u_0^3+1)^2\). They cannot be equal since both original slopes are nonzero. In particular they cannot both be exceptional, and in the \(H,H\) case \(C\ne D\). Let \(N(Z)=1+2Z+2Z^2+Z^3\). The ratio \(\Xi(u_0)/\Xi(-u_0)=N(u_0)/N(-u_0)\) gives the two simultaneous equations
\[
 D N(u_0)-C N(-u_0)=0,\qquad
 r_C(u_0^3+1)^2-r_D(u_0^3-1)^2=0 ,
\tag{7}
\]
where \(r_C=r(C),r_D=r(D)\) for \(H,H\), and \((r_C,r_D)=(1,r(D))\) for \(E,H\) after orienting the sign comparison so the exceptional input comes first.

These systems have no common root outside a fixed finite set of characteristics. An exact certificate uses the product of the cleared univariate resultants in (7) over all ordered distinct roots \(C,D\) of \(H\), or over all \(C\) of \(E\) and \(D\) of \(H\). These products are rational by symmetry and can be cleared to integers. For the first product, reduce at 1297, where \(H\) has five distinct roots \(161,209,431,1189,1266\). For the second reduce at 3463, with \(E\) roots \(2022,2080,2848\) and \(H\) roots \(512,1022,1315,2745,3077\). For all 20 and 15 respective ordered pairs the two polynomials in (7) have full prescribed degrees 3 and 6 and Euclidean gcd one. The [reproducible certificate](../experiments/check_support_native_divisor_residue_derivatives.js) implements the literal cleared expressions. Hence neither resultant product is zero in characteristic zero, and only finitely many actual primes can annul either. This settles both missing endpoint roles.

## 4. Counting the actual columns, and the one remaining template hypothesis

At three prescribed sums the ambient model is the three quadratic equations with one additional active endpoint. The cleared additive derivative equation has degree at most 5 and the cleared quotient derivative has degree at most 8. A live positive-dimensional component cannot have constant \(S\) either: the three known radicals then have finitely many values, while the voltage as a function of the single remaining endpoint is nonconstant, with order-three pole at infinity. Thus Bézout bounds all live solutions by \(2^3\cdot5\cdot8=320\). Only actual native columns matter: the synchronized strip has at most one original record in a column, and a fixed exact shift gives at most one counterpart. No number of choices for a modular lift, scalar abundance, or signed phase insertion was assumed.

A deterministic menu of \(J\) such three-residue templates, evaluated on the same true derivative pairs and supplied ahead of their missing coordinate, therefore accounts for \(O(J)\) actual pairs. The pure/non-pure finite check reported 1,870,510 live comparisons on 166 prescribed templates; observed maxima were six with four residues and ten with three. These finite counts do not replace the proof. The branchpoint-color collision source is dealt with separately; the step still missing on the unrestricted heavy fibre is an actual small template menu or another strict incidence bound.
