# Projective Hecke check for naked-resultant Mellin phases

**Proved independently of the [elementary quadratic Fourier bound](support-raw-quadric-resultant-paley-compression.md), with a complementary exact projective spectral statement.** The matrix \(\chi(R)\) on ordered distinct projective binary pairs has norm at most \(2p\), hence at most \(p\) on unordered pairs, including pairs with a point at infinity. For every nonprincipal multiplicative character \(\omega\), the corresponding operator for the naked \(R\) is, modulo explicit unit diagonal gap gauges, the sum of an **exact projective constant direction** and an operator of norm \(O(p)\). In the nonquadratic case the constant direction really has size \((p-1)\sqrt p\), but its entrywise amplitude is only \(O(p^{-1/2})\). The exact constant-direction computation is an independent check of the physical rank-one amplitude in the elementary inverse-frequency proof. This proof uses rank-one étale cohomology only in a fixed two-dimensional five-line arrangement.

Two additional original native fixtures below show that the new naked-resultant bounds do not substitute for the literal B09 multiplicative phase, even for arbitrary Mellin characters of the two bare resultants and both old row gauges.

## 1. The genuine kernel and one special eigenvalue

For \(X=(x,u),Y=(a,b)\) ordered distinct projective pairs, choose nonzero projective vector representatives and write \([x,a]\) for their bracket. Put
\[
 R(X,Y)=[x,a][x,b][u,a][u,b],\qquad
 \mathcal R(X,Y)=\frac{R(X,Y)}{[x,u]^2[a,b]^2}.
\]
On finite roots \(R\) is exactly the old \((x-a)(x-b)(u-a)(u-b)\). The normalized \(\mathcal R\) is independent of all projective representative choices and invariant under simultaneous \(\mathrm{PGL}_2(\mathbf F_p)\), even for nonquadratic \(\omega\). On the finite raw distinct-pair chart, passing from \(\omega(\mathcal R)\) to \(\omega(R)\) is just multiplication on its two sides by the unit gauges \(\omega((x-u)^2),\omega((a-b)^2)\). These are actual endpoint functions, not a twist on a new crossed edge. For \(\omega=\chi\) no gauge is needed. An entry with any true shared residue \(x=a,x=b,u=a,u=b\) is exactly zero. Neither side includes a repeated pair.

Take \(G=\mathrm{PGL}_2(\mathbf F_p)\) and the base ordered pair \((\infty,0)\). Its stabilizer is the split torus \(T\) of order \(p-1\). Its unordered stabilizer is \(H=N(T)\). In the relative matrix \(g=\begin{pmatrix}a&b\\c&d\end{pmatrix}\), the kernel vanishes if any of its entries is zero; otherwise the normalized kernel is
\[
 k_\omega(g)=\omega\left(\frac{abcd}{(ad-bc)^2}\right)
            =\omega\left(\frac{t}{(t-1)^2}\right),\qquad t=\frac{ad}{bc}.
\]
It is \(H\)-bi-invariant, and the ordered-pair operator annihilates the antisymmetric space; it is twice the unordered operator on the symmetric range. The unordered orbital algebra is commutative: all orbitals are symmetric (for disjoint pairs simultaneous exchange of the two ordered pairs preserves their cross-ratio; for one shared point use three-transitivity). An algebra all of whose matrices equal their transpose is commutative. Thus every irreducible representation has at most one \(H\)-fixed direction.

Let
\[
 J_\omega=\sum_{t\in\mathbf F_p\setminus\{0,1\}}\omega(t)\bar\omega^2(1-t).
\]
At the base pair, each fixed first target endpoint away from \(0,\infty\) sums over all permissible \(t\) on the other endpoint. The constant eigenvalue on **ordered** pairs is therefore exactly \((p-1)J_\omega\). The standard nonconstant single-slot-sum space has eigenvalue \(-2J_\omega\): for a zero-mean function \(\varphi\) on the projective line, fold \(\varphi(a)+\varphi(b)\) using that same one-endpoint sum. This space affords the Steinberg representation. The determinant character does not occur, since it is nontrivial on \(T\). As usual \(J_\chi=-1\), while \(|J_\omega|=\sqrt p\) if \(\omega\ne1,\chi\) (all three characters in the Jacobi–Gauss quotient are nonprincipal).

## 2. All other eigenvalues reduce to one five-line arrangement

