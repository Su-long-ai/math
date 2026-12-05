# Singular and exceptional Freiman-ratio marks are named by one true chord

**Status.** For the same all-axis Freiman ratio on true directed cubic chord scores, the fixed-score cubic has a concrete Tate form. At its singular finite-field branch (and its exceptional linear-parameter branch) a prime satisfying the actual unshifted power test is already a divisor of one explicitly known nonzero integer from a single fixed true chord score. The reciprocal-orientation versions are the same. These are real named primes, with a genuine example, but their positivity cannot be forced by the subgroup Cauchy argument alone: an explicit large finite residue roster avoids every such branch and still supports many truly nontrivial power hits. Nothing here proves or disproves the unrestricted integer scalar estimate.

## 1. The exact fixed-score cubic and its singular values

Use actual scores \(a,b,c,e\) with \(a+e=b+c\), out-of-range positive integer \(K>\max |a|,|b|,|c|,|e|\), \(\rho_K(z)=(K+z)/(K-z)\), and
\[
              V=\frac{\rho_K(a)\rho_K(e)}
                        {\rho_K(b)\rho_K(c)}\quad (>0\ \text{over the reals}).
\]
The same calculation applies modulo an odd prime on the genuine unit chart. Fix \(a\) and write \((u,v,z)=(b,c,-e)\), hence \(u+v+z=a\). For a supplied \(V=w\), put \(C_0=\rho_K(a)/w\); then \(\rho_K(u)\rho_K(v)\rho_K(z)=C_0\). If \(C_0\ne -1\), comparing numerator and denominator yields
\[
 e_3=\lambda e_2+\lambda K^2-K^2 a,\qquad
 \lambda=K(C_0-1)/(C_0+1)
\]
for the elementary symmetric \(e_2,e_3\) of \(u,v,z\). Shift \(X=u-\lambda,\ Y=v-\lambda,\ Z=z-\lambda\). Their actual cubic is
\[
             X+Y+Z=S_0=a-3\lambda,\qquad
             XYZ=D_0=(\lambda-a)(K^2-\lambda^2).                 \tag{1}
\]
Here \(D_0\) is the cubic parameter, **not** an actual displacement axis.

If \(D_0\ne0\) and the characteristic is not \(2,3\), the only potential singularity is affine, at \(X=Y=Z=S_0/3\); the three distinct projective infinity points are smooth. Indeed at an affine singularity with product nonzero the three partial product cofactors must agree, forcing \(X=Y=Z\). Thus the singular criterion on this chart is \(S_0^3=27D_0\). Expansion reduces it to
\[
             a(a^2+27K^2)-9(a^2+3K^2)\lambda=0.
\]
When its denominator is a unit this means \(\lambda=\lambda_s(a)\), where
\[
 \lambda_s(a)=\frac{a(a^2+27K^2)}{9(a^2+3K^2)},\qquad
 w_s(a)=\frac{\rho_K(a)}{\rho_K(\lambda_s(a))}
       =\frac{\rho_K(a)}{\rho_{3K}(a)^3}.                        \tag{2}
\]
For the last identity \(9K(a^2+3K^2)\pm a(a^2+27K^2)=(3K\pm a)^3\). The numerator minus denominator of the indicated raw expression for \(w_s(a)\) is the nonzero integer \(16Ka^3\). For a nonzero real score \(a\) with \(|a|<K\), \(w_s(a)>0\) and \(w_s(a)\ne1\). The \(C_0=-1\) chart, equivalently \(w=-\rho_K(a)\), has no real solution with \(K\) as assumed, but may occur modulo \(q\); its equation is \(e_2=-K^2\), not a smooth or singular Tate cubic. The \(D_0=0\) branch with live factors has \(w=1\) and belongs to an original score axis; it is not counted as a nonprincipal root-of-unity mark.

