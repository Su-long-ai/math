# One true rational Vieta third sum reads an actual cubic matching lag

This is an integer receiver for the [actual matching energy](support-native-matching-pair-quotient-energy.md), complementary to the [primitive direction receiver](support-matching-lag-projective-direction.md) and the [pure native elliptic group probe](support-native-matching-kummer-group.md). It uses one intrinsic exact rational scalar per true physical lag. No short menu for this scalar on arbitrary original excess is claimed; reading it from the residues at a small selected subproduct is not justified.

Let \(f(x)=x^3+\kappa x\), with fixed integral \(\kappa\). Let \(P=(x,y)\), \(P'=(x',y')\) be two actual pairs from a positive physical matching, meaning distinct head and tail endpoints. Put \(t=f(x)+f(y)-f(x')-f(y')\ne0\), \(P-P'=g(p,q)\) with an integer \(g>0\) and coprime \(p,q\in\mathbb Z\), and let \(M_0=(M_x,M_y)=(P+P')/2\) be their actual midpoint. Write \(h=p+q\), \(d=p-q\), \(Q=p^2-pq+q^2=(h^2+3d^2)/4\), \(V=p^3+q^3=hQ\). The directions \(h=0\) or \(d=0\) are already paid at fixed \(t\) by the exact direction norm receiver after its quadratic-energy degenerate cut. If \(V\ne0\), define the **actual rational Vieta point**
\[
        R=M_0-3\,\frac{p^2 M_x+q^2 M_y}{V}(p,q),
        \qquad \ell=R_x+R_y .
\]
All these rational quantities have polynomial height on the original raw integers. They are obtained from the actual two matching edges, independently of the names of any moduli.

**Theorem.** Outside the already paid norm-degenerate slot from the direction receiver, a fixed actual \(t\ne0\) and a prescribed exact \(\ell\in\mathbb Q\) of polynomial height allow \(M^{o(1)}\) complete raw lag edges, uniformly including \(\ell=0\) and all fixed \(\kappa\). Consequently any adaptive list of \(J\) possible exact \(\ell\)'s for the second lag after exposing the first actual lag costs at most \(M^{o(1)} J m^2\) exact energy in a matching of \(m\) physical pairs. This does not count a list of residue values as exact rational values.

## 1. The actual Vieta identities and integer factors

Write \(L=M_x+M_y,\ C=M_x-M_y,\ W=pM_x^2+qM_y^2\). Direct substitution gives
\[
  2 Q\ell=-h(hL+3dC),\qquad
  t/g=3 W+\kappa h+g^2 hQ/4 .
  \tag{1}
\]
The first identity uses \(2Q-3(p^2+q^2)=-h^2\). The second follows by subtracting the two true cubic scores at midpoint offsets \(\pm g(p,q)/2\). In particular \(g\mid t\) by the actual integral score differences. Both \(2L,2C\) are integers.

Given \(\ell=A/E\) in lowest terms with \(E>0\), if \(A\ne0\) then \(h\mid 4Q A\) by the first equation. Because \((p,q)=1\), \((Q,h)\le3\); this follows by reducing \(Q\) modulo \(h\). Thus \(h\mid12A\), leaving subpower choices. For \(d\ne0\) eliminate \(C\) from (1) using
\[
 W=h(L^2+C^2)/4+dLC/2,\qquad hL+3dC=-2Q\ell/h .
\]
The exact result, with coefficients displayed for the later divisor tests, is
\[
 144 h E^2 d^2 W=(h^2+3d^2)
       [4h^2 E^2 L^2-4E^2\ell(3d^2-h^2)L+(h^2+3d^2)E^2\ell^2].
 \tag{2}
\]
The bracket is an integer. Multiplying the second identity in (1) by \(48h E^2d^2\) and using (2) therefore gives
\[
                         Q\mid144E^2(t/g-\kappa h),
 \tag{3}
\]
where \((Q,d)=1\) and \((Q,h)\le3\) justified the cancellation (reduce \(Q\) at \(p=q\) and \(p=-q\), respectively). For the nonzero residual in (3), first give \(g\mid t\) and \(h\mid12A\), then \(Q\) from a polynomial-height divisor list, and read \(d\) from \(4Q=h^2+3d^2\). This fixes the primitive exact direction, which has the previously verified subpower raw fibre.

## 2. Both zero cases are exact, and neither needs a genericity claim

If \(\ell=0\) then \(hL+3dC=0\). As \((h,d)\le2\), integrality of \(2L,2C\) implies \(4L/d\in\mathbb Z\). Equation (2) simplifies to \(W=hQ L^2/(9d^2)\), so
\[
                      t/g=h\left[\kappa+Q(g^2/4+L^2/(3d^2))\right].
\]
It follows that \(h\mid48t/g\), and, once \(h\) is given, \(Q\mid48(t/g-\kappa h)/h\), an integer. The latter is nonzero, since the \(Q\)-coefficient in the bracket is strictly positive. As before these divisor lists give the direction and then the actual lag.

In the remaining case \(\ell=A/E\ne0,\ t/g=\kappa h\), use \(W=-g^2hQ/12\) in (2). Rearranging gives
\[
                   h^2(2L+\ell)^2=3d^2(4\ell L-\ell^2-g^2 h^2).
\]
The first identity in (1), multiplied by \(2E\) and reduced modulo \(d\), shows \(h^2(2E L+A)\equiv0\bmod d\); thus
\[
                z=4E(2L+\ell)/d
\]
is an integer because \((h^2,d)\le4\). Substitute for \(L\); the remaining exact equation is
\[
                    h^2 z^2=24 A d z-48(3A^2+g^2 h^2 E^2).
 \tag{4}
\]
Its constant is nonzero and \(z\ne0\), so \(z\) comes from a fixed subpower divisor list given \(g,h,A,E\). Then \(d\) is read linearly from (4) and the actual lag follows again. This treats the nonpure exceptional linear score drift \(t/g=\kappa h\), including true examples, without a genericity deletion.

## 3. Exact relation to the same native group chart, and its limits

The scalar \(\ell\) has denominator supported on \(2Q\) by the first equality in (1). On the old inert bank \(q_0\equiv11\bmod12\) no such \(q_0\) divides \(Q\), by the irreducible Eisenstein norm form and the primitive \(p,q\). Thus \(\ell\bmod q_0\) is defined at all these factors, whether or not the full \(R\) chart is used. This allows the fixed-\(t\) matching class to co-bin one intrinsic rational \(\ell\)-coordinate on a small \(R_0\mid D\) at cost \(R_0\), rather than two unrelated elliptic points. In a rich \(t\) roster of width \(r_t\gg LR_0\) the co-bin has many **distinct exact rational** \(\ell\)'s there, by the theorem; it does not give equality over the rationals.

On a unit matching score class \(s\bmod D\) for pure cubes, \(R\) is the actual third point of the **native** line through the two points of \(E_s\) whenever \(g,V\) are units at the indicated prime. Indeed parametrize the line by \(M_0+\tau(p,q)\); the two roots \(\pm g/2\) reduce to the two known native points, and the sum of all three roots is \(-3(p^2M_x+q^2M_y)/V\). Thus \(P+P'=-R\) on the actual smooth native cubic with its flex origin at infinity (affine labels reduced from the actual integer data). More generally \(g\) may be nonunit provided \(v_{q_0}(t)>v_{q_0}(g)\): dividing the exact score difference by \(g\) makes the primitive line direction tangent at the common reduction, so both roots are then the double tangent point. On the disjoint head-tail unit chart \(V\) is still a unit in either case. In the secant case \(p+q\equiv0\) would give the same native ordinary sum and the same unit score, hence the same ordered raw pair despite \(g\) a unit. In the tangent case that direction would force \(x^2=y^2\bmod q_0\); positivity of the unit score \(s\ne0\bmod q_0\) excludes \(x=-y\), and the actual disjoint head/tail residue masks exclude \(x=y\). Therefore neither geometric case silently assumes a vertical phase unit where it might fail. At other factors the rational scalar is still defined but is not identified with a live secant group chart.

What is missing is a positive **few-exact-\(\ell\)** supplier or an overheight separation that reads this scalar from its actual native names before charging total score energy. Like the [direction receiver](support-matching-lag-projective-direction.md), this pays a genuine exact correlation of two lags, not a general modular birthday. Nothing above chooses the names independently of the matching or closes the arbitrary-set cubic bound.

[Finite regression](../experiments/check_support_native_matching_vieta_sum.js) checks the actual inverse midpoint and divisor formulas with 31,067 nontrivial real integer lag examples, including exact \(\ell=0\), a nonpure \(t/g=\kappa h\) example, and an actual reduction on the unit old Fermat curve.


## 4. The cofactor difference formula; one actual endpoint and the scalar suffice without a score lag

Let \(\mathcal Q(x,y)=x^2-xy+y^2\) be the genuine Eisenstein quadratic factor, with no \(\kappa\) term. There is a simpler exact physical expression for the Vieta scalar:
\[
          \ell=\frac{(u+v)\,[\mathcal Q(x',y')-\mathcal Q(x,y)]}
                             {\mathcal Q(u,v)}.                  \tag{5}
\]
In fact \(\mathcal Q(P')-\mathcal Q(P)=g^2Q-g[p(2x-y)+q(2y-x)]\). Substituting \(L=(x+y)-gh/2\) and \(C=(x-y)-gd/2\) in the first equation of (1) gives precisely (5). The two sign changes in (5) make the result symmetric under reversing the lag endpoints, as is required for a third point of the same line.

For a fixed complete actual \(P\), a prescribed exact \(\ell\) of polynomial height permits only \(L\) possible \(P'\), **without fixing \(t\)**, on \(u+v\ne0\). If \(\ell=A/E\ne0\), still \(h\mid12A\), and now the actual integer \(g\) must satisfy
\[
         \ell=g h-\frac{h[h L_P+3d C_P]}{2Q},
             \qquad L_P=x+y,\quad C_P=x-y .
\]
Thus \(Q\mid E h(hL_P+3d C_P)\). Once \(h\) is given, use the resultant of \(h^2+3d^2=4Q\) with \(E h(hL_P+3dC_P)\). It is nonzero since the quadratic has no real root and the constant term \(E h^2 L_P\) is nonzero. The polynomial-height divisor list for \(Q\) reads \(d\), and then the displayed equality reads \(g\). This includes \(d=0\). If \(\ell=0\), (5) gives \(\mathcal Q(P')=\mathcal Q(P)\), a fixed nonzero norm with \(L\) integer representations. No hypothetical bound on a varying elliptic family enters this alternative endpoint receiver.

The excluded case \(u+v=0\) cannot occur between distinct actual pairs **inside** the genuine unit score matching class modulo \(D\). They would have the same exact ordinary sum, hence the same unit native sum at every factor. The cubic pair score and that sum fix the unordered raw pair at every good characteristic, by \(4S=L_P^3+3L_P C_P^2+4\kappa L_P\). The actual disjoint head/tail masks fix the order, and genuine global raw isolation modulo \(D\) fixes both real roots. For a more general matching without those native constraints (5) may take the value zero on many anti-diagonal pairs; this case must not be silently incorporated into the fixed-endpoint zero receiver.
