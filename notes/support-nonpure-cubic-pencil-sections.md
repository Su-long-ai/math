# Non-pure cubic pencil: irreducibility alone kills all rational sections

This is a rational-section theorem on the actual signed triple surface. It is not the unrestricted scalar eighth bound, a modular rational-section theorem with the same hypothesis, or a treatment of genuinely two-sheeted covers.

Let \(\kappa,k\in\mathbb Q\), \(f(U)=U^3+\kappa U\), \(\kappa\ne0\), and \(h(z)=f(z)+k\). Let
\[
 S:\quad X^3+Y^3+Z'^3+\kappa(X+Y+Z')W^2=kW^3,\qquad Z'=-z
\]
in projective coordinates. Assume \(S\) is smooth.

**Theorem.** The elliptic curve \(E/\mathbb Q(z)\) given by \(f(X)+f(Y)=h(z)\), with origin \([1:-1:0]\) in its plane projective completion, has trivial Mordell–Weil group **if and only if** \(h\) is irreducible over \(\mathbb Q\). The geometric Mordell–Weil group \(E(\overline{\mathbb Q}(z))\) is torsion-free. No assumption of large cubic-surface Galois group is needed.

## 1. The elliptic surface and the rank reduction

In an algebraic closure take \(u^2=-\kappa/3\), \(a=f(u)=2\kappa u/3\). The surface is smooth at infinity; at a possible affine singularity each of its three coordinates equals \(u\) or \(-u\), so smoothness is exactly
\[
 k\notin\{\pm a,\pm3a\},\qquad
 C=4\kappa^3+27k^2\ne0,\quad C_2=4\kappa^3+3k^2\ne0.
\]
Blow up the three simple base points of the pencil \([z:W]\) on \(S\), namely \([1:-\zeta:0:0]\), \(\zeta^3=1\). This gives a geometrically rational elliptic surface. The rational exceptional curve is the zero section; the other two are conjugate sections. Only the rational point is a flex on the generic plane curve when \(\kappa\ne0\): at the other two the \(\kappa(X+Y)W^2\) term cuts the tangent with multiplicity two, not three.

The affine singular values of the plane curve \(f(X)+f(Y)=t\) are \(0,\pm2a\), by its two partial derivatives. At zero the line \(X+Y=0\) meets the smooth conic \(X^2-XY+Y^2+\kappa W^2=0\) transversely at two points. At each nonzero singular value there is one ordinary node on an irreducible cubic. To see irreducibility for nonzero \(t\), a possible line \(Y=mX+b\) forces \(m^3=-1\), then \(b=0\), then \(m=-1\) from the linear term, and hence \(t=0\). Vertical, horizontal and infinity lines do not help. The map \(z\mapsto h(z)\) is unramified above these values: a ramification point \(z=\pm u\) meeting a singular value would force one of the excluded \(k\)'s. The fibre at \(z=\infty\) is the smooth original boundary Fermat cubic, with the strict-transform interpretation. Thus there are exactly three \(I_2\)'s and six \(I_1\)'s, and no further reducible fibres. This model is relatively minimal; its two components at an \(I_2\) have self-intersection \(-2\) after blowing up the base points (the line contains the rational base point and the conic contains the other two).

