# Literal exact one-orientation B09: degree 21 and spatial degree at least 32

This is a receiver, not a supplier. It concerns a fixed genuine exposed transition \(E=(a,b)\) and one **exact rational** principal label. It neither supplies that label on the scalar excess nor replaces the separately proved \(M^{o(1)}n\) receiver when both actual orientations are supplied.

Let \(f(z)=z^3+\kappa z\) with fixed integral \(\kappa\); take the physical set of \(n\) integer roots in \([-M,M]\). As in the [exact reversal receiver](support-b09-exact-reversal-principal.md), use one-sign private roots and score injection, and keep all four original kernels and all individual chord scores nonzero and finite. Delete the finitely many zero or derivative-critical roots; in the theorem the four exposed roots are distinct and satisfy \(2V+U\ne0\), automatic for nonzero one-sign physical roots. Write
\[
 a=(u,v),\quad b=(U,V),\quad c=(x,y),\quad e=(X,Y),\quad
 T=d(b)-d(a)\ne0,\quad d(r,s)=f(r)-f(s).
\]
At fixed \(E\) and fixed \(\lambda\in\mathbb Q^\times\), the equations are precisely
\[
 d(X,Y)=d(x,y)+T,\qquad
 R=\frac{\phi(c,e)}{\phi(b,e)}=\lambda\frac{\phi(a,c)}{\phi(a,b)} .
 \tag{1}
\]
Here \(Q(r,s)=r^2+rs+s^2+\kappa\) and
\[
 \phi((r,s),(z,w))=
 \frac{[(r-s)Q(z,w)-(z-w)Q(r,s)](f(z)-f(r))}
 {(z-r)Q(w,s)-(w-s)Q(z,r)} .
\]
All degree statements refer to the closure of the *live* locus, not to the unprocessed cross multiplication.

**Result.** For all but a divisor-sized subset of true \(x\)'s, the \(y\)-dominant live curve (1) is geometrically integral, has degree 21 over the \(y\) line and affine degree at least 32 in \((y,X,Y)\). Thus (1) holds on at most
\[
              O(M^{1/32}(\log(2M))^{O(1)})\,n + M^{o(1)}n
              \tag{2}
\]
actual opposite transitions, uniformly in the exposed \(E,\lambda\). Small exceptional fixed-\(y\) fibres are harmless. An empty fibre needs no height bound on its label; a nonempty one automatically has polynomial height. The proof is over \(\mathbb Q\); it does not assume its rational trace argument holds after reduction.

## 1. The 21 branches