For an odd physical prime \(q>3\) assume every indicated rational ratio reduces with nonzero numerator and denominator. A failure of a denominator involving \(a\) only may itself be named by the relevant nonzero integer \(a\), \(K\), \(K\pm a\), \(3K\pm a\), \(a^2+3K^2\), as applicable. On the remaining nontrivial chart, if \(V^k=1\bmod q\) and the \(a\)-anchored cubic is singular at \(q\), then
\[
                      q\mid\operatorname{num}(w_s(a)^k-1).
\]
If instead \(C_0=-1\), then \(q\mid\operatorname{num}((-\rho_K(a))^k-1)\). Both exact integers are nonzero: \(w_s(a)>0,\ w_s(a)\ne1\), and \(\rho_K(a)>0,\ \rho_K(a)\ne1\). They have polynomial height for fixed \(k\), \(K\) polynomially bounded. Thus at any bank of primes of fixed-power size, the list of genuine primes for these branches has \(O_k(1)\) names, **read after one true chord**, with no other score imposed. Changing to the opposite anchor sign merely inverts \(V\). A fixture below verifies this is a genuinely occurring branch of the native eight-root product, not a formal empty condition.

## 2. Exact fixed-score receiver, smooth and nodal, with all real exceptions

With exact \(V=w\) and \(a\) fixed, assume \(w\ne1\) on the real unit chart. Then \(C_0>0,\ \lambda\ne a,\ |\lambda|<K\), so \(D_0\ne0\). In the smooth case (1) is birational to
\[
                         y^2-S_0xy-D_0y=x^3
\]
by \(x=-D_0/Y,\ y=-D_0X/Y\). This is obtained by taking the projective flex \([X:Y:W]=[1:0:0]\) as origin in \(XY(S_0W-X-Y)=D_0W^3\). The point \((0,0)\) has exact rational order three, since its tangent \(y=0\) intersects with multiplicity three. The row scores and the supplied actual ratio have polynomial height, so the model height and the affine point heights are polynomial in \(M\) (logarithmic heights \(O(\log M)\)); one can complete the square and translate \(x\) to short Weierstrass form if desired. [Marta Dujella, Theorem 1.1 and Corollary 1.3](https://arxiv.org/pdf/2312.03655) therefore give \(M^{o(1)}\) possible rational points, over the fixed field \(\mathbb Q\). This does not use a variable-field torsion theorem.

In the actual singular case let \(m=S_0/3\ne0\), \(X=m+x\), \(Y=m+y\), \(Z=m-x-y\). The curve is \(xy(x+y)=-m(x^2+xy+y^2)\). Apart from the center \((x,y)=(0,0)\), \(t=x/y=A/B\) is finite and neither \(0\) nor \(-1\). Take coprime integers \(A,B\). The formulas
\[
 x=-m\frac{A^2+AB+B^2}{B(A+B)},\qquad
 y=-m\frac{A^2+AB+B^2}{A(A+B)}
\]
read the three scores. Choose a common bounded denominator \(Q_0\) clearing the actual fixed shifts \(\lambda,m\). Since the scores are integers, \(Q_0x,Q_0y\) are integers. The numerator \(A^2+AB+B^2\) is coprime to each of \(A,B,A+B\), and those factors are pairwise coprime, so each divides the fixed nonzero integer \(Q_0m\). The nodal receiver is also \(M^{o(1)}\), without a height bound for rational points on a singular curve being substituted for the integer argument. If \(w=1\), then \(\lambda=a\) and (1) is a union of three lines, exactly the old axis branches. The exact \(C_0=-1\) case on real positive ratios is absent, rather than folded into the nodal argument.

Thus any one exact live \(V\) and fixed one actual score \(a\) read divisor-many remaining actual scores and their true chord lifts. This alone pays \(Ln^2\) per exact nonidentity \(V\). In particular a positive stock with enough named primes on these exceptional branches at a common actual anchor would be globally paid: enumerate the bounded subsets of its two known name integers, recover \(V\) by rational reconstruction once the true product exceeds its polynomial-height determinant bound, and apply the fixed-score receiver. One can also use the author's larger globally fixed choice of \(K\) to recover the integer \(sdt\) directly from that exact \(V\). A bounded number of possible anchor locations (or a pigeonhole in a longer constant-length packet) is harmless. The **required positive stock is not supplied here**.

## 3. Why the bare power bootstrap cannot force these named branches

There is a concrete obstruction at the true score-residue level, stronger than a uniformly chosen unrelated scalar model. Fix a field of prime order \(q>3\) and unit \(d,K\) (here \(d\) is a genuine displacement). A true residue score row consists of \((g,g-d)\). On the actual product of such rows \((a,b;c,e)=(g,g-d;h,h-d)\), the real ratio reduces to \(V=X_d(g)/X_d(h)\), \(X_d(z)=\rho_K(z)/\rho_K(z-d)\). Remove the \(O(1)\) scores for which any of \(g,g-d\) is zero or hits the poles/zeros of \(\rho_K,\rho_{3K}\). Build a graph on the remaining scores \(g\) with forbidden edges \(g\ne h\) if \(h=d-g\), or if the singular condition or \(C_0=-1\) occurs at **any of the four real anchor roles** of their product. Positive anchor roles use \(V\), negative roles use \(V^{-1}\); hence the forbidden relation is symmetric under \((g,h)\) exchange.

This graph has degree at most 19, independently of \(k,q\). For fixed \(g\), the \(a=g,b=g-d\) anchor conditions each fix \(X_d(h)\), a nonconstant quadratic rational function, at one specified value with at most two \(h\)'s. For the two varying anchors the singular equalities reduce, respectively, to
\[
 X_d(g)=\frac{\rho_{3K}(h)^3}{\rho_K(h-d)},\qquad
 X_d(g)=\frac{\rho_K(h)}{\rho_{3K}(h-d)^3},
\]
nonconstant degree-at-most-four rational functions: a triple pole cannot be canceled by the other simple factor. The \(C_0=-1\) equalities for the varying anchors similarly give \(-1/\rho_K(h-d)\) and \(-\rho_K(h)\), at most one choice each. Including the reflected line gives \(2+2+4+4+2+2+1+1+1=19\). The graph excludes the \(q\)-candidate singular receipt; it does not assert that the irrational discriminants of their exact integer lifts factor.

Take a genuine common score roster \(T\) independent in this graph, with \(|T|\ge(q-O(1))/20\). Every off-diagonal element of \(T\times T\) is live in all three axes (the difference axis \(g-h\) is nonzero, the sum axis \(g+h-d\) is nonzero by independence), and its anchored cubic is smooth after every anchor choice. If \(k\) is a sufficiently large fixed integer and \(q=1\bmod k\), Cauchy on the **actual score-residue row product** and its unshifted \(X_d^k\) labels gives at least
\[
                      k|T|^2/(q-1)-|T|\gg kq
\]
off-diagonal \(V^k=1\) coincidences, none on the named special branches. This demonstrates explicitly why “all three axes are the same true ratio” plus the single bare subgroup occupancy cannot be invoked as a positive supplier of singular receipts. It can be realized on genuine, pairwise root-private residue rows when additionally \(q\equiv2\bmod3\): the cube map is bijective, so for any prescribed directed score and a proposed first root there is exactly one mate. Choose a subroster of at most \(q/12\) scores, still of positive linear size, and assign its two chords greedily. When assigning a chord, fewer than \(q/3+O(1)\) roots have been used, and each rules out at most two proposed first roots, so greedily disjoint roots exist. A fixed \(k\) coprime to 3 permits both prime progressions. This is a genuine local cubic field benchmark, not an arbitrary-cubic-integer-set construction at polynomial height.

[Regression](../experiments/check_support_freiman_singular_receipt.js): actual roots \((2,3,5,10;1,4,17,18)\), \(K=922\), scores \((-19,-875,-63,-919)\), \(q=23\), \(V\equiv2\) has order 11 and \(\lambda=\lambda_s\equiv10\). All original eight roots are distinct modulo \(q\), all four \(\rho_K\)'s are units, and no score displacement or sum axis vanishes. The separate residue graph test at \(q=1601,k=160\) constructs 296 genuine score rows, graph maximum degree 19, and 8,586 nontrivial unshifted power hits, all smooth in every anchor. It also realizes a 133-row subroster by pairwise disjoint true raw cube roots modulo 1601, preserving 1,672 such hits. That second test deliberately does not claim integer root lifts.
