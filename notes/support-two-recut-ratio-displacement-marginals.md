# Two genuine crossed recuts give simultaneous score–ratio and score–displacement caps

**Unrestricted scalar eighth moment OPEN.** This extends the [ratio-only two-recut theorem](https://github.com/Su-long-ai/math/blob/03eb30e7331b4921bfb6f5e28f131a409e5a3477/notes/original-two-recut-frobenius-and-unconditional-native-fold.md) and the [inverse-transversal tree](https://github.com/Su-long-ai/math/blob/628186f099142bb04612c1ccd06cdeaf404dc734/notes/support-native-inverse-transversal-high-distance-crt.md). It permits two genuinely different **marginals** on the same original rows and same old prime vector. It does not give a joint three-coordinate cap.

## 1. Two projections in either direction

Write the signed raw slots of one crossed four-root row as \((a,b,c,d)=(x,-y,-u,v)\), so their exact scalar is \(\mathcal C=f(a)+f(b)+f(c)+f(d)\) for \(f(z)=z^3+\kappa z\). Put
\[
 \begin{array}{lll}
 G_1=f(a)+f(b), & j_1=a+b, & r_1=-(c+d),\\
 G_2=f(a)+f(c), & j_2=a+c, & r_2=-(b+d),
 \end{array}
 \qquad R_i=r_i/j_i,\quad e=a+b+c+d=j_i-r_i.
\]
The genuine negative-slot transposition \(b\leftrightarrow c\) interchanges the orientations and leaves \(e\) unchanged. The two projected types in each orientation are \((G_i,R_i)\) and \((G_i,e)\), always on the open where both true ordinary gaps are nonzero.

**Mixed two-curve assertion.** Apart from \(O_\kappa(1)\) exact levels \(\mathcal C\), for any two nonzero complex polynomials \(P_1,P_2\) of degrees \(D_1,D_2\ge1\), a row satisfying \(P_i=0\) in *either* projected type in orientation \(i=1,2\) is counted by
\[
           O_\kappa\bigl(nD_1D_2+Ln(1+\min(D_1,D_2))\bigr).
 \tag{1}
\]
Here \(P_1,P_2\) may be chosen at each level, and their coefficient heights are unrestricted. The bounded exceptional levels each cost \(Ln^4\) in the squared roster mass. Coefficients in \(f\) are fixed; fixed rational coefficients can be handled by the same fixed denominator convention. Nonzero directed score and gap flags are the ones already paid in the original level setup.

Every fixed \((G_i,e)\) or \((G_i,R_i)\) fibre at given \(\mathcal C\) has dimension at most one: expose \(j_i\) as one free variable, then \(r_i\) is fixed by the given second coordinate, and the two midpoint squares are determined from the two directed scores and gaps. Consequently each individual projected polynomial cuts to dimension at most two on the open. Any common irreducible surface must be a component of both hypersurface pullbacks. A polynomial vector field preserving the corresponding ideal is tangent to its reduced components in characteristic zero, including when a pullback has multiplicities.

Let \(A=f'(a),B=f'(b),C=f'(c),D=f'(d)\); the letter \(C\) here is the derivative, not the scalar \(\mathcal C\). Tangent fields for \((G_1,R_1)\), \((G_1,e)\), \((G_2,e)\) are respectively
\[
 \begin{split}
 V_R&=(B(c-d),-A(c-d),D(a-b),-C(a-b)),\\
 V_E&=(B(D-C),-A(D-C),D(A-B),-C(A-B)),\\
 W_E&=(C(D-B),D(A-C),-A(D-B),-B(A-C)).
 \end{split}
\]
All preserve \(\mathcal C\). The two \(e\)-fields preserve \(e\), while \(V_R\) gives both true gaps logarithmic derivative \(-3(a-b)(c-d)\), hence preserves the ratio and satisfies \(V_R e=-3(a-b)(c-d)e\). The ratio–ratio case of (1) is the original two-recut theorem.

### Displacement–displacement

The determinant of the four gradients of \(e,\mathcal C,G_1,G_2\) equals, up to sign,
\[
                   Z=ABC+BCD-ACD-ABD .
\]
Where \(Z\ne0\), the two projected fibre directions \(V_E,W_E\) are independent and span the tangent plane to \((\mathcal C,e)\); this also follows by their explicit cross products of the three defining gradients. Thus \(e\) must be constant on any common irreducible surface generically off \(Z=0\): its differential restricted to the smooth locus vanishes and characteristic is zero. If an actual common surface lies in \(e=e_0\), neither \(G_i\) can be constant on it by the fixed-fibre dimension bound. Therefore \(P_i(X,e_0)\equiv0\), so \((e-e_0)\) divides both polynomials. There are at most \(\min(D_1,D_2)\) such values.

For fixed exact \(e,\mathcal C\ne0\) the physical count is \(Ln\), with no bounded-height condition on \(P_i\). Indeed fix the true first signed root \(a\), then
\[
 3(b+c)(c+d)(d+b)=(e-a)^3+a^3+\kappa e-\mathcal C .
\]
A nonzero right-hand side gives divisor-many choices and reads all three actual signed roots. At \(e=0\) the right-hand side is \(-\mathcal C\ne0\); at \(e\ne0\) it is a genuine quadratic in \(a\) and has at most two zeros. At a zero one pair sum vanishes; choose its first endpoint in \(A\) with the prescribed sign, and read the remaining roots. This is \(O(n)\) total for these exceptions.

A common surface contained in \(Z=0\) is also in \(V_E Z=0\) by tangency. The two polynomials are coprime over \(\mathbf C\), as certified below. Thus this fixed locus has dimension at most two. A two-dimensional component has constant \(\mathcal C\) at most at one level, and otherwise cuts every level to dimension at most one. Consequently it gives only boundedly many exceptional exact scalar levels.

### Ratio–displacement

It suffices to take \((G_1,R_1)\) versus \((G_2,e)\); the other order follows by the transposition \(b\leftrightarrow c\) on the same signed raw slots. An invariant common surface forces the \(a,b,c\) minor of \(V_R,W_E,[V_R,W_E]\) to vanish. Exact polynomial division gives
\[
                 \det_{a,b,c}(V_R,W_E,[V_R,W_E])=D\,e\,F_\kappa.
\]
The factor \(D\) follows also from all three vectors annihilating \(\mathcal C\): their signed minors are proportional to the primitive polynomial gradient of \(\mathcal C\). The factor \(e\) follows from tangency of both vectors to \(e=0\). The real \(D=0\) branch fixes at most two opposite endpoints; exposing its mate, the other genuine binary score is fixed and solved to divisor multiplicity, with a bounded zero-score exception paid by \(O(n)\). The branch \(e=0\) is paid by the preceding exact signed-sum bound. On the remaining surface, \(F_\kappa=W_EF_\kappa=0\), and this fixed locus has dimension at most two by the coprimeness certificate. It supplies only boundedly many exceptional \(\mathcal C\), exactly as above. In the pure cubic case it matters that the derivative used here is \(W_E\); testing only the ratio tangent would not provide the coprimeness proof.

For all remaining components of dimension at most one, proper-component Bézout gives total degree \(O(D_1D_2)\) after clearing the unit ratio denominators. Each curve has some nonconstant raw coordinate; intersect with its at most \(n\) true signed values, costing at most its degree per value. This proves (1). Each bounded exceptional scalar's entire roster is \(Ln^2\) by exposing a complete chord, so its squared weight is \(Ln^4\).

### Coprimeness certificate

The [standalone exact certificate](../experiments/certify_two_recut_ratio_displacement_frobenius.js) uses integer polynomial operations to construct \(Z,V_EZ,F_\kappa,W_EF_\kappa\), including exact division by \(D,e\). For each of \(\kappa=0,1\) and each of the four choices of one remaining variable, specialize the other three variables in order to \(3,4,5\) and reduce modulo \(101\). The respective degree pairs \((2,4)\) and \((5,7)\) are preserved, and all sixteen univariate gcd calculations give \(1\). To see that this suffices, a nonconstant rational common factor has positive degree in some variable. In that variable neither the factor nor its cofactors can lose leading degree under the chosen specialization if both full degrees are preserved, contradicting the corresponding gcd. A geometric common factor over \(\overline{\mathbf Q}\) would supply a rational factor after taking its conjugacy orbit. For any fixed nonzero \(\kappa\), scale all four coordinates by a complex square root of \(\kappa\) to reduce to the normalized case \(\kappa=1\); each tangent and determinant scales by a nonzero common scalar of the appropriate homogeneous degree. This also covers negative \(\kappa\).

## 2. Same old vector and two genuinely simultaneous marginals

Run the original adaptive tree with four sampled polynomials per mother: for each orientation, one sampling cap \(Bm/p^2\) in \((G_i,R_i)\) and another in \((G_i,e)\). By (1), the intersection of the two **unions** of bad exact zero sets (one union per orientation) costs \(O(n(D_0^2+LD_0))\) absolute rows, summing four possible ordered projection-type pairs. This is negligible in thick mothers of size \(Y=n^{1+\delta/16}P^2\) in the preceding tree (take \(L\le n^{\delta/32}\)). For average good primes at least one orientation is cold in **both** marginals for almost all the mother weight. Choose the global prime and orientation as before. In that direction impose the inverse transversal on the ratio, then split by the triple \((G_i,R_i,e)\). The number of cells per level is now \(O(p^3)\), not \(p^2\). The thin-node budget becomes \(Tn^{3b-11\delta/16+o(1)}\), so for example \(b<\min(1/4,\delta/8)\) suffices.

At the chosen majority primes the final unary roster has both absolute caps \(m_CB^K/Q^2\), separately for its joint \((G,R)\bmod Q\) and \((G,e)\bmod Q\) marginal. Indeed in a kept stage the sum over the third coordinate is already bounded by the corresponding cold marginal cell; a forgotten stage sums over all children without loss. This is **not** a bound \(m_CB^K/Q^3\) on the triple. All earlier Jacobi character bounds on the resulting physical stock therefore continue to hold with the only change of thin-node budget.

One consequence uses a chosen divisor \(Q_e\mid Q\). Duplicate the very same unary roster; co-bin by \((G\bmod Q,e\bmod Q_e)\). The resulting positive physical mass is between \(\exp(-O(q_0))T/(QQ_e)\) and \(TB^K/(QQ_e)\): the lower is Cauchy over those bins, and the upper uses the proved \((G,e)\bmod Q\) cap summed over \(Q/Q_e\) forgotten displacement residues. It puts \(Q\mid t\) and makes the **two true ordinary signed levels agree modulo \(Q_e\)**. It does not assert that either ordinary level is zero individually. If the two ordinary signed levels agree exactly, for each fixed complete original first row \(E\) the opposite row has one prescribed exact cubic and ordinary level, costing \(Ln\) by the exact signed-sum bound above; thus the global exact equality costs \(Ln^5\) after removing exact \(t=0\). Since the displacement gaps are units at \(Q_e\), on the remaining physical contact stock their nonzero difference is divisible by \(Q_e\), and their ordinary gcd is at most \(O(M/Q_e)\).

These additional score and displacement bins still do not yield the triple cap needed for a strictly smaller literal H-port bound on the co-binned population. In particular the \(p\)-norm two-dimensional additive kernel of \(jk-rs\) cannot be fed a fictitious third independent cell estimate.


## 3. Two raw gaps provide a third simultaneous two-coordinate marginal

The row projection \(\mathcal J_i=(j_i,r_i)\) is equivalent to \((e,R_i)\) on the unit chart, but does not specify \(G_i\). Its fixed fibres have dimension at most one at a fixed exact \(\mathcal C\), since the two midpoint sums obey a genuine binary quadratic equation with nonzero coefficients when both gaps are nonzero. The tangent for \(\mathcal J_2\) is
\[
                       V_J=(B-D,C-A,D-B,A-C).
\]
The analogue for \(\mathcal J_1\) is obtained by swapping \(b,c\). The assertion (1) also holds when either projection is of this third type:

* For \((G_1,R_1)\) against \(\mathcal J_2\), repeat the commutator argument with \(V_R,V_J\). Its minor factors \(DeF_\kappa^{(J)}\); the same integer certificate, in its extended checks, gives the preserved degrees \((4,6)\) and gcd \(1\) after the four mod-101 specializations of \((F_\kappa^{(J)},V_JF_\kappa^{(J)})\), for each \(\kappa=0,1\). Thus only the paid axes and bounded exceptional levels can contain a common surface.
* For \((G_1,e)\) against \(\mathcal J_2\), both directions preserve \(e\). The rank determinant of the gradients of \((e,\mathcal C,G_1,j_2)\) is \(BC-AD\) up to sign. Its common locus with the \(V_J\)-derivative has dimension at most two by the preserved degree \((2,4)\) gcd checks in the certificate. Off that locus's determinant axis, a common surface has constant \(e\); since the chosen projection fibres have dimension at most one, the curve polynomials then contain the corresponding fixed-\(e\) lines. In the \(\mathcal J_i\) chart these lines are literally \(j_i-r_i=e_0\). The fixed-\(e\) count and the bound on the number of such factors are unchanged.
* For \(\mathcal J_1\) against \(\mathcal J_2\), the determinant for \((e,\mathcal C,j_1,j_2)\) reduces up to sign to \(Z_J=A-B-C+D=3(a^2-b^2-c^2+d^2)\). It is an irreducible rank-four quadratic over the complex numbers, whereas \(V_J Z_J=18(a+c)(b+d)(a+b-c-d)\). Thus its possible invariant degeneracy locus is again at most two-dimensional, and the fixed-\(e\) part gives the same bound. The other orderings follow from the true signed-slot transposition.

In the tree use all **six** polynomial tests per mother, three in each orientation, and sum the nine crossed pairs in (1). One global orientation is then cold in \((G,R),(G,e),(j,r)\) jointly in the sense of their **three separate marginals**. The history still takes only \(p^3\) children per layer, since \((j,r)\) can be recovered from \((R,e)\) in a single residue chart. This gives a third simultaneous old-\(Q\) cap \(m_C B^K/Q^2\). It remains insufficient for the raw additive bound with arbitrary allowed unary gauges: the [physical finite-field box obstruction](support-critical-cube-oblique-box-additive-null.md) has the same three two-coordinate caps and additional raw marginal injectivity, actual cubic-score lifts, and no gauged additive saving. It is not an integer same-level counterexample.