Geometric \(\chi(\mathcal O)=1\). [Shioda, Theorems 1.1–1.2 and formula (1.12)](https://projecteuclid.org/journals/proceedings-of-the-japan-academy-series-a-mathematical-sciences/volume-65/issue-7/Mordell-Weil-lattices-and-Galois-representation-I/10.3792/pjaa.65.268.pdf) give the quotient by the trivial lattice and the height formula. At each \(I_2\) the contribution is at most \(1/2\), from the inverse of the nonidentity intersection matrix \((-2)\). A nonidentity section has nonnegative intersection with the zero section, and hence height at least \(2-3/2>0\). This proves geometric torsion-freeness.

For \(h\) irreducible, the nonidentity \(I_2\) components have one Galois orbit; the trivial lattice's invariant rank is three (that orbit, the fibre, and the zero section). Blowing up the three base points adds two invariant classes to \(\operatorname{Pic}(S_{\overline{\mathbb Q}})\): the rational exceptional and the sum of the two conjugates. Taking invariants of the quotient after tensoring with \(\mathbb Q\) is exact for this finite Galois action. Thus
\[
       \operatorname{rk} E(\mathbb Q(z))
       = \dim_{\mathbb Q}\bigl(\operatorname{Pic}(S_{\overline{\mathbb Q}})
                                  \otimes\mathbb Q\bigr)^{G_{\mathbb Q}}-1 .
\]
The action is finite since the 27 line classes generate the Picard group of rank seven (for the usual blowup description see [Bayer-Fluckiger–Serre, §7.1](https://www.college-de-france.fr/media/jean-pierre-serre/UPL2316338498645772903_Lines_on_cubic_surfaces___Elsevier.pdf)). A rational root \(\gamma\) of \(h\), on the other hand, already gives the nonidentity section \((X,Y)=(z,-\gamma)\). We can therefore assume \(h\) irreducible, in particular \(k\ne0\), in seeking the surface's invariant rank.

## 2. The remaining eighteen lines and two explicit cubic labels

There are three known families of three lines. In symmetric coordinates, fix one coordinate to \(\alpha W\), with \(f(\alpha)=k\), and cancel the other two. These comprise the nine obvious lines. In the \(z\)-pencil the only vertical lines are the three linear \(I_2\) components, so every other line can be graphed as \(X=v z+b W,\ Y=w z+dW\). Comparing coefficients gives
\[
 v^3+w^3=1,\quad v^2b+w^2d=0,\quad
 3(vb^2+wd^2)+\kappa(v+w-1)=0,\quad b^3+d^3+\kappa(b+d)=k.
\]
If one slope is zero this gives one of the six already known horizontal lines (use \(\kappa\ne0\)). Otherwise write \(H=v+w\), \(J=vw=(H^3-1)/(3H)\), \((b,d)=(\lambda w^2,-\lambda v^2)\). Then
\[
 \lambda^2=-\frac{\kappa H}{H^2+H+1},\qquad
 k=(w-v)\lambda\kappa\,\frac{(H+1)^3-2}{3(H^2+H+1)} .
\]
Squaring this last equation and using \((w-v)^2=(4-H^3)/(3H)\) gives the ninth-degree equation
\[
 \kappa^3(4-H^3)((H+1)^3-2)^2 + 27k^2(H^2+H+1)^3=0.       \tag{1}
\]
None of \(H=0,\ H^3=1,\ H^3=4,\ (H+1)^3=2\) solve it under the hypotheses (substitute, using \(C\ne0,\ \kappa k\ne0\)). Each root gives exactly two lines: the quadratic choices for the order of the two distinct slopes, with the sign of \(\lambda\) then fixed by \(k\).

For the symmetric direction at infinity \((v,w,-1)\), define
\[
 B=\frac{H(H-1)^2}{H^2+H+1}
   =-\frac{(\text{sum of direction coordinates})^3}
            {3(\text{product of direction coordinates})}.
\]
A direct polynomial identity gives
\[
 \frac{(4-H^3)((H+1)^3-2)^2}{(H^2+H+1)^3}=4-B(B+6)^2 .
\]
Thus the label \(B\) of any such line is a root of
\[
                   G(B)=B(B+6)^2-C/\kappa^3 .
\]
Its discriminant is \(-3^5 CC_2/\kappa^6\ne0\). For any one root \(B\), the three \(H\)'s solve \(H(H-1)^2-B(H^2+H+1)=0\), whose discriminant is \(-81 B k^2/\kappa^3\ne0\). These give six distinct lines for each \(B\). With the nine known lines this accounts for the usual 27.

## 3. Exact invariant Picard computation, not a transitivity assumption

Use the three symmetric coordinate axes and a root-label enumeration \(\{\alpha_1,\alpha_2,\alpha_3\}\). An unknown line meets each cancellation plane in one affine point: none of the corresponding pairwise direction sums is zero (otherwise one slope would be zero). Hence the line meets one known line from each of the three families. The three root labels it meets are **distinct**. For a fixed root \(\alpha\), its three known lines are the entire plane section \(X+Y+Z'=\alpha W\). An unknown line cannot meet two of them in distinct points without lying in that plane. It cannot pass through their common point either: the smooth tangent plane there is the plane they span, and contains all lines through the point. This proves distinctness. Consequently each unknown line has a permutation label \(\pi\), assigning the three roots to the three axes; for given \(B\) the six coordinate permutations act freely and transitively on its lines. The labeling by \((B,\pi)\) is equivariant for Galois, with the usual Galois action on the two root sets, and coordinate permutations act only by permuting the axes.

Let \(D\) be the hyperplane class. On the known nine lines the Gram matrix is the \(3\)-by-\(3\) rook adjacency matrix minus the identity: self-intersection \(-1\); intersection \(1\) for the same axis or the same root; \(0\) otherwise. Its eigenvalues are \(3,-3^4,0^4\). The span \(V\) contains \(D\) (sum of the three lines of any family), hence is nondegenerate by the Hodge index theorem and has rank five. Its \(D\)-orthogonal part is represented by the arrays with zero row and column sums; under Galois this is two copies of the standard two-dimensional root-permutation representation of \(h\). If \(h\) is irreducible, \(V^{G_{\mathbb Q}}\) is exactly the hyperplane line.

Let \(W_0=V^\perp\), dimension two. Every coordinate transposition acts by \(-1\) on it. To see this for \(X\leftrightarrow Y\), the unknown line and its swap lie in the plane \(X+Y=H(z-\gamma W)\), where \(\gamma=-(b+d)/H\). At \(z=\gamma W\), the cancellation makes \(h(\gamma)=0\), so the known vertical line \(X+Y=0,\ z=\gamma W\) is the third component of this plane section. The two complementary projections therefore sum to zero, and such projections span \(W_0\) since the 27 lines span the Picard group. Coordinate symmetry treats the other transpositions.

For a fixed assignment \(\pi_0\) choose the three lines \(L_{B,\pi_0}\). Their intersection arrays with the known lines are the same permutation matrix, so their projections to \(V\) are identical. The squared intersection of this projection is \(-1/3\): its hyperplane part contributes \(1/3\), and the permutation matrix minus the uniform \(1/3\) array has norm square \(2\) and is divided by the Gram eigenvalue \(-3\) on the zero-row/column space. Call the three remaining projections \(w_B\). They have square intersection \(-2/3\). Distinct \(L_{B,\pi_0}\) are skew: intersection one would give their projections product \(4/3\), contrary to Cauchy–Schwarz for the negative-definite \(W_0\). Thus the \(w_B\)'s have off-diagonal product \(1/3\), sum to zero, and span \(W_0\). By the coordinate-transposition calculation,
\[
        g(w_B)=\operatorname{sgn}(g|_{\{\alpha_i\}})\,w_{gB}.
\]
This identifies \(W_0\) as the standard representation on the three roots of \(G\), twisted by the discriminant character of \(h\).

Consequences over \(\mathbb Q\), for \(h\) irreducible:
* If \(G\) is irreducible, its rational standard representation is irreducible of dimension two (whether its group is \(C_3\) or \(S_3\)), so there are no invariants after twisting.
* If the irreducible \(h\) has group \(S_3\), split \(G\) has no twisted invariants either. For \(G\) with one rational root and a quadratic factor there is one invariant precisely when the quadratic field of that factor is the discriminant quadratic field of \(h\).
* If \(h\) has group \(C_3\) then the twist is trivial and a possible invariant requires a rational root of \(G\).

This goes beyond the simple sufficient case of transitivity on the 18 unknown lines. That case can be checked separately: for irreducible (1) the norm of the slope discriminant \((4-H^3)/(3H)\) has square class \(-C=\operatorname{disc}(h)\) (use the resultant with \(4-H^3\), which is \(3^{15}k^6\)). In particular irreducible (1) and \(S_3\) for \(h\) suffice for that transitivity. The explicit Picard result does not need it.

## 4. Neither exceptional invariant type is possible

Suppose a rational \(b\) is a root of \(G\), and set \(F(b)=b(b+6)^2-4\). Then \(k^2/\kappa^3=F(b)/27\); the discriminant of the leftover quadratic factor is \(-3b(b+8)\). Values \(b=0,-6,-8\) are excluded by \(CC_2\ne0\), and \(F(b)\ne0\) by \(k\ne0\).

For \(S_3\) on \(h\), equality of the two quadratic fields would make \(3(b+8)/\kappa\) a square. Using \(\kappa\equiv F(b)/27\) in square classes, this would give
\[
                        Y^2=(b+8)F(b).
\]
Set \(w=1/(b+8)\) and \(y=Y/(b+8)^2\); then \(y^2=(1-6w)^2-36w^3\), and \((12-36w,36y)\) lies on \(Y^2=X^3-432\). This last curve has only the two affine rational points \((12,\pm36)\): \(X=0\) is impossible, and \(r=(36+Y)/(6X),\,s=(36-Y)/(6X)\) give \(r^3+s^3=1\), so one of \(r,s\) is zero by the classical exponent-three Fermat theorem. Thus \(w=0\), impossible.

For \(C_3\) on \(h\), its discriminant \(-\kappa^3 b(b+6)^2\) is square. In this case the relevant square class includes the factor \(3\):
\[
                       Y^2=-3bF(b).
\]
Set \(t=1/b\), \(u=4t-12\), \(v=4Y/b^2\). Then \(v^2=3(u^3-480u-4048)\), with \(u+12\ne0\). One may use the [original Cremona tables, class 432a4](https://raw.githubusercontent.com/JohnCremona/ecdata/master/allcurves/allcurves.00000-09999#L1823) after \((u,v)\mapsto(3u,3v)\) for rank zero and torsion one. There is also an explicit check avoiding computational rank data. Set
\[
  R(u)=u-\frac{96}{u+12}-\frac{64}{(u+12)^2}.
\]
The point \((X,Y)=(R(u)/3,vR'(u)/9)\) satisfies \(Y^2=X^3-432\), by direct substitution. It must have \(X=12\), so \(U=u+12\) would satisfy \(U^3-48U^2-96U-64=0\). This monic cubic has no rational root by checking signed divisors of \(64\). Thus a cyclic \(h\) never has a rational \(B\)-label at all. For clarity, the alternative square class without the factor \(3\) in this cyclic branch would be a different curve and is not the required argument.

Therefore the invariant Picard rank is always one when \(h\) is irreducible. Together with §1 this proves the theorem.

## 5. Exact application and limitations

When \(k\) is a specified signed triple's true score on the one-sign integral depressed sector, reducibility of \(h\) is paid at the original scalar eighth scale. A rational root of this monic integer cubic is an integer, so \(k=f(\alpha)\) for an integer \(\alpha\), not necessarily an actual root or in the original interval. Fix two of the three actual roots which have the same original sign. Their same-sign score sum is nonzero. The third actual root and \(\alpha\), after odd reflection if needed, give two integers of fixed nonzero **difference** of \(f\)-values, with divisor-many completions; no bound on \(\alpha\)'s interval is used. Thus there are \(M^{o(1)}n^2\) such triples. Complete an original eight-term collision by choosing three of the remaining five actual roots and leaving an opposite-sign pair with a prescribed nonzero true difference, for \(M^{o(1)}n^5\) total. A genuine repeated root is already paid. The finitely many singular values \(k=\pm a,\pm3a\) are also paid by choosing two of the triple and solving for the third, then the same completion. This yields a no-menu exclusion of **rational degree-one projections to any physical coordinate** of these triple surfaces in the retained non-pure case, not an exclusion of arbitrary multisections. A rational point over a two-sheet extension would have trace zero; this only forces the anti-invariant condition, not nonexistence.

The finite-field situation should not be conflated with the rational theorem. At sufficiently good primes the same line algebra and fibre computation gives a Frobenius rank formula. Write \(o_h,o_G\) for the number of Frobenius orbits on the two sets of three roots, and \(o_\zeta=1\) if the nonidentity cube roots are conjugate, \(2\) otherwise. Let \(d\) be the invariant dimension of the standard \(G\)-representation twisted by the Frobenius sign on \(h\) (if the sign is \(+\), \(d=o_G-1\); if it is \(-\), \(d=1\) exactly when Frobenius acts as a transposition on \(G\)). Then the rank over \(\mathbb F_p(z)\) is \(o_h+o_\zeta+d-2\), from the same Picard and trivial-lattice invariants. For example \(\kappa=-9,k=1\) has rank zero over \(\mathbb Q(z)\), but \(h\) is irreducible at both \(5,17\) and the two finite ranks there are respectively 0 and 2. Absent an independently supplied simultaneous Frobenius condition, rational rank zero alone does not price a modular trace.

[Exact regression](../experiments/check_support_cubic_pencil_sections.py) verifies the line identities, arithmetic transformations, rational-root exclusion, and both finite Frobenius patterns. The main unrestricted scalar bound remains **OPEN**.
