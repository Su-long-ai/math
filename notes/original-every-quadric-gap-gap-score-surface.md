# Every bounded-height quadric in the three genuine gap–gap–score coordinates is thin

This is a **global physical level estimate**, independent of any finite-field phase. It addresses low-degree surfaces that could arise from unexpected concentration of the [two-coordinate shifted-scorer refinement](https://github.com/Su-long-ai/math/blob/e868013cffb4f45dd5f58b0d782c2aad665bd1e4/notes/support-shifted-scorer-all-amplitude-double-modes.md). The estimate applies when an **exact** surface has been obtained. It does not turn concentration on arbitrary changing modular surfaces into an exact one. In particular the unrestricted scalar eighth moment is still open.

Fix \(t\ne0\) and two genuine directed chords \(e=(x,y),i=(u,v)\) in an integer palette \(A\), \(|A|=n\), \(|A|\le M\) and all integer coordinates of polynomial height in \(M\). Write \(f(z)=z^3+\kappa z\), \(j=x-y,\ k=u-v,\ G=f(x)-f(y),\ I=G-t=f(u)-f(v)\), all four of \(j,k,G,I\) nonzero. Original divisor-attached weights cost \(L=M^{o(1)}\). Every fixed nonzero binary score \(w=f(x)-f(y)\) has \(L\) actual chord lifts, since \(j\mid w\) and the true midpoint sum is then a quadratic root. Use \(X=G/j=Q(x,y),\ Y=I/k=Q(u,v)\), the **integral** quadratic chord values, not the literal moving curvatures \(G/j^2\).

**Theorem.** A nonzero affine polynomial \(P(J,K,S)\) of total degree at most two and coefficient height \(M^{O(1)}\) has at most \(Ln\) genuine tagged rows at this t satisfying \(P(j,k,G)=0\). More generally this holds at any fixed degree \(d\) for every surface missing either of two specified boundary lines, and for every surface homogeneous separately in the two skew coordinate blocks below. No elliptic rank assumption, finiteness conjecture, or modular-to-exact inference is used.

### 1. A true held-head and opposite-gap curve costs only \(Ln\)

Let \(R(X_0,K)\) be any nonzero polynomial of fixed degree and polynomial height. Rows with \(R(x,k)=0\) cost \(\ll Ln\). Divide out any power of \(K\) so \(R(X_0,0)\not\equiv0\). This includes the case of nonzero constant specialization. For a fixed **opposite upper mate** \(y\), the actual lower gap k divides both
\[
         f(x)-f(y)-t,\qquad R(x,0).
\]
Hence it divides their integer resultant in \(X_0\), evaluated at the known y. This resultant is polynomial height and nonzero except for boundedly many y: each root \(\xi\) of \(R(X_0,0)\) can give only three y with \(f(y)=f(\xi)-t\). At a good y there are \(L\) choices of k. For each such k the nonzero polynomial \(R(X_0,k)\) fixes boundedly many actual x, then the lower exact score determines its actual chord at divisor cost. Finitely many k at which the entire \(R(X_0,k)\) vanishes can instead be removed globally: one true lower head and its known raw gap fix the whole lower chord, and its upper companion has a known exact score. At an exceptional y choose one upper head x, paying \(Ln\) in total. This also handles an irreducible component describing a relation between a head and a gap, not a fixed numeric head.

### 2. One nonzero boundary restriction suffices for surfaces of any bounded degree

First suppose \(P(J,0,t)\not\equiv0\). Freeze upper head x. Set \(S_x(J)=f(x)-f(x-J)\) and \(F_x(J)=S_x(J)-t\). At an actual row,
\[
             k\mid F_x(j),\qquad k\mid P(j,0,S_x(j)).
\]
The resultant of the two polynomials in \(J\) is polynomial height and is nonzero except for \(O_d(1)\) possible upper heads. Indeed \(F_x(0)=-t\), and every common root \(\omega\ne0\) obeys \(P(\omega,0,t)=0\), a fixed bounded list independent of x. Each \(F_x(\omega)=0\) is a genuine quadratic in x. The statement also covers a constant nonzero boundary restriction. At the exceptional x, a true mate and the fixed opposite score give \(Ln\) total. At other x, the integer resultant leaves \(L\) actual k. Unless
\[
                     P(J,k,S_x(J))\equiv 0
                     \quad\text{in the whole variable }J,                \tag{1}
\]
only \(O_d(1)\) true first gaps can remain per k. For the identity exception one must NOT pay n choices for each exceptional \((x,k)\). The polynomial \(P(J,K,S_x(J))\) is nonzero in the three formal variables \(x,K,J\): away from \(J=0\), \(S_x(J)\) is a genuine quadratic in the free x, so this substitution is dominant. Pick a nonzero coefficient \(R(x,K)\) of a power of J. Its degree and height are bounded as required in §1. Condition (1) forces \(R(x,k)=0\), and §1 prices the whole exceptional family at \(Ln\). This proves the first boundary assertion.

By swapping upper/lower true chords, replacing \(t\) by \(-t\), and using \(G'=G-t\), exactly the same proof applies if \(P(0,K,0)\not\equiv0\). The two boundary restrictions are at *different exact score levels*; replacing both by \(S=0\) would be incorrect.

### 3. The remaining quadratic surfaces are all true two-chord curves

Homogenize \(P\) at its actual degree d in projective coordinates \((J,K,S,W)\). Since \(t\ne0\), the change of variables
\[
                      (J,S;\ K,T),\qquad T=S-tW
\]
is an invertible linear change over \(\mathbb Q\), of polynomial coefficient height after clearing denominators at bounded d. The two outstanding geometric conditions say exactly that the homogeneous polynomial vanishes on the skew lines \(K=T=0\) and \(J=S=0\). Total degree one cannot contain both. In degree two all pure terms in either block must vanish, so the surviving polynomial is
\[
              a S T + b J T + c K S + d_0 J K.
\]
On a genuine row divide by \(jk\) to get \(aXY+bY+cX+d_0=0\). It is a nonzero polynomial in the two **true** quadratic chord values. The [arbitrary exact two-chord curve receiver](https://github.com/Su-long-ai/math/blob/c40aa2fde011759625d969206ebdda1f9c6806be/notes/support-curvature-arbitrary-curve-prime-support.md), using its exponents \(a=b=1\), gives \(Ln\). More generally any homogeneous form with a single bidegree \((a,b)\) in the displayed two blocks gives, on division by \(j^a k^b\), a bounded-degree nonzero exact curve in \((X,Y)\) and the same bound. Irreducibility of the surface is not required. This proves the theorem.

### 4. What first remains in dimension two

In degree three, after both boundaries vanish, the only mixed bidegrees are \((1,2),(2,1)\). Unless already handled above, the true remaining equation has the form
\[
          k A(X,Y)+j B(X,Y)=0,\quad jX-kY=t,\qquad
          D(X,Y)=XA(X,Y)+YB(X,Y).
\]
Here \(A\) has bidegree at most \((1,2)\), \(B\) at most \((2,1)\); this describes the two-block form after dividing by \(jk\), not a claim that every cubic surface has this structure in arbitrary coordinates. At an actual row the determinant relations are exactly
\[
                    jD=tA,\qquad kD=-tB.                         \tag{2}
\]
If \(A,B\) have a common polynomial factor, its zero level is paid by the two-chord receiver and one can divide it off elsewhere. A simultaneous exact zero of \(A,B\) is also paid by any one nonzero factor/curve. Outside these cases \(D\ne0\).

One additional exact terminal follows directly. Suppose there are fixed-degree/height integer certificates \(U A+V B=N\ne0\), or more generally \(U_1 A+V_1 B=N X^a,\ U_2 A+V_2 B=N Y^b\), fixed \(a,b\ge1\), \(N\) polynomial height. The first type exists over \(\mathbb Q\) when the curves have no common affine geometric zero, and the second when their common affine zeros consist only of the origin: by the usual Nullstellensatz and linear algebra, with bounded input degree the needed degree bounds depend only on that degree, and a rational coefficient solution gives polynomial-height integer coefficients and denominator by minors. Alternatively take the displayed certificates explicitly as hypotheses. Evaluating at actual integral \(X,Y\), the integer \(g=\gcd(A(X,Y),B(X,Y))\) divides \(N\) in the first case and, up to signs, \(N\gcd(X,Y)^{\max(a,b)}\) in the second. Since \(jX-kY=t\), \(\gcd(X,Y)\mid t\). Equation (2) gives \(D(X,Y)\mid t g\), so the signed nonzero value of \(D\) belongs to a divisor-sized list of known integers depending only on the surface and t. Each level is a genuine nonconstant exact \((X,Y)\)-curve and costs \(Ln\). If \(D\) were constant it would vanish by specialization at \(X=Y=0\); the preceding simultaneous-zero case already handles it. This same certificate argument works for any two adjacent blocks after their common monomial factor is divided away.

A genuine obstruction to the argument, not a counterexample to the theorem sought: general pairs \(A,B\) may meet at nonzero finite points, and coprimality as polynomials does **not** make their evaluated integer gcd uniformly bounded. The expression (2) alone therefore is not a solution of arbitrary cubic surfaces, much less arbitrary growing-degree inverse-sieve surfaces. Likewise the result above does not itself show the positive small-prime clone population lies on even one exact quadric. Both the distribution input and more general surface terminals matter.

[Exact normalization checks](../experiments/original-two-skew-boundaries-and-held-head.js): 1,500,000 degree-two evaluations, 1,190 genuine held-head/opposite-gap exceptional configurations using the second anchor, and 23,628 genuine fixed-nonzero-level quartets on which the elementary numerator/divisor identities are tested. These are finite checks of the algebra; the estimates use the proofs above.
