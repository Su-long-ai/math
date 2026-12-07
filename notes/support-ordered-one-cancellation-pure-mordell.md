# An ordered four-root receiver with one cancellation side on the pure-cube chart

**Unrestricted cubic eighth moment OPEN.** An exact bounded-degree equation in the four **ordered raw variables** can suffice even when its two cancellation restrictions differ. If only one cancellation yields a fixed-head divisor, there is a further pure-cube Mordell receiver controlled by the actual squarefree part of one explicit coefficient. No bound for an arbitrary moving quadratic class group is assumed.

Write the true private lag row as \((x,y;u,v)\), \(t=f(x)-f(y)-f(u)+f(v)\ne0\), and use true palettes of height \(O(M)\) and size \(O(n)\). Allow a bounded-degree integer polynomial \(\Omega(x,y,u,v)\) of polynomial height depending on the fixed true \(t\). On the cancellation sides suppose, respectively,
\[
 \begin{split}
 \Omega(x,R,Z,R)&=B_1(x,Z)+(f(x)-f(Z)-t)\,Q_1(x,Z,R),\\
 \Omega(x,Z,R,R)&=B_2(x,Z)+(f(x)-f(Z)-t)\,Q_2(x,Z,R)
 \end{split}                                                     \tag{1}
\]
after clearing fixed denominators. Thus independence of the repeated root \(R\) is required only **on the binary lag curve**, not as an identity on its ambient plane. The two \(B_i\)'s need not agree.

If both \(B_i\)'s are nonzero on that binary curve, the true exact \(\Omega=0\) rows cost \(Ln\) at fixed \(t\), \(L=M^{o(1)}\). Indeed read one actual \(x\), let \(\ell=v-y,\ k=v-u,\ z=v-\ell-k\). Modulo \(\ell\) the actual \(z\) equals \(u\), and modulo \(k\) equals \(y\). The exact true \(t\)-identity gives \(f(x)-f(z)\equiv t\) modulo both factors. Equation (1) therefore gives \(\ell\mid B_1(x,z)\) and \(k\mid B_2(x,z)\) separately, including signs and all valuations. The two resultants in \(Z\) against \(f(x)-f(Z)-t\) are nonzero polynomials in \(x\), by the same absolute irreducibility argument as the [many-moment binary receiver](support-ordinary-many-moment-binary-boundary.md). At regular \(x\), both actual gaps are divisor choices; at known \(\ell,k,x\), the true lag equation is cubic in \(v\) with nonzero leading coefficient. Exceptional \(O(1)\) true heads cost \(Ln\) by the same fixed-head binary estimate.

## 1. One cancellation side and a pure Mordell fibre

If only the first restriction in (1) is available, the same argument still yields \(L\) choices for \(\ell=v-y\) at each regular \(x\), not \(k=v-u\). For the pure cube \(f(s)=s^3\), put \(B_0=4x^3-4t+\ell^3\). The exact real remaining equation is
\[
        4u^3=B_0+3\ell(2v-\ell)^2 .
\]
Consequently \(X=12\ell u,\ Y=36\ell^2(2v-\ell)\) solve
\[
                   Y^2=X^3+B,\qquad B=-432\ell^3B_0.             \tag{2}
\]
The real inverse is injective once \(\ell\ne0\) is read. This is isotrivial only on the pure-shape lane; for a nonzero depressed linear coefficient there is an additional term in \(X\), and crossing to that generic elliptic family is not justified.

The locus \(B=0\) costs \(Ln\) in the whole fixed-\(t\) roster: \(4x^3+\ell^3=4t\) is a fixed irreducible binary cubic of nonzero value, and gives \(L\) pairs \(x,\ell\) by the Thue estimate below. Choose the genuine \(v\) in \(O(n)\) ways and the true \(u\) by its cubic. This includes singular Mordell models without assuming their number of integral points is small per model.

