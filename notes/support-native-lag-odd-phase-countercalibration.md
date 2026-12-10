# An arbitrarily thick true native table: scalar whole-lag excess does not force an odd literal mode

**The unrestricted scalar eighth moment remains open.** This provides a physical countercalibration to a proposed implication, not an upper bound on an arbitrary \(T_8\) stock. At arbitrarily large genuine superlinear primes, a signed/reflected exact \(C=2\) table has positive original four-chord weights and whole-lag \(c_t\) above its own original self by a power. Nonetheless **every** additive-twisted odd multiplicative character of the canonical \(I\) vanishes on the same symmetric live table. The exact mode obstruction is the [known raw involution](../checkpoints/original-true-two-scale-large-prime-cotag-and-literal-crt-signs.md); what is shown here is that ordinary scalar excess and this obstruction actually coexist on a thick honest table, not just on an abstract weight model.

## 1. A large one-prime no-alias true chart

Let \(p\equiv11\pmod{12}\) be a sufficiently large prime. Cubes are bijections on \(\mathbb F_p\). Use \(f(x)=x^3\) and the explicit Mahler chart already used for the [same-native two-mark calibration](https://github.com/Su-long-ai/math/blob/93cc639b099cd71d42f818bcaf064610731e8a61/experiments/support_reflected_native_two_literal_gap_words.py):
\[
 L=a^3-b^3,\quad w=6L^2,\quad
 E=(x,y,X,Y)=(w+1,6aL,w-1,6bL).
\]
It has the true identity \(x^3-y^3-X^3+Y^3=2\), and \(X=x-2\). In \(\mathbb F_p^2\) exclude \(L=0\), the raw zero/duplicate/opposite-alias conditions within one row, \(G=x^3-y^3\in\{0,1,2\}\), and zero gaps \(j=x-y\), \(r=X-Y\) or \(j=\pm r\). These are fixed, nonzero polynomial conditions and cost \(O(p)\) parameter pairs; for the raw same-pair squares the sums and differences follow explicitly from \(x-X=2\), \(x+X=12L^2\), and \(y\pm Y=6L(a\pm b)\). Thus there is a \(G\)-bin of \(\gg p\) good parameters.

In that one bin, any one given raw coordinate residue or its sign is shared by only \(O(1)\) parameter pairs. Indeed \(G\) and \(G-2\) read the partner score uniquely by cubic bijectivity. From \(x\) or \(X\) we obtain \(L^2\), at most two \(L\)'s, then from \(y\) or \(Y\) the corresponding parameter \(a\) or \(b\), and finally the other from \(a^3-b^3=L\). Signed raw and score aliases therefore define a bounded-degree exclusion graph on the whole bin.

Use the **fixed lower reflection** \((x,y,-Y,-X)\) for both rows in this first cohort. It preserves actual chord scores and gaps and does not add negative raw names to the physical palette. For a fixed source \(E\), all but \(O(1)\) target parameters in the same \(G\)-bin give live \(H'\) on this actual fixed chart. Indeed for target \(F=(u,v,U,V)\) with \(U=u-2\), the denominator factors are differences of \(u+V\) and \(u+v\) from source constants. Fixing either makes the known signed score a one-variable cubic of leading coefficient \(2\), so gives \(O(1)\) targets. The scalar numerator factor \(C'\) uses \(u^3+V^3=u^3+(u-2)^3-(G-2)\), another such cubic. The remaining numerator is
\[
  (x-u)(y-v)-(Y-V)(X-U)
     =(x-u)\big((y-Y)-(v-V)\big).
\]
The first factor is handled by raw isolation. For a fixed second-head difference \(d=v-V\), the two exact scores modulo \(p\) imply
\[
  (u-1)^2-\frac d2(v-d/2)^2=d^3/24,\qquad u^3-v^3=G .
\]
If \(d=0\) then \(u=1\). Otherwise the displayed conic is nonsingular and irreducible, and the projective diagonal cubic with \(G\ne0\) is smooth and geometrically irreducible. Bézout gives at most six target pairs, and the raw-parameter decoding above is bounded. No generic empirical hypothesis enters.

### The canonical \(I\) failure also has bounded degree on this chart

The only additional factor not already a unit from the unary gates is \(jk-rs\), where \(k,s\) are the target's two gaps. At fixed source its failure fixes a ratio \(k/s=\lambda\in\mathbb F_p^\times\setminus\{1\}\). Writing \(s\) for the target gap, the conditions in raw target coordinates are
\[
 u^3-(u-\lambda s)^3=G,\qquad
 (u-2)^3-(u-2-s)^3=G-2.
\]
They have no common positive-dimensional component, even over the algebraic closure. Such a component would have a point at infinity. If its projective \(s\)-coordinate is nonzero, \(u/s\) is a root of \(3z^2-3z+1\) and also \(\lambda\) times one of those roots. Thus either \(\lambda=1\) or \(\lambda^2-\lambda+1=0\). The latter has no root in \(\mathbb F_p\) for \(p\equiv2\bmod3\), and the former was excluded. At the only other possible infinity point \(s/u\to0\), the first equation forces the local expansion
\[
 s=\frac{G}{3\lambda u^2}(1+O(u^{-3})).
\]
Here the big-\(O\)'s refer to order at a place on the projective normalization, not an analytic approximation over \(\mathbb F_p\). Substitution in the second equation gives \(G/\lambda\,(1-4/u+O(u^{-2}))\). Equality to the constant \(G-2\) first forces equality of constant terms, then contradicts the nonzero coefficient \(-4G/\lambda\). Hence there are at most nine affine candidates by Bézout. This prices the genuine unit failure without selecting on the finite-field sign.

One may also forbid repeated residue ratios \(j/r\) between different rows at bounded price, although the operator below does not need this restriction. The two directed compatibility degrees are bounded since \(H'\) liveness and \(jk-rs\ne0\) are symmetric as predicates. Delete all conflicts by greedy selection to keep \(\gg p\) mutually compatible row residues. Fix any \(0<\alpha<1\), and take \(m=\lfloor p^\alpha\rfloor\) such rows, so the genuine physical alphabet below has \(n=4m\) and \(p\asymp n^{1/\alpha}\). Lift the parameters to positive integers with \(a>b\) and the same residues, making all exact first chord scores distinct. This is possible with polynomial height: for each fixed \(b\), the first score is a nonconstant polynomial of degree 18 in \(a\), hence each previous score forbids at most 18 integer lifts \(a\); choose among \(O(m)\) multiples of \(p\) added to its residue. All distinctions and units already obtained at \(p\) persist. Each exact physical lag between two different rows is nonzero and really divisible by this same \(p\).

## 2. Same original ordinary band, full signed lag above this table's self

Let \(A\) consist of all \(4m\) distinct **positive physical names** in the original rows and \(F_A=\sum_{x\in A}e(x^3\theta)\). Take the actual full-circle band
\[
  \Omega=\{|F_A|\ge (1-(1000n^2)^{-1})\,n\}.
\]
It is even, of positive measure by continuity at zero, and of the form \(V\le |F_A|<2V\). No model weight or Fourier resampling is used. For every true directed chord score \(d\),
\[
 n^2-|F_A(\theta)|^2=\sum_{x,y\in A}(1-\cos(2\pi(x^3-y^3)\theta))
\]
shows that \(1-\cos(2\pi d\theta)\le.002\) at each \(\theta\in\Omega\). Thus its original \(c_d\ge.998\). For any true two-chord lag \(t=d-d'\) the triangle inequality on the two unit-circle displacements gives \(1-\cos(2\pi t\theta)\le.008\) and hence \(c_t\ge.992\). Signed reflections only preserve the old scores or negate/swap them, and the band coefficients are even.

Adjoin to the original cohort its physical raw involution
\[
  \mathfrak r(x,y,X,Y)=(Y,X,y,x).
\]
Use the conjugate of the already fixed reflection presentation on this second cohort. It preserves exact \(C=2\), sends \(G\) to \(2-G\), and pairs the same actual physical root inventory. The two cohorts are distinct native bins because \(G\ne1\pmod p\). Each is a complete proper ordered nondiagonal graph on \(m\) true rows, with both literals live in all edges and exact nonzero native \(t\). This is the specified real original table (the two true rosters and their native bins), not every original \(C\)-level or every root quartet of \(A\).

With the genuine original weight \(b_{EF}=c_U c_R c_{U'}c_{R'}c_t\), its off-diagonal ordinary sum is at least \(2m(m-1)(.998)^4(.992)\). The true table's physical self, with \(t=0\), has total at most \(2m\); exact first chord values within a cohort are distinct. Thus the ordinary signed whole-lag lower exceeds this **actual** diagonal by \(\gg m\), with no sign-based thinning.

## 3. Exact cancellation of the odd literal harmonic, even after any additive twist

The conjugate presentation on the paired row preserves \(H'\) and sends \(I\) to \(-I\). To check directly, under simultaneous \(\mathfrak r\) the upper and lower gaps become \((-r,-j)\) and \((-s,-k)\), so in the canonical formula only \(jk-rs\) changes sign. For \(H'\), the two raw denominator differences exchange and negate, while both numerator factors change sign (the equality of the two signed row levels identifies the first and second score-coordinate differences). This is exactly the known symmetric raw identity, now on the verified above-self table. The four chord scores swap/negate and \(t\mapsto-t\); all five ordinary coefficients' product is unchanged.

For any odd multiplicative character of \(\mathbb F_p^\times\), \(\chi(-1)=-1\), and **every** additive index \(a\in\mathbb F_p\),
\[
    \sum_{\text{same whole live table}} b_{EF}\, e_p(aH')\,\chi(I)=0
\]
by pairing the two physical cohorts. In particular this includes the quadratic character at these \(p\equiv3\pmod4\). The result does not force cancellation for even characters, for a noninvariant orientation-dependent unary gauge, or on a nonsymmetrically masked table. Nor does the near-full band of this finite construction need to be dominant for the full eighth moment. The rigorous consequence is that even a power scalar above-self on the same truthful native rosters and original five-read weighting cannot by itself supply the odd literal bias.

The GitHub regression gives a physical \(p=107\) example with four original chart rows at residue \(G=16\), the four conjugate rows at residue \(93\), 24 true nondiagonal octets, and rigorously \(>23.6\) ordinary weighted mass against physical self at most 8, but exactly zero every odd additive-twisted response. The algebraic bounded-conflict proof, not the finite search, supplies the asymptotic size of the tables. Exact affine residue enumeration also checks single-port H′ and I readback bounds on pure and deformed cubics, and the infinity linear forms (the special (p=107) character orders are also checked, but are not used in the general bound); the analytic square-root bound is not inferred from finite sampling.

## 4. A separate one-port finite receiver on every fixed nonzero affine head-shift carrier

The following is independent of the odd-mode countercalibration. On the genuine raw affine carrier \(X=x-d\), with \(d\ne0\) in the prime field, fix the exact native residues \(G,G-C\ne0\) and the indicated lower-reflected chart. For \(f=x^3+\kappa x\), work over characteristic \(p>3\), with the usual units \(j,r,k,s,j-r,k-s\) on the two physical rows. In the nonpure case additionally exclude the finitely many score values \(G\) or \(G-C=\pm2v_0,0\), where \(\pm v_0\) are the two critical values of \(f\) over the algebraic closure. There is no such extra exclusion for the pure cubic. Then, with actual source fixed, a prescribed **single** \(H'\) gives at most 45 affine target residues; a single canonical \(I\) gives at most 36. With fixed target the respective bounds are 45 and 18. These are geometric upper bounds and become physical without extra lifting under signed raw isolation. They do not assume that a positive scalar container consists of such an affine carrier.

### Geometric integrality and compulsory two different pole pairs

Over \(K=\overline{\mathbb F}_p(u)\), the target curve is
\[
               f(v)=f(u)-G,\qquad f(V)=f(u-d)-(G-C).
\]
Each cubic is irreducible. A rational root would be polynomial by integrality and therefore affine by degree, \(v=\zeta u+b\) with \(\zeta^3=1\); comparing the quadratic and constant terms forces \(b=0,G=0\). The second identity is the same after translating \(u\). In the pure case the two Kummer classes are independent: their separable monic cubics in \(u\) have distinct root supports (the \(u^2\) coefficients differ); comparing valuations at a root in only one support rules out any nontrivial dependence modulo cubes. In the nonpure case each cubic extension ramifies precisely at the six simple zeros of its discriminant, with no ramification at infinity. Simplicity follows from the stated critical-value exclusion; a simple discriminant zero is a simple double-root branch, and at infinity \(v/u\) (or \(V/u\)) has three distinct formal unramified limits by Hensel. The two discriminant polynomials
\[
 -4\kappa^3-27(f(u)-G)^2,\quad
 -4\kappa^3-27(f(u-d)-(G-C))^2
\]
have the same leading coefficient but different \(u^5\) coefficients, so on the regular branch cannot have the same set of six roots. The two cubic extensions hence cannot be the same over \(K\). If the second cubic factored over the first irreducible cubic extension, it would have a linear factor there and force that equality. In either case the simultaneous equations thus give one geometrically integral degree-nine curve over the \(u\)-line.

At infinity the nine branches have independent choices \(v/u\to\zeta,\ V/u\to\xi\), where \(\zeta^3=\xi^3=1\), with expansions \(v=\zeta u+O(u^{-1})\), \(V=\xi(u-d)+O(u^{-1})\). These branches are unramified at infinity, so \(u\) itself has pole order one. For the fixed lower-reflected chart,
\[
 H'=
 \frac{\{f(x)+f(Y)-f(u)-f(V)\}\,(x-u)\{(y-Y)-(v-V)\}}
      {(x+Y-u-V)(x+y-u-v)} .
\]
If \(\zeta,\xi\) are the distinct nontrivial cube roots, \(H'\) has pole order 3. The target gaps have \(k\sim(1-\zeta)u,\ s\sim(1-\xi)u\). Choose the order of the two roots so that \(j(1-\zeta)-r(1-\xi)\ne0\); at most one order can fail. Then the canonical \(I\) has pole order 4 on that same branch. If \(\zeta=\xi=\omega\ne1\) choose one of the two options with \(y-Y\ne d\omega\). The denominator factors still have order one, while \(v-V\to d\omega\), so \(H'\) has pole order 2. Also \(k-s\to d(1-\omega)\ne0\) and \(jk-rs\) has pole order one, giving pole order 3 for \(I\).

Thus the two pole pairs are \((3,4)\) and \((2,3)\). In the reverse fixed-target calculation \(H'\) only changes sign under exchange of the rows; the source-variable canonical \(I\) is a nonzero fixed factor times \((j-r)(kj-sr)\), and the same two choices give \((3,2)\), \((2,1)\). Both matrices have determinant a unit over the integers. Consequently:
* The degree bounds stated above follow by clearing a linear numerator/denominator of the actual reading and intersecting the two cubics: degrees 5 for \(H'\), 4 or 2 for \(I\). The pole proves nonconstancy; discarded chart denominators do not create additional live points.
* A nontrivial affine combination of the two literal values also has at most 54 affine targets or 45 sources: in the first pole pair the orders differ, so no leading cancellation is possible; the cleared equation has degree at most 6 or 5.
* For every nonzero integer monomial \(H'^a I^b\) the two pole/zero orders cannot both vanish. If the word were an \(\ell\)-th power in the geometric function field, both would be multiples of \(\ell\), forcing both \(a,b\) divisible by \(\ell\). This excludes the trivial power degeneration of nonprincipal complete multiplicative-word tests on this exact carrier. It does **not** by itself transfer cancellation or positive bias to the arbitrary incomplete original physical stock. A nonzero mixed monomial forecast of height \(J\) costs \(O(J+1)\) geometric points by the same degree argument.


## 5. The unshifted literal operator on this affine carrier

A stronger negative calibration holds for all nonprincipal readings relative to the actual scalar principal size, not just the odd ones. The comparison is still not a bound at the finer sparse self fluctuation scale. Here is the genuine complete-curve operator used for it.

For two different full source residue points \(E,E^*\) in one affine-shift score curve, the difference \(H'_E(F)-H'_{E^*}(F)\) has a pole of order **two** at some actual place at infinity. Indeed for \(\zeta\ne\xi\) the leading cubic term of \(H'_E\) is source-independent. Put \(A=x+Y,\ B=x+y\) on the source, and denote differences of source constants by \(\Delta x,\Delta A,\Delta B\). If \(q=(1+\zeta)/(1+\xi)\), the \(u^2\) coefficient of the difference is a fixed nonzero factor for this branch times
\[
 -\Delta x+\frac{q\Delta A-q^{-1}\Delta B}{\zeta-\xi}.
\]
To see the formula, expand the last quotient in §4 to order \(u^{-1}\): \(v=\zeta u+O(u^{-1})\), \(V=\xi u-\xi d+O(u^{-1})\), and \(y-Y=B-A\). The cubic and quadratic terms of the separate score factor \(C'\) do not depend on the source. If these linear forms all vanished, the pair \((\omega,\omega^2)\) and its reversal would give \(\Delta A=\Delta B\) and \(2\Delta x=\Delta A+\Delta B\), using \(\omega+\omega^2=-1\). The pair \((1,\omega)\) and its reversal would give \(2\Delta x=(1/2-\omega)(\Delta A+\Delta B)\). The difference forces \(\Delta A+\Delta B=0\) in characteristic \(p>3\), whence every difference is zero. The source points were distinct, giving a contradiction.

Let \(\mathcal K(E,F)=e_p(aH'_E(F))\chi(I_E(F))\) be the complete kernel of this actual curve, extended by zero at its chart failures. Its number of residue states is \(O(p)\), since each \(u\) has at most nine pairs of other heads. For \(a\ne0\) and any multiplicative character, differing source rows have complete Hermitian correlation \(O(\sqrt p)\): the additive difference just exhibited is not an Artin--Schreier degeneration (one pole has order 2), while the multiplicative ratio is at worst tamely ramified and does not cancel that wild ramification. All degrees, exceptional punctures and the genus are uniformly bounded by the fixed-degree curve and rational formulas. The square-root bound is the trace-formula consequence of the [Riemann hypothesis for curves in Deligne's Weil I](https://www.numdam.org/articles/10.1007/BF02684373/): in the finite-order rank-one isotypic class the compactly supported first cohomology has uniformly bounded dimension by its conductor, the second vanishes by geometric nontriviality, and at most bounded boundary points are removed. The diagonal row correlation is \(O(p)\). Schur applied to \(\mathcal K\mathcal K^*\) gives
\[
                           \|\mathcal K\|_{\mathrm{op}}\ll p^{3/4}.
\]
Restricting either shore to actual signed-isolated physical data cannot increase this norm. This upper concerns the full unshifted literal test \(e_p(aH')\chi(I)\), not a different Hilbert-space operator built by changing the chart on individual edges.

For \(a=0\) a sharper, order-free \(O(\sqrt p)\) bound follows by the genuine Paley factorization. Let \(\alpha=j/r,\lambda=k/s\) be the two ratio labels on the same curve. The canonical definition factors as
\[
 \chi(I)=\chi(C(j-r)r)\ \chi(k s^2(k-s))\ \chi(\alpha\lambda-1).
\]
The first two factors are unary source/target phases (or zero if their specified units fail). On \(\mathbb F_p^\times\), the last kernel is multiplicative convolution after inversion. Its group Fourier coefficients are ordinary Jacobi sums \(\sum_{z\ne0}\chi(z-1)\rho(z)\). If either \(\rho\) or \(\rho\chi\) is principal their modulus is 1, and otherwise it is \(\sqrt p\) by the Gauss-sum identity for a Jacobi sum. The map \(k/s\) on the complete carrier has degree at most 9 (ratio of two linear forms on the degree-at-most-nine curve) and is nonconstant by its distinct infinity limits. Hence each ratio aggregation on actual residue rows has \(\ell^2\)-norm at most 3. Pulling the Paley kernel back at both sides costs a factor at most 9. Removing the additional \(H'\)-dead edges costs only a bounded-degree matrix by §4 in either direction. This \(O(\sqrt p)\) upper is valid for every nonprincipal \(\chi\), without a character-order gate. As always, an arbitrary newly imposed mixed edge mask must be paid separately.

Finally use the **same old exact** coefficient \(c_t\) on this actual physical table. Since \(c_t=\int_\Omega e(-t\theta)\,d\theta/\mu\), for every angle the old real row weights \(b_E=c_Uc_R\) acquire only the separated harmless factors \(e(-U(E)\theta)\) and \(e(U(F)\theta)\). Hence the complete operator bound gives a genuine same-stock upper
\[
 \left|\sum_{E,F}b_E b_F\,c_{U(E)-U(F)}\,
                   e_p(aH'_{EF})\chi(I_{EF})\right|
                       \ll p^{3/4}\sum_E b_E^2
\]
on the original cohort. The conjugate cohort has the same bound. This argument retains the measured ordinary weight through the finite operator rather than falsely treating the ordinary lag as a finite character.

The two operators cover all nonprincipal modes without a character-order gate; on the symmetric reflected table the odd characters still cancel exactly. Taking \(3/4<\alpha<1\) in §1 therefore gives a family where **every nonprincipal genuine finite mixed harmonic** is \(O(p^{3/4}m)=o(m^2)\), while the unchanged genuine ordinary weighted sum is \(\asymp m^2\) and above its actual self by a power. An individual even harmonic may still exceed a smaller physical RMS benchmark; this argument disproves transfer at the scalar principal scale, not every conceivable nonprincipal above-RMS theorem on all original alphabets.

## 6. Wider single-port receiver on a true affine score carrier

There is a different scope in which the additive receiver alone is still bounded, without the raw shift \(X=x-d\). For a true target score bin \(G,R\ne0\), suppose its row scores obey
\[
 f(u)-f(v)=G,\quad f(U)-f(V)=R,\quad f(U)=A f(u)+B,\qquad A\ne0 .
\]
This includes any affine relation in the four score slots that, after using the true \(G,R\), gives the displayed nonconstant relation across the two head slots. It is an exact constraint at the given native prime; it has not been inferred from a real small-doubling container. Reflect the two physical lower chords if \(A=1\), changing \(A,B\) to the effective \(-A,R-B\). This preserves the directed old scores; in the chosen presentation \(A\ne1\). The fixed opposite source need not lie on the same score carrier for the following bound.

On any nonvertical component of the target system above, pass to a place with \(u\) infinite. The monic cubic equations guarantee such a place; there are no positive-dimensional vertical components. Write the leading ratios of \(v,U,V\) to \(u\) as \(\zeta,\xi,\eta\), with \(\zeta^3=1,\ \xi^3=\eta^3=A\). The two lower-minus-upper denominator factors of \(H'\) have nonzero leading terms because \(A\ne1\), and the score factor has leading \((A-1)u^3\) up to a harmless sign. The remaining numerator has leading coefficient \(\zeta-\xi\eta\). If \(A^2\ne1\), this cannot vanish since the two terms' cubes are \(1,A^2\). Thus \(H'\) has a pole on every such component, independently of factorization of the target circuit.

For the remaining effective \(A=-1\), write \(W=-U,\ Z=-V\), so that \(f(v),f(W),f(Z)\) equal \(f(u)\) shifted by \(G,B,B-R\), respectively. In the physical signed-score isolated stock a shift \(B\) or \(B-R\) equal to \(0\) or \(G\) gives an opposite-score alias among distinct actual roots, so that bin is empty. \(R\ne0\) makes the last two shifts distinct. In the pure cubic these three distinct nonzero shifted cubic root supports are pairwise disjoint, and their classes are independent modulo cubes by a valuation at one private simple root of each. Consequently the three leading root choices at infinity are independent, and one may choose \(\zeta-\xi\eta\ne0\). For the nonpure cubic the same conclusion holds when the six critical branch points of each shifted \(f(w)=f(u)-D\) cover are simple and pairwise disjoint between the three shifts \(D=G,B,B-R\). Concretely, writing \(\pm v_0\) for the critical values, it suffices to exclude \(D\in\{0,\pm2v_0\}\) and pairwise differences \(0,\pm2v_0\). Each cubic cover is irreducible by the affine rational-root test of §4, and the Galois closures are linearly disjoint: a common Galois subcover would be unramified everywhere over the geometric projective line, since their branch sets are disjoint, and therefore trivial. Infinity is unramified as before. These are finite explicit exceptions in the exceptional slope case, not conditions required for \(A^2\ne1\).

Thus imposing one numerical unshifted \(H'\) reading on live target states leaves only isolated points, bounded by \(3\cdot3\cdot3\cdot5=135\) using the three score cubics and the cleared additive polynomial. This is a shallow single-port upper about a specific physical affine-score carrier. It does not assert a new nonprincipal phase surplus, nor that the same affine carrier also has the two-source operator proved above for the raw-shift case.
