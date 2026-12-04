# Every double-gap horizontal contact is sparse near critical height

**Same fixed orientation and same original weights.** The [true-neighbour inverse sieve at a square-product contact](https://github.com/Su-long-ai/math/blob/2a5a3321/notes/original-gap-tangent-neighbour-inverse-sieve.md) uses a second-order tangent to suppress actual cancellation at arbitrary polynomial height. At critical physical height \(M\asymp n^2\), there is a separate stronger conclusion: suppress every original contact \(q\mid j-r\) **and** \(q\mid k-s\), without assuming anything about the matching product or the literal additive residue. In particular the original same-orientation \(H\) has only its upper horizontal pole at the chosen real transverse prime, on the full-exponent positive source with the original curvature denominator factors of \(V\). No old nonprincipal signed lower or short exact label is supplied.

Use the original notation \(E=(e,i),F=(c,d)\), gaps \((j,k),(r,s)\), true nonzero exact \(t=g(e)-g(i)=g(c)-g(d)\), and \(g(x,y)=f(x)-f(y)\) for a fixed integral cubic. Let \(U\) be the actual marked hard roster size at this exact \(t\) and any shared old mark. Each retained true row has nonzero ordinary gap difference as in the original sampler. Removing the original zero-norm resonance costs \(Ln\) actual rows, where \(L=M^{o(1)}\); thereafter fixed gaps at fixed \(t\) have at most \(L\) actual physical lifts including their subpower old attached marks. Also \(U\le Ln^2\) by one true chord and one fixed score. Let \(q\asymp X\gg n\) range over the actual transverse bank.

## 1. Uniform support bound for a true curve of gaps

Every real affine line of gap pairs carries at most \(Ln\) exact-\(t\) actual rows, **at arbitrary \(M\)**. If it has fewer than two distinct integer gap points, this follows from the fixed-gap norm bound above. Otherwise give its primitive integer equation
\[
                            A r+B s=C
\]
with coefficients \(M^{O(1)}\), by choosing two true distinct bounded-height gap points. If \(A=0\) or \(B=0\), one nonzero gap is fixed; choose its true head (\(n\) choices), recover its exact mate, and read the other chord at its prescribed exact nonzero score by the usual cubic divisor bound.

Otherwise expose just the true first chord head \(x\) of a row on the line. Its first score is \(g(x,x-r)\), and the second score is \(g(x,x-r)-t\). Its nonzero gap \(s\) divides that integer, while \(Ar\equiv C\bmod s\), so necessarily
\[
                 s\mid A^3\bigl(g(x,x-C/A)-t\bigr).                 \tag{1}
\]
The right side is an integer of polynomial height, by clearing the degree-three denominators. If nonzero it has \(L\) ordered signed possibilities for \(s\); \(r\), the first companion, and the second physical chord then follow at divisor cost. If \(C=0\) the right side is \(-A^3t\ne0\). If \(C\ne0\) its dependence on \(x\) is a nonconstant quadratic (the leading coefficient is nonzero for any fixed cubic and nonzero gap \(C/A\)). Thus it vanishes at at most two actual heads. Each such head has at most \(n\) possible true first mates and then \(L\) actual second lifts. This is \(Ln\) in all cases, despite the fact that an arbitrary set of gap pairs alone could have \(\asymp M\) points on a line.

Now take any nonzero polynomial \(P\) of degree \(d\) and factor it into distinct geometric components with sum of degrees at most \(d\). Apply the line estimate to degree-one components. For degree \(e\ge2\), [Binyamini–Cluckers–Novikov, Theorem 2, (27)](https://arxiv.org/html/2302.04209v2#S5) bounds the integer gap points of height \(O(M)\) by \(O(e^2 M^{1/e}(\log M)^\kappa)\), uniformly in the degree and in the coefficients; their statement permits a subfield of \(\mathbb C\). One may instead treat non-rational geometric components through their intersections with conjugates. Each gap point has \(L\) actual row lifts at the fixed \(t\). If \(2\le e\le\log(3M)\), then \(e^2 M^{1/e}\ll e\log(3M)\sqrt M\); if \(e>\log(3M)\) it is \(O(e^2)\). Thus
\[
     \#\{\text{actual tagged rows on }P=0\}
                  \ll L\,[d(n+\sqrt M)+d^2].                       \tag{2}
\]
The log powers are absorbed in \(L\). In particular this is an actual sparse-root support count, not the application of a bounded-degree theorem with an uncontrolled degree-dependent constant.

## 2. Apply the graph sampler to every double-gap contact

Make the actual graph with an edge of witness name \(q\) whenever both real horizontal gap differences are divisible by \(q\), with \(j-r\ne0\) as always on the sampled source. Mark only original actually eligible pairs, with the whole-ambient raw lift at \(q\). For a fixed row \(E\) and fixed \(q\), at most \(T=Ln\) opponents are possible: choose one true upper head, read its tail from \(r\equiv j\bmod q\) and the actual ambient injection, then use the original exact \(t\) to read the lower chord's nonzero score and its \(L\) lifts. The bound works in both directions. A pair has \(O_C(1)\) genuine names, by divisibility of \(j-r\ne0\) and \(q\gg n\); retain one witness per unordered pair for the density calculation.

Let \(\rho U^2\) be the oriented edge count. If \(\rho^2 U\ll T\) the first term of the bound below suffices. Otherwise use exactly the original [true-neighbour sampling argument](https://github.com/Su-long-ai/math/blob/2a5a3321/notes/original-gap-tangent-neighbour-inverse-sieve.md): sample \(m\asymp_C\rho^{-2}\) true vertices, with a sufficiently large constant, and interpolate a nonzero integer polynomial \(P\) of degree \(d\ll_C\rho^{-1}\) and coefficient log-height \(O(d\log M)\) vanishing at the sample. Weighted sampling and the name capacity \(T\) give successful high-degree vertices carrying \(\gg\rho U^2\) actual edge ends, each meeting \(\gg m\rho\) **distinct true primes** on sampled neighbours. A true double-gap contact makes both gap coordinates congruent at its witnessed prime. Consequently every one of those primes divides the same \(P(v)\), and their product forces \(P(v)=0\) by the coefficient-height bound and \(X\gg n\). Neither the interpolation nor this forcing step ever used the second-order tangent in the previous proof. In particular there are \(\gg\rho U\) actual vertices on \(P=0\), since each contributes at most \(U\) edge ends.

Combining this lower with (2),
\[
                  \rho U\ll L[(n+\sqrt M)/\rho+\rho^{-2}],
 \qquad
 \rho\ll L\left[\sqrt{\frac{n+\sqrt M}{U}}+ U^{-1/3}\right].         \tag{3}
\]
With \(U\le Ln^2\), the last term is absorbed by the square root term. Restoring all allowed names costs \(O_C(1)\). At \(M\asymp n^2\), the original hard dyad has \(U\ge n^{1+\delta-o(1)}\), so (3) pays the entire double-gap sector at \(L U^{3/2}\sqrt n\) per roster, a fixed-power saving relative to the actual bank-summed \(U^2/L\) scale from the positive sampler. The argument also buys a power when \(\sqrt M\) is a fixed power below \(U\). It does not replace the arbitrary-height tangent estimate if \(\sqrt M\) is large relative to \(U\).

## 3. Canonical q-pole readout, with only its principal coefficient needed

The retained original records have \(q\mid j-r\ne0\) but \(q\nmid k-s\), and both original vertical denominators are \(q\)-units as supplied. The actual upper displacement \(\Delta=g(e)-g(c)\) is a \(q\)-unit by signed ambient isolation. The literal original four-edge \(H\) thus satisfies for \(a=v_q(j-r)\)
\[
              -v_q(H)=a,\qquad q^aH\equiv\Delta\,r/((j-r)/q^a)\pmod q.
\]
This is the original \(H\) in the original \(V\)'s orientation, not a new cut of the word. A supplied exact rational \(H\) after four original first roots supplies possible \(q\)'s from its reduced denominator and \(a\) from their known valuations. It suffices even to supply a true menu of actual triples \((q,a,q^aH\bmod q)\) at that prefix. For each named one, \(r\equiv j\bmod q^a\) gives \(O(1+M/q^a)\) candidate gaps; the true principal coefficient fixes the true upper score modulo \(q\). The actual cubic chord equation is quadratic in the target head, and its ambient raw isolation reads both upper endpoints; the original exact \(t\) reads the lower chord at divisor cost. Thus one exact value costs \(L(1+M/X)\) original opponents, or \(Ln^{1-\theta}\) at critical height and \(X=n^{1+\theta}\). There is no extra p-adic name charge when the exact rational value is actually supplied.

The branch deletion is unconditional on the source at the stated heights. The exact/first-digit menu remains a conditional receiver. This does not itself make the principal coefficient a positive angular or Mellin mode at an old shared conductor. Main scalar OPEN.
