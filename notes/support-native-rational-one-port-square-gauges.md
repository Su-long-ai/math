# Exact geometric one-port square gauges preserving directed cubic score

This is a conditional inverse statement about rational maps and an exact square identity, not an inverse theorem for a statistical quadratic-character bias on a sparse set. It addresses one potential way that the full two-port Schur product could be constant despite the [fixed-quadratic complete one-port bound](https://github.com/Su-long-ai/math/blob/baa76d5670f783db9ea8946a7e87b58a89f5d314/notes/support-old-one-port-double-plane.md).

Let \(k\) be an algebraically closed field of characteristic zero or \(>3\). Write \(f(X)=X^3+\kappa X\). On one directed chord \(a=(x,y)\) put \(j=x-y\), \(G_a=f(x)-f(y)\), \(K_a=G_a/j^2\). On two independent directed chords write the same literal horizontal factor
\[
 \phi(a,b)=\big(f(z)-f(x)\big)\frac{N_a(z,w)}{D_a(z,w)},
                    \qquad b=(z,w).
\]
Here \(N,D\) are the actual cubic polynomials and (1) of the linked note applies. All uses of degrees below are on generic points, where the unary chart conditions of that note hold.

**Claim.** Suppose \(F:\mathbb A^2\dashrightarrow\mathbb A^2\) is a dominant rational map preserving the actual directed score \(G\) as a rational function, and
\[
        \frac{\phi(F(a),F(b))}{\phi(a,b)}
                 \in u(a)v(b)\, k(a,b)^{\times2}
\]
for some nonzero rational unary factors \(u,v\). Then \(F\) is the identity for \(\kappa\ne0\). For \(\kappa=0\) the possibilities are exactly the common scalings \(F(x,y)=(\omega x,\omega y)\) with \(\omega^3=1\).

### 1. The head and curvature pencils cannot be interchanged

For fixed generic \(a\), the three types in the horizontal square divisor on target \(b\) are:

* the vertical head-score factor \(f(z)=f(x)\); geometric components are lines, and \(G_b\) on each line has degree 3;
* the smooth conic \(K_b=K_a\), from \(N_a=0\); its two infinity points have simple \(j_b\)-poles, so \(G_b=K_a j_b^2\) has degree 4 on it;
* the smooth plane cubic \(D_a=0\), of geometric genus 1.

At the generic source-target divisor \(z=x\), \(\phi(a,b)\) has simple odd order. Indeed \(f'(x)\ne0\), \(D_a(x,w)=-(w-y)f'(x)\), and the conic does not contain that line. The divisor dominates each chord space, so the unary factors have zero order there. The rational map \(F\times F\) has a finite affine value at its generic point: denominators of either one-chord map cannot vanish along a divisor dominating that chord plane. The image is not contracted on the target curve for fixed \(a\), since \(G_b\) is nonconstant on it and \(G\) is preserved. It follows from the square identity that this target image lies in one of the three above types for source \(F(a)\). The image cannot be the smooth genus-one cubic, since no rational curve dominates a smooth genus-one curve (by Lüroth, also without a separability assumption). It cannot be the curvature conic, because composition with a dominant map to that conic would make \(\deg G_b\) a positive multiple of 4 instead of 3. Thus it is a head-score line. This proves that \(f(x'(x,y))\), where \(x'\) is the first coordinate under \(F\), is independent of \(y\). Since \(k(x)\) is algebraically closed in \(k(x,y)\), \(x'=T(x)\) is rational in \(x\).

Preservation of \(G\) now reads
\[
     f(y'(x,y))= f(y)+f(T(x))-f(x).
\]
Over \(k(x)\), the absence of finite poles and the cubic degree force \(y'=\alpha(x)y+\beta(x)\). The cubic, quadratic, and linear coefficients give \(\alpha^3=1,\ \beta=0,\ \kappa\alpha=\kappa\). In particular \(\alpha\) is a constant cube root of unity. The constant coefficient gives \(f(T(x))=f(x)\). Again \(T\) is linear without finite poles, and the same comparison gives \(T(x)=\omega x\), with \(\omega^3=1,\ \kappa\omega=\kappa\). This already proves the nonpure case.

For the pure case apply the initial square-divisor argument also to the generic smooth conic \(K_b=K_a\). At this divisor \(N_a\) has simple odd order, and the other two factors are generically units. Unary factors again have zero order because the divisor dominates both chord spaces. The image curve is rational, so it cannot be a genus-one \(D\)-curve. It cannot be a head-score line because 4 is not a positive multiple of 3. Consequently \(K_{F(a)}\) depends only on \(K_a\). In function fields this means \(K_{F(a)}=S(K_a)\) for a rational \(S\), since the generic conic fibre is geometrically integral. Both \(K\) and \(K\circ F\) are homogeneous of degree one under simultaneous scalar multiplication in the pure case; thus \(S(T)=c T\) with nonzero \(c\). As \(G\) is unchanged,
\[
          (\omega x-\alpha y)^2=c^{-1}(x-y)^2 .
\]
Hence \(\omega=\alpha\). Conversely common cube-root scaling leaves the exact \(\phi\) unchanged, since \(U,N,D\) each have cubic scaling for \(\kappa=0\).

### 2. Exact cost on true old original chords if such a gauge is supplied

At an original old \(p\mid t\), a single supplied native coordinatewise graph \(i=(T_1(x),T_2(y))\), with ambient raw isolation, gives only \(Ln\) true rows at the exact \(t\), whenever it has no identities in the linked actual root slots. Given the actual \(x\), the designated \(i\)-head residue reads at most one real root \(u\). The exact equality then demands \(f(y)-f(v)=f(x)-f(u)-t\) for the two genuine remaining endpoints. A nonzero known integer score has divisor-many actual binary lifts. A zero right side would give \(y=v\) by the true sector injection and is already a physical overlap. If the graph is swapped, \(u=T_1(y),v=T_2(x)\), the same logic gives the corresponding nonzero true **sum** of positive cubic scores. Thus a fixed finite menu of such native maps is paid at this scale. The identity is itself the prohibited original raw overlap, and the two pure nontrivial cube-root scalings are of precisely the coordinatewise type just counted.

The result rules out this exact rational-square gauge carrier on a hard real roster once it is supplied. It does **not** assert that an actual high correlation at one fixed quadratic character produces a rational graph \(F\), or an identity in \(k(a,b)^\times/k(a,b)^{\times2}\).
