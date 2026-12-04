# Exact shapes of the two geometric square-gauge carriers at an old prime dividing the true level

This refines the [actual direct/crossed carrier theorem](https://github.com/Su-long-ai/math/blob/9d8f1dcbc222a12a51b431057b4a591e6440921c/notes/support-native-crossed-gauge.md), restricted to \(\bar t=0\). It identifies the **exact geometric shape** after that theorem, including generically finite multisections and different shores, rather than reproving its true \(Ln\) bound. It is not an inference from arbitrary fixed-character cut bias.

Work over an algebraically closed \(k\) of characteristic zero or large compared to the given chart degrees. The literal horizontal factor is the same \(\phi(a,b)=(f(z)-f(x))N_a(z,w)/D_a(z,w)\) on \(a=(x,y),b=(z,w)\), with \(f(X)=X^3+\kappa X\), \(G=f(x)-f(y)\), \(K=G/(x-y)^2\). Let \(X_1,X_2\) be the two geometrically integral bounded-degree surfaces of that theorem, each dominant to its upper and lower chord planes, and assume on their product the full two-port word is a square up to unary rational factors. On either surface write upper \((x,y)\) and lower \((u,v)\), with \(G(x,y)=G(u,v)\).

The cited theorem's proof gives a direct or a crossed head/curvature dependence on each surface. Its crossed coprime-infinity argument is already geometric: outside boundedly many head values, every slice at a fixed upper head of the crossed equations has finite allowed solutions. A dominant two-dimensional surface could not have generic finite head fibres. Hence both carriers are direct. In particular \(u\) is algebraic over \(k(x)\) (its cubic score is algebraic over \(f(x)\)), and \(K_i=G(u,v)/(u-v)^2\) is algebraic over \(k(K_a)\). No rational parameterization is presumed.

## Direct dependence determines the whole surface

Work on a geometric generic \(x\)-fibre over \(F=\overline{k(x)}\). The lower head \(u\) is a constant there, and the projected \((y,v)\)-curve satisfies
\[
             f(v)-f(y)=C=f(u)-f(x).
\]
If \(C\ne0\) the cubic is irreducible over \(F(y)\): a rational root \(v(y)\) would be a polynomial (no finite poles) of degree one, and comparing \(y^3,y^2,y\) and constants forces \(v=\omega y,\ \omega^3=1,\ \kappa\omega=\kappa,\ C=0\). The actual geometric image therefore contains all three simple branches at \(y=x\), namely \(v=u\) and the two other roots \(v_1,v_2\) of \(f(v)=f(u)\). Simplicity is generic by the dominant lower projection. Here \(K_a\) has a simple pole on the projected curve. On the matched branch the nonzero leading value of \(K_i/K_a\) is \(f'(u)^2/f'(x)^2\); on each alternate branch the nonzero leading value of \(K_iK_a\) is \(f'(x)^2/(u-v_j)^2\).

These leading values belong to \(k\): the expressions are algebraic over \(k(K_a)\), and their places over \(K_a=\infty\) have residue field algebraic over the original residue field \(k\). This remains true after lifting these branches to any finite multisection. Thus \(f'(u)\) is a constant multiple of \(f'(x)\), and each \(u-v_j\) is a constant multiple of \(f'(x)\). Since \(v_1+v_2=-u\), this forces \(u\) proportional to \(f'(x)\) with nonzero coefficient. As \(f'(u)=3u^2+\kappa\), the two proportionalities are incompatible in the nonconstant generic \(x\). Therefore \(C=0\).

For \(\kappa\ne0\) the image \(f(v)=f(y)\) is either the line \(v=y\) or the irreducible conic \(Q(v,y)=v^2+vy+y^2+\kappa=0\). There are four cases:
* \(u=x,v=y\) is the identity.
* If \(u=x\) and \(v\) is on the conic, both alternate residues at \(y=x\) force \(x\) proportional to \(f'(x)\), impossible.
* If \(u\ne x\) and \(v=y\), that residue would force \(u-x\) proportional to \(f'(x)\), incompatible with the leading degree in \(Q(u,x)=0\).
* Otherwise, the two conic branches at \(y=x\) give \(v=u,u_{\rm alt}\). The latter has \((u-u_{\rm alt})^2=-3x^2-4\kappa\), so its residue \(f'(x)^2/(-3x^2-4\kappa)\) is not constant.

For \(\kappa=0\), \(C=0\) makes \(u=\omega x,v=\alpha y\) for individual constant cube roots of unity. Now \(K_i\) is a rational function on the upper chord plane and is algebraic over \(k(K_a)\); it is rational in \(K_a\) by the geometrically integral generic curvature conic. Homogeneity implies \(K_i=cK_a\), hence \((\omega x-\alpha y)^2=c^{-1}(x-y)^2\) and \(\omega=\alpha\).

Finally the two shores must use the **same** scalar in the pure case. Common scaling preserves \(\phi\), so otherwise their proposed square identity on the product reduces to comparing \(\phi(a,b)\) and \(\phi(a,\omega b)\) with \(\omega\ne1\). Along the generic curvature conic \(K_b=K_a\) the first has a simple odd zero, while the second has no \(N\)-zero because \(K(\omega b)=\omega K_b\). Its head factor is not identically zero on a conic and its geometrically integral \(D_a\)-cubic cannot contain that conic's transformed curve. The conic incidence dominates both shores, so unary factors are units at its generic point, contradiction. Thus the supplied carriers are the same simultaneous scalar graph. The real \(Ln\) arithmetic is exactly the already available fixed-map/direct terminal; no raw reconstruction or signed lower is asserted for an arbitrary statistical bias.
