# Exact degree 16/22 of the projected ordinary-moment quadric

**Unrestricted scalar cubic eighth moment OPEN.** The [ordinary-moment quadric](https://github.com/Su-long-ai/math/blob/de19e5767a2f0bddcc8df970a9003bf69ebc2573/notes/support-bilateral-mixed-quartic-recut.md) supplied by two low mixed-degree physical recuts cannot also have a low-degree equation in the actual \((G,s,q)\) coordinates. This sharpens the boundary test in the [true moment-plane receiver](https://github.com/Su-long-ai/math/blob/2a829c84/checkpoints/original-native-late-moment-plane-curves.md). Its hypotheses are on the same whole supplied physical carrier, not modular traces on incompatible populations.

Use four actual unsigned slots \((a,b;c,d)\), \(f(x)=x^3+\kappa x\), and
\[
 t=f(a)+f(b)-f(c)-f(d)\ne0,\quad
 s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2,\quad G=f(a)-f(c).
\]
Let \(S\) be the geometrically integral full raw complete intersection of this cubic with
\[
 Q=\lambda q+\mu s^2+A a+B b-C c-D d+\beta=0,\qquad
                     (\lambda,\mu)\ne(0,0).
\]
Exclude the already [priced repeated cross slopes](https://github.com/Su-long-ai/math/blob/86075c484f7e60e56b85b6e48e3631f14aa3c517/notes/support-repeated-ordinary-quadric-price.md), so \(A-C,A-D,B-C,B-D\ne0\). Retain the finite exceptional genuine levels of the earlier notes if needed for smoothness of the ambient cubic.

**Result.** The prime image equation \(\mathcal P(G,s,q)\) is primitive and irreducible, monic up to the factor \(s^4\) in \(G\), with genuine degree four in \(G\). Its ordinary total degree is exactly 22 if \(\mu\ne0\), and 16 if \(\mu=0\) (so \(\lambda\ne0\)). Thus no nonzero supplied polynomial of smaller corresponding total degree can vanish on this whole \(S\). There is no assertion that the actual excess supplies such an independent polynomial or that the surviving quadric is already paid without one.

## 1. Four sheets and four distinct values of the genuine \(G\)

Write \(p=a-b,\ m=c-d,\ H=(a+b+c+d)/2,\ F=H-q/s\). Direct expansion gives, as identities in the genuine function field,
\[
 p^2=(F-s/2)^2+\mathcal K,\quad
 m^2=(F+s/2)^2+\mathcal K,\qquad
 \mathcal K=-s^2/3-(q/s)^2+4(t-\kappa s)/(3s).
\]
For example \(p^2-m^2=2(q-sH)=-2sF\), while
\(4(t-\kappa s)=-3s H^2+6qH+s^3/4+3s(p^2+m^2)/2\).
Put \(\Delta=A+B-C-D,\ u=A-B,\ v=C-D,\ \Sigma=A+B+C+D\). The exact extra equation is
\[
       \Delta H+up-vm+2(\lambda q+\mu s^2+\beta)+\Sigma s/2=0.       \tag{1}
\]
At fixed \(s,q\), with \(s\ne0\), the product of the four sign conjugates of (1) is a polynomial of degree four in \(F\); its leading coefficient
\(\prod_{\xi,\zeta=\pm1}(\Delta+u\xi-v\zeta)\) is nonzero, each factor being twice a specified cross-slope difference up to its ordering. Thus over \(R=\mathbb Q[s,s^{-1},q]\), \(F,p,m,G\) satisfy monic integral equations. Also the generic total length of the \((s,q)\) fibre is at most four, counted before reading \(G\). One way to see this last assertion even if some \(F\) coordinates coincide is to use the complete intersection in \(\mathbf P^3\) of the two displayed quadrics with the homogeneous plane (1). The affine fibre is zero-dimensional by integrality; there are no points at infinity, because its quadratic equations would imply \(p=\pm F,\ m=\pm F\) in the plane (1), contradicted by the four leading coefficients. Its scheme length is four by Bézout.

Consider the exact critical plane quartic
\[
     Q_t(s,q)=3q^2+s^4+4\kappa s^2-4ts
          =12(a-c)(a-d)(b-c)(b-d).
\]
At a generic point of this quartic use \(x=(q/s+s)/2,\ y=(q/s-s)/2\), so \(f(x)-f(y)=t\). Let \(K=\lambda q+\mu s^2+\beta\). There are four true degenerations on \(S\), with exactly one of \(a=c,a=d,b=c,b=d\), obtained by putting the two uncancelled roots at \((x,y)\) and using \(Q\) to solve the common root. The slope of that linear equation is the corresponding nonzero cross difference. These branches are étale over the base at its generic seam: the cancelled divisor is smooth in the ambient threefold there, and \(Q\) cuts the free common-root direction transversely. On the cancelled divisor the displayed \(x,y\) and the solved common root identify the base seam locally. Transversally \(Q_t=12\) times the single cancelled difference and a unit, so the differential is nonzero in the remaining direction. In particular all four branches persist on opening the seam; this is not a formal multiplicity from setting a denominator to zero.

Their respective \(G\) values are \(0,t,f(z_3)-f(y),f(x)-f(z_4)\), where
\[
 z_3=-\frac{K+B x-C y}{A-D},\qquad
 z_4=-\frac{K+A x-D y}{B-C}.
\]
At the two nonreal Fermat infinities of \(f(x)-f(y)=t\), \(x,y\) have simple poles. The leading homogeneous \((x-y)[\lambda(x+y)+\mu(x-y)]\) is nonzero there because the ratio is a nonreal cube root of unity and the coefficients are real rational. Thus \(K,z_3,z_4\) have double poles, and the latter two \(G\) values have pole order six, distinct from \(0,t\). Their difference \(f(z_3)+f(z_4)-f(x)-f(y)\) has order-six pole unless \(A+B=C+D\). In that balanced case \(z_3+z_4=[(A-B)x+(C-D)y]/(A-D)\) has a simple pole (the two numerator coefficients cannot both vanish with the cross-slope condition). Then \(f(z_3)+f(z_4)\) has pole order five, because it is the cubic of that sum plus its linear term minus \(3(z_3+z_4)z_3 z_4\). Again the two values are different. Thus \(G\) separates all four sheets generically and its true degree is four.

## 2. The actual leading coefficient is exactly \(s^4\)

The monic minimal equation in \(G\) has coefficients in \(R\), which is integrally closed, by the monic integrality in §1. Its finite poles can thus occur only on \(s=0\). We compute them in the Puiseux field at \(s=0\), with \(q\) an independent generic nonzero constant. We show that the sum of the strictly positive pole orders of the four \(G\) branches is **exactly four**.

Let \(J_\sigma=u-\sigma v\) for \(\sigma=\pm1\); the nonzero cross-slope condition gives \(\Delta\pm J_\sigma\ne0\). When \(\Delta\ne0\) and \(J_\sigma\ne0\), put \(X=sH,\ P=sp,\ R_0=sm\). At \(s=0\) the scaled equations read
\[
 P^2=R_0^2=X(X-2q),\qquad \Delta X+uP-vR_0=0 .
\]
On the \(R_0=\sigma P\) branch there is one simple nonzero solution \(X=-2q J_\sigma^2/(\Delta^2-J_\sigma^2)\), \(P=-\Delta X/J_\sigma\ne0\). Simplicity follows from the two distinct roots of the resulting quadratic in \(X\) and the nonzero \(P,R_0\). It gives a formal branch. For \(\sigma=-1\), \(a,c\) have different leading real-rational multiples of \(q/s\), with leading cube difference nonzero (an equality of their cubes would be an equality of rational leading coefficients), so \(G\) has pole order 3. For \(\sigma=+1\), their leading terms agree and are nonzero; 
\[
       a-c\sim (s/2)\bigl(1-(X-q)/P\bigr).
\]
The coefficient is nonzero since \(P^2=X(X-2q)\), \(q\ne0\); also \(X+P\ne0\) by the same relation. Therefore \(G\) has pole order 1. In each case these follow directly from \(p^2-m^2=2(q-sH)\).

When \(\Delta\ne0\) but \(J_\sigma=0\), use \(\tau=s^{1/2}\) and the two formal solutions
\[
 H\longrightarrow H_*=-2(\lambda q+\beta)/\Delta,\qquad
 \tau p\longrightarrow P_*,\quad
 \tau m\longrightarrow \sigma P_*,
 \quad P_*^2=4t/3-2qH_* .
\]
The right side is nonzero for generic \(q\), since \(t\ne0\). To justify the simple lift, first solve the square-root relation for \(\tau m\) with prescribed sign, or use \(p-\sigma m=2(q-sH)/(p+\sigma m)=O(\tau)\) to simplify (1). The limiting equation for \(H\) has coefficient \(\Delta\ne0\), and the square for \(\tau p\) has simple nonzero roots. With \(\sigma=-1\), opposite high endpoints give pole order \(3/2\) on both branches; with \(\sigma=+1\), the endpoints have common nonzero leading term and \(a-c\sim q/(2p)\), giving pole \(1/2\) on both. The sum of these poles is the same as in the \(J_\sigma\ne0\) case.

To see that no additional poles have been missed in the \(\Delta\ne0\) cases, the bounded remaining branches come from \(H=2t/(3q)+O(s)\), with \(p,m\) finite on \(p^2-m^2=2q\) and on the line \(up-vm=-2(\lambda q+\beta)-2t\Delta/(3q)\). If neither \(J_\sigma\) is zero, there are generically two simple points (their discriminant identity cannot equate a rational square to a nonzero constant times \(q\)). With exactly one zero \(J_\sigma\) there is one simple point since the resulting parallel-line intercept is nonzero generically; with two zeros there are none. The bounded branches lift by substituting \(H=2t/(3q)+s H_1\); the equation for either square solves linearly for \(H_1\) with nonzero coefficient, and the other is exactly the hyperbola. In each case this accounts for all four branches and adds no poles.

When \(\Delta=0\), both \(J_\sigma\ne0\). There are again two finite simple points as above. The other two use \(H=2q/s-2t/(3q)+s H_1\); the same simple conic/line calculation now has \(p^2-m^2=-2q,\ up-vm=-2(\lambda q+\beta)\). The discriminant is generically nonzero by the same square/non-square argument. Here \(a,c\sim q/s\), and \(a-c\to(p-m)/2\ne0\). Both \(G\)'s have pole order 2, completing the total four.

Consequently every elementary symmetric coefficient of the monic minimal polynomial has pole order at most 4 at \(s=0\). The coefficient selecting exactly as many factors as there are pole branches has pole order exactly 4: the product of all the pole branches is the unique product of that many roots with smallest valuation. This handles finite \(G\) branches that themselves happen to approach zero. Multiplying the monic equation by \(s^4\) gives a polynomial with primitive coefficients in \(\mathbb Q[s,q]\) (only \(s\) could divide its leading coefficient, and does not divide every coefficient). Hence its leading \(G^4\) coefficient is \(s^4\) up to a nonzero rational scalar.

## 3. Total degree by one generic affine line at infinity

Take \(q=\eta s+\theta\) with independent generic constants. This generic line detects ordinary total degree of any nonzero coefficient in \(s,q\).

If \(\mu\ne0\), use \(F/s^2,p/s^2,m/s^2\) at infinity. The limiting square relations give \(p\sim\xi F,\ m\sim\zeta F\); (1) gives \(F\sim c_{\xi\zeta}s^2\) with \(c_{\xi\zeta}\ne0\) by the same four cross coefficients. All four limiting solutions are simple and give the actual local branches. On the two mixed-sign branches exactly one of \(a,c\) has order \(s^2\), so \(G\) has pole order 6. On the \((-,-)\) branch \(a\sim s/2,\ c\sim-s/2\), giving \(G\sim s^3/4\). On the \((+,+)\) branch the expansions \(p=F-s/2+\mathcal K/[2(F-s/2)]+O(s^{-2})\) and \(m=F+s/2+\mathcal K/[2(F+s/2)]+O(s^{-2})\) give \(a-c\sim-s^3/(12F^2)\), since \(\mathcal K\sim-s^2/3\). Since \(a,c\sim F\), this gives \(G\sim-s^3/4\). The four positive pole orders at \(s=\infty\) therefore sum to 18.

If \(\mu=0\), then \(\lambda\ne0\). Rescale \(F,p,m\) by \(s\) rather than \(s^2\). At infinity the limiting equations on \((F_0,p_0,m_0)\) are the smooth normalization of the biquadratic curve
\[
             p_0^2=F_0^2-F_0-1/12,\qquad
             m_0^2=F_0^2+F_0-1/12 .
\]
The two quadratic polynomials have disjoint simple roots, so the curve is integral with four ordinary simple poles of \(F_0\), corresponding to the four sign combinations. By the nonzero cross coefficients the function \(\Delta F_0+up_0-vm_0+\Sigma/2\) has a simple pole at each, hence has degree four. The level \(-2\lambda\eta\) is generic, and supplies four simple finite points. The leading cubic
\[
 \left((F_0+1/2+p_0)/2\right)^3-\left((F_0-1/2+m_0)/2\right)^3
\]
is not the zero function (it has a pole at a mixed-sign infinity). Its finitely many zeros cannot hit a generic level. Thus four simple formal lifts each contribute pole order 3 to \(G\), of sum 12.

In either case the constant coefficient of the primitive equation is \(s^4\) times the product of all four \(G\)'s, up to a sign. It has total degree exactly \(4+18\) or \(4+12\). Each coefficient of \(G^i,\ i>0\), omits at least \(i\) pole factors, each of order at least 3 on this generic line. Including its ordinary degree \(i\) cannot result in a higher total degree. This proves the exact 22/16 statement.

## 4. Physical checks and precise use

The [exact regression](https://github.com/Su-long-ai/math/blob/15c4973cd5e4213cd3b12031b5bc28432e4a9c5e/experiments/check_support_raw_ordinary_quadric_projection.py) checks genuine \(\kappa=1,(a,b;c,d)=(9,2;7,6)\) at \(t=176\), and \((10,2;7,6)\) at \(t=448\) as respectively the two quadrics \(s^2+(a-b)-11(c-d)\) and \(q-16+(a-b)-11(c-d)\). Exact elimination from both raw equations has one primitive nonzero \(G\) factor, degree four in \(G\), total degrees 22 and 16, and each has leading coefficient proportional to \(s^4\). The actual physical roots pass these equations. Degenerate sign and valuation cases in the proof are dealt with analytically, not by presuming all examples are balanced.

In consequence, if a mixed-degree-four carrier is independently forced into a true defining relation of degree at most 15 in \((G,s,q)\), its ordinary-moment quadric branch is either already \(Ln\)-paid or incompatible. Degrees 16–21 still exclude the first-moment-square coefficient \(\mu\ne0\). This addresses the genuine three-coordinate image obstruction, not just the statement that \(P(t,s,q)\) contains the critical quartic. It does not remove the hyperplane, general high mixed degree, arbitrary diffuse graph, or original prime-name/signed gap. In particular no extra independent relation follows solely from evaluating a projected defining equation that was itself derived from (1).