For an irreducible character \(\pi\) in the symmetric range the eigenvalue is
\[
 \frac1{p-1}\sum_{g\in G} k_\omega(g)\operatorname{tr}\pi(g).
\]
Indeed the bi-\(H\) matrix coefficient operator acts only in its single \(H\)-fixed direction, so its trace gives this eigenvalue, with **ordered** counting. Normalize the lower-right matrix entry to one, let \(s=bc\), \(d_0=a-s\), and vary \(b,c\ne0\) at product \(s\). These representatives with fixed \(a,s\) are conjugate; the \(p-1\) copies cancel the denominator. The trace and determinant are \(a+1,d_0\), and
\[
 \lambda_\pi
 =\sum_{\substack{a,d_0\ne0\\a\ne d_0}}
 \omega\!\left(\frac{a(a-d_0)}{d_0^2}\right)
 \operatorname{tr}\pi\begin{pmatrix}a&a-d_0\\1&1\end{pmatrix}.
 \tag{1}
\]
The displayed representatives are never scalar, including at repeated eigenvalues.

Use the [odd \(\mathrm{PGL}_2\) character table, Bierbrauer Table 2](https://link.springer.com/content/pdf/10.1023/A%3A1022477413224.pdf#page=3). For a nontrivial split torus character \(\nu\) in the principal series, a split regular eigenpair \(\lambda,\mu\) gives trace \(\nu(\lambda/\mu)+\nu(\mu/\lambda)\), a nonsplit regular one gives zero, and a nonscalar Jordan one gives \(1\). Here \(a=\lambda+\mu-1\), \(d_0=\lambda\mu\), and \(a-d_0=-(\lambda-1)(\mu-1)\). Summing over ordered split eigenvalues therefore gives exactly the two-variable sum, including its diagonal (the latter equals the genuine Jordan summand). Terms with \(a=0\) or \(a=d_0\) vanish by zero extension. In \(x=\lambda-1,y=\mu-1\) variables, up to the harmless constant \(\omega(-1)\), the summand is
\[
 \omega(xy(x+y+1))\,
       (\nu\bar\omega^2)(x+1)\,(\bar\nu\bar\omega^2)(y+1).
 \tag{2}
\]
If the principal parameter is quadratic, the induced character here is the determinant plus twisted Steinberg; the determinant's Hecke trace vanishes, so the same calculation bounds the twisted Steinberg. The trivial principal parameter was already treated by the single-slot calculation, not by (2).

For a cuspidal constituent the nonsplit pair \((\lambda,\mu)=(\lambda,\lambda^p)\) supplies the opposite of \(\theta(\lambda)+\theta(\mu)\), where \(\theta\) is a nontrivial character of \(\mathbf F_{p^2}^\times\) trivial on \(\mathbf F_p^\times\) and not invariant under Frobenius. The split trace is zero and Jordan trace \(-1\), so extending the sum to \(\lambda\in\mathbf F_p^\times\) again gives exactly the true Jordan terms with the same sign. On \(\operatorname{Res}_{\mathbf F_{p^2}/\mathbf F_p}\mathbf A^1\), the sum is geometrically the identical five-line problem. Over the algebraic closure the Lang character sheaf of \(\theta\) has characters \((\theta,\bar\theta)\) on the two eigenvalue coordinates. To check this explicitly, the Lang map in split coordinates is \((v,w)\mapsto(w^p/v,v^p/w)\). Holding the second output at \(1\) gives the first cover \(v\mapsto v^{p^2-1}\), and the reversed restriction has character \(\theta^p=\bar\theta\). The factors \(\bar\omega^2(\lambda\mu)\) have the same prime-field twist on both split coordinates. The two-variable Galois descent thus does not replace the nonsplit trace by a split rational-point sum.

## 3. Clean extension: square-root in two geometric variables

Geometrically the five affine lines are \(x=0,\ y=0,\ x+y+1=0,\ x+1=0,\ y+1=0\). Their respective character monodromies in (2) are \(\omega,\omega,\omega,\nu\bar\omega^2,\bar\nu\bar\omega^2\), or the same with the Lang characters. Infinity has the inverse total monodromy \(\omega\). If the last two affine characters are trivial on one or both components, restore those lines away from the other divisors, at a cost \(O(p)\) in point values, then use the resulting smaller arrangement. For the quadratic kernel and nontrivial \(\nu\) no restoration occurs.

Blow up the two affine triple points \((-1,0),(0,-1)\) and the two points at infinity where parallel lines and infinity meet, whenever the triple is still present. Each corresponding exceptional monodromy is \(\nu\) or \(\bar\nu\), hence nontrivial. Remaining double crossings are ordinary simple normal crossings and require no additional blow-up. Thus every boundary component of the resulting proper smooth compactification has nontrivial tame inertia. Its rank-one lisse sheaf \(\mathcal L\) on the original affine complement is pure of weight zero (finite tame monodromy). If \(j\) denotes that open embedding, \(j_!\mathcal L=Rj_*\mathcal L\): at a normal crossing, the local punctured coordinates have rank-one tame factors and at least one nontrivial inertia character kills the entire stalk cohomology. Hence \(H_c^i=H^i\). Affine Artin vanishing and duality imply both vanish outside the middle degree two. The tame Euler characteristic formula ([Deligne in Illusie, Corollaries 2.7–2.8](https://www.numdam.org/article/AST_1981__82-83__161_0.pdf#page=10)) bounds the dimension of \(H_c^2\) by the ordinary affine arrangement Euler characteristic. For all five lines that Euler characteristic is
\[
 1-5+\sum_{\text{finite intersections }P}(m_P-1)=1-5+6=2.
\]
The smaller arrangements also have bounded Euler characteristic. The trace formula and Deligne's weights now give \(O(p)\) for (2), with the precise \(2p\) when all lines remain, and the same over the nonsplit rational structure. Thus the quadratic kernel has projective ordered norm at most \(2p\), and arbitrary nonprincipal \(\omega\) has such a bound after subtracting its **exact** constant eigendirection.

In ordered counting the rank-one constant entry is
\[
 \frac{(p-1)J_\omega}{p(p+1)}.
\]
Finite distinct-coordinate restriction is a compression. Reinsert the genuine gap gauges there for the naked \(\omega(R)\). Thus for original separately weighted actual Cartesian shores with largest ordered/unordered binary pair masses \(B_S,B_T\) (using the chosen convention) and total masses \(W_S,W_T\), the physical upper is
\[
 O(p\sqrt{B_SB_T})
  +\frac{(p-1)|J_\omega|}{p(p+1)}\sqrt{W_SW_T}.
\]
At fixed original \(p,t\), true raw injectivity reads the selected two physical roots from their moment, and the other exact nonzero score is lifted by the usual binary divisor. On the comparable old thick scales, \(N\gg p^{1+\alpha}\), this is a genuine relative power saving. The separable rank-one term is sharp in the complete nonquadratic projective matrix; it is not an apparent high norm caused by including raw diagonal states. Contrast the quadratic case, where the exact constant term is \(O(p^{-1})\) entrywise. Spurious zero raw-gap rows would give a separate large block, and are excluded throughout.

## 4. Two further native phase-transfer obstructions

Use the same original cubic and exact level as in the [corrected bit example](support-corrected-moment-literal-q-gauge-obstruction.md):
\[
 p=503,\quad c=249,\quad c'=254,\quad
 \kappa=-3985023,\quad t=-4008404988,
 \qquad R_c(s)=(4c+s,4c-s;\ c+2s,c-2s).
\]
Each following matrix uses two source rows \(R_{c'}(s)\) and two target rows \(R_c(s')\), a single original exact \(t\), and \(L_+=40,L_-=10\) on each actual marked edge. The replay checks the one common signed raw/score dictionary and all actual port flags, not just the final numerical holonomy.

* With source \(s=(2,61)\), target \(s'=(53,75)\), the two **literal bare resultant** matrices modulo \(503\) are
\[
 R_+=\begin{pmatrix}167&404\\489&436\end{pmatrix},
 \qquad R_-=\begin{pmatrix}454&202\\446&81\end{pmatrix}.
\]
Their multiplicative four-corner holonomies are each exactly \(1\) in the whole field, not merely squares. But the literal B09 \(Q\)-holonomy equals \(74\), a nonsquare, and its additive curl is \(424\). Hence **any** choices of two Mellin characters \(\omega_+,\omega_-\), their product on these two bare resultants, and arbitrary separable vertex gauges cannot give the literal B09 quadratic phase. Normalizing the two raw resultants by the actual endpoint gap squares adds only such gauges, so it does not evade the obstruction. If the same literal additive factor is kept on both sides it cancels; even if testing the ungauged old \(e_p(\xi H)\chi(Q)\) alone, its cycle holonomy is \(-e_p(424\xi)\ne1\).
* With source \(s=(1,22)\), target \(s'=(17,48)\), the **six** signs consisting of the two bare resultant quadratic signs and the four corrected-shore bits are constant along each row. The literal \(Q\)-holonomy is \(212\), a nonsquare, and its \(H\) curl is \(392\). Thus arbitrary recoding of these six signs, beyond products of the two bare Mellin characters, still cannot transfer the literal signed phase by old diagonal gauges.

This does not rule out more general coupled arithmetic phases, and these are not assertions that any of the universal naked or corrected upper bounds fails. They identify exactly why a lower for the original literal old phase is not automatically a lower for the newly diagonalized bare kernel.

[Projective spectrum replay](../experiments/verify_support_raw_mellin_projective_spectrum.js) checks both eigenvalue-coordinate reductions, including the nonsplit Jordan terms, and compares character decompositions to exact finite projective quadratic matrix traces through fourth order. It also checks arbitrary nonquadratic rank-one Jacobi amplitudes, split/nonsplit normalization, and the complex projective second trace in six prime fields. [Distinct actual phase fixtures](../experiments/verify_support_bare_resultant_literal_phase_obstructions.js) certify the two independent native rectangles. The unrestricted scalar eighth remains open.