Put \(j_a=u-v,j_b=U-V,Q_a=Q(u,v),Q_b=Q(U,V),w_0=\phi(a,b)\), and
\[
 C=\lambda j_a Q(x,u)/w_0,\quad J=j_b C,\quad \beta_t=-V-J,\quad
 C_a=x-v+Q_a/j_a+Q(x,u)/(x-u),\quad
 C_b=\beta_t+Q_b/j_b+U+Q(-\beta_t,V)/(\beta_t+V).
\]
Exclude the bounded head loci appearing below, including \(C=0,1\), \(f'(x)=0\), \(\beta_t=x\), and collisions of the named finite distinct intercepts. Each new nonidentity in \(x\) has bounded algebraic complexity independent of all heights. Whenever needed below, form the product over the finitely many choices of algebraic intercepts to obtain nonzero rational equations in \(x\). Leading asymptotics at \(x=\infty\) are nonidentity tests, not a size restriction on actual \(x\).

On the generic elliptic curve over \(\mathbb Q(y)\), the denominator of \(R\) is the product of the candidate switch and the two reference numerator factors. Their total zero divisor has degree at most \(8+4+9=21\): the orders of the switch at the parallel and two primitive infinities are \(2,3,3\); the gap determinant has orders \(2,1,1\); \(f(X)-f(U)\) has orders \(3,3,3\). At these three points the numerator has the same respective pole bounds as the denominator. Relative to the three-point hyperplane divisor, the equation \(R=\lambda\phi(a,c)/w_0\) therefore gives at most 21 points with multiplicity. This upper bound does not require that all zeros and poles of the factors be disjoint.

Scale \(A=X/y,B=Y/y,t=1/y\), and let \(s=A-B,w=A+B\). The limiting smooth Fermat cubic is \(A^3-B^3=-1\). The branch table below gives 21 distinct geometric solutions in the Puiseux field over \(t\), with one ramified pair. We use the local switch expansions from the [degree-three](support-b09-low-degree-trace.md), [degree-four](support-b09-degree-four-conic.md) and [degree-five](support-b09-degree-five-conic.md) notes; extracting their simple roots gives existence as well as the upper branch counts.

| Reduction | branches and first needed coefficients |
|---|---|
| Parallel infinity \(O\) | Two signs \(X\sim h y^{3/2}\), \(k=X-Y=k_*+(J/h)t^{1/2}+O(t)\), \(k_*=2j_b(C-1)\), \(3k_*h^2=-1\). The normalized leading ratio \((k+2j_b)/(2j_b)\) is simple in \(k\); the first correction factor is \(1-y/(2X)+O(t)\). |
| \(R_\pm\) with \(s=1,w=\pm\sqrt{-5/3}\) | One each, \(k=y+\beta_\pm+O(t)\). The leading equation is \(C=2(x+\beta_\pm)(-B_\pm)/(j_b(B_\pm+2))\), so \(\beta_+-\beta_-=(3/4)J(w_+-w_-)\). |
| Primitive tail flex \((-\rho,0)\), \(\rho^3=1,\rho\ne1\) | One each, \(Y=-\beta_t+\gamma(\rho)t+O(t^2)\), where \(\gamma(\rho)/(\beta_t+V)=\rho(x+\beta_t)-\rho^{-1}C_b-C_a\). Leading ratio \(-(\beta+V)/j_b\) is simple. |
| Real tail flex \((-1,0)\) | Two: regular \(\beta_t\) with the same \(\gamma(1)\), and singular \(Y=-x-(T/6)t^2+O(t^3)\). The cleared limiting equation in \(\beta=-Y\) is a nonzero multiple of \((\beta-x)(\beta+V+J)\). |
| Primitive head flex \((0,\rho)\), \(\rho^3=1,\rho\ne1\) | Four each. At \(X\to x\), \(X=x+L_0\rho^2t^2+O(t^3)\), \(L_0=JQ(x,U)\). At \(X\to U\), \(X=U+f'(U)t/\rho+O(t^2)\); the switch fixes the next coefficient and the ratio linearly fixes the third. At either other root \(\beta\) of \(f(\beta)=f(x)\), \(X=\beta+\delta_4t^4+O(t^5)\) with a simple linear equation for \(\delta_4\). |
| Real head flex \((0,1)\) | Five. The cleared limiting equation is proportional to \((\beta-x)(\beta-U)\Pi_x(\beta)\), \(\Pi_x(Z)=f(Z)-f(x)+(3/2)JQ(Z,U)\). At \(x\), \(X-x=O(t^4)\); at \(U\) its linear correction is \(\delta=2[f(U)-f(x)]f'(U)/(3J f'(U)+2[f(U)-f(x)])\). |

The real-root assertions use the head or tail coordinate in the smooth affine implicit score equation before dividing the first nonzero power of \(t\). The \(U\) root of the real head has \(\delta\ne0,f'(U)\) outside bounded \(x\)'s; thus the reference numerator and leading normalized switch there are live. At the real singular head and tail, the common leading switch factor vanishes, but the shifted score is \(T\ne0\): at exact \(X=x\) the switch equals \(-(Y-y)f'(x)\), and similarly on the exact tail comparison. One may also check that the candidate gap determinant and switch cannot vanish identically together: the former implies \(k^2=(x-y)^2(d(c)+T)/d(c)\). Near \(y=x\) this gives \(k\) of order \(1/2\), \(X,Y\) parallel divergent, and switch limit \(-T/3\ne0\). At a constant primitive head \(\beta\ne x\) with \(f(\beta)=f(x)\), the candidate switch equals \((\beta-x)Q(Y,y)\ne0\) since \(f(Y)-f(y)=-T\). These checks legitimize use of the cleared equations and their simple normalized roots on the live curve. In particular \(O\) contributes exactly one place of ramification index 2, not two separate geometric places. The sum of the table entries reaches the degree upper bound 21.

## 2. Trace eliminates every rational component without the ramified place

The base elliptic curve in (1) has only \(O\) over \(\mathbb Q(y)\) outside the exceptions cleared in [low-degree trace, §1](support-b09-low-degree-trace.md). This invokes the nonpure cubic-pencil theorem (with its smoothness and irreducibility hypotheses) or the pure CM-twist argument there. Reducible cubic specialization in that theorem means an integer \(r\) satisfies \(f(r)-f(x)=T\); factoring the nonzero chord bounds the true exceptional \(x\)'s by \(M^{o(1)}\). Smoothness costs \(O(1)\) more heads. The trace of a point on every rationally defined irreducible component must therefore be \(O\).

Take a hypothetical component omitting the ramified \(O\)-place. Denote the inclusion of \(R_\pm\), the two primitive regular tails, the real regular tail, and the large real \(\Pi_x\) root by \(r,q,s_0,p\in\{0,1\}\). Each indicated pair is a rational Galois packet. The large root \(Z_L\sim-3J/2\) and the two small roots \(Z_\pm\) of order \(x^{1/2}\) are *formal labels* at \(x=\infty\); the following asymptotic tests apply to every possible choice at fixed \(x\), by the bounded-algebraic-product convention. In particular we do not assume the large root is rational.

Use the invariant differential at fixed \(t\),
\[
       \omega_t=\frac{dA}{3B^2+\kappa t^2}
               =\frac{dB}{3A^2+\kappa t^2}
               =-\frac{ds}{3s w}.
\]
For a head intercept \(\beta\) at \((0,\rho)\), the first Abel correction is \(\rho\beta/3\); for a tail intercept at \((-\rho,0)\) it is \(-\rho\beta/3\). The next corrections are respectively \(\rho\delta_1/3\) if \(X=\beta+\delta_1t+\cdots\), and \(\rho\gamma/3\) if \(Y=-\beta+\gamma t+\cdots\). The reference points on \(A=0\), and their inverse points on \(B=0\), agree with the exact 3-torsion lifts through order \(t^3\). Indeed the tangent slope at \(A=0\) is \(\theta=\kappa t^2/(3B^2+\kappa t^2)\) and the third tangent intersection has \(A=3B\theta^2/(1-\theta^3)=O(t^4)\); multiplication by three is étale at the limiting flex. The \(s=1\) reference pair is exactly inverse, and its first total correction is \(-(\beta_+-\beta_-)/(3w_+)=-J/2\). If the reduction of a hypothesized packet sum is not \(O\), the trace is already impossible; otherwise these references contribute zero through order three.

Compare \(x^2\)-terms of the first Abel correction:
\[
                  -3r-2q+2s_0-3p=0.
\]
It forces \(q=s_0\) and \(r=p=0\). A single small root \(Z_\pm\) cannot cancel the order \(x^{1/2}\) term. If both occur, their sum \(-3J/2-Z_L\) must be an affine function of \(x\), since all remaining first coefficients apart from this sum are affine in \(x\) (the two kinds of regular tail cancel identically). It tends to \(-U\), so this would force \(Z_L=U-3J/2\); substitution gives \(\Pi_x(Z_L)=f(U)-f(x)\), a nonidentity. Hence no \(\Pi_x\) packet is present.

The first trace now forces the two primitive \(U\)-branches and the single real \(U\)-branch either both as packets or neither (their coefficients are \(-U/3\) and \(U/3\), and \(U\ne0\)). The remaining branches have intercepts in the fibre of \(f(x)\), or the real singular tail. Their second correction is zero. The \(U\) packet contributes \((2f'(U)+\delta)/3\to f'(U)\ne0\); the regular-tail packet contributes \(JC_b\sim-2J^2\) (sum the three \(\rho\gamma(\rho)/3\)). Consequently neither packet can be present.

It remains to test only the primitive heads with \(f(\beta)=f(x)\), the real head \(x\), and the real singular tail. For \(\kappa\ne0\), the two other roots of \(f(\beta)=f(x)\) form one quadratic packet over \(\mathbb Q(\rho)\), outside boundedly many true integer heads, by the discriminant \(-3x^2-4\kappa\) and the fixed-divisor check in [low-degree trace, §4](support-b09-low-degree-trace.md). The numerator of their first trace coefficient, in units of \(x/3\), is \(+1\) for this four-branch packet and \(-1\) for the primitive \(x\) pair. For \(\kappa=0\), the three primitive head pairs \(\beta=x,\rho x,\rho^2x\) have coefficients \(-1,-1,+2\). The real head and real singular tail have \(+1,-1\). Subset enumeration leaves degrees \(2,3,5,6,8\). Degree 2 can only be the two real branches; trace would make them inverse, whereas the first has \(X-x=O(t^4)\) and inversion of the second has \(X-x=(T/6)t^2+\cdots\). Degrees 3 and 5 are excluded by the **algebraic component exclusions** of the preceding line/conic notes, not by a bound on their rational integer points. (In particular the earlier rational-gap point count does not by itself exclude an algebraic bisection.) Degrees 6 and 8 contain all six primitive heads, adding both real branches for degree 8.

For these final packets choose exact reference lines \(Y=Y_\rho(y)\) with \(f(Y_\rho)=f(y)-T\); each whole three-point intersection has trace \(O\). The two primitive \(X=x\) branches move relative to these references by \(L_0\rho^2t^2\) in \(X\), and the other four only by \(O(t^4)\). Their combined third Abel coefficient is \(2L_0/3\). The real pair is referenced to the exact inverse pair through \(X=x,Y=Y_1(y)\); its only third correction is \(-T/18\). Thus both packets fail except possibly the bounded locus \(L_0=T/12\), itself a quartic head equation. This rules out every nonempty rational component without the ramified place.

There can now be only one rational component. It is geometrically irreducible: inertia over \(\overline{\mathbb Q}((t))\) joins the two \(O\) branches on one geometric component, and constant-field Galois must preserve that component (the \(O\) packet is the unique one of its type). If any other geometric component existed, its orbit would give a second rational component without \(O\). The remaining possible vertical live fibres have bounded cardinality, by the [fixed-score relative nonconstancy](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md); here \(c\ne b\), their individual scores are live, and the exact lower score is nonzero in the actual chart.

## 3. Ten more finite poles, and the actual point bound

The \(y=\infty\) places already contribute \(19+3=22\) to the pole divisor of a generic affine hyperplane in \((y,X,Y)\): the 19 simple places each have a pole of \(y\), and the ramified place has \(y\)-pole order 2 and \(X,Y\)-pole order 3. Count additional poles over finite \(y\).

Write \(A_a(x,y)=j_a Q(x,y)-(x-y)Q_a\), \(B_a(x,y)=(x-u)Q(y,v)-(y-v)Q(x,u)\). Their common zero set is finite. Indeed \(B_a=0\) away from its boundary is equality of the two degree-two functions
\[
             z+2s+f'(s)/(z-s),\quad s=u,v.
\]
Their pairs of branch values have distinct means \(3u,3v\); hence the two quadratic extensions are distinct and their fibre product is irreducible. There is no boundary line factor, so \(B_a\) is geometrically integral of degree three and cannot divide \(A_a\). Remove the finitely many heads of those common zeros. Exclude also \(f(x)=f(u)\) and \(x=u\).

At a primitive infinity of the score cubic, set \(z=1/X\), \(Y/X\to\rho\) with \(\rho\ne1,\rho^3=1\). Then \(R=Q(x,y)/Q_b\) at \(z=0\). The condition at infinity is the **quartic**
\[
 F_x(y)=w_0 Q(x,y) B_a(x,y)
          -\lambda Q_b A_a(x,y)(f(x)-f(u))=0 .
 \tag{3}
\]
Its leading coefficient is \(w_0(x-u)\); the roots have \(B_aQ(x,y)\ne0\) by the preceding argument and the identity \(A_a=-(x-y)Q_a\) when \(Q(x,y)=0\). The coefficient of \(z\) in the normalized ratio comes from the order-two part of the switch, \((X+Y)(yX-xY)\), since each score numerator ratio has no linear correction. It is nonzero unless \(y=V+\rho(x-U)\). This line is not a component of (3): at \(x=u\) the second term of (3) vanishes, while \(B_a=-(y-v)f'(u)\ne0\) and the coefficient of \(\rho\) in \(Q(u,V+\rho(u-U))\) on the basis \(1,\rho\) is \((u-U)(U+2V)\ne0\). This removes only a bounded list of heads for each \(\rho\). Thus at each of the four roots of (3), counted with multiplicity, both primitive branches are given by ordinary implicit lifting in \(z\). The order of the zero of \(z(y)\) is exactly the root multiplicity, giving 8 finite pole degrees.

At the parallel infinity the ratio is \(1\), with first coefficient \(-(x+y-U-V)/2\) in \(z=1/X\) when \(y\ne x\), by the diagonal switch expansion. The condition there is the **quadratic**
\[
             w_0 B_a(x,y)-\lambda A_a(x,y)(f(x)-f(u))=0 .
 \tag{4}
\]
Its leading coefficient is \(w_0(x-u)(1-C)\ne0\). Remove heads with a root \(y=x\) or \(y=U+V-x\); neither sliding substitution is an identity since \(\phi(a,(x,x))\sim-3x^3/2\) and \(\phi(a,(x,U+V-x))\sim j_a x^2/2\) at \(x=\infty\). The nonzero transverse coefficient gives two more pole degrees, counting multiplicity. A primitive point and a parallel point over the same finite \(y\) are distinct places. The score surface is smooth in these infinity charts, even at exceptional finite score levels because its three infinity points are smooth. The calculation needs no generic finite-score avoidance for these poles.

For an affine curve embedded by \((y,X,Y)\), the degree equals the degree of the pullback of a generic hyperplane to its normalization, hence it is the sum of the maximum coordinate pole orders at all its places at infinity. We have proved the lower bound \(22+8+2=32\); there may be other poles. All degrees have fixed absolute upper bounds from (1). Binyamini–Cluckers–Novikov, [Theorem 2, (27)](https://arxiv.org/pdf/2302.04209), gives \(O(d^2 M^{1/d}(\log(2M))^K)\) integer points on an irreducible affine curve of degree \(d\) in dimension three, with the fixed ambient exponent \(K\). This yields (2) at all ordinary heads. For a discarded actual head, choose \(y\) and its true nonzero exact lower score; factoring \(f(X)-f(Y)=(X-Y)Q(X,Y)\) costs \(M^{o(1)}\) per \(y\). This pays the divisor-sized exceptional head list with no assumptions on the ambient distribution of roots.

**Prime average on the same frozen roster.** Given \(N\) actual transitions with the same \(T\), the same live pairs, a fixed \(E\)-dependent but prime-independent rational label of polynomial height and a bank \(\mathcal P\) of polynomial-scale primes, count live \(H(E,F)=\lambda_E\bmod p\) as distinct directed pairs for each \(p\). If the exact rational difference is nonzero, its numerator has \(O(1)\) primes in that bank. If it is zero, use (2) and allow every prime. The result is
\[
      \sum_{p\in\mathcal P}\#\{(E,F):H(E,F)\equiv\lambda_E\bmod p\}
      \ll M^{o(1)}(N^2+|\mathcal P|\,nM^{1/32}N).
\]
This is not a statement about a prime-adaptive label or about the original signed lower bound; at \(M\asymp n^2\) the surviving \(n^{1/16}\) factor is real in this upper bound.

The [companion regression](../experiments/support-b09-exact-curve-trace-packets.js) checks the packet subset bookkeeping and the two boundary expansions with exact finite-field arithmetic. It does not prove irreducibility by sampling.
