# Two-slope cubic carriers: exact cofactor reduction and a uniform spatial count

This concerns the **actual** nonzero exact-\(t\) rows and the cubic case of the [two-boundary](https://github.com/Su-long-ai/math/blob/20228363936d405a50e5ac5240575d23d4200ac0/notes/original-two-chord-surface-boundaries.md), [all-signed-head multi-slope](https://github.com/Su-long-ai/math/blob/f52f46fc42f7397adb0ceb32da0416cdcdc92eb7/notes/original-all-signed-head-local-slope-obstruction.md) residual. It is not an algebraic carrier supplier or a proof at arbitrary small excess.

Use the genuine \(j=x-y,\ k=u-v,\ G=f(x)-f(y),\ h=G-t=f(u)-f(v)\), where \(f(z)=z^3+\kappa z\). Set \(w=G/j=Q(x,y)\), \(s=h/k=Q(u,v)\). All scores and gaps are live and exact. For each signed upper head \(z=x\) or \(z=-y\), \(G=G_z(j)\), \(w=J^2-3zJ+3z^2+\kappa\) in the \(J\)-line slice.

**Conclusions.** On an irreducible parent surface \(F(J,K,G)=0\) of \(K\)-degree at most two, the residual at a fixed signed upper head has \(O_\epsilon(M^{1/6+\epsilon})\) physical completions per remaining bounded-degree factor. This improves the plane gap count by using the *actual* lower raw square-root lift. For an irreducible cubic containing both distinguished lines, outside a precisely described coefficient family the exponent improves to \(1/8\); hence \(O_\epsilon(nM^{1/8+\epsilon})\) physical rows at fixed \(t\) there. The exceptional cubic family is precisely of the form
\[
                   A j+C k=D+F_1 w+E s, \qquad ACEF_1\ne0.       \tag{1}
\]
Within it the additional invariant condition
\[
                    D^2+4t(AF_1-CE)=0                           \tag{2}
\]
is paid by a two-torsion count at \(M^{o(1)}n\) true rows. No bound at the \(M^{o(1)}n\) scale is claimed here for a general nonzero value of this invariant. All applications to a growing-degree parent use the polynomial factor budgets of the signed-head theorem.

## 1. The lower twofold cover is genuine over the rational slice

Take a fixed actual signed head \(z\), outside divisor-many exceptional heads, and a remaining absolutely irreducible bounded-degree slice curve \(C_z\) with sufficiently many true integral gap points. It is defined over \(\mathbb Q\) by the same Bézout and bounded-degree evaluation-minor argument as in the linked signed-head theorem. That theorem already pays all vertical or at-most-one-slope factors. Two slopes require \(K\)-degree at least two and total degree \(d\ge3\). Since the parent \(K\)-degree is at most two, the function field of \(C_z\) is a genuine quadratic extension of \(\mathbb Q(J)\).

On the true lower elliptic pencil \(f(U)-f(V)=h_z(J)=G_z(J)-t\) the Mordell–Weil group over \(\mathbb Q(J)\) is zero outside that same divisor-sized set and a bounded additional set of signed heads. This is exactly [the pure/nonpure fixed cubic pencil analysis in low-degree trace, §1](https://github.com/Su-long-ai/math/blob/88e86a2dd4619edc9d7fbc9b5e6dd83f06a832c6/notes/support-b09-low-degree-trace.md), applied to \(f(z)-t-f(z-J)\). If the cubic \(h_z\) is rationally reducible, its integer root \(r\mid t\) leaves two choices of \(z\) by \(G_z(r)=t\); singular cubic surfaces are only finitely many values of \(f(z)-t\). Their actual total cost is \(M^{o(1)}n\) by the unmarked complementary nonzero score divisor readout.

Now the actual lower sum \(S=U+V\) must satisfy
\[
                 S^2=(4h_z(J)/K-K^2-4\kappa)/3.                  \tag{3}
\]
If this square root were in \(\mathbb Q(C_z)\), its point \((U,V)\) would have trace zero in the quadratic extension. Its conjugate would be its inverse, \((-V,-U)\), because the constant-gap line through the flex \(O\) gives the inversion formula. Inversion fixes \(K=U-V\); consequently \(K\) would be rational over the \(J\) line, a contradiction. The twofold lift is therefore irreducible over \(\mathbb Q\) on the actual live open set. If it is geometrically split, two distinct geometric components are conjugate and every rational point lies in their bounded intersections, by Bézout. One cannot infer geometric irreducibility directly from the Mordell–Weil assertion over \(\mathbb Q(J)\). In the geometrically integral case, the affine raw curve in \((J,K,U,V)\) has degree at least \(2d\), by projecting linearly to its genuine gap curve of degree \(d\) and generic projection degree two. Its degree is at most \(3d\) by the cubic lower score equation and the constraint \(K=U-V\), and all coordinate heights are \(O(M)\). [Binyamini–Cluckers–Novikov, Theorem 2 (27)](https://arxiv.org/pdf/2302.04209) gives \(O(d^2M^{1/(2d)}(\log M)^C)\) integer points, uniformly in its coefficients. This proves the per-head claims and also justifies using \(M^{1/8}\) whenever \(d\ge4\). High-degree factors can already be paid at subpower each by the previous signed-head argument. For growing-degree parents the total bound is \(O_\epsilon(D_{\rm parent}^2 n M^{1/6+\epsilon})\), including the old small-slope deletions.

## 2. When can a cubic parent have a minimal \(d=3\) slice?

Homogenize using \(W\). The two distinguished lines are the coordinate axes of the two pairs \((J,G)\) and \((K,G-tW)\), respectively: because \(t\ne0\) these are independent projective coordinates. A cubic containing both lines has only bidegrees \((2,1),(1,2)\), and so in affine notation it has the form
\[
 c(J,G)K^2+
 [a(J,G)+d_1(J,G)(G-t)]K+
 (G-t)[b(J,G)+e(J,G)(G-t)],                                     \tag{4}
\]
where \(a,b\) are homogeneous binary quadratics and \(c,d_1,e\) are homogeneous binary linear forms. We may suppose the parent \(K\)-degree is two, since otherwise the old one-slope test pays. The primitive coefficients of (4) have only finitely many common zeros in the \((J,G)\) plane: a common curve component would be a common factor, contradictory to irreducibility. Each such common zero with \(J\ne0\) is attained by \(G_z(J)\) for at most two \(z\)'s. At \(J=0\) one necessarily has \(G_z(0)=0\), and the \(K^2\) coefficient has exactly order one there except at the bounded set \(c(1,3z^2+\kappa)=0\). Thus outside bounded signed heads the exact vertical gcd of the three substituted coefficients is \(J\), up to a scalar. The bounded exceptions again cost \(M^{o(1)}n\). A remaining irreducible \(K\)-quadratic slice consumes the whole \(K\)-degree after this gcd, so it is the full primitive slice, not a lower-total-degree factor of a hidden nonvertical polynomial.

Write the same five binary homogeneous forms as polynomials of \(w=G/J\) after stripping their homogeneous powers of \(J\). After division by \(J\) the primitive slice has \(K\) coefficients
\[
 c(w),\qquad J[a(w)+wd_1(w)]-t d_1(w),\qquad
 h_z(J)\{J[b(w)+we(w)]-t e(w)\}.
\]
Here \(w=J^2-3zJ+3z^2+\kappa\) has degree two. For the slice to have total degree three, \(c(w)\) must be constant, and the bracket in the constant term must be constant since the cubic \(h_z\) is monic. The top degrees of \(J\) times a polynomial in \(w\) and a polynomial in \(w\) have opposite parity, so they cannot cancel. Consequently \(b(w)+we(w)=0\) and \(e(w)\) is constant. The same parity degree comparison in the linear \(K\)-coefficient forces \(a(w)+wd_1(w)\) constant; \(d_1(w)\) may still be linear. Substitution into (4), then division by the live physical \(jk\), gives exactly (1). Conversely (1) produces that minimal cubic slice in the generic signed-head setting. If \(E=0\) or \(F_1=0\) the original polynomial has a coordinate factor; if \(A=0\) the opposite orientation has at most one slope; and the \(K\)-quadratic condition gives \(C\ne0\). This proves the asserted normal form of the only possible \(d=3\) residual, and \(d\ge4\) elsewhere. No rational coefficient normalization of the parent is used here. For the fixed-head two-torsion receiver below, all the required coefficients are recovered inside the one bounded-degree rational slice.

## 3. A fixed quadratic defect and a 2-torsion subfamily

For any fixed signed head \(z\) on (1), set \(W_0=AJ-D-F_1w\). The actual equation is \(C k^2+W_0 k-Eh_z=0\). Its quadratic discriminant is
\[
 \begin{split}
 \Delta_z(J)&=W_0^2+4CEh_z(J)=B_z(J)^2+Q_2(J),\\
 B_z(J)&=W_0-\frac{2CE}{F_1}J,\\
 Q_2(J)&=\left(\frac{4CE A}{F_1}-\frac{4C^2E^2}{F_1^2}\right)J^2
             -\frac{4CE D}{F_1}J-4CEt.
 \end{split}                                                     \tag{5}
\]
Thus the quadratic defect \(Q_2\) is independent of the actual head. Its discriminant is \((16C^2E^2/F_1^2)[D^2+4t(AF_1-CE)]\). Under switching the two actual chords, both \(t\) and \(AF_1-CE\) change sign, so the invariant is unchanged.

For (2), \(Q_2\) is a nonzero scalar times a square linear polynomial (constant allowed). This conclusion survives passage to the *primitive rational cubic slice* without assuming its parent equation had bounded-height rational coefficients: (5) can be reconstructed from that slice alone. Indeed write its normalized \(K\)-coefficients as \((C,W_0,-E h_z)\), homogeneous up to scale. The quartic discriminant and its leading square quadratic term \(W_0\) are then rational polynomial-height functions, \(F_1\) is read from the quadratic coefficient of \(W_0\ne0\), and \(A,D\) are read after recovering the known \(w(J)\). Thus the scaled square-defect property is meaningful and the required coefficients have polynomial height by the low-degree interpolation already used in the signed-head proof. This argument requires no global rational normalization of (1).

If \(\Delta_z\) is squarefree, the rational curve model \(Y^2=B_z(J)^2+\lambda L(J)^2\) is a genus-one curve embedded as an intersection of two quadrics using Veronese coordinates \((J^2:JZ:Z^2:Y)\). In this model the two defining pencil members are both rational rank three: the cone \(X_0X_2=X_1^2\), and the quadric \(Y^2-B_z(X)^2-\lambda L_{\mathrm{hom}}(X)^2=0\) with \(B_z,L_{\mathrm{hom}}\) linear in those coordinates. They are distinct, and the smoothness of the quartic gives a smooth intersection and simple pencil roots. Use the actual-point secant proof from [the two-quadric pencil decoder](https://github.com/Su-long-ai/math/blob/925eea65a57831cd76230039b0ea434c2a09f8b5/notes/support-quadratic-curvature-ratio-energy.md): the determinant of a pencil quadric through a rational secant is a rational square; the two rational singular pencil members give a cubic with rational 2-torsion, and each pencil value reads only boundedly many points on the curve from a fixed actual \(P_0\). The coefficients and points have polynomial height and [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) applies with a fixed polynomial height bound large enough for its coefficient thresholds. This gives subpower many actual \(J,k\) for each head, then the physical lower lift is bounded.

If the quartic is singular, its squarefree part has degree at most two, since the quartic leading coefficient in (5) is nonzero. A nonconstant squarefree quadratic is paid by the bounded-height binary quadratic norm count (clear denominators and use primitive ideal divisors plus bounded-degree unit packing), with the bounded zeros of the erased square factor treated separately. A constant square would split the \(K\)-quadratic over \(\mathbb Q(J)\), contrary to this remaining irreducible slice; a constant nonsquare yields no lift away from those bounded zeros. Thus this branch also costs subpower for each actual head.

The main two-slope case now has a concrete narrower obstruction in the cubic family: the moving quartic with fixed nonsquare quadratic defect (5). Obtaining a critical \(M^{o(1)}\) rather than a determinant power uniformly for these genuine simultaneous-lift points, or paying their aggregate without such a uniform estimate, is still open. This is distinct from the monomial slice receiver and does not assume the original robust inverse sieve only yields cubic carriers.

[Regression](../experiments/support-two-slope-cubic-cofactor.js) checks the full homogenized cubic substitution, the degree-three normalization, the head-independent square completion and its symmetric defect discriminant. These algebraic checks are separate from the original-root geometry and weighted counting scope.
