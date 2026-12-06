# Fifth-power bound for every source-adaptive affine test of the relative diagonals

**Unrestricted scalar eighth moment OPEN.** On the actual equal-level eight-root stock, one exact affine linear condition on the two relative diagonal entries, selected by the whole first row and independent of the opponent, always costs \(M^{o(1)}n^5\). Its normal and intercept may be arbitrary complex numbers. This strengthens the general affine-plane estimate and extends the ordinary relative-trace receiver. The new ingredient is a weighted bound for the degenerate pairs of *different* relative normals after rational reciprocal column scaling. This note does not make the positive stock supply such a test, especially not from a single late modular incidence.

## 1. Actual data and the statement

Use the same genuine four roots of \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and fixed \(f(x)=x^3+\kappa x\) as in [the projective-action note](https://github.com/Su-long-ai/math/blob/ed35c1e97304cbb410daf018cd0a7659669d8bea/notes/original-projective-action-and-mutual-splitting-banks.md). A true row has
\[
 C_F=\begin{pmatrix}h&k\\K&H\end{pmatrix},\quad
 h=x-y,\ k=v-w,\quad
 H=x^2+xy+y^2+\kappa,\ K=v^2+vw+w^2+\kappa,\quad \det C_F=s.
\]
The actual four-root orientation and the exact level \(s\) are unchanged. The inherited removal of \(s=0\), zero raw gaps and the ordinary resonance \(4s=h^3-k^3+4\kappa(h-k)\) costs \(Ln^5\), with \(L=M^{o(1)}\) allowed to change. Keep arbitrary nonnegative product row weights at most one and any subsequent edge subset thereof. Denote by \(U_s\) the mass on level \(s\) in the dominating common row pool, \(W=\sum_sU_s\le n^4\), \(T=\sum_sU_s^2\le Ln^6\); the last inequality uses the usual one-chord score bound \(U_s\le Ln^2\). In particular the statement applies directly to original product weights, and separately also to unweighted counts.

For each real source \(E\), let \((d_1,d_2)\) be the diagonal of \(\operatorname{adj}(C_E)C_F\) for target \(F\). Nominate \((c_E,e_E)\ne(0,0)\) and \(\alpha_E\), with no restriction on complex height or even rationality. Then the total weight of
\[
                    c_Ed_1+e_Ed_2=\alpha_E                         \tag{1}
\]
is \(O(Ln^5)\). A menu of \(J\) such affine tests costs \(O(LJn^5)\). This is a sharp-scale upper, not a positive transfer.

We use two established elementary inputs on the screened true rows: an exact affine matrix line, or one fixed projective correspondence \([C_F a]=b\) on \(\mathbb P^1\), holds at most \(L\) true rows (linked projective-action note); any affine matrix two-plane holds at most \(Ln\) true rows ([general affine-plane estimate](https://github.com/Su-long-ai/math/blob/5abcbcb5a771fd32ae7f11742e9a9a6e1e73fc36/notes/support-affine-plane-sharp-arithmetic-price.md)). Only the two-plane estimate costs \(n\). In particular, replacing it by a blanket \(L\) is false ([true sharp fixtures](https://github.com/Su-long-ai/math/blob/d5bd70aba32fc1afc0c3a53fb9ea58fa2098e084/notes/support-physical-affine-plane-counterexample.md)). The prior [ordinary trace price](https://github.com/Su-long-ai/math/blob/da627e60026a5c3289c7ceac43e68ec6c6016542/notes/support-adaptive-relative-trace-fifth-power.md) is the common-coefficient special case.

## 2. A uniform Möbius-curve receiver on actual opposite columns

Write \(U=h/K\) and \(V=k/H\) in projective notation. At fixed \(s\ne0\), any prescribed projectivity \(U=\phi(V)\) contains at most \(L\) true rows. The same holds for \(U\) or \(V\) prescribed. The latter two cases are individual projective correspondences, and a projectivity with fewer than three distinct attained values of either parameter reduces to these. Otherwise three actual rational correspondences determine its map over \(\mathbb Q\) with polynomial-height integer coefficients \(a,b,c,d\) and \(\Delta=ad-bc\ne0\); this follows from the three linear equations or the projective cross-ratio formula. This applies even if the map was nominated with arbitrary complex coefficients.

Write \(h=gx,K=gy\) with primitive \(x,y\in\mathbb Z\), \(g\ne0\). All arguments are homogeneous and allow a projective infinity. At an actual row, \(C_F\) has nonzero determinant and neither column is zero. The projective equation and the determinant equation are
\[
 (ch-aK)k+(dh-bK)H=0,\qquad hH-kK=s.
\]
Thus with \(Q=b y^2+(a-d)xy-cx^2\) the solution must have \(Q\ne0\). Indeed the first equation is a nonzero linear functional in \((H,k)\) (invertibility of the projectivity), so at determinant-zero for this two-by-two system it would be a nonzero multiple of the incompatible second one. Its unique solution is
\[
                H=\frac{s(ay-cx)}{gQ},\qquad
                k=\frac{s(dx-by)}{gQ}.
\]
The gcd of the two integer numerator forms \(ay-cx,dx-by\) divides \(\Delta\) since \(x,y\) are primitive. Integrality therefore gives \(gQ\mid s\Delta\). There are \(L\) choices for \(g,Q\) up to signs. A rank-two homogeneous binary quadratic at a prescribed nonzero level has \(L\) polynomial-height integer solutions by the uniform split divisor / quadratic ideal and unit argument of the linked trace note. In rank one, fixing \(Q\) restricts \((x,y)\) to at most two affine lines; on each of these for fixed \(g,Q\) all four actual entries are affine linear, so use the true line receiver. Rank zero is impossible. Bounded matrix-to-raw lifts do not change these estimates.

In particular, on any affine line of real or complex matrices of the form
\[
                   D_F=C_F\operatorname{diag}(\rho_F^{-1},\rho_F),
                         \qquad \rho_F\in\mathbb Q^\times ,
\]
there are at most \(L\) underlying true rows, regardless of how the scales vary. The two output-column projective directions are unchanged by scaling. As functions on the line they are constant or degree-one projectivities. If both vary one is a fixed Möbius function of the other. If either is constant, use the corresponding single-point receiver.

## 3. Rationally scaled parabolic graph

At fixed \(s\ne0\), assign each true row a rational scale \(\rho_E\ne0\) of uniformly polynomial height in \(M\), and let \(D_E\) be as in Section 2. Join distinct physical rows when
\[
             \operatorname{tr}(\operatorname{adj}(D_E)D_F)=\pm 2s.   \tag{2}
\]
We prove every nonadjacent distinct pair has at most \(L\) common neighbors and the clique number is at most \(L\), with no critical-height assumption.

### 3.1. Nonadjacent pair

Fix \(D_0,D_1\) nonadjacent (projective duplicate source matrices are adjacent) and one of the four choices of the two signs in (2). By flipping each fixed reference by a sign, which preserves determinant and output columns, assume both signs positive. Set \(P=D_0^{-1}D_1=\left(\begin{smallmatrix}u&w\\z&v\end{smallmatrix}\right)\in\mathrm{SL}_2(\mathbb Q)\). Then \(\operatorname{tr}P\ne\pm2\) and \(\eta=2-\operatorname{tr}P\ne0\). A common neighbor \(D\) satisfies that \(Z=D_0^{-1}D\) is determinant one of trace two. The identity would contradict the second positive trace constraint. Consequently \(Z-I\) is a nonzero rank-one nilpotent; with its rational null line given by a primitive pair \((x,y)\), the second trace constraint reads
\[
 Z=I+\frac{\eta}{q(x,y)}
       \binom{x}{y}(y,-x),\qquad
 q(x,y)=z x^2+(v-u)xy-wy^2\ne0.                                    \tag{3}
\]
This follows by taking the trace after multiplying by \(P^{-1}\). The discriminant of \(q\) is \((\operatorname{tr}P)^2-4\ne0\). The heights of \(D_0,D_1,D\) and of \(P,Z\) are polynomial; the primitive null line can be read from a nonzero column of \(Z-I\), so \(x,y\), and then the numerator and denominator of \(q(x,y)\), have polynomial height.

We show that any prime occurring in the numerator of \(q\) belongs to the support of one fixed nonzero polynomial-height integer depending on the references alone. Include the prime 2, all bad denominators of \(D_0,P,\eta\), the numerator of \(s\) and of \(\eta\), and the numerators of whichever of \(w,z,v-u,2(v-1),2(1-u)\) are nonzero. Outside this finite set \(D_0\) is invertible mod \(p\), all listed nonzero coefficients are units, and rational \(q\) is \(p\)-integral. For a row \((B,A_0)\) of \(D_0\), put \(\lambda=Bx+A_0 y\). Formula (3) gives its two entries in \(D\) as
\[
           \frac{Bq+\eta y\lambda}{q},\qquad
           \frac{A_0q-\eta x\lambda}{q}.
\]
Their product must be a genuine **integer**: on the top row it is \(hk\), on the bottom it is \(KH\), because reciprocal scaling cancels. Suppose now \(v_p(q)>0\).

* If \(xy\) is a unit, one of the two \(\lambda\)'s is a unit by invertibility of \(D_0\). The two numerators for that row are units, contradiction.
* If \(p\mid x\) and \(y\) is a unit, \(p\mid q\) forces \(w=0\) exactly. Here \(v-u\ne0\), since \(uv=1\) and otherwise \(\operatorname{tr}P=\pm2\). If \(x=0\) exactly this would give \(q=0\); otherwise \(v_p(q)=v_p(x)\). Choose a row with \(A_0\) a unit, so \(\lambda\) and the first numerator are units. In the second numerator the coefficient of \(xy\) is \(A_0(v-u-\eta)=2A_0(v-1)\), a unit: \(v=1\) would force \(u=1\). All other terms are divisible by \(x^2\). The product thus has valuation \(v_p(x)<2v_p(q)\) before division by \(q^2\), contradiction.
* If \(p\mid y\) and \(x\) is a unit, similarly \(z=0\), \(v_p(q)=v_p(y)\) (an exact \(y=0\) here would give \(q=0\)), and choose a row with \(B\) a unit. The second numerator is a unit, while the first has leading term \(B(v-u+\eta)xy=2B(1-u)xy\) and therefore valuation \(v_p(y)<2v_p(q)\).

This covers primitive \((x,y)\), including the coordinate directions. Clearing the fixed denominators in \(q\) does not change the conclusion. The number of nonzero polynomial-height integral values with support in the primes of one fixed polynomial-height integer is \(L\): for any fixed \(\epsilon>0\) use Rankin with exponent \(\epsilon\) and the Euler product over that support, which is \(M^{o(1)}\) since the number of such primes is \(O(\log M/\log\log M)\). For each value, the nonsingular binary norm for \(q\) gives \(L\) primitive pairs. Formula (3) fixes \(D\) from that pair. A fixed \(D\) determines one fixed output-column direction of the true \(C_F\), and therefore gives at most \(L\) physical rows even if several different allowed scales lead to the same matrix. This proves the common-neighbor bound.

### 3.2. Clique

Use the symmetric form \(B(D,D')=(2s)^{-1}\operatorname{tr}(\operatorname{adj}(D)D')\), of rank four with \(B(D,D)=1\). Projectively duplicate matrices differ by at most sign, and each such projective class has at most \(L\) physical rows by an exact output direction. For distinct projective vertices in a clique the pairings are signs. If no triangle has sign product \(+1\), switch signs at vertices so all off-diagonal signs are \(-1\). For example make one vertex have only negative incident signs, after which every other edge is negative by the triangle condition. For \(\ell\ge3\) vertices the resulting Gram \(2I-J\) has rank \(\ell\), hence \(\ell\le4\).

If some triangle has sign product \(+1\), switch its signs so all three pairings are \(+1\). Normalize its first point by left multiplication to \(I\). The two differences from \(I\) are traceless rank-one nilpotents whose product has trace zero, so they are proportional. Indeed put one in Jordan form: the trace-of-product condition forces the lower-left entry of the other to vanish and its nilpotent trace and determinant force both diagonals zero. Thus the triangle is three distinct points on an affine line. A further vertex pairs to signs with all three; a nonconstant linear function on the line cannot take just two values on three distinct points, so after sign switch the three pairings are \(+1\). Apply the same nilpotent argument to put the vertex on the very same line. Section 2 bounds the actual line's entire support by \(L\), including possible projective duplicates and opposite signs. This proves the clique bound.

### 3.3. Weighted edge bound

For weights \(0\le w_i\le1\) with total \(U\), write \(D_i=\sum_{j\sim i}w_j\). Weighted Turán / Motzkin–Straus on each neighborhood gives at least \(D_i^2/\omega-D_i\) ordered distinct nonadjacent weight there, where \(\omega\ll L\) is a bound for the clique number. Sum with weights \(w_i\); any nonadjacent pair has at most \(L\) common centers. Hence
\[
 \omega^{-1}\sum_i w_iD_i^2
       \le L U^2+\sum_iw_iD_i\le (L+1)U^2 .
\]
Weighted Cauchy–Schwarz gives ordered edge weight \(\sum w_iD_i\le L U^{3/2}\). The weighted Turán statement follows, for instance, by mass merging on nonadjacent vertices until supported on a clique; its hypotheses are only nonnegative weights. No graph regularization or product-weight change is used.

## 4. Degenerate normals and restoring the original cost

If all targets actually satisfying a source's test (1) have the same pair \((d_1,d_2)\), then two independent exact affine equations are available at that source, and read an affine two-plane of at most \(Ln\) physical targets. Pay \(LnW\). Otherwise two real targets force \([c_E:e_E]\in\mathbb P^1(\mathbb Q)\) at polynomial height by their nonzero integer diagonal difference. This holds without any assumptions on the originally nominated constants; unattained tests are irrelevant. After scaling the pair the common right side is also rational of polynomial height, since attained. This is a proof of the actual height reduction, not an imposed forecast restriction.

The determinant polar form is \(\mathcal B(A,B)=\operatorname{tr}(\operatorname{adj}(A)B)\). In this form the normal of (1) is \(A_E=C_E\operatorname{diag}(e_E,c_E)\). As in the homogeneous argument, any projective normal is represented by at most \(L\) physical rows: a nonzero block pins the exact projective direction of a column of \(C_E\). For two independent normal vectors, the direction of the simultaneous affine two-plane has nonsingular determinant form exactly when their polar Gram has nonzero determinant. In that case completing squares and the uniform binary norm bound give at most \(L\) real targets, including norm zero (two lines over the algebraic closure). Heights are polynomial from the attained data, or by using actual coordinate projections.

For \(c_Ee_Ec_{E'}e_{E'}\ne0\), put \(r_E=c_E/e_E\), \(r_{E'}=c_{E'}/e_{E'}\); write \((u,v)\) for the diagonal of \(\operatorname{adj}(C_E)C_{E'}\). Gram degeneracy means
\[
           (r_E u+r_{E'}v)^2=4s^2 r_Er_{E'}.                        \tag{4}
\]
Thus \(r_E,r_{E'}\) are in the same rational squareclass; express them as \(d\rho_E^2,d\rho_{E'}^2\) with \(d\) the signed squarefree integral representative. Polynomial-height \(r\) gives polynomial-height \(d,\rho\). Now (4) is exactly (2), since the scaled relative trace is \(u\rho_E/\rho_{E'}+v\rho_{E'}/\rho_E\). Section 3 bounds the weighted degenerate pairs by \(L\sum_dU_{s,d}^{3/2}\le LU_s^{3/2}\). Parallel/same normals are paid separately at weighted cost \(LU_s\) with at most \(U_s\) target mass per pair.

If both normals have the same single nonzero block, two independent tests fix the entire corresponding true target column, costing \(L\) targets by its projective direction. In the remaining single-block case, for instance \(c_E=0\) but \(c_{E'}\ne0\), Gram degeneracy requires \(v=0\); this fixes \([C_{E'}(0,1)^t]=[C_E(1,0)^t]\). For \(e_E=0\) and \(e_{E'}\ne0\), it requires \(u=0\), likewise a single correspondence. The zero-block cases with the roles interchanged are identical. These degenerate pairs have at most \(L\) partners per first row, so are also within the \(LU_s^{3/2}\) bound: when \(U_s<1\), use the trivial \(U_s^2\) instead of \(LU_s\).

Let \(I_s\) be the remaining matching weighted incidence after the single-diagonal-pair tests were paid. Two nonparallel degenerate normals have at most \(Ln\) common targets by the true affine two-plane bound. Apply target-side Cauchy–Schwarz and restore every genuine level:
\[
 \begin{aligned}
 I_s^2&\le L U_s\big(U_s^2+nU_s^{3/2}\big),\\
 \sum_s I_s
   &\le L\left(\sqrt{WT}+\sqrt n\,W^{3/4}T^{1/4}\right)
    \le Ln^5 .
 \end{aligned}
\]
The second line uses \(\sum_s U_s^{3/2}\le\sqrt{WT}\) and \(\sum_s U_s^{5/4}\le W^{3/4}T^{1/4}\). Both sides use \(W\le n^4,T\le Ln^6\). All exceptional cost, including the exact one-diagonal-pair case, is already \(\le Ln^5\).

**Scope.** The affine test may depend on the entire real first row and on its exact level. The opponent is not part of the forecast. The bound does not turn existential residue directions, fitted coefficients that see both shores, or a long record-dependent CRT menu into a short exact forecast. The method uses both actual integer row products after scaling; an abstract family of determinant matrices over a finite field does not have the arithmetic restriction in Section 3.1.
