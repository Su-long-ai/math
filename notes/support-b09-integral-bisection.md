# The integral bisection branch is absent for one literal exact principal label

This is a continuation of the [rational lower-gap and finite-pole bisection cut](support-b09-one-word-rational-gap.md). It does not use the reverse principal label. There is no second phase, prime reassignment, or new assumption on the physical old weights.

Fix the actual source transition \(E=(a,b)\), \(a=(u,v)\), \(b=(U,V)\), a nonzero exact increment \(T=d(b)-d(a)\), and one nonzero exact rational label \(\lambda\). Fix the target first head \(x\) as in the preceding note. Write \(c=(x,y),e=(X,Y),k=X-Y\), \(j_a=u-v,j_b=U-V,Q_a=Q(u,v),Q_b=Q(U,V),w_0=\phi(a,b)\). The actual equations are
\[
 d(e)=d(c)+T,\qquad
 \frac{\phi(c,e)}{\phi(b,e)}=\lambda\frac{\phi(a,c)}{w_0}.              \tag{1}
\]
All scores and denominators remain live and all eight true roots are private on a one-sign score-injective tail. In particular \(x\ne u,U\). The nonzero asymptotic right-side value as \(y\) poles is
\[
                     C(x)=\frac{\lambda j_a}{w_0}Q(x,u).
\]

**Result.** For \(x\) outside a bounded list depending on \(E,T,\lambda,\kappa\), an irreducible rational-algebraic component of (1) of full function-field degree two over \(\mathbb Q(y)\), with \(k\) generating that degree and integral over \(\mathbb Q[y]\), has no rich true rational fibre. The only residual cases in the proof are an affine function over a quadratic constant field (at most one rational \(y\) with rational \(k\) per line), or a fixed positive definite norm bounding the actual integer \(y\) in terms of \(\kappa\) alone. With the rational receiver and the preceding nonconstant-leading paired-pole criterion, the outstanding full degree-two escape has a genuinely one-sided finite pole over a closed \(y_0\) whose field contains a primitive cube root of unity. No bound is asserted for arbitrary higher-degree principal curves or for independently lifted residues.

## 1. Degree-two infinity restrictions

The two conjugate \(k\)'s can have finite poles only if \(k\) is not integral; here both are regular at all finite places. At any pole of \(y\), write a pole order relative to that of \(y\). The right side of (1) tends to \(C(x)\ne0\).

- If \(k\) has pole order \(r>1\), both \(X,Y\) have order \(r\) with primitive cubic leading ratio, \(Q_e=d(e)/k\) has order \(3-r\), and the candidate determinant has order \(r+2\) from \(-kQ(x,y)\). The reference determinant has order at most \(\max(3-r,r)\); the switch/head ratios have nonzero limits. This would give a pole on the left.
- If \(0<r<1\), both \(X,Y\) are parallel and much larger than \(y\), of order \((3-r)/2\). The candidate switch is asymptotic to \(2yX^2\), and the reference switch to \(-k X^2\). The two determinants are asymptotic to \(-3yX^2\) and \(3j_b X^2\), respectively. Their phase ratio therefore has a pole proportional to \(k\), impossible.
- If \(k\to0\), both switches are on their ordinary parallel branch, the two leading phases agree, and the ratio tends to one. This is possible only on the bounded head locus \(C(x)=1\), which we exclude.
- A nonzero bounded \(k\) requires \(X\) of pole order \(3/2\). If one conjugate \(k\) is bounded and the other has order one, \(k/y\)'s two limiting roots are zero and a nonzero rational number (the leading trace). They are simple, so the full degree-two extension is unramified at \(y=\infty\); the required order \(3/2\) in the full field is impossible. If both are bounded, \(k\) is constant algebraic, and rational true values fall under the constant-gap or empty case.

Thus both conjugates of \(k\) have order one. Their two slopes \(\alpha\) belong to \(1,-1,-\omega,-\omega^2\): for \(X\sim A y,Y\sim B y\), \(A-B=\alpha,A^3-B^3=-1\); a vanishing \(A\) or \(B\) forces \(\alpha^3=-1\), and otherwise the determinant of the candidate would have order three unless \(\alpha^2=1\), giving a pole relative to the order-two reference phase. The trace and norm of \(k\) are rational polynomials of degrees at most one and two, respectively, so the slopes' unordered pair is rational.

