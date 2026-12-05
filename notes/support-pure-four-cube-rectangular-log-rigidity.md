# Pure nonzero four-cube levels have no polynomial rectangular five-root families

This is a characteristic-zero obstruction to one proposed *source* of the genuine five-prefix replacement richness. It does not assert that a dense collection of actual integer triples has a polynomial or rational parametrization. In particular it does not replace the unrestricted positive counting step. The argument is not a finite-field dimension count and has no degree cutoff.

## 1. Geometric cube-class rigidity for polynomial ternary families

Let \(k\) be algebraically closed of characteristic zero, \(K=k(B)\) the function field of a smooth curve, and \(D\in K^\times\). If
\[
 A_1(u)^3+A_2(u)^3+A_3(u)^3=D,\qquad A_i\in K[u],
\]
with at least one \(A_i\) nonconstant in \(u\), then **\(D\) is a cube in \(K\)**.

Assume otherwise. Adjoin \(d^3=D\), a genuine cyclic degree-three extension because \(k\) contains the cube roots of unity. Let \(B'\) be the smooth curve with this function field and \(\sigma(d)=\omega d\) its deck action. After removing the finitely many poles of coefficients, we have a map
\[
 B'_0\times\mathbb A^1_u \longrightarrow
 Y=\{y_1^3+y_2^3+y_3^3=1\},\qquad
 y_i=A_i(u)/d.
\tag{1}
\]
Take the base open invariant under \(\sigma\).

**The image cannot be dominant.** The smooth cubic projective completion \(X\subset\mathbb P^3\) has smooth hyperplane boundary \(E=X\setminus Y\), the plane Fermat elliptic curve. By adjunction \(K_X+E=0\), so there is a nonzero global logarithmic two-form \(\Omega\) with at most a simple logarithmic pole on \(E\). Dominance of (1) in characteristic zero would give a nonzero pullback of it; over the generic point of \(B'\) this is \(P(u)\,du\wedge\eta\), where \(P\in k(B')[u]\) and \(\eta\) is a nonzero base rational differential. The coefficient is polynomial in \(u\) because the pullback is regular on the whole generic affine line and \(\eta\) has no pole at its generic base point. At \(u=\infty\) the resulting two-form has pole order \(2+\deg P\ge2\). But properness of \(X\) extends the rational map at the generic point of the smooth divisor \(u=\infty\), hence on a neighborhood of that point. If its image is in \(Y\), a regular form pulls back regularly. Otherwise use smooth local coordinates \(w,z\) at the image, with \(E=(w=0)\), and \(\Omega=a(w,z)\,dw/w\wedge dz\). At the source divisor the pullback of \(w\) is a power of its local uniformizer times a unit, so \(dw/w\) pulls back with at most a simple pole and \(z\) is regular. This contradicts the order at least two. This is a pullback of an **absolute** log form on the fixed ternary surface with right side 1; it is not a relative-form argument on a varying cubic surface.

Therefore the closure of the image is one \(k\)-defined curve \(C\) (not a point, as one polynomial really varies in \(u\)). The generic \(u\)-line gives a nonconstant map to its projective normalization after passing to the geometric generic field. It extends from the affine line to the projective line and is surjective, so the normalization is \(\mathbb P^1\), and there is exactly one geometric point lying over infinity: all finite parameters map into \(Y\), and every boundary point of the normalization has a preimage. There is at least one boundary point, since a positive-dimensional projective curve cannot lie in the affine \(Y\).

**The deck action is impossible on a one-pole rational curve.** The original \(A_i\) have coefficients fixed by \(\sigma\), so (1) intertwines this deck action with simultaneous scalar multiplication by \(\omega^{-1}\) on \(Y\). In particular the \(k\)-curve \(C\) is invariant under this scalar action. Its restriction is nonidentity, since this action has no fixed affine point on \(Y\); it lifts to an order-three automorphism on the normalization. A nontrivial order-three automorphism of \(\mathbb P^1\) in characteristic zero has two distinct fixed points. At most one is the unique point over infinity; the other would map to a fixed affine point of \(Y\), impossible. This finishes the proof.

