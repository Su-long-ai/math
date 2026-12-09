# One fixed physical lag and source can have polynomially many late odd pole packets

This is a countermodel to an **early vocabulary shortcut** for the off-lag denominator receiver, not a counterexample to the scalar eighth moment. Unlike the separate even-pole model in [74baf2b1](https://github.com/Su-long-ai/math/blob/74baf2b1934e14d2523985b6abc922ff7e74e63c/notes/support-original-primitive-critical-even-pole-family.md), the packets here have exact valuation \(-1\), are mutually disjoint as the target varies, and share the same real source, attached prime and exact nonzero lag. This model only imposes the native **signed raw** residue gate: it has one necessary signed-score alias and is not a model of the clean signed-score, pairwise-gcd, all-target-slots-private, or super-\(n^5\) stock. Each edge has eight distinct actual roots. Target vertices share one physical root.

## 1. Exact construction and old native gates

Use the elementary polynomial identity
\[
 U(z)=9z^4,\quad V(z)=3z-9z^4,\quad W(z)=1-9z^3,\qquad U(z)^3+V(z)^3+W(z)^3=1.
\]
This is verified by expansion; the identity is used, not any density theorem about rational points. Fix \(0<\beta<1/10\), \(0<\epsilon<\beta/8\), \(\rho=1/2-\epsilon\) and \(\lambda=3/2-4\epsilon\). Choose large primes \(p\equiv1\pmod3\), \(n=\lfloor p^{1/(1+\beta)}\rfloor\), and \(p<w<2p\) with \(w^3\equiv-1\pmod p\) and \(w\not\equiv\pm1\pmod p\). Such primes and roots exist (even the infinitude here follows from the elementary cyclotomic argument with \(X^2+X+1\)). Set \(S=\lfloor n^\rho\rfloor\) and take
\(A\asymp n^{(\lambda-1-\beta)/4}\). The real upper and moving lower quartets are
\[
 X=(a,b,y,v)=(wU(A),-wW(A),-wV(A),1),\qquad
 Y_z=(a_z,b_z,y_z,v_z)=(U(z),-V(z),-W(z),w),
 \quad 1\le z\le S .
\]
The exact score \(f(a)-f(b)-f(y)+f(v)\), \(f(u)=u^3\), is \(t=w^3+1\) on both quartets. In particular it is nonzero and \(p\mid t\) is the actual native ordinary mark. All eight roots are positive. The two constants are distinct and distinct up to sign modulo \(p\).

Write
\[
 \ell=a-b,\quad e=y-v,\quad r=a_z-b_z=3z,\quad s=y_z-v_z=9z^3-1-w,
 \quad D_1=\ell-r,\quad D_2=e-s.
\]
In the literal notation of [b10cad4b](https://github.com/Su-long-ai/math/blob/b10cad4b64039485a6822f3d5d98f70dcc10e200/notes/support-original-offlag-pole-gap-crt.md) put \(G=f(a)-f(b)-f(a_z)+f(b_z)\). Thus
\[
 H'=G\,(\ell e-rs)/(D_1D_2).
\]
For the canonical old \(I\) put \(j=a-y,\ k=b-v,\ R=a_z-y_z,\ S_0=b_z-v_z\) and \(C=f(a)-f(y)-f(a_z)+f(y_z)\). Then \(I=C(j-R)\,kS_0(k-S_0)(jk-RS_0)\).

All source signed raw collision, zero-residue, and zero-source-gap constraints exclude only \(O(1)\) choices of \(A\bmod p\): they are bounded-degree nonzero polynomials (the two same-degree leading terms differ by \(3A\) when they cancel). The indicated range of \(A\) has size tending to infinity and length \(<p\). Likewise every pair of signed target slots, except two appearances of the same constant \(w\) across different rows, gives a nonzero polynomial in \(z\) when tested inside one edge against each other or against fixed \(X,w\). The target's three nonconstant slots have degrees 4, 4, 3 and the first two differ by \(3z\). The old open \(D_1D_2G(\ell e-rs)CI\not\equiv0\pmod p\) deletes \(O(1)\) values: \(D_1,D_2,\ell e-rs,G,C\) have degrees \(1,3,4,9,12\) with nonzero leading coefficients at large \(p\), and the displayed \(I\) factors are also nonzero polynomials (including fixed \(k\)). All denominators are therefore genuine. The exact signed scores of \(w\) and \(1\), both in positive-sign slots, are opposite modulo \(p\); do not impose a signed-score analogue of this raw gate.

## 2. True own odd poles, late at the complete source

We have \(\ell\asymp n^\lambda\), \(e\asymp\ell\), and \(D_1=\ell-3z\asymp n^\lambda>0\) throughout the star. Let \(z_0=\ell/3\), a rational number. Introduce a fixed integer vocabulary by the nonzero product of \(6\ell e t\) and the cleared numerators of \(D_2(z_0),G(z_0),I(z_0)\). Its height is polynomial in \(M\) (a fixed exponent). These numbers are nonzero: at \(z_0\asymp\ell\to\infty\) the terms \(s\), \(U^3+V^3=1-W^3\), \(U^3+W^3\), and \(R,S_0\) dominate the corresponding constants of sizes \(O(\ell),O(\ell^3),O(\ell^3)\), and \(O(\ell)\) respectively. This checks each factor separately, not just its norm.

For any prime \(q>S\) dividing \(D_1(z)\), \(z\equiv z_0\pmod q\). Outside the vocabulary one has \(q\nmid D_2(z)\ell eG(z)I(z)t\). Since \(\ell e-rs\equiv\ell D_2\bmod q\) at \(r=\ell\), \(q\) is a sole actual reduced pole of \(H'\) and \(H'I\), with exactly \(v_q(H')=v_q(H'I)=-v_q(D_1)\). For distinct \(z,z'\), the sets of such \(q>S\) are disjoint: any common prime would divide \(3(z-z')\). Consequently the entire fixed vocabulary affects only \(O(1)\) \(z\)'s. This is unchanged if one appends **any** other polynomial-height nonzero integer vocabulary supplied by the fixed \(X,p,t\) before seeing \(Y_z\). The implied \(O(1)\) depends on its fixed height exponent, not on its prime factorization.

The large part is big on a positive proportion. For each prime power \(q^h\), \(q\ne3\), one has at most \(S/q^h+1\) values of \(z\) with \(q^h\mid D_1\); \(q=3\) can be pulled out of the progression and contributes \(O(S+\log n)\) to the summed logarithm. For \(q\le S\), the total error from \(+1\) is \(O(\pi(S)\log n)=O(S)\). The elementary prime estimate \(\sum_{q\le S}\log q/(q-1)=\log S+O(1)\) follows from the factorial identity \(\log\lfloor S\rfloor!=\sum_{q^h\le S}\lfloor S/q^h\rfloor\log q\), Chebyshev's bound (summed floor error \(O(S)\)), and the convergent sum of terms with \(h\ge2\). Hence
\[
 S^{-1}\sum_{z\le S}\sum_{q>S}v_q(D_1(z))\log q
   \ \ge\ (\lambda-\rho)\log n-O(1).
\]
If \(q^2\mid D_1(z)\) with \(q>S\), write \(D_1(z)=h q^2\) with \(h\ll n^{\lambda-2\rho}\). For fixed \(h\), the spacing of such \(h q^2\) near \(\ell\) is \(\gg\sqrt{h\ell}\gg S\); there are \(O(1)\) in the progression interval. Since \(\lambda<3\rho\), these delete \(o(S)\) rows. Each discarded large-part logarithm is \(O(\log n)\).

Choose \(0<\eta<\beta-3\epsilon\). The maximum large-part logarithm is at most \(\lambda\log n+O(1)\); since \(\lambda-\rho=1-3\epsilon>1-\beta+\eta\), a fixed positive proportion of \(z\)'s have the product \(Q_z\) of surviving large primes \(>n^{1-\beta+\eta}\). On each, the primes of \(Q_z\) have exact valuation \(-1\) in the two literal rational numbers, and \(pQ_z\gg n^{2+\eta}>4M\) for \(M\asymp n^2\).

## 3. Actual set and scope

Greedily retain a fixed fraction of the surviving \(z\)'s for which the three moving target slots are all pairwise signed-residue disjoint across the retained rows: each frozen slot excludes \(O(1)\) other \(z\)'s by the degree bound. The resulting positive roots fit in \([1,M]\), since \(wU(A)=O(n^\lambda)\) and \(U(S)=O(n^{4\rho})=o(n^2)\). Pad to \(|\mathcal A|=n\) using unused signed residue classes and lift one filler to size \(\asymp n^2\); there are \(\gg p\gg n\) choices. Every listed row is genuine in the resulting set. They give \(\gg S\) overheight odd packets at the **same** upper four roots, old prime and lag, pairwise coprime. No polynomial-height early vocabulary on that prefix can hit any of these packets except for \(O(1)\) of the targets. An arbitrary uniform list of at most \(n^{\rho-\nu}\) polynomial-height integers (\(\nu>0\)) likewise hits at most \(O(n^{\rho-\nu})\) targets; this last statement concerns a genuinely chosen early list, not a predicted numerical residue.

These moduli satisfy \(pQ_z>4M\), **not** the stronger \(Q_z>n^{1+\delta/2}\) of an unrelated high-excess hereditary supplier. One physical target slot is fixed, the two constant scores alias with opposite signs modulo \(p\), and there is no claim about lower two-coordinate gcd's or a global positive weighted excess. Thus it defeats an early-naming assertion inferred only from the pointwise poles, the native raw gates, and fixed \(X,p,t\); it is no substitute for handling the clean weighted stock.

The [finite regression](https://github.com/Su-long-ai/math/blob/f6b59b4ec78a3571e7360837a1125b2e48796a9e/experiments/support_original_fixed_lag_late_odd_poles.js) checks the actual complete quartets at \(p=193,w=278,A=2,t=21484953\). For \(z=1,2,4,5,10\) it produces disjoint literal pole sets \(\{103,197\},\{317\},\{10141\},\{2897\},\{149\}\), and checks signed raw injectivity after counting the common slot once. The finite fixture only checks the identity, gates and odd valuations, not the asymptotic overheight.