The distinct rational pair \(1,-1\) is impossible: its infinity points are simple with rational residue fields, whereas the \(+1\) point requires \((A+B)^2=-5/3\). If both slopes are \(+1\), \(k-y\) cannot have a sublinear pole: such a correction of order \(s\in(0,1)\) gives candidate determinant order \(2+s\) with a live cubic switch, leaving an extra ratio pole. If both slopes are \(-1\), \(k+y\) cannot have a sublinear pole, either. To see it set \(k=-y+\beta\) with \(\beta\) of order \(s\in(0,1)\). On the finite-head type \(Y\sim y\), one has \(X\sim\beta\) and \(Y-y\) of order \(3s-2<s\); the candidate phase has order \(3s\) (switch asymptotic \(3\beta y^2\)), and the reference phase order \(2s\). On the opposite type \(X\sim-y,Y\sim-\beta\), the candidate switch is \(2\beta y^2(1+o(1))\), its phase order three, and the reference phase order \(3-s\). Again both ratios have a pole. Hence in each repeated rational-slope case \(k\mp y\) has no pole anywhere, is constant algebraic, and gives either a rational forecast (already paid) or no rational \(k,y\).

It remains to handle the conjugate slopes \(-\omega,-\omega^2\). They give unramified geometric infinity branches with residue field \(\mathbb Q(\omega)\) at the corresponding closed place. On the \(-\omega\) branch let \(k=-\omega y+\beta+k_{-1}/y+\cdots\), \(\beta\in\mathbb Q(\omega)\). The two possible classifications, invariant under conjugation, are \(Y\sim\omega y,X\to\beta\), or \(X\sim-\omega y,Y\to-\beta\). In fact the ostensibly smaller coordinate cannot have sublinear pole order \(s>0\): since \(k+\omega y\) is bounded, that sublinear correction would occur in the other coordinate as well and change its cube at order \(2+s>3s\), inconsistent with the exact score. By integrality and trace/norm degrees the minimum polynomial can be written
\[
     (k+\omega y-\beta)(k+\omega^2y-\bar\beta)=C_* \in\mathbb Q.       \tag{2}
\]
The conjugate intercept is \(\bar\beta\). This follows by comparing both polynomial trace terms and the quadratic and linear terms of its norm. In particular \(C_*=(\omega^2-\omega)k_{-1}\). If \(k_{-1}=0\), the two factors are affine over a constant field; there is at most one rational \(y\) on either at which \(k\) is rational. If \(\beta\) is rational, expansion of (2) also gives \(k_{-2}=0\).

## 2. The primitive finite-head type