For \(K=\overline{\mathbb Q}(t)\), the conclusion implies that a \(D\in\mathbb Q(t)^\times\) occurring in such a family is a rational constant times a cube in \(\mathbb Q(t)\): geometric cube implies all irreducible polynomial valuations are divisible by three, and one factors numerator and denominator over \(\mathbb Q\). This does not exclude the usual fixed scalar cubeclasses such as \(D=1\) or \(D=2\).

## 2. Application to a true fourth root moving against three polynomial ones

Take a fixed nonzero exact scalar \(T\), one genuinely moving fourth signed raw root \(W(t)\in\mathbb Q(t)\), and three signed pure-cubic raw roots polynomial in an independent parameter \(u\) over \(\mathbb Q(t)\). If
\[
 W(t)^3+A_1(u,t)^3+A_2(u,t)^3+A_3(u,t)^3=T
\]
and at least one of the other roots moves with \(u\), apply section 1 to \(D(t)=T-W(t)^3\). If \(D(t)\) were a geometric cube, the nonconstant rational functions \((W(t),d(t))\) would define a nonconstant map from \(\mathbb P^1\) into the smooth plane cubic \(W^3+d^3=T\), impossible. Thus **no such polynomial rectangular chart exists**, in any degree. The fixed nonzero \(T\) and moving \(W\) both matter; the standard one-parameter identities for fixed cubic sum do not contradict it. Absorbing fixed signs into the raw coordinates is exact for the pure cubic, so the assertion includes actual mixed-sign cuts.

There is also a useful consequence for rational, rather than polynomial, candidate charts. Suppose a prior characteristic-zero candidate family at this same nonzero \(T\) is rational over the one-variable function field and the generic curve is birationally parametrized. Its normalized ternary image has at least two geometric boundary points. Otherwise the unique point of infinity is rational over the base function field; a fractional linear change of parameter puts it at infinity and all coordinate functions become polynomials, forbidden above. It is the poles of the **image normalization** that count: the two domain poles of \(u+1/u\) do not certify two image places for a nonbirational representation. For a fixed bounded-complexity birational chart the distinct poles persist outside the usual finite specialization exceptions (which include degeneration of the specified birational inverse). When their specialized coefficient heights are polynomial, the [existing uniform two-pole divisor/unit bound](https://github.com/Su-long-ai/math/blob/main/notes/five-anchor-multipole-rational-curves.md) leaves only \(M^{o(1)}\) integral completions per actual nonexceptional \(W\) on the chart. Finitely many exceptional base parameters give only finitely many \(W\)-values because \(W(t)\) is nonconstant. This does not price an unbounded union of charts chosen record by record.

## 3. Scope against the current positive stock

The [fixed-prime five-root replacement statement](https://github.com/Su-long-ai/math/blob/83f574b1e6bdf750952956c1216ae0a837c5e76f/checkpoints/original-one-named-prime-and-five-root-switches.md) yields many actual triples at each of many different fixed fifth roots. It does not yield dependence on two algebraic parameters, nor one coefficient-uniform rational family over a varying fifth root. The distinction is essential: the [actual nonzero four-prefix diffuse fixture](support-nonzero-four-prefix-pair-obstruction.md) has many different real families, but within one it has only boundedly many completions after any additional raw root is fixed. The lemma above explains a broad obstruction to replacing that missing richness by a pure-polynomial rectangular model, without invoking a conjectural classification of individual polynomial three-cube identities.

For a fixed nonzero linear coefficient \(\kappa\) in \(f(x)=x^3+\kappa x\), division by \(d^3\) gives a genuinely varying coefficient \(\kappa/d^2\). The fixed log-form argument in section 1 then does not apply. In fact there are actual nonpure polynomial ternary families with varying \(D\), including the [moving singular pair-sum family](support-early-ternary-moment-curve.md); the early receiver already pays that special branch. No nonpure all-degree rectangular obstruction is asserted here.
