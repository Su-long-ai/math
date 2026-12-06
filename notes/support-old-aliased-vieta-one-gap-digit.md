# One real normalized gap digit and the aliased old Vieta group point

**Unrestricted scalar E8 OPEN.** This sharpens only the pure non-tangent old alias chart in [the full old S-entropy and aliased Vieta study](https://github.com/Su-long-ai/math/blob/1255e62d194b396da38e4e56a3eb24064fb63e45/notes/support-native-S-entropy-aliased-vieta.md). It needs the actual old \(C\)-value plus one actual normalized raw gap digit. Neither of those labels is inferred from a fresh-prime \(C\)-comparison or from the old unaliased jet.

## 1. The actual local model and what the lag supplies

Let \(p>3,\ p\equiv2\bmod3\) be a true old prime of a pure matching, with actual \(P=(x,y)\), \(Q=(u,v)\) having the **same** pair of raw residues modulo \(p\), common unit score \(G\), and actual nonzero lag \(t=x^3+y^3-u^3-v^3\). Work on the non-tangent chart
\[
 e=\min(v_p(x-u),v_p(y-v))=v_p(t)\ge1,\qquad
 (a,b)=p^{-e}(P-Q)\bmod p,\qquad K=t/(3p^e)\bmod p\ne0 .
\]
Thus the depth in this note is actually read from the **already known exact \(t\)**. The full integer Taylor expansion gives \(x^2a+y^2b=K\bmod p\). We require the raw \(x,y\) unit chart, \(w=a^3+b^3\ne0\bmod p\), and unit reduction of the **actual** Vieta point's own score, so the reductions all use the unique native cube root. With \(R\) the true Vieta point, its reduction is
\[
 R=P-\frac{3(a^2 x+b^2 y)}{w}(a,b),\qquad
             C=2\Phi(P)+\Phi(R)
\]
for the actual old group trio on the fixed Fermat curve. These are the literal formulas proved in [the aliased residue reduction §3](https://github.com/Su-long-ai/math/blob/1255e62d194b396da38e4e56a3eb24064fb63e45/notes/support-native-S-entropy-aliased-vieta.md), not a synthetic new field point.

**Uniform receiver.** If just the single true normalized first raw digit \(a\) is given, and \(C\) (the full actual group reduction) is given, there are at most \(27\) possible native \(P\)'s, and \(Q=P\bmod p\) as stipulated. The unused digit \(b\) is not prespecified. The assertion with the other raw slot follows by exactly reversing the coordinate roles.

## 2. The direction morphism has degree 15, 9, or 3, never 12

Let \(E_G:\ X^3+Y^3=G Z^3\) over an algebraic closure, smooth. The fixed notation \(\Phi(P)\) is the degree-one isomorphism to \(E_1\) using \(G^{1/3}\). The projective direction map \(\pi([X:Y:Z])=[X:Y]\) has degree three on \(E_G\) or \(E_1\). Using \(b=(K-a x^2)/y^2\) in the actual formulas, the nonconstant raw direction \([R_x:R_y]\) is represented on \(E_G\) by the two degree-seven forms
\[
 A=X\big(L^3-2a^3Y^6\big)-3aL^2Y^3,\qquad
 B=Y\big(a^3Y^6-2L^3\big)-3a^2LY^4X,\qquad L=K Z^2-aX^2.   \tag{1}
\]
For \(a=0\) use the simpler actual \(R=(x,-2y)\) (then \(b\ne0\)), so this map has degree three. For \(a\ne0\) compute all base multiplicities of (1):

* At each of the three points at infinity use \(X=1,\ Y^3=G Z^3-1\); \(Z\) is a local parameter. The leading term of both \(A\) and \(B/Y\) is \(-3a^2K Z^2\), nonzero. Each point contributes exactly two.
* At a finite point \(Y=0\), \(x_0^3=G\) so \(X\ne0\). It is a common zero only if \(K=a x_0^2\); at most one such \(x_0\) exists even geometrically (two different cube roots of the same nonzero \(G\) cannot have equal squares). At that point use \(y\) as parameter and \(x-x_0=O(y^3)\), so \(L=O(y^3)\) and \(A\) has leading term \(-2a^3 x_0 y^6\), while \(B\) has order at least seven. This contributes exactly six if present.
* At any other finite point \(xy\ne0\), or even at \(x=0,y\ne0\), a common zero would mean \((w I-3(a,b)^{\mathsf T}(a^2,b^2))P=0\). If \(w\ne0\) this is impossible by its determinant \(-2w^2\). If \(w=0\), put \(b=\lambda a,\ \lambda^3=-1\); then a common zero forces \(x+\lambda^2y=0\) and hence \(x^3+y^3=0\), impossible.

Thus the degree is \(21-6=15\), or \(21-6-6=9\) in the finite exceptional case. The comparison forced by the actual group value is
\[
                        [R_x:R_y]=\pi(C-2\Phi(P)).
\]
The right side has degree \(3\cdot4=12\), including at \(C=O\). Thus these morphisms cannot coincide. Their coincidence divisor has degree at most their degree sum, giving \(27\) as a uniform bound. No assertion about equidistribution of the actual bad primes, no tangent-prime price, and no field transfer from the fresh \(V\)-bank is involved.

The non-tangent hypothesis matters. With \(K=0\), \(a\ne0\), the homogeneous leading terms at infinity have order three instead of two, and the direction map has degree \(21-9=12\). On the actual unit good direction with \(K=0\), \((a,b)\) is tangent to the Fermat curve through \(P\), the Vieta reduction is its tangent third point, and the trio can be the origin for every \(P\). A general two-label receiver at tangent primes cannot be obtained by treating \(p^{-e}t\) as a known *unit* there.

This is a candidate local splice for one actual raw-gap digit and one actual elliptic observation on the same old aliased stock. The known positive fresh-bank point equality does not force it, and no short menu of either of these old labels on the full original \(D\) is claimed.

[Exact finite regression](https://github.com/Su-long-ai/math/blob/ef5bcaaaafa4b6adaae491068f51e14e9279ca9e/experiments/support-old-aliased-vieta-one-gap-digit.js) checks 566,646 native primitive-digit states, 16,068 infinity base-order expansions, 498 finite exceptional orders, and an actual pure integer two-pair fixture with (t=344080) old (p=23), (a=22,b=3,K=11), and actual (C=(11,18)). The observed maximum finite fibre is six. These data do not prove a simultaneous bounded menu on actual large conductors.

## 3. Any one actual linear gap digit works: a degree-12 exception is still impossible

Suppose instead of \(a\) the given label is one actual normalized linear raw gap \(L=\alpha a+\beta b\), for any known \((\alpha,\beta)\ne(0,0)\). In particular \(L=a+b=(x+y-u-v)/p^e\) is the *actual normalized ordinary defect*, not a raw digit supposed visible merely because the unnormalized defect vanishes modulo \(p\). Keep the same known unit \(K\) and actual group \(C\), with the same chart on \(R\). The field receiver is again uniformly bounded (at most 27). A single nonzero slope reduces to §2 or its coordinate reversal. If \(L=0\) the projective direction is fixed \([\beta:-\alpha]\); either its cube sum vanishes and there are no stipulated states, or the [fixed direction degree-three receiver](https://github.com/Su-long-ai/math/blob/1255e62d194b396da38e4e56a3eb24064fb63e45/notes/support-native-S-entropy-aliased-vieta.md) applies. Thus take \(\alpha\beta L\ne0\).

On the chart \(x,y\ne0,\ \beta x^2-\alpha y^2\ne0\), the physical direction has representatives
\[
 A_d=K\beta Z^2-LY^2,\qquad B_d=L X^2-K\alpha Z^2 .
\]
The actual points with \(\beta x^2-\alpha y^2=0\) are counted separately: consistency of the two prescribed linear equations in \((a,b)\) then requires \(x^2=K\alpha/L,\ y^2=K\beta/L\), at most one \(P\) on \(E_G\) because its nonzero cubic score fixes the permitted signs uniquely. This is precisely the possible finite base point below, and on that case the direction degree is already lower by three. For \(L=a+b\), no such singular point is present in the original distinct signed raw chart. The R-direction map is represented by
\[
 U=XW-3A_d T,\quad V=YW-3B_d T,\qquad W=A_d^3+B_d^3,\ T=A_d^2X+B_d^2Y.
\]
These forms have degree seven. Their base computation is as follows.

At \(X=1,\ Y\to\lambda,\ \lambda^3=-1\) (a point at infinity), the two common base orders are both two if \(\alpha+\lambda\beta\ne0\), since the leading coefficients are \(3 K L^2(\alpha+\lambda\beta)\) and \(\lambda\) times this. In this case \(V-\lambda U\) has order four: in its expression \((Y-\lambda)W-3(B_d-\lambda A_d)T\), the first term has order at least five; the latter has nonzero product of order-two coefficients \(-K(\alpha+\lambda\beta)\) and \(-2K L\lambda(\alpha+\lambda\beta)\). Thus the induced direction map has **ramification exactly two** there. At an aligned infinity \(\alpha+\lambda\beta=0\) both orders are three, since \(W=2L^3G Z^3+O(Z^4),\ T=L^2\lambda G Z^3+O(Z^4)\) and then \(U,V\) have respective leading coefficients \(-L^3G,-\lambda L^3G\). There is an aligned infinity if and only if \(\alpha^3=\beta^3\), and then only one.

At finite points a common zero with \((A_d,B_d)\ne(0,0)\) is impossible by the same \(W\ne0\) determinant and \(W=T=0\Rightarrow G=0\) argument as in §2. The simultaneous zero \(A_d=B_d=0\) requires \(x_0^2=K\alpha/L,\ y_0^2=K\beta/L\); at most one sign choice satisfies the nonzero \(G=x_0^3+y_0^3\). Both functions have simple zero there. Their leading vector, using \(y-y_0\) as coordinate, is proportional to \((y_0,y_0^2/x_0)\), whose cube sum is \(y_0^3G/x_0^3\ne0\). Hence the numerator map has common order exactly three by its invertible leading matrix. This accounts for all finite base orders.

The degree is consequently 14 or 11 when \(\alpha^3=\beta^3\), and 15 or 12 otherwise. Even in the degree-12 case the direction map cannot equal \(\pi(C-2\Phi(P))\): it has ramification two at infinity, while the latter only has ramification one or three (the degree-three Fermat projection is the cyclic cubic in the remaining coordinate, and the degree-four multiplication-by-two followed by translation is unramified). Thus the coincidence bound \(\deg[U:V]+12\), plus at most one linear-singular state only in the finite-base-point case, is \(\le27\). The literal ordinary-defect observer has bound 26. These directions are taken on the same individual actual old prime and known exact lag, and the non-tangent \(K\ne0\) and actual Vieta-score unit gates have not been relaxed.

[Linear-observer regression](https://github.com/Su-long-ai/math/blob/829a36c7714ba205d37e0f8d353b43b22e346d1c/experiments/support-old-aliased-vieta-linear-gap-digit.js): 605,328 true native finite states, 816 unaligned and 384 aligned infinity expansions, 3,954 finite base checks, and the actual same-lag (p=23) ordinary top defect (L=2). In the tests the largest finite fibre is six. This does not assert that a fixed (L,C) is naturally supplied on all the old marked factors.