For \(B\ne0\), let \(d\) be its signed squarefree part, so \(B=d b^2\), \(b\ne0\). The number of integer triples of genuine height \(M^{O(1)}\) in (2) is bounded by
\[
                         L\cdot \max(1,|\mathrm{Cl}(\mathbb Q(\sqrt d))[3]|) . \tag{3}
\]
For \(d=1\) interpret the class factor as one. In particular finitely many fixed squareclasses, or the regime \(|d|=M^{o(1)}\), give \(L\) true completions. More quantitatively the elementary class number bound gives \(L\sqrt{|d|}\); an actual cutoff \(|d|\le D\) costs at most \(L n\sqrt D\) per fixed \(t\) and \(L n^5\sqrt D\) after a complete opposite quartet. A bound for the generic polynomial-height \(d\) without the class factor has not been proved.

## 2. Fixed-field factor proof, allowing the actual signed class to vary in (3)

For \(d\ne1\), let \(K=\mathbb Q(\sqrt d)\) and \(\alpha=Y+b\sqrt d\in\mathcal O_K\). Then \(\alpha\bar\alpha=X^3\). A prime ideal outside \(2bd\) which divides \(\alpha\) does not divide \(\bar\alpha\), so has exponent divisible by three. At the primes of \(2bd\) choose the residues of ideal valuations modulo three, giving only \(3^{O(\omega(2bd))}=L\) possible integral ideals \(\mathfrak a\). Write \((\alpha)=\mathfrak a\mathfrak b^3\). The possible ideal classes of \(\mathfrak b\) form one coset of \(\mathrm{Cl}(K)[3]\) if nonempty.

For each such class fix an integral representative \(\mathfrak c\) with norm \(O(\sqrt{|\mathrm{disc}(K)|})\), supplied by the ordinary Minkowski bound. Then \(\mathfrak b=(\gamma)\mathfrak c\) and \(\gamma\in\mathfrak c^{-1}\); its denominator divides the chosen integral norm of \(\mathfrak c\), of polynomial height. The ideal \(\mathfrak a\mathfrak c^3\) is principal; pick a generator \(\zeta\), and absorb cubes of units into \(\gamma\). There are only a bounded number of remaining unit classes (quadratic field unit rank at most one and uniformly bounded roots of unity). Thus for each form we may take \(\alpha=\zeta\gamma^3\). There is **no need** to bound the size of \(\zeta\) or of the real quadratic fundamental unit. Taking the coefficient of \(\sqrt d\) yields a nonzero-value binary cubic in integral coordinates of a multiple of \(\gamma\), with right side \(O(b\|\mathfrak c\|^3)\) up to a bounded lattice-basis denominator. Its roots are distinct: over the algebraic closure it is the difference of two nonzero cubes of independent linear forms. For an irreducible form use the uniform primitive bound of [Bombieri–Schmidt, Invent. Math. 88 (1987)](https://doi.org/10.1007/BF01405092), with [their correction](https://doi.org/10.1007/BF01389050), \(O(3^{1+\omega(m)})\) for nonzero right side \(m\). Actual common coordinate gcds are paid by the divisors of \(m\). For a reducible nondegenerate cubic, take a primitive rational linear factor: its integral value is a divisor of \(m\), and the remaining quadratic is nonconstant on the resulting affine line (otherwise that linear factor would be repeated). This is again \(L\). The uniform bound is independent of the coefficients of these forms. Given \(\gamma\), the original \(\alpha\) fixes \(Y\), then \(X^3=Y^2-db^2\) fixes \(X\). This proves (3).

For \(d=1\) use \((Y+b)(Y-b)=X^3\); the case \(X=0\) is finite, otherwise the gcd divides \(2b\). Remove cube-free signed factors supported on \(2b\), with \(L\) choices, and solve the resulting nondegenerate binary cubic difference with fixed nonzero right side \(2b\); the same Thue/divisor estimate applies. The classical class number upper \(O(\sqrt{|d|}\log(2|d|))\) suffices for the stated small-squareclass corollary, independently of the sharpest known 3-torsion estimates.

This result accepts a true one-sided collapse and a supplied small or fixed squareclass condition. It does not supply that condition on all genuine scalar excess or turn a congruence squareclass into an exact one.

Exact arithmetic probe (pure cubic, distinct raw roots from `[-7,8]` with nonzero lag): 43464 literal Mordell affine transforms and single-cancellation divisibilities checked, including 286 singular coefficients and 43178 nonsingular curves with nonprimitive point coordinates. The Thue/class-group cap is proved above, not inferred from this probe.
