# Level-adaptive rank-four and rank-five bilinear readouts on true cubic octets

**The original unrestricted eighth moment remains open.** This extends the [fixed full-rank crossed readout theorem](https://github.com/Su-long-ai/math/blob/4004e69d47de77069509f02645f9876b089f44c5/notes/support-original-full-rank-bilinear-cubic-octets.md). The full-rank fixed theorem is independent of the apex classification here. This successor allows an arbitrary different real readout at each *exact integer cubic level*, and also covers reads with a singular raw \(4\times4\) bilinear block when the augmented rank is still at least four. It does not allow an independently different readout for each individual quartet or earlier tuple.

As in the fixed proof, pass by the fixed integral affine change to \(f(x)=x^3+\kappa x\) on the inherited lattice of actual roots, \(F(u)=\sum_i f(u_i)\). A real affine change of coordinates preserves the augmented rank used below. Write \(N_s=\{u\in A^4:F(u)=s\}\), \(r_s=|N_s|\), \(T_8=\sum_s r_s^2\). For each exact \(s\) choose any real \(5\times5\) matrix \(M_s\) of rank at least four. The asserted absolute bound is
\[
 \#\{(u,v):u,v\in A^4,\ F(u)=F(v)=s,\ (u,1)^\mathsf{T}M_s(v,1)=0\}
                      \quad \text{summed over }s\quad \ll M^{o(1)} n^5.   \tag{1}
\]
For the conventional read \(u^\mathsf{T}B_s v+a_s\cdot u+b_s\cdot v=c_s\), the matrix is \(M_s=\begin{pmatrix}B_s&a_s\\b_s^\mathsf{T}&-c_s\end{pmatrix}\). Every invertible \(B_s\) is included, but it is not required.

Use the fixed theorem's global payment for same-shore raw \(u_i=\pm u_j\) or \(v_i=\pm v_j\), costing \(M^{o(1)}n^5\) on the original eight slots, and its geometric facts for \(N_s^\circ\): at most six level lines through any retained true quartet, and at most \(3n\) retained points on any real affine two-plane. These facts use no assumption about apex centers or signs. Also \(r_s\ll M^{o(1)}n^2\), \(\sum r_s=n^4\) and \(T_8\ll M^{o(1)}n^6\).

## 1. Rank five: no apex levels are needed

Here \(M_s\) is invertible. For an actual \(u\) and a real level line through it with direction \(D\ne0\), the two homogeneous vectors \((u,1)\) and \((D,0)\) are independent. Their images under \(M_s^\mathsf T\) define independent affine equations on \(v\) (including constants), and if jointly consistent, cut a real affine two-plane. Thus at most \(6\cdot3n\) original distinct targets for that source have whole incident level lines through it. Remove every such incidence and its transpose, via exactly the bounded-description geometric existence gate in the fixed theorem. It costs \(O(nr_s)\) here and needs no moving-apex energy deletion. For a full raw \(B_s\) and nonzero centered constant the same independence also follows directly from \(U^\mathsf{T}B_sV\ne0\) and \(D^\mathsf{T}B_sV=0\).

The remaining graph is \(K_{4,4}\)-free: four distinct collinear points on either physical shore determine a contained level line, and otherwise each side of a putative biclique spans dimension at least three after lifting. The two spans would be orthogonal in the nondegenerate five-dimensional bilinear form. The real three-coordinate projected monotone charts and the [same semialgebraic incidence theorem](https://arxiv.org/pdf/1407.5705v2#page=2) give \(O_\epsilon(r_s^{3/2+\epsilon}+nr_s)\) at this level. Allowing \(M_s\) to vary does not change any description complexity, since it is an externally fixed real parameter for this particular graph.

## 2. Finite apex: uniform price for all contained level lines through a moving real center

For any real apex \(z\), consider the union of all geometrically real affine lines through \(z\) contained in \(F=s\). If \(F(z)\ne s\) it is empty. We show it has \(O(n)\) retained actual quartets uniformly in \(z\) and \(s\), except a finite list of levels depending only on \(\kappa\). The level \(s=0\) is on the list. If all \(3z_i^2+\kappa=0\), the apex has each coordinate among the roots of one fixed quadratic; its possible scores form another finite list. One can prepay all those virtual levels once, at \(O(M^{o(1)}n^4)\), even when the readout varies at every \(s\).

For the other apexes let \(L_z(D)=\sum_i(3z_i^2+\kappa)D_i\ne0\) as a linear form and \(Q_z(D)=\sum_i z_iD_i^2\). Their line directions are in \(P(D)=\sum D_i^3=0,\ L_z=0,\ Q_z=0\). The cubic \(P|_{L_z=0}\) is nonzero: the Fermat cubic surface has only its 27 geometric lines, by the binary-cube Vandermonde argument in the fixed note, hence no plane. If \(Q_z|_{L_z=0}\ne0\), a positive-dimensional common component can only be a line or an irreducible conic.

**Irreducible conic excluded.** A geometrically irreducible residual conic common to the cubic and quadratic in this plane would leave one unique complementary linear factor of the real cubic; hence that Fermat line is real, and after permuting positions has \(D_1=-D_2,D_3=-D_4\). The containing plane then forces
\[
 z=(a,\sigma a,b,\tau b),\qquad \sigma,\tau\in\{\pm1\}.
\]
Put \(X=D_1+D_2,\ Y=D_3+D_4,\ R=D_1-D_2,\ S=D_3-D_4\), and \(A_*=3a^2+\kappa,\ B_*=3b^2+\kappa\). The tangent plane is \(A_*X+B_*Y=0\). If exactly one coefficient vanishes, the restricted Fermat cubic is a product of three geometric lines, so no irreducible conic is possible. Otherwise set \(Y=\lambda X\), \(\lambda=-A_*/B_*\ne0\). The restricted cubic is
\[
              \tfrac14 X\bigl((1+\lambda^3)X^2+3R^2+3\lambda S^2\bigr).
\]
If \(\lambda=-1\), it again splits into lines. In the remaining case compare the residual irreducible conic
\(K=(1+\lambda^3)X^2+3R^2+3\lambda S^2\) to the nonzero \(Q_z\) on the plane:
\[
 Q_z=\tfrac{a(1+\sigma)}4(X^2+R^2)+\tfrac{a(1-\sigma)}2XR
       +\tfrac{b(1+\tau)}4(\lambda^2X^2+S^2)
       +\tfrac{b(1-\tau)}2\lambda XS.
\]
Proportionality to \(K\) forces first \(a,b\ne0,\ \sigma=\tau=1\) (the squared coefficients are nonzero and the cross coefficients vanish), and then \(b=a\lambda\) from the squared \(R,S\) terms. The \(X^2\) coefficient would now be \(a(1+\lambda^3)/2\) in \(Q_z\), but \(a(1+\lambda^3)/6\) in the required multiple of \(K\). This is impossible as \(1+\lambda^3\ne0\). A geometrically reducible quadratic only supplies lines, not a new conic branch.

**When the tangent quadratic vanishes identically.** A diagonal rank at least three cannot vanish on a vector hyperplane of dimension three, as in the fixed proof. Thus at most two of the \(z_i\) are nonzero. If \(\kappa\ne0\), a zero raw coordinate has nonzero gradient coefficient \(\kappa\), so one can solve \(L_z=0\) there with arbitrary active coordinates; this contradicts quadratic vanishing unless \(z=0\), already at excluded \(s=0\). If \(\kappa=0\) and exactly two coordinates \(a,b\) are active, \(L_z\) eliminates one and the remaining quadratic coefficient is \(a(1+(a/b)^3)\); vanishing forces \(b=-a\) and \(s=0\). If exactly one coordinate is active, say \(z=(a,0,0,0)\), the tangent equation is \(D_1=0\). Any **actual** point on a contained level line through \(z\) therefore has \(u_1=a\) and \(u_2^3+u_3^3+u_4^3=0\). The last three are original transformed integer roots, not unconstrained real apex entries. Fermat's exponent-three theorem forces one to be zero, and the remaining pair is opposite, already excluded by true raw squared coincidences. The all-zero gradient was treated by fixed levels above.

Thus outside the fixed score list, real line directions through any finite apex either contribute no retained actual quartets or lie in finitely many real projective lines and finitely many further real points, with a uniform bound. Indeed remove common linear factors, use plane Bézout on the residual coprime factors, and note a nonreal common line has real points only at its intersection with its conjugate. A real projective line of directions sweeps one affine two-plane through the apex, costing at most \(3n\) retained actual points. A single direction sweeps one ordinary affine line, with at most \(n\) actual quartets by a nonconstant genuine coordinate. This proves the uniform \(O(n)\) apex-root cap.

## 3. Infinity apex: a fixed direction at this level

Fix a nonzero real direction \(D\) for this level. Unless \(P(D)=\sum D_i^3=0\), no level-contained parallel line exists. If exactly two coordinates are active then they are opposite and \(\sum_i D_i^2u_i=0\) forces a paid true raw opposite pair in every point of any such line. One active coordinate is impossible. For at least three active coordinates, fix a transversal slice \(u_i=0\) on one active coordinate, meeting each parallel affine line once. A line is contained at score \(s\) precisely when its transversal basepoint \(u\) satisfies
\[
 \langle u,D\rangle_D=0,\qquad
 3\langle u,u\rangle_D+\kappa\sum_j D_j=0,\qquad F(u)=s,\qquad
 \langle x,y\rangle_D=\sum_j D_j x_j y_j.                   \tag{2}
\]
On the two-dimensional space given by the transversal and its first equation, \(\langle u,u\rangle_D\) is the quadratic form of \(D^\perp/\langle D\rangle\), since \(D\) is isotropic for this diagonal form. If exactly three coordinates are active, that quotient has rank one and its radical is the inactive raw coordinate. The quadratic equation fixes the one active transverse coordinate up to two choices. On each, the score equation is a genuine cubic in the inactive coordinate, hence there are at most six parallel lines.

If four coordinates are active, the quotient form \(q\) is nondegenerate binary. When the constant \(-\kappa\sum D_j/3\) is zero, its zero set is two geometric lines through the origin. On either line the score equation cannot vanish identically for \(s\ne0\), simply by evaluating at the origin. There are again at most six basepoints. When that constant is nonzero, the affine quadric is an irreducible conic over \(\mathbb C\). If it shared a component with the score cubic in (2), the leading form of the latter in the transversal, \(\sum u_j^3\), would be divisible by \(q\). A nonzero complex isotropic \(R\) in the transversal then satisfies \(P(D)=P(R)=0,\ \sum D_j^2R_j=\sum D_jR_j^2=0\); hence \(D,R\) span a geometric Fermat line. Since \(D\) is real with all four coordinates active, the line's two cube-root ratios on \(D\) are real, so \(D\) has an opposite pairing. This forces \(\sum D_j=0\), contrary to the nonzero constant of the conic. Thus Bézout gives at most six basepoints in this case as well. Outside the fixed \(s=0\) layer there are at most six parallel score-level lines through any retained quartets in the prescribed infinity direction, and therefore only \(O(n)\) actual affected roots on this shore per \(s\). The direction is allowed to change with \(s\).

## 4. Rank four: projective reduction with moving apices, then original incidence

Factor the real matrix \(M_s\) as a nondegenerate bilinear pairing of two rank-four linear maps out of \(\mathbb R^5\), one for each shore. Their kernels are one-dimensional, each defining a projective apex, which may be finite or at infinity. Delete any affected true quartets of this level lying in a level-contained line through their finite apex or in their infinity direction. By the preceding lemmas this costs only \(O(nr_s)\) actual incidence mass at that particular level. A finite apex itself can be deleted as a single actual point. All exceptional score layers in the lemmas are the fixed list depending on \(\kappa\), not a moving list \(F(z_s)\) paid separately for every \(s\).

After projectivization in \(\mathbb P^3(\mathbb R)\), the literal original constraint is a point-plane incidence. Any projective fiber on a shore lifts to an affine line through that shore's finite apex or parallel to its infinity direction, hence contains at most three remaining true quartets. Any projective line lifts to a possibly empty affine two-plane in the original chart, hence contains at most \(3n\) retained actual quartets. The dual version of the same cap holds on the plane side. Apply [Rudnev’s projective point-plane theorem, Theorem 3](https://arxiv.org/pdf/1407.0426v5#page=4) in characteristic zero, exactly as in the fixed-centered case. This gives \(O(r_s^{3/2}+nr_s)\) after fixed multiplicities, not an incidence estimate in a different position model. Unlike §1, no semialgebraic edge bound is needed for the possibly deleted vertex population in this rank-four case.

Sum the costs for cases of rank five and four, with whichever matrix was actually supplied at each level, using \(\sum_s r_s^{3/2}\le n^2\sqrt{T_8}\ll M^{o(1)}n^5\), and absorb the small exponent in §1 as before. This proves (1), with no \(\sup_s M_s\) height assumption. No claim is made for augmented rank at most three or for matrices that change within one exact level.


## Remote arithmetic validation

[GitHub Actions 48809093433, job 150067354689](https://github.com/Su-long-ai/math/actions/runs/48809093433/job/150067354689), PASS at e830e989f4ebbdbf7cac1c028d5035e22a04e0bb. The same true 31-root mixed-sign stock and nonzero level \(s=138\) has literal rank-four reads with a finite repeated-coordinate apex and with an infinity apex. The finite apex has 32 actual regular quartets on its contained lines; the infinity fixture has one true parallel class. The regression checks the rank-four kernels and original edge equalities on both reads, 2,640 paired tangent-plane coefficient cases, and the purely integral one-active Fermat case. It retains the independent fixed-matrix regression as a separate earlier receipt.
