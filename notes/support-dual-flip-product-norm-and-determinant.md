# Exact flipped gap products and a fallback receiver for only native H labels

**The unrestricted scalar theorem remains OPEN.** The [full-depth two-H receiver](support-matching-two-H-all-depth-receiver.md) uses two **exact rational** phase values and has no exceptional conductor loss. Here the input can be weaker, a pair of values only modulo the old full \(D\). An exact cross-gap product obeys a Pell/divisor receiver on the actual same matching class; this trades off the earlier residue exception cost against integer height. An accompanying rational factor identity explains the generic exact two-label receiver independently of local digit analysis. Neither certifies a short phase-label menu from the actual positive stock.

Use the [true two live physical flips](support-matching-two-live-flips.md), on the same unit matching and narrow actual head/tail palettes. Denote the source \(j,k,g,P=jk,t\), target \(F=(a,b,c,d)\), \(r=d-b,\ u=c-a,\ G=f(d)-f(b)\), and \(\Pi=ru\). Thus \(r,u\) are the flipped target gaps: *each compares two roots of the same original colour*, so they may vanish modulo some old factors even in a globally isolated matching. They are exact nonzero integers on the true nonzero-\(t\) matching because the two actual edges are distinct and the matching is partial on both shores.

### Exact rotated product receiver even at coincident native states

Give the exact nonzero \(\Pi\) and the fixed true exact \(t\), together with the actual unit \(D,s\) class. The signed divisor count gives \(L=M^{o(1)}\) possible exact \(r,u\). After fixing one, put \(U=2a+u,\ V=2d-r\). The exact matching-level equality (with no substitution \(t=0\)) is
\[
   3u U^2-3r V^2=N_0,\qquad
   N_0=-4t-u^3+r^3-4\kappa(u-r) .                            \tag{1}
\]
If \(N_0\ne0\), multiply by \(3u\) and write \((3u U)^2-\Delta V^2=3uN_0\) with \(\Delta=9ur\). If \(\Delta\) is a square, factor over the integers. Otherwise remove its square part and factor as a norm of a quadratic integer in the maximal ring. The principal ideal is one of at most a divisor-many ideals of norm \(|3uN_0|\) (uniform across quadratic fields, prime factorization has at most two prime ideals above a specified prime). For each ideal two actual generators differ by a unit, and the bounds on both actual conjugate embeddings, together with their fixed nonzero norm, leave \(O(\log M)\) possibilities in a real field and boundedly many in an imaginary field. The positive minimal absolute value \(>1\) of a real quadratic unit is uniformly bounded away from one by its integral trace and norm \(\pm1\). Thus this truly gives \(L\) exact solutions in the stipulated polynomial height, not a class number assumption.

If \(N_0=0\), the positive actual midpoints \(U,V\) show that a rational solution lies on a rational line of fixed slope (or there is no solution). Clear this affine line in \(a,d\) with primitive integer slope coefficients; at each old \(q>3\) it remains a genuine line even if it becomes vertical. The native equation \(f(a)+f(d)=s\) is an integral cubic, including singular nonzero \(s\), so the line has at most three intersections at every actual \(q\mid D\). Full \(D\) CRT and the native raw dictionary give \(L\) real solutions. This proves the exact rotated product receiver without a generic nonsplit norm assumption and without an uninvertible native exceptional set. It uses fixed exact \(t\), unlike the simpler unflipped crossing product receiver.

### One CRT tradeoff for only supplied native labels

Give source \(E\) and the values of \(H_a,H_b\) **only modulo \(D\)** on the two actual flips. Write \(D_0\) for the product of old factors where both supplied values are zero. Then \(\Pi\equiv P\pmod{D_0}\), where \(P=jk\) is known and native unit. Let \(D_g\) be the product of actual old factors where both target gaps are zero modulo \(q\); these can occur only at the supplied label pair \((g,g)\). The actual subset of factors has \(2^{\omega(D)}=L\) possibilities. The two products are disjoint and \(D_g^2\mid\Pi\). For fixed values of the two products, \(\Pi\) is in a single actual CRT class modulo \(D_0D_g^2\); its integer height here is \(O(M^2)\), without clearing phase denominators. The exact receiver of (1) and the usual native state bound on the remaining factors together give
\[
        \#F\ \ll\ L\min\!\left(D_0 D_g,\ 1+\frac{M^2}{D_0D_g^2}\right)
\]
on this partition. In particular this is at most \(L(1+M/\sqrt{D_g})\); a large actual coincidence product can be an advantage rather than only a loss. It is a bound for supplied **whole \(D\) native** labels; the present positive signed lower knows them only modulo a small \(R\mid D\). Nor is this an unpriced high-density distribution of \(D_0,D_g\).

### Exact two-label factorization

Set \(W=2g-t,\ \lambda=H_a,\ \mu=H_b,\ L_0=j+k\), and use the true unit denominators \(D_-=(j-r)(k-u)\), \(D_+=(j+u)(k+r)\). Adding the cleared exact phase equations gives
\[
 A r u+B r+C u+E_0=0,\quad
 A=\lambda+\mu+W,\ B=\mu j-\lambda k,\ C=\mu k-\lambda j,\ E_0=(\lambda+\mu-W)P .
\]
In particular \((Ar+C)(Au+B)=W^2P-\lambda\mu L_0^2\). On the generic exact chart \(A\ne0\) and this right side nonzero, clearing the supplied polynomial-height denominators gives the \(L\) exact gap-pair choices immediately by ordinary divisors and then (1). The full-depth local analysis is what covers the remaining exact coefficient degeneracies uniformly. An additional genuine identity is useful for tracing the label determinant:
\[
 \begin{gathered}
 R=j-r,\ S=k-u,\ X=jS(L_0-R),\ Y=kR(L_0-S),\quad
 XY=P D_-D_+,\qquad X+Y=L_0(P-\Pi),\\
 4D_-D_+[W^2P-L_0^2\lambda\mu]=(2G-t)^2(X+Y)^2-W^2(X-Y)^2 .
 \end{gathered}
\]
Here \(G=f(d)-f(b)\) is the literal first score of the positive flip, not a new probe. None of these factorizations supplies a small menu of exact \(\lambda,\mu\).

[Exact check](../experiments/check_support_dual_flip_product_norm.js) has a genuine pure eight-root \(D=253,t=-253\) fixture with \(D_0=11,D_g=23\) and both CRT conditions, and a real nonpure unit matching with \(N_0=0\) lying on its exact primitive affine line. Both determinant identities are checked on the real rational gauges.