Suppose \(Y=\omega y+O(y^{-1})\), \(X=\beta+O(y^{-1})\). The candidate determinant starts with \((\omega-\omega^2)y^3\). If \(f(\beta)\ne f(x)\), its switch has order one from \(-(Y-y)Q(X,x)\) and its phase has order two. The reference phase is bounded if \(\beta\ne U\), because its denominator then has order two, contradiction. The case \(\beta=U\) is a real additional gate:
- if \(f'(U)=0\) the reference phase tends to zero (the head difference vanishes to higher order than \(X-U\), and the leading switch is \((X-U)Y^2\));
- otherwise \(X=U+\delta_1/y+\delta_2/y^2+\cdots\); to reach pole order two the reference switch must cancel its \(y\) and constant coefficients. They are
\[
       \omega^2\delta_1-\omega f'(U),\qquad
       \omega^2\delta_2+\omega(V-3U)\delta_1+Vf'(U).
\]
The first forces \(\delta_1=f'(U)/\omega\). Since \(\beta=U\) is rational, \(k_{-2}=0\) in (2), so \(\delta_2\) is the \(y^{-2}\) coefficient of \(Y\), namely \((f(U)-f(x)-T)/(3\omega^2)\) by the actual score. Thus cancellation of the constant coefficient forces
\[
                    f(x)=f(U)-T+3f'(U)(2V-3U),
\]
another bounded head menu. If the first coefficient did not cancel, or \(\delta_1=0\), the reference pole order would be smaller than two. Identically zero phase factors are outside the live chart.

Now let \(f(\beta)=f(x)\); the reference limit is nonzero, since \(f(x)\ne f(U)\). If \(\beta=x\), exclude the finitely many \(f'(x)=0\). The candidate switch has order one, and a finite nonzero limit requires \(X-x\) of vanishing order exactly two. Consequently \(k_{-1}=-\tau\), where the coefficient of \(1/y\) in \(Y\) is \(\tau=\kappa(1-\omega)/(3\omega^2)\). Then (2) becomes
\[
                 (k-x+\omega y)(k-x+\omega^2 y)=-\kappa,
\]
so \((k-x-y/2)^2+3y^2/4=-\kappa\) and there are only bounded actual \(y\)'s (even if the curve had not already contradicted another phase constraint).

If \(\beta\ne x\), \(Q(x,\beta)=0\). For fixed \(\kappa\ne0\) this imposes a bounded \(x\) list: a rational \(\beta\) requires \(-3x^2-4\kappa\ge0\); a nonrational \(\beta\in\mathbb Q(\omega)\) requires \(-3x^2-4\kappa=-3m^2\) with \(m\in\mathbb Q\), necessarily an integer since the denominator square would divide three. Then \(3(m-x)(m+x)=4\kappa\). For \(\kappa=0\), \(f'(\beta)\ne0\) on the nonzero tail. If \(X-\beta\) has vanishing order \(s\), the head factor has order \(s\); the two switch terms have orders of magnitude \(y^{-1}\) and \(y^{1-s}\). The first has exact order \(y^{-1}\) because \(T\ne0\). For \(s\le2\) the phase has a pole (a leading cancellation could only increase it); \(s=3\) also leaves a pole, while \(s>4\) makes the phase tend to zero. Thus the required finite nonzero limit forces \(s=4\). In particular the \(y^{-1}\) coefficient in \(X\) is zero. So is that of \(Y\) as \(\kappa=0\); now \(k_{-1}=0\) in (2) is exactly the affine constant-field case above.

## 3. The primitive finite-tail type

Suppose \(X=-\omega y+O(y^{-1}),Y=-\beta+\gamma/y+O(y^{-2})\). The candidate phase starts with \(y^3\), and its normalized next coefficient is \(\omega(x+\beta)\). In detail the determinant and switch top coefficients at degrees three and two are
\[
 (\omega-\omega^2,-x+\beta\omega^2),\qquad
 (\omega^2-\omega,-\beta+x\omega^2).
\]
The candidate head-score factor has no relative \(1/y\) term. If \(\beta=-V\), the reference switch loses its order-two coefficient and its phase has pole order at least four, contradiction. Otherwise the reference phase has leading \(-j_b y^3/(\beta+V)\) and normalized next coefficient \(\omega^{-1}C_b+\gamma/(\beta+V)\), where
\[
 C_b=\beta+Q_b/j_b+U+Q(-\beta,V)/(\beta+V).
\]
The \(\gamma\) term is essential: it comes from the \(Y\) correction in the order-two reference switch. The leading comparison in (1) requires \(\beta+V=-j_b C(x)\), so \(\beta\) is rational. Write \(X=-\omega y-\tau/y+O(y^{-2})\), \(\tau=\kappa(1-\omega)/(3\omega^2)\) from the score, so \(k_{-1}=-\tau-\gamma\). Equation (2) then gives \((\omega^2-\omega)\gamma\in\mathbb Q\); put \(\gamma=D(\omega^2-\omega)\), with \(D\in\mathbb Q\). The fixed reference on the right of (1) has normalized coefficient \(C_a=x-v+Q_a/j_a+Q(x,u)/(x-u)\). Comparing the rational and \(\omega\) coefficients in
\[
 \omega(x+\beta)-\omega^{-1} C_b-\gamma/(\beta+V)
     = C_b+D/(\beta+V)+\omega[x+\beta+C_b+2D/(\beta+V)]
\]
requires \(x+\beta-C_b+2C_a=0\). After substituting \(\beta=-V-j_b C(x)\) this is not an identity in \(x\): its leading growth is \(-\beta\asymp x^2\). Its numerator therefore has only boundedly many exceptional actual heads. Denominator zeros were handled above. This exhausts integral full bisections.

The [Laurent regression over quadratic integers](../experiments/support-b09-integral-bisection.js) checks both primitive normalized jets, the tuned finite-head switch cancellation, and the constant norm sign in (2) by exact coefficient arithmetic. The nonintegral one-sided finite pole and higher-degree branches remain open; neither this theorem nor the preceding rational charts are forced by the original positive scalar source.
