# No auxiliary additive frequency or carry: two true old-row gauges, and a projected cube-ratio deletion

**Proved on the original positively tilted q supplier after an actual \(O(M^\epsilon n^4)\) deletion and a bounded-prime pre-bias test.** At fixed two actual lower source roots \(y,v\), common q score offset \(u_*\), and original q recut label \((-H,Q^{-1})\), additionally keep the two true old full-state score ratios \(R_1=G/D,\ R_2=G_2/D_2\). At most \(5670\) live q residue sextuples remain. No single-port additive voltage \(L_1\), scalar carry \(t\) (not even its residue), upper score \(J\), or ordinary defect \(d\) is specified. Both additional characteristics, separately or jointly, are unitary diagonal gauges on the **old full-state rows**, not gauged frequencies on an arbitrary crossed/coarsened positive matrix. The argument proves no signed lower or unrestricted scalar bound. In an unshifted divisor-prime selection, the bounded-prime test is conditional rather than automatically negligible.

Use the original [true notation and cancelled phase](support-switched-q-first-single-port-gauge.md). Namely \(f(z)=z^3+\kappa z\), actual records \(r=(x,u;y,v),s=(A,W;V,B)\), genuine q planes
\[
 f(A)+f(W)=f(x)+f(u)-u_*,\qquad f(V)+f(B)=f(y)+f(v)-u_*.
\]
Set \(G=f(x)-f(y),G_2=f(u)-f(v),D=f(A)-f(V),D_2=f(W)-f(B)\), \(e=G-D=D_2-G_2\), \(a=V-y,b=B-v,r_1=A-x,r_2=W-u,h_1=a-r_1,h_2=b-r_2\). The exact native graph numerator used for the recut is
\[
 H=e(ab-r_1r_2)/(h_1 h_2),\qquad
 (G,D,G_2,D_2)=e\left(\frac{R_1}{R_1-1},\frac1{R_1-1},\frac{R_2}{1-R_2},\frac1{1-R_2}\right).
 \tag{1}
\]
All original live flags hold; in particular both \(R_i\ne0,1\), \(e,Q\ne0\). No relation between the two \(R_i\) is imposed in the genuine chart.

## 1. The same valuation gate, without any carry equation

