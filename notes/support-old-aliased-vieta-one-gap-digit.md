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
