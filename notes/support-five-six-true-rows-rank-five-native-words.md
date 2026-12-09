# Five and six true rows: separate rank-five models on the two original numerical words

**Still not the unrestricted scalar theorem.** On the same exact nonzero lag and its *own* prime at which the endpoints are read, extend the [three/four-row result](https://github.com/Su-long-ai/math/blob/3c39ddf3f010d001ea3da3c8743a3c025b1f88db/notes/support-three-four-true-rows-native-low-rank-kernel.md) to \(q=5,6\): if on a marked subgraph, for any \(q\) real rows their common selected columns obey one of at most \(m\ge1\) simultaneous pairs of numerical equations
\[
       \sum\alpha_r H_r=h,\qquad \sum c_r I_r=c,\qquad
                   \boldsymbol\alpha,\mathbf c\ne0 ,
\]
where the coefficients and right sides may be selected *after* the \(q\) upper rows, yet not read the lower quartet, the matched marked mass is
\[
                  \ll\mathcal L ((1+m)n^5)^{1/q} E_8^{1-1/q}.
\]
Thus the two words can each have independent latent column parameters of dimension \(q-1\) (up to **five**), with arbitrary row coefficients and row offsets, and still have the stated power-saving above the \(n^5\) scale. This concerns exact raw numerical values in the actual field, not their phases or approximate low rank. For five and six rows a further exceptional set beyond pairwise guards really is accounted for; no claim that all pairwise-good tuples work pointwise is needed.

## Necessary condition on any genuine surface

Use all the notation, strict domain, exclusions and pair counts in the linked theorem. On any hypothetical two-dimensional genuine lower fibre, take an active \(H\) pole at \(D=B_s\). Its residue is \(w=u_\ell\), for some \(\ell\), and \(\gamma=u_\ell-B_s\ne0\). The irreducible conic at that place and its quadratic over \(k(J)\), where \(k=\overline{\mathbf F}_p\), force
\[
           \sum c_r k_r W_r=0,\qquad \sum c_r k_r G_r W_r=0 ,
\]
with \(W_r=(J+j_r)(J+\gamma+k_r)(J(J+\gamma)-j_rk_r)\) monic. This step works for any fixed number of rows, since poles of the additive terms remain distinct. For this **same** \(\gamma\) in all rows, the leading four coefficients of \(W_r\) recover linearly
\[
               v_r=(1,j_r,k_r,C_r),\qquad C_r=j_r k_r(j_r+k_r).
\]
Explicitly the coefficient of \(J^3\) recovers \(j_r+k_r\) up to the fixed \(2\gamma\); the coefficient of \(J^2\) recovers \(2j_r+k_r\) using \(\gamma\ne0\); in the coefficient of \(J\) the only terms beyond constants and linear functions of \(j_r,k_r\) are \(-C_r\). Monicity supplies the constant coordinate. The resulting **necessary** two relations
\[
                \sum c_r k_r v_r=0,\qquad
                \sum c_r k_r G_r v_r=0                                      \tag{1}
\]
are independent of which pole and which \(\ell\) occurred. They involve only real upper rows, so they can be counted even before the two forecasts are chosen. On our good pairs the \(j_r\)'s and \(G_r\)'s are separately distinct, and \(j_r k_r(j_r+k_r)\ne0\).

## The cubic lift and its lack of live lines

Write \(\mathcal S\subset\mathbf A^3\) for the graph \(C=jk(j+k)\). **No affine line contained in \(\mathcal S\) passes through a live point** with \(j k(j+k)\ne0\). Indeed its \((j,k)\)-projection cannot be a point (the graph is single valued). For \(j\) variable, put \(k=mj+b\); then \(j(mj+b)((m+1)j+b)\) must be affine in \(j\), giving \(m(m+1)=0\) and \(b(2m+1)=0\), hence \(k=0\) or \(k=-j\). For \(j\) constant and \(k\) variable the coefficient of \(k^2\) is \(j\), so \(j=0\). In particular an affine line has at most three live points on the cubic surface unless it has none. The same statement holds in its affine chart for a projective line. Consequently any four live \(v_r\)'s with distinct \(j_r\) span vector-space dimension at least three.

A further essential fact: **pricing original rows is possible from a curve in \((j,k,G)\)-space**. Given a point with \(j k\ne0\), the equations \(a-y=j,\ f(a)-f(y)=G\) fix at most two possible \(a,y\); \(b-v=k,\ f(b)-f(v)=G\) similarly give at most two \(b,v\). The latter equality is precisely the original same-prime lag congruence. The two quadratics have nonzero leading coefficients \(3j,3k\). Thus the native raw-row preimage of any bounded-degree curve in this space has dimension at most one and bounded degree on the unit chart. A nonconstant physical raw coordinate on each curve component, with \(n\) possible values, cuts it in bounded degree. There are \(O(n)\) actual rows in this preimage; this does **not** presume a bound on the size of the difference alphabet.

## Which row tuples can admit (1)?

Let \(s\) be the number of nonzero terms \(c_r\); their weights \(a_r=c_r k_r\) are nonzero. For \(s\le4\) no pairwise-good support works: the two relations are independent when \(s\ge2\) since the \(G_r\)'s differ, and therefore the \(v_r\)'s span at most \(s-2\). For \(s=4\) this contradicts the no-line statement, for \(s=3\) monicity and distinct \(j_r\) exclude dimension one, and one or two terms are impossible.

Now \(s=5\) or \(6\). Freeze the first \(s-1\) physical rows in that support. For their \(4\times(s-1)\) matrix \(V=[v_1\ \cdots\ v_{s-1}]\) we have \(\operatorname{rank}V\ge3\). At a prospective distinct \(z=G_s\), eliminating \(v_s\) from (1) requires
\[
      (a_i(G_i-z))_{i<s}\in\ker V,\qquad
      [v_s]\in \mathbf P\!\left(V\,\operatorname{diag}((G_i-z)^{-1})\ker V\right).
\]
If the image is zero, there are no such rows. Otherwise, since \(\dim\ker V\le (s-1)-3\le2\), the projectivized image is a point or a line. On this projective point/line there are at most three permitted \(v_s=(1,j_s,k_s,C_s)\) by the preceding cubic-surface calculation. This remains so if the image dimension drops for some \(z\); if it lies in the hyperplane at infinity it contributes nothing.

For clarity the bounded-degree assertion is uniform in the frozen genuine rows. Choose a basis of the kernel (at most two fixed vectors); for \(z\ne G_i\), its images under \(V\operatorname{diag}((G_i-z)^{-1})\) have entries rational in \(z\) of bounding degree \(s-1\). Projectivize the combinations indexed by \(\mathbf P^0\) or \(\mathbf P^1\), omitting the common zero vector and the hyperplane at infinity. The constructible incidence in \((z,v_s)\) obtained by intersecting this image with the live cubic has uniformly bounded degree by elimination in fixed degrees. All its vertical fibres have uniformly bounded cardinality (at most three), so its closure has dimension at most one. Projection to \((G_s,j_s,k_s)\) and the genuine finite raw lift give only \(O(n)\) possible last rows, **per** fixed \(s-1\) anchors. These exceptions are independent of the chosen lower column and of the coefficients, and have been demonstrated on the true native prime. One cannot simply assume that the row-feature determinant is always nonzero.

Thus in a genuine bin of size \(N\), after the old bad pairs (at most \(O_q(b_{t,p}N^{q-2})\) ordered \(q\)-tuples), a further \(O_q(n N^{q-1})\) tuples can admit (1): choose the support positions, freeze its first \(s-1\) entries, charge the last as above, and fill the remaining \(q-s\) entries freely. On all other tuples every simultaneous pair of numerical equations has a bounded-degree genuine fibre of dimension at most one, because a surface would have produced (1). Their common columns number \(O(m n)\).

The normalized counting is important: after multiplying by \(N^2\), the further bad-tuples probability costs \(O(nN)\), **not** \(nN^2\). Summing with \(\sum N\le\mathcal L n^4\) and the \(\mathcal L n^5\) bad-pair budget yields \(\sum N^2\rho^q\ll\mathcal L(1+m)n^5\), then Hölder as before. At \(q=7\) the generic case of six rank-four anchors still gives a line, but six rank-three anchors can leave a plane; the above argument alone does not handle that case.