In [the fixed carry boundary proof](support-switched-q-no-independent-port-voltage.md#1-all-possible-live-infinity-places-are-balanced), the argument leading to a balanced pole uses only that the four score chords are constant when \(e\) is constant, and have order \(e\) when \(e\) poles. Formula (1) gives exactly these two properties here. For clarity, if \(e\) is constant and the target lower \(V\) has a pole, each theta has a pole (parallel order \(V^3\), nonparallel order \(V\)); if \(V\) is constant, all six roots are constant. At an \(e\)-pole of order \(m\) the two source uppers have order \(m/3\). A finite \(V\), or a pole of order \(\nu<m/3\), gives \(H/e\to-1\). If \(\nu>m/3\), each theta has pole order of size \(V^3/e\) in a parallel port and \(V/e^{1/3}\) in a nonparallel port, with the scalar quotient gauge a unit, so \(Q\) poles. Thus on any nonconstant fixed-output curve there is an \(e\)-pole and it is balanced, \(m=3\nu\).

Normalize the leading values of the first upper source and target by \(V\), and of the second by \(B\); denote these four leading values by \(X,A_0,U,W_0\), respectively. Here \(B^3/V^3\to-1\). The source values are nonzero; the leading \(A_0^3-1,W_0^3-1\) are nonzero by (1), although \(A_0\) or \(W_0\) itself can vanish. Taking limits in (1) gives
\[
 U=I X,\quad I\ne0,\quad Z=A_0-X,\quad Z(W_0-U)=1,\qquad
    W_0^3-U^3=A_0^3-X^3.
\]
The equation for the authentic balanced boundary over \(K=\mathbb Q(\omega)\), \(\omega^2+\omega+1=0\), is therefore
\[
 F(X,Z,I)=3X^2 Z^2(I^2-Z^2)+3XZ(I-Z^3)+1-Z^6=0,
 \quad A_0=X+Z,\quad W_0=IX+1/Z.                               \tag{2}
\]
The two gauge coordinates on this surface are
\[
 R_1=\frac{X^3}{A_0^3-1},\quad R_2=\frac{I^3 X^3}{W_0^3-1},
 \qquad I^3=\frac{R_2(R_1-1)}{R_1(R_2-1)}.
 \tag{3}
\]
The leading quotient \(S\), when its factors are nonzero, is the exact expression (5) of the previous fixed carry note, with \(U=IX,W_0=IX+1/Z\). It is rational on (2).

The surface (2) is absolutely irreducible. As a quadratic in \(X\), its discriminant is \(3Z^2\) times
\[
 (4Z^6-1)I^2-6Z^3 I+(4Z^2+3Z^6-4Z^8).
\]
The latter polynomial has distinct roots as a quadratic over \(\bar K(Z)\) in the variable \(I\), since its discriminant in \(I\) has nonzero leading term \(64Z^{14}\). It is not a square in \(\bar K(Z,I)\) even up to the prefactor. The coefficients of (2) are primitive: any common factor would divide \(1-Z^6\), whereas \(I^2-Z^2\) is not identically zero in \(I\) at any of those roots. Write \(E=K(X,Z,I)\) for the function field of the surface.

Over \(I=1,Z=1\) there is a formal branch with \(X\) generic: \(F=0\) identically on the line and, on it, \(\partial_Z F=-6X^2-9X-6\ne0\). One may substitute \(I=1+\epsilon\) and solve \(Z=1+O(\epsilon)\) in \(K(X)[[\epsilon]]\). This also proves \(R_1,I\) are algebraically independent, since \(R_1\) specializes to a nonconstant function of \(X\); a putative polynomial relation can be made primitive at \(I=1\) and then would give a nonzero polynomial in that transcendental residue. Thus \(E\) is finite over \(K(R_1,R_2)=K(R_1,I^3)\).

## 2. A spectral certificate: the leading phase recovers the cubic ratio

We claim \(I\in K(R_1,R_2,S)\). If not, the cubic polynomial for \(I\) in (3) is irreducible over that field (a reducible cubic has a root, and \(K\) already contains \(\mu_3\)). The embedding sending \(I\) to \(\omega I\) then extends to \(E\) in an algebraic closure, preserving \(R_1,R_2,S\).

Use the just constructed formal branch with \(I\to1,Z\to1\) and extend its valuation to the conjugate variables \(I',X',Z'\). Its invariant \(R_1\) has transcendental finite residue, and \(I'\to\omega\). The conjugate variables cannot escape the live affine chart in this degeneration:
* If \(Z'\) has a pole, the first equation \(X'^3=R_1((X'+Z')^3-1)\) forces \(X'\) to have the same order as \(Z'\) (otherwise \(R_1\to1\) or \(0\)). Then \(W'^3-U'^3\), using \(W'=I'X'+1/Z'\), has order at most \(Z'\), while \(A_0'^3-X'^3=1+(1/R_1-1)X'^3\) has order \(Z'^3\).
* If \(Z'\to0\), a pole of \(X'\) would force \(R_1\to1\), so \(X'\) would be finite; then \(W'\) has a pole and \(A_0'^3-X'^3\) does not. With \(Z'\) a unit a pole of \(X'\) again forces \(R_1\to1\).
* If \(X'\to0\), the first score relation gives \(A_0'=Z_0+O(X'^3)\) with \(Z_0^3=1\); thus \(Z'=Z_0-X'+O(X'^3)\). In the expansion of \(W'^3-U'^3\), its coefficient at order \(X'\) is \(3Z_0^{-2}(\omega+Z_0^{-2})\ne0\), as a sum of two cube roots of unity cannot vanish. The equation to \(A_0'^3-X'^3=1+O(X'^3)\) contradicts this.

Therefore \(X',Z'\) have finite nonzero residues, \(A_0'^3-1\ne0\), and \(W_0'^3=A_0'^3\) since \(I'^3\to1\). The conjugate point is one of the **primitive-I** diagonal templates of the previous note. In each diagonal template only finitely many parameter values have a vanishing leading phase denominator/numerator, and their \(R_1\)-values are algebraic constants; hence the transcendental generic residue avoids them.

On the original formal line \(I=Z=1\) the diagonal template is \(I=J=1,\eta=+1\). Its entire generic phase spectrum over fixed \(R_1\) is disjoint from the union of the eight primitive-I template spectra. This is certified by the exact-degree resultant computation in the accompanying test: at \(R_1=2\) over \(\mathbb F_{31}\) with \(\omega=5\), its polynomial is \(S^2+26S+2\) and is coprime to every primitive-I phase polynomial. The test checks reduced parameter degree and that the phase denominator shares no root with the fixed-R equation before taking each resultant. It separately verifies the same disjointness at \(\mathbb F_{97}\). These are nonzero-resultant certificates over \(K(R_1)\), not just comparisons of rational points in the test fields. This contradicts preservation of \(S\) under the conjugate embedding and proves the claim.

## 3. Transfer to actual integer atoms, including all algebraic exceptional ratios

Let \(P(R_1,R_2,S)\) be the minimal equation of \(S\) over \(K(R_1,R_2)\), cleared of its rational coefficient denominators. The recovered \(I\) can be written as a polynomial in \(S\) with coefficients in \(K(R_1,R_2)\). Clear the denominators in this identity and in its cube relation (3). Include in a fixed nonzero exceptional polynomial \(D_0(R_1,R_2)\) those denominators, and the corresponding specialized leading numerator/denominator failure conditions for the rational phase \(S\). The latter conditions can be made with ratios only: each of the four normalized \(\mathcal B,\mathcal E\) factors, and \(A_0^3-X^3\), is a nonzero element of \(E\) (for example by evaluation on the generic \(I=Z=1\) line). Its minimal equation over \(K(R_1,R_2)\) has nonzero constant coefficient, so after clearing denominators a vanishing factor implies a fixed nonzero ratio-polynomial. All chart expressions use the actual fixed nonzero coordinates already recorded above (such as \(Z,X\)). Thus outside \(D_0\) both the full leading \(Q\) readout and the cube-root inverse specialize correctly. No extraneous family of solutions on a denominator divisor is used as a legitimate boundary template.

Now evaluate on **original actual integer** score ratios and the original exact rational phase. Use norms from \(K\) to \(\mathbb Q\) and fixed constant scaling to work with rational/integer polynomials.
- If \(\operatorname{Norm}D_0(R_1,R_2)=0\) exactly, expose the two actual first-port pairs (four roots), fixing \(e,R_1\). There are only boundedly many possible \(R_2\)'s unless this \(R_1\) is in a finite set where every coefficient in the second variable vanishes. For each \(R_2\) the other two true scores \(G_2,D_2\) follow from (1), and have divisor-many actual pair lifts. The finite vertical \(R_1\) values are paid separately: at fixed exact nonzero \(e\), both first-port scores follow from \(R_1\), so the first port has only divisor-many lifts, while the complement populations sum to at most \(n^4\). Thus all exact denominator sectors cost \(M^\epsilon n^4\), unweighted.
- If \(\operatorname{Norm}P(R_1,R_2,Q)=0\) exactly outside those denominator tests, the specialized cube relation gives \(I\in K\) with \(I^3=-G_2/G\) as a true rational equality. A rational number having a cube root in the fixed quadratic field \(K\) has a rational cube root (a cubic without rational root is irreducible). Thus \(G_2/G=(a_0/b_0)^3\) for primitive rational integers \(a_0,b_0\). Then \(G=d b_0^3,G_2=d a_0^3\). At fixed exact nonzero old carry \(t=G+G_2\) one has \(d\mid t\) and \(a_0^3+b_0^3=t/d\); divisor factoring gives only \(M^\epsilon\) signed ordered pairs of scores, hence only \(M^\epsilon\) first-row root tuples by two binary-score divisor lifts. Summing complement populations over \(t\) costs at most \(n^4\). The exact \(t=0\) rows are the standard fourth-score case and cost \(M^\epsilon n^4\) when paired. This **uses** the same true row's old carry for an internal upper but does not supply any \(t\) value to the modular fibre.

Both cuts are therefore harmless in the same \(n^{4+\delta-o(1)}\) private near-ordinary corpus, even after further actual cuts. On each of its remaining atoms the relevant \(\operatorname{Norm}D_0\) and \(\operatorname{Norm}P\) evaluations have nonzero polynomial-height numerators. Exclude their finitely many bad root-scale q divisors per actual atom before the random common-bias mark. This is a genuine prime-sparse prefilter, not a claim that an arbitrary fixed original q divisor selection will automatically avoid the bad roots.

If a fixed live fibre contains a positive-dimensional component through a retained field point, take its balanced \(e\)-pole. Outside \(D_0\) its leading phase is the rational \(S\) and obeys the minimal equation, so the actual \((R_1,R_2,Q)\) would give \(\operatorname{Norm}P\equiv0\bmod q\), contrary to the prefilter. Thus each retained live field residue sextuple is isolated. The six degree bounds are \(3,3,5,14,3,3\) (two q planes, native \(H,Q\), two score ratios), giving \(5670\). On a common q-root-injective corpus it gives that same absolute physical fibre per lower anchor pair across all exact carries and their residues at once. It also applies across p-attached records if the common q injection and literal true attachment multiplicity are maintained.

## 4. Guardrail on the upper/lower splice

The only additional characters in this upper, besides the original q recut \(H,Q\), are the two separate first- and second-port score gauges \(G/D,G_2/D_2\). On the full original old states they amount to diagonal unitary conjugations and telescope on full old closed words. No independent one-port additive frequency is needed. This does not turn them into endpoint gauges after a crossed-state reindex or after grouping just by \(y,v\); the actual counterexamples in the previous note apply. It also does not prove a large spectral lower on the same old weights. The unrestricted scalar eighth remains open.

[Algebraic spectrum certificate](../experiments/verify_support_switched_q_double_gauge_boundary_spectra.js) works in the finite quotient algebra via resultants and includes all algebraic roots of every fixed-ratio template, not just its rational residue solutions. The [diagonal template certificate](../experiments/verify_support_switched_q_no_single_port_boundary.js) separately verifies the exact boundary labels. 
